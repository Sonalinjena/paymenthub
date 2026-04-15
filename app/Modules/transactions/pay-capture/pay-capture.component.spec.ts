import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayCaptureComponent } from './pay-capture.component';

describe('PayCaptureComponent', () => {
  let component: PayCaptureComponent;
  let fixture: ComponentFixture<PayCaptureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PayCaptureComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PayCaptureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
