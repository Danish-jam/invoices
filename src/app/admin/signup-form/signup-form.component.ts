import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-signup-form',
  templateUrl: './signup-form.component.html',
  styleUrls: ['./signup-form.component.css']
})
export class SignupFormComponent implements OnInit {

  userForm!: FormGroup
  constructor(private authSer: AuthService) { }

  ngOnInit(): void {
    this.userForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(20), Validators.pattern('^[a-zA-Z]+$')]),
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

  signup() {
    if (this.userForm.get('name')?.value == '') {
      alert('Please Enter Name')
      return;
    }
    if (this.userForm.get('email')?.value == '') {
      alert('Please Enter Email')
      return;
    }
    if (this.userForm.get('password')?.value == '') {
      alert('Please Enter Password')
      return;
    }
    this.authSer.signup(this.userForm.get('email')?.value, this.userForm.get('password')?.value, this.userForm.get('name')?.value)

  }

  signWithGoogle() {
        this.authSer.signWithGoogle()
  }
}
