import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MerchantMgmtRoutingModule } from './merchant-mgmt-routing.module';
import { MerchantComponent } from './merchant/merchant.component';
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
import { ReportComponent } from './Dialogs/report/report.component';
import { MerchantFeeReportComponent } from './Dialogs/merchant-fee-report/merchant-fee-report.component';
import { MerchantOnboardComponent } from './merchant-onboard/merchant-onboard.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTabsModule } from '@angular/material/tabs';
import { MerchantApprovalComponent } from './merchant-approval/merchant-approval.component';
import { ApprovalFormComponent } from './Dialogs/approval-form/approval-form.component';

@NgModule({
  declarations: [
    MerchantComponent,
    ReportComponent,
    MerchantFeeReportComponent,
    MerchantOnboardComponent,
    MerchantApprovalComponent,
    ApprovalFormComponent
  ],
  imports: [
    CommonModule,
    MerchantMgmtRoutingModule,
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
    MatExpansionModule,
    MatTabsModule,
  ]
})
export class MerchantMgmtModule { }
