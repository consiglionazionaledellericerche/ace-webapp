import {EntitaLocale} from '../../entitalocale/entitalocale.model';
import {Base} from '../../../common/model/base.model';
import {TipoEntitaOrganizzativa} from '../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {EntitaOrganizzativa} from '../../entitaorganizzativa/entitaorganizzativa.model';
import {TipoGerarchia} from '../../../+configurazione/tipogerarchia/tipogerarchia.model';
import {WizardMode} from './wizard-mode.enum';

export class GerarchiaTreeWizard extends Base {

  public mode: WizardMode;

  public padre: EntitaOrganizzativa;
  public tipoGerarchia: TipoGerarchia;
  public figlioGuida: boolean;

  public inizioValidita: string;
  public fineValidita: string;

  public tipo: TipoEntitaOrganizzativa;
  public entitaOrganizzativa: EntitaOrganizzativa;
  public denominazione: string;
  public denominazioneBreve: string;
  public sigla: string;
  public idnsip: string;
  public cdsuo: string;
  public carattere: string;
  public email: string;
  public fax: string;
  public pec: string;
  public sitoweb: string;
  public telefono: string;
  public telefono2: string;
  public telefono3: string;

  public subIdnsip: string;
  public subCdsuo: string;

  public entitaLocale: EntitaLocale;

  // campo per il ritorno alla gerarchia dopo il salvataggio
  public figlioId;

  constructor(protected id: number) {
    super(id);
  }

  public getLabel() {
    return 'a gerarchia tree wizard';
  }

  /**
   * FIXME trovare un modo più pulito di specificare che questa istanza non deve avere un id.
   * Codice errore 1.
   * @returns {boolean}
   */
  public hasId() {
    return true;
  }

}

