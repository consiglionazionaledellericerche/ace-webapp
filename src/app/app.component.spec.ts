import { TestBed, async } from '@angular/core/testing';

import {AppComponent} from './app.component';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {HomeComponent} from './home/home.component';
import {HeaderComponent} from './layout/header/header.component';
import {AuthService} from './auth/auth.service';
import {AppRoutingModule} from './app-routing.module';
import {SigninComponent} from './auth/signin/signin.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpModule} from '@angular/http';
import {GerarchiaComponent} from './admin/entita-organizzative/gerarchia/gerarchia.component';
import {LayoutTitleComponent} from './layout/tags/layout-title.component';
import {SimpleNotificationsModule} from 'angular2-notifications/dist';
import {DatepickerComponent} from './forms/datepicker.component';
import {TypeaheadComponent} from './forms/typeahead.component';
import {TreeViewComponent} from './shared/tree-view/tree-view-node.component';
import {HttpClientModule} from '@angular/common/http';
import {ApiMessageService} from './services/message.service';
import {AceService} from './services/ace.service';
import {EntitaOrganizzativeListComponent} from './admin/entita-organizzative/list/entita-organizzative-list.component';

describe('AppComponent', () => {
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ NgbModule.forRoot(), AppRoutingModule, FormsModule, ReactiveFormsModule,
          HttpModule, HttpClientModule, SimpleNotificationsModule ],
      providers: [AuthService, ApiMessageService, AceService],
      declarations: [
        AppComponent, HomeComponent, HeaderComponent, SigninComponent,
          EntitaOrganizzativeListComponent, GerarchiaComponent, LayoutTitleComponent,
          DatepickerComponent, TypeaheadComponent, TreeViewComponent
      ],
    }).compileComponents();
  }));

  it('should create the app', async(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  }));

  it(`should have as title 'Ace'`, async(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('Ace');
  }));

  // it('should render title in a h1 tag', async(() => {
  //   const fixture = TestBed.createComponent(AppComponent);
  //   fixture.detectChanges();
  //   const compiled = fixture.debugElement.nativeElement;
  //   expect(compiled.querySelector('p').textContent).toContain('Complimenti sei nella Home Page di Ace');
  // }));
});
