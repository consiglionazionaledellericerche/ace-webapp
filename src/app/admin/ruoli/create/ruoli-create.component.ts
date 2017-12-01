import {Component, ViewChild} from '@angular/core';
import {AceService} from '../../../services/ace.service';
import {NgForm} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-ruoli-create',
  templateUrl: './ruoli-create.component.html'
})
export class RuoliCreateComponent {

    public constructor(private aceService: AceService, private router: Router, private route: ActivatedRoute) {}

    public onCreazioneRuolo(form: NgForm) {

      // se la form è valid post ace
      if (form.valid) {
        this.aceService.createRole(form.value.descrizione).subscribe(
          (ruolo) => {
            this.router.navigate(['../'], {relativeTo: this.route});
          },
          (error) =>  {
            // console.log(error);
          });
      }
      console.log(form.value);
    }
}
