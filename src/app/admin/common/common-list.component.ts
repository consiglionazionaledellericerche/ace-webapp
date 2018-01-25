import {CommonService} from './common.service';
import {Base} from './base.model';

export abstract class CommonListComponent<T extends Base> {

  public constructor(protected service: CommonService<T>) {}

  public abstract setItems(list: T[]);

  public loadList() {
    this.service.getAll().subscribe(
      (results) => this.setItems(results)
    );
  }

  public onDelete(id: number) {
    this.service.delete(id).subscribe(
      (response) => {
        this.loadList();
      }
    );
  }
}
