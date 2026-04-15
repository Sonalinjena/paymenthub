import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettlementReportsComponent } from './settlement-reports.component';

describe('SettlementReportsComponent', () => {
  let component: SettlementReportsComponent;
  let fixture: ComponentFixture<SettlementReportsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SettlementReportsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SettlementReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
