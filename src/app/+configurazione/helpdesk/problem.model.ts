import { Base } from "../../common/model/base.model";

export interface IProblem {
    idSegnalazione?: number;
    firstName?: string;
    familyName?: string;
    email?: string;
    login?: string;
    titolo?: string;
    descrizione?: string;
    categoria?: number;
    categoriaDescrizione?: string;
    confirmRequested?: string;
    nota?: string;
    stato?: string;
    allegato?: any;
}

export class Problem extends Base implements IProblem {
    public getLabel() {
        throw new Error("Method not implemented.");
    }
    constructor(
        public idSegnalazione?: number,
        public firstName?: string,
        public familyName?: string,
        public email?: string,
        public login?: string,
        public titolo?: string,
        public descrizione?: string,
        public categoria?: number,
        public categoriaDescrizione?: string,
        public confirmRequested?: string,
        public nota?: string,
        public stato?: string,
        public allegato?: any
    ) {
        super(idSegnalazione);
    }
}
