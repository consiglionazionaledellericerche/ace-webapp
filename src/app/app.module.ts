import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { SigninComponent } from './auth/signin/signin.component';
import { AuthService } from './auth/auth.service';
import { AuthGuard } from './auth/auth-guard.service';
import { HomeComponent } from './home/home.component';
import { GerarchiaComponent } from './admin/entita-organizzative/gerarchia/gerarchia.component';

import {NotificationsService, SimpleNotificationsModule} from 'angular2-notifications';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AceService } from './services/ace.service';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './auth/auth.interceptor';
import { ApiMessageService } from './services/message.service';
import { EntitaOrganizzativeShowComponent } from './admin/entita-organizzative/show/entita-organizzative-show.component';
import { EntitaOrganizzativeListComponent } from './admin/entita-organizzative/list/entita-organizzative-list.component';
import {NgTreeViewModule, TreeViewConfig} from 'ng-treeview';
import {AceFormsModule} from './modules/forms/forms.module';
import {TreeViewConfigAce} from './modules/ng-treeview/TreeViewConfigAce';
import {AceTagsModule} from './modules/tags/tags.module';
import {RuoliListComponent} from './admin/ruoli/list/ruoli-list.component';
import {RuoliCreateComponent} from './admin/ruoli/create/ruoli-create.component';
import {RuoliShowComponent} from './admin/ruoli/show/ruoli-show.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent,
    SigninComponent,

    RuoliListComponent,
    RuoliCreateComponent,
    RuoliShowComponent,

    EntitaOrganizzativeShowComponent,
    EntitaOrganizzativeListComponent,
    GerarchiaComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,

    // Third
    SimpleNotificationsModule.forRoot(),
    NgTreeViewModule.forRoot(),

    // Ace Modules
    AceFormsModule,
    AceTagsModule
  ],
  providers: [
    AuthService,
    AuthGuard,
    AceService,
    ApiMessageService,
    NotificationsService,
    {provide: TreeViewConfig, useClass: TreeViewConfigAce},
    {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true}
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
