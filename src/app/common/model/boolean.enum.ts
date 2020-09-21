
import {Enum} from './enum.model';

export class BooleanEnum extends Enum {

  constructor(protected value: string) {
    super(value);
  }

  public static values(): BooleanEnum[] {
    return [
      new BooleanEnum('True'),
      new BooleanEnum('False')
    ];
  }

}
