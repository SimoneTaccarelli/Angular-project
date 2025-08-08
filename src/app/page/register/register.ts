import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule, Validators, FormControl } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  http = inject(HttpClient);
  router = inject(Router);




  registerForm : FormGroup = new FormGroup({
    id : new FormControl('' , [Validators.required, Validators.min(0)]), 
    emailId: new FormControl('', [Validators.required, Validators.email]),
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

 
  get id() {
    return this.registerForm.get('id');
  }

  get emailId() {
    return this.registerForm.get('emailId');
  }

  get username() {
    return this.registerForm.get('username');
  }

  get password() {
    return this.registerForm.get('password');
  }

  addUser(){
    debugger
    this.http.post('https://fakestoreapi.com/products', this.registerForm.value).subscribe({
      next: (response:any) => {
        debugger
        console.log('User registered successfully:', response);
        this.router.navigate(['/app/dashboard']);
        debugger
      },
      error: (error:any) => {
        console.error('Error registering user:', error);
      }
    })
  }
}
