import {Base} from '../../admin/common/base.model';

export class TipoGerarchia extends Base {

  constructor(public id: number, public descr: string) {
    super(id);
  }

  public getLabel() {
    return this.descr;
  }

  public puttana() {
    return 'puttana';
  }
}
