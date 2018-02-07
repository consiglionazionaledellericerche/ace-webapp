import {Base} from './base.model';

export abstract class Period extends Base {

  constructor(protected id: number, public inizioValidita, public fineValidita) {
    super(id);
    this.inizioValidita = inizioValidita ? new Date(inizioValidita) : null;
    this.fineValidita = fineValidita ? new Date(fineValidita) : null;
  }

  /**
   * FIXME: l'assegnamento nel costruttore non ha esito. Usare il getter.
   * @returns {Date}
   */
  getInizio() {
    return this.inizioValidita ? new Date(this.inizioValidita) : null;
  }

  getFine() {
    return this.fineValidita ? new Date(this.fineValidita) : null;
  }

}
