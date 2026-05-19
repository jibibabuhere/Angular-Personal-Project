
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryService,GalleryItem } from '../../services/gallery';
import { Router } from '@angular/router';
@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.html',
 styleUrl: './gallery.scss',
  imports: [CommonModule]  // Add CommonModule if needed
})

export class Gallery implements OnInit {
  galleryItems: GalleryItem[] = [];
  selectedImage: string | null = null;

  // selectedCategory: string = 'All';
  selectedCategory = 'All';
  constructor(private galleryService: GalleryService, private router: Router) {}


  ngOnInit(): void {
    this.galleryItems = this.galleryService.getGalleryItems();
  }
  openModal(imageUrl: string): void {
    this.selectedImage = imageUrl;
  }

  closeModal(): void {
    this.selectedImage = null;
  }


  setCategory(category: string): void {
    this.selectedCategory = category;
  }

  get filteredItems(): GalleryItem[] {
    if (this.selectedCategory === 'All') return this.galleryItems;
    return this.galleryItems.filter(item => item.category === this.selectedCategory);
  }
  // navigateToDetail(id: string): void {
  //   this.router.navigate(['/gallery', id]);  // matches your routes.ts
  // }
  navigateToDetail(id: string) {
    this.router.navigate(['/gallery', id]);
  }
}

