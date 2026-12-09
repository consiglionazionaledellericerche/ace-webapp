import { Component, EventEmitter, Input, Output } from '@angular/core';
import {TreeViewNodeAce} from '../../tree-view-node-ace.model';
import {WizardMode} from '../../gerarchia-tree-wizard/wizard-mode.enum';
import {TipoEntitaOrganizzativa} from '../../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { RuoloPersonaShowComponent } from '../../../../+anagrafica/ruolopersona/ruolopersona-show.component';
import { RuoloPersonaService } from '../../../../+anagrafica/ruolopersona/ruolopersona.service';

@Component({
    selector: 'app-ng-tree-view-node',
    template: `
    <div *ngIf="node.isFiltered()"
         class="tv-row"
         id="n{{ node.getId() }}"
         [ngClass]="node.classes(focusId)"
         [class.tv-muted]="isMuted()"
         [style.--tv-level]="livello()"
    >
      <!-- apri/chiudi: solo se il nodo ha figli -->
      @if (node.getChildren().length > 0) {
        <button type="button" class="tv-toggle" (click)="node.toggle()"
                [attr.aria-expanded]="node.isExpanded()"
                [attr.aria-label]="(node.isExpanded() ? 'Chiudi ' : 'Apri ') + node.entity.getLabel()">
          <i class="fa" [class.fa-chevron-right]="!node.isExpanded()" [class.fa-chevron-down]="node.isExpanded()" aria-hidden="true"></i>
        </button>
      } @else {
        <span class="tv-toggle tv-toggle-empty" aria-hidden="true"></span>
      }

      <!-- tipologia -->
      <i class="fa tv-type" [ngClass]="node.getChildren().length > 0 && !node.isExpanded() ? 'fa-cubes' : 'fa-cube'"
         [style.color]="node.entity.tipo?.colore" [title]="node.entity.tipo?.getLabel()" aria-hidden="true"></i>

      <!-- testi -->
      <div class="tv-main" (click)="node.getChildren().length > 0 && node.toggle()">
        <div class="tv-title">
          <i *ngIf="!showForDelega && (node.eoPathBottom || node.eoPathTop || node.eoNode)" class="fa fa-arrow-right text-secondary me-1" aria-hidden="true"></i>
          <span class="visually-hidden">{{ node.entity.tipo?.getLabel() }}: </span>{{ titolo() }}
        </div>
        <div *ngIf="sottotitolo()" class="tv-sub">{{ sottotitolo() }}</div>
        <div class="tv-meta">
          <span *ngIf="node.entity.idnsip" title="Id NSIP">{{ node.entity.idnsip }}</span>
          <span *ngIf="node.entity.cdsuo" title="CdsUO">{{ node.entity.cdsuo }}</span>
          <ng-container *ngIf="showDates">
            <span class="tv-date" [class.tv-date-chiuso]="node.gerarchiaTo" title="Validità del ramo">
              <i class="fa fa-calendar" aria-hidden="true"></i>
              <span class="visually-hidden">Valido dal </span>{{ node.gerarchiaFrom | date: 'dd/MM/yyyy'}}
              <ng-container *ngIf="node.gerarchiaTo">
                <span aria-hidden="true">→</span><span class="visually-hidden"> al </span>
                <i class="fa fa-ban" aria-hidden="true"></i> {{ node.gerarchiaTo | date: 'dd/MM/yyyy'}}
              </ng-container>
            </span>
            <span *ngIf="node.figlioGuida" title="Figlio guida"><i class="fa fa-star-half-o" aria-hidden="true"></i><span class="visually-hidden">Figlio guida</span></span>
          </ng-container>
          <span *ngIf="showWarning && node.structError" class="text-danger" title="Vincoli strutturali violati">
            <i class="fa fa-exclamation-triangle" aria-hidden="true"></i><span class="visually-hidden">Vincoli strutturali violati</span></span>
          <span *ngIf="showWarning && node.dateError" class="text-danger" title="Incongruenza con la validità del ramo genitore">
            <i class="fa fa-calendar" aria-hidden="true"></i><span class="visually-hidden">Incongruenza con la validità del ramo genitore</span></span>
        </div>
      </div>

      <div class="tv-actions">
                <!-- Azioni sul nodo: un solo pulsante sempre visibile, il menu raggruppa le azioni per argomento -->
                <div *ngIf="showAction && hasActions()" class="row-actions" dropdown container="body" placement="bottom right">
                  <button dropdownToggle type="button" class="btn btn-row-actions"
                          [attr.aria-label]="'Azioni su ' + node.entity.getLabel()" title="Azioni">
                    <svg class="icon icon-sm" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-more-items"></use></svg>
                  </button>
                  <ul *dropdownMenu class="dropdown-menu dropdown-menu-end row-actions-menu" role="menu">

                    <!-- RESPONSABILE -->
                    <li *ngIf="!node.gerarchiaTo && showVoceMenuPersona()" role="menuitem">
                      <button type="button" class="dropdown-item" (click)="openBossModal(node.entity)">
                        <i class="fa fa-fw fa-user-circle" aria-hidden="true"></i> Responsabile della struttura</button>
                    </li>

                    <!-- ENTITA ORGANIZZATIVA -->
                    <ng-container *ngIf="showVoceMenuEntitaOrganizzativa() || (!node.gerarchiaTo && (showVoceMenuRuoloPersona() || showVoceMenuPersona()))">
                      <li class="dropdown-header" role="presentation">Entità organizzativa</li>
                      <li *ngIf="showVoceMenuEntitaOrganizzativa()" role="menuitem">
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/show/' + node.entity.getId()]" [queryParams]="{back: '1'}" class="dropdown-item">
                          <i class="fa fa-fw fa-eye" aria-hidden="true"></i> Visualizza</a>
                      </li>
                      <li *ngIf="showVoceMenuEntitaOrganizzativa() && showModificaEntitaOrganizzativa()" role="menuitem">
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/edit/' + node.entity.getId()]" [queryParams]="{back: '1'}" class="dropdown-item">
                          <i class="fa fa-fw fa-pencil" aria-hidden="true"></i> Modifica</a>
                      </li>
                      <li *ngIf="showVoceMenuEntitaOrganizzativa() && showModificaEntitaOrganizzativa()" role="menuitem">
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/editvalidita/' + node.entity.getId()]" [queryParams]="{back: '1'}" class="dropdown-item">
                          <i class="fa fa-fw fa-calendar" aria-hidden="true"></i> Modifica validità</a>
                      </li>
                      <li *ngIf="!node.gerarchiaTo && showVoceMenuRuoloPersona()" role="menuitem">
                        <a [routerLink]="['/anagrafica/ruolopersona']"
                           [queryParams]="{ entorgGerarchiaSearchId: node.entity.getId(), dataRif: node.getDataRif(), back: '1'}" class="dropdown-item">
                          <i class="fa fa-fw fa-graduation-cap" aria-hidden="true"></i> Ruoli</a>
                      </li>
                      <li *ngIf="!node.gerarchiaTo && showVoceMenuPersona()" role="menuitem">
                        <a [routerLink]="['/anagrafica/persona']"
                           [queryParams]="{ entorgGerarchiaSearchId: node.entity.getId(), dataRif: node.getDataRif(), back: '1'}" class="dropdown-item">
                          <i class="fa fa-fw fa-users" aria-hidden="true"></i> Persone</a>
                      </li>
                    </ng-container>

                    <!-- RAMO DELLA GERARCHIA -->
                    <ng-container *ngIf="showVoceMenuGerarchia()">
                      <li class="dropdown-header" role="presentation">Ramo della gerarchia</li>
                      <li role="menuitem">
                        <a [routerLink]="['/anagrafica/gerarchia/edit/' + node.gerarchiaId]" [queryParams]="{back: '1'}" class="dropdown-item">
                          <i class="fa fa-fw fa-pencil" aria-hidden="true"></i> Modifica ramo</a>
                      </li>
                      <li role="menuitem">
                        <a [routerLink]="['/anagrafica/gerarchia/editvalidita/' + node.gerarchiaId]" [queryParams]="{back: '1'}" class="dropdown-item">
                          <i class="fa fa-fw fa-calendar" aria-hidden="true"></i> Modifica validità ramo</a>
                      </li>
                      <li role="menuitem">
                        <a [routerLink]="['spostamento']" [queryParams]="{ gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-arrows" aria-hidden="true"></i> Sposta ramo</a>
                      </li>
                      <li *ngIf="!node.gerarchiaTo" role="menuitem">
                        <a [routerLink]="['disassociazione']" [queryParams]="{ gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item text-danger">
                          <i class="fa fa-fw fa-ban" aria-hidden="true"></i> Disassocia dalla gerarchia</a>
                      </li>

                      <!-- AGGIUNGI SOTTO QUESTO NODO -->
                      <li class="dropdown-header" role="presentation">Aggiungi sotto</li>
                      <li *ngIf="node.entity.isDepartment()" role="menuitem">
                        <a [routerLink]="['tree-wizard']" [queryParams]="{wizardMode: wizardMode.ISTITUTO_SEDE_PRINCIPALE, gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-plus" aria-hidden="true"></i> Istituto con sede principale</a>
                      </li>
                      <li *ngIf="node.entity.isDepartment()" role="menuitem">
                        <a [routerLink]="['tree-wizard']" [queryParams]="{wizardMode: wizardMode.ISTITUTO, gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-plus" aria-hidden="true"></i> Istituto</a>
                      </li>
                      <li *ngIf="node.entity.isInstitute()" role="menuitem">
                        <a [routerLink]="['tree-wizard']" [queryParams]="{wizardMode: wizardMode.SEDE_PRINCIPALE, gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-plus" aria-hidden="true"></i> Sede principale</a>
                      </li>
                      <li *ngIf="node.entity.isInstitute()" role="menuitem">
                        <a [routerLink]="['tree-wizard']" [queryParams]="{wizardMode: wizardMode.SEDE_SECONDARIA, gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-plus" aria-hidden="true"></i> Sede secondaria</a>
                      </li>
                      <li *ngIf="showAltraEntitaOrganizzativa()" role="menuitem">
                        <a [routerLink]="['tree-wizard']" [queryParams]="{wizardMode: wizardMode.GENERALE, gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-plus" aria-hidden="true"></i> Nuova entità organizzativa</a>
                      </li>
                      <li role="menuitem">
                        <a [routerLink]="['entitaorganizzativa']" [queryParams]="{wizardMode: wizardMode.ENTITA_ESISTENTE_IN_GERARCHIA, gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-link" aria-hidden="true"></i> Associa entità esistente</a>
                      </li>
                      <li *ngIf="node.entity.isLivelloPadreSedi()" role="menuitem">
                        <a [routerLink]="['copia-associa']" [queryParams]="{wizardMode: wizardMode.ENTITA_ESISTENTE_IN_GERARCHIA, gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}" class="dropdown-item">
                          <i class="fa fa-fw fa-copy" aria-hidden="true"></i> Associa copiando da…</a>
                      </li>
                    </ng-container>
                  </ul>
                </div>

                <!-- Scelta della struttura per una delega -->
                <button *ngIf="showForDelega && node.delegabile" type="button" class="btn btn-outline-primary btn-sm"
                        (click)="onEntitaOrganizzativaSelectEmit()">
                  <i class="fa fa-check" aria-hidden="true"></i> Seleziona
                </button>
      </div>
    </div>
    <div  *ngIf="node.isExpanded()" >
      <div *ngFor="let child of node.getChildren()">
        <app-ng-tree-view-node
          [node]="child"
          [focusId]="focusId"
          [showAction]="showAction"
          [showWarning]="showWarning"
          [showDates]="showDates"
          [showForDelega]="showForDelega"
          [vociMenuAttive]="vociMenuAttive"
          (onEntitaOrganizzativaSelect)="onEntitaOrganizzativaSelectEmit($event)"
        ></app-ng-tree-view-node>
      </div>
    </div>
  `,
    standalone: false
})
export class TreeViewNodeComponent {

