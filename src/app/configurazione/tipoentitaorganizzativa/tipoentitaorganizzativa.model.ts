import {Base} from '../../common/base.model';

export class TipoEntitaOrganizzativa extends Base {

  constructor(public id: number,
              public descr: string,
              public iniziovalidita: string,
              public finevalidita: string) {
    super(id);
  }

  public getLabel() {
    return this.descr;
  }
}
