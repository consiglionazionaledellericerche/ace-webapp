import {Base} from '../../common/model/base.model';
import {TableRow} from '../../common/model/table-row.model';
import {TableRowValue} from '../../common/model/table-row-value.model';
import {Persona} from '../../+anagrafica/persona/persona.model';

export class Utente extends Base {

  constructor(protected id: number,
              public username: string,
              public email: string,
              public inattivo: boolean,
              public persona: Persona
              ) {
    super(id);
  }

  public static getTableKeys() {
    return ['id', 'username', 'email', 'nome'];
  }

  public getLabel() {
    return this.username;
  }

  public toTableRow(): TableRow {
    const rowValues = new Map();
    rowValues.set('id', new TableRowValue(this.id, null));
    rowValues.set('username', new TableRowValue(this.username, null));
    rowValues.set('email', new TableRowValue(this.email, null));
    rowValues.set('nome', new TableRowValue(this.persona ? this.persona.getLabel() : null, null));
    return new TableRow(this, rowValues);
  }

}
