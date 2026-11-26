import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Clinique } from '../model/clinique.model';
import { CliniqueService } from './clinique.service';

describe('CliniqueService', () => {
  let service: CliniqueService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CliniqueService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads clinics from the API and exposes their type fields for the UI', () => {
    let clinics: Clinique[] = [];
    service.listeCliniques().subscribe(result => clinics = result);

    const request = httpTestingController.expectOne('http://localhost:8090/api/cliniques');
    expect(request.request.method).toBe('GET');
    request.flush([{
      idClinique: 12,
      nomClinique: 'Clinique du Test',
      adresse: '1 rue du Test',
      telephone: '0102030405',
      dateCreation: '2024-01-15',
      typeClinique: { idtype: 2, nomtype: 'Clinique Veterinaire' }
    }]);

    expect(clinics[0].idtype).toBe(2);
    expect(clinics[0].nomtype).toBe('Clinique Veterinaire');
  });

  it('creates a clinic in the API using the selected type ID', () => {
    const clinique = new Clinique();
    clinique.nomClinique = 'Clinique du Test';
    clinique.adresse = '1 rue du Test';
    clinique.telephone = '0102030405';
    clinique.dateCreation = '2024-01-15';
    clinique.idtype = 2;
    service.ajouterClinique(clinique).subscribe();

    const request = httpTestingController.expectOne('http://localhost:8090/api/cliniques');
    expect(request.request.method).toBe('POST');
    expect(request.request.body.typeClinique).toEqual({ idtype: 2 });
    request.flush({ idClinique: 12, typeClinique: { idtype: 2, nomtype: 'Clinique Veterinaire' } });
  });

});
