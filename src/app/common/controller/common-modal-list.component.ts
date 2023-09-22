
import {CommonService} from './common.service';
import {Base} from '../model/base.model';
import {ActivatedRoute} from '@angular/router';
import { ChangeDetectorRef, OnInit, Directive } from '@angular/core';

import {NavigationService} from '../../core/navigation.service';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { CommonListComponent } from './common-list.component';
import { ApiMessageService } from '../../core/api-message.service';

@Directive()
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

  public openCreateModal(entity) {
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
      this.onCloseCreateModal(this.modalRef.content.entity);
    });
  }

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
      this.onCloseEditModal(this.modalRef.content.entity, this.modalRef.content.operazioneSuccess);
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

  public onCloseCreateModal(entity) {
    if (entity!=undefined && entity!=null) {
      this.getItems().splice(this.getItems().length, 0, this.initializeItem(entity));
      this.count = this.count + 1;
      this.changeDetector.detectChanges();
    }
  };

  public onCloseEditModal(entity, operazioneSuccess) {
    if (operazioneSuccess=="EDIT" || operazioneSuccess=="DELETE") {
      let index = this.getItems().indexOf(this.getItems().filter( item => item.getId() == entity.id)[0]);
      if (operazioneSuccess=="EDIT")
        this.getItems().splice(index, 1, this.initializeItem(entity));
      else if (operazioneSuccess=="DELETE")
        this.getItems().splice(index, 1);
      this.changeDetector.detectChanges();
    }
  };

  public initializeItem(entity) {
    return entity;
  }
}
