import {Component, OnInit} from '@angular/core';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';

@Component({
  selector: 'app-ruoli',
  template:
  `
    <app-layout-title [title]="'Ruoli'"></app-layout-title>

    <app-list-layout [items]="ruoli">
      <li *ngFor="let ruolo of ruoli" class="list-group-item">
        <app-list-item [item]="ruolo">
          {{ ruolo.descr }}
        </app-list-item>
      </li>
    </app-list-layout>
  `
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
