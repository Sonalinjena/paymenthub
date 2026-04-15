import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';
@Component({
  selector: 'app-add-fee',
  templateUrl: './add-fee.component.html',
  styleUrls: ['./add-fee.component.scss']
})
export class AddFeeComponent implements OnInit {

  feeForm: FormGroup;
  programList: any;
  today = new Date();

  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private cryptoService:CryptoEncodeService,
    private dialogRef: MatDialogRef<AddFeeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.feeForm = this.fb.group({
      fee_name: ['', Validators.required],
      description: ['', Validators.required],
      transaction_type: ['', Validators.required],
      txn_status: ['', Validators.required],
      program_code: ['', Validators.required],
      program_name: ['', Validators.required],
      fee_model: ['', Validators.required],
      operation: ['', Validators.required],
      status: ['', Validators.required],
      value: [null, [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    this.feeForm.get('created_date')?.valueChanges.subscribe((createdDate) => {
      if (createdDate) {
        this.feeForm.patchValue({ updated_date: createdDate }, { emitEvent: false });
      }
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
        if (data.status === "SUCCESS" && data.Txn_type) {
          this.programList = data.Txn_type;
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

  onProgramSelect(programName: string) {
    const selected = this.programList.find((p: any) => p.Program_name === programName);
    if (selected) {
      this.feeForm.patchValue({ program_code: selected.Program_code });
    }
  }

onSubmit() {

  if (!this.feeForm.valid) return;

  const body = {
    fee_name: this.feeForm.value.fee_name,
    description: this.feeForm.value.description,
    transaction_type: this.feeForm.value.transaction_type,
    txn_status: (this.feeForm.value.txn_status || '').toUpperCase(),
    program_name: this.feeForm.value.program_name,
    program_code: this.feeForm.value.program_code,
    fee_model: this.feeForm.value.fee_model,
    operation: this.feeForm.value.operation,
    status: (this.feeForm.value.status || '').toUpperCase(),
    value: this.feeForm.value.value
  };

  const encryptionKey = this.cryptoService.encryptionKey;
  const encryptedBody = this.cryptoService.encryptRequest(
    JSON.stringify(body),
    encryptionKey
  );

  const requestPayload = {
    RequestData: encryptedBody
  };

  this.service.insertFee(requestPayload).subscribe({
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
          Notiflix.Notify.success(res.statusDesc);
          this.dialogRef.close();
          setTimeout(() => window.location.reload(), 2000);
        } else {
          Notiflix.Notify.failure(res.statusDesc);
        }

      } catch (err) {
        console.error("Decryption error:", err);
        Notiflix.Notify.failure("Error processing server response");
      }
    },
    error: (err) => {
      console.error("API Error:", err);
      Notiflix.Notify.failure("Failed to submit fee details");
    }
  });

}

  onCancel() {
    this.dialogRef.close();
  }

}
