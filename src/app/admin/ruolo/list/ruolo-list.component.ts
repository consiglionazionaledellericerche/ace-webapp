import {Component, OnInit} from '@angular/core';
import {Ruolo} from '../ruolo.model';
import {RuoloService} from '../ruolo.service';

@Component({
  selector: 'app-ruoli',
  templateUrl: './ruolo-list.component.html'
})
export class RuoloListComponent implements OnInit {

    public ruoli: Ruolo[] = [];

    public constructor(private ruoloService: RuoloService) {}

    public ngOnInit() {

       this.ruoloService.getAll().subscribe(
            (ruoli) => {
                this.ruoli = ruoli;
            }
       );
    }

}
