import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeStepperComponent } from './fee-stepper.component';

describe('FeeStepperComponent', () => {
  let component: FeeStepperComponent;
  let fixture: ComponentFixture<FeeStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FeeStepperComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeeStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
