import { AttributoEntity } from './attributoentity.model';
import { Persistent } from './persistent.model';

export class ValoreAttributo extends Persistent{

  constructor(public id: number,
              public attributo: AttributoEntity,
              public valoreText: string = undefined,
              public valoreInteger: number = undefined,
              public valoreNumber: number = undefined,
              public valoreDate: Date = undefined,
              public valoreBoolean: boolean = undefined) {
    super(id);
  }

  public getLabel() {
    return this.attributo.getLabel;
  }

}
