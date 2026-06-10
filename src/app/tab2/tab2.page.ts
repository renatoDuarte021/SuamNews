import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton
  ]
})
export class Tab2Page implements OnInit {

  favoritos: any[] = [];

  constructor() {}

  ngOnInit() {
    this.carregarFavoritos();
  }

  ionViewWillEnter() {
    this.carregarFavoritos();
  }

  carregarFavoritos() {
    this.favoritos =
      JSON.parse(localStorage.getItem('favoritos') || '[]');
  }

  abrirNoticia(url: string) {
    window.open(url, '_blank');
  }

  removerFavorito(url: string) {

    this.favoritos =
      this.favoritos.filter(item => item.url !== url);

    localStorage.setItem(
      'favoritos',
      JSON.stringify(this.favoritos)
    );
  }
}