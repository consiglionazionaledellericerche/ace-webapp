import {Period} from '../../common/model/period.model';
import {Legend} from '../../common/model/legend.model';

export class TipoEntitaOrganizzativa extends Period {

  constructor(protected id: number,
              public descr: string,
              public inizioValidita: Date,
              public fineValidita: Date) {
    super(id, inizioValidita, fineValidita);
  }

  public getLabel() {
    return this.descr;
  }

  public getLegend(): Legend {
    return Legend.tipoEoLegend(this.getId(), this.getLabel());
  }
}
