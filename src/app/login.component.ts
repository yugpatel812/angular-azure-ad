import { Component } from '@angular/core';
import { MsalService } from '@azure/msal-angular';

@Component({
  standalone: true,
  selector: 'app-login',
  template: `
    <h2>Login</h2>
    <button (click)="login()">Login with Azure AD</button>
  `
})
export class LoginComponent {

  constructor(private msalService: MsalService) {}

  login() {
    this.msalService.loginRedirect();
  }
}
