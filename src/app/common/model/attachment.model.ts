export class Attachment {

  constructor(public lastModificationDate: Date,
              public filename: string,
              public author: string,
              public description: string,
              public mimeType: string,
              public creationDate: Date,
              public key: string) {
}

}
