import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/Services/api.service';
import * as Notiflix from 'notiflix';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-bank-level-success',
  templateUrl: './bank-level-success.component.html',
  styleUrls: ['./bank-level-success.component.scss']
})
export class BankLevelSuccessComponent implements OnInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('searchInput') searchInput!: ElementRef;

  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = ['bank_name', 'program', 'category', 'total_txn', 'success_percent'];
  
  pageSize = 5;
  isCollapsed = false;
  maxDate = new Date();

  private ALL_DATA: any[] = [
    {
      bank_name: "HDFC Bank",
      program: "PAYU",
      category: "UPI",
      success_percent: 96,
      total_txn: "22,340",
      failure_percent: 4,
    },
    {
      bank_name: "SBI",
      program: "VISA",
      category: "CARD",
      success_percent: 89,
      total_txn: "12,010",
      failure_percent: 11,
    },
    {
      bank_name: "ICICI",
      program: "IBMB",
      category: "NET BANKING",
      success_percent: 92,
      total_txn: "18,540",
      failure_percent: 8,
    },
    {
      bank_name: "Axis Bank",
      program: "RAZORPAY",
      category: "PAYMENT GATEWAY",
      success_percent: 78,
      total_txn: "9,120",
      failure_percent: 22,
    },
    {
      bank_name: "Kotak Bank",
      program: "PAYTM",
      category: "POS",
      success_percent: 84,
      total_txn: "4,900",
      failure_percent: 16,
      
    }
  ];

  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private cdRef: ChangeDetectorRef,
    private dialog: MatDialog,
    private cryptoService: CryptoEncodeService
  ) { }

  ngOnInit(): void {
    this.dataSource = new MatTableDataSource(this.ALL_DATA);

    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  exportCsv() {
    const rows = this.dataSource.data;
    const header = this.displayedColumns.join(",");

    const csvRows = rows.map(r =>
      this.displayedColumns.map(col => {
        let val = r[col];
        return `"${val ?? ""}"`;
      }).join(",")
    );

    const csv = [header, ...csvRows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bank-success-report.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  }
}