import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TraitementSec } from './traitement-sec';

describe('TraitementSec', () => {
  let component: TraitementSec;
  let fixture: ComponentFixture<TraitementSec>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TraitementSec]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TraitementSec);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
