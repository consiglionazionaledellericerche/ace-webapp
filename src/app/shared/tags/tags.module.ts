import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ShowTextComponent} from './show-text.component';
import {LayoutTitleComponent} from './layout-title.component';

@NgModule({
  declarations: [
    ShowTextComponent,
    LayoutTitleComponent
  ],
  imports: [CommonModule],
  exports: [
    ShowTextComponent,
    LayoutTitleComponent
  ]
})
export class AceTagsModule {}
