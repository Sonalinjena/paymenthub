import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/Services/api.service';
import * as Notiflix from 'notiflix';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-compliance-reporting',
  templateUrl: './compliance-reporting.component.html',
  styleUrls: ['./compliance-reporting.component.scss']
})
export class ComplianceReportingComponent implements OnInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild('searchInput') searchInput!: ElementRef;

  dataSource!: MatTableDataSource<any>;
  // date filters
  displayedColumns: string[] = [];
  start = new FormControl();
  end = new FormControl();
  username = new FormControl();

  pageSize = 5;
  isCollapsed = false;
  maxDate = new Date();


  private ALL_DATA: any[] = [
  {
    login_id: "999999999120",
    user_id: "EPBRAJ0123",
    first_name: "SUNDARLAL",
    last_name: "TARO",
    user_role: "ROLE_RETAILER",
    ip_address: "192.168.1.10",
    mobile_number: "7054321987",
    email: "sundarlal@mail.com",
    lat_long: "21.2514, 81.6296",
    city: "Raipur",
    action: "login", 
    action_time: "03/14/2025 05:22 AM",
    // logout_time: "03/14/2025 06:10 AM"
  },
  {
    login_id: "999999999121",
    user_id: "EPBRAJ0124",
    first_name: "SUNIL",
    last_name: "PRAHMAN",
    user_role: "ROLE_RETAILER",
    ip_address: "192.168.1.11",
    mobile_number: "7054321990",
    email: "sunil.p@mail.com",
    lat_long: "20.9553, 85.0985",
    city: "Bhubaneswar",
    action: "view user", 
    action_time: "03/14/2025 07:12 AM",
    // logout_time: "03/14/2025 07:55 AM"
  },
  {
    login_id: "999999999122",
    user_id: "EPBRAJ0125",
    first_name: "MANJUNATHA",
    last_name: "REDDAPPA",
    user_role: "ROLE_DISTRIBUTOR",
    ip_address: "192.168.1.14",
    mobile_number: "7065437821",
    email: "manjunath@mail.com",
    lat_long: "17.3850, 78.4867",
    city: "Hyderabad",
    action: "password change", 
    action_time: "03/14/2025 08:30 AM",
    // logout_time: "03/14/2025 09:15 AM"
  },
  {
    login_id: "999999999123",
    user_id: "EPBRAJ0126",
    first_name: "ASHOK",
    last_name: "KISHANMAR",
    user_role: "ROLE_RETAILER",
    ip_address: "192.168.1.20",
    mobile_number: "7088654321",
    email: "ashok@mail.com",
    lat_long: "19.0760, 72.8777",
    city: "Mumbai",
    action: "email id updation", 
    action_time: "03/14/2025 11:42 AM",
    // logout_time: "03/14/2025 12:30 PM"
  },
  {
    login_id: "999999999124",
    user_id: "EPBRAJ0127",
    first_name: "SURESH CHANDRA",
    last_name: "PRAMANIK",
    user_role: "ROLE_DISTRIBUTOR",
    ip_address: "192.168.1.22",
    mobile_number: "9876543201",
    email: "suresh@mail.com",
    lat_long: "22.5726, 88.3639",
    city: "Kolkata",
    action: "phone number change", 
    action_time: "03/14/2025 09:45 AM",
    // logout_time: "03/14/2025 10:18 AM"
  },
  {
    login_id: "999999999125",
    user_id: "EPBRAJ0128",
    first_name: "KAILASH",
    last_name: "RABHA",
    user_role: "ROLE_RETAILER",
    ip_address: "192.168.1.24",
    mobile_number: "9090901234",
    email: "kailash@mail.com",
    lat_long: "26.1445, 91.7362",
    city: "Guwahati",
    action: "address change", 
    action_time: "03/14/2025 10:12 AM",
    // logout_time: "03/14/2025 11:00 AM"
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
    this.displayedColumns = Object.keys(this.ALL_DATA[0]);

    this.dataSource = new MatTableDataSource(this.ALL_DATA);

    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  /** Filter by date */
 applyDateFilter() {
  const start = this.start.value ? new Date(this.start.value).setHours(0, 0, 0, 0) : null;
  const end = this.end.value ? new Date(this.end.value).setHours(23, 59, 59, 999) : null;
  const username = this.username.value?.trim()?.toLowerCase();

  const today = new Date().setHours(23, 59, 59, 999);

  if (start && end && start > end) {
    Notiflix.Notify.failure('Start date cannot be after end date.');
    return;
  }

  if ((start && start > today) || (end && end > today)) {
    Notiflix.Notify.failure('Dates cannot be in the future.');
    return;
  }

  const filtered = this.ALL_DATA.filter((d) => {
    // Convert login_time safely (your format: "03/14/2025 05:22 AM")
    const t = d.login_time ? new Date(d.login_time).getTime() : null;

    const matchesDate =
      (!start && !end) ||
      (start && !end && t && t >= start) ||
      (!start && end && t && t <= end) ||
      (start && end && t && t >= start && t <= end);

    const matchesUsername =
      !username || d.user_id?.toLowerCase().includes(username);

    return matchesDate && matchesUsername;
  });

  this.dataSource.data = filtered;
  if (this.paginator) this.paginator.firstPage();

  if (filtered.length > 0) {
    Notiflix.Notify.success(`${filtered.length} record(s) found.`);
  } else {
    Notiflix.Notify.info('No matching records found.');
  }
}


  clearDateFilter() {
  this.start.reset();
  this.end.reset();
  this.username.reset();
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
