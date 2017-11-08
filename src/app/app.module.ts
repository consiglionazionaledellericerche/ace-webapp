import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HeaderComponent } from './layout/header/header.component';
import { SigninComponent } from './auth/signin/signin.component';
import { AuthService } from './auth/auth.service';
import { AuthGuard } from './auth/auth-guard.service';
import { HomeComponent } from './home/home.component';
import { GerarchiaComponent } from './admin/entita-organizzative/gerarchia/gerarchia.component';
import { LayoutTitleComponent } from './layout/tags/layout-title.component';

import {
    NgbAlertModule, NgbCollapseModule, NgbDateParserFormatter, NgbDatepickerI18n, NgbDatepickerModule,
    NgbDropdownModule, NgbTypeaheadModule
} from '@ng-bootstrap/ng-bootstrap';

import { SimpleNotificationsModule } from 'angular2-notifications';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AceService } from './services/ace.service';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './auth/auth.interceptor';
import { ApiMessageService } from './services/message.service';
import { CustomDatepickerI18n } from './shared/helpers/datepicker-i18n';
import { I18n } from './shared/i18n/i18n.service';
import { NgbDateItParserFormatter } from './shared/helpers/ngb-date-it-parser-formatter';
import { DatepickerComponent } from './forms/datepicker.component';
import { TypeaheadComponent } from './forms/typeahead.component';
import { EntitaOrganizzativeShowComponent } from './admin/entita-organizzative/show/entita-organizzative-show.component';
import { EntitaOrganizzativeListComponent } from './admin/entita-organizzative/list/entita-organizzative-list.component';
import { ShowTextComponent } from './layout/tags/show-text.component';
import { NotificationsService } from 'angular2-notifications/dist';
import {TreeViewConfig, TreeViewModule} from 'ng-treeview';

export class TreeViewConfigAce extends TreeViewConfig {

    // icons
    expandFaIcon = 'plus';
    reduceFaIcon = 'minus';
    leafFaIcon = 'circle-thin';

    // buttons
    expandBootstrapColor = 'primary';
    expandBootstrapText = 'light';

    reduceBootstrapColor = 'primary';
    reduceBootstrapText = 'light';

    // filter
    filterPlaceholder = 'Search';

    // tree
    iconBootstrapColor = 'primary';

    itemViewColor = 'secondary';
    itemEditColor = 'secondary';
}

@NgModule({
    declarations: [
        AppComponent,
        HeaderComponent,
        HomeComponent,
        SigninComponent,

        LayoutTitleComponent,
        ShowTextComponent,

        EntitaOrganizzativeShowComponent,
        EntitaOrganizzativeListComponent,
        GerarchiaComponent,

        DatepickerComponent,
        TypeaheadComponent
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        HttpClientModule,
        FormsModule,
        ReactiveFormsModule,
        NgbDropdownModule.forRoot(),
        NgbAlertModule.forRoot(),
        NgbCollapseModule.forRoot(),
        NgbDatepickerModule.forRoot(),
        NgbTypeaheadModule.forRoot(),
        BrowserAnimationsModule,
        SimpleNotificationsModule.forRoot(),

        TreeViewModule.forRoot()
    ],
    providers: [
        AuthService,
        AuthGuard,
        AceService,
        ApiMessageService,
        NotificationsService,
        {provide: TreeViewConfig, useClass: TreeViewConfigAce},
        {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true},
        I18n,
        {provide: NgbDatepickerI18n, useClass: CustomDatepickerI18n},
        {provide: NgbDateParserFormatter, useClass: NgbDateItParserFormatter},
        ],
    bootstrap: [AppComponent]
})
export class AppModule { }
