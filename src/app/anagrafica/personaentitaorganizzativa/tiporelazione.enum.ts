
import {Enum} from '../../common/enum.model';

export class TipoRelazione extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): TipoRelazione[] {
    return [
      new TipoRelazione('SEDE'),
      new TipoRelazione('AFFERENZA_UO')
    ];
  }

}
