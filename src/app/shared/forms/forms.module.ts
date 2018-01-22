import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {I18n} from './i18n/i18n.service';
import {FormTemplateTextComponent} from './reactive/form-template-text.component';
import {FormTemplateDatepickerComponent} from './reactive/form-template-datepicker.component';
import {BsDatepickerModule} from 'ngx-bootstrap/datepicker';
import {BsDropdownModule} from 'ngx-bootstrap/dropdown';
import {CollapseModule} from 'ngx-bootstrap/collapse';
import {TranslateModule} from '@ngx-translate/core';
import {ButtonCreateComponent} from './buttons/button-create.component';
import {ButtonCancelComponent} from './buttons/button-cancel.component';
import {ButtonsComponent} from './buttons/buttons.component';
import {RouterModule} from '@angular/router';
import {FormTemplateSelectModelComponent} from './reactive/form-template-select-model.component';
import {FormLayoutComponent} from './reactive/form-layout.component';

@NgModule({
  declarations: [
    FormLayoutComponent,

    FormTemplateTextComponent,
    FormTemplateDatepickerComponent,
    FormTemplateSelectModelComponent,
    ButtonCreateComponent,
    ButtonCancelComponent,
    ButtonsComponent
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    RouterModule,
    TranslateModule.forChild(),
    BsDatepickerModule.forRoot(),
    BsDropdownModule.forRoot(),
    CollapseModule.forRoot()
  ],
  exports: [
    FormTemplateTextComponent,
    FormTemplateDatepickerComponent,
    FormTemplateSelectModelComponent,
    ButtonCreateComponent,
    ButtonCancelComponent,
    ButtonsComponent,
    BsDatepickerModule,
    BsDropdownModule,
    CollapseModule
  ],
  providers: [
    I18n
    // {provide: NgbDatepickerI18n, useClass: CustomDatepickerI18n},
    // {provide: NgbDateParserFormatter, useClass: NgbDateItParserFormatter}
  ]
})
export class AceFormsModule {}
