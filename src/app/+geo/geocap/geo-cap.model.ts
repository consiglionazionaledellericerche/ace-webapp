import {Base} from '../../common/base.model';

export class GeoCap extends Base {

  constructor(protected id: number,
              public cap: string
  ) {
    super(id);
  }

  public getLabel() {
    return this.cap;
  }

}
