import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {AssegnazioneRuoloPersonaService} from './assegnazioneruolopersona.service';
import {AssegnazioneRuoloPersona} from './assegnazioneruolopersona.model';
import {CommonEditComponent} from '../../common/common-edit.component';
import 'rxjs/add/observable/timer';
import {EntitaOrganizzativaService} from '../entitaorganizzativa/entitaorganizzativa.service';
import {PersonaService} from '../persona/persona.service';
import {RuoloService} from '../../+configurazione/ruolo/ruolo.service';
import {Ruolo} from '../../+configurazione/ruolo/ruolo.model';
import {Select2Template} from '../../common/select2-template';

@Component({
  selector: 'app-assegnazioneruolopersona-edit',
  template: `
    <!-- Header -->
    <app-edit-header-layout [entity]="entity" [translationPrefix]="'assegnazioneruolopersona'"></app-edit-header-layout>

    <!-- Form -->
    <form *ngIf="form" [formGroup]="form" (ngSubmit)="onSubmit()">

      <app-control-select-model
        [path]="personaService.getSelect2Mapping()"
        [appendText]="'*'"
        [placeholder]="'Seleziona persona'"
        [ttipAppend]="'required' | translate"
        formControlName="persona"
      >
      </app-control-select-model>

      <app-control-select-model
                [items]="ruoli"
                [appendText]="'*'"
                [ttipAppend]="'required' | translate"
                formControlName="ruolo"
      >
      </app-control-select-model>

      <app-control-select-model
                [path]="entitaOrganizzativaService.getSelect2Mapping()"
                [template]="entitaOrganizzativaSelect2"
                [appendText]="'*'"
                [placeholder]="'Seleziona entita organizzativa'"
                [ttipAppend]="'required' | translate"
                formControlName="entitaorganizzativa"
      >
      </app-control-select-model>

      <app-control-text formControlName="provvedimento"></app-control-text>

      <app-control-text formControlName="note"></app-control-text>

      <app-control-datepicker [label]="'iniziovalidita'" formControlName="iniziovalidita"></app-control-datepicker>

      <app-control-datepicker [label]="'finevalidita'" formControlName="finevalidita"></app-control-datepicker>

      <app-control-checkbox formControlName="admin" [label]="'admin'"></app-control-checkbox>

      <app-button-crud [valid]="form.valid" [backRoute]="getBack()" [entity]="entity" (delete)="onDelete()"></app-button-crud>

    </form>
  `
})
export class AssegnazioneRuoloPersonaEditComponent extends CommonEditComponent<AssegnazioneRuoloPersona> implements OnInit {

  public entity: AssegnazioneRuoloPersona;

  public ruoli: Ruolo[];

  public entitaOrganizzativaSelect2 = Select2Template.entitaOrganizzativa;

  public constructor(protected service: AssegnazioneRuoloPersonaService,
                     protected ruoloService: RuoloService,
                     protected personaService: PersonaService,
                     protected entitaOrganizzativaService: EntitaOrganizzativaService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: AssegnazioneRuoloPersona) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: AssegnazioneRuoloPersona) {
      this.ruoloService.getAll().subscribe( (result2) => {
        this.ruoli = result2;
          this.form = new FormGroup({
            id: new FormControl(id),
            persona: new FormControl(entity.persona),
            ruolo: new FormControl(entity.ruolo),
            entitaorganizzativa: new FormControl(entity.entitaOrganizzativa),
            note: new FormControl(entity.note),
            provvedimento: new FormControl(entity.provvedimento),
            admin: new FormControl(entity.admin),
            iniziovalidita: new FormControl(entity.getInizio()),
            finevalidita: new FormControl(entity.getFine()),
      });
    });
  }

  public buildCreateForm() {
      this.ruoloService.getAll().subscribe( (result2) => {
        this.ruoli = result2;
          this.form = new FormGroup({
            id: new FormControl(''),
            persona: new FormControl(null),
            ruolo: new FormControl(this.ruoli[0]),
            entitaorganizzativa: new FormControl(null),
            note: new FormControl(''),
            provvedimento: new FormControl(''),
            admin: new FormControl(false),
            iniziovalidita: new FormControl(''),
            finevalidita: new FormControl('')
      });
    });
  }

  public buildInstance(): AssegnazioneRuoloPersona {
    return new AssegnazioneRuoloPersona(this.form.value.id,
      this.form.value.persona,
      this.form.value.ruolo,
      this.form.value.entitaorganizzativa,
      this.form.value.note,
      this.form.value.provvedimento,
      this.form.value.admin,
      this.form.value.iniziovalidita,
      this.form.value.finevalidita
    );
  }

}
