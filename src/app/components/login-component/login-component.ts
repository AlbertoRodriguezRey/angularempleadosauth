import { ChangeDetectionStrategy, Component, ViewEncapsulation, signal, inject } from '@angular/core';
import { AuthService } from '../../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
  standalone: false,
  encapsulation: ViewEncapsulation.ShadowDom,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly userName = signal('');
  readonly password = signal('');
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  onSubmit(event: Event): void {
    event.preventDefault();

    if (!this.userName() || !this.password()) {
      this.error.set('Por favor, completa todos los campos');
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);

    this.authService.login({
      userName: this.userName(),
      password: this.password()
    }).subscribe({
      next: (response) => {
        console.log('Token recibido:', response.response);
        console.log('Token almacenado:', this.authService.getToken());
        this.isLoading.set(false);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.error.set('Credenciales incorrectas. Inténtalo de nuevo.');
        console.error('Error en login:', err);
      }
    });
  }
}