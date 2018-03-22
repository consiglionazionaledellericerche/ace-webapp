import {Base} from '../../common/model/base.model';

export class TipoEntitaLocale extends Base {

  constructor(protected id: number,
              public descr: string) {
    super(id);
  }

  public getLabel() {
    return this.descr;
  }

  // public getLegend(): Legend {
  //   return Legend.tipoEoLegend(this.getId(), this.getLabel());
  // }
}
