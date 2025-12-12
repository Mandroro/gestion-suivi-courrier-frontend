import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourrierSec } from './courrier-sec';

describe('CourrierSec', () => {
  let component: CourrierSec;
  let fixture: ComponentFixture<CourrierSec>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourrierSec]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourrierSec);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
