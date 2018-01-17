import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ShowTextComponent} from './show-text.component';
import {LayoutTitleComponent} from './layout-title.component';
import {TranslateModule} from '@ngx-translate/core';
import {RouterModule} from '@angular/router';

@NgModule({
  declarations: [
    ShowTextComponent,
    LayoutTitleComponent
  ],
  imports: [CommonModule, TranslateModule.forChild(), RouterModule],
  exports: [
    ShowTextComponent,
    LayoutTitleComponent,
    TranslateModule
  ]
})
export class AceTagsModule {}
