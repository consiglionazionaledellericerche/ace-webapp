
import {Enum} from '../../common/model/enum.model';

export class TipoContrattoId extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): TipoContrattoId[] {
    return [
      new TipoContrattoId('TEMPO_INDETERMINATO'),
      new TipoContrattoId('TEMPO_DETERMINATO')
    ];
  }

}
