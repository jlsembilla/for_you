import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import ImageLinkParams from './interface/carousel_page_component.interface';

@Component({
  selector: 'app-carousel-page',
  templateUrl: './carousel_page_component.html',
  styleUrl: './carousel_page_component.css',
})
export class CarouselComponent {
  cardAngles = [-8, -7, 11, 13, -17, 20];
  imageLink = signal<ImageLinkParams[]>([]);

  private router: Router;

  constructor(private http: HttpClient, router: Router) {
    this.router = router;
  }

  ngOnInit() {
    this.http
      .get<ImageLinkParams[]>(
        'https://raw.githubusercontent.com/jlsembilla/for_you_site_config/refs/heads/main/imageLink.txt'
      )
      .subscribe({
        next: (data) => {
          this.imageLink.set(data);
        },
        error: (err) => console.error('HTTP error:', err)
      });
      console.log();
      
  }
  

  navigateToNext() {
    this.router.navigate(['/message']);
  }
}