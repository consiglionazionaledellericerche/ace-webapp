
import {Enum} from '../../common/model/enum.model';

export class TipoRuolo extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): TipoRuolo[] {
    return [
      new TipoRuolo('GENERICO'),
      new TipoRuolo('GESTORE_CONTESTO'),
      new TipoRuolo('MANAGER_CONTESTO'),
      new TipoRuolo('TIPO_GRUPPO')
    ];
  }

}
