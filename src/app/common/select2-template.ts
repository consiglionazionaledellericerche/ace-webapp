
import {Legend} from './legend.model';
import {icon} from '@fortawesome/fontawesome';

export class Select2Template {

  public static entitaOrganizzativa(entity, selection: boolean) {

    const color = Legend.tipoEoLegend(entity.tipo.id, entity.tipo.descr).color;

    if (selection) {
      return Select2Template.icon('cube', color) + ' ' + entity.idnsip + ' - ' + entity.denominazione;
    } else {

      let html =
          '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.tipo.descr) + '>'
        +   '<div class=\"mr-1\">'
        +    Select2Template.icon('cube', color) + '</div><div>';
      if (entity.sigla) {
        html = html + '<span> ' + entity.sigla + '</span>';
      }
      if (entity.idnsip) {
        html = html + '<span> ' + entity.idnsip + '</span>';
      }
      if (entity.sigla || entity.idnsip) {
        html = html + '<br>';
      }
      html = html + '<span><small> ' + entity.denominazione + '</small></span></div></div>';
      return html;
    }
  }

  private static bootstrapTooltip(label: string) {
    return 'data-toggle="\tooltip\" data-placement=\"right\" data-trigger="hover" title="' + label + '\"';
  }

  private static icon(faicon, color) {
    return '<i class=\"fa fa-' + faicon + ' text-' + color + ' aria-hidden=\"true\"></i>';
  }


  public static stradario(entity, selection: boolean) {
    //
    // if (selection) {
    //   return Select2Template.icon('cube', color) + ' ' + entity.idnsip + ' - ' + entity.denominazione;
    // } else {
    //
    //   let html =
    //     '<div class=\"d-sm-flex align-items-start\"' + Select2Template.bootstrapTooltip(entity.tipo.descr) + '>'
    //     +   '<div class=\"mr-1\">'
    //     +    Select2Template.icon('cube', color) + '</div><div>';
    //   if (entity.sigla) {
    //     html = html + '<span> ' + entity.sigla + '</span>';
    //   }
    //   if (entity.idnsip) {
    //     html = html + '<span> ' + entity.idnsip + '</span>';
    //   }
    //   if (entity.sigla || entity.idnsip) {
    //     html = html + '<br>';
    //   }
    //   html = html + '<span><small> ' + entity.denominazione + '</small></span></div></div>';
    //   return html;
    // }

    if (entity.codiceComune) {
      let html = '<div class=\"text-darkgreen\">';
      html = html + icon('map') + entity.dug + ' ' + entity.denominazione;
      html = html + '</div>';
      return html;
      // {{ geoIndirizzo.comune }} {{ geoIndirizzo.provincia }} <br>
      //   {{ geoIndirizzo.localita }}
      // </div>
      // </div>
    }
    return '';
  }

}
