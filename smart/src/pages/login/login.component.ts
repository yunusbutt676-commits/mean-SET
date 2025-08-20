import { Component, AfterViewInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

declare const grecaptcha: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html'
})
export class LoginComponent implements AfterViewInit {
  email = '';
  password = '';
  siteKey = '6Ld3SKUrAAAAALoQw-NAdV0iHHguLJUll6k7_t3m'; // Replace with Google site key

  constructor(private http: HttpClient, private router: Router) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const captchaEl = document.querySelector('.g-recaptcha');
      if (captchaEl) {
        grecaptcha.render(captchaEl, {
          sitekey: this.siteKey
        });
      }
    });
  }

  onLogin() {
    const captchaToken = grecaptcha.getResponse();
    if (!captchaToken) {
      alert('Please complete the reCAPTCHA');
      return;
    }

    this.http.post<any>('http://localhost:5000/api/auth/login', {
      email: this.email,
      password: this.password,
      captchaToken
    }).subscribe({
      next: res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));

        if (res.user.role === 'admin') {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/expenses']);
        }
      },
      error: err => {
        alert(err.error?.message || 'Login failed');
        grecaptcha.reset();
      }
    });
  }
}
