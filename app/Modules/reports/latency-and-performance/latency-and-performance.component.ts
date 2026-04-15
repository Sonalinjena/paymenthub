import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-latency-and-performance',
  templateUrl: './latency-and-performance.component.html',
  styleUrls: ['./latency-and-performance.component.scss']
})
export class LatencyAndPerformanceComponent implements OnInit {

  summary = {
  overallSuccessRate: 97.87,
  avgLatencyP50: 329,
  p95Latency: 602,
  totalVolume: 1000000
};
  programData = [
  {
    programName: "UPI",
    successRate: 99.11,
    failureRate: 0.89, // (100 - 99.11)
    volume: 500000,
    failureVolume: 4450, // (500000 * 0.0089)
    avgLatency: 250,
    p95Latency: 450,
    topFailureReason: "Beneficiary Bank Down (5%)"
  },
  {
    programName: "Mastercard (Credit)",
    successRate: 97.91,
    failureRate: 2.09, // (100 - 97.91)
    volume: 120000,
    failureVolume: 2508, // (120000 * 0.0209)
    avgLatency: 380,
    p95Latency: 720,
    topFailureReason: "Issuer Bank Timeout (3%)"
  },
  {
    programName: "Rupay (Debit)",
    successRate: 98.66,
    failureRate: 1.34, // (100 - 98.66)
    volume: 80000,
    failureVolume: 1072, // (80000 * 0.0134)
    avgLatency: 310,
    p95Latency: 590,
    topFailureReason: "Network Gateway Latency (1%)"
  },
  {
    programName: "BBPS",
    successRate: 96.38,
    failureRate: 3.62, // (100 - 96.38)
    volume: 45000,
    failureVolume: 1629, // (45000 * 0.0362)
    avgLatency: 650,
    p95Latency: 1200,
    topFailureReason: "Biller System Timeout (4%)"
  },
  {
    programName: "NEFT",
    successRate: 96.94,
    failureRate: 3.06, // (100 - 96.94)
    volume: 30000,
    failureVolume: 918, // (30000 * 0.0306)
    avgLatency: 500,
    p95Latency: 950,
    topFailureReason: "Internal Batch Processing Error (2%)"
  },
  {
    programName: "RTGS",
    successRate: 99.41,
    failureRate: 0.59, // (100 - 99.41)
    volume: 20000,
    failureVolume: 118, // (20000 * 0.0059)
    avgLatency: 480,
    p95Latency: 850,
    topFailureReason: "High Value Transaction Limit (1%)"
  },
  {
    programName: "Amex",
    successRate: 98.15,
    failureRate: 1.85, // (100 - 98.15)
    volume: 15000,
    failureVolume: 278, // (15000 * 0.0185)
    avgLatency: 410,
    p95Latency: 750,
    topFailureReason: "Amex Network Congestion (2%)"
  },
  {
    programName: "Wallets-A",
    successRate: 97.58,
    failureRate: 2.42, // (100 - 97.58)
    volume: 60000,
    failureVolume: 1452, // (60000 * 0.0242)
    avgLatency: 350,
    p95Latency: 650,
    topFailureReason: "Wallet Load Failure (1%)"
  },
  {
    programName: "Wallets-B",
    successRate: 98.81,
    failureRate: 1.19, // (100 - 98.81)
    volume: 40000,
    failureVolume: 476, // (40000 * 0.0119)
    avgLatency: 330,
    p95Latency: 600,
    topFailureReason: "Wallet Server Communication Error (1%)"
  },
  {
    programName: "NetBanking-X",
    successRate: 96.7,
    failureRate: 3.3, // (100 - 96.7)
    volume: 90000,
    failureVolume: 2970, // (90000 * 0.033)
    avgLatency: 440,
    p95Latency: 800,
    topFailureReason: "Customer Authentication Failure (2%)"
  }
];

  latencyChartData: any[] = [];
  successRateChartData: any[] = [];

  showLegend = true;
  showXAxis = true;
  showYAxis = true;
  showXAxisLabel = true;
  showYAxisLabel = true;

  xAxisLabelLatency = 'Program';
  yAxisLabelLatency = 'Avg Latency (ms)';

  xAxisLabelSuccess = 'Program';
  yAxisLabelSuccess = 'Success Rate (%)';

  latencyColorScheme: any = {
  domain: []
};

displayedColumns: string[] = [
  'programName',
  'successRate',
  'failureRate',
  'volume',
  'p95Latency',
  'topFailureReason'
];

dataSource: any;
@ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor() {}

  ngOnInit(): void {

     this.latencyColorScheme.domain = this.programData.map(p =>
    this.getLatencyColor(p.p95Latency)
  );
    this.mapCharts();
    this.dataSource = new MatTableDataSource(this.programData);
  }

  ngAfterViewInit() {
  this.dataSource.paginator = this.paginator;
}

  mapCharts() {
    this.latencyChartData = this.programData.map(p => ({
      name: p.programName,
      value: p.avgLatency
    }));

    this.successRateChartData = this.programData.map(p => ({
      name: p.programName,
      value: p.successRate
    }));
  }

  // 💡 Dynamic latency color
  getLatencyColor(p95: number): string {
    if (p95 > 700) return 'red';
    if (p95 > 450) return 'orange';
    return 'green';
  }
}

