
import {CommonService} from './common.service';
import {Base} from '../model/base.model';
import {ActivatedRoute} from '@angular/router';
import {ChangeDetectorRef, OnInit} from '@angular/core';

import {NavigationService} from '../../core/navigation.service';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { CommonListComponent } from './common-list.component';
import { ApiMessageService } from '../../core/api-message.service';

export abstract class CommonModalListComponent<T extends Base> extends CommonListComponent<T> implements OnInit {

  modalRef: BsModalRef;

  // -------------------------------
  // Costruttore
  // -------------------------------

  public constructor(protected service: CommonService<T>,
    protected route: ActivatedRoute,
    protected changeDetector: ChangeDetectorRef,
    protected navigationService: NavigationService,
    protected modalService: BsModalService,
    protected apiMessageService: ApiMessageService) {
      super(service, route, changeDetector, navigationService, apiMessageService);
  }

  public abstract getEditComponent();

  public abstract getShowComponent();

  public openEditModal(entity) {
    const config: ModalOptions = {
      class: 'modal-dialog-centered modal-lg',
      backdrop: 'static',
      initialState: {
        entity: entity,
        isModal: true,
        id: entity ? entity.getId() : undefined
      }
    } 
    this.modalRef = this.modalService.show(this.getEditComponent(), config);
    let newSubscriber = this.modalService.onHide.subscribe(r=>{
      newSubscriber.unsubscribe();
      this.onCloseEditModal(this.modalRef.content.entity);
    });
  }

  public openShowModal(entity) {
    const config: ModalOptions = {
      class: 'modal-dialog-centered modal-lg',
      backdrop: 'static',
      initialState: {
        entity: entity,
        isModal: true,
        id: entity.getId()
      }
    } 
    this.modalRef = this.modalService.show(this.getShowComponent(), config);
  }

  public onCloseEditModal(entity) {
    let index = this.getItems().indexOf(this.getItems().filter( item => item.getId() == entity.id)[0]);
    this.getItems().splice(index, 1, this.initializeItem(entity));
    this.changeDetector.detectChanges();
  };

  public initializeItem(entity) {
    return entity;
  }
}
