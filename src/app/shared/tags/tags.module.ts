import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ShowTextComponent} from './show-text.component';
import {LayoutTitleComponent} from './layout-title.component';
import {TranslateModule} from '@ngx-translate/core';
import {ButtonCancelComponent} from './buttons/button-cancel.component';
import {RouterModule} from '@angular/router';
import {ButtonCreateComponent} from './buttons/button-create.component';

@NgModule({
  declarations: [
    ShowTextComponent,
    LayoutTitleComponent,
    ButtonCancelComponent,
    ButtonCreateComponent
  ],
  imports: [CommonModule, TranslateModule.forChild(), RouterModule],
  exports: [
    ShowTextComponent,
    LayoutTitleComponent,
    ButtonCancelComponent,
    ButtonCreateComponent,
    TranslateModule
  ]
})
export class AceTagsModule {}
