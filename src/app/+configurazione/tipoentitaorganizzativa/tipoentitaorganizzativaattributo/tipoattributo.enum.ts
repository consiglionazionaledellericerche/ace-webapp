import {Enum} from '../../../common/model/enum.model';

export class TipoAttributo extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): TipoAttributo[] {
    return [
      new TipoAttributo('COLOR')
    ];
  }

}
