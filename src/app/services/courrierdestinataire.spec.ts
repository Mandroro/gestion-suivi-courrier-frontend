import { TestBed } from '@angular/core/testing';

import { CourrierDestinataireService } from './courrierdestinataire';

describe('Courrierdestinataire', () => {
  let service: CourrierDestinataireService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourrierDestinataireService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
