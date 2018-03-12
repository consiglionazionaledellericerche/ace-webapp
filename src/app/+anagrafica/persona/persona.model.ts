import {Base} from '../../common/base.model';
import {Helpers} from '../../common/helpers';
import {Genere} from './genere.enum';

export class Persona extends Base {

  constructor(protected id: number,
              public nome: string,
              public cognome: string,
              public matricola: number,
              public sesso: Genere,
              public dataNascita: string,
              public codiceFiscale: string,
              public username: string) {
    super(id);
  }

  public getLabel() {
    return Helpers.capitalizeName(this.cognome) + ' '  + Helpers.capitalizeName(this.nome);
  }
}
