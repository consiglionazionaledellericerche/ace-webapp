import {TipoEntitaOrganizzativa} from '../configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Gerarchia} from '../anagrafica/gerarchia/gerarchia.model';


export class Legend {

  constructor(public icon: string,  public color: string,  public text: string) {}

  private static TIPO_EO_COLORS: Map<number, string> = new Map()
    .set(21, 'danger')
    .set(23, 'success')
    .set(24, 'info');

  public static tipoEoColor(tipo: TipoEntitaOrganizzativa) {
    return Legend.TIPO_EO_COLORS.get(tipo.getId()) ?
      Legend.TIPO_EO_COLORS.get(tipo.getId()) : 'dark';
  }

  /**
   * Costruttore legend per tipo entità organizzativa.
   * @param {TipoEntitaOrganizzativa} tipo
   * @returns {Legend}
   */
  public static tipoEoLegend(tipo: TipoEntitaOrganizzativa): Legend {
    return new Legend('cube', this.tipoEoColor(tipo), tipo.getLabel());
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
        map.set(item.padre.tipo.getId(), this.tipoEoLegend(item.padre.tipo));
      }

      if (item.figlio && !map.get(item.figlio.tipo.getId())) {
        map.set(item.figlio.tipo.getId(), this.tipoEoLegend(item.figlio.tipo));
      }

    });

    return Array.from(map.values());
  }

}
