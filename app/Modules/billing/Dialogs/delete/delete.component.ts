import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import * as Notiflix from 'notiflix';
import { Notify } from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.scss']
})
export class DeleteComponent implements OnInit {
  fee_code: any;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    private service: ApiService,
    private cryptoService: CryptoEncodeService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.fee_code = this.data.fee_code;
  }
  close() {
    this.dialogRef.close(false);
  }



  confirm() {
    const body = {
      fee_code: this.data.fee_code
    }

    const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(body),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    this.service.deleteFee(requestPayload).subscribe({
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
          if (res.status === 'SUCCESS') {
            Notify.success(res.statusDesc);
            setTimeout(() => {
              window.location.reload();
            }, 2000);
          } else {
            Notify.failure(res.statusDesc);
          }
        } catch (error) {
          console.error("Decryption error:", error);
          Notiflix.Notify.failure("Error processing server response");
        }

      },
      error: (err: any) => {
         console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to delete fee.");
      }
    })

    this.dialogRef.close(false);
  }
}
