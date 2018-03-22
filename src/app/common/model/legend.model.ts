import {TipoEntitaOrganizzativa} from '../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Gerarchia} from '../../+anagrafica/gerarchia/gerarchia.model';
import {EntitaOrganizzativa} from '../../+anagrafica/entitaorganizzativa/entitaorganizzativa.model';
import {TreeViewNodeAce} from '../../+anagrafica/gerarchia-tree/tree-view-node-ace.model';
import {TreeViewNodeModel} from '../../+anagrafica/gerarchia-tree/tree-view/model/tree-view-node.model';
import {TreeView} from '../../+anagrafica/gerarchia-tree/tree-view/model/tree-view-default.model';


export class Legend {

  constructor(public icon: string,  public color: string,  public text: string, public other: boolean) {}

  private static TIPO_EO_COLORS: Map<number, string> = new Map()
    .set(1,  'primary') // istituto
    .set(6,  'info') // direzione amministrativa
    .set(21, 'danger')  // dipartimento
    .set(23, 'success') // sede principale
    .set(24, 'secondary');   // sede secondaria

  private static OTHER = 'dark'

  public static tipoEoColor(tipoId: number) {
    return Legend.TIPO_EO_COLORS.get(tipoId) ?
      Legend.TIPO_EO_COLORS.get(tipoId) : this.OTHER;
  }

  /**
   * Costruttore legend per tipo entità organizzativa.
   * @param {TipoEntitaOrganizzativa} tipo
   * @returns {Legend}
   */
  public static tipoEoLegend(tipoId: number, tipoLabel: string): Legend {
    const color = this.tipoEoColor(tipoId);
    return new Legend('cube', this.tipoEoColor(tipoId), tipoLabel, color === this.OTHER);
  }

  /**
   * Legenda tipi entità organizzative date le gerarchia.
   * @param {Gerarchia[]} list
   * @returns {Legend[]}
   */
  public static tipoEoForGerarchia(list: Gerarchia[]): Legend[] {
    const map: Map<number, Legend> = new Map();

    list.forEach( (item) => {

      if (item.padre && !map.get(item.padre.tipo.getId())) {
        map.set(item.padre.tipo.getId(), this.tipoEoLegend(item.padre.tipo.getId(), item.padre.tipo.getLabel()));
      }

      if (item.figlio && !map.get(item.figlio.tipo.getId())) {
        map.set(item.figlio.tipo.getId(), this.tipoEoLegend(item.figlio.tipo.getId(), item.figlio.tipo.getLabel()));
      }

    });

    return Array.from(map.values());
  }

  /**
   * Legenda tipi entità organizzative dato un tree.
   * @param {Gerarchia[]} list
   * @returns {Legend[]}
   */
  public static tipoEoForTree(tree: TreeView): Legend[] {

    const list: EntitaOrganizzativa[] = [];
    // costruire la lista
    tree.getNodes().forEach( (node) => {
      this.handleNode(node, list);
    });

    const map: Map<number, Legend> = new Map();
    list.forEach( (item) => {
      if (!map.get(item.tipo.getId())) {
        map.set(item.tipo.getId(), this.tipoEoLegend(item.tipo.getId(), item.tipo.getLabel()));
      }
    })

    return Array.from(map.values());
  }

  private static handleNode(node: TreeViewNodeModel, list: EntitaOrganizzativa[]) {
    if ((<TreeViewNodeAce>node).entity) {
      list.push((<TreeViewNodeAce>node).entity);
    }
    node.getChildren().forEach( (child) => this.handleNode(child, list));
  }


}
