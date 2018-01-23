import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Ruolo} from './ruolo.model';
import {RuoloService} from './ruolo.service';

@Component({
  selector: 'app-ruoli-show',
  template:
    `
    <div *ngIf="value">

      <app-layout-title [title]="'Ruolo ' + value.descr"></app-layout-title>


      <app-show-text [label]="'descr'" [value]="value.descr"></app-show-text>

      <app-buttons-layout>
        <app-button-back [route]="'../..'"></app-button-back>
      </app-buttons-layout>

    </div>
  `
})
export class RuoloShowComponent implements OnInit {

  id: number;
  value: Ruolo;

  public constructor(private ruoloService: RuoloService,
                     private route: ActivatedRoute,
                     private router: Router) {}

  public ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      this.ruoloService.getById(this.id).subscribe(
        (ruolo) => {
          this.value = ruolo;
        }
      );
    });
  }
}