  @Input() node: TreeViewNodeAce;

  @Input() focusId;

  @Input() showAction = true;

  @Input() showWarning = true;

  @Input() showDates = true;

  @Input() showForDelega = false;

  @Input() vociMenuAttive;

  @Output() onEntitaOrganizzativaSelect = new EventEmitter();

  wizardMode = WizardMode;

  constructor(protected ruoloPersonaService: RuoloPersonaService,
    protected modalService: BsModalService) {}

  // ---------------------------
  // Utils
  // ---------------------------

  /** livello per il rientro (limitato: oltre una certa profondità il rientro non cresce più) */
  public livello(): number {
    return Math.min(this.node.getLevel() || 0, 8);
  }

  /** Titolo: SIGLA - DENOMINAZIONE BREVE - COMUNE, oppure la denominazione se mancano. */
  public titolo(): string {
    return this.node.entity.getSigla() || this.node.entity.denominazione;
  }

  /** Sottotitolo: la denominazione completa, se diversa dal titolo. */
  public sottotitolo(): string {
    const denominazione = this.node.entity.denominazione;
    return denominazione && denominazione !== this.titolo() ? denominazione : null;
  }

  /** nodi mostrati come contesto (percorso verso l'entità cercata) o non selezionabili per una delega */
  public isMuted(): boolean {
    if (this.showForDelega) {
      return !this.node.delegabile;
    }
    const n: any = this.node;
    return !!(n.eoPath || n.eoPathTop || n.eoPathBottom) && !n.eoNode;
  }

