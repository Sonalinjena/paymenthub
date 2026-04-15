import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeConstructorComponent } from './fee-constructor.component';

describe('FeeConstructorComponent', () => {
  let component: FeeConstructorComponent;
  let fixture: ComponentFixture<FeeConstructorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FeeConstructorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeeConstructorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
