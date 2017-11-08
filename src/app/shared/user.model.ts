export class User {

  constructor(public id: number,
              public username: string,
              public accountNotLocked: boolean,
              public credentialNotExpired: boolean,
              public accountNotExpired: boolean,
              public enabled: boolean) {}
}
