import {Base} from '../../common/base.model';

export class Ruolo extends Base {

  constructor(protected id: number, public descr: string, public sigla: string) {
    super(id);
  }

  public getLabel() {
    return this.sigla + ' - ' + this.descr;
  }
}
