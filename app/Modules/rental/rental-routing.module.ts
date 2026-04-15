import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RentalLedgerComponent } from './rental-ledger/rental-ledger.component';
import { RentalReportComponent } from './rental-report/rental-report.component';

const routes: Routes = [
  {
    path: 'rental-ledger',
    component: RentalLedgerComponent,
    data: { breadcrumb: 'Rental Info' }
  },
    {
    path: 'rental-report',
    component: RentalReportComponent,
    data: { breadcrumb: 'Rental Ledger' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RentalRoutingModule { }
