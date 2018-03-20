import {Legend} from './legend.model';
import {Indirizzo} from '../+anagrafica/entitalocale/indirizzo.model';
import {GeoIndirizzo} from '../+geo/geoindirizzo/geo-indirizzo.model';
import {Stradario} from '../+geo/stradario/stradario.model';
import {Persona} from '../+anagrafica/persona/persona.model';
import {JsonBaseBuilder} from './json-base-builder';

export class Select2Template {

  private static entitaOrganizzativaIcon(entity): string {
    const color = Legend.tipoEoLegend(entity.tipo.id, entity.tipo.descr).color;
    const html =  Select2Template.icon('cube', color);
    return html;
  }

  private static bootstrapTooltip(label: string) {
    return 'data-toggle="\tooltip\" data-placement=\"right\" data-trigger="hover" title="' + label + '\"';
  }

  public static entitaOrganizzativa(entity, selection: boolean, placeholder: string): string {

    if (entity instanceof Array) {
      return placeholder;
    }

    const color = Legend.tipoEoLegend(entity.tipo.id, entity.tipo.descr).color;

    if (selection) {
      return Select2Template.entitaOrganizzativaIcon(entity) + ' ' + entity.idnsip + ' - ' + entity.denominazione;
    } else {

      let html =
        '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.tipo.descr) + '>'
        +   '<div class=\"mr-1\">'
        +    Select2Template.entitaOrganizzativaIcon(entity) + '</div><div>';
      html = html + '<span><small> ' + entity.denominazione + '</small></span>';
      if (entity.sigla || entity.idnsip) {
        html = html + '<br>';
      }
      if (entity.sigla) {
        html = html + '<span><small>  ' + entity.sigla + '</small> </span>';
      }
      if (entity.idnsip) {
        html = html + '<span><small>  ' + entity.idnsip + '</small> </span>';
      }
      if (entity.indirizzoPrincipale) {
        html = html + '<br><span><small>' + Indirizzo.getLabelComune(entity.indirizzoPrincipale.comune,
          entity.indirizzoPrincipale.siglaProvincia) + '</small></span>';
      }
      html = html + '</div></div>';

      return html;
    }
  }

  public static entitaOrganizzativaRow(entity) {
    let html = '<div ' + Select2Template.bootstrapTooltip(entity.tipo.descr) + '> ';
    html = html + Select2Template.entitaOrganizzativaIcon(entity) + ' ' + entity.denominazione + '</div>';
    return html;
  }


  public static icon(faicon, color) {
    return '<i class=\"fa fa-' + faicon + ' text-' + color + ' aria-hidden=\"true\"></i>';
  }


  public static stradario(entity, selection: boolean, placeholder: string) {

    if (!entity || selection) {
      return null;
    }

    // indirizzo
    let icon = 'map-marker';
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
      icon = 'map';
      provincia = entity.provincia;
      comune = entity.comune;
      via = entity.dug + ' ' + entity.denominazione;
    }

    let html = '<div class=\"d-sm-flex align-items-start';
    if (entity.dug) {
      html = html + ' text-darkgreen ';
    }
    html = html + '\">'
      +   '<div class=\"mr-1\">'
      +    Select2Template.icon(icon, false) + '</div><div>';
    html = html + via;
    if (civico) {
      html = html + ' ' + civico + ' ';
    }
    if (comune || provincia || cap) {
      html = html + ' - <span><small> ';
      if (comune) {
        html = html + comune;
      }
      if (provincia) {
        html = html + ' (' + provincia + ') ';
      }
      if (cap) {
        html = html + cap;
      }
      html = html + '</small></span></div></div>';
    }
    return html;
  }

  private static personaIcon(entity, color): string {
    const html =  Select2Template.icon('user', color);
    return html;
  }

  public static persona(entity, selection: boolean, placeholder: string): string {

    if (entity instanceof Array) {
      return placeholder;
    }

    // if (persona instanceof Persona) {
    //
    // } else {
    //   persona = JsonBaseBuilder.jsonToPersona(entity);
    // }

    if (selection) {
      return Select2Template.personaIcon(entity, 'info') + ' ' + entity.getLabel();
    } else {

      let html =
        '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.getLabel()) + '>'
        +   '<div class=\"mr-1\">'
        +    Select2Template.personaIcon(entity, 'info') + '</div><div>';
      html = html + '<span><small> ' + entity.getLabel() + '</small></span>';
      if (entity.sede) {
         html = html + '<br>';
        html = html + '<span><small>  ' + entity.sede.getSigla() + '</small> </span>';
      }
      if (entity.matricola) {
        html = html + '<br><span><small>  ' + entity.matricola + '</small> </span>';
      }
      // if (entity.idnsip) {
      //   html = html + '<span><small>  ' + entity.idnsip + '</small> </span>';
      // }
      // if (entity.indirizzoPrincipale) {
      //   html = html + '<br><span><small>' + Indirizzo.getLabelComune(entity.indirizzoPrincipale.comune,
      //     entity.indirizzoPrincipale.siglaProvincia) + '</small></span>';
      // }
      html = html + '</div></div>';

      return html;
    }
  }

}
