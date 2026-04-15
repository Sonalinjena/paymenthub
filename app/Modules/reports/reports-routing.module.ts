import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportsComponent } from './reports/reports.component';
import { SettlementReportsComponent } from './settlement-reports/settlement-reports.component';
import { UnifiedTxnReportingComponent } from './unified-txn-reporting/unified-txn-reporting.component';
import { ComplianceReportingComponent } from './compliance-reporting/compliance-reporting.component';
import { BankLevelSuccessComponent } from './bank-level-success/bank-level-success.component';
import { MandatePerformanceComponent } from './mandate-performance/mandate-performance.component';
import { OpretionalHealthComponent } from './opretional-health/opretional-health.component';
import { LatencyAndPerformanceComponent } from './latency-and-performance/latency-and-performance.component';
import { ChargebackReportComponent } from './chargeback-report/chargeback-report.component';

const routes: Routes = [ {
    path: 'refund-and-chargeback',
    component: ReportsComponent,
    data: { breadcrumb: 'Refund And Chargeback' }
  },
  {
    path: 'settlement-and-reconciliation',
    component: SettlementReportsComponent,
    data: { breadcrumb: 'Settlement Report' }
  },
  {
    path: 'unified-transaction-reporting',
    component: UnifiedTxnReportingComponent,
    data: { breadcrumb: 'Unified Transaction Reporting' }
  },
  {
    path: 'compliance-reporting-module',
    component: ComplianceReportingComponent,
    data: { breadcrumb: 'Compliance Reporting Module' }
  },
  {
    path: 'mandate-performance',
    component: MandatePerformanceComponent,
    data: { breadcrumb: 'Mandate Performance' }
  },
  {
    path: 'bank-level-success-rate',
    component: BankLevelSuccessComponent,
    data: { breadcrumb: 'Program Level Success Rate' }
  },
  {
    path: 'chargeback-report',
    component: ChargebackReportComponent,
    data: { breadcrumb: 'Chargeback Report' }
  },
  {
    path: 'latency-and-performance',
    component: LatencyAndPerformanceComponent,
    data: { breadcrumb: 'Latency And Performance' }
  },
  {
    path: 'opertional-health',
    component: OpretionalHealthComponent,
    data: { breadcrumb: 'Opertional Health Data' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportsRoutingModule { }
