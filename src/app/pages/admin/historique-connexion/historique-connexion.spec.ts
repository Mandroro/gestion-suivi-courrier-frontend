import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriqueConnexion } from './historique-connexion';

describe('HistoriqueConnexion', () => {
  let component: HistoriqueConnexion;
  let fixture: ComponentFixture<HistoriqueConnexion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoriqueConnexion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoriqueConnexion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
