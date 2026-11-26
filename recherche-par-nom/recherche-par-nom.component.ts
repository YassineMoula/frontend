import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Clinique } from '../model/clinique.model';
import { CliniqueService } from '../services/clinique.service';
import { SearchFilterPipe } from '../search-filter.pipe';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [DatePipe, FormsModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.component.html'
})
export class RechercheParNomComponent implements OnInit {
  nomClinique = '';
  cliniques: Clinique[] = [];
  errorMessage = '';

  constructor(private cliniqueService: CliniqueService) {}

  ngOnInit(): void {
    this.cliniqueService.listeCliniques().subscribe({
      next: cliniques => this.cliniques = cliniques,
      error: (error: HttpErrorResponse) => {
        this.errorMessage = error.error?.message ?? 'Impossible de communiquer avec le serveur.';
      }
    });
  }
}
