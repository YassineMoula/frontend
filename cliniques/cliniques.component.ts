import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Clinique } from '../model/clinique.model';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { CliniqueService } from '../services/clinique.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-cliniques',
  standalone: true,
  imports: [FormsModule,DatePipe,RouterLink],
  templateUrl: './cliniques.component.html',
})
export class CliniquesComponent implements OnInit {
  cliniques: Clinique[] = [];
  errorMessage = '';

  constructor(private cliniqueService: CliniqueService,
              public authService: AuthService
            ) {
  }
  supprimerClinique(clinique: Clinique) {
    const conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.errorMessage = '';
      this.cliniqueService.supprimerClinique(clinique).subscribe({
        next: () => this.chargerCliniques(),
        error: error => this.afficherErreur(error)
      });
    }
  }

  ngOnInit(): void {
    this.chargerCliniques();
  }

  private chargerCliniques(): void {
    this.cliniqueService.listeCliniques().subscribe({
      next: cliniques => this.cliniques = cliniques,
      error: error => this.afficherErreur(error)
    });
  }

  private afficherErreur(error: HttpErrorResponse): void {
    this.errorMessage = error.error?.message ?? 'Impossible de communiquer avec le serveur.';
  }

}