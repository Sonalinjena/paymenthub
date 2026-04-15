import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsertProgramComponent } from './insert-program.component';

describe('InsertProgramComponent', () => {
  let component: InsertProgramComponent;
  let fixture: ComponentFixture<InsertProgramComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InsertProgramComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsertProgramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
