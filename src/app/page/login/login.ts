import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ReactiveFormsModule , FormGroup , FormControl, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  
http = inject(HttpClient)
router = inject(Router);

  loginForm: FormGroup = new FormGroup({
    emailId: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, ])
  });

  // Getter per accedere facilmente agli errori
  get emailId() {
    return this.loginForm.get('emailId');
  }

  get password() {
    return this.loginForm.get('password');
  }

  onLogin() {
    
    // Controlla se il form è valido
    if (this.loginForm.invalid) {
      alert('Per favore, compila tutti i campi correttamente');
      return;
    }
    
    const formValue = this.loginForm.value;
    this.http.post('https://fakestoreapi.com/users',formValue)
    .subscribe({
      next:(response : any) => {
        if(response ) {
         alert('Login successful');
         localStorage.setItem('user', JSON.stringify(response));
         this.router.navigateByUrl('/app/dashboard');
        } else{
          alert(response.message);
        }
      }, error: (error) => {
        console.error('Login failed', error);
        alert('Login failed');
      }
    })
  }

}