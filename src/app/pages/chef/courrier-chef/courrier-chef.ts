import { TraitementService } from './../../../services/traitement-sec';
import { Component, OnInit, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CourrierDestinataireService } from '../../../services/courrierdestinataire';
import { CommonModule } from '@angular/common';
import { CourrierService } from '../../../services/courrier-sec';
import { FormsModule } from '@angular/forms';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-courrier-chef',
  standalone: true,
  imports: [MatIcon, CommonModule, FormsModule],
  templateUrl: './courrier-chef.html',
  styles: ``,
})
export class CourrierChef implements OnInit {
  constructor(
    private courrierDestinataireService: CourrierDestinataireService,
    private courrierService: CourrierService,
    private traitementService: TraitementService
  ) {}

  // 🔹 Liste des courriers
  courriers = signal<any[]>([]);

  // 🔹 Récupérer le destinataire depuis localStorage
  typeDestinataire = signal(localStorage.getItem('fonction_user') || '');

  ngOnInit() {
    this.loadCourriers();
  }

  // 🔹 Charger les courriers depuis l'API
  loadCourriers() {
    const type = this.typeDestinataire();
    console.log('Type =>', type); // ⚡ récupérer la valeur du signal

    this.courrierDestinataireService.getCourriersDestinataire(type).subscribe({
      next: (res: any) => {
        const data = res?.resultat ?? [];
        this.courriers.set(data);
        console.log('Courriers reçus:', res);
      },
      error: (err) => console.error('Erreur récupération courriers :', err),
    });
  }

  // PUT - Modifier état du courrier
modifierCourrier(id: number) {
  this.courrierService.modifierCourrier(id).subscribe({
    next: () => {
      const traitement = {
        courrier: {
          idcourrier: id,
        },
        compte: {
          matricule: localStorage.getItem('user_id'),
        },
      };

      // 👉 AJOUT DU TRAITEMENT + RECHARGEMENT AUTOMATIQUE
      this.traitementService.addTraitement(traitement).subscribe({
        next: () => {
          console.log('Traitement ajouté !');

          // Recharge les données uniquement quand tout est terminé
          this.loadCourriers();

          toast.success('Traitement du courrier terminé !');
        },
        error: (err) => {
          console.error('Erreur ajout traitement :', err);
        },
      });

      // Mise à jour locale immédiate sans recharger (optionnel)
      this.courriers.update((list) =>
        list.map((c) =>
          c.idcourrier === id ? { ...c, etatcourrier: 'Terminé' } : c
        )
      );
    },

    error: (err) => console.error('Erreur modification courrier :', err),
  });
}

}
