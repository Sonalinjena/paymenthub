import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-insert-program',
  templateUrl: './insert-program.component.html',
  styleUrls: ['./insert-program.component.scss']
})
export class InsertProgramComponent implements OnInit {

  programForm: FormGroup;
  programList: any;
  today = new Date();
  progCategories: string[] = [];

  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private cryptoService: CryptoEncodeService,
    private dialogRef: MatDialogRef<InsertProgramComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.programForm = this.fb.group({
      program_name: ['', Validators.required],
      program_cat: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.fetchProgCategory();
  }

  fetchProgCategory() {
    this.service.fetchAllProgramCategory().subscribe({
      next: (encryptedData: any) => {
        try {
          // Validate response
          if (!encryptedData?.ResponseData) {
            Notiflix.Notify.failure("Invalid encrypted response");
            return;
          }

          // Decrypt response
          const encryptionKey = this.cryptoService.encryptionKey;
          const decryptedResponse = this.cryptoService.decryptResponse(
            encryptedData.ResponseData,
            encryptionKey
          );

          // Parse JSON
          const data = JSON.parse(decryptedResponse);

          // Validate business response
          if (data.status === "SUCCESS" && Array.isArray(data.categories)) {
            this.progCategories = data.categories.map(
              (c: { category_code: any }) => c.category_code
            );
          } else {
            Notiflix.Notify.failure(
              data.status_desc || "Failed to fetch program categories"
            );
          }

        } catch (error) {
          console.error("Decryption / Parsing error:", error);
          Notiflix.Notify.failure("Error decrypting category data");
        }
      },

      error: (err: any) => {
        console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to fetch program categories");
      }
    });
  }

  onSubmit() {
    if (!this.programForm.valid) return;

    const body = {
      program_name: this.programForm.value.program_name.toUpperCase(),
      category: this.programForm.value.program_cat.toUpperCase()
    };

    const encryptionKey = this.cryptoService.encryptionKey;

    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(body),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    this.service.insertProgram(requestPayload).subscribe({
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

          if (res.status === "SUCCESS") {
            Notiflix.Notify.success(res.status_desc);
            this.dialogRef.close();

            setTimeout(() => window.location.reload(), 2000);

          } else {
            Notiflix.Notify.failure(res.statusDesc || "Program creation failed");
          }

        } catch (error) {
          console.error("Decryption error:", error);
          Notiflix.Notify.failure("Failed to process server response");
        }
      },

      error: (err: any) => {
        console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to create program");
      }
    });
  }

  onCancel() {
    this.dialogRef.close();
  }

}
