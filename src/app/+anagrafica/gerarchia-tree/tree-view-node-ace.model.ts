import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {TreeViewNode} from './tree-view/model/tree-view-node-default.model';
import {Helpers} from '../../common/helpers/helpers';

export class TreeViewNodeAce extends TreeViewNode {

    // custom fields
    public entity: EntitaOrganizzativa;
    public description: string;
    public code1: string;
    public code2: string;
    public date1: string;
    public date2: string;

    public tipoGerarchiaId: number;
    public dataRif: Date;

    public gerarchiaId: number;
    public from: Date;
    public to: Date;

    /**
     * Filter condition override.
     * @param term
     * @returns {boolean}
     */
    protected filterCondition(term): boolean {
        if (this.title && this.title.toLowerCase().indexOf(term) !== -1) {
            return true;
        }
        if (this.code1 && (this.code1.toLowerCase().indexOf(term) !== -1)) {
            return true;
        }
        if (this.code2 && (this.code2.toLowerCase().indexOf(term) !== -1)) {
            return true;
        }
        if (this.description && (this.description.toLowerCase().indexOf(term) !== -1)) {
            return true;
        }
        return false;
    }
    public getDataRif() {
      return Helpers.formatDate(this.dataRif);
    }

}
