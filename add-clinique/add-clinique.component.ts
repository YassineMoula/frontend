import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Clinique } from '../model/clinique.model';
import { CliniqueService } from '../services/clinique.service';
import { Router } from '@angular/router';
import { typeClinique } from '../model/typeclinique.model';

@Component({
  selector: 'app-add-clinique',
  imports: [FormsModule],
  templateUrl: './add-clinique.component.html'
})
export class AddCliniqueComponent implements OnInit {

  newClinique = new Clinique();
  typeClinique!: typeClinique[];
  updatedidtype! : number;

  message = '';
  errorMessage = '';


  constructor(private cliniqueService: CliniqueService
              ,private router:Router
  ){}

  ngOnInit(): void {
    this.cliniqueService.listetypeclinique().subscribe({
      next: types => this.typeClinique = types,
      error: error => this.afficherErreur(error)
    });
  }

  addClinique(): void {
    this.errorMessage = '';
    this.cliniqueService.ajouterClinique(this.newClinique).subscribe({
      next: clinique => {
        this.message = `Clinique ${clinique.nomClinique} ajoutée avec succès !`;
        this.router.navigate(['cliniques']);
      },
      error: error => this.afficherErreur(error)
    });
  }

  private afficherErreur(error: HttpErrorResponse): void {
    this.errorMessage = error.error?.message ?? 'Impossible de communiquer avec le serveur.';
  }

}
