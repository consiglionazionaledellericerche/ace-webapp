import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ItBackToTopComponent, ItIconComponent } from 'design-angular-kit';

/** Piè di pagina Bootstrap Italia sul modello di Selezioni online, con i contenuti di ACE. */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, TranslatePipe, ItIconComponent, ItBackToTopComponent],
  template: `
    <footer class="it-footer">
      <div class="it-footer-main">
        <div class="container">
          <section>
            <div class="row clearfix">
              <div class="col-sm-12">
                <div class="it-brand-wrapper">
                  <a routerLink="/">
                    <div class="it-brand-text d-flex align-items-center">
                      <img src="assets/images/ace-logo.svg" alt="" width="56" height="56" class="me-3">
                      <div class="it-brand-text">
                        <div class="it-brand-title">{{ 'layout.title' | translate }}</div>
                        <div class="it-brand-tagline d-none d-md-block">{{ 'layout.subtitle' | translate }}</div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div class="container">
          <div class="row">
            <div class="col-lg-4 col-md-4 pb-2">
              <h4>{{ 'layout.contacts' | translate }}</h4>
              <p>
                <strong>Consiglio Nazionale delle Ricerche</strong><br>
                Piazzale Aldo Moro, 7 - 00185 Roma (RM)
              </p>
              <ul class="footer-list">
                <li><a href="mailto:protocollo-ammcen@pec.cnr.it">Posta Elettronica Certificata</a></li>
                <li><a href="https://www.urp.cnr.it/" target="_blank" rel="noopener">URP - Ufficio Relazioni con il Pubblico</a></li>
              </ul>
            </div>
            <div class="col-lg-4 col-md-4 pb-2">
              <h4>{{ 'layout.title' | translate }}</h4>
              <ul class="footer-list">
                <li><a routerLink="/">{{ 'home' | translate }}</a></li>
                <li><a href="https://consiglionazionaledellericerche.github.io/ace-docs/" target="_blank" rel="noopener">{{ 'layout.help' | translate }}</a></li>
                <li><a href="https://github.com/consiglionazionaledellericerche/ace-webapp" target="_blank" rel="noopener">{{ 'layout.source' | translate }}</a></li>
              </ul>
            </div>
            <div class="col-lg-4 col-md-4 pb-2">
              <h4>Seguici su</h4>
              <ul class="list-inline text-start social">
                @for (social of socials; track social.url) {
                  <li class="list-inline-item">
                    <a class="p-2 text-white" [href]="social.url" target="_blank" rel="noopener">
                      <it-icon [name]="$any(social.icon)" color="white" size="sm" /><span class="visually-hidden">{{ social.label }} (link esterno)</span>
                    </a>
                  </li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="it-footer-small-prints clearfix">
        <div class="container">
          <h3 class="visually-hidden">Sezione Link Utili</h3>
          <ul class="it-footer-small-prints-list list-inline mb-0 d-flex flex-column flex-md-row">
            <li class="list-inline-item">© 2017-{{ year }} Consiglio Nazionale delle Ricerche</li>
            <li class="list-inline-item"><a href="https://www.cnr.it/it/privacy-policy" target="_blank" rel="noopener">Privacy policy</a></li>
            <li class="list-inline-item"><a href="https://www.cnr.it/it/note-legali" target="_blank" rel="noopener">Note legali</a></li>
          </ul>
        </div>
      </div>
    </footer>
    <it-back-to-top [shadow]="true"></it-back-to-top>
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
  readonly socials = [
    { icon: 'github', url: 'https://github.com/consiglionazionaledellericerche', label: 'GitHub' },
    { icon: 'facebook', url: 'https://www.facebook.com/CNRsocialFB', label: 'Facebook' },
    { icon: 'twitter', url: 'https://x.com/CNRsocial_', label: 'X' },
    { icon: 'linkedin', url: 'https://www.linkedin.com/company/283032', label: 'LinkedIn' },
    { icon: 'youtube', url: 'https://www.youtube.com/channel/UCIo3c7BLuAqByu5b1HwarHA', label: 'YouTube' }
  ];
}
