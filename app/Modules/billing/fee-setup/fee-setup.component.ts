import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { AddFeeComponent } from '../Dialogs/add-fee/add-fee.component';
import { DeleteComponent } from '../Dialogs/delete/delete.component';
import { EditComponent } from '../Dialogs/edit/edit.component';
import { MapFeeComponent } from '../Dialogs/map-fee/map-fee.component';

@Component({
  selector: 'app-fee-setup',
  templateUrl: './fee-setup.component.html',
  styleUrls: ['./fee-setup.component.scss']
})
export class FeeSetupComponent implements OnInit {

  @ViewChild('searchInput') searchInput!: ElementRef;

  searchForm!: FormGroup;
  currentTab: string = 'all';
  showUsernameSelection: boolean = false;
  searchTerm: any;

  admin: any = '';
  originalData!: any[];
  exportedData: any[] = [];
  clearForm: boolean = false;
  displayedColumns: string[] = [
    'fee_name',
    'description',
    'transaction_type',
    'transaction_status',
    'creation_date',
    'modification_date',
    'action',
  ];
  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  pageSize = 5;
  isCollapsed: any = false;


  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private cdRef: ChangeDetectorRef,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      sl_no: [''],
      status: [''],
      model: [''],
    });

    this.service.isCollapsed$.subscribe((isCollapsed: any) => {
      this.isCollapsed = isCollapsed;
    });


    this.service.fetchAllFee().subscribe({
      next: (res: any) => {
        if (res.status == 'SUCCESS') {
          this.originalData = res.fee_list;
          this.dataSource = new MatTableDataSource(res.fee_list);
          this.dataSource.paginator = this.paginator;
        } else {
          Notiflix.Notify.failure(res.status_desc)
        }
      },
      error: (err: any) => {
        console.error('API Error:', err);
      }
    })

  }
  addNewFee() {
    this.dialog.open(AddFeeComponent, {
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms',
      disableClose: true,
      restoreFocus: false,
      autoFocus: false,
    });
  }
  resetSearch(): void {
    this.searchForm.patchValue({
      sl_no: '',
      model: '',
      status: '',
    });
    this.searchTerm = '';
    this.exportedData = this.originalData;
    this.dataSource = new MatTableDataSource(this.originalData);
    this.dataSource.paginator = this.paginator;
  }



  edit(rowData: any) {
    this.dialog.open(MapFeeComponent, {

      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms',
      disableClose: true,
      data: rowData,
      restoreFocus: false,
      autoFocus: false,
    });
  }

  deleteRow(rowData: any) {
    this.dialog.open(DeleteComponent, {
      height: '45%',
      width: '50%',
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms',
      disableClose: true,
      data: rowData,
      restoreFocus: false,
      autoFocus: false,
    });
  }



}
