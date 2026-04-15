import { Component, ElementRef, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-admin-program',
  templateUrl: './admin-program.component.html',
  styleUrls: ['./admin-program.component.scss']
})
export class AdminProgramComponent implements OnInit {

  @ViewChild('searchInput') searchInput!: ElementRef;
  @ViewChild('confirmDialog') confirmDialog!: TemplateRef<any>;

  searchTerm: any;
  showFeeStepper = false;
  selectedProgram: any = null; // ✅ store selected row

  displayedColumns: string[] = [
    'id',
    "admin_name",
    "program_category",
    "program_name",
    "program_code",
    'action'
  ];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  dataSource!: MatTableDataSource<any>;

  pageSize = 5;
  isCollapsed: any = false;
  editData: any;
  isEdit!: boolean;
  transactionData!: any[];
  rollingReserve!: any[];
  admin: any;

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
    this.fetchProgramsByadm();
    this.admin = sessionStorage.getItem('admin');
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  remove(element: any) {
    console.log(element, 'element');
     this.selectedProgram = element;
    this.dialog.open(this.confirmDialog, {
      width: '400px',
      disableClose: true,
    });

  }
  // fetchProgramsByadm() {
  //   Notiflix.Loading.dots('Fetching...', {
  //     backgroundColor: 'rgba(0,0,0,0.8)',
  //     svgColor: '#3893da',
  //   });

  //   this.service.fetchAllProgramByAdmin().subscribe({
  //     next: (res: any) => {
  //       Notiflix.Loading.remove();

  //       // Validate API structure
  //       if (!res) {
  //         Notiflix.Notify.failure("Empty response from server");
  //         return;
  //       }

  //       // Assign table datasource
  //       this.dataSource = new MatTableDataSource(res.data);
  //       this.dataSource.paginator = this.paginator;


  //     },

  //     error: (err: any) => {
  //       Notiflix.Loading.remove();
  //       console.error("API Error:", err);
  //       Notiflix.Notify.failure("Failed to fetch rental details");
  //     }
  //   });
  // }

  fetchProgramsByadm() {
    Notiflix.Loading.dots('Fetching...', {
      backgroundColor: 'rgba(0,0,0,0.8)',
      svgColor: '#3893da',
    });

    this.service.fetchAllProgramByAdmin().subscribe({
      next: (encryptedRes: any) => {
        try {
          // Validate response format
          if (!encryptedRes?.ResponseData) {
            Notiflix.Loading.remove();
            Notiflix.Notify.failure("Invalid encrypted response from server");
            return;
          }

          // Decrypt response
          const encryptionKey = this.cryptoService.encryptionKey;
          const decrypted = this.cryptoService.decryptResponse(
            encryptedRes.ResponseData,
            encryptionKey
          );

          const res = JSON.parse(decrypted);

          // Validate decrypted data
          if (!res?.data) {
            Notiflix.Loading.remove();
            Notiflix.Notify.failure("No program data found");
            return;
          }

          // Assign data to table
          this.dataSource = new MatTableDataSource(res.data);
          this.dataSource.paginator = this.paginator;

          Notiflix.Loading.remove();

        } catch (error) {
          console.error("Decryption/Parsing Error:", error);
          Notiflix.Loading.remove();
          Notiflix.Notify.failure("Error decrypting program data");
        }
      },

      error: (err: any) => {
        console.error("API Error:", err);
        Notiflix.Loading.remove();
        Notiflix.Notify.failure("Failed to fetch program details");
      }
    });
  }
confirmRemove() {
  if (!this.selectedProgram) return;

  const body = {
    admin_name: this.admin,
    program_ids: [this.selectedProgram.program_id],
  };

  // 🔐 Encrypt request (if your API expects encrypted payload)
  const encryptionKey = this.cryptoService.encryptionKey;
  const encryptedBody = {
    RequestData: this.cryptoService.encryptRequest(
      JSON.stringify(body),
      encryptionKey
    ),
  };

  this.service.unmapProgram(encryptedBody).subscribe({
    next: (encryptedData: any) => {
      try {
        // ✅ Validate response
        if (!encryptedData?.ResponseData) {
          Notiflix.Notify.failure("Invalid encrypted response");
          return;
        }

        // 🔓 Decrypt response
        const decryptedResponse = this.cryptoService.decryptResponse(
          encryptedData.ResponseData,
          encryptionKey
        );

        const data = JSON.parse(decryptedResponse);

        // ✅ Handle business response
        if (data.status === 'SUCCESS') {
          Notiflix.Notify.success(data.statusDesc);
          this.dialog.closeAll();
          this.selectedProgram = null;

          // 🔄 Refresh table
          this.fetchProgramsByadm();
        } else {
          Notiflix.Notify.failure(
            data.statusDesc || 'Failed to remove'
          );
        }

      } catch (error) {
        console.error("Decryption / Parsing error:", error);
        Notiflix.Notify.failure("Error decrypting remove response");
      }
    },

    error: (err: any) => {
      console.error('Remove error:', err);
      Notiflix.Notify.failure('Failed to remove program');
    },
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
