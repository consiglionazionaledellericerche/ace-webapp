import {Base} from '../../common/base.model';
import {GeoComune} from '../geocomune/geo-comune.model';
import {GeoCap} from '../geocap/geo-cap.model';

export class GeoIndirizzo extends Base {

  constructor(protected id: number,
              public denominazione: string,
              public civico: string,
              public localita: string,
              public comune: GeoComune,
              public cap: GeoCap
  ) {
    super(id);
  }

  public getLabel() {
    return this.denominazione + ' ' + this.civico + ' - ' + this.comune.getLabel();
  }

}
