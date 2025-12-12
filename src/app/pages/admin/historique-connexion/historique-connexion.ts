import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { HistoriqueconnexionService } from '../../../services/historiqueconnexion';

@Component({
  selector: 'app-historique-connexion',
  templateUrl: './historique-connexion.html',
  imports:[CommonModule]
})
export class HistoriqueConnexion implements OnInit {

  historiques = signal<any[]>([]);

  constructor(private HistoriqueconnexionService: HistoriqueconnexionService) {}

  ngOnInit(): void {
    this.loadHistoriques();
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
