import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl, FormControl } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { AddFeeComponent } from '../add-fee/add-fee.component';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent implements OnInit {

  editForm: FormGroup;
  today = new Date();
  programList: any;

  constructor(
    private fb: FormBuilder,
    private service: ApiService,
    private dialogRef: MatDialogRef<AddFeeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.editForm = this.fb.group({
      fee_name: [this.data.fee_name, Validators.required],
      description: [this.data.description, Validators.required],
      transaction_type: [this.data.transaction_type, Validators.required],
      txn_status: [this.data.txn_status, Validators.required],
      program_code: [this.data.program_code, Validators.required],
      program_name: [this.data.program_name, Validators.required],
      fee_model: [this.data.fee_model, Validators.required],
      operation: [this.data.operation, Validators.required],
      status: [this.data.status, Validators.required],
      value: [this.data.value, [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    this.fetchPrograms();
  }
  fetchPrograms() {
    this.service.fetchAllProgram().subscribe({
      next: (res: any) => {
        if (res.status === 'SUCCESS' && res.Txn_type) {
          this.programList = res.Txn_type;
        }
      },
      error: (err: any) => {
        console.error(err);
      }
    })
  }
  noFutureDateValidator(control: AbstractControl) {
    const selectedDate = new Date(control.value);
    if (selectedDate > this.today) {
      return { futureDateNotAllowed: true };
    }
    return null;
  }
  onProgramSelect(programName: string) {
    const selected = this.programList.find((p: any) => p.Program_name === programName);
    if (selected) {
      this.editForm.patchValue({ program_code: selected.Program_code });
    }
  }
  onSubmit() {
    const formData = new FormData();
    formData.append('fee_name', this.editForm.value.fee_name);
    formData.append('description', this.editForm.value.description);
    formData.append('transaction_type', this.editForm.value.transaction_type);
    formData.append('txn_status',  (this.editForm.value.txn_status || '').toUpperCase());
    formData.append('program_name', this.editForm.value.program_name);
    formData.append('program_code', this.editForm.value.program_code);
    formData.append('fee_model', this.editForm.value.fee_model);
    formData.append('operation', this.editForm.value.operation);
    formData.append('status', (this.editForm.value.status || '').toUpperCase());
    formData.append('value', this.editForm.value.value);



    if (this.editForm.valid) {
      this.service.editFee(formData).subscribe({
        next: (res: any) => {
          if (res.status == "SUCCESS") {
            Notiflix.Notify.success(res.statusDesc);
            setTimeout(() => {
              window.location.reload();
            }, 2000);
            this.dialogRef.close();
          } else {
            Notiflix.Notify.failure(res.statusDesc);
          }
        },
        error: (err: any) => {
          console.error('API Error:', err);
        }
      })
    }

  }

  onCancel() {
    this.dialogRef.close();
  }
}
