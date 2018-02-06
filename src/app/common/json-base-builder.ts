import {EntitaOrganizzativa} from '../anagrafica/entitaorganizzativa/entitaorganizzativa.model';
import {TipoEntitaOrganizzativa} from '../configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {Gerarchia} from '../anagrafica/gerarchia/gerarchia.model';
import {TipoGerarchia} from '../configurazione/tipogerarchia/tipogerarchia.model';
import {Ruolo} from '../configurazione/ruolo/ruolo.model';
import {Persona} from '../anagrafica/persona/persona.model';
import {AssegnazioneRuoloPersona} from '../anagrafica/assegnazioneruolopersona/assegnazioneruolopersona.model';

export class JsonBaseBuilder {

  private static jsonRequirements(json) {
    if (json === null || json === undefined) {
      throw new TypeError('Json non presente');
    }
  }

  public static jsonToEntitaOrganizzativa(json): EntitaOrganizzativa {
    JsonBaseBuilder.jsonRequirements(json);
      return new EntitaOrganizzativa(json.id,
        json.denominazione,
        json.denominazionebreve,
        json.sigla,
        json.idnsip,
        json.cdsuo,
        json.iniziovalidita,
        json.finevalidita,
        json.carattere,
        JsonBaseBuilder.jsonToTipoEntitaOrganizzativa(json.tipo));
    }

  public static jsonToTipoEntitaOrganizzativa(json): TipoEntitaOrganizzativa {
    JsonBaseBuilder.jsonRequirements(json);
    return new TipoEntitaOrganizzativa(json.id,
      json.descr,
      json.iniziovalidita,
      json.finevalidita);
  }

  public static jsonToTipoGerarchia(json): TipoGerarchia {
    JsonBaseBuilder.jsonRequirements(json);
    return new TipoGerarchia(json.id, json.descr);
  }

  public static jsonToGerarchia(json): Gerarchia {
    JsonBaseBuilder.jsonRequirements(json);
    return new Gerarchia(json.id,
      json.figlioguida,
      JsonBaseBuilder.jsonToEntitaOrganizzativa(json.padre),
      JsonBaseBuilder.jsonToEntitaOrganizzativa(json.figlio),
      JsonBaseBuilder.jsonToTipoGerarchia(json.tipo),
      json.iniziovalidita,
      json.finevalidita);
  }

  public static jsonToRuolo(json: any): Ruolo {
    JsonBaseBuilder.jsonRequirements(json);
    return new Ruolo(json.id, json.descr);
  }

  public static jsonToPersona(json: any): Persona {
    JsonBaseBuilder.jsonRequirements(json);
    return new Persona(json.id,
      json.nome,
      json.cognome,
      json.matricola,
      json.sesso,
      json.dataNascita,
      json.codiceFiscale,
      json.username);
  }

  public static jsonToAssegnazioneRuoloPersona(json: any): AssegnazioneRuoloPersona {
    JsonBaseBuilder.jsonRequirements(json);
    return new AssegnazioneRuoloPersona(json.id,
      JsonBaseBuilder.jsonToPersona(json.persona),
      JsonBaseBuilder.jsonToRuolo(json.ruolo),
      JsonBaseBuilder.jsonToEntitaOrganizzativa(json.entitaOrganizzativa),
      json.note,
      json.provvedimento,
      json.admin,
      json.iniziovalidita,
      json.finevalidita);
  }

}
