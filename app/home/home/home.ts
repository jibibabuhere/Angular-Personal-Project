import { Component } from '@angular/core';


import { HeroSection } from '../hero-section/hero-section';
import { Gallery } from '../gallery/gallery';
import { CategorySection } from '../category-section/category-section';
import { SubscriptionForm } from '../../shared/subscription-form/subscription-form';
import { ContactSection } from '../../pages/contact-section/contact-section';
@Component({
  selector: 'app-home',
  imports: [HeroSection,Gallery,CategorySection,SubscriptionForm,ContactSection],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
