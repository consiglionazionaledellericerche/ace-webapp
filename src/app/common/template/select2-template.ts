import {Legend} from '../model/legend.model';
import {Indirizzo} from '../../+anagrafica/entitalocale/indirizzo.model';
import {GeoIndirizzo} from '../../+geo/geoindirizzo/geo-indirizzo.model';
import {Stradario} from '../../+geo/stradario/stradario.model';
import {Helpers} from '../helpers/helpers';

export class Select2Template {

  private static entitaOrganizzativaIcon(entity): string {
    const color = entity.tipo ? entity.tipo.colore : null;
    const html =  Select2Template.icon('cube', color);
    return html;
  }

  /**
   * Piccolo badge discreto con la tipologia dell'entità organizzativa:
   * pallino del colore della tipologia + descrizione in grigio.
   */
  private static entitaOrganizzativaTipoBadge(entity): string {
    if (!entity || !entity.tipo || !entity.tipo.descr) {
      return '';
    }
    const descr = Select2Template.escapeHtml(entity.tipo.descr);
    const colore = /^#?[0-9A-Za-z]{3,20}$/.test(entity.tipo.colore || '') ? entity.tipo.colore : '#6c757d';
    return '<span class="ace-eo-tipo"><span class="ace-eo-tipo-dot" style="background-color:' + colore + '"></span>'
      + descr + '</span>';
  }

