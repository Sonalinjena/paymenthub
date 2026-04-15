import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalLedgerComponent } from './rental-ledger.component';

describe('RentalLedgerComponent', () => {
  let component: RentalLedgerComponent;
  let fixture: ComponentFixture<RentalLedgerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RentalLedgerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RentalLedgerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
