export class EntitaOrganizzativa {

    constructor(public id: number,

                public denominazione: string,
                public denominazionebreve: string,
                public sigla: string,
                public idnsip: string,
                public cdsuo: string,
                public iniziovalidita: string,
                public finevalidita: string,
                public carattere: string,

                public tipo: TipoEntitaOrganizzativa,

                public utenteuva: string,
                public versione: number,
    ) {}
}

export class TipoEntitaOrganizzativa {

    constructor(public id: number,
                public desc: string,
                public iniziovalidita: string,
                public finevalidita: string
    ) {}
}
