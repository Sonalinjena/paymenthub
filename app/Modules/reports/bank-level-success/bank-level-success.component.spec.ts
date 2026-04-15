import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankLevelSuccessComponent } from './bank-level-success.component';

describe('BankLevelSuccessComponent', () => {
  let component: BankLevelSuccessComponent;
  let fixture: ComponentFixture<BankLevelSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BankLevelSuccessComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankLevelSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
