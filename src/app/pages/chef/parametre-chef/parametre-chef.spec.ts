import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreChef } from './parametre-chef';

describe('ParametreChef', () => {
  let component: ParametreChef;
  let fixture: ComponentFixture<ParametreChef>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametreChef]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParametreChef);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
