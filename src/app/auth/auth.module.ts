import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';

import {SigninComponent} from './signin/signin.component';
import {AuthRoutingModule} from './auth-routing.module';
import {AuthService} from './auth.service';
import {AuthGuard} from './auth-guard.service';
import {RuoloService} from '../+configurazione/ruolo/ruolo.service';

@NgModule({
  declarations: [
    SigninComponent
  ],
  imports: [
    FormsModule,
    AuthRoutingModule
  ],
  providers: [
    AuthService,
    AuthGuard,
    RuoloService
  ]
})
export class AuthModule {}
