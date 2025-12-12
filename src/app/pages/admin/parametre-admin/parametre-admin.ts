import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Parametre } from '../../../services/parametre';
import { TraficService } from '../../../services/trafic';
import { toast } from 'ngx-sonner';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parametre-admin',
  templateUrl: './parametre-admin.html',
  imports: [CommonModule, FormsModule]
})
export class ParametreAdmin implements OnInit {
  user = signal<any>(null);
  newPassword = signal<string>('');

  constructor(
    private paramService: Parametre,
    private router: Router,
    private traficService: TraficService
  ) {}

ngOnInit() {
  const userId = localStorage.getItem('user_id');
  console.log('user_id depuis localStorage :', userId);

  if (userId) {
    this.paramService.getByMatricule(userId).subscribe({
      next: (res: any) => {
        const data = res.resultat;
        this.user.set(data);   // on met à jour le signal
      },
      error: (err) => {
        console.error('Erreur récupération user :', err);
      },
    });
  } else {
    console.warn('Aucun user_id trouvé dans le localStorage');
  }
}


  // Méthode pour mettre à jour une propriété du signal user
  updateUserProp(prop: string, value: any) {
    const current = this.user();
    if (current) {
      this.user.set({ ...current, [prop]: value });
    }
  }

  updateInfo() {
    const userData = this.user();
    if (!userData) return;
    this.paramService.updateInfo(userData.matricule, userData).subscribe({
      next: () => toast.success('Informations mises à jour avec succès.'),
      error: (err) => console.error('Erreur update info :', err),
    });
  }

  changePassword() {
    const userData = this.user();
    if (!userData) return;
    this.paramService.updatePassword(userData.matricule, this.newPassword()).subscribe({
      next: () => {
        this.newPassword.set(''); 
        toast.success('Mot de passe mis à jour avec succès.');
      },
      error: (err) => console.error('Erreur changement mot de passe :', err),
    });
  }

  logout() {
    const traficIdStr = localStorage.getItem('trafic_id');
    if (traficIdStr) {
      const traficId = parseInt(traficIdStr, 10);
      const today = new Date().toISOString().slice(0, 19);
      this.traficService.updateTrafic(traficId, today).subscribe({
        next: () => toast.success('Déconnexion réussie !'),
        error: (err) => console.error('Erreur update trafic :', err)
      });
    }

    localStorage.removeItem('user_id');
    localStorage.removeItem('fonction_user');
    localStorage.removeItem('trafic_id');

    this.router.navigate(['/login']);
  }
}
