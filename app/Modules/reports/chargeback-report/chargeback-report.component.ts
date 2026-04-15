import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/Services/api.service';
import * as Notiflix from 'notiflix';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-chargeback-report',
  templateUrl: './chargeback-report.component.html',
  styleUrls: ['./chargeback-report.component.scss']
})
export class ChargebackReportComponent implements OnInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('searchInput') searchInput!: ElementRef;

  dataSource = new MatTableDataSource<any>([]);
  // date filters
  displayedColumns: string[] = [];
  start = new FormControl();
  end = new FormControl();
  rrn_number: string = '';
  merchant_id: string = '';
  status: string = '';
  sub_status: string = '';

  statusList = ['NEW', 'RESUBMITTED'];
  subStatusList = ['NEW'];

  pageSize = 5;
  isCollapsed = false;
  maxDate = new Date();

  priorityKeys = [
    "user_name",
    "user_id",
    "rrn",
    "txn_id",
    "created_date",
    "merchant_status",
    "merchant_sub_status",
    "internal_status",
    "internal_sub_status",
    "adj_date",
    "remitter",
    "beneficiery"
  ];


  // store all transactions for filtering
  private ALL_DATA: any[] = [
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 316944306822,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-11",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI316944306822",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 779959934479524,
      "wallet_chargeback_flag": true,
      "wallet_status": "Hold",
      "wallet_status_desc": "Wallet_Hold",
      "wallet_transaction_id": 557237577879393117,
      "wallet_status_code": 20,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 318810277355,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-11",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI318810277355",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 863885769485720,
      "wallet_chargeback_flag": true,
      "wallet_status": "Hold",
      "wallet_status_desc": "Wallet_Hold",
      "wallet_transaction_id": 557237581939478022,
      "wallet_status_code": 20,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 353248829721,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-11",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI353248829721",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 989930695210210,
      "wallet_chargeback_flag": true,
      "wallet_status": "Hold",
      "wallet_status_desc": "Wallet_Hold",
      "wallet_transaction_id": 557237585496249181,
      "wallet_status_code": 20,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 318594974682,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-31",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI318594974682",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 458796614411591,
      "wallet_chargeback_flag": true,
      "wallet_status": "SUCCESS",
      "wallet_status_desc": "Successfully cleared transaction",
      "wallet_transaction_id": 458796614411591,
      "wallet_status_code": 20,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 353257853933,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-11",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI353257853933",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 326383963327200,
      "wallet_chargeback_flag": true,
      "wallet_status": "Hold",
      "wallet_status_desc": "Wallet_Hold",
      "wallet_transaction_id": 557248717615272797,
      "wallet_status_code": 20,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 318553589008,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-11",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI318553589008",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 368106035570728,
      "wallet_chargeback_flag": false,
      "wallet_status": null,
      "wallet_status_desc": null,
      "wallet_transaction_id": null,
      "wallet_status_code": null,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 318796057031,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-11",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI318796057031",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 716419220206062,
      "wallet_chargeback_flag": true,
      "wallet_status": "Hold",
      "wallet_status_desc": "Wallet_Hold",
      "wallet_transaction_id": 557259299626161016,
      "wallet_status_code": 20,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
    {
      "user_id": 715124,
      "user_name": "NSDLM0000000103",
      "email": "xjdjjdjdnn@gmail.com",
      "mobile_number": 7654323456,
      "admin_name": "nsdlmaadmin",
      "bank_code": "Common",
      "adj_date": "2025-05-25",
      "adj_type": "Chargeback Raise",
      "remitter": "AXB",
      "beneficiery": "FIP",
      "txn_date": "2025-05-25",
      "txn_time": "22:32:25",
      "rrn": 318131177608,
      "terminal_id": 159211,
      "ben_mobile_no": 7064001003218000105,
      "rem_mobile_no": 9211001000012385280,
      "txn_amount": 1,
      "adj_amount": 1,
      "gl_no": 3218000105,
      "created_date": "2025-07-11",
      "created_by": "internal_team",
      "updated_date": "2025-07-11",
      "updated_by": "internal_team",
      "status_code": 1,
      "internal_status": "Chargeback Raise",
      "internal_sub_status": "Chargeback New",
      "merchant_status": "Chargeback Raise",
      "merchant_sub_status": "Chargeback New",
      "chargeback_id": "CommonUPI318131177608",
      "product": "UPI",
      "process_id": null,
      "status": "NEW",
      "sub_status": "NEW",
      "merchant_reject_doc": null,
      "internal_reject_doc": null,
      "wallet_id": 5,
      "txn_id": 672942738718585,
      "wallet_chargeback_flag": true,
      "wallet_status": "Hold",
      "wallet_status_desc": "Wallet_Hold",
      "wallet_transaction_id": 557237565715911517,
      "wallet_status_code": 20,
      "merchant_id": 715124,
      "internal_remarks": "Chargeback Raise",
      "merchant_remarks": "Chargeback Raise",
      "sub_status_code": "01",
      "final_code": 101,
      "chargeback_adj_date": null,
      "pre_arbitration_adj_date": null,
      "arbitration_adj_date": null,
      "lein_amount": null,
      "tat_date": null
    },
  ]

  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private cdRef: ChangeDetectorRef,
    private dialog: MatDialog,
    private cryptoService: CryptoEncodeService
  ) { }

  ngOnInit(): void {
    this.initializeTableData(); // <-- FIX: Initialize data and columns
    // this.fetchSettlementReports();
  }

  ngAfterViewInit() {
    if (this.dataSource) { // <-- FIX: Added null check
      this.dataSource.paginator = this.paginator;
    }
  }

  getOrderedKeys(obj: any) {
    const allKeys = Object.keys(obj);

    // 1️⃣ First take the priority keys (only those present in the object)
    const ordered = this.priorityKeys.filter(k => allKeys.includes(k));

    // 2️⃣ Then add all remaining keys
    const rest = allKeys.filter(k => !this.priorityKeys.includes(k));

    return [...ordered, ...rest];
  }


  formatHeader(column: string): string {
    return column
      .replace(/_/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
  }

  private initializeTableData(): void {
  if (this.ALL_DATA && this.ALL_DATA.length > 0) {

    this.dataSource = new MatTableDataSource(this.ALL_DATA);

    const firstRow = this.ALL_DATA[0];
    const allKeys = Object.keys(firstRow);

    // Your priority keys
    const priorityKeys = [
      "user_name",
      "user_id",
      "rrn",
      "txn_id",
      "created_date",
      "merchant_status",
      "merchant_sub_status",
      "internal_status",
      "internal_sub_status",
      "adj_date",
      "remitter",
      "beneficiery"
    ];

    const orderedPriority = priorityKeys.filter(k => allKeys.includes(k));
    const restKeys = allKeys.filter(k => !priorityKeys.includes(k));
    this.displayedColumns = [...orderedPriority, ...restKeys];

  } else {
    this.dataSource = new MatTableDataSource<any>();
  }
}

  applyDateFilter() {
  const start = this.start?.value
    ? new Date(this.start.value).setHours(0, 0, 0, 0)
    : null;

  const end = this.end?.value
    ? new Date(this.end.value).setHours(23, 59, 59, 999)
    : null;

  const today = new Date().setHours(23, 59, 59, 999);

  const rrnValue = this.rrn_number?.toString().trim() || null;
const merchantIdValue = this.merchant_id?.toString().trim() || null;
const statusValue = this.status || null;
const subStatusValue = this.sub_status || null;


  if (start && end && start > end) {
    Notiflix.Notify.failure('Start date cannot be after end date.');
    return;
  }

  if ((start && start > today) || (end && end > today)) {
    Notiflix.Notify.failure('Dates cannot be in the future.');
    return;
  }

  // MAIN FILTERING -------------------------------------------------
  const filtered = this.ALL_DATA.filter((d) => {
    const t = new Date(d.created_date).getTime();

    // 1️⃣ DATE FILTER
    if (start && end && !(t >= start && t <= end)) return false;
    if (start && !(t >= start)) return false;
    if (end && !(t <= end)) return false;

    // 2️⃣ RRN FILTER
    if (rrnValue && d.rrn?.toString() !== rrnValue) return false;

    // 3️⃣ MERCHANT ID FILTER
    if (merchantIdValue && d.merchant_id?.toString() !== merchantIdValue) return false;

    // 4️⃣ STATUS FILTER
    if (statusValue && d.status !== statusValue) return false;

    // 5️⃣ SUB-STATUS FILTER
    if (subStatusValue && d.sub_status !== subStatusValue) return false;

    return true;
  });

  // UPDATE TABLE -------------------------------------------------
  this.dataSource.data = filtered;
  if (this.paginator) this.paginator.firstPage();

  // NOTIFICATIONS -------------------------------------------------
  if (filtered.length > 0) {
    Notiflix.Notify.success(
      `${filtered.length} record${filtered.length > 1 ? 's' : ''} found.`
    );
  } else {
    Notiflix.Notify.info('No records found for the selected filter criteria.');
  }
}

  clearDateFilter() {
    this.start.reset();
    this.end.reset();
    this.dataSource.data = this.ALL_DATA;
  }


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