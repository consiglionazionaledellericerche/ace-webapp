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
    template: `
      <app-layout-title [title]="'configurazione'"></app-layout-title>
      <p class="config-intro">
        Le tabelle di base dell'anagrafica: definiscono come sono fatte strutture, gerarchie e ruoli.
        Il numero indica quante voci contiene ogni tabella.
      </p>

      <section *ngIf="pCheckRuoli || pCheckContesti" class="config-group">
        <h2 class="config-group-title">Ruoli e contesti</h2>
        <div class="row g-3">
          <div *ngIf="pCheckRuoli" class="col-12 col-md-6 col-xl-4">
            <app-configurazione-item [count]="ruoli" [label]="'ruoli'" [route]="'ruolo'" [icon]="'graduation-cap'"
                                     [description]="'I ruoli che si possono assegnare a persone e utenti.'"></app-configurazione-item>
          </div>
          <div *ngIf="pCheckContesti" class="col-12 col-md-6 col-xl-4">
            <app-configurazione-item [count]="contesti" [label]="'contesti'" [route]="'contesto'" [icon]="'object-group'"
                                     [description]="'Le applicazioni e gli ambiti in cui valgono i ruoli.'"></app-configurazione-item>
          </div>
        </div>
      </section>

      <section *ngIf="pCheckTipiEntitaOrganizzativa || pCheckTipiEntitaLocale" class="config-group">
        <h2 class="config-group-title">Strutture e sedi</h2>
        <div class="row g-3">
          <div *ngIf="pCheckTipiEntitaOrganizzativa" class="col-12 col-md-6 col-xl-4">
            <app-configurazione-item [count]="tipiEntitaOrganizzativa" [label]="'tipientitaorganizzativa'"
                                     [route]="'tipoentitaorganizzativa'" [icon]="'cubes'"
                                     [description]="'Dipartimenti, istituti, sedi, uffici e gli altri tipi di struttura.'"></app-configurazione-item>
          </div>
          <div *ngIf="pCheckTipiEntitaLocale" class="col-12 col-md-6 col-xl-4">
            <app-configurazione-item [count]="tipiEntitaLocale" [label]="'tipientitalocale'"
                                     [route]="'tipoentitalocale'" [icon]="'map-marker'"
                                     [description]="'I tipi di locale delle sedi: stanze, laboratori, depositi.'"></app-configurazione-item>
          </div>
        </div>
      </section>

      <section *ngIf="pCheckTipiGerarchia || pCheckTipiGerarchiaStruttura" class="config-group">
        <h2 class="config-group-title">Gerarchie</h2>
        <div class="row g-3">
          <div *ngIf="pCheckTipiGerarchia" class="col-12 col-md-6 col-xl-4">
            <app-configurazione-item [count]="tipiGerarchia" [label]="'tipigerarchia'"
                                     [route]="'tipogerarchia'" [icon]="'sitemap'"
                                     [description]="'Le diverse gerarchie con cui si organizzano le strutture.'"></app-configurazione-item>
          </div>
          <div *ngIf="pCheckTipiGerarchiaStruttura" class="col-12 col-md-6 col-xl-4">
            <app-configurazione-item [count]="tipiGerarchiaStruttura" [label]="'tipigerarchiastruttura'"
                                     [route]="'tipogerarchiastruttura'" [icon]="'code-fork'"
                                     [description]="'Quali tipi di struttura possono stare sotto quali, per ogni gerarchia.'"></app-configurazione-item>
          </div>
        </div>
      </section>
  `,
    standalone: false
})
export class ConfigurazioneComponent implements OnInit {

  public ruoli: number;
  public tipiGerarchia: number;
  public tipiEntitaOrganizzativa: number;
  public contesti: number;
  public tipiEntitaLocale: number;
  public tipiGerarchiaStruttura: number;

  pCheckTipiGerarchia: boolean;
  pCheckRuoli: boolean;
  pCheckContesti: boolean;
  pCheckTipiEntitaOrganizzativa: boolean;
  pCheckTipiEntitaLocale: boolean;
  pCheckTipiGerarchiaStruttura: boolean;
  
  constructor(protected ruoloService: RuoloService,
              protected tipoGerarchiaService: TipoGerarchiaService,
              protected tipoEntitaOrganizzativaService: TipoEntitaOrganizzativaService,
              protected contestoService: ContestoService,
              protected tipoEntitaLocaleService: TipoEntitaLocaleService,
              protected tipoGerarchiaStrutturaService: TipoGerarchiaStrutturaService) {}

  ngOnInit() {
    this.ruoloService.pCheck().subscribe(val=>{
      this.pCheckRuoli = val;
      if (this.pCheckRuoli) {
        this.ruoloService.getPageable(0, '').subscribe( (result: Page<Ruolo>) => {
          this.ruoli = result?.count ?? 0;
        });
      }
    });

    this.tipoGerarchiaService.pCheck().subscribe(val=>{
      this.pCheckTipiGerarchia = val;
      if (this.pCheckTipiGerarchia) {
        this.tipoGerarchiaService.getPageable(0, '').subscribe( (result: Page<TipoGerarchia>) => {
          this.tipiGerarchia = result?.count ?? 0;
        });
      }
    });

    this.tipoEntitaOrganizzativaService.pCheck().subscribe(val=>{
      this.pCheckTipiEntitaOrganizzativa = val;
      if (this.pCheckTipiEntitaOrganizzativa) {
        this.tipoEntitaOrganizzativaService.getPageable(0, '').subscribe(
          (result: Page<TipoEntitaOrganizzativa>) => {
          this.tipiEntitaOrganizzativa = result?.count ?? 0;
        });
      }
    });

    this.contestoService.pCheck().subscribe(val=>{
      this.pCheckContesti = val;
      if (this.pCheckContesti) {
        this.contestoService.getPageable(0, '').subscribe( (result: Page<Contesto>) => {
          this.contesti = result?.count ?? 0;
        });
      }
    });

    this.tipoEntitaLocaleService.pCheck().subscribe(val=>{
      this.pCheckTipiEntitaLocale = val;
      if (this.pCheckTipiEntitaLocale) {
        this.tipoEntitaLocaleService.getPageable(0, '').subscribe( (result: Page<TipoEntitaLocale>) => {
          this.tipiEntitaLocale = result?.count ?? 0;
        });
      }
    });

    this.tipoGerarchiaStrutturaService.pCheck().subscribe(val=>{
      this.pCheckTipiGerarchiaStruttura = val;
      if (this.pCheckTipiGerarchiaStruttura) {
        this.tipoGerarchiaStrutturaService.getPageable(0, '').subscribe(
          (result: Page<TipoGerarchiaStruttura>) => {
          this.tipiGerarchiaStruttura = result?.count ?? 0;
        });
      }
    });
  }

}
