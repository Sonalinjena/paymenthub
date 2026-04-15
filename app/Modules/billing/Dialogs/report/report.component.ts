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
      fee_name: [data.fee_name || 'NA'],
      fee_code: [data.fee_code || 'NA'],
      fee_type: [data.fee_type || 'NA'],
      description: [data.description || 'NA'],
      transaction_type: [data.transaction_type || 'NA'],
      program_code: [data.program_code || 'NA'],
      program_name: [data.program_name || 'NA'],
      program_cat:[data.category||'NA'],
      fee_model: [data.fee_model || 'NA'],
      operation: [data.operation || 'NA'],
      status: [data.status || 'NA'],
      value: [data.value || 'NA'],
      txn_status: [data.txn_status || 'NA'],
      mcc: [data.mcc || 'NA'],
      currency: [data.currency || 'NA'],
      min_amount: [data.min_amount || 'NA'],
      max_amount: [data.max_amount || 'NA'],
      created_date: [this.datePipe.transform(data.created_at, 'MMMM d, y, h:mm a') || 'NA'],
      modification_date: [this.datePipe.transform(data.updated_at, 'MMMM d, y, h:mm a') || 'NA'],
      time_period: [data.time_period || 'NA'],
      auto_apply: [data.is_autoapply || 'NA'],
      is_surcharge: [data.is_surcharge || 'NA'],
      is_gst: [data.is_gst || 'NA'],
      gst_value: [data.gst_value || 'NA']


    });
  }

  ngOnInit(): void {
  }

}
