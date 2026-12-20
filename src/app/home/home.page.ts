/* eslint-disable @typescript-eslint/consistent-type-imports */
/* eslint-disable @angular-eslint/prefer-inject */
/* eslint-disable import-x/order */
import { Component } from '@angular/core';
// eslint-disable-next-line import-x/order
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular';
import { HeaderComponent } from '../header/header.component';
// eslint-disable-next-line import-x/order
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, HeaderComponent],
})
export class HomePage {
  constructor(private router: Router) {}

  goToCalculs(): void{
    this.router.navigate(['calculs']);
  }

  // Go to the UI page
  goToUi(): void {
    this.router.navigate(['ui']);
  }
}
