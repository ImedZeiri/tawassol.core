import { TestBed } from '@angular/core/testing';

import { TawasslRestService } from './tawassl-rest.service';

describe('TawasslRestService', () => {
  let service: TawasslRestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TawasslRestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
