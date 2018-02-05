export abstract class Base {

  constructor(protected id: number) {}

  public getId() {
    return this.id;
  }

  public hasId() {
    return this.id !== undefined && this.id !== null;
  }

  public abstract getLabel();

}
