import {Base} from '../../common/base.model';
import {Helpers} from '../../common/helpers';
import {Genere} from './genere.enum';
import {TableRow} from '../../common/table-row.model';
import {TableRowValue} from '../../common/table-row-value.model';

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

  public static getTableKeys() {
    return ['matricola', 'nome', 'cognome', 'username'];
  }

  public toTableRow(): TableRow {
    const rowValues = new Map();
    rowValues.set('matricola', new TableRowValue(this.matricola, null));
    rowValues.set('nome', new TableRowValue(this.nome, null));
    rowValues.set('cognome', new TableRowValue(this.cognome, null));
    rowValues.set('username', new TableRowValue(this.username, null));
    return new TableRow(this, rowValues);
  }

  public getLabel() {
    return Helpers.capitalizeName(this.cognome) + ' '  + Helpers.capitalizeName(this.nome);
  }
}
