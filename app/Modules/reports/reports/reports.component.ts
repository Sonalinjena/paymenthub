import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/Services/api.service';
import * as Notiflix from 'notiflix';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('searchInput') searchInput!: ElementRef;

  dataSource!: MatTableDataSource<any>;
  displayedColumns: string[] = [
    'fee_name',
    'description',
    'amount',
    'transaction_type',
    'transaction_status',
    'creation_date',
    'modification_date',
  ];

  // date filters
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
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.ALL_DATA = this.generateDummyData();
    this.dataSource = new MatTableDataSource(this.ALL_DATA);
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  /** Generate some dummy rows */
  private generateDummyData() {
    return [
      {
        fee_name: 'Processing Fee',
        fee_type: 'Service',
        description: 'Charged on every transaction',
        transaction_type: 'Credit',
        transaction_status: 'SUCCESS',
        created_date: '2025-11-01T10:30:00Z',
        updated_date: '2025-11-02T09:00:00Z',
        amount: '3000'
      },
      {
        fee_name: 'Maintenance Fee',
        fee_type: 'Subscription',
        description: 'Monthly platform maintenance charge',
        transaction_type: 'Debit',
        transaction_status: 'FAILED',
        created_date: '2025-10-22T14:12:00Z',
        updated_date: '2025-10-23T16:30:00Z',
        amount: '3000'

      },
      {
        fee_name: 'Gateway Fee',
        fee_type: 'Transaction',
        description: 'Payment gateway charges per transaction',
        transaction_type: 'Credit',
        transaction_status: 'PENDING',
        created_date: '2025-10-30T11:45:00Z',
        updated_date: '2025-10-31T12:00:00Z',
        amount: '3000'

      },
      {
        fee_name: 'Penalty Charge',
        fee_type: 'One-time',
        description: 'Applied for delayed payment processing',
        transaction_type: 'Debit',
        transaction_status: 'SUCCESS',
        created_date: '2025-09-18T09:20:00Z',
        updated_date: '2025-09-19T11:00:00Z',
        amount: '3000'

      }
    ];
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
  exportCsv() {
    const rows = this.dataSource.data;
    const headers = this.displayedColumns.join(',');
    const csv = [headers]
      .concat(
        rows.map(
          (r) =>
            [
              r.fee_name,
              r.fee_type,
              r.description,
              r.transaction_type,
              r.transaction_status,
              r.created_date,
              r.updated_date
            ].join(',')
        )
      )
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'report-analytics.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
