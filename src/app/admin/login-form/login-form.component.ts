import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent implements OnInit {
  loginForm!: FormGroup

  constructor(private authSer: AuthService) {

  }

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email, this.noOnlySpacesValidator]),
      password: new FormControl('', [Validators.required, Validators.minLength(6), this.noOnlySpacesValidator]),
    })
  }

  noOnlySpacesValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value && control.value.trim() === '') {
      return { onlySpaces: true };
    }
    return null;
  }

  login() {
    console.log(this.loginForm.get('email')?.value);

    if (this.loginForm.get('email')?.value == '') {
      alert('Please Enter Email')
      return;
    }
    if (this.loginForm.get('password')?.value == '') {
      alert('Please Enter Password')
      return;
    }
    this.authSer.login(this.loginForm.get('email')?.value, this.loginForm.get('password')?.value)
    this.loginForm.reset()
  
  }
}
