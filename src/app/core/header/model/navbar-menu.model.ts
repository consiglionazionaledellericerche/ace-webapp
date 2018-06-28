import {Menu} from './menu.model';

export class NavbarMenu {

  public evaluating: boolean = null;

  constructor(public menus: Menu[]) {}

  public setEvaluating() {
    this.evaluating = true;
    this.menus.forEach(menu => {
      menu.items.forEach(item => {
        item.evaluating = true;
      });
    });
  }

  public evaluated() {
    let evaluated = true;
    this.menus.forEach(menu => {
      menu.items.forEach(item => {
        if (item.evaluating && !item.dependent) {
          console.log(item.name);
          evaluated = false;
        }
      });
    });
    return evaluated;
  }
}
