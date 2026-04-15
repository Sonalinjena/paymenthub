import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeMappingComponent } from './fee-mapping.component';

describe('FeeMappingComponent', () => {
  let component: FeeMappingComponent;
  let fixture: ComponentFixture<FeeMappingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FeeMappingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeeMappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
