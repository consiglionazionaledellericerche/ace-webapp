import {Base} from '../../common/base.model';
import {TipoEntitaOrganizzativa} from '../../configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';

export class EntitaOrganizzativa extends Base {

  constructor(public id: number,
                public denominazione: string,
                public denominazionebreve: string,
                public sigla: string,
                public idnsip: string,
                public cdsuo: string,
                public iniziovalidita: string,
                public finevalidita: string,
                public carattere: string,
                public tipo: TipoEntitaOrganizzativa
  ) {
    super(id);
    this.tipo = new TipoEntitaOrganizzativa(tipo.id, tipo.descr, tipo.iniziovalidita, tipo.finevalidita);
  }

  public getLabel() {
    return this.denominazione;
  }
}

