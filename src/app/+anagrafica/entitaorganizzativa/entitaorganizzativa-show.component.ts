import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {EntitaLocale} from '../entitalocale/entitalocale.model';
import {EntitaLocaleService} from '../entitalocale/entitalocale.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {GerarchiaTreeComponent} from '../gerarchia-tree/gerarchia-tree.component';

@Component({
    selector: 'app-entitaorganizzativa-show',
    template: `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'entitaorganizzativa.show'"></app-layout-title>

      <hr>

      <app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>

      <app-show-text [label]="'denominazioneBreve'" [value]="entity.denominazioneBreve"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text [label]="'idnsip'" [value]="entity.idnsip"></app-show-text>

      <app-show-text [label]="'cdsuo'" [value]="entity.cdsuo"></app-show-text>

      <app-show-text [label]="'Sede di riferimento'" [value]="entity.sedeRiferimento"></app-show-text>

      <app-show-enum [label]="'carattere'" [enumerate]="entity.carattere"></app-show-enum>

      <app-show-text [label]="'tipoentitaorganizzativa'" [value]="entity.tipo.getLabel()"></app-show-text>

      <app-show-text [label]="'indirizzoPrincipale'" [value]="entity.getLabelIndirizzoPrincipale(entitaLocale)"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <hr>

      <app-show-text [label]="'email'" [value]="emails"></app-show-text>
      <app-show-text [label]="'pec'" [value]="entity.pec"></app-show-text>
      <app-show-text [label]="'sitoweb'" [value]="entity.sitoweb"></app-show-text>
      <app-show-telefoni [label]="'telefono'" [value]="phones"></app-show-telefoni>
      <app-show-telefoni [label]="'telefono2'" [value]="entity.telefono2"></app-show-telefoni>
      <app-show-telefoni [label]="'telefono3'" [value]="entity.telefono3"></app-show-telefoni>
      <app-show-text [label]="'fax'" [value]="entity.fax"></app-show-text>

      <hr>

      <app-attachment-list [entity]="entity" [serviceAttachment]="service"></app-attachment-list>

      <app-buttons-layout>
        <app-button-back [queryparams]="{ 'ref': showBackFragment()}" [route]="getBack()"></app-button-back>
      </app-buttons-layout>

      <p *ngIf="gerarchiaNonDisponibile" class="text-secondary small mt-3">
        <i class="fa fa-info-circle" aria-hidden="true"></i>
        La gerarchia di questa entità organizzativa non è disponibile con le tue abilitazioni.
      </p>

      <div class="card mt-2" *ngIf="trees?.length">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>

          <app-entitaorganizzativa-show-trees [trees]="trees"></app-entitaorganizzativa-show-trees>
        </div>
      </div>

    </div>
  `,
    standalone: false
})
export class EntitaOrganizzativaShowComponent extends CommonShowComponent<EntitaOrganizzativa> implements OnInit {

  entity: EntitaOrganizzativa;

  public back;

  public dataRif;

  public trees: TreeView[];
  public entitaLocale: EntitaLocale;

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected entitaLocaleService: EntitaLocaleService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  /** la gerarchia non è stata caricata (permesso mancante o errore) */
  public gerarchiaNonDisponibile = false;

  public isLoaded() {
    return this.trees && super.isLoaded();
  }

  public onEntityFetch() {
    if (this.entity) {
      // se la gerarchia non è accessibile (es. 403) la scheda si mostra comunque, senza il riquadro della gerarchia
      this.gerarchiaTreeService.treesByEntitaOrganizzativa(this.entity, new Date(), null).subscribe({
        next: trees => this.trees = trees,
        error: () => {
          this.trees = [];
          this.gerarchiaNonDisponibile = true;
        }
      });
    }
    if (this.entity.entitaLocaleId) {
      // dato accessorio (descrizione dell'entità locale): senza permesso si mostra solo l'indirizzo, senza errori
      this.entitaLocaleService.getByIdSilenzioso(this.entity.entitaLocaleId).subscribe(entitaLocale => {
        this.entitaLocale = entitaLocale;
      });
    }
  }

  public parseQueryParams(params) {
    this.dataRif = params['dataRif'];
    this.back = +params['back'];
  }

  public showBackRoute() {
    return GerarchiaTreeComponent.handleBackRoute(this.back);
  }

  public showBackFragment() {
    return GerarchiaTreeComponent.handleBackFragment(this.back, this.entity);
  }

  get emails(): string {
    let email = this.entity.valoreAttributoWebDtos
      .filter(x => x.attributo.nome === 'emailufficiale')
      .map(x => x.valoreText);
    email.push(this.entity.email);      
    return email.join(';');
  }

  get phones(): string[] {
    let phone = this.entity.valoreAttributoWebDtos
      .filter(x => x.attributo.nome === 'telefono')
      .map(x => x.valoreText);
    phone.unshift(this.entity.telefono);
    return phone;
  }

}
