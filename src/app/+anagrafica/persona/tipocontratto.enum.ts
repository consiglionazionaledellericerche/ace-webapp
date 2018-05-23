
import {Enum} from '../../common/model/enum.model';
import {Helpers} from '../../common/helpers/helpers';

export class TipoContratto extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): TipoContratto[] {
    return [
      new TipoContratto('TRIMESTRALE'),
      new TipoContratto('CONTRATTO_LAVORO_DIR_PRIVATO'),
      new TipoContratto('PERSONALE_COMANDATO_ESTERNO'),
      new TipoContratto('TEMPO_INDETERMINATO'),
      new TipoContratto('TEMPO_DETERMINATO')
    ];
  }

}
