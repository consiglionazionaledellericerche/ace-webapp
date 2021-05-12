import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {Ruolo} from '../../+configurazione/ruolo/ruolo.model';
import {NavigationService} from '../../core/navigation.service';
import {RuoloUtente} from '../../+configurazione/ruoloutente/ruoloutente.model';
import {RuoloUtenteService} from '../../+configurazione/ruoloutente/ruoloutente.service';
import {AuthService} from '../../auth/auth.service';
import { JsonBaseBuilder } from '../../common/builder/json-base-builder';
import { Select2Template } from '../../common/template/select2-template';
import { PersonaService } from '../persona/persona.service';
import { GerarchiaTreeService } from '../gerarchia-tree/gerarchia-tree.service';
import { TreeView } from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import { DelegaService } from './delega.service';
import { UtenteService } from '../../+configurazione/utente/utente.service';
import { CommonEditComponent } from '../../common/controller/common-edit.component';
import { Observable } from 'rxjs';
import { Delega } from './delega.model';

@Component({
  selector: 'app-createdelega',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
      `
      <!-- Breadcrumbs -->
      <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

      <!-- Title -->
      <app-layout-title [title]="'deleghe'"></app-layout-title>

      <div *ngIf="ruolo" class="alert alert-info" role="alert">
          Crea una nuova delega.
      </div>

      <div *ngIf="!ruolo && form">
          <div class="alert alert-info" role="alert">
              In questo momento l'utente collegato non dispone di alcun ruolo delegabile.
          </div>
          <app-button-back [route]="getBack()"></app-button-back>
      </div>



      <!-- Form -->
      <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

          <app-control-select-model
                  [items]="ruoli"
                  [appendText]="'*'"
                  [ttipAppend]="'required' | translate"
                  formControlName="ruolo"
          >
          </app-control-select-model>

          <app-control-select-model
                  [path]="personaService.getSelect2Mapping()"
                  [baseBuilder]="personaBuilder"
                  [template]="personaSelect2"
                  [appendText]="'*'"
                  [placeholder]="'Seleziona persona'"
                  [ttipAppend]="'required' | translate"
                  formControlName="persona"
          >
          </app-control-select-model>

          <app-control-checkbox formControlName="assegnatoGlobalmente" [label]="'Assegnato Globalmente'"></app-control-checkbox>

          <div class="container" *ngIf="entitaOrganizzativa && !form.value.assegnatoGlobalmente">
              <div class="row mb-2">
                  <div class="col-2">
                      <span class="float-right mr-3">Target</span>
                  </div>
                  <div class="col-10 pl-0">
                      <ul class="list-group">
                          <li class="list-group-item mr-3">
                              <app-entitaorganizzativa-label *ngIf="entitaOrganizzativa"
                                                             [entity]="entitaOrganizzativa"></app-entitaorganizzativa-label>
                          </li>
                          <div *ngIf="entitaOrganizzativa" class="container">
                              <button class="btn btn-info float-right"
                                      (click)="resetEntitaOrganizzativa()"
                              >Cambia</button>
                          </div>
                      </ul>
                  </div>
              </div>
          </div>

          <div *ngIf="tree && !form.value.assegnatoGlobalmente && !entitaOrganizzativa">
              <div class="row mb-2">
                  <div class="col-2">
                  </div>
                  <div class="col-10 pl-0">
                      <ul class="list-group mr-3 ml-4">
                          <li class="list-group-item mr-3">
                              <div class="alert alert-info" role="alert">
                                  Seleziona l'entita organizzativa su cui delegare il ruolo selezionato a partire dalle seguenti gerarchie.
                              </div>
                              <div *ngIf="tree.getNodes().length > 0">
                                  <app-ng-tree-view [tree]="tree"
                                                    [showAction]="false"
                                                    [showWarning]="false"
                                                    [showDates]="false"
                                                    [showForDelega]="true"
                                                    (onEntitaOrganizzativaSelect)="onEntitaOrganizzativaSelect($event)"
                                  ></app-ng-tree-view>
                              </div>
                              <div *ngIf="tree.getNodes().length === 0">
                                  <em>Non esiste alcuna entità organizzativa su cui poter delegare il ruolo selezionato.</em>
                              </div>


                          </li>
                      </ul>
                  </div>
              </div>
          </div>

          <app-control-datepicker [label]="'inizioValidita'" formControlName="inizioValidita"></app-control-datepicker>

          <app-control-datepicker formControlName="fineValidita"></app-control-datepicker>

          <app-control-checkbox formControlName="delega" [label]="'Delegabile a sua volta'"></app-control-checkbox>

          <app-button-crud [valid]="formIsValid()" [backRoute]="getBack()"></app-button-crud>

      </form>



  `
})
export class DelegaEditComponent extends CommonEditComponent<Delega> implements OnInit {

