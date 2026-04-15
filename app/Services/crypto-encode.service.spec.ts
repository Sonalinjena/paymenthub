import { TestBed } from '@angular/core/testing';

import { CryptoEncodeService } from './crypto-encode.service';

describe('CryptoEncodeService', () => {
  let service: CryptoEncodeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CryptoEncodeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
