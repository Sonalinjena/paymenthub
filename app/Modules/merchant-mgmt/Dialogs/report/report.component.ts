import { DatePipe } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';


@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.scss']
})
export class ReportComponent implements OnInit {
reportForm!: FormGroup;

  constructor(private fb: FormBuilder,
    private dialogRef: MatDialogRef<ReportComponent>,
    private datePipe: DatePipe,
    @Inject(MAT_DIALOG_DATA) public data: any) {
    this.reportForm = this.fb.group({
      merchant_id: [data.merchant_id || 'NA'],
      sub_mid: [data.sub_mid || 'NA'],
      ref_mid: [data.ref_mid || 'NA'],
      name: [data.name || 'NA'],
      address: [data.address || 'NA'],
      city: [data.city || 'NA'],
      state: [data.state || 'NA'],
      pincode: [data.pincode || 'NA'],
      email: [data.email || 'NA'],
      phone_number: [data.phone_number || 'NA'],
      program: [data.program || 'NA'],
      value: [data.value || 'NA'],
      program_category: [data.program_category || 'NA'],
      kyc_status: [data.kyc_status || 'NA'],
      is_active: [data.is_active || 'NA'],
      created_date: [this.datePipe.transform(data.created_date, 'MMMM d, y, h:mm a') || 'NA'],
      updated_date: [this.datePipe.transform(data.updated_date, 'MMMM d, y, h:mm a') || 'NA'],
      admin: [data.admin || 'NA'],
    });
  }

  ngOnInit(): void {
  }


}
