import {AfterContentInit, Component, ContentChild, ElementRef, HostListener, Input} from '@angular/core';
import {RouterLinkActive} from '@angular/router';

@Component({
    selector: 'app-dropdown-navbar',
    templateUrl: './dropdown-navbar.component.html',
})
export class DropdownNavbarComponent implements AfterContentInit {

  @Input() dropdownTitle;
  @Input() rightAlignment;
  @Input() user;

  opened = false;

  @ContentChild('rla') rla: RouterLinkActive;

  @HostListener('document:click', ['$event', '$event.target'])
  onClick(event: MouseEvent, targetElement: HTMLElement): void {
    if (!targetElement) {
      return;
    }
    const clickedInside = this._eref.nativeElement.contains(targetElement);
    const clickRouting = targetElement.hasAttribute('ng-reflect-router-link');
    if (!clickedInside || clickRouting) {
      this.opened = false;
    }
  }

  constructor(private _eref: ElementRef) {}

  getTitle() {
    if (this.user) {
      return this.user.fullname;
    }
    return this.dropdownTitle;
  }

  isActive() {
    return (this.rla && this.rla.isActive) || this.opened;
  }

  ngAfterContentInit() {
    console.log(this.rla);
  }

  onDropdownClick() {
    console.log('onDropdownClick');
    this.opened = !this.opened;
  }
}
