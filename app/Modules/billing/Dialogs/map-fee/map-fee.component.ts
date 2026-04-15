import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { AddFeeComponent } from '../add-fee/add-fee.component';

@Component({
  selector: 'app-map-fee',
  templateUrl: './map-fee.component.html',
  styleUrls: ['./map-fee.component.scss']
})
export class MapFeeComponent implements OnInit {

  feeForm: FormGroup;
  
    transactionTypes = ['PAYMENT', 'REFUND', 'CHARGEBACK', 'SETTLEMENT'];
    statuses = ['SUCCESS', 'FAILED', 'PENDING'];
  
    constructor(
      private fb: FormBuilder,
      private service: ApiService,
      private dialogRef: MatDialogRef<AddFeeComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any
    ) {
      this.feeForm = this.fb.group({
        is_default: ['', Validators.required],
        tarnsaction_category: ['', Validators.required],
        transaction_type: ['', Validators.required],
        status: ['', Validators.required]
      });
    }
  
    ngOnInit(): void {
  
    }
   
    onSubmit() {
      const formData = new FormData();
      formData.append('fee_name', this.feeForm.value.fee_name);
      formData.append('description', this.feeForm.value.description);
      formData.append('transaction_type', this.feeForm.value.transaction_type);
      formData.append('transaction_status', this.feeForm.value.transaction_status);
  
      if (this.feeForm.valid) {
        this.service.insertFee(formData).subscribe({
          next: (res: any) => {
            if (res.status=="SUCCESS") {
              Notiflix.Notify.success(res.statusDesc)
            } else {
              Notiflix.Notify.failure(res.statusDesc)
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
