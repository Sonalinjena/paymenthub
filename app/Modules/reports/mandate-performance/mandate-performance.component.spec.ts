import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MandatePerformanceComponent } from './mandate-performance.component';

describe('MandatePerformanceComponent', () => {
  let component: MandatePerformanceComponent;
  let fixture: ComponentFixture<MandatePerformanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MandatePerformanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MandatePerformanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
