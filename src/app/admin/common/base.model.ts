export abstract class Base {

  constructor(public id: number) {}

  public getId() {
    return this.id;
  }

  public abstract getLabel();

}
