import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapFeeComponent } from './map-fee.component';

describe('MapFeeComponent', () => {
  let component: MapFeeComponent;
  let fixture: ComponentFixture<MapFeeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MapFeeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MapFeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
