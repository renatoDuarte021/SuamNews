import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class News {

  private http = inject(HttpClient);

  private apiKey = '3ea34a8625a649a0bb15d8f1b1755ac9';

  getNoticias() {
    return this.http.get(
      `https://newsapi.org/v2/everything?q=Brasil&language=pt&sortBy=publishedAt&apiKey=${this.apiKey}`
    );
  }

  getNoticiasTecnologia() {
    return this.http.get(
      `https://newsapi.org/v2/everything?q=tecnologia&language=pt&sortBy=publishedAt&apiKey=${this.apiKey}`
    );
  }

  getNoticiasEsporte() {
    return this.http.get(
      `https://newsapi.org/v2/everything?q=futebol&language=pt&sortBy=publishedAt&apiKey=${this.apiKey}`
    );
  }

  getNoticiasBrasil() {
    return this.http.get(
      `https://newsapi.org/v2/everything?q=Brasil&language=pt&sortBy=publishedAt&apiKey=${this.apiKey}`
    );
  }
}