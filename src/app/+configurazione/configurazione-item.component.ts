import {Component, Input} from '@angular/core';

@Component({
    selector: 'app-configurazione-item',
    template: `
              <div class="card">
                  <div class="card-body">
                      <div class="float-start">
                          <h5 class="card-title"><i class="fa fa-{{ icon }}" aria-hidden="true"></i> {{ label | translate }}</h5>
                          <p class="card-text">{{ 'presents' | translate }}
                              <a [routerLink]="route">{{ count }} {{ label | translate | lowercase }}</a>.
                          </p>
                          <ng-content></ng-content>
                      </div>
                  </div>
              </div>
  `,
    standalone: false
})
export class ConfigurazioneItemComponent {

  @Input() count: number;

  @Input() route: string;

  @Input() label: string;

  @Input() icon: string;

}
