export class MenuItem {

  public active: boolean = null;            // l'item sarà visibile
  public evaluating: boolean = null;        // l'item è in fase di valutazione
  public dependent = false;                 // l'item dipende da altri item
  public customEvaluator: () => boolean;    // l'item ha una callback particolare di valutazione

  constructor(public name: string,
              public icon: string,
              public path: string,
              public depending?: MenuItem[]) {}

  /**
   * Imposta l'item del menu come dipentente da altri.
   */
  public setDepentent() {
    this.active = false;
    this.evaluating = true;
    this.dependent = true;
  }

  /**
   * Una funzione particolare per valutare la visibilità dell'item.
   * @param {() => boolean} callback
   */
  public setCustomEvaluator(callback: () => boolean) {
    this.customEvaluator = callback;
  }
}
