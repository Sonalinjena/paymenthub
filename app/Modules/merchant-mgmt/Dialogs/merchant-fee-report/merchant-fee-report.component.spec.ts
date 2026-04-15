import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MerchantFeeReportComponent } from './merchant-fee-report.component';

describe('MerchantFeeReportComponent', () => {
  let component: MerchantFeeReportComponent;
  let fixture: ComponentFixture<MerchantFeeReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MerchantFeeReportComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MerchantFeeReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
