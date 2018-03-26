import {Component, OnInit} from '@angular/core';
import {RuoloService} from './ruolo/ruolo.service';
import {Ruolo} from './ruolo/ruolo.model';
import {Page} from '../common/model/page.model';
import {TipoGerarchiaService} from './tipogerarchia/tipogerarchia.service';
import {TipoGerarchia} from './tipogerarchia/tipogerarchia.model';
import {TipoEntitaOrganizzativaService} from './tipoentitaorganizzativa/tipoentitaorganizzativa.service';
import {TipoEntitaOrganizzativa} from './tipoentitaorganizzativa/tipoentitaorganizzativa.model';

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
          <app-configurazione-item [count]="tipiEntitaOrganizzativa" [label]="'tipientitaorganizzativa'"
                                   [route]="'tipoentitaorganizzativa'" [icon]="'cubes'"></app-configurazione-item>
        </div>
        <div class="col-lg-4 col-md-6 mb-3">
          <app-configurazione-item [count]="tipiGerarchia" [label]="'tipigerarchia'"
                                   [route]="'tipogerarchia'" [icon]="'sitemap'"></app-configurazione-item>
        </div>
      </div>
  `
})
export class ConfigurazioneComponent implements OnInit {

  public ruoli: number;
  public tipiGerarchia: number;
  public tipiEntitaOrganizzativa: number;

  constructor(protected ruoloService: RuoloService,
              protected tipoGerarchiaService: TipoGerarchiaService,
              protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService) {}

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
  }

}
