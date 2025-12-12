import { AuthService } from './../../services/auth';
import { Component} from '@angular/core';
import { Router } from '@angular/router';
import { MatIcon } from "@angular/material/icon";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TraficService } from '../../services/trafic';
import { NgxSonnerToaster, toast } from "ngx-sonner";

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  imports: [MatIcon, FormsModule, CommonModule, NgxSonnerToaster]
})
export class Login {

  matricule = '';
  motdepasse = '';
  showPassword = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private traficService: TraficService,
    private router: Router
  ) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
    if (!this.matricule || !this.motdepasse) {
      this.errorMessage = "Veuillez remplir tous les champs.";
      return;
    }

    this.authService.login(this.matricule, this.motdepasse).subscribe({
      next: (response) => {

        const role = response.resultat.role;
        const matricule = response.resultat.matricule;

        // ✔ Enregistrer l'utilisateur dans localStorage
        localStorage.setItem('user_id', matricule);
        localStorage.setItem('fonction_user', response.resultat.fonction);

        // ✔ Préparer le trafic
        const today = new Date().toISOString().slice(0, 19); // YYYY-MM-DD
        
        const trafic = {
          dateconnexion: today,
          datedeconnexion: today,
          compte: { 
            matricule: matricule
          }
        };

        console.log("Trafic", trafic);

        // ✔ Ajouter le trafic et stocker l'id
        this.traficService.addTrafic(trafic).subscribe({
          next: (data: any) => {

            localStorage.setItem('trafic_id', data.resultat.idtrafic); // ID pour update déconnexion
            console.log("Trafic ajouté :", data);

            // ✔ Redirection selon rôle
            switch (role) {
              case 'Admin':
                this.router.navigate(['/admin']);
                break;
              case 'Secrétaire':
                this.router.navigate(['/secretaire']);
                break;
              case 'Chef':
                this.router.navigate(['/chef']);
                break;
              case 'Division':
                this.router.navigate(['/division']);
                break;
              default:
                this.errorMessage = "Rôle non reconnu.";
            }
          },
          error: (err) => console.error("Erreur ajout trafic :", err)
        });

      },
      error: (err) => {
        this.errorMessage = err.error?.message || "Erreur de connexion.";
      }
    });
  }
}
