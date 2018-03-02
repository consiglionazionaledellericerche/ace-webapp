import {Base} from '../../common/base.model';

export class Indirizzo extends Base {

  constructor(protected id: number,
              public via: string,
              public civico: string,
              public localita: string,
              public comune: string,
              public provincia: string,
              public siglaProvincia: string,
              public nazione: string,
              public cap: string,
              public geoId: string,
  ) {
    super(id);
  }

  public getLabel() {
    return this.via;
  }

}

