import {Component, OnInit} from '@angular/core';
import {NavigationEnd, NavigationStart, Router} from '@angular/router';
import {Location, PopStateEvent} from '@angular/common';
import {TranslateService} from '@ngx-translate/core';
import {PwaInstallService} from './core/pwa/pwa-install.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    standalone: false
})
export class AppComponent implements OnInit {

  public title = 'Ace';

  private lastPoppedUrl: string;
  private yScrollStack: number[] = [];


  constructor(private router: Router,
              private location: Location,
              private translate: TranslateService,
              // creato all'avvio per ricevere subito l'evento di installazione del browser
              private pwaInstall: PwaInstallService) {
    translate.setFallbackLang('it');
    translate.use('it');
  }

  ngOnInit() {

    this.location.subscribe((ev: PopStateEvent) => {
      this.lastPoppedUrl = ev.url;
    });

    this.router.events.subscribe((ev: any) => {
      if (ev instanceof NavigationStart) {
        if (ev.url !== this.lastPoppedUrl) {
          this.yScrollStack.push(window.scrollY);
        }
      } else if (ev instanceof NavigationEnd) {
        if (ev.url === this.lastPoppedUrl) {
          this.lastPoppedUrl = undefined;
          window.scrollTo(0, this.yScrollStack.pop());
        } else {
          window.scrollTo(0, 0);
        }
      }
    });

  }

}
