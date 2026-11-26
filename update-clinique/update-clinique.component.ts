import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CliniqueService } from '../services/clinique.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Clinique } from '../model/clinique.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { typeClinique } from '../model/typeclinique.model';

@Component({
  selector: 'app-update-clinique',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-clinique.component.html',
  styles: ``
})
export class UpdateCliniqueComponent implements OnInit {
  currentClinique = new Clinique();
  typeClinique! : typeClinique[];
  updatedidtype! : number;
  errorMessage = '';


  constructor(private activatedRoute: ActivatedRoute,
              private router :Router,
              private cliniqueService: CliniqueService) {


  }

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.params['id']);
    this.cliniqueService.listetypeclinique().subscribe({
      next: types => this.typeClinique = types,
      error: error => this.afficherErreur(error)
    });
    this.cliniqueService.consulterClinique(id).subscribe({
      next: clinique => {
        this.currentClinique = clinique;
        this.updatedidtype = clinique.typeClinique.idtype;
      },
      error: error => this.afficherErreur(error)
    });
  }

  updateClinique(): void {
    this.errorMessage = '';
    this.currentClinique.idtype = this.updatedidtype;
    this.cliniqueService.modifierClinique(this.currentClinique).subscribe({
      next: () => this.router.navigate(['cliniques']),
      error: error => this.afficherErreur(error)
    });
  }

  private afficherErreur(error: HttpErrorResponse): void {
    this.errorMessage = error.error?.message ?? 'Impossible de communiquer avec le serveur.';
  }

}
