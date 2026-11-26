import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Clinique } from '../model/clinique.model';
import { typeClinique } from '../model/typeclinique.model';
import { CliniqueService } from '../services/clinique.service';

@Component({
  selector: 'app-recherche-par-typeclinique',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './recherche-par-typeclinique.component.html'
})
export class RechercheParTypeCliniqueComponent implements OnInit {
  typeCliniques: typeClinique[] = [];
  cliniques: Clinique[] = [];
  private toutesCliniques: Clinique[] = [];
  selectedTypeCliniqueId: number | null = null;
  hasSearched = false;
  errorMessage = '';

  constructor(private cliniqueService: CliniqueService) {}

  ngOnInit(): void {
    this.cliniqueService.listeCliniques().subscribe({
      next: cliniques => this.toutesCliniques = cliniques,
      error: error => this.afficherErreur(error)
    });
    this.cliniqueService.listetypeclinique().subscribe({
      next: types => this.typeCliniques = types,
      error: error => this.afficherErreur(error)
    });
  }

  rechercher(): void {
    this.hasSearched = true;
    this.cliniques = this.selectedTypeCliniqueId === null
      ? []
      : this.toutesCliniques.filter(
          clinique => clinique.idtype === this.selectedTypeCliniqueId
        );
  }

  private afficherErreur(error: HttpErrorResponse): void {
    this.errorMessage = error.error?.message ?? 'Impossible de communiquer avec le serveur.';
  }
}
