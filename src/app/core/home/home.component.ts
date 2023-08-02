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
    if (((environment.oidc.enable  === 'true') ? true : false)) {
      this.oidcSecurityService.checkAuth().subscribe(({isAuthenticated, userData}) => {
        if (isAuthenticated) {
          this.authService.userActivated.next(
            new User(
              userData.auth_time,
              userData.username_cnr,
              userData.given_name,
              userData.family_name,
              userData.email,
              true,
              true,
              true,
              true,              
            )
          );
        }   
      });
    }
  }
}
