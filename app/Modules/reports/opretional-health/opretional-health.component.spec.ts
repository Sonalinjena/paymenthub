import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpretionalHealthComponent } from './opretional-health.component';

describe('OpretionalHealthComponent', () => {
  let component: OpretionalHealthComponent;
  let fixture: ComponentFixture<OpretionalHealthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpretionalHealthComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpretionalHealthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
