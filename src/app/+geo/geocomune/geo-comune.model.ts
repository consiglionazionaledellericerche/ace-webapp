import {Base} from '../../common/base.model';

export class GeoComune extends Base {

  constructor(protected id: number,
              public denominazione: string,
              public codiceIstat: string,
              public provinciaSigla: string
  ) {
    super(id);
  }

  public getLabel() {
    return this.denominazione + ' (' + this.provinciaSigla + ')';
  }

}
