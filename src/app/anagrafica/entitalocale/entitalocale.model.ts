import {Period} from '../../common/period.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {IndirizzoEntitaLocale} from './indirizzoentitalocale.model';
import {TipoEntitaLocale} from '../../configurazione/tipoentitalocale/tipoentitalocale.model';

export class EntitaLocale extends Period {

  constructor(protected id: number,
                public descr: string,
                public tipo: TipoEntitaLocale,
                public codiceIstat: string,
                public inizioValidita: string,
                public fineValidita: string,
                public indirizziEntitaLocale: IndirizzoEntitaLocale[],
                public entitaOrganizzative: EntitaOrganizzativa[]
  ) {
    super(id, inizioValidita, fineValidita);
  }

  public getLabel() {
    return this.descr;
  }

}

