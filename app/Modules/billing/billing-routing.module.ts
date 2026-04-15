import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeeConstructorComponent } from './fee-constructor/fee-constructor.component';
import { FeeSetupComponent } from './fee-setup/fee-setup.component';
import { FeeMappingComponent } from './fee-mapping/fee-mapping.component';

const routes: Routes = [
  {
    path: 'fee-con',
    component: FeeConstructorComponent,
    data: { breadcrumb: 'Fee Constructor' }
  },
  {
    path: 'fee-setup',
    component: FeeSetupComponent,
    data: { breadcrumb: 'Fee Setup' }
  },
   {
    path: 'fee-mapping',
    component: FeeMappingComponent,
    data: { breadcrumb: 'Fee Mapping' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BillingRoutingModule { }
