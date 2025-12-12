import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourrierDiv } from './courrier-div';

describe('CourrierDiv', () => {
  let component: CourrierDiv;
  let fixture: ComponentFixture<CourrierDiv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourrierDiv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourrierDiv);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
