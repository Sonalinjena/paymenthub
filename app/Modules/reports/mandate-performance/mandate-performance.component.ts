import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/Services/api.service';
import * as Notiflix from 'notiflix';
import { CryptoEncodeService } from 'src/app/Services/crypto-encode.service';

@Component({
  selector: 'app-mandate-performance',
  templateUrl: './mandate-performance.component.html',
  styleUrls: ['./mandate-performance.component.scss']
})
export class MandatePerformanceComponent implements OnInit {

  isCollapsed = false;

  // Dummy data
  private MANDATE_PERFORMANCE_PERCENT = [
    { gateway: "Razorpay", percentage: 26 },
    { gateway: "Paytm", percentage: 19 },
    { gateway: "PhonePe", percentage: 22 },
    { gateway: "Stripe", percentage: 11 },
    { gateway: "PayU", percentage: 14 },
    { gateway: "JusPay", percentage: 8 }
  ];

  // Chart data
  chartData: any[] = [];

  // Chart options
  view: [number, number] = [700, 400];
  showLegend: boolean = true;
  showLabels: boolean = true;
  gradient: boolean = false;
  legendPosition: any = 'right';

  // Custom color scheme with different colors for each gateway
  colorScheme: any = {
    domain: [
      '#5B8FF9',  // Blue
      '#61DDAA',  // Green
      '#F6BD16',  // Yellow/Orange
      '#7262FD',  // Purple
      '#78D3F8',  // Light Blue
      '#9661BC',  // Dark Purple
      '#F6903D',  // Orange
      '#008685',  // Teal
      '#F08BB4',  // Pink
      '#5D7092'   // Gray-Blue
    ]
  };

  constructor() { }

  ngOnInit(): void {
    this.prepareChartData();
  }

  prepareChartData() {
    // Transform data for ngx-charts format
    this.chartData = this.MANDATE_PERFORMANCE_PERCENT.map(item => ({
      name: item.gateway,
      value: item.percentage
    }));
  }

  onSelect(event: any) {
    console.log('Selected:', event);
  }

  // Method to update data dynamically in future
  updateChartData(newData: any[]) {
    this.MANDATE_PERFORMANCE_PERCENT = newData;
    this.prepareChartData();
  }
}
