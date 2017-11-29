import {Component, OnInit} from '@angular/core';
import {AceService} from '../../../services/ace.service';
import {Ruolo} from '../ruolo.model';

@Component({
  selector: 'app-ruoli',
  templateUrl: './ruoli-list.component.html'
})
export class RuoliListComponent implements OnInit {

    public ruoli: Ruolo[] = [];

    public constructor(private aceService: AceService) {}

    public ngOnInit() {

       this.aceService.getRuoli().subscribe(
            (ruoli) => {
                this.ruoli = ruoli;
            }
       );
    }

}
