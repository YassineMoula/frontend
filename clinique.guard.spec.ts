import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { cliniqueGuard } from './clinique.guard';

describe('cliniqueGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => cliniqueGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
