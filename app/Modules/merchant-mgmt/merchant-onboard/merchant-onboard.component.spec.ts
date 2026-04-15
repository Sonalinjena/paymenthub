import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MerchantOnboardComponent } from './merchant-onboard.component';

describe('MerchantOnboardComponent', () => {
  let component: MerchantOnboardComponent;
  let fixture: ComponentFixture<MerchantOnboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MerchantOnboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MerchantOnboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
