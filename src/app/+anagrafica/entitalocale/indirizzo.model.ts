import {Base} from '../../common/base.model';
import {Helpers} from '../../common/helpers';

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
              public geoId: number,
  ) {
    super(id);
  }

  public getId() {
    return this.geoId;
  }

  public getLabel() {
    let label = this.via;
    if (this.civico) {
      label = label + ' ' + this.civico;
    }
    if (this.comune) {
      label = label + ' ' + this.comune;
    }
    label = Helpers.capitalizeName(label);
    if (this.siglaProvincia) {
      label = label + ' (' + Helpers.capitalizeWord(this.siglaProvincia) + ')';
    }
    return label;
  }

}

