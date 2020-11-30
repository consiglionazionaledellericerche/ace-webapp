import { Base } from "../../common/model/base.model";

export class Category extends Base {
    constructor(
        public id: number,
        public idPadre?: number,
        public nome?: string,
        public descrizione?: string
    ) {
        super(id);
    }

    public getLabel() {
        return this.descrizione;
    }
    
}