  /** C'è almeno un'azione permessa sul nodo (altrimenti il pulsante del menu non compare). */
  public hasActions(): boolean {
    return (!this.node.gerarchiaTo && (this.showVoceMenuPersona() || this.showVoceMenuRuoloPersona()))
      || this.showVoceMenuEntitaOrganizzativa() || this.showVoceMenuGerarchia();
  }

  // FIXME formalizzare questi controlli
  public showAltraEntitaOrganizzativa() {
    if (this.node.tipoGerarchiaId === 3) {
      return false;
    }
    return true;
  }

  public showModificaEntitaOrganizzativa() {
    if (!this.hasGrantEditEntitaOrganizzativa()) {
      return false;
    }
    if (this.node.tipoGerarchiaId !== 3) {
      return true;
    }
    if (this.node.entity.tipo.getId() === TipoEntitaOrganizzativa.RSU) {
      return true;
    }
    return false;
  }

  onEntitaOrganizzativaSelectEmit(event) {
    if (event) {
      this.onEntitaOrganizzativaSelect.emit(event);
    } else {
      this.onEntitaOrganizzativaSelect.emit(this.node.entity);
    }
  }

  public showVoceMenuEntitaOrganizzativa() {
    return this.hasGrantViewEntitaOrganizzativa() || this.hasGrantEditEntitaOrganizzativa();
  }

