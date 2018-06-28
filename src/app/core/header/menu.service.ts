
import {Injectable, Injector} from '@angular/core';
import {Menu} from './model/menu.model';
import {MenuItem} from './model/menuitem.model';
import {ServiceReg} from '../../auth/auth.module';
import {NavbarMenu} from './model/navbar-menu.model';
import {Subject} from 'rxjs/Subject';

@Injectable()
export class MenuService {

  public navbarEvaluated = new Subject<NavbarMenu>();

  public navbarMenu: NavbarMenu = null;

  public constructor(private injector: Injector) {}

  public destroyNavbar() {
    this.navbarMenu = null;
    this.navbarEvaluated.next(this.navbarMenu);
  }

  /**
   * Costruisce gli oggetti del menu.
   */
  public buildNavbar() {

    const anagraficaItems = [];

    anagraficaItems.push(new MenuItem(ServiceReg.PERSONA, 'users', '/anagrafica/persona', 'Persone'));

    anagraficaItems.push(new MenuItem(ServiceReg.RUOLO_PERSONA, 'graduation-cap', '/anagrafica/ruolopersona', 'Ruoli Assegnati'));

    anagraficaItems.push(new MenuItem(ServiceReg.ENTITA_ORGANIZZATIVA, 'cube', '/anagrafica/entitaorganizzativa', 'Entita Organizzative'));

    anagraficaItems.push(new MenuItem(ServiceReg.ENTITA_LOCALE, 'map-marker', '/anagrafica/entitalocale', 'Entita Locali'));

    anagraficaItems.push(new MenuItem(ServiceReg.PERSONA_ENTITA_ORGANIZZATIVA, 'users',
      '/anagrafica/personaentitaorganizzativa', 'Appartenenza'));

    anagraficaItems.push(new MenuItem(ServiceReg.GERARCHIA_TREE, 'sitemap', '/anagrafica/gerarchia-tree', 'Gerarchia'));

    anagraficaItems.push(new MenuItem(ServiceReg.GERARCHIA, 'code-fork', '/anagrafica/gerarchia', 'Rami Gerarchia'));

    const confItems = [];

    const allConfItem = new MenuItem(null, 'th-list', '/configurazione', 'Tutte le configurazioni');
    allConfItem.setDepentent();

    confItems.push(allConfItem);

    confItems.push(new MenuItem(ServiceReg.RUOLO, 'graduation-cap', '/configurazione/ruolo', 'Ruoli', [allConfItem]));

    confItems.push(new MenuItem(ServiceReg.CONTESTO, 'object-group', '/configurazione/contesto', 'Contesti', [allConfItem]));

    confItems.push(new MenuItem(ServiceReg.TIPO_ENTITA_ORGANIZZATIVA, 'cubes',
      '/configurazione/tipoentitaorganizzativa', 'Tipi Entita Organizzative', [allConfItem]));

    confItems.push(new MenuItem(ServiceReg.TIPO_ENTITA_LOCALE, 'map-marker',
      '/configurazione/tipoentitalocale', 'Tipi Entita Locale', [allConfItem]));
    confItems.push(new MenuItem(ServiceReg.TIPO_GERARCHIA, 'sitemap', '/configurazione/tipogerarchia', 'Tipi Gerarchia', [allConfItem]));

    confItems.push(new MenuItem(ServiceReg.TIPO_GERARCHIA_STRUTTURA, 'sitemap',
      '/configurazione/tipogerarchiastruttura', 'Struttura Tipi Gerarchia', [allConfItem]));

    const usersItems = [];

    usersItems.push(new MenuItem(ServiceReg.UTENTE, 'users', '/configurazione/utente', 'Utenti'));

    usersItems.push(new MenuItem(ServiceReg.RUOLO_UTENTE, 'graduation-cap', '/configurazione/ruoloutente', 'Ruoli Utente'));

    const anagrafica = new Menu('anagrafica', 'table', anagraficaItems);

    const configurazione = new Menu('configurazione', 'cogs', confItems);

    const utenti = new Menu('utenti', 'users', usersItems);

    this.navbarMenu = new NavbarMenu([anagrafica, configurazione, utenti]);

  }

  /**
   * Valuta gli oggetti del menu.
   */
  public evaluateNavbar() {

    // build
    if (!this.navbarMenu) {
      this.buildNavbar();
    }

    // reset
    this.navbarMenu.setEvaluating();

    this.navbarMenu.menus.forEach( menu => {
      menu.items.forEach( item => {
        // per ogni item indipendente eseguo la valutazione.
        if (!item.dependent) {
          item.evaluate(this.injector).subscribe((result) => {
            this.completeEvaluation(result, item);
          });
        }
      });
    });
  }

  private completeEvaluation(result: boolean, item: MenuItem) {
    item.active = result;
    item.evaluating = false;
    if (result && item.depending) {
      item.depending.forEach( dep => {
        dep.active = result;
        dep.evaluating = false;
      });
    }
    if (this.navbarMenu.evaluated()) {
      this.navbarMenu.evaluating = false;

      this.navbarEvaluated.next(this.navbarMenu);
    }
  }

}
