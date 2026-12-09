/* eslint-disable @typescript-eslint/consistent-type-imports */
/* eslint-disable @angular-eslint/prefer-inject */
/* eslint-disable import-x/order */
import { Component } from '@angular/core';
// eslint-disable-next-line import-x/order
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonCard, IonCardContent, IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { sparkles, calculator, grid } from 'ionicons/icons';
import { HeaderComponent } from '../header/header.component';
// eslint-disable-next-line import-x/order
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonCard, IonCardContent, IonIcon, HeaderComponent,
  ],
})
export class HomePage {
  constructor(private router: Router) {
    // Register the icons used in the HTML
    addIcons({ sparkles, calculator, grid });
  }

  goToCalculs(): void{
    this.router.navigate(['calculs']);
  }

  // Go to the UI page
  goToUi(): void {
    this.router.navigate(['ui']);
  }
}
