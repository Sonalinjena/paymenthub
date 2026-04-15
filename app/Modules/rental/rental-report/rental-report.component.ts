import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-rental-report',
  templateUrl: './rental-report.component.html',
  styleUrls: ['./rental-report.component.scss']
})
export class RentalReportComponent implements OnInit {

  
    @ViewChild('searchInput') searchInput!: ElementRef;
  
    searchTerm: any;
    showFeeStepper = false;
  
 displayedColumns = [
  'rental_id',
  'entry_type',
  'amount',
  'description',
  'entry_date',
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
      this.fetchRentalReport();
    }
  
    ngAfterViewInit() {
      this.dataSource.paginator = this.paginator;
    }
    fetchRentalReport() {
      Notiflix.Loading.dots('Fetching...', {
        backgroundColor: 'rgba(0,0,0,0.8)',
        svgColor: '#3893da',
      });
  
      this.service.rentalReport().subscribe({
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
