import { HistoriqueconnexionService } from './../../../services/historiqueconnexion';
import { AccueilService } from './../../../services/accueil-admin';
import { Component, OnInit, signal } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accueil-admin',
  imports: [MatIcon, RouterLink, CommonModule],
  templateUrl: './accueil-admin.html',
  styles: ``,
})
export class AccueilAdmin implements OnInit {

  constructor(private AccueilService: AccueilService, private HistoriqueconnexionService: HistoriqueconnexionService) {}

  dashboards = signal<any>({});
  historiques = signal<any[]>([]);

  ngOnInit(): void {
    this.loadDashboards()
    this.loadHistoriques();
  }

  loadDashboards() {
    this.AccueilService.getDashboardComptes().subscribe({
      next: (data) => {
        // 👉 Si ton backend renvoie : { message: "...", resultat: [...] }
        this.dashboards.set(data.resultat);

        console.log("Données reçues :", data.resultat);
      },
      error: (err) => console.error("Erreur lors du chargement :", err)
    });
  }

  loadHistoriques() {
      this.HistoriqueconnexionService.getHistoriquesTrafics().subscribe({
        next: (data) => {
          // 👉 Si ton backend renvoie : { message: "...", resultat: [...] }
          this.historiques.set(data.resultat);
  
          console.log("Données reçues :", data.resultat);
        },
        error: (err) => console.error("Erreur lors du chargement :", err)
      });
    }

}
