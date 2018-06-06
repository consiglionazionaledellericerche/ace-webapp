import {MenuItem} from './menuitem.model';

export class Menu {

  constructor(public name: string,
              public icon: string,
              public items: MenuItem[]) {}
}
