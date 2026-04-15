import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-card-payment',
  templateUrl: './card-payment.component.html',
  styleUrls: ['./card-payment.component.scss']
})
export class CardPaymentComponent implements OnInit {

  cardForm: FormGroup;
  upiForm: FormGroup;
  amount: any = 0;
  merchantId: string = '';
  orderId: string = '';
  prev_txn_id: string = '';
  selectedPaymentMethod: string = '';
  showPaymentForm: boolean = false;
  gatewayData: any;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private route: ActivatedRoute,
    private service: ApiService,
     private cryptoService:CryptoEncodeService,
  ) {
    // Card Form
    this.cardForm = this.fb.group({
      cardNumber: ['', [Validators.required]],
      // cardNumber: ['', [Validators.required, Validators.minLength(19)]],
      name: ['', Validators.required],
      validTo: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/([0-9]{2})$/)]],
      cvv: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(3)]]
    });

    // UPI Form
    this.upiForm = this.fb.group({
      upiId: ['', [Validators.required, Validators.pattern(/^[\w.-]+@[\w.-]+$/)]]
    });
  }

  ngOnInit(): void {
    // Get data from route params or service
    this.route.queryParams.subscribe(params => {
      this.amount = params['amount'] || 0;
      this.merchantId = params['merchantId'] || '';
      this.orderId = params['orderId'] || '';
    });

    // Alternative: Get from service if you're passing data through BehaviorSubject
    this.service.cardDetails.subscribe((data: any) => {
      
      if (data) {
        this.amount = data.order?.amount || this.amount;
        this.merchantId = (data.acquirerData?.merchantID ?? data.acquirerData?.merchantId) || this.merchantId;
        this.orderId = data.order?.id || this.orderId;
        this.prev_txn_id = data.Details.payment.id;
      }
    });
  }

  proceedToPayment(): void {
    if (!this.selectedPaymentMethod) {
      Notiflix.Notify.warning("Please select a payment method.");
      return;
    }

    const payload = {
      amount: Number(this.amount),
      merchant_id: 'M123',//this.merchantId,
      payment_type: this.selectedPaymentMethod,
      currency: 'INR'
    };

    Notiflix.Loading.dots('...', {
      backgroundColor: 'rgba(0,0,0,0.8)',
      svgColor: '#3893da',
    });

      const encryptionKey = this.cryptoService.encryptionKey;
    const encryptedBody = this.cryptoService.encryptRequest(
      JSON.stringify(payload),
      encryptionKey
    );
    this.service.decideGateway({ RequestData: encryptedBody }).subscribe({
      next: (encryptedData: any) => {
        const encryptionKey = this.cryptoService.encryptionKey;
        const decryptedResponse = this.cryptoService.decryptResponse(
          encryptedData.ResponseData,
          encryptionKey
        );
        const data = JSON.parse(decryptedResponse);
        Notiflix.Loading.remove();
        console.log('Gateway Response:', data);
        this.gatewayData = data;
        // Show the payment form after successful gateway decision
        this.showPaymentForm = true;
        if (data.selected_gateway == 'PayU') {
          Notiflix.Notify.success("PayU gateway has been selected.");
        } else {
          Notiflix.Notify.success("Razorpay gateway has been selected.");
        }
      },
      error: (err: any) => {
        Notiflix.Loading.remove();
        Notiflix.Notify.failure("Gateway selection failed. Please try again.");
        console.error('API Error:', err);
      }
    });
  }

  loadimg(data: any) {
    if (data.selected_gateway == 'PayU') {
      return 'assets/ICONS/PayU.png';
    } else {
      return 'assets/ICONS/Razorpay.png';
    } 
  }

  goBack(): void {
    this.showPaymentForm = false;
    this.selectedPaymentMethod = '';
    
    // Reset forms
    this.cardForm.reset();
    this.upiForm.reset();
  }

  formatCardNumber(event: any): void {
    let value = event.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    this.cardForm.patchValue({ cardNumber: formattedValue }, { emitEvent: false });
    event.target.value = formattedValue;
  }

  formatExpiryDate(event: any): void {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    this.cardForm.patchValue({ validTo: value }, { emitEvent: false });
    event.target.value = value;
  }

  allowOnlyNumbers(event: any): void {
    event.target.value = event.target.value.replace(/\D/g, '');
  }

  payNow(): void {
    if (!this.cardForm.valid) {
      Notiflix.Notify.warning("Please fill all required fields correctly.");
      return;
    }

    const headers = {
      merchantId: this.merchantId,
      'hmacSecret': 'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA',
      'clientId': 'Q4jAlwLuSUcNNE87D2W3b8PQHv25aKxiYrotlXcxcyX6AOx8BdcLprJCqFGHGVXG',
      'orderId': this.orderId,
    };

    const formData = new FormData();
    formData.append('amount', this.amount.toString());
    formData.append('merchantId', this.merchantId);
    formData.append('orderId', this.orderId);
    formData.append('cardNumber', this.cardForm.value.cardNumber.replace(/\s/g, ''));
    formData.append('name', this.cardForm.value.name);
    formData.append('validTo', this.cardForm.value.validTo);
    formData.append('cvv', this.cardForm.value.cvv);
    formData.append('prev_txn_id', this.cardForm.value.cvv);

    Notiflix.Loading.dots('Processing payment...', {
      backgroundColor: 'rgba(0,0,0,0.8)',
      svgColor: '#3893da',
    });

    this.service.paymentCapture(formData, headers).subscribe({
      next: (res: any) => {
        Notiflix.Loading.remove();
        if (res.Status == "SUCCESS") {
          Notiflix.Notify.success("Transaction Success!");
          this.service.cardDetails.next(res);
          this.router.navigate(['transactions/payment-init']);
        } else {
          Notiflix.Notify.failure(res.StatusDesc || 'Payment failed');
        }
      },
      error: (err: any) => {
        Notiflix.Loading.remove();
        Notiflix.Notify.failure("Payment failed. Please try again.");
        console.error('API Error:', err);
      }
    });
  }

  payNowUPI(): void {
    if (!this.upiForm.valid) {
      Notiflix.Notify.warning("Please enter a valid UPI ID.");
      return;
    }

    const headers = {
      merchantId: this.merchantId,
      'hmacSecret': 'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA',
      'clientId': 'Q4jAlwLuSUcNNE87D2W3b8PQHv25aKxiYrotlXcxcyX6AOx8BdcLprJCqFGHGVXG',
      'orderId': this.orderId,
    };

    const formData = new FormData();
    formData.append('amount', this.amount.toString());
    formData.append('merchantId', this.merchantId);
    formData.append('orderId', this.orderId);
    formData.append('upiId', this.upiForm.value.upiId);
    formData.append('paymentMethod', 'UPI');
    formData.append('prev_txn_id', this.cardForm.value.cvv);

    Notiflix.Loading.dots('Processing UPI payment...', {
      backgroundColor: 'rgba(0,0,0,0.8)',
      svgColor: '#3893da',
    });

    this.service.paymentCapture(formData, headers).subscribe({
      next: (res: any) => {
        Notiflix.Loading.remove();
        if (res.Status == "SUCCESS") {
          Notiflix.Notify.success("UPI Transaction Success!");
          this.service.cardDetails.next(res);
          this.router.navigate(['transactions/payment-init']);
        } else {
          Notiflix.Notify.failure(res.StatusDesc || 'UPI Payment failed');
        }
      },
      error: (err: any) => {
        Notiflix.Loading.remove();
        Notiflix.Notify.failure("UPI Payment failed. Please try again.");
        console.error('API Error:', err);
      }
    });
  }
}