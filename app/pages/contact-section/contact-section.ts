import { Component,OnInit } from '@angular/core';
import { GalleryService,ContactInfo } from '../../services/gallery';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-contact-section',
  imports: [CommonModule],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss'
})


export class ContactSection implements OnInit {
  contactData: ContactInfo | null = null;

  constructor(private galleryService: GalleryService) {}

  ngOnInit(): void {
    this.galleryService.seedContactData(); // ✅ ensures data is in localStorage
    this.contactData = this.galleryService.getContactData();
  }
}