import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {SiperRecapito} from './siper-recapito.model';
import {SiperRecapitoService} from './siper-recapito.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';

@Component({
    selector: 'app-siper-recapito-show',
    templateUrl: './siper-recapito-show.component.html',
    standalone: false
})
export class SiperRecapitoShowComponent extends CommonShowComponent<SiperRecapito> implements OnInit {

  entity: SiperRecapito;

  public constructor(protected service: SiperRecapitoService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: SiperRecapito) {
    this.entity = entity;
  }

}
