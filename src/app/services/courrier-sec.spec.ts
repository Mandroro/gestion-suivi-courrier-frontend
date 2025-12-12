import { TestBed } from '@angular/core/testing';

import { CourrierSec } from './courrier-sec';

describe('CourrierSec', () => {
  let service: CourrierSec;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourrierSec);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
