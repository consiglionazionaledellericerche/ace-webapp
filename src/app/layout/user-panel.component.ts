import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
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
  `]
})
export class UserPanelComponent {
  @Input() open = false;
  @Input() user: User = null;
  @Input() aceUser = false;
  @Input() helpUrl: string;
  @Output() close = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();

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
