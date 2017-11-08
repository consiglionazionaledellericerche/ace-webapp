import {Component, OnInit} from '@angular/core';
import {EntitaOrganizzativa} from '../entitaorganizzative.model';
import {AceService} from '../../../services/ace.service';

@Component({
  selector: 'app-entitaorganizzative',
  templateUrl: './entita-organizzative-list.component.html'
})
export class EntitaOrganizzativeListComponent implements OnInit {

    public entitaOrganizzative: EntitaOrganizzativa[] = [];

    public constructor(private aceService: AceService) {}

    public ngOnInit() {

       this.aceService.getEntitaOrganizzative().subscribe(
            (entitaOrganizzative) => {
                this.entitaOrganizzative = entitaOrganizzative;
            }
       );
    }

}
