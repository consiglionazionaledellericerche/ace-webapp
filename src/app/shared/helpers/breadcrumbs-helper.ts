import {Breadcrumb} from './breadcrumb.model';
import {RuoloService} from '../../configurazione/ruolo/ruolo.service';
import {TipoGerarchiaService} from '../../configurazione/tipogerarchia/tipogerarchia.service';
import {ROUTE_CONFIGURAZIONE} from '../../app-routing.module';

/**
 * Mapping delle breadcrumbs.
 *
 * La chiave di ricerca è il field title del component LayoutTitleComponent.
 */
export class BCHelper {

  private static HOME = [new Breadcrumb('home', '/')];

  private static ROUTE_CONFIGURAZIONE = '/' + ROUTE_CONFIGURAZIONE;
  private static CONFIGURAZIONE =  [...BCHelper.HOME, new Breadcrumb('configurazione', BCHelper.ROUTE_CONFIGURAZIONE)];

  private static REGISTRY: Map<string, Breadcrumb[]> = undefined;

  private static mapRuoli(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapConfigurationItem(RuoloService.ROUTE, map);
  }

  private static mapTipiGerarchia(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapConfigurationItem(TipoGerarchiaService.ROUTE, map);
  }

  public static getBreadcrumbs(key: string): Breadcrumb[] {

    if (BCHelper.REGISTRY === undefined) {
      BCHelper.REGISTRY = new Map();
      BCHelper.REGISTRY.set('configurazione', BCHelper.CONFIGURAZIONE);
      BCHelper.mapRuoli(BCHelper.REGISTRY);
      BCHelper.mapTipiGerarchia(BCHelper.REGISTRY);
    }

    const breadcrumbs = BCHelper.REGISTRY.get(key);

    if (breadcrumbs === undefined || breadcrumbs.length === 0) {
      return [];
    }

    // attiva solo l'ultima (se servono casi particolari programmare l'array in un oggetto potenziato)
    breadcrumbs.forEach( (bc) => bc.active = false);
    breadcrumbs[breadcrumbs.length - 1].active = true;

    return breadcrumbs;
  }

  /**
   * Utils.
   */

  private static listKey(serviceRoute: string) {
    return serviceRoute + '.list';
  }

  private static createKey(serviceRoute: string) {
    return serviceRoute + '.create';
  }

  private static editKey(serviceRoute: string) {
    return serviceRoute + '.edit';
  }

  private static showKey(serviceRoute: string) {
    return serviceRoute + '.show';
  }

  private static listBreadcrumb(serviceRoute: string, route: string): Breadcrumb {
    return new Breadcrumb(BCHelper.listKey(serviceRoute), route);
  }

  private static createBreadcrumb(serviceRoute: string, route: string): Breadcrumb {
    return new Breadcrumb(BCHelper.createKey(serviceRoute), route + '/create');
  }

  private static editBreadcrumb(serviceRoute: string, route: string): Breadcrumb {
    return new Breadcrumb(BCHelper.editKey(serviceRoute), route + '/edit');
  }

  private static showBreadcrumb(serviceRoute: string, route: string): Breadcrumb {
    return new Breadcrumb(BCHelper.showKey(serviceRoute), route + '/show');
  }

  private static mapConfigurationItem(route: string, map: Map<string, Breadcrumb[]>) {
    const _fullRoute = BCHelper.ROUTE_CONFIGURAZIONE + '/' + route;
    const _list = [...BCHelper.CONFIGURAZIONE, BCHelper.listBreadcrumb(route, _fullRoute)];
    map.set(BCHelper.listKey(route), _list);
    map.set(BCHelper.createKey(route), [..._list, BCHelper.createBreadcrumb(route, _fullRoute)]);
    map.set(BCHelper.editKey(route), [..._list, BCHelper.editBreadcrumb(route, _fullRoute)]);
    map.set(BCHelper.showKey(route), [..._list, BCHelper.showBreadcrumb(route, _fullRoute)]);
    return map;
  }


}

