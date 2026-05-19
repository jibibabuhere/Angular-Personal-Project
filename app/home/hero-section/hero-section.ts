
import { Component,OnInit } from '@angular/core';
import { GalleryService,GalleryItem } from '../../services/gallery';
@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss'
})
export class HeroSection implements OnInit{
  images: string[] = [];
  currentIndex: number = 0;

  constructor(private galleryService: GalleryService) {}

  ngOnInit() {
    this.galleryService.seedHeroImages();
    const heroImageObjects = this.galleryService.getHeroImages();
    this.images = heroImageObjects.map(img => img.imageUrl);
  }



  scrollToGallery() {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  }

 prevImage() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }
}