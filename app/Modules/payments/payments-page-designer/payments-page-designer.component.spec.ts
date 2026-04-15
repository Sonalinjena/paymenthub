import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentsPageDesignerComponent } from './payments-page-designer.component';

describe('PaymentsPageDesignerComponent', () => {
  let component: PaymentsPageDesignerComponent;
  let fixture: ComponentFixture<PaymentsPageDesignerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaymentsPageDesignerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentsPageDesignerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
