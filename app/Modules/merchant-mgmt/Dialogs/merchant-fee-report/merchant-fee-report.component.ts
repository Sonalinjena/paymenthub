import { DatePipe } from '@angular/common';
import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-merchant-fee-report',
  templateUrl: './merchant-fee-report.component.html',
  styleUrls: ['./merchant-fee-report.component.scss']
})
export class MerchantFeeReportComponent implements OnInit {

  reportForm!: FormGroup;
  dataSource!: MatTableDataSource<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  noDataMessage!: string;
  feeList:any;

  constructor(private fb: FormBuilder,
    private dialogRef: MatDialogRef<MerchantFeeReportComponent>,
    private datePipe: DatePipe,
    private service: ApiService,
    private cryptoService: CryptoEncodeService,
    @Inject(MAT_DIALOG_DATA) public data: any) {
    this.reportForm = this.fb.group({
      // Merchant Info
      merchant_id: [''],
      sub_mid: [''],
      ref_mid: [''],
      name: [''],
      address: [''],
      city: [''],
      state: [''],
      pincode: [''],
      email: [''],
      phone_number: [''],

      FeeName: [''],
      FeeCode: [''],
      FeeType: [''],
      FeeModel: [''],
      Category: [''],
      ProgramName: [''],
      ProgramCode: [''],
      TransactionType: [''],
      TxnStatus: [''],
      Description: [''],
      Value: [''],
      MinAmount: [''],
      MaxAmount: [''],
      Currency: [''],
      Operation: [''],
      Status: [''],
      TimePeriod: [''],
      MCC: [''],
      GstValue: [''],
      IsGst: [''],
      IsSurcharge: [''],
      IsAutoApply: [''],

      created_date: [''],
      updated_date: [''],
      admin: ['']
    });


    console.log(data);

  }

  ngOnInit(): void {
    this.fetchMerchantfee();

  }

  fetchMerchantfee() {
    Notiflix.Loading.standard("Fetching Merchant Fee...");

    // Step 1: Prepare request payload
    const body = {
      mid: this.data.merchant_id,
      program_name: this.data.program_name,
      category: [this.data.program_category]
    };

    console.log(body, 'get fee body');
    

    const encryptionKey = this.cryptoService.encryptionKey;

    // Step 2: Encrypt payload
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(body),
      encryptionKey
    );

    // Step 3: API Call
    this.service.fetchFeeByMid({ RequestData: encryptedBody }).subscribe({
      next: (encryptedResponse: any) => {
        Notiflix.Loading.remove();

        if (!encryptedResponse?.ResponseData) {
          return Notiflix.Notify.failure("Invalid encrypted response");
        }

        try {
          // Step 4: Decrypt response
          const decrypted = this.cryptoService.decryptResponse(
            encryptedResponse.ResponseData,
            encryptionKey
          );

          const parsed = JSON.parse(decrypted);

          // Clear any previous message
          this.noDataMessage = "";

          if (parsed.status === "SUCCESS") {
            // Case 1: Data available
            if (parsed.fee_details && parsed.fee_details.length > 0) {
              this.dataSource = new MatTableDataSource(parsed.fee_details);

              if (this.paginator) {
                this.dataSource.paginator = this.paginator;
              }
              const fee = parsed.fee_details;
              this.feeList = parsed.fee_details;

              this.reportForm.patchValue({
                FeeName: fee.FeeName,
                FeeCode: fee.FeeCode,
                FeeType: fee.FeeType,
                FeeModel: fee.FeeModel,
                Category: fee.Category,
                ProgramName: fee.ProgramName,
                ProgramCode: fee.ProgramCode,
                TransactionType: fee.TransactionType,
                TxnStatus: fee.TxnStatus,

                Description: fee.Description,
                Value: fee.Value,
                MinAmount: fee.MinAmount,
                MaxAmount: fee.MaxAmount,
                Currency: fee.Currency,
                Operation: fee.Operation,
                Status: fee.Status,
                TimePeriod: fee.TimePeriod,

                MCC: fee.MCC,
                GstValue: fee.GstValue,
                IsGst: fee.IsGst,
                IsSurcharge: fee.IsSurcharge,
                IsAutoApply: fee.IsAutoApply
              });

            } else {
              // Case 2: SUCCESS but NO DATA
              this.dataSource = new MatTableDataSource<any>([]);
              this.noDataMessage =
                parsed.status_desc || "No fee data found for this merchant.";
            }

          } else {
            // Case 3: Server returned failure status
            Notiflix.Notify.failure(
              parsed.status_desc || "Failed to load fee details"
            );
          }

        } catch (error) {
          console.error("Decryption / JSON parsing error:", error);
          Notiflix.Notify.failure("Error while decrypting response");
        }
      },

      error: (err) => {
        Notiflix.Loading.remove();
        console.error("API Error:", err);
        Notiflix.Notify.failure("Failed to fetch merchant fee");
      }
    });
  }



}
