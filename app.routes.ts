import { Routes } from '@angular/router';
import { CliniquesComponent } from './cliniques/cliniques.component';
import { AddCliniqueComponent } from './add-clinique/add-clinique.component';
import { UpdateCliniqueComponent } from './update-clinique/update-clinique.component';
import { RechercheParTypeCliniqueComponent } from './recherche-par-typeclinique/recherche-par-typeclinique.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { cliniqueGuard } from './clinique.guard';
import { ListeTypecliniqueComponent } from './liste-typeclinique/liste-typeclinique.component';

export const routes: Routes = [
    {path: "cliniques", component: CliniquesComponent},
    {path: "liste-typeclinique", component: ListeTypecliniqueComponent},
    {path: "add-clinique", component: AddCliniqueComponent , canActivate:[cliniqueGuard]},
    {path: "update-clinique/:id", component: UpdateCliniqueComponent},
    {path: "rechercheParNom", component: RechercheParNomComponent},
    {path: "recherche-par-typeclinique", component: RechercheParTypeCliniqueComponent},
    {path: 'login', component: LoginComponent},
    {path: 'app-forbidden', component: ForbiddenComponent},
    {path: "", redirectTo: "cliniques", pathMatch: "full"}

];
