import {Component, OnInit} from '@angular/core';
import {RuoloService} from './ruolo/ruolo.service';
import {Ruolo} from './ruolo/ruolo.model';
import {Page} from '../common/model/page.model';
import {TipoGerarchiaService} from './tipogerarchia/tipogerarchia.service';
import {TipoGerarchia} from './tipogerarchia/tipogerarchia.model';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import {ContestoService} from './contesto/contesto.service';
import {TipoEntitaLocaleService} from './tipoentitalocale/tipoentitalocale.service';
import {Contesto} from './contesto/contesto.model';
import {TipoEntitaLocale} from './tipoentitalocale/tipoentitalocale.model';
import {TipoGerarchiaStrutturaService} from './tipogerarchiastruttura/tipogerarchiastruttura.service';
import {TipoGerarchiaStruttura} from './tipogerarchiastruttura/tipogerarchiastruttura.model';

@Component({
  selector: 'app-configurazione',
  template:
      `
      <app-layout-title [title]="'configurazione'"></app-layout-title>

      <div class="row">
        <div class="col-lg-4 col-md-6 mb-3">
          <app-configurazione-item [count]="ruoli" [label]="'ruoli'"
                                   [route]="'ruolo'" [icon]="'graduation-cap'"></app-configurazione-item>
        </div>
        <div class="col-lg-4 col-md-6 mb-3">
          <app-configurazione-item [count]="contesti" [label]="'contesti'"
                                   [route]="'contesto'" [icon]="'object-group'"></app-configurazione-item>
        </div>
        <div class="col-lg-4 col-md-6 mb-3">
          <app-configurazione-item [count]="tipiEntitaOrganizzativa" [label]="'tipientitaorganizzativa'"
                                   [route]="'tipoentitaorganizzativa'" [icon]="'cubes'"></app-configurazione-item>
        </div>
        <div class="col-lg-4 col-md-6 mb-3">
          <app-configurazione-item [count]="tipiGerarchia" [label]="'tipigerarchia'"
                                   [route]="'tipogerarchia'" [icon]="'sitemap'"></app-configurazione-item>
        </div>
        <div class="col-lg-4 col-md-6 mb-3">
          <app-configurazione-item [count]="tipiEntitaLocale" [label]="'tipientitalocale'"
                                   [route]="'tipoentitalocale'" [icon]="'map-marker'"></app-configurazione-item>
        </div>
        <div class="col-lg-4 col-md-6 mb-3">
          <app-configurazione-item [count]="tipiGerarchiaStruttura" [label]="'tipigerarchiastruttura'"
                                   [route]="'tipogerarchiastruttura'" [icon]="'sitemap'"></app-configurazione-item>
        </div>
      </div>
  `
})
export class ConfigurazioneComponent implements OnInit {

  public ruoli: number;
  public tipiGerarchia: number;
  public tipiEntitaOrganizzativa: number;
  public contesti: number;
  public tipiEntitaLocale: number;
  public tipiGerarchiaStruttura: number;

  constructor(protected ruoloService: RuoloService,
              protected tipoGerarchiaService: TipoGerarchiaService,
              protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
              protected contestoService: ContestoService,
              protected tipoEntitaLocaleService: TipoEntitaLocaleService,
              protected tipoGerarchiaStrutturaService: TipoGerarchiaStrutturaService) {}

  ngOnInit() {
    this.ruoloService.getPageable(0, '').subscribe( (result: Page<Ruolo>) => {
      this.ruoli = result.count;
    });
    this.tipoGerarchiaService.getPageable(0, '').subscribe( (result: Page<TipoGerarchia>) => {
      this.tipiGerarchia = result.count;
    });
    this.tipoEntitaOrganizzativaService.getPageable(0, '').subscribe(
      (result: Page<TipoEntitaOrganizzativa>) => {
      this.tipiEntitaOrganizzativa = result.count;
    });
    this.contestoService.getPageable(0, '').subscribe( (result: Page<Contesto>) => {
      this.contesti = result.count;
    });
    this.tipoEntitaLocaleService.getPageable(0, '').subscribe( (result: Page<TipoEntitaLocale>) => {
      this.tipiEntitaLocale = result.count;
    });
    this.tipoGerarchiaStrutturaService.getPageable(0, '').subscribe(
      (result: Page<TipoGerarchiaStruttura>) => {
      this.tipiGerarchiaStruttura = result.count;
    });
  }

}
