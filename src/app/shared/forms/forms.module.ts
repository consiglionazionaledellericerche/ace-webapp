import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {DatepickerComponent} from './datepicker.component';
import {TypeaheadComponent} from './typeahead.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  NgbDateParserFormatter,
  NgbDatepickerI18n,
  NgbModule
} from '@ng-bootstrap/ng-bootstrap';
import {CustomDatepickerI18n} from './helpers/datepicker-i18n';
import {NgbDateItParserFormatter} from './helpers/ngb-date-it-parser-formatter';
import {I18n} from './i18n/i18n.service';
import {FormTemplateTextComponent} from './reactive/form-template-text.component';
import {FormTemplateDatepickerComponent} from './reactive/form-template-datepicker.component';

@NgModule({
  declarations: [
    DatepickerComponent,
    TypeaheadComponent,
    FormTemplateTextComponent,
    FormTemplateDatepickerComponent
  ],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    NgbModule.forRoot()],
  exports: [
    DatepickerComponent,
    TypeaheadComponent,
    FormTemplateTextComponent,
    FormTemplateDatepickerComponent,
    NgbModule
  ],
  providers: [
    I18n,
    {provide: NgbDatepickerI18n, useClass: CustomDatepickerI18n},
    {provide: NgbDateParserFormatter, useClass: NgbDateItParserFormatter}
  ]
})
export class AceFormsModule {}
