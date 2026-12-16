import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Ruolo} from './ruolo.model';
import {CapacitaRuolo, RuoloService} from './ruolo.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Select2Template} from '../../common/template/select2-template';

@Component({
    selector: 'app-ruolo-show',
    template: `
    <div *ngIf="entity">

      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <app-layout-title [title]="'ruolo.show'" [subTitle]="entity.getLabel()"></app-layout-title>

      <app-show-text [label]="'descr'" [value]="entity.descr"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text *ngIf="padre" [label]="'padre'" [value]="padre.getLabel()"></app-show-text>

      <app-show-text [label]="'contesto'" [value]="entity.contesto.getLabel()"></app-show-text>

      <app-show-enum [label]="'tipoRuolo'" [enumerate]="entity.tipoRuolo"></app-show-enum>

      <div *ngIf="entity.tipoRuolo && !(entity.tipoRuolo.isManagerContesto() || entity.tipoRuolo.isGestoreContesto() || entity.tipoRuolo.isRuoloApplicativo())">
        <app-show-multi [label]="'contestiVisualizzatore'" [template]="contestoTemplate" [values]="entity.contestiVisualizzatore"></app-show-multi>
      </div>

      <div *ngIf="entity.tipoRuolo && !(entity.tipoRuolo.isManagerContesto())">
        <app-show-multi [label]="'tipiEntitaOrganizzativa'" [values]="entity.tipiEntitaOrganizzativa"></app-show-multi>

        <app-show-boolean [label]="'assegnabileGlobalmente'" [value]="entity.assegnabileGlobalmente"></app-show-boolean>
      </div>

      <app-show-boolean  [label]="'gestioneSoal'" [value]="entity.soal"></app-show-boolean>

      <div *ngIf="entity.tipoRuolo && !entity.tipoRuolo.isTipoGruppo() && !entity.tipoRuolo.isManagerContesto()">
        <app-show-multi [label]="'ruoliGruppoAssegnati'" [template]="ruoloTemplate" [values]="entity.ruoliGruppoAssegnati"></app-show-multi>
      </div>

      <div *ngIf="entity.tipoRuolo && entity.tipoRuolo.isTipoGruppo()">
        <app-show-multi [label]="'ruoliAssociati'" [template]="ruoloTemplate" [values]="entity.ruoliAssociati"></app-show-multi>
        <app-show-multi [label]="'ruoliAssegnati'" [template]="ruoloTemplate" [values]="entity.ruoliAssegnati"></app-show-multi>
      </div>

      <section *ngIf="capacita" class="capacita-ruolo mt-4 mb-4" aria-labelledby="capacita-titolo">
        <h2 id="capacita-titolo" class="h5 capacita-titolo">
          <svg class="capacita-info me-2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 10.5v6M12 7.2v.1"></path></svg>
          Cosa può fare in ACE
        </h2>
        <ul *ngIf="capacita.sintesi?.length" class="capacita-sintesi">
          <li *ngFor="let frase of capacita.sintesi">{{ frase }}</li>
        </ul>
        <div *ngIf="aree.length" class="capacita-aree">
          <div *ngFor="let area of aree" class="capacita-area">
            <h3 class="h6 capacita-area-titolo">{{ area.nome }}</h3>
            <ul class="capacita-elenco">
              <li *ngFor="let voce of area.voci" [class.capacita-base]="voce.livello === 'TUTTI'">
                <svg class="capacita-check me-2" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"></path></svg>
                <span class="capacita-testo">{{ voce.descrizione }}<span *ngIf="voce.livello === 'AMBITO'" class="badge capacita-badge ms-1"
                      title="Solo sulle strutture, le sedi e le assegnazioni del proprio ambito">nel proprio ambito</span></span>
              </li>
            </ul>
          </div>
        </div>
        <p class="capacita-nota mb-0">Calcolato automaticamente dalle regole di permesso di ACE.<span *ngIf="haBase"> In grigio le operazioni disponibili a tutti gli utenti.</span></p>
      </section>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `,
    styles: [`
    .capacita-ruolo { border: 1px solid #e3e4e6; border-left: 4px solid var(--bs-primary, #b81c2a); border-radius: 6px; padding: 1rem 1.25rem; background: #fafbfc; }
    .capacita-titolo { display: flex; align-items: center; margin-bottom: .75rem; }
    .capacita-sintesi { padding-left: 1.1rem; margin-bottom: .75rem; }
    .capacita-sintesi li { margin-bottom: .25rem; }
    .capacita-aree { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: .75rem 1.5rem; }
    .capacita-area-titolo { font-size: .8rem; text-transform: uppercase; letter-spacing: .04em; color: #5b6f82; margin: 0 0 .35rem; }
    .capacita-elenco { list-style: none; padding: 0; margin: 0; }
    .capacita-elenco li { display: flex; align-items: flex-start; font-size: .9rem; line-height: 1.35; padding: .15rem 0; }
    .capacita-info { width: 1.25rem; height: 1.25rem; fill: none; stroke: var(--bs-primary, #b81c2a); stroke-width: 2; stroke-linecap: round; }
    .capacita-check { flex: 0 0 auto; width: 1rem; height: 1rem; margin-top: .15rem; fill: none; stroke: #008758; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    .capacita-elenco li.capacita-base .capacita-check { stroke: #b5bec7; }
    .capacita-elenco li.capacita-base { color: #8a96a3; }
    .capacita-testo { flex: 1 1 auto; min-width: 0; }
    .capacita-badge { vertical-align: 1px; background: #fff4e5; color: #8a5300; border: 1px solid #f0c27b; font-weight: 600; font-size: .7rem; }
    .capacita-nota { font-size: .75rem; color: #5b6f82; margin-top: .9rem; }
  `],
    standalone: false
})
export class RuoloShowComponent extends CommonShowComponent<Ruolo> implements OnInit {

  entity: Ruolo;

  public ruoloTemplate = Select2Template.ruolo;
  
  public contestoTemplate = Select2Template.contesto;

  padre: Ruolo;

  capacita: CapacitaRuolo | null = null;

  /** capacità raggruppate per area, nell'ordine in cui arrivano */
  aree: { nome: string; voci: CapacitaRuolo['capacita'] }[] = [];

  haBase = false;

  public constructor(protected service: RuoloService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Ruolo) {
    this.entity = entity;
  }

  public onEntityFetch() {
    if (this.entity.padre) {
      this.service.getById(this.entity.padre).subscribe((ruolo) => {
        this.padre = ruolo;
      });
    }
    this.service.getCapacita(this.entity.getId()).subscribe(capacita => {
      this.capacita = capacita && (capacita.sintesi?.length || capacita.capacita?.length) ? capacita : null;
      const aree = new Map<string, CapacitaRuolo['capacita']>();
      (capacita?.capacita || []).forEach(voce => {
        if (!aree.has(voce.area)) {
          aree.set(voce.area, []);
        }
        aree.get(voce.area).push(voce);
      });
      // in ogni area prima le operazioni specifiche del ruolo, poi quelle di base
      this.aree = Array.from(aree.entries()).map(([nome, voci]) =>
        ({nome, voci: [...voci.filter(v => v.livello !== 'TUTTI'), ...voci.filter(v => v.livello === 'TUTTI')]}));
      this.haBase = (capacita?.capacita || []).some(v => v.livello === 'TUTTI');
    });
    this.service.getRuoliAssegnati(this.entity.sigla).subscribe((ruoliAssegnati) => {
      this.entity.ruoliAssegnati = ruoliAssegnati;
    });
  }

}
