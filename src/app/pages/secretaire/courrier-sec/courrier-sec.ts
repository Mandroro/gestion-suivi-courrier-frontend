import { CourrierService } from './../../../services/courrier-sec';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, computed, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-courrier-sec',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, MatIcon, CommonModule],
  templateUrl: './courrier-sec.html',
})
export class CourrierSec implements OnInit {
  constructor(private CourrierService: CourrierService) {}

  // 🔍 Recherche et filtre
  searchTerm = signal('');
  filterType = signal('Tous');

  showModal = signal(false);

  newCourrier = signal({
    idcourrier: '',
    datecourrier: '',
    heurecourrier: '',
    typecourrier: '',
    typedestinataire: '',
    typeobservation: '',
    etatcourrier: 'En cours',
    etatarchive: 0,
    compte: {
      matricule: localStorage.getItem('user_id'),
    },
  });

  courriers = signal<any[]>([]);

  ngOnInit() {
    this.loadCourriers();
  }

  // 🔥 GET - Charger les courriers
  loadCourriers() {
    this.CourrierService.getCourriers().subscribe({
      next: (data) => {
        console.log('Réponse API :', data);

        if (data?.resultat) {
          console.log('Liste courriers :', data.resultat);
          this.courriers.set(data.resultat);
        } else {
          this.courriers.set(data);
        }
      },
      error: (err) => console.error('Erreur API :', err),
    });
  }

  // 🔍 Filtrage texte + type
  filteredCourriers = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const type = this.filterType();
    return this.courriers().filter((c) => {
      const matchTerm =
        c.typecourrier?.toLowerCase().includes(term) ||
        c.typedestinataire?.toLowerCase().includes(term);

      // ✅ Comparer le type de courrier au signal filterType
      const matchType = type === 'Tous' ? true : c.typecourrier === type;

      return matchTerm && matchType;
    });
  });

  openModal() {
    this.showModal.set(true);
  }
  closeModal() {
    this.showModal.set(false);
  }

  // 💾 POST - Enregistrement
  saveCourrier() {
    const formData = this.newCourrier();

    this.CourrierService.createCourrier(formData).subscribe({
      next: (data: any) => {
        toast.success('Courrier créé avec succès !');

        // 🔄 Recharge automatique de la liste
        this.loadCourriers();

        // 🧼 Réinitialise le formulaire
        this.newCourrier.set({
          idcourrier: '',
          datecourrier: '',
          heurecourrier: '',
          typecourrier: '',
          typedestinataire: '',
          typeobservation: '',
          etatcourrier: 'En cours',
          etatarchive: 0,
          compte: {
            matricule: '',
          },
        });

        // 🔒 Ferme la modal
        this.showModal.set(false);
      },
      error: (err) => {
        console.error('Erreur création :', err);
        toast.error('Erreur lors de la création du courrier.');
      },
    });
  }

  // DELETE - Supprimer
  supprimerCourrier(id: number) {
    this.CourrierService.deleteCourrier(id).subscribe({
      next: () => {
        this.courriers.update((list) => list.filter((c) => c.idcourrier !== id));
        toast.success('Courrier supprimé avec succès !');
      },
      error: (err) => console.error('Erreur suppression :', err),
    });
  }

  // PUT - Archivé
  archiverCourrier(id: number) {
    this.CourrierService.archiverCourrier(id).subscribe({
      next: () => {
        this.courriers.update((list) =>
          list.map((c) => (c.idcourrier === id ? { ...c, etatarchive: 1 } : c))
        );
        toast.success('Courrier archivé avec succès');
      },
      error: (err) => console.error('Erreur archivage :', err),
    });
  }
}
