import { HistoriqueService } from './../../../services/historique-sec';
import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-historique-sec',
  templateUrl: './historique-sec.html',
  imports:[CommonModule]
})
export class HistoriqueSec implements OnInit {

  traitements = signal<any[]>([]);

  constructor(private HistoriqueService: HistoriqueService) {}

  ngOnInit(): void {
    this.loadTraitements();
  }

  loadTraitements() {
    this.HistoriqueService.getTraitements().subscribe({
      next: (data) => {
        // 👉 Si ton backend renvoie : { message: "...", resultat: [...] }
        this.traitements.set(data.resultat);

        console.log("Données reçues :", data.resultat);
      },
      error: (err) => console.error("Erreur lors du chargement :", err)
    });
  }
}
