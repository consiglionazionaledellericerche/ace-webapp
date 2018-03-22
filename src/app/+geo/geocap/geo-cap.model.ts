import {Base} from '../../common/model/base.model';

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
