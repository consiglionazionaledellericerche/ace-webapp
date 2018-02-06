import {Base} from '../../common/base.model';

export class TipoGerarchia extends Base {

  constructor(protected id: number, public descr: string) {
    super(id);
  }

  public getLabel() {
    return this.descr;
  }
}
