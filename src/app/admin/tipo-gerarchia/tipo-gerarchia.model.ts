import {Base} from '../ruolo/base.model';

export class TipoGerarchia extends Base {

    constructor(public id: number,
                public descr: string
    ) {
      super(id);
    }
}
