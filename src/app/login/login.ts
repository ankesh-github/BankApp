import { CommonModule, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private fb = inject(FormBuilder);
  private authService = inject(Auth);
  loginForm: FormGroup;
  loginError: string | null = null;

   constructor(private router : Router){
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    this.loginError=null;
    if(this.loginForm.valid){
      const {email, password} = this.loginForm.value;
      const success = this.authService.login(email, password);
      if(!success){
        this.loginError = 'Invalid Email or Password. Please try again.';
      }
    }else{
      this.loginError = 'Please fill in all required fields correctly';
    }

  }

  goToRegister() {
  this.router.navigate(['/register']);
}

}
