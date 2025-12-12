import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccueilSec } from './accueil-sec';

describe('AccueilSec', () => {
  let component: AccueilSec;
  let fixture: ComponentFixture<AccueilSec>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccueilSec]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccueilSec);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
