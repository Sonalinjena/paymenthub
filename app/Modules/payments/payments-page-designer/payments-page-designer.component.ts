// src/app/payment-page-designer/payment-page-designer.component.ts
import { AfterViewInit, ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormBuilder, FormArray, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

// const presetColors = ['#6366F1', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#8B5CF6'];

@Component({
  selector: 'app-payments-page-designer',
  templateUrl: './payments-page-designer.component.html',
  styleUrls: ['./payments-page-designer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaymentsPageDesignerComponent implements OnInit, AfterViewInit {
 session:any;
  constructor() { }

  ngOnInit(): void {
    this.session = sessionStorage.getItem('CORE_SESSION');
  }

  ngAfterViewInit() {
    console.log(this.session,"session");
    
    setTimeout(() => {
      this.sendAuthToIframe();
    }, 500);
  }

  sendAuthToIframe() {
    const iframe = document.getElementById('paymentIframe') as HTMLIFrameElement;

    if (!iframe?.contentWindow) return;

    iframe.contentWindow.postMessage(
      {
        type:'AUTH_DATA',
        token: this.session,
      },
      'https://payment-admin-ui-c7d6c.web.app' 
    );
  }
}

