import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentsPageDesignerComponent } from './payments-page-designer/payments-page-designer.component';

// Payments routes will be added when components are available.
const routes: Routes = [ {
    path: 'payments-page-designer',
    component: PaymentsPageDesignerComponent,
    data: { breadcrumb: 'Payments Page Designer' }
  },];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaymentsRoutingModule {}

