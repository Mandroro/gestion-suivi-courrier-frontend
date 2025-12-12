import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { HeaderAdmin } from './layouts/header-admin/header-admin';
import { HeaderSecretaire } from './layouts/header-secretaire/header-secretaire';
import { HeaderChef } from './layouts/header-chef/header-chef';
import { HeaderDivision } from './layouts/header-division/header-division';
import { AccueilSec } from './pages/secretaire/accueil-sec/accueil-sec';
import { AccueilAdmin } from './pages/admin/accueil-admin/accueil-admin';
import { HistoriqueConnexion } from './pages/admin/historique-connexion/historique-connexion';
import { CompteUtilisateur } from './pages/admin/compte-utilisateur/compte-utilisateur';
import { ParametreAdmin } from './pages/admin/parametre-admin/parametre-admin';
import { CourrierSec } from './pages/secretaire/courrier-sec/courrier-sec';
import { TraitementSec } from './pages/secretaire/traitement-sec/traitement-sec';
import { HistoriqueSec } from './pages/secretaire/historique-sec/historique-sec';
import { ParametreSec } from './pages/secretaire/parametre-sec/parametre-sec';
import { CourrierDiv } from './pages/division/courrier-div/courrier-div';
import { ParametreDiv } from './pages/division/parametre-div/parametre-div';
import { CourrierChef } from './pages/chef/courrier-chef/courrier-chef';
import { ParametreChef } from './pages/chef/parametre-chef/parametre-chef';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },

  // Admin
  { 
    path: 'admin', 
    component: HeaderAdmin,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'accueil', pathMatch: 'full' },
      { path: 'accueil', component: AccueilAdmin },
      { path: 'compte', component: CompteUtilisateur },
      { path: 'historique', component: HistoriqueConnexion },
      { path: 'parametre', component: ParametreAdmin },
    ]
  },

  // Secretaire
  { 
    path: 'secretaire', 
    component: HeaderSecretaire,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'accueil', pathMatch: 'full' },
      { path: 'accueil', component: AccueilSec },
      { path: 'courrier', component: CourrierSec },
      { path: 'traitement', component: TraitementSec },
      { path: 'historique', component: HistoriqueSec },
      { path: 'parametre', component: ParametreSec },
    ]
  },

  // Chef
  { 
    path: 'chef', 
    component: HeaderChef,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'courrier', pathMatch: 'full' },
      { path: 'courrier', component: CourrierChef },
      { path: 'parametre', component: ParametreChef },
    ]
  },

  // Division
  { 
    path: 'division', 
    component: HeaderDivision,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'courrier', pathMatch: 'full' },
      { path: 'courrier', component: CourrierDiv },
      { path: 'parametre', component: ParametreDiv },
    ]
  },
];
