import { Component } from '@angular/core';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// ✅ AngularFire Auth + Firestore services
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, collection, query, where, getDocs } from '@angular/fire/firestore';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPage {
  email = '';
  password = '';
  loading = false;
  showPassword = false;

  constructor(
    private auth: Auth,
    private firestore: Firestore,
    private toastCtrl: ToastController,
    private navCtrl: NavController,
    private router: Router
  ) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async login() {
    if (!this.email || !this.password) {
      this.showToast('Please enter email and password', 'warning');
      return;
    }

    this.loading = true;
    try {
      // ✅ Login with Firebase Authentication
      const userCred = await signInWithEmailAndPassword(
        this.auth,
        this.email.trim().toLowerCase(),
        this.password
      );

      const uid = userCred.user.uid;
      const userEmail = userCred.user.email;
      console.log('Logged in user:', uid, userEmail);

      // ✅ Use injected Firestore service to check if UID exists in admins collection
      const adminsRef = collection(this.firestore, 'admins');
      const q = query(adminsRef, where('uid', '==', uid));
      const snap = await getDocs(q);

      console.log('Admin docs found:', snap.docs.map((d) => d.data()));

      if (!snap.empty) {
        this.showToast('Welcome, Admin!', 'success');
        this.router.navigate(['/dashboard']);
      } else {
        this.showToast('Access denied. Not an admin.', 'danger');
        await this.auth.signOut();
      }
    } catch (err: any) {
      console.error('Login error:', err);
      this.showToast(err.message || 'Login failed', 'danger');
    } finally {
      this.loading = false;
    }
  }

  private async showToast(message: string, color: string = 'success') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2500,
      color,
      position: 'top',
    });
    await toast.present();
  }
}
