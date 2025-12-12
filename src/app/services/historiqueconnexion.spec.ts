import { TestBed } from '@angular/core/testing';

import { HistoriqueconnexionService } from './historiqueconnexion';

describe('Historiqueconnexion', () => {
  let service: HistoriqueconnexionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HistoriqueconnexionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
