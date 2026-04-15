import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { MatDialog } from '@angular/material/dialog';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';
import { ReportComponent } from '../Dialogs/report/report.component';
import { MerchantFeeReportComponent } from '../Dialogs/merchant-fee-report/merchant-fee-report.component';
@Component({
  selector: 'app-merchant',
  templateUrl: './merchant.component.html',
  styleUrls: ['./merchant.component.scss']
})
export class MerchantComponent implements OnInit {

  @ViewChild('searchInput') searchInput!: ElementRef;
  getKeys(obj: any): string[] {
    return Object.keys(obj);
  }

  searchTerm: any;

  originalData!: any[];
  displayedColumns: string[] = [
    "merchant_id",
    "name",
    "admin",
    "mcc",
    "kyc_status",
    "created_date",
    "updated_date",
    "action"
  ];
  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  pageSize = 5;
  isCollapsed: any = false;
  selectedReportData: any = null;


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
    this.fetchMerchants();

  }


  fetchMerchants() {
    Notiflix.Loading.standard("Fetching Merchant Data...");

    this.service.fetchAllMerchantDetails().subscribe({
      next: (res: any) => {
        Notiflix.Loading.remove();

        if (!res) {
          return Notiflix.Notify.failure("Empty server response");
        }

        // SUCCESS CASE
        if (res.status === 0 && Array.isArray(res.data)) {
          this.originalData = res.data;
          this.dataSource = new MatTableDataSource(res.data);

          if (this.paginator) {
            this.paginator.firstPage();
            this.dataSource.paginator = this.paginator;
          }

          return;
        }
        Notiflix.Notify.failure(res.statusDesc || "Failed to fetch merchant data");
      },

      error: (err) => {
        Notiflix.Loading.remove();
        console.error("API Error:", err);

        Notiflix.Notify.failure(
          err?.error?.statusDesc || "Unable to fetch merchant data. Try again."
        );
      }
    });
  }


  // report(rowData: any) {
  //   this.dialog.open(ReportComponent, {
  //     height: '75%',
  //     width: '70%',
  //     enterAnimationDuration: '300ms',
  //     exitAnimationDuration: '300ms',
  //     disableClose: true,
  //     data: rowData,
  //     restoreFocus: false,
  //     autoFocus: false,
  //   });
  // }

report(rowData: any) {
  console.log("Clicked Row Data:", rowData);
  this.selectedReportData = rowData;
}

backToList() {
  this.selectedReportData = null;
}

  merchantFeeReport(rowData: any) {
    this.dialog.open(MerchantFeeReportComponent, {
      height: '75%',
      width: '70%',
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms',
      disableClose: true,
      data: rowData,
      restoreFocus: false,
      autoFocus: false,
    });
  }


  handleProgramClick(category: string, program: any) {
  const rowData = {
    merchant_id: this.selectedReportData.merchant_id,
    program_category: category,
    ...program
  };

  this.dialog.open(MerchantFeeReportComponent, {
      height: '75%',
      width: '70%',
      enterAnimationDuration: '300ms',
      exitAnimationDuration: '300ms',
      disableClose: true,
      data: rowData,
      restoreFocus: false,
      autoFocus: false,
    });
}


}
