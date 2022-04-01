import { Component, EventEmitter, Input, Output } from '@angular/core';
import {TreeViewNodeAce} from '../../tree-view-node-ace.model';
import {WizardMode} from '../../gerarchia-tree-wizard/wizard-mode.enum';
import {TipoEntitaOrganizzativa} from '../../../../+configurazione/tipoentitaorganizzativa/tipoentitaorganizzativa.model';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { RuoloPersonaShowComponent } from '../../../../+anagrafica/ruolopersona/ruolopersona-show.component';
import { RuoloPersonaService } from '../../../../+anagrafica/ruolopersona/ruolopersona.service';
import { RuoloPersona } from '@src/app/+anagrafica/ruolopersona/ruolopersona.model';

@Component({
  selector: 'app-ng-tree-view-node',
  template: `
    <div *ngIf="node.isFiltered()"
         class="list-group-item alessandro-row"
         id="n{{ node.getId() }}"
         [ngClass]="node.classes(focusId)"
         (mouseenter)="hover = true"
         (mouseleave)="hover = false"
    >


      <div class="container">
        <div class="row">

          <div class="col-md-7">
            <div [ngStyle]="node.styles(node.getLevel())">
              <app-entitaorganizzativa-label [entity]="node.entity"
                                             [node]="node"
                                             [tree]="true"
                                             [expanded]="node.isExpanded()"
                                             [hasChildren]="node.getChildren().length > 0"
                                             [showForDelega]="showForDelega"
                                             (onClickIcon)="node.toggle()"></app-entitaorganizzativa-label>
            </div>
          </div>

          <div class="col-md-3" *ngIf="showDates">
            <div class="col-lg-12">
              <small class="d-inline text-secondary">{{ node.gerarchiaFrom | date: 'dd/MM/yyyy'}}</small>
              <span *ngIf="node.gerarchiaTo">
                  <small class="text-danger"> <i class="fa fa-ban d-inline-block pl-2" aria-hidden="true"></i>
                    {{ node.gerarchiaTo | date: 'dd/MM/yyyy'}}</small>
                </span>
              <div *ngIf="node.figlioGuida">
                <span tooltip="Figlio Guida"
                      placement="right"
                      triggers="mouseenter:mouseleave"><i class="fa fa-star-half-o text-secondary" aria-hidden="true"></i></span>
              </div>
            </div>
          </div>
          <div class="col-md-2">

            <div class="row">
              <div class="col-lg-12">

                <i *ngIf="showWarning && node.structError" tooltip="Vincoli strutturali violati"
                   placement="right"
                   triggers="mouseenter:mouseleave"
                   class="fa fa-exclamation-triangle text-danger" aria-hidden="true"></i>

                <i *ngIf="showWarning && node.dateError" tooltip="Incongruenza con la validità del ramo genitore"
                   placement="right"
                   triggers="mouseenter:mouseleave"
                   class="fa fa-calendar text-danger" aria-hidden="true"></i>
































                <div *ngIf="hover && showAction" class="btn-group float-right" [ngClass]="hoverClass()">
                  <div dropdown placement="bottom right">
                    <button dropdownToggle type="button" class="btn btn-light dropdown-toggle no-caret">
                      <i class="fa fa-cube"></i>
                    </button>
                    <ul *dropdownMenu class="dropdown-menu dropdown-menu-right" role="menu">

                      <!-- MODIFICA ENTITA ORGANIZZATIVA -->

                      <li *ngIf="showModificaEntitaOrganizzativa() && showVoceMenuEntitaOrganizzativa()" role="menuitem">
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/show/' + node.entity.getId()]"
                           [queryParams]="{back: '1'}"
                           class="dropdown-item">
                          <i class="fa fa-eye"></i> Visualizza entità organizzativa
                        </a>
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/edit/' + node.entity.getId()]"
                           [queryParams]="{back: '1'}"
                           class="dropdown-item">
                          <i class="fa fa-edit"></i> Modifica entità organizzativa
                        </a>
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/editvalidita/' + node.entity.getId()]"
                           [queryParams]="{back: '1'}"
                           class="dropdown-item" href="#">
                          <i class="fa fa-calendar"></i> Modifica validità entità organizzativa
                        </a>
                      </li>
                      <li *ngIf="!showModificaEntitaOrganizzativa()  && showVoceMenuEntitaOrganizzativa()" role="menuitem">
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/show/' + node.entity.getId()]"
                           [queryParams]="{back: '1'}"
                           class="dropdown-item">
                          <i class="fa fa-eye"></i> Visualizza entità organizzativa
                        </a>
                        <div class="dropdown-item disabled">
                          <i class="fa fa-edit"></i> Modifica entità organizzativa
                        </div>
                      </li>

                      <!-- DISASSOCIA ENTITA ORGANIZZATIVA -->

                      <li *ngIf="!node.gerarchiaTo && showVoceMenuGerarchia()" role="menuitem">
                        <a [routerLink]="['disassociazione']"
                           [queryParams]="{ gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}"
                           class="dropdown-item" href="#">
                          <i class="fa fa-ban"></i> Disassocia entità organizzativa dalla gerarchia
                        </a>
                      </li>

                      <!-- VISUALIZZA RUOLI ENTITA ORGANIZZATIVA -->

                      <li *ngIf="!node.gerarchiaTo && showVoceMenuRuoloPersona()" role="menuitem">
                        <a [routerLink]="['/anagrafica/ruolopersona']"
                           [queryParams]="{ entorgGerarchiaSearchId: node.entity.getId(), dataRif: node.getDataRif(), back: '1'}"
                           class="dropdown-item" href="#">
                          <i class="fa fa-graduation-cap"></i> Gestione ruoli entità organizzativa
                        </a>
                      </li>

                      <!-- VISUALIZZA PERSONE ENTITA ORGANIZZATIVA -->

                      <li *ngIf="!node.gerarchiaTo && showVoceMenuPersona()" role="menuitem">
                        <a [routerLink]="['/anagrafica/persona']"
                           [queryParams]="{ entorgGerarchiaSearchId: node.entity.getId(), dataRif: node.getDataRif(), back: '1'}"
                           class="dropdown-item" href="#">
                          <i class="fa fa-eye"></i> Visualizza persone entità organizzativa
                        </a>
                      </li>

                      <!-- VISUALIZZA BOSS -->

                      <li *ngIf="!node.gerarchiaTo && showVoceMenuPersona()" role="menuitem">
                        <a (click)="openBossModal(node.entity)" class="dropdown-item" href="javascript:void(0)">
                          <i class="fa fa-user-circle"></i> Visualizza Responsabile Struttura
                        </a>
                      </li>                      
                    </ul>
                  </div>


                  <div dropdown placement="bottom right" *ngIf="showVoceMenuGerarchia()">
                    <button dropdownToggle type="button" class="btn btn-light dropdown-toggle no-caret">
                      <i class="fa fa-code-fork"></i>
                    </button>
                    <ul *dropdownMenu class="dropdown-menu dropdown-menu-right" role="menu">

                      <!-- MODIFICA RAMO -->
                      <li role="menuitem">
                        <a [routerLink]="['/anagrafica/gerarchia/edit/' + node.gerarchiaId]"
                           [queryParams]="{back: '1'}"
                           class="dropdown-item">
                          <i class="fa fa-edit"></i> Modifica ramo gerarchia
                        </a>
                        <a [routerLink]="['/anagrafica/gerarchia/editvalidita/' + node.gerarchiaId]"
                           [queryParams]="{back: '1'}"
                           class="dropdown-item" href="#">
                          <i class="fa fa-calendar"></i> Modifica validità ramo gerarchia
                        </a>
                      </li>

                      <!-- SPOSTA GERARCHIA -->

                      <li role="menuitem">
                        <a [routerLink]="['spostamento']"
                           [queryParams]="{ gerarchiaId: node.gerarchiaId, dataRif: node.getDataRif()}"
                           class="dropdown-item" href="#">
                          <i class="fa fa-arrows"></i> Sposta ramo in gerarchia
                        </a>
                      </li>

                    </ul>
                  </div>

                  <div dropdown placement="bottom right" *ngIf="showVoceMenuGerarchia()">
                    <button dropdownToggle type="button" class="btn btn-light dropdown-toggle no-caret">
                      <i class="fa fa-plus"></i>
                    </button>
                    <ul *dropdownMenu class="dropdown-menu dropdown-menu-right" role="menu">

                      <!-- AZIONI DIPARTIMENTO -->
                      <li *ngIf="node.entity.isDepartment()" role="menuitem">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.ISTITUTO_SEDE_PRINCIPALE,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          <i class="fa fa-plus"></i> Crea istituto con sede principale
                        </a>
                      </li>
                      <li role="menuitem" *ngIf="node.entity.isDepartment()">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.ISTITUTO,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          <i class="fa fa-plus"></i> Crea istituto
                        </a>
                      </li>

                      <!-- AZIONI ISTITUTO -->
                      <li *ngIf="node.entity.isInstitute()" role="menuitem">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.SEDE_PRINCIPALE,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          <i class="fa fa-plus"></i> Crea sede principale
                        </a>
                      </li>
                      <li role="menuitem" *ngIf="node.entity.isInstitute()">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.SEDE_SECONDARIA,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          <i class="fa fa-plus"></i> Crea sede secondaria
                        </a>
                      </li>

                      <!-- NUOVA ENTITA GENERICA -->
                      <li *ngIf="showAltraEntitaOrganizzativa()" role="menuitem">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.GENERALE,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          <i class="fa fa-plus"></i> Crea entita organizzativa
                        </a>
                      </li>

                      <li role="menuitem" >
                        <a [routerLink]="['entitaorganizzativa']"
                           [queryParams]="{wizardMode: wizardMode.ENTITA_ESISTENTE_IN_GERARCHIA,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          <i class="fa fa-link"></i> Associa entità esistente
                        </a>
                      </li>

                      <li *ngIf="node.entity.isLivelloPadreSedi()" rolse="menuitem" >
                        <a [routerLink]="['copia-associa']"
                          [queryParams]="{wizardMode: wizardMode.ENTITA_ESISTENTE_IN_GERARCHIA,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                          class="dropdown-item">
                          <i class="fa fa-copy"></i> Associa copiando da...
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>




                  <div *ngIf="hover && showForDelega && node.delegabile" class="btn-group float-right" [ngClass]="hoverClass()">
                          <button dropdownToggle type="button" class="btn btn-light dropdown-toggle no-caret"
                                  (click)="onEntitaOrganizzativaSelectEmit()">
                              <i class="fa fa-check" aria-hidden="true"></i>
                          </button>
                  </div>



















              </div>
            </div>

          </div>

        </div>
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
  `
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

  hover = false;

  constructor(protected ruoloPersonaService: RuoloPersonaService,
    protected modalService: BsModalService) {}

  // ---------------------------
  // Utils
  // ---------------------------

  public hoverClass() {
    return {
      'd-none': !this.hover
    };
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
