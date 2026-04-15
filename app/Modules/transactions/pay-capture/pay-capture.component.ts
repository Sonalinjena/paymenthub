import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import * as Notiflix from 'notiflix';
import { Loading } from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';

@Component({
  selector: 'app-pay-capture',
  templateUrl: './pay-capture.component.html',
  styleUrls: ['./pay-capture.component.scss']
})
export class PayCaptureComponent implements OnInit {
  captureForm!: FormGroup;
  mccList: any;


  constructor(private fb: FormBuilder, private router: Router, private service: ApiService) {
    this.captureForm = this.fb.group({
      amount: ['', Validators.required],
      merchantId: ['', Validators.required],
      currency: ['INR'],
      description: ['']
    });

  }

  submitCapture() {
    const formData = new FormData();
    // formData.append('amount', this.captureForm.value.amount);
    // formData.append('merchantId', this.captureForm.value.merchantId);
    formData.append('amount', this.captureForm.value.amount?.toString() || '');
    formData.append('merchantId', this.captureForm.value.merchantId?.toString() || '');

    const headers = {
      merchantId: "123",
      transactionid: '111110009',
      'hmacSecret': 'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA',
      'clientId': 'Q4jAlwLuSUcNNE87D2W3b8PQHv25aKxiYrotlXcxcyX6AOx8BdcLprJCqFGHGVXG',
      'orderId': "100156",
    };
    Loading.dots('...', {
      backgroundColor: 'rgba(0,0,0,0.8)',
      svgColor: '#3893da',
    });
    if (this.captureForm.valid) {
      this.service.preAuth(formData, headers).subscribe({
        next: (res: any) => {
          if (res.Status == "SUCCESS") {
            Notiflix.Notify.success(res.StatusDesc);
            Notiflix.Loading.remove();
            this.service.cardDetails.next(res.Details);
            this.router.navigate(['transactions/card-payment'])
          } else {
            Notiflix.Notify.failure(res.StatusDesc);
            Notiflix.Loading.remove();
          }
        },
        error: (err: any) => {
          console.error('API Error:', err);
          Notiflix.Loading.remove();

        }
      })
    }
  }

  ngOnInit(): void {
    this.fetchAllMcc();
  }

    fetchAllMcc() {
  
      this.service.fetchAllMccDetails().subscribe({
        next: (res: any) => {
  
          if (!res || !Array.isArray(res.data)) {
            Notiflix.Notify.failure("Invalid MCC response");
            return;
          }
          console.log(res.data,"merch data");
          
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
}
