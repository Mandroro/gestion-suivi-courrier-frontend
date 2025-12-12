import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreDiv } from './parametre-div';

describe('ParametreDiv', () => {
  let component: ParametreDiv;
  let fixture: ComponentFixture<ParametreDiv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametreDiv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParametreDiv);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
