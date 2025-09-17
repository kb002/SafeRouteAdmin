import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auth } from '@angular/fire/auth';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
})
export class SidebarComponent {
  constructor(
    private router: Router,
    private auth: Auth,
    private toastCtrl: ToastController
  ) {}

  // Logout logic
  async logout() {
    await this.auth.signOut();
    const toast = await this.toastCtrl.create({
      message: 'Logged out successfully',
      duration: 2000,
      color: 'success',
      position: 'top',
    });
    await toast.present();
    this.router.navigate(['/login']);
  }
}
