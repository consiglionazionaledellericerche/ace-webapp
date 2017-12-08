import {Component, OnInit} from '@angular/core';
import {AdminService} from '../../admin.service';
import {Ruolo} from '../ruolo.model';

@Component({
  selector: 'app-ruoli',
  templateUrl: './ruoli-list.component.html'
})
export class RuoliListComponent implements OnInit {

    public ruoli: Ruolo[] = [];

    public constructor(private adminService: AdminService) {}

    public ngOnInit() {

       this.adminService.getRuoli().subscribe(
            (ruoli) => {
                this.ruoli = ruoli;
            }
       );
    }

}
