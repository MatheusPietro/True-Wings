import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  isLoginMode = true;

  loginData = {
    email: '',
    password: ''
  };

  signupData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private router: Router) {}

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  onLogin() {
    console.log('Login:', this.loginData);
    // Aqui você vai adicionar a lógica de autenticação
    // Por enquanto, apenas redireciona para a home
    this.router.navigate(['/']);
  }

  onSignup() {
    if (this.signupData.password !== this.signupData.confirmPassword) {
      alert('Senhas não coincidem!');
      return;
    }
    console.log('Cadastro:', this.signupData);
    // Aqui você vai adicionar a lógica de cadastro
    // Por enquanto, apenas redireciona para a home
    this.router.navigate(['/']);
  }
}
