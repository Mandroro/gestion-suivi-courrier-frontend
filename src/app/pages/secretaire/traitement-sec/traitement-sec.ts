import { CommonModule } from '@angular/common';
import { TraitementService } from './../../../services/traitement-sec';
import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-traitement-sec',
  templateUrl: './traitement-sec.html',
  imports:[CommonModule]
})
export class TraitementSec implements OnInit {

  traitements = signal<any[]>([]);

  constructor(private TraitementService: TraitementService) {}

  ngOnInit(): void {
    this.loadTraitements();
  }

  loadTraitements() {
    this.TraitementService.getTraitements().subscribe({
      next: (data) => {
        // 👉 Si ton backend renvoie : { message: "...", resultat: [...] }
        this.traitements.set(data.resultat);

        console.log("Données reçues :", data.resultat);
      },
      error: (err) => console.error("Erreur lors du chargement :", err)
    });
  }
}
