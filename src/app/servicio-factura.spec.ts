import { TestBed } from '@angular/core/testing';

import { ServicioFactura } from './servicio-factura';

describe('ServicioFactura', () => {
  let service: ServicioFactura;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicioFactura);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
