import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriqueSec } from './historique-sec';

describe('HistoriqueSec', () => {
  let component: HistoriqueSec;
  let fixture: ComponentFixture<HistoriqueSec>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoriqueSec]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoriqueSec);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
