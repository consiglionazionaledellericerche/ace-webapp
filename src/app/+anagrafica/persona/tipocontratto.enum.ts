
import {Enum} from '../../common/model/enum.model';
import {Helpers} from '../../common/helpers/helpers';

export class TipoContratto extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): TipoContratto[] {
    return [
      new TipoContratto('TEMPO_INDETERMINATO'),
      new TipoContratto('TEMPO_DETERMINATO')
    ];
  }

  public getEnumValue() {
    /**
     * FIXME: finchè non c'è una entity la label è derivata dal value.
     */
    return Helpers.capitalizeName(this.value.replace('_', ' '));
  }

}
