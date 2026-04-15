import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CardPaymentComponent } from './card-payment/card-payment.component';
import { PayCaptureComponent } from './pay-capture/pay-capture.component';

const routes: Routes = [  
  {
    path: 'card-payment',
    component: CardPaymentComponent,
    data: { breadcrumb: 'Payment Capture' }
  },
   {
    path: 'payment-init',
    component: PayCaptureComponent,
    data: { breadcrumb: 'Payment' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransactionsRoutingModule { }
