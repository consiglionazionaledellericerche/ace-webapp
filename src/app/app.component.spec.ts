import {TestBed, async} from '@angular/core/testing';
import {AppComponent} from './app.component';
import {AuthService} from './auth/auth.service';
import {AppRoutingModule} from './app-routing.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {ApiMessageService} from './core/api-message.service';
import {GerarchiaTreeService} from './+anagrafica/gerarchia-tree/gerarchia-tree.service';
import {NotificationsService} from 'angular2-notifications';
import {RouterTestingModule} from '@angular/router/testing';
import {SharedModule} from './shared/shared.module';
import {CoreModule} from './core/core.module';
import {TranslateFakeLoader, TranslateLoader, TranslateModule} from '@ngx-translate/core';

describe('AppComponent', () => {
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        RouterTestingModule,
        CoreModule,
        SharedModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ],
      providers: [
        AuthService,
        ApiMessageService,
        GerarchiaTreeService,
        NotificationsService
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  }));

  it('should save the app', async(() => {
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
