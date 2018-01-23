import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AceTagsModule} from './tags/tags.module';
import {TranslateModule} from '@ngx-translate/core';

@NgModule({
  declarations: [
    // DropdownDirective
  ],
  imports: [
    AceTagsModule,
    TranslateModule.forChild()
  ],
  exports: [
    CommonModule,
    AceTagsModule,
    // DropdownDirective
  ],
  providers: [
  ]
})
export class SharedModule {}
