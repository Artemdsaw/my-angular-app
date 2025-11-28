import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';  

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.components.html',
  styleUrl: './login.components.css'
})
export class LoginComponent {
  
  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

 constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (this.loginForm.valid) { 
      const { username, password } = this.loginForm.value;
      
      this.authService.login(username!, password!).subscribe(() => {
        console.log('Login successful');
        this.router.navigate(['/items']); 
      });
    }
  } 
}