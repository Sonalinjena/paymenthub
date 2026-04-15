import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportsRoutingModule } from './reports-routing.module';
import { ReportsComponent } from './reports/reports.component';

import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSortModule } from '@angular/material/sort';
import { MatDialogModule } from '@angular/material/dialog';

import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import { MatDatepickerModule } from '@angular/material/datepicker'; 
import { MatNativeDateModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import {MatCardModule} from '@angular/material/card';
import { SharedModuleModule } from 'src/app/shared-module/shared-module.module';
import { SettlementReportsComponent } from './settlement-reports/settlement-reports.component';
import { UnifiedTxnReportingComponent } from './unified-txn-reporting/unified-txn-reporting.component';
import { ComplianceReportingComponent } from './compliance-reporting/compliance-reporting.component';
import { BankLevelSuccessComponent } from './bank-level-success/bank-level-success.component';
import { MandatePerformanceComponent } from './mandate-performance/mandate-performance.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { OpretionalHealthComponent } from './opretional-health/opretional-health.component';
import { LatencyAndPerformanceComponent } from './latency-and-performance/latency-and-performance.component';
import { ChargebackReportComponent } from './chargeback-report/chargeback-report.component';
@NgModule({
  declarations: [
    ReportsComponent,
    SettlementReportsComponent,
    UnifiedTxnReportingComponent,
    ComplianceReportingComponent,
    BankLevelSuccessComponent,
    MandatePerformanceComponent,
    OpretionalHealthComponent,
    LatencyAndPerformanceComponent,
    ChargebackReportComponent
  ],
  imports: [
    CommonModule,
    ReportsRoutingModule,
    NgxChartsModule,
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
        MatCardModule
  ]
})
export class ReportsModule { }
