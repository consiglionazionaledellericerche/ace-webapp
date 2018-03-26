import {Breadcrumb} from '../model/breadcrumb.model';
import {RuoloService} from '../../+configurazione/ruolo/ruolo.service';
import {TipoGerarchiaService} from '../../+configurazione/tipogerarchia/tipogerarchia.service';
import {ROUTE_ANAGRAFICA, ROUTE_CONFIGURAZIONE} from '../../app-routing.module';
import {PersonaService} from '../../+anagrafica/persona/persona.service';
import {TipoEntitaOrganizzativaService} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {EntitaOrganizzativaService} from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.service';
import {GerarchiaService} from '../../+anagrafica/gerarchia/gerarchia.service';
import {RuoloPersonaService} from '../../+anagrafica/ruolopersona/ruolopersona.service';
import {PersonaEntitaOrganizzativaService} from '../../+anagrafica/personaentitaorganizzativa/personaentitaorganizzativa.service';
import {TipoEntitaLocaleService} from '../../+configurazione/tipoentitalocale/tipoentitalocale.service';
import {GerarchiaTreeService} from '../../+anagrafica/gerarchia-tree/gerarchia-tree.service';
import {GerarchiaTreeWizardService} from '../../+anagrafica/gerarchia-tree/gerarchia-tree-wizard/gerarchia-tree-wizard.service';

/**
 * Mapping delle breadcrumbs.
 *
 * La chiave di ricerca è il field title del component LayoutTitleComponent.
 */
export class BCHelper {

  private static HOME = [new Breadcrumb('home', '/')];

  private static ROUTE_ANAGRAFICA = '/' + ROUTE_ANAGRAFICA;
  private static ANAGRAFICA =  [...BCHelper.HOME]; // , new Breadcrumb('anagrafica', BCHelper.ROUTE_ANAGRAFICA)];

  private static ROUTE_CONFIGURAZIONE = '/' + ROUTE_CONFIGURAZIONE;
  private static CONFIGURAZIONE =  [...BCHelper.HOME, new Breadcrumb('configurazione', BCHelper.ROUTE_CONFIGURAZIONE)];

  private static REGISTRY: Map<string, Breadcrumb[]> = undefined;

  private static mapPersone(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapAnagraficaItem(PersonaService.ROUTE, map);
  }

  private static mapAssegnazioneRuoloPersona(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapAnagraficaItem(RuoloPersonaService.ROUTE, map);
  }

  private static mapEntitaOrganizzative(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapAnagraficaItem(EntitaOrganizzativaService.ROUTE, map);
  }

  private static mapPersonaEntitaOrganizzativa(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapAnagraficaItem(PersonaEntitaOrganizzativaService.ROUTE, map);
  }

  private static mapGerarchie(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapAnagraficaItem(GerarchiaService.ROUTE, map);
  }

  private static mapRuoli(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapConfigurationItem(RuoloService.ROUTE, map);
  }

  private static mapTipiGerarchia(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapConfigurationItem(TipoGerarchiaService.ROUTE, map);
  }

  private static mapTipiEntitaOrganizzativa(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapConfigurationItem(TipoEntitaOrganizzativaService.ROUTE, map);
  }

  private static mapTipiEntitaLocale(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    return BCHelper.mapConfigurationItem(TipoEntitaLocaleService.ROUTE, map);
  }

  public static getBreadcrumbs(key: string): Breadcrumb[] {

    if (BCHelper.REGISTRY === undefined) {

      BCHelper.REGISTRY = new Map();
      BCHelper.REGISTRY.set('anagrafica', BCHelper.ANAGRAFICA);
      BCHelper.mapPersone(BCHelper.REGISTRY);
      BCHelper.mapAssegnazioneRuoloPersona(BCHelper.REGISTRY);
      BCHelper.mapEntitaOrganizzative(BCHelper.REGISTRY);
      BCHelper.mapPersonaEntitaOrganizzativa(BCHelper.REGISTRY);
      BCHelper.mapGerarchie(BCHelper.REGISTRY);
      BCHelper.mapGerarchiaTree(BCHelper.REGISTRY);

      BCHelper.REGISTRY.set('configurazione', BCHelper.CONFIGURAZIONE);
      BCHelper.mapRuoli(BCHelper.REGISTRY);
      BCHelper.mapTipiGerarchia(BCHelper.REGISTRY);
      BCHelper.mapTipiEntitaOrganizzativa(BCHelper.REGISTRY);
      BCHelper.mapTipiEntitaLocale(BCHelper.REGISTRY);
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

  private static mapAnagraficaItem(route: string, map: Map<string, Breadcrumb[]>) {
    const _fullRoute = BCHelper.ROUTE_ANAGRAFICA + '/' + route;
    const _list = [...BCHelper.ANAGRAFICA, BCHelper.listBreadcrumb(route, _fullRoute)];
    map.set(BCHelper.listKey(route), _list);
    map.set(BCHelper.createKey(route), [..._list, BCHelper.createBreadcrumb(route, _fullRoute)]);
    map.set(BCHelper.editKey(route), [..._list, BCHelper.editBreadcrumb(route, _fullRoute)]);
    map.set(BCHelper.showKey(route), [..._list, BCHelper.showBreadcrumb(route, _fullRoute)]);
    return map;
  }

  private static mapGerarchiaTree(map: Map<string, Breadcrumb[]>): Map<string, Breadcrumb[]> {
    const _fullRoute = BCHelper.ROUTE_ANAGRAFICA + '/' + GerarchiaTreeService.INTERNAL_ROUTE;

    // tree
    const bc = [...BCHelper.ANAGRAFICA, new Breadcrumb(GerarchiaTreeService.INTERNAL_ROUTE, _fullRoute)];
    map.set(GerarchiaTreeService.INTERNAL_ROUTE, bc);

    // tree wizard
    const wiz = [... bc, new Breadcrumb(GerarchiaTreeWizardService.INTERNAL_ROUTE,
      _fullRoute + '/' + GerarchiaTreeWizardService.INTERNAL_ROUTE)];
    map.set(GerarchiaTreeWizardService.INTERNAL_ROUTE, wiz);

    return map;
  }

}

