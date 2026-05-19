

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GalleryService,GalleryItem } from '../../services/gallery';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-project-detail',
  imports: [CommonModule],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss'
})
export class ProjectDetail implements OnInit  {
  // projectId!: string;  // Add ! here

  // constructor(private route: ActivatedRoute) {}

  // ngOnInit(): void {
  //   this.projectId = this.route.snapshot.paramMap.get('id') || '';
  //   console.log('Project ID:', this.projectId);
  // }






  // projectItem?: GalleryItem;

  // constructor(
  //   private route: ActivatedRoute,
  //   private galleryService: GalleryService
  // ) {}

  // ngOnInit(): void {
  //   const id = this.route.snapshot.paramMap.get('id');
  //   if (id) {
  //     this.projectItem = this.galleryService.getGalleryItemById(id);
  //   }
  // }








  
  projectItem?: GalleryItem;

  constructor(private route: ActivatedRoute, private galleryService: GalleryService) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.projectItem = this.galleryService.getGalleryItemById(id);
      }
    });
  }
}
