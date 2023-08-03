import {Component, OnInit} from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { User } from '../../auth/model/user.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit{
  constructor(private authService: AuthService, private oidcSecurityService: OidcSecurityService) {}

  ngOnInit(): void {
  }
}
