import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BillingRoutingModule } from './billing-routing.module';
import { FeeConstructorComponent } from './fee-constructor/fee-constructor.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSortModule } from '@angular/material/sort';
import { MatDialogModule } from '@angular/material/dialog';
import { EditComponent } from './Dialogs/edit/edit.component';
import { DeleteComponent } from './Dialogs/delete/delete.component';
import { ReportComponent } from './Dialogs/report/report.component';
import { MatIconModule } from '@angular/material/icon';
import { AddFeeComponent } from './Dialogs/add-fee/add-fee.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FeeSetupComponent } from './fee-setup/fee-setup.component';
import { MapFeeComponent } from './Dialogs/map-fee/map-fee.component';
import { MatCardModule } from '@angular/material/card';
import { SharedModuleModule } from 'src/app/shared-module/shared-module.module';
import { FeeStepperComponent } from './Dialogs/fee-stepper/fee-stepper.component';
import { MatStepperModule } from '@angular/material/stepper';
import { FeeMappingComponent } from './fee-mapping/fee-mapping.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatOptionModule } from '@angular/material/core';

@NgModule({
  declarations: [
    FeeConstructorComponent,
    EditComponent,
    DeleteComponent,
    ReportComponent,
    AddFeeComponent,
    FeeSetupComponent,
    MapFeeComponent,
    FeeStepperComponent,
    FeeMappingComponent,
  ],
  imports: [
    CommonModule,
    BillingRoutingModule,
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
    MatCheckboxModule,
    MatAutocompleteModule,
    MatOptionModule


  ]
})
export class BillingModule { }
