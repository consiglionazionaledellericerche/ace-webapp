import {of as observableOf, Observable} from 'rxjs';
import {telefonoValidator} from '../../common/validation/telefono.validator';
import {switchMap} from 'rxjs/operators';

import {Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonEditComponent} from '../../common/controller/common-edit.component';

import {PersonaService} from '../persona/persona.service';
import {Persona} from '../persona/persona.model';
import {Genere} from './genere.enum';
import {TipoContratto} from './tipocontratto.enum';

import { AttributoService } from '../../+configurazione/attributo/attributo.service';
import { AttributoEntity } from '../../common/model/attributoentity.model';
import { FormTemplateValoreAttributiComponent } from '../../shared/tags/forms/form-template-valore-attributi.component';
import { ValoreAttributo } from '../../common/model/valoreattributo.model';

@Component({
    selector: 'app-persona-edit',
    templateUrl: './persona-edit.component.html',
    standalone: false
})
export class PersonaEditComponent extends CommonEditComponent<Persona> implements OnInit {

  public telefonoValidator = telefonoValidator;


  public entity: Persona;

  public generi = Genere.values();

  public tipiContratto = TipoContratto.values();

  public attributoTelefonoUfficio: AttributoEntity;

  @ViewChild('attributiTelefonoUfficio') attributiTelefonoUfficio: FormTemplateValoreAttributiComponent;

  public constructor(protected service: PersonaService,
                     protected attributoService: AttributoService,
                     protected router: Router,
                     protected route: ActivatedRoute) {
    super(service, router, route);
  }

  public setEntity(entity: Persona) {
    this.entity = entity;
  }

  public buildUpdateForm(id: number, entity: Persona) {
          this.form = new FormGroup({
            id: new FormControl(id),
            nome: new FormControl(entity.nome, [Validators.required]),
            cognome: new FormControl(entity.cognome, [Validators.required]),
            matricola: new FormControl(entity.matricola),
            sesso: new FormControl(entity.sesso),
            dataNascita: new FormControl(entity.dataNascita),
            codiceFiscale: new FormControl(entity.codiceFiscale),
            username: new FormControl(entity.username),
            telefonoUfficio: new FormControl(entity.telefonoUfficio, [telefonoValidator]),
            tipoContratto: new FormControl(entity.tipoContratto),
            contratto: new FormControl(entity.contratto),
            livello: new FormControl(entity.livello),
            profilo: new FormControl(entity.profilo),
            dipendente: new FormControl(entity.dipendente)
          });
  }

  public buildCreateForm() {
          this.form = new FormGroup({
            id: new FormControl(null),
            nome: new FormControl(null, [Validators.required]),
            cognome: new FormControl(null, [Validators.required]),
            matricola: new FormControl(null),
            sesso: new FormControl(null),
            dataNascita: new FormControl(null),
            codiceFiscale: new FormControl(null),
            username: new FormControl(null),
            telefonoUfficio: new FormControl(null, [telefonoValidator]),
            tipoContratto: new FormControl(null),
            contratto: new FormControl(null),
            livello: new FormControl(null),
            profilo: new FormControl(null),
            dipendente: new FormControl(false)
          });
  }

  public buildInstance(): Persona {
    const instance = new Persona(
      this.form.value.id,
      this.form.value.nome,
      this.form.value.cognome,
      this.form.value.matricola,
      this.form.value.sesso,
      this.form.value.dataNascita,
      this.form.value.codiceFiscale,
      this.form.value.username,
      null,
      null,
      null,
      this.form.value.tipoContratto,
      this.form.value.contratto,
      this.form.value.livello,
      this.form.value.profilo,
      null,
      this.form.value.dipendente,
      null,
      null,
      null,
      this.form.value.telefonoUfficio
    );
    const valoreAttributos: ValoreAttributo[] = [];
    this.form.value['telefonoUfficios'].forEach(value => {
      valoreAttributos.push(new ValoreAttributo(
          undefined,
          this.attributoTelefonoUfficio,
          value
        )
      );
    });
    instance['valoreAttributoWebDtos'] = valoreAttributos;
    return instance;
  }

  public beforeFormCreation(): Observable<any> {
    return this.attributoService.get('telefonoufficio', 'persona').pipe(switchMap(
      (attributo) => {
        this.attributoTelefonoUfficio = attributo;
        return observableOf(null);
      }));
  }

  public addTelefonoUfficioItem(event) {
    let valoreAttributo = new ValoreAttributo(
      undefined,
      this.attributoTelefonoUfficio,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined
    );
    this.attributiTelefonoUfficio.addItem(valoreAttributo);
  }
}
