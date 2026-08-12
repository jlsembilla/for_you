import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import ThankYouMessagePageComponentParams from './interface/thank_you_message_page_component.params';

@Component({
  selector: 'app-envelope-page',
  templateUrl: './thank_you_message_page.component.html',
  styleUrl: './thank_you_message_page.component.css',
})
export class ThankYouMessagePageComponent {

  isOpen = false;
  message = signal<ThankYouMessagePageComponentParams[]>([]);

  constructor(private http: HttpClient){}

  ngOnInit(){
    this.http.get<ThankYouMessagePageComponentParams[]>('https://raw.githubusercontent.com/jlsembilla/for_you_site_config/refs/heads/main/thankYouMessage.txt')
    .subscribe({
      next: (data) => this.message.set(data),
      error: (errorMessage) => console.error(errorMessage)
    })
  }

  openEnvelope() {
    this.isOpen = true;
  }

}