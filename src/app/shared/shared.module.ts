import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AceTagsModule} from './tags/tags.module';
import {AceFormsModule} from './forms/forms.module';

@NgModule({
  declarations: [
    // DropdownDirective
  ],
  imports: [
    AceTagsModule,
    AceFormsModule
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
