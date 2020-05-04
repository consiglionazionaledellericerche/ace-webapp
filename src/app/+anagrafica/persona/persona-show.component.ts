import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Persona} from './persona.model';
import {PersonaService} from './persona.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
  selector: 'app-persona-show',
  templateUrl: './persona-show.component.html'
})
export class PersonaShowComponent extends CommonShowComponent<Persona> implements OnInit {

  entity: Persona;

  public constructor(protected service: PersonaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: Persona) {
    this.entity = entity;
  }

}
