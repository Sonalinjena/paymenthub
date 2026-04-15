import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-fee-stepper',
  templateUrl: './fee-stepper.component.html',
  styleUrls: ['./fee-stepper.component.scss']
})
export class FeeStepperComponent implements OnInit {

  @Output() cancel = new EventEmitter();
  @Input() editData: any;
  @Input() isEdit: boolean = false;
  form1!: FormGroup;
  form2!: FormGroup;
  programList: any[] = [];
  mccList: any[] = [];
  progCategories: string[] = [];



  constructor(private fb: FormBuilder,
    private service: ApiService,
    private cryptoService: CryptoEncodeService
  ) {
    this.form1 = this.fb.group({
      fee_name: ['', Validators.required],
      description: [''],
      program_cat: ['', Validators.required],
      program_name: [{ value: '', disabled: true }, Validators.required],  // disabled initially
      program_code: [{ value: '', disabled: true }, Validators.required],  // disabled initially
      transaction_type: ['', Validators.required],
      transaction_status: ['', Validators.required],
      mcc: ['', Validators.required]
    });

    this.form2 = this.fb.group({
      fee_model: ['', Validators.required],
      fee_type: ['', Validators.required],
      operation: ['', Validators.required],
      currency: [''],
      value: ['', Validators.required],
      min_amt: ['', Validators.required],
      max_amt: [''],
      status: ['ACTIVE', Validators.required],
      time_period: [{ value: '', disabled: true }],
      auto_apply: [true],
      is_surcharge: [false],
      is_gst: [false],
      gst_value: [{ value: '', disabled: true }]
    });
  }

  ngOnInit(): void {
    // this.fetchPrograms();
    this.fetchProgCategory();

    if (this.isEdit && this.editData) {
      // ✅ wait for mccList to load before patching
      setTimeout(() => this.patchAllForms(), 500);
    }

    this.form2.get('is_gst')?.valueChanges.subscribe(val => {
      const gstControl = this.form2.get('gst_value');

      if (val) {
        gstControl?.enable();
      } else {
        gstControl?.disable();
        gstControl?.reset();
      }
    });

    this.form2.get('fee_type')?.valueChanges.subscribe(value => {
      const timeControl = this.form2.get('time_period');

      if (value === 'ROLLING RESERVE') {
        timeControl?.enable();
      } else {
        timeControl?.disable();
        timeControl?.reset(); // optional
      }
    });

    this.form2.get('is_gst')?.valueChanges.subscribe((value) => {
      if (!value) {
        this.form2.get('gst_value')?.reset();
      }
    });

    this.form2.get('fee_type')?.valueChanges.subscribe((value) => {
      const ctrl = this.form2.get('is_surcharge');

      if (value === 'SURCHARGE') {
        ctrl?.setValue(true, { emitEvent: false });
      } else {
        ctrl?.setValue(false, { emitEvent: false });
      }
    });

    this.fetchAllMcc();
  }


  patchAllForms() {

    this.form1.patchValue({
      fee_name: this.editData.fee_name,
      description: this.editData.description,
      transaction_type: this.editData.transaction_type,
      transaction_status: this.editData.txn_status,
      program_cat: this.editData.category,
      program_name: this.editData.program_name,
      program_code: this.editData.program_code,
      mcc: this.editData.mcc
    });

    this.form2.patchValue({
      fee_model: this.editData.fee_model,
      fee_type: this.editData.fee_type,
      operation: this.editData.operation,
      currency: this.editData.currency,
      value: this.editData.value,
      min_amt: this.editData.min_amount.toString(),
      max_amt: this.editData.max_amount.toString(),
      status: this.editData.status,
      time_period: this.editData.time_period,
      auto_apply: this.editData.is_autoapply,
      is_surcharge: this.editData.is_surcharge,
      is_gst: this.editData.is_gst,
      gst_value: this.editData.gst_value
    });

    if (this.isEdit) {
      // ✅ disable non-editable form1 fields including transaction_type
      [
        'fee_name',
        'program_cat',
        'program_name',
        'program_code',
        'mcc',
        'transaction_type',
        'transaction_status',
        'description',
      ].forEach((field) => {
        this.form1.get(field)?.disable();
      });

      ['fee_type', 'time_period', 'currency', 'status', 'auto_apply'].forEach((field) => {
        this.form2.get(field)?.disable();
      });
    }

    // ✅ update validity after disabling
    this.form1.updateValueAndValidity();
    this.form2.updateValueAndValidity();
    this.loadProgramsAndPatch();
  }

  loadProgramsAndPatch() {

    const category = this.editData.category;

    this.service.fetchProgramsByCategory(category).subscribe({
      next: (res: any) => {

        if (res.status === "SUCCESS" && res.data) {

          this.programList = res.data;

          // enable fields temporarily for patch
          this.form1.get('program_name')?.enable();
          this.form1.get('program_code')?.enable();

          const selectedProgram = this.programList.find((p: any) =>
            (p.Program_name || p.program_name) === this.editData.program_name
          );

          this.form1.patchValue({
            program_name: this.editData.program_name,
            program_code: this.editData.program_code
          });

          // Disable again if required
          this.form1.get('program_name')?.disable();
          this.form1.get('program_code')?.disable();
        }
      },
      error: () => console.error("Program load failed")
    });

  }


