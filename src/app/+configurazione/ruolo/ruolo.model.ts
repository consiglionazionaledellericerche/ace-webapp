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
              public contesti: Contesto[],
              public contestiGestore: Contesto[],
              public contestiManager: Contesto[],
              public tipiEntitaOrganizzativa: TipoEntitaOrganizzativa[]) {
    super(id);
  }

  public static getTableKeys() {
    return ['id', 'descr', 'sigla', 'contesti', 'contestiGestore', 'contestiManager', 'tipiEntitaOrganizzativa'];
  }

  public getLabel(detailed?: Boolean) {
    let result = this.descr +" - "+ this.sigla ;
    if (detailed)
      result += " ["+ this.getContesti() +"]";
    return result;
  }

  public getContesti() {
    return this.contesti.map(c => c.sigla).join(", ")
  }

  public toTableRow(): TableRow {
    const rowValues = new Map();
    rowValues.set('id', new TableRowValue(this.id, null));
    rowValues.set('descr', new TableRowValue(this.descr, null));
    rowValues.set('sigla', new TableRowValue(this.sigla, null));
    rowValues.set('contesti', new TableRowValue(this.contesti.length, null));
    rowValues.set('contestiGestore', new TableRowValue(this.contestiGestore?this.contestiGestore.length:0, null));
    rowValues.set('contestiManager', new TableRowValue(this.contestiManager?this.contestiManager.length:0, null));
    rowValues.set('tipiEntitaOrganizzativa', new TableRowValue(this.tipiEntitaOrganizzativa.length, null));
    return new TableRow(this, rowValues);
  }

}
