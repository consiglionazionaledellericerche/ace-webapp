import {Period} from '../../common/period.model';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';
import {Ruolo} from '../../+configurazione/ruolo/ruolo.model';
import {Persona} from '../persona/persona.model';

export class AssegnazioneRuoloPersona extends Period {

  constructor(protected id: number,
                public persona: Persona,
                public ruolo: Ruolo,
                public entitaOrganizzativa: EntitaOrganizzativa,
                public note: string,
                public provvedimento: string,
                public admin: boolean,
                public inizioValidita: string,
                public fineValidita: string
  ) {
    super(id, inizioValidita, fineValidita);
  }

  public getLabel() {
    return 'Assegnazione ' + this.ruolo.getLabel() + ' - ' + this.persona.getLabel()
      + ' - ' + this.entitaOrganizzativa.getLabel();
  }

}

