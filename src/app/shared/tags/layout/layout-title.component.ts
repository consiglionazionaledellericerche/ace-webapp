import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-layout-title',
  template: `
      <h3>{{ title | translate}} {{ subTitle | translate }}</h3>
      <!--<nav aria-label="breadcrumb">-->
          <!--<ol class="breadcrumb bg-light">-->
              <!--<li class="breadcrumb-item"><a href="#">Home</a></li>-->
              <!--<li class="breadcrumb-item"><a href="#">Configurazione</a></li>-->
              <!--<li class="breadcrumb-item active" aria-current="page">Ruoli</li>-->
          <!--</ol>-->
      <!--</nav>-->
      <hr  class="pb-2">`
})
export class LayoutTitleComponent {

  @Input() title = 'Please set a title';

  @Input() subTitle = '';

}

