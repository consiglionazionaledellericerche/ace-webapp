import { Component, EventEmitter, HostListener, Input, Output, inject, signal } from '@angular/core';
import { PushNotificationService } from '../core/push/push-notification.service';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { User } from '../auth/model/user.model';

/**
 * Pannello laterale dell'utente (offcanvas Bootstrap Italia), come in Selezioni online:
 * dati dell'utenza, guida, segnalazione all'HelpDesk e uscita.
 */
@Component({
  selector: 'app-user-panel',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  template: `
    @if (open) {
      <div class="offcanvas-backdrop fade show" (click)="close.emit()"></div>
    }
    <aside class="offcanvas offcanvas-end user-panel" [class.show]="open" tabindex="-1" role="dialog"
           aria-modal="true" [attr.aria-hidden]="!open" [attr.aria-label]="'layout.user_panel' | translate">
      @if (user) {
        <div class="offcanvas-header border-bottom">
          <span class="user-panel-avatar me-3" aria-hidden="true">{{ initials() }}</span>
          <h2 class="h4 mb-0 flex-grow-1 text-truncate">{{ user.firstName }} {{ user.lastName }}</h2>
          <button type="button" class="btn btn-link p-0 ms-3" (click)="close.emit()" [attr.aria-label]="'layout.close' | translate">
            <svg class="icon icon-primary"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-close-big"></use></svg>
          </button>
        </div>
        <div class="offcanvas-body p-0">
          <dl class="px-4 py-3 border-bottom small mb-0">
            <dt class="text-secondary fw-normal">{{ 'layout.username' | translate }}</dt>
            <dd class="fw-semibold">{{ user.username }}</dd>
            @if (user.email?.trim()) {
              <dt class="text-secondary fw-normal">{{ 'layout.email' | translate }}</dt>
              <dd class="text-truncate mb-0">{{ user.email }}</dd>
            }
          </dl>
          @if (push.allowed()) {
            <section class="px-4 py-3 border-bottom" aria-labelledby="push-title">
              <h3 id="push-title" class="panel-section-title">Notifiche</h3>
              <div class="form-check form-check-inline m-0 p-0">
                <div class="toggles">
                  <label for="push-provvisori" class="push-label">
                    Nuovi ruoli provvisori
                    <input type="checkbox" id="push-provvisori"
                           [checked]="push.state() === 'on'"
                           [disabled]="push.busy() || push.state() === 'unsupported' || push.state() === 'denied'"
                           (change)="togglePush($event)" aria-describedby="push-help">
                    <span class="lever"></span>
                  </label>
                </div>
              </div>
              <p id="push-help" class="push-help" [class.text-danger]="pushError()">
                @switch (true) {
                  @case (!!pushError()) { {{ pushError() }} }
                  @case (push.state() === 'unsupported') { Su questo browser le notifiche non sono disponibili. Su iPhone e iPad installa prima ACE sulla schermata Home. }
                  @case (push.state() === 'denied') { Hai bloccato le notifiche di ACE: riattivale dalle impostazioni del sito nel browser. }
                  @case (push.state() === 'on') { Riceverai una notifica su questo dispositivo quando viene creato un ruolo provvisorio. }
                  @default { Avvisami su questo dispositivo quando viene creato un ruolo provvisorio da gestire. }
                }
              </p>
            </section>
          }
          <ul class="list-unstyled mb-0 px-4 py-3">
            <li>
              <a class="panel-link" [href]="helpUrl" target="_blank" rel="noopener">
                <svg class="icon icon-sm icon-primary me-2" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-help-circle"></use></svg>
                {{ 'layout.help' | translate }}
              </a>
            </li>
            @if (aceUser) {
              <li>
                <a class="panel-link" routerLink="/configurazione/helpdesk/new" (click)="close.emit()">
                  <svg class="icon icon-sm icon-primary me-2" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-mail"></use></svg>
                  {{ 'layout.new_report' | translate }}
                </a>
              </li>
            }
            <li>
              <button type="button" class="panel-link text-danger" (click)="logout.emit()">
                <svg class="icon icon-sm icon-danger me-2" aria-hidden="true"><use href="/bootstrap-italia/dist/svg/sprites.svg#it-logout"></use></svg>
                {{ 'layout.logout' | translate }}
              </button>
            </li>
          </ul>
        </div>
      }
    </aside>
  `,
  styles: [`
    .user-panel { visibility: hidden; }
    .user-panel.show { visibility: visible; }
    .user-panel-avatar {
      display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      width: 2.5rem; height: 2.5rem; border-radius: 50%;
      background: var(--app-primary); color: #fff; font-weight: 700;
    }
    dd { margin-bottom: .5rem; }
    .panel-link {
      display: flex; align-items: center; width: 100%; padding: .6rem 0;
      border: 0; background: none; text-align: left; text-decoration: none; font-weight: 600;
    }
    .panel-link:hover { text-decoration: underline; }
    .panel-section-title { font-size: .8rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: #5d7083; margin-bottom: .5rem; }
    .push-label { font-weight: 600; color: #17324d; margin: 0; }
    .push-help { font-size: .85rem; line-height: 1.4; color: #5d7083; margin: .35rem 0 0; }
  `]
})
export class UserPanelComponent {
  @Input() open = false;
  @Input() user: User = null;
  @Input() aceUser = false;
  @Input() helpUrl: string;
  @Output() close = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();

  readonly push = inject(PushNotificationService);
  readonly pushError = signal<string>(null);

  async togglePush(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    this.pushError.set(null);
    try {
      if (input.checked) {
        await this.push.enable();
      } else {
        await this.push.disable();
      }
    } catch {
      input.checked = false;
      if (this.push.state() !== 'denied') {
        this.pushError.set('Non è stato possibile attivare le notifiche. Riprova più tardi.');
      }
    }
  }

  initials(): string {
    return ((this.user?.firstName || '').trim().charAt(0) + (this.user?.lastName || '').trim().charAt(0)).toUpperCase() || 'U';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open) {
      this.close.emit();
    }
  }
}
