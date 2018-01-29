import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AceTagsModule} from './tags/tags.module';
import {TranslateModule} from '@ngx-translate/core';
import {CapitalizeFirstPipe} from './pipes/capitalizefirst.pipe';
import {GenderPipe} from './pipes/gender.pipe';

@NgModule({
  declarations: [
    // DropdownDirective
    CapitalizeFirstPipe,
    GenderPipe
  ],
  imports: [
    AceTagsModule,
    TranslateModule.forChild()
  ],
  exports: [
    CommonModule,
    AceTagsModule,
    // DropdownDirective
    CapitalizeFirstPipe,
    GenderPipe
  ],
  providers: [
  ]
})
export class SharedModule {}
