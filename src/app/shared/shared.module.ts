import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AceTagsModule} from './tags/tags.module';
import {AceFormsModule} from './forms/forms.module';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {HttpClient} from '@angular/common/http';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {RouterModule} from '@angular/router';


@NgModule({
  declarations: [
    // DropdownDirective
  ],
  imports: [
    AceTagsModule,
    AceFormsModule,
    TranslateModule.forChild()

  ],
  exports: [
    CommonModule,
    AceTagsModule,
    AceFormsModule
    // DropdownDirective
  ],
  providers: [
  ]
})
export class SharedModule {}
