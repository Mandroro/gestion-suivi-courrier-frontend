import { TestBed } from '@angular/core/testing';

import { DashboardService } from './dashboard-sec';

describe('DashboardSec', () => {
  let service: DashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashboardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
