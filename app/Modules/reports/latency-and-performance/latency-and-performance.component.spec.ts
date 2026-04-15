import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatencyAndPerformanceComponent } from './latency-and-performance.component';

describe('LatencyAndPerformanceComponent', () => {
  let component: LatencyAndPerformanceComponent;
  let fixture: ComponentFixture<LatencyAndPerformanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LatencyAndPerformanceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LatencyAndPerformanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
