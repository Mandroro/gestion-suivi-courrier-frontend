import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderDivision } from './header-division';

describe('HeaderDivision', () => {
  let component: HeaderDivision;
  let fixture: ComponentFixture<HeaderDivision>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderDivision]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderDivision);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
