import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-program-config',
  templateUrl: './program-config.component.html',
  styleUrls: ['./program-config.component.scss']
})
export class ProgramConfigComponent implements OnInit {
  adminForm!: FormGroup;
  programForm!: FormGroup;
  @Output() cancel = new EventEmitter();

  programList: any[] = []; // Fill with API data
  selectedPrograms: any[] = [];

  programColumns = ['select', 'id', 'category', 'name', 'code'];
  reviewColumns = ['Program_category', 'Program_name', 'Program_code',];

  admin: any;
  originalData!: any[];
  mainDataSource = new MatTableDataSource<any>([]);   // for your main program list
  reviewDataSource = new MatTableDataSource<any>([]);
  @ViewChild('reviewPaginator') reviewPaginator!: MatPaginator; // separate paginator for review table
  @ViewChild('mainPaginator') mainPaginator!: MatPaginator;
  pageSize = 5;
  constructor(private fb: FormBuilder,
    private service: ApiService,
    private dialog: MatDialog,
    private cryptoService: CryptoEncodeService) {

    this.admin = sessionStorage.getItem('admin')
  }

  ngOnInit(): void {

    this.adminForm = this.fb.group({
      admin_name: [this.admin, Validators.required]
    });

    // Step 2
    this.programForm = this.fb.group({
      programs: [[]]
    });

    this.fetchPrograms();

  }

  fetchPrograms() {
    this.service.fetchAllProgram().subscribe({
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
          if (data.status === "SUCCESS" && data.unmapped_txn) {
            this.originalData = data.unmapped_txn;
            this.mainDataSource = new MatTableDataSource(this.originalData);
            this.mainDataSource.paginator = this.mainPaginator;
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


  toggleSelection(row: any) {
    const programCode = row.program_code || row.Program_code;

    if (this.isSelected(row)) {
      this.selectedPrograms = this.selectedPrograms.filter(
        (p) => (p.program_code || p.Program_code) !== programCode
      );
    } else {
      this.selectedPrograms = [...this.selectedPrograms, row];
    }

    this.programForm.get('programs')?.setValue(this.selectedPrograms);

    // ✅ Update table datasource once
    this.reviewDataSource.data = this.selectedPrograms;

    console.log('Selected programs:', this.selectedPrograms);
  }

  isSelected(row: any): boolean {
    const programCode = row.id || row.id;
    return this.selectedPrograms.some(
      (p) => (p.id || p.id) === programCode
    );
  }



  submitConfig() {
    // const finalPayload = {
    //   admin: this.adminForm.value.admin_name,
    //   programs: this.selectedPrograms
    // };

    const finalPayload = {
      admin_name: this.adminForm.value.admin_name,
      program_ids: this.selectedPrograms.map(p => p.id)
    };

    console.log(finalPayload, 'final payload');


    const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(finalPayload),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    this.service.program_config(requestPayload).subscribe({
      next: (encryptedResponse: any) => {

        try {
          if (!encryptedResponse?.ResponseData) {
            Notiflix.Notify.failure("Invalid encrypted response");
            return;
          }
          const decrypted = this.cryptoService.decryptResponse(
            encryptedResponse.ResponseData,
            encryptionKey
          );

          const res = JSON.parse(decrypted);
          if (res.status == "SUCCESS") {
            Notiflix.Notify.success(res.statusDesc);
            setTimeout(() => {
              window.location.reload();
            }, 2000);
          } else {
            Notiflix.Notify.failure(res.statusDesc)
          }
        } catch (error) {
          console.error("Decryption error:", error);
          Notiflix.Notify.failure("Error processing server response");
        }

      },
      error: (err: any) => {
        console.error('API Error:', err);
      }
    })

    console.log("Final Submission:", finalPayload);

  }
}
