import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CliniqueService } from '../services/clinique.service';
import { typeClinique } from '../model/typeclinique.model';
import { UpdateTypecliniqueComponent } from '../update-typeclinique/update-typeclinique.component';

@Component({
  selector: 'app-liste-typeclinique',
  standalone: true,
  imports: [CommonModule, UpdateTypecliniqueComponent],
  templateUrl: './liste-typeclinique.component.html',
  styles: ``
})
export class ListeTypecliniqueComponent implements OnInit {
  typeCliniques: typeClinique[] = [];
  updatedTypeClinique: typeClinique = new typeClinique();
  ajout = true;
  errorMessage = '';

  constructor(private cliniqueService: CliniqueService) { }

  ngOnInit(): void {
    this.chargerTypeCliniques();
  }

  typeCliniqueUpdated(type: typeClinique): void {
    const request = this.ajout
      ? this.cliniqueService.ajouterTypeClinique(type)
      : this.cliniqueService.modifierTypeClinique(type);
    request.subscribe({
      next: () => {
        this.ajout = true;
        this.updatedTypeClinique = new typeClinique();
        this.chargerTypeCliniques();
      },
      error: error => this.afficherErreur(error)
    });
  }

  updateTypeClinique(type: typeClinique): void {
    this.updatedTypeClinique = { ...type };
    this.ajout = false;
  }

  supprimerTypeClinique(type: typeClinique): void {
    if (confirm('Etes-vous sûr ?')) {
      this.cliniqueService.supprimerTypeClinique(type).subscribe({
        next: () => {
          this.ajout = true;
          this.updatedTypeClinique = new typeClinique();
          this.chargerTypeCliniques();
        },
        error: error => this.afficherErreur(error)
      });
    }
  }

  private chargerTypeCliniques(): void {
    this.cliniqueService.listetypeclinique().subscribe({
      next: types => this.typeCliniques = types,
      error: error => this.afficherErreur(error)
    });
  }

  private afficherErreur(error: HttpErrorResponse): void {
    this.errorMessage = error.error?.message ?? 'Impossible de communiquer avec le serveur.';
  }
}
