import {Component, OnInit} from '@angular/core';
import {AceService} from '../../../services/ace.service';
import {ActivatedRoute, Router} from '@angular/router';
import {Ruolo} from '../ruolo.model';

@Component({
  selector: 'app-ruoli-show',
  templateUrl: './ruoli-show.component.html'
})
export class RuoliShowComponent implements OnInit {

  id: number;
  ruolo: Ruolo;

  public constructor(private aceService: AceService, private route: ActivatedRoute,  private router: Router) {}

  public ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = params['id'];
      this.aceService.getRuolo(this.id).subscribe(
        (ruolo) => {
          this.ruolo = ruolo;
        }
      );
    });
  }

  public eliminaRuolo() {
    this.aceService.deleteRuolo(this.id).subscribe(
      (response) => {
        this.router.navigate(['../..'], {relativeTo: this.route});
      }
    );
  }
}
