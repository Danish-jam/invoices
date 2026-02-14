import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth'
import { GoogleAuthProvider, FacebookAuthProvider, GithubAuthProvider } from '@angular/fire/auth'
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private fireauth: AngularFireAuth, private router: Router) { }


  login(email: string, password: string) {
    this.fireauth.signInWithEmailAndPassword(email, password).then(() => {
      localStorage.setItem('user', 'ture');
      this.router.navigate(['dashboard']);
      window.location.href = '/';
    }, err => {
      alert(err.message);
      this.router.navigate(['/login-form']);

    });
  }


  signup(email: string, password: string, name: string) {
    this.fireauth.createUserWithEmailAndPassword(email, password).then(() => {
      alert('Register Successful');
      this.router.navigate(['/login-form']);
    }, err => {
      alert(err.message);
      this.router.navigate(['/signup-form']);
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }


  logout() {
    this.fireauth.signOut().then(() => {
      localStorage.removeItem('user')
      this.router.navigate(['/login-form'])
      window.location.href = '/';
    }, err => {
      alert(err.massage)
    }
    )
  }

  signWithGoogle() {
    return this.fireauth.signInWithPopup(new GoogleAuthProvider).then(res => {
      localStorage.setItem('user', JSON.stringify(res.user?.uid))

    }, err => {
      alert(err.massage)
    })
  }
}