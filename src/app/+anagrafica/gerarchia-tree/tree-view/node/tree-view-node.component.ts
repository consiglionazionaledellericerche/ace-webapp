import {Component, Input} from '@angular/core';
import {TreeViewNodeAce} from '../../tree-view-node-ace.model';
import {WizardMode} from '../../gerarchia-tree-wizard/wizard-mode.enum';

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
                                               [tree]="true"
                                               [expanded]="node.isExpanded()"
                                               [hasChildren]="node.getChildren().length > 0"
                                               (onClickIcon)="node.toggle()"></app-entitaorganizzativa-label>
              </div>
            </div>

            <div class="col-md-5" [ngClass]="hoverClass()">

              <div class="row">
                <div class="col-lg-6 d-none d-md-block">
                  <em class="mr-1"><small> in questa gerarchia <br> dal </small></em> {{ node.gerarchiaFrom | date: 'dd/MM/yyyy'}}
                  <div *ngIf="node.gerarchiaTo">
                    <br><em><small> al </small> </em> {{ node.gerarchiaTo | date: 'dd/MM/yyyy'}}
                  </div>
                </div>
                <div class="col-lg-6">

                  <div *ngIf="hover" class="btn-group float-right" dropdown placement="bottom right">
                    <button dropdownToggle type="button" class="btn btn-light dropdown-toggle">
                      Azioni <span class="caret"></span>
                    </button>

                    <ul *dropdownMenu class="dropdown-menu dropdown-menu-right" role="menu">

                      <!-- MODIFICA ENTITA ORGANIZZATIVA -->

                      <li role="menuitem">
                        <a [routerLink]="['/anagrafica/entitaorganizzativa/edit/' + node.entity.getId()]"
                           [queryParams]="{back: '1'}"
                           class="dropdown-item">
                          Modifica entità organizzativa
                        </a>
                      </li>

                      <li class="divider dropdown-divider"></li>

                      <!-- AZIONI DIPARTIMENTO -->

                      <li role="menuitem" *ngIf="node.entity.isDepartment()">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.ISTITUTO_SEDE_PRINCIPALE,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          Aggiungi istituto con sede principale
                        </a>
                      </li>
                      <li role="menuitem" *ngIf="node.entity.isDepartment()">
                        <a [routerLink]="['tree-wizard']"
                          [queryParams]="{wizardMode: wizardMode.ISTITUTO,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                          class="dropdown-item">
                            Aggiungi istituto
                        </a>
                      </li>

                      <!-- AZIONI ISTITUTO -->

                      <li role="menuitem" *ngIf="node.entity.isInstitute()">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.SEDE_PRINCIPALE,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          Aggiungi sede principale
                        </a>
                      </li>
                      <li role="menuitem" *ngIf="node.entity.isInstitute()">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.SEDE_SECONDARIA,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          Aggiungi sede secondaria
                        </a>
                      </li>

                      <li *ngIf="node.entity.isDepartment() || node.entity.isInstitute()" class="divider dropdown-divider"></li>


                      <!-- AZIONI RSU -->

                      <li role="menuitem" *ngIf="node.entity.isRsu()">
                        <a [routerLink]="['entitaorganizzativa']"
                           [queryParams]="{wizardMode: wizardMode.SEDE_IN_RSU,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          Aggiungi sede a RSU
                        </a>
                      </li>

                      <li *ngIf="node.entity.isDepartment() || node.entity.isInstitute()" class="divider dropdown-divider"></li>

                      <!-- NUOVA ENTITA GENERICA -->

                      <li role="menuitem">
                        <a [routerLink]="['tree-wizard']"
                           [queryParams]="{wizardMode: wizardMode.GENERALE,
                            gerarchiaId: node.gerarchiaId,
                            dataRif: node.getDataRif()}"
                           class="dropdown-item">
                          Aggiungi altra entita organizzativa
                        </a>
                      </li>

                      <!-- DISATTIVA GERARCHIA -->

                      <li class="divider dropdown-divider"></li>
                      <li role="menuitem">
                      <a class="dropdown-item disabled text-danger" href="#"> <i class="fa fa-trash"></i> Disattiva ramo gerarchia
                      </a>
                      </li>
                    </ul>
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
          ></app-ng-tree-view-node>
        </div>
      </div>
    `
})
export class TreeViewNodeComponent {

    @Input() node: TreeViewNodeAce;

    @Input() focusId;

    wizardMode = WizardMode;

    hover = false;

    constructor() {}

    public hoverClass() {
      return {
        'd-none': !this.hover
      };
    }

}
