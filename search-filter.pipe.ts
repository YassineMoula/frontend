import { Pipe, PipeTransform } from '@angular/core';
import { Clinique } from './model/clinique.model';

@Pipe({
  name: 'searchFilter',
  standalone: true
})
export class SearchFilterPipe implements PipeTransform {
  transform(cliniques: Clinique[] | null | undefined, filterText: string | null | undefined): Clinique[] {
    const terme = filterText?.trim().toLocaleLowerCase() ?? '';
    if (!terme || !cliniques) {
      return [];
    }

    return cliniques.filter(clinique =>
      clinique.nomClinique.toLocaleLowerCase().includes(terme)
    );
  }
}
