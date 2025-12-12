import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderChef } from './header-chef';

describe('HeaderChef', () => {
  let component: HeaderChef;
  let fixture: ComponentFixture<HeaderChef>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderChef]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderChef);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
