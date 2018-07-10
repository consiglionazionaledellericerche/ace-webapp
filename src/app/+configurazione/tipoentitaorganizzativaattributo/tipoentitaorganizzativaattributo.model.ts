import {TableRow} from '../../common/model/table-row.model';
import {TableRowValue} from '../../common/model/table-row-value.model';
import {Base} from '../../common/model/base.model';
import {TipoAttributo} from './tipoattributo.enum';

export class TipoEntitaOrganizzativaAttributo extends Base {

  constructor(protected id: number,
              public nome: string,
              public tipo: TipoAttributo) {
    super(id);
  }

  public static getTableKeys() {
    return ['id', 'nome', 'tipo'];
  }

  public getLabel() {
    return this.nome;
  }

  public toTableRow(): TableRow {
    const rowValues = new Map();
    rowValues.set('id', new TableRowValue(this.id, null));
    rowValues.set('nome', new TableRowValue(this.nome, null));
    rowValues.set('tipo', new TableRowValue(this.tipo ? this.tipo.getEnumValue() : null, null, true));
    return new TableRow(this, rowValues);
  }
}
