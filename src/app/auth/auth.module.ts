import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';

import {SigninComponent} from './signin/signin.component';
import {AuthRoutingModule} from './auth-routing.module';
import {AuthService} from './auth.service';
import {AuthGuard} from './auth-guard.service';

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
    AuthGuard
  ]
})
export class AuthModule {}
