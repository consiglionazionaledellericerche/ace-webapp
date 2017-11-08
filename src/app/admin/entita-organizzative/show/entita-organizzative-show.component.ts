import {Component, OnInit} from '@angular/core';
import {AceService} from '../../../services/ace.service';
import {ActivatedRoute} from '@angular/router';
import {EntitaOrganizzativa} from '../entitaorganizzative.model';

@Component({
    selector: 'app-entitaorganizzative',
    templateUrl: './entita-organizzative-show.component.html'
})
export class EntitaOrganizzativeShowComponent implements OnInit {

    id: number;
    entitaOrganizzativa: EntitaOrganizzativa;

    public constructor(private aceService: AceService, private route: ActivatedRoute) {}

    public ngOnInit() {
       this.route.params.subscribe((params) => {
           this.id = params['id'];
           this.aceService.getEntitaOrganizzativa(this.id).subscribe(
               (entitaOrganizzativa) => {
                   this.entitaOrganizzativa = entitaOrganizzativa;
               }
           );
       });
    }
}
