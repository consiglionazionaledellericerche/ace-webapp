import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

import { AuthService } from '../auth.service';
import { Error } from '../../shared/error.model';
import { NotificationsService } from 'angular2-notifications/dist';
import { Router } from '@angular/router';

@Component({
    selector: 'app-signin',
    templateUrl: './signin.component.html'
})
export class SigninComponent {

    constructor(private authService: AuthService,
                private router: Router,
                private notificationService: NotificationsService) { }

    onSignin(form: NgForm) {
        const username = form.value.username;
        const password = form.value.password;
        this.authService.signinUser(username, password).subscribe(
            (response) => {

                // TODO: indagare su come implementare la navigazione post login (dove vado?).
                // Su jhipster la navigazione avviene nel servizio di autenticazione, ma credo sia
                // una scelta non ottimale.
                this.router.navigate(['/']);
            },
            (error: Error) => {
                this.notificationService.error('Error', error.error_description);
            }
        );


    }

}
