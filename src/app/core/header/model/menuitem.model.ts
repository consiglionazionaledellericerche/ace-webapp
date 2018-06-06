import {CommonService} from '../../../common/controller/common.service';
import {Injector} from '@angular/core';
import {Observable} from 'rxjs/Observable';

export class MenuItem {

  public active: boolean = null;            // l'item sarà visibile
  public evaluating: boolean = null;        // l'item è in fase di valutazione
  public dependent = false;                 // l'item dipende da altri item

  public evaluatorFn = 'pCheck';            // il nome della callback del service individuato dal name dell'item.
                                            // tale callback dovrà essere del tipo () => Observable<boolean>

  constructor(public name: string,
              public icon: string,
              public path: string,
              public label: string,
              public depending?: MenuItem[]) {}

  /**
   * Imposta l'item del menu come dipentente da altri. La sua valutazione sarà impostata da altri, default false.
   */
  public setDepentent() {
    this.active = false;
    this.evaluating = false;
    this.dependent = true;
  }

  /**
   * Il service viene individuato dal nome dell'item.
   * @param {Injector} injector
   * @returns {CommonService<any>}
   */
  public evaluate(injector: Injector): Observable<boolean> {
    return injector.get(this.name)[this.evaluatorFn]();
  }

}
