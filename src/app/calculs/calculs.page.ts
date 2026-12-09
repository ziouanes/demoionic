import { Component } from '@angular/core';
// eslint-disable-next-line import-x/order
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// eslint-disable-next-line import-x/order
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButton, IonLabel,
  IonCard, IonCardContent, IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { home } from 'ionicons/icons';
import { HeaderComponent } from '../header/header.component';
// eslint-disable-next-line import-x/order
import { Router } from '@angular/router'; // needed to navigate

@Component({
  selector: 'app-calculs',
  templateUrl: './calculs.page.html',
  styleUrls: ['./calculs.page.scss'],
  imports: [
    IonButton, IonInput, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonLabel,
    IonCard, IonCardContent, IonIcon, HeaderComponent,
  ],
})
export class CalculsPage {

  op1: number = 0;
  op2: number = 0;
  rslt: number = 0;
  // eslint-disable-next-line @angular-eslint/prefer-inject
  constructor(private router: Router) {
    addIcons({ home }); // icon used on the Home button
  }

  // Go back to the Home page
  goToHome(): void {
    this.router.navigate(['home']);
  }


  add(): void{
    this.rslt= this.op1 + this.op2;
  }
  mul(): void{
    this.rslt= this.op1 * this.op2;
  }
  div(): void{
    this.rslt= this.op1 / this.op2;
  }
  sub(): void{
    this.rslt= this.op1 - this.op2;
  }

 
}