  public personaBuilder = JsonBaseBuilder.jsonToPersona;
  public personaSelect2 = Select2Template.persona;

  public form: FormGroup;

  public items: RuoloUtente[] = [];
  public ruoli: Ruolo[];
  public ruolo: Ruolo;
  // public utenteDelegato: Utente;

  public utenteId = null;

  tree: TreeView;

  entitaOrganizzativa = null;

  public constructor(public ruoloUtenteService: RuoloUtenteService,
                     private gerarchiaTreeService: GerarchiaTreeService,
                     protected service: DelegaService,
                     protected personaService: PersonaService,
                     protected route: ActivatedRoute,
                     protected router: Router,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService,
                     protected utenteService: UtenteService,
                     protected authService: AuthService) {
    super(service, router, route);
  }

  public updateTree() {
    this.gerarchiaTreeService.gerarchieTargetDelega(this.utenteId, this.ruolo.getId()).subscribe(tree => {
      this.tree = tree;
      this.changeDetector.detectChanges();
    });
  }

  public onEntitaOrganizzativaSelect(event) {
    this.entitaOrganizzativa = event;
    this.changeDetector.detectChanges();
  }

  resetEntitaOrganizzativa() {
    this.entitaOrganizzativa = null;
    this.changeDetector.detectChanges();
  }

  public formIsValid() {
    return this.form.valid;
  }

  public setEntity(entity: Delega) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Delega) {
    // TODO: capire se serve
    return null;
  }

  public buildCreateForm() {
    const username = this.authService.getUser().username;
    this.service.ruoliDelegabili(username).subscribe((items) => {
      this.utenteService.byUsername(this.authService.getToken().user.username).subscribe(utente => {
        this.utenteId = utente.getId();
        this.ruoli = items;
        this.ruolo = this.ruoli[0];
        this.form = new FormGroup({
          persona: new FormControl(null,  [Validators.required]),
          ruolo: new FormControl(this.ruolo),
          assegnatoGlobalmente: new FormControl(false),
          entitaorganizzativa: new FormControl(null),
          note: new FormControl(''),
          provvedimento: new FormControl(''),
          attivo: new FormControl(true),
          delega: new FormControl(false),
          inizioValidita: new FormControl(''),
          fineValidita: new FormControl('')
        });

        this.form.valueChanges.subscribe(val => {
          // quando cambia il ruolo si deve rivalutare l'albero
          if (val.ruolo.id !== this.ruolo.getId()) {
            this.ruolo = val.ruolo;
            this.entitaOrganizzativa = null;
            this.updateTree();
            return;
          }
          // // quando cambia la persona si deve fetchare il suo utente
          // if ((!this.utenteDelegato && val.persona && val.persona.username)
          //   || (val.persona && val.persona.username && val.persona.username !== this.utenteDelegato.username) ) {
          //   // update utente delegato
          //   this.utenteService.byUsername(val.persona.username).subscribe(u => {
          //     this.utenteDelegato = u;
          //   });
          //   return;
          // }

        });

        this.updateTree();
      });

    });
  }

  public buildInstance(): Delega {

    const delega = new Delega(this.form.value.id,
      this.form.value.persona.utente,
      this.form.value.ruolo,
      this.entitaOrganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.attivo,
      this.form.value.delega,
      this.form.value.inizioValidita,
      this.form.value.fineValidita,
      null,
      null,
      null,
      null,
      null
      );
    delega['utenteDelegante'] = this.utenteId;
    return delega;
  }

  public saveCall(entity): Observable<RuoloUtente> {
    return this.ruoloUtenteService.postEntity('/delega', entity);
  }


}
