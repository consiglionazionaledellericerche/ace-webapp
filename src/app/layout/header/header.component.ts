import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { User } from '../../shared/user.model';
import { Subscription } from 'rxjs/Subscription';
import { NotificationsService } from 'angular2-notifications/dist';
import {ApiMessage, ApiMessageService, MessageType} from '../../services/message.service';

@Component({
    selector: 'app-header1',
    templateUrl: './header.component.html'
})
export class HeaderComponent implements OnInit, OnDestroy {

    public onUserActivated: Subscription = new Subscription();
    public onLoad: Subscription = new Subscription();

    public user: User = null;
    public spinner = false;
    public navbarCollapsed = true;

    private notificationOptions = {
        timeOut: 5000,
        pauseOnHover: true,
        clickToClose: true,
        showProgressBar: false
    }

    constructor(private authService: AuthService,
                private apiMessageService: ApiMessageService,
                private notificationService: NotificationsService) {
    }

    public ngOnInit() {
        if (this.authService.isAuthenticated()) {
            this.user = this.authService.getUser();
        }
        this.onUserActivated = this.authService.userActivated.subscribe((user: User) => {
            if (user != null) {
                this.user = user;
                this.showNotification(MessageType.SUCCESS, 'Bentornato ' + this.user.username);
            } else {
                this.user = null;
            }
        });

        this.apiMessageService.onApiMessage.subscribe(
        (message: ApiMessage) => {
            this.showNotification(message.type, message.message);
            }
        );
        this.apiMessageService.onLoad.subscribe((value) => {
            this.spinner = value;
        });

    }

    public onLogout() {
        this.collapseNavbar();
        this.authService.logout();
        this.notificationService.success('Success', 'Logout effettuato');
    }

    public isAuthenticated() {
        return this.authService.isAuthenticated();
    }

    public toggleNavbar() {
        this.navbarCollapsed = !this.navbarCollapsed;
    }

    public collapseNavbar() {
        this.navbarCollapsed = true;
    }

    public ngOnDestroy() {
        this.onUserActivated.unsubscribe();
        this.onLoad.unsubscribe();
    }

    private showNotification(messageType: MessageType, message: string) {
        if (messageType === MessageType.SUCCESS) {
            this.notificationService.success('Ok', message, this.notificationOptions);
        } else if (messageType === MessageType.ERROR) {
            this.notificationService.error('Error', message, this.notificationOptions);
        } else if (messageType === MessageType.WARNING) {
            this.notificationService.alert('Alert', message, this.notificationOptions);
        }
    }

}
