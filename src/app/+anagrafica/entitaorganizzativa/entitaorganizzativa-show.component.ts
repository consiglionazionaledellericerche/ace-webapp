import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {EntitaOrganizzativa} from './entitaorganizzativa.model';
import {EntitaOrganizzativaService} from './entitaorganizzativa.service';
import {CommonShowComponent} from '../../common/controller/common-show.component';
import {GerarchiaTreeService} from '../gerarchia-tree/gerarchia-tree.service';
import {TreeView} from '../gerarchia-tree/tree-view/model/tree-view-default.model';
import {FormControl, FormGroup} from '@angular/forms';
import {Attachment} from '../../common/model/attachment.model';
import {GerarchiaTreeComponent} from '../gerarchia-tree/gerarchia-tree.component';

@Component({
  selector: 'app-entitaorganizzativa-show',
  template:
      `
    <!-- Breadcrumbs -->
    <app-layout-breadcrumbs [breadcrumbs]="getBreadcrumbs()"></app-layout-breadcrumbs>

    <app-layout-wait [loaded]="isLoaded()"></app-layout-wait>
    <div *ngIf="isLoaded()">

      <app-layout-title [title]="'entitaorganizzativa.show'"></app-layout-title>

      <hr>

      <app-show-text [label]="'denominazione'" [value]="entity.denominazione"></app-show-text>

      <app-show-text [label]="'denominazioneBreve'" [value]="entity.denominazioneBreve"></app-show-text>

      <app-show-text [label]="'sigla'" [value]="entity.sigla"></app-show-text>

      <app-show-text [label]="'idnsip'" [value]="entity.idnsip"></app-show-text>

      <app-show-text [label]="'cdsuo'" [value]="entity.cdsuo"></app-show-text>

      <app-show-enum [label]="'carattere'" [enumerate]="entity.carattere"></app-show-enum>

      <app-show-text [label]="'tipoentitaorganizzativa'" [value]="entity.tipo.getLabel()"></app-show-text>

      <app-show-text [label]="'indirizzoPrincipale'" [value]="entity.getLabelIndirizzoPrincipale()"></app-show-text>

      <app-show-text [label]="'inizioValidita'" [value]="entity.inizioValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <app-show-text [label]="'fineValidita'" [value]="entity.fineValidita | date: 'dd/MM/yyyy'"></app-show-text>

      <hr>

      <app-show-text [label]="'email'" [value]="entity.email"></app-show-text>
      <app-show-text [label]="'pec'" [value]="entity.pec"></app-show-text>
      <app-show-text [label]="'sitoweb'" [value]="entity.sitoweb"></app-show-text>
      <app-show-text [label]="'telefono'" [value]="entity.telefono"></app-show-text>
      <app-show-text [label]="'telefono2'" [value]="entity.telefono2"></app-show-text>
      <app-show-text [label]="'telefono3'" [value]="entity.telefono3"></app-show-text>
      <app-show-text [label]="'fax'" [value]="entity.fax"></app-show-text>

      <hr>

      <app-attachment-list [entity]="entity" [attachments]="attachments" [attachmentForm]="attachmentForm"
                           (attachmentFormSubmit)="onAttachmentSubmit()"
                           (attachmentDelete)="onAttachmentDelete($event)"
      ></app-attachment-list>

      <app-buttons-layout>
        <app-button-back [queryparams]="{ 'ref': showBackFragment()}" [route]="getBack()"></app-button-back>
      </app-buttons-layout>

      <div class="card" *ngIf="trees">
        <div class="card-body">
          <h5 class="card-title"><i class="fa fa-info-circle" aria-hidden="true"></i> Info</h5>

          <app-entitaorganizzativa-show-trees [trees]="trees"></app-entitaorganizzativa-show-trees>
        </div>
      </div>

    </div>
  `
})
export class EntitaOrganizzativaShowComponent extends CommonShowComponent<EntitaOrganizzativa> implements OnInit {

  entity: EntitaOrganizzativa;

  attachmentForm: FormGroup;

  attachments: Attachment[];

  public back;

  public dataRif;

  public trees: TreeView[];

  public constructor(protected service: EntitaOrganizzativaService,
                     protected gerarchiaTreeService: GerarchiaTreeService,
                     protected route: ActivatedRoute) {
    super(service, route);
  }

  public setEntity(entity: EntitaOrganizzativa) {
    this.entity = entity;
  }

  public isLoaded() {
    return this.trees && super.isLoaded();
  }

  public onEntityFetch() {
    if (this.entity) {
      this.gerarchiaTreeService.treesByEntitaOrganizzativa(this.entity, new Date(), null).subscribe(trees => {
        this.trees = trees;
      });

      this.service.getFiles(this.entity).subscribe(files => {
        this.attachments = files;
      });

      this.attachmentForm = new FormGroup({
          file: new FormControl(null),
          descr: new FormControl(null)
        }
      );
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

  public parseQueryParams(params) {
    this.dataRif = params['dataRif'];
    this.back = +params['back'];
  }

  public showBackRoute() {
    return GerarchiaTreeComponent.handleBackRoute(this.back);
  }

  public showBackFragment() {
    return GerarchiaTreeComponent.handleBackFragment(this.back, this.entity);
  }

}
