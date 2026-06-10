import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  styleUrls: ['./tab3.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ]
})
export class Tab3Page {

  integrantes = [
    {
      nome: 'Renato Duarte',
      funcao: 'Desenvolvedor Front-end',
      foto: 'assets/renato.jpg'
    },
    {
      nome: 'Matheus Souza',
      funcao: 'Desenvolvedor Back-end',
      foto: 'assets/integrante2.jpg'
    },
    {
      nome: 'Gabriel Silva',
      funcao: 'Designer UX/UI',
      foto: 'assets/integrante3.jpg'
    },
    {
    nome: 'Renato Nascimento',
      funcao: 'Designer UX/UI 2',
      foto: 'assets/integrante3.jpg'
    }
    
  ];

}