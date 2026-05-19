// 1a
// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.scss'
// })
// export class App {
//   protected title = 'solo-travel-site';
// }
// 1b

import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { GalleryService,GalleryItem } from '../../services/gallery';
import { GalleryService } from './services/gallery';

import { NavBar } from './shared/nav-bar/nav-bar';
import { HeroSection } from './home/hero-section/hero-section';
import { Gallery } from './home/gallery/gallery';
import { CategorySection } from './home/category-section/category-section';
import { ProjectDetail } from './pages/project-detail/project-detail';
import { ContactSection } from './pages/contact-section/contact-section';
import { SubscriptionForm } from './shared/subscription-form/subscription-form';
import { Footer } from './shared/footer/footer';

import { Router, NavigationEnd } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    NavBar,
    HeroSection,
    // Gallery,
    // CategorySection,
    // ProjectDetail,
    ContactSection,
    // SubscriptionForm,
    Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App implements OnInit {
  protected title = 'solo-travel-site';
  
  constructor(private galleryService: GalleryService) {}



  ngOnInit(): void {
    this.galleryService.seedInitialData();
  }
}

