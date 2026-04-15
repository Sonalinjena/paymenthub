import { Component, OnInit } from '@angular/core';
import { LegendPosition } from '@swimlane/ngx-charts';
import { ApiService } from 'src/app/Services/api.service';
export interface Transaction {
  orderId: string;
  customer: string;
  status: 'Success' | 'Failed' | 'Pending';
  amount: number;
  date: string;
}

// 2. Create mock data
const MOCK_DATA: Transaction[] = [
  { orderId: '89G45', customer: 'John Doe', status: 'Success', amount: 120.50, date: '2025-11-12' },
  { orderId: '34T21', customer: 'Jane Smith', status: 'Pending', amount: 45.00, date: '2025-11-12' },
  { orderId: '98R88', customer: 'Mike Johnson', status: 'Failed', amount: 210.00, date: '2025-11-11' },
  { orderId: '12A09', customer: 'Sarah Brown', status: 'Success', amount: 78.25, date: '2025-11-11' },
  { orderId: '55H12', customer: 'David Lee', status: 'Success', amount: 99.99, date: '2025-11-10' },
];

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {

  isCollapsed: boolean = false;
  username: string | null;
  constructor(private service: ApiService) {
    this.username = sessionStorage.getItem('user')

  }
   public legendPosition: LegendPosition = LegendPosition.Below;
  displayedColumns: string[] = ['orderId', 'customer', 'status', 'amount', 'date'];
  dataSource = MOCK_DATA;
  transactionVolumeData = [
    { "name": "Nov 1", "value": 1200 },
    { "name": "Nov 2", "value": 1500 },
    { "name": "Nov 3", "value": 1350 },
    { "name": "Nov 4", "value": 900 },
    { "name": "Nov 5", "value": 2100 },
    { "name": "Nov 6", "value": 1800 },
    { "name": "Nov 7", "value": 2300 },
    { "name": "Nov 8", "value": 1600 },
    { "name": "Nov 9", "value": 1900 },
    { "name": "Nov 10", "value": 2500 },
    { "name": "Nov 11", "value": 2200 },
    { "name": "Nov 12", "value": 2800 }
  ];

  // 2. Data for the Donut Chart (Transactions by Status)
  transactionStatusData = [
    { "name": "Success", "value": 1182 },
    { "name": "Failed", "value": 20 },
    { "name": "Pending", "value": 2 }
  ];

  colorScheme: any = {
    domain: ['#2196f3', '#4caf50', '#f44336', '#ffa000']
  };
  ngOnInit(): void {

    const authToken = sessionStorage.getItem('CORE_SESSION');
    this.service.isCollapsed$.subscribe((isCollapsed) => {
      this.isCollapsed = isCollapsed;
    });

  }
}


