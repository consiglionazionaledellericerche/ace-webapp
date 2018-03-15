import {Period} from '../../common/period.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {IndirizzoEntitaLocale} from './indirizzoentitalocale.model';
import {TipoEntitaLocale} from '../../+configurazione/tipoentitalocale/tipoentitalocale.model';

export class EntitaLocale extends Period {

  constructor(protected id: number,
                public descr: string,
                public tipo: TipoEntitaLocale,
                public codiceIstat: string,
                public inizioValidita: string,
                public fineValidita: string,
                public indirizzi: IndirizzoEntitaLocale[],
                public entitaOrganizzative: EntitaOrganizzativa[],
  ) {
    super(id, inizioValidita, fineValidita);
  }

  public getLabel() {
    return this.tipo.getLabel();
  }

  public getIndirizzoPrincipale() {
    const indirizziPrincipali = this.indirizzi.filter( indirizzo => {
      return indirizzo.principale;
    });
    if (indirizziPrincipali.length === 0) {
      return null;
    }
    return  indirizziPrincipali[0];
  }

  public getAltriIndirizzi() {
    return this.indirizzi.filter( indirizzo => {
      return !indirizzo.principale;
    });
  }

}

