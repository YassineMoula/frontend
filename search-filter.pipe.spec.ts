import { SearchFilterPipe } from './search-filter.pipe';
import { Clinique } from './model/clinique.model';

describe('SearchFilterPipe', () => {
  const pipe = new SearchFilterPipe();
  const cliniques: Clinique[] = [
    {
      idClinique: 1,
      nomClinique: 'Clinique du Parc',
      adresse: '12 rue des Lilas, Lyon',
      telephone: '04 72 00 00 01',
      dateCreation: new Date('2011-01-14'),
      typeClinique: { idtype: 1, nomtype: 'Clinique Generale' },
      idtype: 1,
      nomtype: 'Clinique Generale'
    },
    {
      idClinique: 2,
      nomClinique: 'Centre Medical Saint-Pierre',
      adresse: '8 avenue Victor Hugo, Paris',
      telephone: '01 42 00 00 02',
      dateCreation: new Date('2010-12-17'),
      typeClinique: { idtype: 2, nomtype: 'Clinique Veterinaire' },
      idtype: 2,
      nomtype: 'Clinique Veterinaire'
    }
  ];

  it('should filter clinics by a case-insensitive partial name', () => {
    expect(pipe.transform(cliniques, 'CLIN')).toEqual([cliniques[0]]);
  });

  it('should return no clinics when the search field is empty', () => {
    expect(pipe.transform(cliniques, '  ')).toEqual([]);
  });

  it('should return no clinics when the search does not match', () => {
    expect(pipe.transform(cliniques, 'veterinaire')).toEqual([]);
  });
});
