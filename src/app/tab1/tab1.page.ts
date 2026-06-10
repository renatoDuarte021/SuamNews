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

import { News } from '../services/news';

@Component({
  selector: 'app-tab1',
  templateUrl: './tab1.page.html',
  styleUrls: ['./tab1.page.scss'],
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
export class Tab1Page implements OnInit {

  noticias: any[] = [];

  constructor(private newsService: News) {}

  ngOnInit() {
    this.carregarNoticias();
  }

  carregarNoticias() {
    this.newsService.getNoticias().subscribe({
      next: (res: any) => {
        this.noticias = res.articles;
        console.log(res);
      },
      error: (erro) => {
        console.error('Erro NewsAPI:', erro);
      }
    });
  }

  favoritar(noticia: any) {

    const favoritos =
      JSON.parse(localStorage.getItem('favoritos') || '[]');
  
    const existe = favoritos.find(
      (item: any) => item.url === noticia.url
    );
  
    if (!existe) {
      favoritos.push(noticia);
  
      localStorage.setItem(
        'favoritos',
        JSON.stringify(favoritos)
      );
  
      alert('Notícia adicionada aos favoritos!');
    } else {
      alert('Esta notícia já está nos favoritos!');
    }
  }

  abrirNoticia(url: string) {
    window.open(url, '_blank');
  }
}