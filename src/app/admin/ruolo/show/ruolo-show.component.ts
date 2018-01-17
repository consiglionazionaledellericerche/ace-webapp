import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {Ruolo} from '../ruolo.model';
import {RuoloService} from '../ruolo.service';

@Component({
  selector: 'app-ruoli-show',
  templateUrl: './ruolo-show.component.html'
})
export class RuoloShowComponent implements OnInit {

  id: number;
  value: Ruolo;

  public constructor(private ruoloService: RuoloService, private route: ActivatedRoute, private router: Router) {}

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

  public elimina() {
    this.ruoloService.delete(this.id).subscribe(
      (response) => {
        this.router.navigate(['../..'], {relativeTo: this.route});
      }
    );
  }
}
