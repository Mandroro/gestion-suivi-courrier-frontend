import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourrierChef } from './courrier-chef';

describe('CourrierChef', () => {
  let component: CourrierChef;
  let fixture: ComponentFixture<CourrierChef>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourrierChef]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourrierChef);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
