import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-rental-create',
  templateUrl: './rental-create.component.html',
  styleUrls: ['./rental-create.component.scss']
})
export class RentalCreateComponent implements OnInit {

  @Output() cancel = new EventEmitter();
  @Input() editData: any;
  @Input() isEdit: boolean = false;
  form1!: FormGroup;
  form2!: FormGroup;
  programList: any;
  mccList: any[] = [];
  merchantList: any;


  constructor(private fb: FormBuilder,
    private service: ApiService,
    private cryptoService: CryptoEncodeService
  ) {
    this.form1 = this.fb.group({
      merchant_code: ['', Validators.required],
      product_id: [''],
      frequency: ['', Validators.required],
      amount: ['', Validators.required],
    });

  }

  ngOnInit(): void {
    this.fetchAllMcc();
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
  fetchAllMcc() {

    this.service.fetchAllMccDetails().subscribe({
      next: (res: any) => {

        if (!res || !Array.isArray(res.data)) {
          Notiflix.Notify.failure("Invalid MCC response");
          return;
        }
        this.mccList = res.data.map((item: any) => item.merchant_id);

        console.log("MCC LIST =>", this.mccList);
      },

      error: (err: any) => {
        Notiflix.Loading.remove();
        console.error("MCC API Error:", err);
        Notiflix.Notify.failure("Failed to fetch MCC list");
      }
    });
  }

  patchAllForms() {
    this.form1.patchValue({
      fee_name: this.editData.fee_name,
      description: this.editData.description,
      transaction_type: this.editData.transaction_type,
      transaction_status: this.editData.txn_status,
      program_code: this.editData.program_code,
      program_name: this.editData.program_name,
      mcc: this.editData.mcc
    });

  }


  onProgramSelect(programName: string) {
    const selected = this.programList.find((p: any) => p.program_name === programName);
    if (selected) {
      this.form1.patchValue({ program_code: selected.program_code });
    }
  }

  onSubmit() {

    if (this.form1.invalid) {
      Notiflix.Notify.failure("Please fill all required fields correctly.");
      this.form1.markAllAsTouched();
      return;
    }

    // Prepare request body
    const body = {
      merchant_code: this.form1.value.merchant_code,
      product_id: String(this.form1.value.product_id),
      rental_amount: Number(this.form1.value.amount),
      frequency: this.form1.value.frequency
    };

    // Show loader
    Notiflix.Loading.dots("Submitting Rental...", {
      backgroundColor: "rgba(0,0,0,0.8)",
      svgColor: "#3893da"
    });

    const encryptionKey = this.cryptoService.encryptionKey;

    let encryptedBody;
    try {
      encryptedBody = this.cryptoService.encryptRequest(JSON.stringify(body), encryptionKey);
    } catch (e) {
      Notiflix.Loading.remove();
      Notiflix.Notify.failure("Encryption failed. Please try again.");
      console.error("Encryption Error:", e);
      return;
    }

    const requestPayload = { RequestData: encryptedBody };

    this.service.createRental(requestPayload).subscribe({

      next: (encryptedResp: any) => {
        Notiflix.Loading.remove();

        if (!encryptedResp?.ResponseData) {
          Notiflix.Notify.failure("Invalid server response.");
          return;
        }

        try {
          const decrypted = this.cryptoService.decryptResponse(
            encryptedResp.ResponseData,
            encryptionKey
          );

          const res = JSON.parse(decrypted);
          console.log("Create Rental Response:", res);

          if (res.message) {
            Notiflix.Notify.success(res.message || "Rental Created Successfully!");

            setTimeout(() => {
              window.location.reload();
            }, 2000);

          } else {
            Notiflix.Notify.failure(
              res.statusDesc || "Failed to create rental. Please try again."
            );
          }

        } catch (error) {
          console.error("Decryption / JSON Parse Error:", error);
          Notiflix.Notify.failure("Error processing server response.");
        }
      },

      error: (err: any) => {
        Notiflix.Loading.remove();
        console.error("API Error:", err);

        const errorMessage = err?.response?.data?.error // Axios
          || err?.error             // Fallback from your original code
          || "An unknown error occurred.";

        Notiflix.Notify.failure(errorMessage);
      }
    });

  }


}
