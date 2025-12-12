import { Component, signal, computed, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { Compte } from '../../../services/compte';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-compte',
  standalone: true,
  templateUrl: './compte-utilisateur.html',
  imports: [FormsModule, NgFor, NgIf, MatIcon, CommonModule],
})
export class CompteUtilisateur implements OnInit {
  constructor(private compte: Compte) {}

  selectedRole = signal<string>('Tous'); // Filtre actif
  searchTerm = signal(''); // Recherche

  // 🪟 Modals
  showModalCreate = signal(false);
  showModalEdit = signal(false);

  selectedAccount = signal<any | null>(null);

  newAccount = signal({
    matricule: '',
    nom: '',
    email: '',
    motdepasse: '0000',
    role: '',
    fonction: '',
    statutcompte: 'Inactif',
    statutconnexion: 0,
  });

  accounts = signal<any[]>([]);

  ngOnInit() {
    this.loadAccounts();
  }

  loadAccounts() {
    this.compte.getComptes().subscribe({
      next: (data: any) => {
        if (data?.resultat) {
          this.accounts.set(data.resultat);
        }
      },
      error: (err) => console.error('Erreur API :', err),
    });
  }

  // 🔄 Mise à jour du rôle sélectionné
  filterByRole(event: any) {
    this.selectedRole.set(event.target.value);
  }

  // 🔎 Filtrage combiné (role + recherche)
  filteredAccounts = computed(() => {
    let list = this.accounts();

    // Filtre par rôle
    if (this.selectedRole() !== 'Tous') {
      list = list.filter(acc => acc.role === this.selectedRole());
    }

    // Filtre par texte
    const term = this.searchTerm().toLowerCase();
    if (term.trim() !== '') {
      list = list.filter(
        acc =>
          acc.nom?.toLowerCase().includes(term) ||
          acc.email?.toLowerCase().includes(term)
      );
    }

    return list;
  });

  // 🪟 Modal Création
  openModalCreate() {
    this.newAccount.set({
      matricule: '',
      nom: '',
      email: '',
      motdepasse: '0000',
      role: '',
      fonction: '',
      statutcompte: 'Inactif',
      statutconnexion: 0,
    });
    this.showModalCreate.set(true);
  }

  closeModalCreate() {
    this.showModalCreate.set(false);
  }

  // 🪟 Modal Modification
  editAccount(account: any) {
    this.selectedAccount.set({ ...account });
    this.showModalEdit.set(true);
  }

  closeModalEdit() {
    this.showModalEdit.set(false);
  }

  // 💾 Enregistrer compte (création ou modification)
  saveAccount() {
    if (this.showModalCreate()) {
      const accountToSave = this.newAccount();
      this.compte.createCompte(accountToSave).subscribe({
        next: (res: any) => {
          const created = res?.resultat ?? res;
          this.accounts.update((list) => [...list, created]);
          this.closeModalCreate();
          toast.success('Compte créé avec succès !');
        },
        error: (err) => console.error('Erreur création :', err),
      });
    } else if (this.showModalEdit()) {
      const accountToSave = this.selectedAccount();
      if (!accountToSave) return;

      this.compte
        .updateCompte(accountToSave.matricule, accountToSave)
        .subscribe({
          next: (res: any) => {
            this.accounts.update((list) =>
              list.map((acc) =>
                acc.matricule === accountToSave.matricule
                  ? accountToSave
                  : acc
              )
            );
            this.closeModalEdit();
            toast.success('Compte modifié avec succès !');
          },
          error: (err) => console.error('Erreur modification :', err),
        });
    }
  }
}
