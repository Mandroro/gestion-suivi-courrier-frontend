import { DashboardService } from './../../../services/dashboard-sec';
import { CommonModule } from '@angular/common';
import { HistoriqueService } from './../../../services/historique-sec';
import { Component, OnInit, signal } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-accueil-sec',
  imports: [MatIcon, RouterLink, CommonModule],
  templateUrl: './accueil-sec.html',
  styles: ``,
})
export class AccueilSec implements OnInit {
 
  traitements = signal<any[]>([]);
  dashboards = signal<any>({});
  
    constructor(private HistoriqueService: HistoriqueService, private DashboardService: DashboardService) {}
  
    ngOnInit(): void {
      this.loadDashboards()
      this.loadTraitements();
    }
  
    loadDashboards() {
      this.DashboardService.getDashboards().subscribe({
        next: (data) => {
          // 👉 Si ton backend renvoie : { message: "...", resultat: [...] }
          this.dashboards.set(data.resultat);
  
          console.log("Données reçues :", data.resultat);
        },
        error: (err) => console.error("Erreur lors du chargement :", err)
      });
    }

    loadTraitements() {
      this.HistoriqueService.getTraitements().subscribe({
        next: (data) => {
          // 👉 Si ton backend renvoie : { message: "...", resultat: [...] }
          this.traitements.set(data.resultat);
  
          console.log("Données historique traitement :", data.resultat);
        },
        error: (err) => console.error("Erreur lors du chargement :", err)
      });
    }


}
