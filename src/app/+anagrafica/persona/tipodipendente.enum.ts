import {Enum} from '../../common/model/enum.model';

export class TipoDipendente extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): TipoDipendente[] {
    return [
        new TipoDipendente('TRUE'),
        new TipoDipendente('FALSE')
    ];
  }

}