  /**
   * Codifica i caratteri speciali HTML. Tutti i valori che arrivano dal backend e finiscono nei template
   * devono passare da qui: l'HTML generato viene inserito nel DOM senza sanificazione (select2, tabelle).
   */
  public static escapeHtml(value: any): string {
    if (value === null || value === undefined) {
      return '';
    }
    return String(value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** Colore ammesso in un attributo style: esadecimale o nome semplice, altrimenti il colore di default. */
  private static safeColor(color: any, fallback = 'inherit'): string {
    return /^#?[0-9A-Za-z]{1,20}$/.test(color || '') ? color : fallback;
  }

  private static bootstrapTooltip(label: string) {
    return ' data-bs-toggle="tooltip" data-placement="right" data-trigger="hover" title="' + Select2Template.escapeHtml(label) + '"';
  }

  public static entitaOrganizzativa(entity, selection: boolean, placeholder: string, showAsList: boolean): string {

    if (entity instanceof Array) {
      return placeholder;
    }

    if (showAsList) {
      return null;
    } else if (selection) {
      let html = Select2Template.entitaOrganizzativaIcon(entity);
      if (entity.idnsip) {
        html = html + ' ' + Select2Template.escapeHtml(entity.idnsip);
      }
      html = html + ' - ' + Select2Template.escapeHtml(entity.denominazione);
      return  html;
    } else {

      let html =
        '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.tipo ? entity.tipo.descr : '') + '>'
        +   '<div class=\"me-1\">'
        +    Select2Template.entitaOrganizzativaIcon(entity) + '</div><div>';
      html = html + '<span><small> ' + Select2Template.escapeHtml(entity.denominazione) + '</small></span>';
      if (entity.sigla || entity.idnsip || entity.cdsuo) {
        html = html + '<br>';
      }
      if (entity.sigla) {
        html = html + '<span><small>  ' + Select2Template.escapeHtml(entity.sigla) + '</small> </span>';
      }
      if (entity.idnsip) {
        html = html + '<span><small>  <b>IdNsip:</b>' + Select2Template.escapeHtml(entity.idnsip) + '</small> </span>';
      }
      if (entity.cdsuo) {
        html = html + '<span><small>  <b>CDSUO:</b>' + Select2Template.escapeHtml(entity.cdsuo) + '</small> </span>';
      }
      if (entity.getLabelCurrentFascia()) {
        html = html + '<span><small>  ' + Select2Template.escapeHtml(entity.getLabelCurrentFascia()) + '</small> </span>';
      }
      html = html + '<div class="ace-eo-luogo-tipo">';
      if (entity.indirizzoPrincipale) {
        html = html + '<span><small>' + Select2Template.escapeHtml(Indirizzo.getLabelComune(entity.indirizzoPrincipale.comune,
          entity.indirizzoPrincipale.siglaProvincia)) + '</small></span>';
      }
      html = html + Select2Template.entitaOrganizzativaTipoBadge(entity) + '</div>';
      html = html + '</div></div>';

      return html;
    }
  }

  public static entitaOrganizzativaRow(entity) {
    let html = '<div' + Select2Template.bootstrapTooltip(entity.tipo ? entity.tipo.descr : '') + '> ';
    html = html + Select2Template.entitaOrganizzativaIcon(entity) + ' ' + Select2Template.escapeHtml(entity.denominazione) + '</div>';
    return html;
  }

  /**
   * Cella di tabella: icona (cubo) del colore della tipologia, con la tipologia come tooltip
   * e come testo per lettori di schermo, seguita dall'etichetta dell'entità.
   */
  public static entitaOrganizzativaLabelRow(entity) {
    if (!entity) {
      return '';
    }
    const label = Select2Template.escapeHtml(entity.getLabel ? entity.getLabel() : (entity.denominazione || ''));
    if (!entity.tipo) {
      return label;
    }
    const tipo = Select2Template.escapeHtml(entity.tipo.descr || '');
    const colore = /^#?[0-9A-Za-z]{3,20}$/.test(entity.tipo.colore || '') ? entity.tipo.colore : '#6c757d';
    return '<span class="ace-eo-cell">'
      + '<i class="fa fa-cube ace-eo-cell-icon" style="color:' + colore + '" title="' + tipo + '" aria-hidden="true"></i>'
      + '<span class="visually-hidden">' + tipo + ': </span>'
      + '<span>' + label + '</span></span>';
  }

  public static entitaOrganizzativaSiglaCityRow(entity) {
    let html = '<div' + Select2Template.bootstrapTooltip(entity.tipo ? entity.tipo.descr : '') + '> ';
    html = html + Select2Template.entitaOrganizzativaIcon(entity) + ' ' + Select2Template.escapeHtml(entity.sigla);
    if (entity.indirizzoPrincipale) {
      html = html + ' - ' + Select2Template.escapeHtml(entity.indirizzoPrincipale.getLabelComune());
    }
    html = html + '</div>';
    return html;
  }


  public static icon(faicon, color) {
    const fa = /^[a-z0-9-]+$/.test(faicon || '') ? faicon : 'circle';
    return '<i class=\"fa fa-' + fa + '\" aria-hidden=\"true\" style=\"color:' + Select2Template.safeColor(color) + ';\"></i>';
  }


  public static stradario(entity, selection: boolean, placeholder: string) {

    if (!entity || selection) {
      return null;
    }

    let icon = 'map-marker';
    if (entity instanceof Stradario || entity.dug) {
      icon = 'map';
    }

    // start d-flex
    let html = '<div class=\"d-sm-flex align-items-start';
    if (entity.dug) {
      html = html + ' text-darkgreen ';
    }
    html = html + '\">'

    // div icon
    html = html +   '<div class=\"me-1\">' + Select2Template.icon(icon, false) + '</div>';

    // div indirizzo
    html = html + '<div>';
    html = html + Select2Template.indirizzo(entity);
    html = html + '</div>';

    // close d-flex
    html = html + '</div>';
    return html;
  }

  private static indirizzo(entity) {

    if (!entity) {
      return '';
    }
    // indirizzo

    let provincia;
    let comune;
    let via;
    let civico;
    let cap;

    if (entity instanceof Indirizzo) {
      provincia = entity.provincia;
      comune = entity.comune;
      via = entity.via;
      civico = entity.civico;
      cap = entity.cap;

    } else if (entity instanceof GeoIndirizzo || entity.via) {
      provincia = entity.comune.provincia ? entity.comune.provincia.sigla : null;
      comune = entity.comune.denominazione;
      via = entity.via;
      civico = entity.civico;
      cap = entity.cap ? entity.cap.cap : null;

    } else if (entity instanceof Stradario || entity.dug) {
      provincia = entity.provincia;
      comune = entity.comune;
      via = entity.dug + ' ' + entity.denominazione;
    }

    // div indirizzo content

    const e = Select2Template.escapeHtml;
    let html = e(via);
    if (civico) {
      html = html + ' ' + e(civico) + ' ';
    }
    if (comune || provincia || cap) {
      html = html + ' - <span><small> ';
      if (comune) {
        html = html + e(comune);
      }
      if (provincia) {
        html = html + ' (' + e(provincia) + ') ';
      }
      if (cap) {
        html = html + e(cap);
      }
      html = html + '</small></span>';
    }


    return html;
  }

  public static entitaLocale(entity, selection: boolean, placeholder: string) {

    if (!entity || selection) {
      return null;
    }

    // start d-flex
    let html = '<div class=\"d-sm-flex align-items-start';
    if (entity.dug) {
      html = html + ' text-darkgreen ';
    }
    html = html + '\">'

    // div icon
    html = html + '<div class=\"me-3\">' + Select2Template.icon('map-marker', false) + '</div>';

    // div contenuto
    html = html + '<div>';

    html = html + '<em><small>' + Select2Template.escapeHtml(entity.tipo.getLabel()) + '</small></em><br>';

    if (entity.descr) {
      html = html + '<strong>' + Select2Template.escapeHtml(entity.descr) + '</strong><br>';
    }
    html = html + Select2Template.indirizzo(entity.getIndirizzoDisponibile()) + '<br>';

    const times = entity.entitaOrganizzative.length === 1 ? ' volta' : ' volte';
    html = html + '<small class="text-secondary">' + 'Utilizzata ' + entity.entitaOrganizzative.length + times + '</small>';

    html = html + '</div>';

    // close d-flex
    html = html + '</div>';

    return html;
  }

  private static personaIcon(entity, color): string {
    const html =  Select2Template.icon('user', color);
    return html;
  }

  public static persona(entity, selection: boolean, placeholder: string, showAsList: boolean): string {
    if (entity instanceof Array) {
      return placeholder;
    }

    if (showAsList) {
      return null;
    } else if (selection) {
      return Select2Template.personaIcon(entity, 'info') + ' ' + Select2Template.escapeHtml(entity.getLabel());
    } else {

      let html =
        '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.getLabel()) + '>'
        +   '<div class=\"me-1\">'
        +    Select2Template.personaIcon(entity, 'info') + '</div><div class="w-100">';
      html = html + '<span><small> ' + Select2Template.escapeHtml(entity.getLabel()) + '</small>';
      if (entity.dataNascita)
        html = html + '<i><small> (' + Select2Template.escapeHtml(Helpers.showDate(entity.dataNascita)) + ')</small></i></span>';
      if (entity.dipendente) {
        html = html + '<span class="float-end"><span class="badge bg-info"><small>dipendente</small></span></span>';
      }
      if (entity.sede)
        html = html + '<br><span><small>' + Select2Template.escapeHtml(entity.sede.getSigla()) + '</small> </span>';
      if (entity.matricola)
        html = html + '<br><span><small><b>Matr:</b> ' + Select2Template.escapeHtml(entity.matricola) + '</small> </span>';
      if (entity.livelloProfilo) {
        if (entity.matricola)
          html = html + ' - ';
        html = html + '<span><small>[' + Select2Template.escapeHtml(entity.livelloProfilo) + ']</small> </span>';
      }
      if (entity.siperRecapito) {
        if (entity.siperRecapito.getLabel())
          html = html + '<br><span class="align-items-center">' + Select2Template.icon('home', 'info') + '<small class="ms-2">' + Select2Template.escapeHtml(entity.siperRecapito.getLabel()) + '</small> </span>';
        if (entity.siperRecapito.telefono)
          html = html + '<br><span class="align-items-center">' + Select2Template.icon('phone', 'info') + '<small class="ms-2 me-2">' + Select2Template.escapeHtml(entity.siperRecapito.telefono) + '</small> </span>';
        if (entity.siperRecapito.cellulare)
          html = html + '<span class="align-items-center">' + Select2Template.icon('mobile', 'info') + '<small class="ms-2">' + Select2Template.escapeHtml(entity.siperRecapito.cellulare) + '</small> </span>';
      }

      html = html + '</div></div>';

      return html;
    }
  }

  public static utente(entity, selection: boolean, placeholder: string): string {

    if (entity instanceof Array) {
      return placeholder;
    }

    if (selection) {
      return Select2Template.personaIcon(entity, 'primary') + ' ' + Select2Template.escapeHtml(entity.getLabel());
    } else {

      let html =
        '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.getLabel()) + '>'
        +   '<div class=\"me-1\">'
        +    Select2Template.personaIcon(entity, 'primary') + '</div><div>';
      html = html + '<span><small> ' + Select2Template.escapeHtml(entity.getLabel()) + '</small></span>';
      if (entity.persona) {
        html = html + '<br>';
        html = html + '<span><small>  ' + Select2Template.escapeHtml(entity.persona.getLabel()) + '</small> </span>';
      }
      if (entity.persona && entity.persona.sede) {
        html = html + '<br>';
        html = html + '<span><small>  ' + Select2Template.escapeHtml(entity.persona.sede.getSigla()) + '</small> </span>';
      }
      if (entity.persona && entity.persona.matricola) {
        html = html + '<br><span><small>  ' + Select2Template.escapeHtml(entity.persona.matricola) + '</small> </span>';
      }
      html = html + '</div></div>';

      return html;
    }
  }

  private static ruoloIcon(color): string {
    const html =  Select2Template.icon('graduation-cap', color);
    return html;
  }

  public static ruolo(entity, selection: boolean, placeholder: string, detail: boolean, showAsList: boolean): string {

    if (entity instanceof Array) {
      return placeholder;
    }

    if (showAsList) {
      return null;
    } else if (selection) {
      return Select2Template.ruoloIcon('primary') + ' ' + Select2Template.escapeHtml(entity.descr);
    } else {

      let html =
        '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.descr) + '>'
        +   '<div class=\"me-1\">'
        +    Select2Template.ruoloIcon('primary') + '</div><div>';
      html = html + '<span><small> ' + Select2Template.escapeHtml(entity.descr) + '</small></span>';
      if (entity.sigla) {
        html = html + '<br>';
        html = html + '<span><small>Sigla: ' + Select2Template.escapeHtml(entity.sigla) + '</small> </span>';
      }
      if (detail && entity.contesto) {
        html = html + '<br>';
        html = html + '<span><small>Contesto: ' + Select2Template.escapeHtml(entity.contesto.sigla) + '</small> </span>';
      }
      html = html + '</div></div>';

      return html;
    }
  }

  public static ruoloWithDetail(entity, selection: boolean, placeholder: string, showAsList: boolean): string {
    return Select2Template.ruolo(entity, selection, placeholder, true, showAsList);
  }

  private static contestoIcon(color): string {
    const html =  Select2Template.icon('object-group', color);
    return html;
  }

  public static contesto(entity, selection: boolean, placeholder: string): string {

    if (entity instanceof Array) {
      return placeholder;
    }

    if (selection) {
      return Select2Template.contestoIcon('primary') + ' ' + Select2Template.escapeHtml(entity.descr);
    } else {

      let html =
        '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.descr) + '>'
        +   '<div class=\"me-1\">'
        +    Select2Template.contestoIcon('primary') + '</div><div>';
      html = html + '<span><small> ' + Select2Template.escapeHtml(entity.descr) + '</small></span>';
      if (entity.sigla) {
        html = html + '<br>';
        html = html + '<span><small>  ' + Select2Template.escapeHtml(entity.sigla) + '</small> </span>';
      }
      html = html + '</div></div>';

      return html;
    }
  }
}