  fetchAllMcc() {

    // this.service.fetchAllMccDetails().subscribe({
    //   next: (res: any) => {

    //     if (!res || !Array.isArray(res.data)) {
    //       Notiflix.Notify.failure("Invalid MCC response");
    //       return;
    //     }
    //     this.mccList = res.d(ata.map((item: any) => item.mcc);

    //     console.log("MCC LIST =>", this.mccList);
    //   },

    //   error: (err: any) => {
    //     Notiflix.Loading.remove();
    //     console.error("MCC API Error:", err);
    //     Notiflix.Notify.failure("Failed to fetch MCC list");
    //   }
    // });

    this.service.fetchAllMcc().subscribe({
      next: (res: any) => {
        console.log(res, "mcc");
        this.mccList = res.data;
      },
      error: (err: any) => {
        console.error(err);
        Notiflix.Notify.failure("Something went wrong.")
      }
    })
  }

  onCategorySelect(category: string) {
    this.form1.patchValue({
      program_name: '',
      program_code: ''
    });

    this.form1.get('program_name')?.disable();
    this.form1.get('program_code')?.disable();

    this.service.fetchProgramsByCategory(category).subscribe({
      next: (res: any) => {
        if (res.status === 'SUCCESS' && res.data) {
          this.programList = res.data;
          console.log(this.programList);

          this.form1.get('program_name')?.enable();  // enable NAME only
        } else {
          this.programList = [];
        }
      },
      error: () => {
        this.programList = [];
      }
    });
  }

  onProgramSelect(programName: string) {
    const selected = this.programList.find(
      (p: any) =>
        p.Program_name === programName || p.program_name === programName
    );

    if (selected) {
      this.form1.get('program_code')?.setValue(
        selected.Program_code || selected.program_code
      );
      this.form1.get('program_code')?.enable();
    }
  }



  fetchProgCategory() {
    this.service.fetchAllProgramCategory().subscribe({
      next: (res: any) => {
        if (res.status === "SUCCESS" && Array.isArray(res.categories)) {
          this.progCategories = res.categories.map((c: { category_code: any; }) => c.category_code);
          console.log("Category Codes:", this.progCategories);
        } else {
          console.error("Invalid response format");
        }
      },
      error: (err) => {
        console.error("API Error:", err);
      }
    });
  }



  onSubmit() {
    const body = {
      fee_name: this.form1.value.fee_name,
      description: this.form1.value.description,
      transaction_type: this.form1.value.transaction_type,
      txn_status: (this.form1.value.transaction_status || '').toUpperCase(),
      program_name: this.form1.value.program_name,
      program_code: this.form1.value.program_code,
      category: this.form1.value.program_cat,

      mcc: this.form1.value.mcc,

      fee_model: this.form2.value.fee_model,
      fee_type: this.form2.value.fee_type,
      operation: this.form2.value.operation,
      status: (this.form2.value.status || '').toUpperCase(),
      value: this.form2.value.value,
      min_amount: this.form2.value.min_amt.toString(),
      max_amount: this.form2.value.max_amt.toString(),
      currency: this.form2.value.currency,

      time_period: this.form2.value.time_period,
      is_autopay: this.form2.value.auto_apply,
      is_surcharge: this.form2.value.is_surcharge,
      is_gst: this.form2.value.is_gst,
      gst_value: this.form2.value.gst_value
    }

    const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(body),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    console.log(body, "payload");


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
          console.log(res, "res");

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
        Notiflix.Notify.failure(err.statusDesc)
      }
    })


  }

  submitEdit() {

    const body = {
      fee_name: this.form1.value.fee_name,
      description: this.form1.value.description,
      transaction_type: this.form1.value.transaction_type,
      txn_status: (this.form1.value.transaction_status || '').toUpperCase(),

      program_name: this.form1.value.program_name,
      program_code: this.form1.value.program_code,
      category: this.form1.value.program_cat,
      mcc: this.form1.value.mcc,

      fee_code: this.editData.fee_code,

      fee_model: this.form2.value.fee_model,
      fee_type: this.form2.value.fee_type,
      operation: this.form2.value.operation,

      status: (this.form2.value.status || '').toUpperCase(),
      currency: this.form2.value.currency,
      value: this.form2.value.value,

      min_amount: this.form2.value.min_amt.toString(),
      max_amount: this.form2.value.max_amt.toString(),
      time_period: this.form2.value.time_period,
      is_autoapply: this.form2.value.auto_apply,
      is_surcharge: this.form2.value.is_surcharge,
      is_gst: this.form2.value.is_gst,
      gst_value: this.form2.value.gst_value
    };


    const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(body),
      encryptionKey
    );

    const requestPayload = {
      RequestData: encryptedBody
    };

    console.log(this.editData, "edit data");


    this.service.editFee(requestPayload).subscribe({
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
            Notiflix.Notify.failure(res.statusDesc);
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


  }

}
