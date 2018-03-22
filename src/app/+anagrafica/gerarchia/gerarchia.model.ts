import {Period} from '../../common/model/period.model';
import {TipoGerarchia} from '../../+configurazione/tipogerarchia/tipogerarchia.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';

export class Gerarchia extends Period {

  constructor(protected id: number,
                public figlioguida: boolean,
                public padre: EntitaOrganizzativa,
                public figlio: EntitaOrganizzativa,
                public tipo: TipoGerarchia,
                public inizioValidita: string,
                public fineValidita: string
  ) {
    super(id, inizioValidita, fineValidita);
  }

  public getLabel() {
    return 'Gerarchia ' + this.id;
  }

}

