import {Base} from '../../common/base.model';
import {Indirizzo} from './indirizzo.model';

export class IndirizzoEntitaLocale extends Base {

  constructor(protected id: number,
                public principale: boolean,
                public indirizzo: Indirizzo
  ) {
    super(id);
  }

  public getLabel() {
    return this.indirizzo.getLabel();
  }

  public jsonValue() {
    return this.indirizzo.getId();
  }
}

