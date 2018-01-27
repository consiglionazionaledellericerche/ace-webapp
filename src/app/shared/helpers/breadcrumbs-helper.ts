import {Breadcrumb} from './breadcrumb.model';

/**
 * Mapping delle breadcrumbs rispetto alla rotta attuale.
 */
export class BCHelper {

  private static ROUTE_HOME = '/';
  private static ROUTE_CONFIGURAZIONE = '/configurazione';
  private static ROUTE_RUOLI = '/configurazione/ruoli';

  private static HOME = [new Breadcrumb('Home', BCHelper.ROUTE_HOME)];
  private static CONFIGURAZIONE =  [...BCHelper.HOME, new Breadcrumb('Configurazione', BCHelper.ROUTE_CONFIGURAZIONE)];

  private static RUOLI_LIST = [...BCHelper.CONFIGURAZIONE, new Breadcrumb('ruolo.list', BCHelper.ROUTE_RUOLI)];
  private static RUOLO_CREATE = [...BCHelper.RUOLI_LIST, new Breadcrumb('ruolo.create', BCHelper.ROUTE_RUOLI + '/create')];
  private static RUOLO_EDIT = [...BCHelper.RUOLI_LIST, new Breadcrumb('ruolo.edit', BCHelper.ROUTE_RUOLI + '/edit')];
  private static RUOLO_SHOW = [...BCHelper.RUOLI_LIST, new Breadcrumb('ruolo.show', BCHelper.ROUTE_RUOLI + '/show')];

  private static REGISTRY = {

    'configurazione': BCHelper.CONFIGURAZIONE,

    'ruolo.list' : BCHelper.RUOLI_LIST,
    'ruolo.create': BCHelper.RUOLO_CREATE,
    'ruolo.edit': BCHelper.RUOLO_EDIT,
    'ruolo.show': BCHelper.RUOLO_SHOW
  }

  public static getBreadcrumbs(title: string): Breadcrumb[] {

    const breadcrumbs = BCHelper.REGISTRY[title];

    if (breadcrumbs === undefined || breadcrumbs.length === 0) {
      return [];
    }

    // attiva solo l'ultima (se servono casi particolari programmare l'array in un oggetto potenziato)
    breadcrumbs.forEach( (bc) => bc.active = false);
    breadcrumbs[breadcrumbs.length - 1].active = true;

    return breadcrumbs;
  }


}

