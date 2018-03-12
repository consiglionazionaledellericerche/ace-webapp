import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Period} from '../../common/period.model';

export class EntitaOrganizzativa extends Period {

  constructor(protected id: number,
                public denominazione: string,
                public denominazionebreve: string,
                public sigla: string,
                public idnsip: string,
                public cdsuo: string,
                public inizioValidita: string,
                public fineValidita: string,
                public carattere: string,
                public tipo: TipoEntitaOrganizzativa
  ) {
    super(id, inizioValidita, fineValidita);
  }

  public getLabel() {
    return this.idnsip ? this.idnsip + ' - ' + this.denominazione : this.denominazione;
  }

  public anotherLabel() {
    return this.idnsip + ' - ' + this.sigla + '<br>';
  }

}

