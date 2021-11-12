
import { Observable } from 'rxjs';
import { Base } from '../model/base.model';

export declare interface CommonListCsvInterface<T extends Base> {

  getCsv(url? : string, async?: boolean): void;
  
}