import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderSecretaire } from './header-secretaire';

describe('HeaderSecretaire', () => {
  let component: HeaderSecretaire;
  let fixture: ComponentFixture<HeaderSecretaire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderSecretaire]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderSecretaire);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
