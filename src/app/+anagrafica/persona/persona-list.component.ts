import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Persona} from './persona.model';
import {PersonaService} from './persona.service';
import {ActivatedRoute} from '@angular/router';
import {FormControl, FormGroup} from '@angular/forms';
import {CommonListComponent} from '../../common/controller/common-list.component';
import {NavigationService} from '../../core/navigation.service';

@Component({
  selector: 'app-persona',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './persona-list.component.html'
})
export class PersonaListComponent extends CommonListComponent<Persona> implements OnInit {

  public items: Persona[] = [];

  public constructor(public service: PersonaService,
                     protected route: ActivatedRoute,
                     protected changeDetector: ChangeDetectorRef,
                     protected navigationService: NavigationService) {
    super(service, route, changeDetector, navigationService);
  }

  public setItems(items: Persona[]) {
    this.items = items;
  }

  public buildFilterForm(): FormGroup {
    return new FormGroup({
      term: new FormControl(''),
      data: new FormControl()
    });
  }

}
