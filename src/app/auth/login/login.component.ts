import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  template: `
  <div class="flex justify-center items-center h-screen bg-gray-100">
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white p-6 rounded shadow-md w-80">
      <h2 class="text-xl mb-4 font-bold text-center">Login</h2>

      <input type="email" formControlName="email" placeholder="Email"
        class="w-full mb-3 p-2 border rounded" />
      <div *ngIf="form.controls.email.invalid && form.controls.email.touched" class="text-red-500 text-sm">Email obrigatório</div>

      <input type="password" formControlName="password" placeholder="Senha"
        class="w-full mb-3 p-2 border rounded" />
      <div *ngIf="form.controls.password.invalid && form.controls.password.touched" class="text-red-500 text-sm">Senha obrigatória</div>

      <button class="w-full bg-blue-500 text-white py-2 rounded" [disabled]="form.invalid">Entrar</button>
    </form>
  </div>
  `
})
export class LoginComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (this.form.valid) {
      const { email, password } = this.form.value;
      this.auth.login(email!, password!).subscribe({
        next: () => this.router.navigate(['/clinics']),
        error: () => alert('Credenciais inválidas')
      });
    }
  }
}