import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { MatDialog } from '@angular/material/dialog';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-rental-ledger',
  templateUrl: './rental-ledger.component.html',
  styleUrls: ['./rental-ledger.component.scss']
})
export class RentalLedgerComponent implements OnInit {

  @ViewChild('searchInput') searchInput!: ElementRef;

  searchTerm: any;
  showFeeStepper = false;

  displayedColumns: string[] = [
    "merchant_code",
    "product_id",
    "rental_amount",
    "frequency",
    "next_due_date",
    "status",
    "created_at",
  ];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  dataSource!: MatTableDataSource<any>;

  pageSize = 5;
  isCollapsed: any = false;
  editData: any;
  isEdit!: boolean;
  transactionData!: any[];
  rollingReserve!: any[];

  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private dialog: MatDialog,
    private cryptoService: CryptoEncodeService
  ) { }

  ngOnInit(): void {
    this.service.isCollapsed$.subscribe((isCollapsed: any) => {
      this.isCollapsed = isCollapsed;
    });
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
    });
    this.fetchRental();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  fetchRental() {
    Notiflix.Loading.dots('Fetching...', {
      backgroundColor: 'rgba(0,0,0,0.8)',
      svgColor: '#3893da',
    });

    this.service.fetchAllRental().subscribe({
      next: (res: any) => {
        Notiflix.Loading.remove();

        // Validate API structure
        if (!res) {
          Notiflix.Notify.failure("Empty response from server");
          return;
        }

        // Assign table datasource
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;


      },

      error: (err: any) => {
        Notiflix.Loading.remove();
        console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to fetch rental details");
      }
    });
  }


  addRental() {
    this.showFeeStepper = true;
  }

  exitStepper() {
    this.showFeeStepper = false;
  }

  edit(element: any) {
    this.showFeeStepper = true;

    this.editData = element;
    this.isEdit = true;
  }



}
