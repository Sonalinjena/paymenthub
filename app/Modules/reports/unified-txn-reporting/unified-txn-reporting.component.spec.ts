import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnifiedTxnReportingComponent } from './unified-txn-reporting.component';

describe('UnifiedTxnReportingComponent', () => {
  let component: UnifiedTxnReportingComponent;
  let fixture: ComponentFixture<UnifiedTxnReportingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnifiedTxnReportingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnifiedTxnReportingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
