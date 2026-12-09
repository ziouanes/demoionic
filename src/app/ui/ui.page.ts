import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // needed for [(ngModel)]
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonList, IonListHeader, IonItem, IonLabel, IonNote, IonInput, IonTextarea,
  IonToggle, IonCheckbox, IonRadioGroup, IonRadio, IonRange, IonSelect, IonSelectOption,
  IonSegment, IonSegmentButton, IonSearchbar, IonChip, IonBadge, IonAvatar,
  IonProgressBar, IonSpinner, IonAccordionGroup, IonAccordion, IonGrid, IonRow, IonCol,
  IonText, IonDatetime, IonFab, IonFabButton, IonToast, IonAlert,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, star, add, person, settings, trash } from 'ionicons/icons';

@Component({
  selector: 'app-ui',
  templateUrl: './ui.page.html',
  styleUrls: ['./ui.page.scss'],
  // Every Ionic tag used in the HTML must be listed here
  imports: [
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonList, IonListHeader, IonItem, IonLabel, IonNote, IonInput, IonTextarea,
    IonToggle, IonCheckbox, IonRadioGroup, IonRadio, IonRange, IonSelect, IonSelectOption,
    IonSegment, IonSegmentButton, IonSearchbar, IonChip, IonBadge, IonAvatar,
    IonProgressBar, IonSpinner, IonAccordionGroup, IonAccordion, IonGrid, IonRow, IonCol,
    IonText, IonDatetime, IonFab, IonFabButton, IonToast, IonAlert,
  ],
})
export class UiPage {
  // Values linked to the form components with [(ngModel)]
  name = '';
  message = '';
  notifications = true;
  accepted = false;
  color = 'blue';
  volume = 50;
  fruit = 'apple';
  segment = 'first';
  search = '';

  // Open/close the toast and the alert
  toastOpen = false;
  alertOpen = false;

  constructor() {
    // Icons must be registered before <ion-icon> can show them
    addIcons({ heart, star, add, person, settings, trash });
  }
}
