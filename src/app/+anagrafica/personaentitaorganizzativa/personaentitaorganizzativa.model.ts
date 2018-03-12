import {Period} from '../../common/period.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {Persona} from '../persona/persona.model';
import {TipoRelazione} from './tiporelazione.enum';

export class PersonaEntitaOrganizzativa extends Period {

  constructor(protected id: number,
                public persona: Persona,
                public entitaOrganizzativa: EntitaOrganizzativa,
                public note: string,
                public provvedimento: string,
                public tipoRelazione: TipoRelazione,
                public inizioValidita: string,
                public fineValidita: string
  ) {
    super(id, inizioValidita, fineValidita);
  }

  public getLabel() {
    return 'Assegnazione ' + this.persona.getLabel()
      + ' - ' + this.entitaOrganizzativa.getLabel();
  }

}