  public hasGrantViewEntitaOrganizzativa() {
    if (this.vociMenuAttive !== null)
      return this.vociMenuAttive['entitaorganizzativa'] == true;
    return false;
  }

  public hasGrantEditEntitaOrganizzativa() {
    if (this.vociMenuAttive !== null)
      return this.vociMenuAttive['entitaorganizzativa/create'] == true;
    return false;
  }

  public showVoceMenuGerarchia() {
    if (this.vociMenuAttive !== null)
      return this.vociMenuAttive['gerarchia'] == true;
    return false;
  }

  public showVoceMenuRuoloPersona() {
    if (this.vociMenuAttive !== null)
      return this.vociMenuAttive['ruolopersona'] == true;
    return false;
  }

  public showVoceMenuPersona() {
    if (this.vociMenuAttive !== null)
      return this.vociMenuAttive['persona'] == true;
    return false;
  }

  modalRef: BsModalRef;

  public openBossModal(entity) {
    this.ruoloPersonaService.getRuoloResponsabileStrutturaByIdEntita(entity.id, this.node.dataRif).subscribe((entity) => {
      const config: ModalOptions = {
        class: 'modal-dialog-centered modal-lg',
        backdrop: 'static',
        initialState: {
          entity: entity,
          isModal: true,
          id: entity ? entity.getId() : undefined
        }
      } 
      this.modalRef = this.modalService.show(RuoloPersonaShowComponent, config);
    });
  }
}
