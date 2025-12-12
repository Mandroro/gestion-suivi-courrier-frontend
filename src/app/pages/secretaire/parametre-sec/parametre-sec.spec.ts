import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreSec } from './parametre-sec';

describe('ParametreSec', () => {
  let component: ParametreSec;
  let fixture: ComponentFixture<ParametreSec>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametreSec]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParametreSec);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
