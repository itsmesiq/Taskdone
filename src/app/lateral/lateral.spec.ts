import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lateral } from './lateral';

describe('Lateral', () => {
  let component: Lateral;
  let fixture: ComponentFixture<Lateral>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lateral]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lateral);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
