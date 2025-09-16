import { TestBed } from '@angular/core/testing';

import { LoginAndRegisterGardService } from './login-and-register-gard.service';

describe('LoginAndRegisterGardService', () => {
  let service: LoginAndRegisterGardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginAndRegisterGardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
