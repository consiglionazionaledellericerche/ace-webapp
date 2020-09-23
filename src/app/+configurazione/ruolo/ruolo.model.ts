import {Base} from '../../common/model/base.model';
import {TableRow} from '../../common/model/table-row.model';
import {TableRowValue} from '../../common/model/table-row-value.model';
import {Contesto} from '../contesto/contesto.model';
import {TipoEntitaOrganizzativa} from '../tipoentitaorganizzativa/tipoentitaorganizzativa.model';

export class Ruolo extends Base {

  constructor(protected id: number,
              public descr: string,
              public sigla: string,
              public padre: number,
              public assegnabileGlobalmente: boolean,
              public monoContesto: boolean,
              public indennita: boolean,
              public contesti: Contesto[],
              public contestiGestore: Contesto[],
              public contestiManager: Contesto[],
              public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[]) {
    super(id);
  }

  public static getTableKeys() {
    return ['id', 'descr', 'sigla'];
  }

  public getLabel(detailed?: Boolean) {
    return this.descr;
  }

  public getContesti() {
    return this.contesti.map(c => c.descr).join(", ")
  }

  public toTableRow(): TableRow {
    const rowValues = new Map();
    rowValues.set('id', new TableRowValue(this.id, null));
    rowValues.set('descr', new TableRowValue(this.descr, null));
    rowValues.set('sigla', new TableRowValue(this.sigla, null));
    return new TableRow(this, rowValues);
  }

}
