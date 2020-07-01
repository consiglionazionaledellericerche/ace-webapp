import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {RuoloPersona} from './ruolopersona.model';
import {RuoloPersonaService} from './ruolopersona.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {Select2Template} from '../../common/template/select2-template';
import {Attachment} from '../../common/model/attachment.model';
import {FormControl, FormGroup} from '@angular/forms';
import {Permission} from '../../common/model/permission.enum';
import {EntitaOrganizzativa} from '../entitaorganizzativa/entitaorganizzativa.model';

@Component({
  selector: 'app-ruolopersona-show',
  template:
    `

    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'ruolopersona'"></app-layout-title>

      <app-show-text [label]="'persona'" [value]="entity.persona.getLabel()"></app-show-text>

      <app-show-item [label]="'ruolo'" [template]="ruoloTemplate" [item]="entity.ruolo"></app-show-item>

      <app-show-text *ngIf="entity.entitaOrganizzativa"
                     [label]="'entitaorganizzativa'" [value]="entity.entitaOrganizzativa.getLabel()"></app-show-text>

      <app-show-text [label]="'indennita'" [value]="entity.indennita"></app-show-text>

      <app-show-text [label]="'importoIndennita'" [value]="entity.importoIndennita"></app-show-text>

      <app-show-text [label]="'provvedimento'" [value]="entity.provvedimento"></app-show-text>

      <app-show-text [label]="'note'" [value]="entity.note"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'admin'" [value]="entity.admin"></app-show-text>

      <app-attachment-list [entity]="entity" [attachments]="attachments" [attachmentForm]="attachmentForm" [uploadEnabled]="uploadEnabled"
        (attachmentFormSubmit)="onAttachmentSubmit()"
        (attachmentDelete)="onAttachmentDelete($event)">
      </app-attachment-list>

      <app-buttons-layout>
        <app-button-back [route]="'../..'" [queryparams]="getQueryParamsBack()"></app-button-back>
      </app-buttons-layout>
    </div>
  `
})
export class RuoloPersonaShowComponent extends CommonShowComponent<RuoloPersona> implements OnInit {

  entity: RuoloPersona;

  attachmentForm: FormGroup;

  attachments: Attachment[];

  uploadEnabled: boolean;
  
  public entorgGerarchiaSearch: EntitaOrganizzativa;
  public entorgGerarchiaSearchId: number;
  public back;

  public ruoloTemplate = Select2Template.ruolo;

  public constructor(protected service: RuoloPersonaService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: RuoloPersona) {
    this.entity = entity;
  }

  public onEntityFetch() {
    this.route.queryParams.subscribe((queryParams) => {
      this.entorgGerarchiaSearchId = queryParams['entorgGerarchiaSearchId'];
      this.back = queryParams['back'];
    });
    if (this.entity) {
      this.service.getFiles(this.entity).subscribe(files => {
        this.attachments = files;
      });

      this.attachmentForm = new FormGroup({
          file: new FormControl(null),
          descr: new FormControl(null)
        }
      );
      this.uploadEnabled = this.entity.hasPermission(Permission.UPDATE);
    }
  }

  public onAttachmentSubmit() {
    this.service.postFile(this.entity, this.attachmentForm.value.file, this.attachmentForm.value.descr).subscribe( (result) => {
      this.service.getFiles(this.entity).subscribe(files => {
        this.attachments = files;
      });
    });
  }

  public onAttachmentDelete(key: string) {
    this.service.deleteFile(key).subscribe((result) => {
      this.service.getFiles(this.entity).subscribe(files => {
        this.attachments = files;
      });
    });
  }

  private getQueryParamsBack() {
    if (this.entorgGerarchiaSearchId)
      return { 'entorgGerarchiaSearchId': this.entorgGerarchiaSearchId, 
               'back': 1};
    return {};
  }
}
