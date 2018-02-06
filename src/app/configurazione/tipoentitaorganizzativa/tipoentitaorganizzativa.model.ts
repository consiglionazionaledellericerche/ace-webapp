import {Period} from '../../common/period.model';
import {Legend} from '../../common/legend.model';

export class TipoEntitaOrganizzativa extends Period {

  constructor(protected id: number,
              public descr: string,
              public iniziovalidita: Date,
              public finevalidita: Date) {
    super(id, iniziovalidita, finevalidita);
  }

  public getLabel() {
    return this.descr;
  }

  public getLegend(): Legend {
    return Legend.tipoEoLegend(this);
  }
}
