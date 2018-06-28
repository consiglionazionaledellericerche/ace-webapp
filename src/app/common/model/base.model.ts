export abstract class Base {

  public show = false;
  public edit = false;
  public delete = false;

  constructor(protected id: number) {}

  public getId() {
    return this.id;
  }

  public hasId() {
    return this.id !== undefined && this.id !== null;
  }

  public referenceValue() {
    return this.getId();
  }

  public toTableRow() {
    return null;
  }

  public abstract getLabel();



}
