import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/Services/api.service';
import * as Notiflix from 'notiflix';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-settlement-reports',
  templateUrl: './settlement-reports.component.html',
  styleUrls: ['./settlement-reports.component.scss']
})
export class SettlementReportsComponent implements OnInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
   @ViewChild('searchInput') searchInput!: ElementRef;
 
   dataSource!: MatTableDataSource<any>;
  //  displayedColumns: string[] = [
  //    'fee_name',
  //    'fee_model',
  //    'transaction_type',
  //    'txn_id',
  //    'userid',
  //    'txn_status',
  //    'operation',
  //    'program_code',
  //    'created_date'
  //  ];


 
   // date filters
   displayedColumns: string[] = [];
   start = new FormControl();
   end = new FormControl();
 
   pageSize = 5;
   isCollapsed = false;
   maxDate = new Date(); // ⬅️ restricts both pickers to today or earlier
 
   // store all transactions for filtering
   private ALL_DATA: any[] = [];
 
   constructor(
     private fb: FormBuilder,
     private service: ApiService,
     private cdRef: ChangeDetectorRef,
     private dialog: MatDialog,
     private cryptoService: CryptoEncodeService
   ) { }
 
   ngOnInit(): void {
     this.fetchSettlementReports();
   }
 
   ngAfterViewInit() {
     this.dataSource.paginator = this.paginator;
   }
 
   /** Filter by date */
 applyDateFilter() {
   const start = this.start.value ? new Date(this.start.value).setHours(0, 0, 0, 0) : null;
   const end = this.end.value ? new Date(this.end.value).setHours(23, 59, 59, 999) : null;
   const today = new Date().setHours(23, 59, 59, 999);
 
   if (start && end && start > end) {
     Notiflix.Notify.failure(' Start date cannot be after end date.');
     return;
   }
 
   if ((start && start > today) || (end && end > today)) {
     Notiflix.Notify.failure('Dates cannot be in the future.');
     return;
   }
 
   const filtered = this.ALL_DATA.filter((d) => {
     const t = new Date(d.created_date).getTime();
     if (start && end) return t >= start && t <= end;
     if (start) return t >= start;
     if (end) return t <= end;
     return true;
   });
 
   this.dataSource.data = filtered;
   if (this.paginator) this.paginator.firstPage();
 
   if (filtered.length > 0) {
     Notiflix.Notify.success(` ${filtered.length} record${filtered.length > 1 ? 's' : ''} found.`);
   } else {
     Notiflix.Notify.info('No records found for the selected date range.');
   }
 }
 
   clearDateFilter() {
     this.start.reset();
     this.end.reset();
     this.dataSource.data = this.ALL_DATA;
   }
 
   /** Export CSV for current filtered table */
  //  exportCsv() {
  //    const rows = this.dataSource.data;
  //    const headers = this.displayedColumns.join(',');
  //    const csv = [headers]
  //      .concat(
  //        rows.map(
  //          (r) =>
  //            [
  //              r.fee_name,
  //              r.fee_type,
  //              r.description,
  //              r.transaction_type,
  //              r.transaction_status,
  //              r.created_date,
  //              r.updated_date
  //            ].join(',')
  //        )
  //      )
  //      .join('\n');
 
  //    const blob = new Blob([csv], { type: 'text/csv' });
  //    const url = window.URL.createObjectURL(blob);
  //    const a = document.createElement('a');
  //    a.href = url;
  //    a.download = 'report-analytics.csv';
  //    a.click();
  //    window.URL.revokeObjectURL(url);
  //  }

  //All data in excel sheet
  exportCsv() {
  const rows = this.dataSource.data;

  const header = this.displayedColumns.join(",");

  const csvRows = rows.map(r =>
  this.displayedColumns.map(col => {
    let val = r[col];

    // Format date fields
    if (col === "created_date" || col === "modification_date") {
      val = val ? new Date(val).toLocaleString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }) : "";
    }

    if (col === "txn_id" || col === "userid") {
      return `"=""${val}"""`
    }

    return `"${val ?? ""}"`;

  }).join(",")
);


  const csv = [header, ...csvRows].join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "settlement-report.csv";
  a.click();
  window.URL.revokeObjectURL(url);
}

  fetchSettlementReports() {
    this.service.fetchSettlementReports().subscribe({
      next: (encryptedData: any) => {
        try {
          if (!encryptedData?.ResponseData) {
            Notiflix.Notify.failure("Invalid encrypted response");
            return;
          }
          const encryptionKey = this.cryptoService.encryptionKey;
          const decryptedResponse = this.cryptoService.decryptResponse(
            encryptedData.ResponseData,
            encryptionKey
          );
          const data = JSON.parse(decryptedResponse);
          console.log(data, 'reports data');

          //  if (data.status === "SUCCESS" && data.txnFeeLogs) {
          //    this.ALL_DATA = data.txnFeeLogs;
          //    this.dataSource = new MatTableDataSource(data.txnFeeLogs);
          //    this.dataSource.paginator = this.paginator;
          //  } else {
          //    Notiflix.Notify.failure(data.statusDesc || "Failed to fetch programs");
          //  }

          if (data.status === "SUCCESS" && data.txnFeeLogs?.length) {

            this.ALL_DATA = data.txnFeeLogs;

            // AUTO-GENERATE columns from API response
            this.displayedColumns = Object.keys(this.ALL_DATA[0]);
            const hiddenColumns = ['fee_name', 'fee_type', 'fee_model'];

            // Filter displayed columns
            this.displayedColumns = this.displayedColumns.filter(
              col => !hiddenColumns.includes(col)
            );

            this.dataSource = new MatTableDataSource(this.ALL_DATA);
            this.dataSource.paginator = this.paginator;

          } else {
            Notiflix.Notify.failure(data.statusDesc || "Failed to fetch programs");
          }

        } catch (error) {
          console.error("Decryption / Parsing error:", error);
          Notiflix.Notify.failure("Error decrypting program data");
        }
      },

      error: (err: any) => {
        console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to fetch programs");
      }
    });
  }

}
