import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreAdmin } from './parametre-admin';

describe('ParametreAdmin', () => {
  let component: ParametreAdmin;
  let fixture: ComponentFixture<ParametreAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametreAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParametreAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
