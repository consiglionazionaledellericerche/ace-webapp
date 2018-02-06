import {Period} from '../../common/period.model';
import {TipoGerarchia} from '../../configurazione/tipogerarchia/tipogerarchia.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {Legend} from '../../common/legend.model';

export class Gerarchia extends Period {

  constructor(protected id: number,
                public figlioguida: boolean,
                public padre: EntitaOrganizzativa,
                public figlio: EntitaOrganizzativa,
                public tipo: TipoGerarchia,
                public iniziovalidita: string,
                public finevalidita: string
  ) {
    super(id, iniziovalidita, finevalidita);
  }

  public getLabel() {
    return 'Gerarchia ' + this.id;
  }

}

