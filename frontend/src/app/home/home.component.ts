import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { Usuario } from '../core/models/usuario.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  usuario: Usuario | null;

  constructor(private authService: AuthService, private router: Router) {
    this.usuario = this.authService.getLoggedUser();
  }

  // Passo 5: logout
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
