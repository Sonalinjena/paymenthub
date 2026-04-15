import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RentalRoutingModule } from './rental-routing.module';
import { RentalLedgerComponent } from './rental-ledger/rental-ledger.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SharedModuleModule } from 'src/app/shared-module/shared-module.module';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatStepperModule } from '@angular/material/stepper';
import { BillingRoutingModule } from '../billing/billing-routing.module';
import { RentalCreateComponent } from './rental-create/rental-create.component';
import { RentalReportComponent } from './rental-report/rental-report.component';


@NgModule({
  declarations: [
    RentalLedgerComponent,
    RentalCreateComponent,
    RentalReportComponent
  ],
  imports: [
   CommonModule,
   RentalRoutingModule,
       MatPaginatorModule,
       MatTableModule,
       MatFormFieldModule,
       MatInputModule,
       MatButtonModule,
       ReactiveFormsModule,
       FormsModule,
       MatSelectModule,
       MatDialogModule,
       MatSortModule,
       SharedModuleModule,
       MatIconModule,
       MatDividerModule,
       MatTooltipModule,
       MatDatepickerModule,
       MatNativeDateModule,
       MatCardModule,
       MatStepperModule,
       MatCheckboxModule
  ]
})
export class RentalModule { }
