import {Base} from './base.model';

export abstract class Period extends Base {

  constructor(protected id: number, public iniziovalidita, public finevalidita) {
    super(id);
    this.iniziovalidita = iniziovalidita ? new Date(iniziovalidita) : null;
    this.finevalidita = finevalidita ? new Date(finevalidita) : null;
  }

  /**
   * FIXME: l'assegnamento nel costruttore non ha esito. Usare il getter.
   * @returns {Date}
   */
  getInizio() {
    return this.iniziovalidita ? new Date(this.iniziovalidita) : null;
  }

  getFine() {
    return this.finevalidita ? new Date(this.finevalidita) : null;
  }

}
