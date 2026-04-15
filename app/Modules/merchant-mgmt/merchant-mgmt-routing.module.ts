import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MerchantComponent } from './merchant/merchant.component';
import { MerchantOnboardComponent } from './merchant-onboard/merchant-onboard.component';
import { MerchantApprovalComponent } from './merchant-approval/merchant-approval.component';

const routes: Routes = [
  {
    path: 'merchant-mgmt',
    component: MerchantComponent,
    data: { breadcrumb: 'Merchant Management' }
  },
  {
    path: 'merchant-onboard',
    component: MerchantOnboardComponent,
    data: { breadcrumb: 'Merchant Onboard' }
  },
    {
    path: 'merchant-approval',
    component: MerchantApprovalComponent,
    data: { breadcrumb: 'Merchant Approval' }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MerchantMgmtRoutingModule { }
