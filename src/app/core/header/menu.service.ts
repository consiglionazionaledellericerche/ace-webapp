
import {Injectable, Injector} from '@angular/core';
import {Menu} from './model/menu.model';
import {MenuItem} from './model/menuitem.model';
import {AuthService} from '../../auth/auth.service';
import {ServiceReg} from '../../auth/auth.module';
import {NavbarMenu} from './model/navbar-menu.model';
import {CommonService} from '../../common/controller/common.service';
import {Subject} from 'rxjs/Subject';

@Injectable()
export class MenuService {

  public navbarEvaluated = new Subject<NavbarMenu>();

  public navbarMenu: NavbarMenu = null;

  public constructor(private injector: Injector,
                     private authService: AuthService) {
  }

  /**
   * Costruisce gli oggetti del menu.
   */
  public buildNavbar() {

    const anagraficaItems = [];
    anagraficaItems.push(new MenuItem(ServiceReg.PERSONA, 'users', '/anagrafica/persona'));
    anagraficaItems.push(new MenuItem(ServiceReg.RUOLO_PERSONA, 'graduation-cap', '/anagrafica/ruolopersona'));
    anagraficaItems.push(new MenuItem(ServiceReg.ENTITA_ORGANIZZATIVA, 'cube', '/anagrafica/entitaorganizzativa'));
    anagraficaItems.push(new MenuItem(ServiceReg.ENTITA_LOCALE, 'map-marker', '/anagrafica/entitalocale'));
    anagraficaItems.push(new MenuItem(ServiceReg.PERSONA_ENTITA_ORGANIZZATIVA, 'users', '/anagrafica/personaentitaorganizzativa'));
    anagraficaItems.push(new MenuItem(ServiceReg.GERARCHIA, 'code-fork', '/anagrafica/gerarchia'));

    const treeItem = new MenuItem('Gerarchia', 'sitemap', '/anagrafica/gerarchia-tree');
    treeItem.setCustomEvaluator(null);

    const confItems = [];

    const allConfItem = new MenuItem('Tutte le configurazioni', 'th-list', '/configurazione');
    allConfItem.setDepentent();

    confItems.push(allConfItem);
    confItems.push(new MenuItem(ServiceReg.RUOLO, 'graduation-cap', '/configurazione/ruolo', [allConfItem]));
    confItems.push(new MenuItem(ServiceReg.CONTESTO, 'object-group', '/configurazione/contesto', [allConfItem]));
    confItems.push(new MenuItem(ServiceReg.TIPO_ENTITA_ORGANIZZATIVA, 'cubes', '/configurazione/tipoentitaorganizzativa', [allConfItem]));
    confItems.push(new MenuItem(ServiceReg.TIPO_ENTITA_LOCALE, 'map-marker', '/configurazione/tipoentitalocale', [allConfItem]));
    confItems.push(new MenuItem(ServiceReg.TIPO_GERARCHIA, 'sitemap', '/configurazione/tipogerarchia', [allConfItem]));
    confItems.push(new MenuItem(ServiceReg.TIPO_GERARCHIA_STRUTTURA, 'sitemap', '/configurazione/tipogerarchiastruttura', [allConfItem]));

    confItems.push(new MenuItem(ServiceReg.UTENTE, 'users', '/configurazione/utente'));
    confItems.push(new MenuItem(ServiceReg.RUOLO_UTENTE, 'graduation-cap', '/configurazione/ruoloutente'));


    const anagrafica = new Menu('anagrafica', 'table', anagraficaItems);

    const configurazione = new Menu('configurazione', 'cogs', confItems);

    this.navbarMenu = new NavbarMenu([anagrafica, configurazione]);

  }

  /**
   * Valuta gli oggetti del menu.
   */
  public evaluateNavbar() {

    if (!this.navbarMenu) {
      this.buildNavbar();
    }

    this.navbarMenu.setEvaluating();

    this.navbarMenu.menus.forEach( menu => {
      menu.items.forEach( item => {
        if (item.dependent) {
          return;
        }
        // TODO: integrare il caso del custom evaluator
        const service: CommonService<any> = this.injector.get(item.name);
        this.authService.pCheck(service).subscribe((result) => {
          this.completeEvaluation(result, item);
        });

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
