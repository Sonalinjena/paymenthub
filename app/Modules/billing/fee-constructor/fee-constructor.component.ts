
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { MatDialog } from '@angular/material/dialog';
import { DeleteComponent } from '../Dialogs/delete/delete.component';
import { ReportComponent } from '../Dialogs/report/report.component';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-fee-constructor',
  templateUrl: './fee-constructor.component.html',
  styleUrls: ['./fee-constructor.component.scss']
})
export class FeeConstructorComponent implements OnInit {

  showFeeStepper = false;

  displayedColumns: string[] = [
    'fee_name',
    'mcc',
    'program_code',
    'program_name',
    'transaction_type',
    'transaction_status',
    'fee_model',
    'value',
    'action'
  ];

  pageSize = 5;
  isCollapsed: any = false;

  editData: any;
  isEdit!: boolean;

  dataSource!: MatTableDataSource<any>;
  rollingData!: MatTableDataSource<any>;

  private _perTransactionPaginator!: MatPaginator;
  private _rollingPaginator!: MatPaginator;

  /** ✅ SEPARATE FILTER STATES */
  perTxnFilterValues: any = {
    search: '',
    program_code: '',
    txn_status: ''
  };

  rollingFilterValues: any = {
    search: '',
    program_code: '',
    txn_status: ''
  };

  /** PAGINATORS */

  @ViewChild('perTransactionPaginator')
  set perTransactionPaginator(paginator: MatPaginator) {
    this._perTransactionPaginator = paginator;
    if (this.dataSource) this.dataSource.paginator = paginator;
  }

  @ViewChild('rollingPaginator')
  set rollingPaginator(paginator: MatPaginator) {
    this._rollingPaginator = paginator;
    if (this.rollingData) this.rollingData.paginator = paginator;
  }

  constructor(
    private service: ApiService,
    private dialog: MatDialog,
    private cryptoService: CryptoEncodeService
  ) { }

  ngOnInit(): void {
    this.service.isCollapsed$.subscribe((isCollapsed: any) => {
      this.isCollapsed = isCollapsed;
    });

    this.fetchFee();
  }

  /** FILTER PREDICATE (Reusable) */
  createFilter(): (data: any, filter: string) => boolean {
    return (data: any, filter: string): boolean => {

      const searchTerms = JSON.parse(filter);

      const globalMatch =
        (data.fee_name || '').toLowerCase().includes(searchTerms.search) ||
        (data.program_code || '').toLowerCase().includes(searchTerms.search) ||
        (data.program_name || '').toLowerCase().includes(searchTerms.search) ||
        (data.transaction_type || '').toLowerCase().includes(searchTerms.search) ||
        (data.mcc || '').toLowerCase().includes(searchTerms.search);

      const programMatch =
        !searchTerms.program_code ||
        data.program_code === searchTerms.program_code;

      const statusMatch =
        !searchTerms.txn_status ||
        data.txn_status === searchTerms.txn_status;

      return globalMatch && programMatch && statusMatch;
    };
  }

  /** ---------------- PER TRANSACTION FILTERS ---------------- */

  applyPerTxnFilter(value: string) {
    this.perTxnFilterValues.search = value.trim().toLowerCase();

    if (this.dataSource) {
      this.dataSource.filter = JSON.stringify(this.perTxnFilterValues);
      this.dataSource.paginator?.firstPage();
    }
  }

  perTxnFilterChange(field: string, value: any) {
    this.perTxnFilterValues[field] = value;

    if (this.dataSource) {
      this.dataSource.filter = JSON.stringify(this.perTxnFilterValues);
      this.dataSource.paginator?.firstPage();
    }
  }

  /** ---------------- ROLLING FILTERS ---------------- */

  applyRollingFilter(value: string) {
    this.rollingFilterValues.search = value.trim().toLowerCase();

    if (this.rollingData) {
      this.rollingData.filter = JSON.stringify(this.rollingFilterValues);
      this.rollingData.paginator?.firstPage();
    }
  }

  rollingFilterChange(field: string, value: any) {
    this.rollingFilterValues[field] = value;

    if (this.rollingData) {
      this.rollingData.filter = JSON.stringify(this.rollingFilterValues);
      this.rollingData.paginator?.firstPage();
    }
  }

  /** FETCH DATA */

  fetchFee() {

    Notiflix.Loading.dots('Fetching...', {
      backgroundColor: 'rgba(0,0,0,0.8)',
      svgColor: '#3893da',
    });

    this.service.fetchAllFee().subscribe({

      next: (encryptedData: any) => {

        try {

          if (!encryptedData?.ResponseData) {
            Notiflix.Loading.remove();
            Notiflix.Notify.failure('Invalid encrypted response');
            return;
          }

          const encryptionKey = this.cryptoService.encryptionKey;

          const decryptedResponse = this.cryptoService.decryptResponse(
            encryptedData.ResponseData,
            encryptionKey
          );

          const data = JSON.parse(decryptedResponse);

          if (data.status === 'SUCCESS') {

            this.dataSource = new MatTableDataSource(
              data.perTransactionFee || []
            );

            this.rollingData = new MatTableDataSource(
              data.rollingReserveFee || []
            );

            /** Attach paginators */
            if (this._perTransactionPaginator) {
              this.dataSource.paginator = this._perTransactionPaginator;
            }

            if (this._rollingPaginator) {
              this.rollingData.paginator = this._rollingPaginator;
            }

            /** Attach filter predicates */
            this.dataSource.filterPredicate = this.createFilter();
            this.rollingData.filterPredicate = this.createFilter();

          } else {
            Notiflix.Notify.failure(data.statusDesc || 'Unknown error');
          }

          Notiflix.Loading.remove();

        } catch (error) {
          console.error('Decryption/Parsing error:', error);
          Notiflix.Loading.remove();
          Notiflix.Notify.failure('Error decrypting fee data');
        }
      },

      error: (err: any) => {
        console.error('API Error:', err);
        Notiflix.Loading.remove();
        Notiflix.Notify.failure('Failed to fetch fee details');
      }
    });
  }

  /** ACTIONS */

  addNewFee() {
    this.isEdit = false;
    this.editData = null;
    this.showFeeStepper = true;
  }

  exitStepper() {
    this.showFeeStepper = false;
    this.isEdit = false;
    this.editData = null;
  }

  report(rowData: any) {
    this.dialog.open(ReportComponent, {
      height: '75%',
      width: '70%',
      disableClose: true,
      data: rowData
    });
  }

  edit(element: any) {
    this.showFeeStepper = true;
    this.editData = element;
    this.isEdit = true;
  }

  deleteRow(rowData: any) {
    this.dialog.open(DeleteComponent, {
      disableClose: true,
      data: rowData
    });
  }
}
