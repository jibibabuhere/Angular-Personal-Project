

import { provideRouter, RouterModule, Routes } from '@angular/router';
import { NavBar } from './shared/nav-bar/nav-bar';
import { HeroSection } from './home/hero-section/hero-section';
import { Gallery } from './home/gallery/gallery';
import { CategorySection } from './home/category-section/category-section';
import { ProjectDetail } from './pages/project-detail/project-detail';
import { ContactSection } from './pages/contact-section/contact-section';
import { SubscriptionForm } from './shared/subscription-form/subscription-form';
import { Footer } from './shared/footer/footer';
import { Home } from './home/home/home';
export const routes: Routes = [
    // { path: '', component: HeroSection },
    // { path: 'gallery', component: Gallery },
    // { path: 'gallery/:id', component: ProjectDetail }, // dynamic route for project detail
    // { path: 'categories', component: CategorySection },
    // { path: 'contact', component: ContactSection },
    // { path: 'SubscriptionForm', component: SubscriptionForm },
    // { path: 'Footer', component: Footer },
    // { path: '**', redirectTo: '' } // fallback

    { path: '', component: Home }, // homepage
    { path: 'gallery/:id', component: ProjectDetail }, // product details
    { path: 'gallery', component: Gallery }, 
    { path: 'contact', component: ContactSection },
         { path: 'SubscriptionForm', component: SubscriptionForm },
    { path: '**', redirectTo: '' }
];
