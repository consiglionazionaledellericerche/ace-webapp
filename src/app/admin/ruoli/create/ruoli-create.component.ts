import {Component} from '@angular/core';
import {AdminService} from '../../admin.service';
import {NgForm} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-ruoli-create',
  templateUrl: './ruoli-create.component.html'
})
export class RuoliCreateComponent {

    public constructor(private adminService: AdminService, private router: Router, private route: ActivatedRoute) {}

    public onCreazioneRuolo(form: NgForm) {

      // se la form è valid post ace
      if (form.valid) {
        this.adminService.createRole(form.value.descrizione).subscribe(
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
