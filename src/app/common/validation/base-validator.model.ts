export abstract class BaseValidator {

  public context = {};

  constructor() {}

  public addValue(key: string, value: any) {
    this.context[key] = value;
  }

  public getValue(key) {
    return this.context[key];
  }

}
