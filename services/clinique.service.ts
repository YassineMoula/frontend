import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Clinique } from '../model/clinique.model';
import { typeClinique } from '../model/typeclinique.model';

@Injectable({
  providedIn: 'root'
})
export class CliniqueService {
  private readonly apiUrl = 'http://localhost:8090/api';

  constructor(private http: HttpClient) {}

  listeCliniques(): Observable<Clinique[]> {
    return this.http.get<Clinique[]>(`${this.apiUrl}/cliniques`)
      .pipe(map(cliniques => cliniques.map(clinique => this.normaliserClinique(clinique))));
  }

  ajouterClinique(clinique: Clinique): Observable<Clinique> {
    return this.http.post<Clinique>(`${this.apiUrl}/cliniques`, this.cliniquePayload(clinique))
      .pipe(map(created => this.normaliserClinique(created)));
  }

  supprimerClinique(clinique: Clinique): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/cliniques/${clinique.idClinique}`);
  }

  consulterClinique(id: number): Observable<Clinique> {
    return this.http.get<Clinique>(`${this.apiUrl}/cliniques/${id}`)
      .pipe(map(clinique => this.normaliserClinique(clinique)));
  }

  modifierClinique(clinique: Clinique): Observable<Clinique> {
    return this.http.put<Clinique>(
      `${this.apiUrl}/cliniques/${clinique.idClinique}`,
      this.cliniquePayload(clinique)
    ).pipe(map(updated => this.normaliserClinique(updated)));
  }

  listetypeclinique(): Observable<typeClinique[]> {
    return this.http.get<typeClinique[]>(`${this.apiUrl}/types-cliniques`);
  }

  ajouterTypeClinique(type: typeClinique): Observable<typeClinique> {
    return this.http.post<typeClinique>(`${this.apiUrl}/types-cliniques`, {
      nomtype: type.nomtype
    });
  }

  modifierTypeClinique(type: typeClinique): Observable<typeClinique> {
    return this.http.put<typeClinique>(
      `${this.apiUrl}/types-cliniques/${type.idtype}`,
      { nomtype: type.nomtype }
    );
  }

  supprimerTypeClinique(type: typeClinique): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/types-cliniques/${type.idtype}`);
  }

  private cliniquePayload(clinique: Clinique): object {
    return {
      nomClinique: clinique.nomClinique,
      adresse: clinique.adresse,
      telephone: clinique.telephone,
      dateCreation: clinique.dateCreation,
      typeClinique: { idtype: clinique.typeClinique?.idtype ?? clinique.idtype }
    };
  }

  private normaliserClinique(clinique: Clinique): Clinique {
    const type = clinique.typeClinique;
    return {
      ...clinique,
      idtype: type?.idtype,
      nomtype: type?.nomtype
    };
  }
}
