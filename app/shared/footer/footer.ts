
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { FormsModule } from '@angular/forms';  
// import { GalleryService, ContactInfo } from '../../services/gallery';
// @Component({
//   selector: 'app-footer',
//   imports: [CommonModule,FormsModule],
//   templateUrl: './footer.html',
//   styleUrl: './footer.scss'
// })
// export class Footer implements OnInit {
//   contactData: ContactInfo | null = null;
//   userName: string = '';

//   constructor(
//     private galleryService: GalleryService,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.contactData = this.galleryService.getContactData();
//   }

//   goToLetterPage() {
//     if (this.userName.trim()) {
//       // ✅ Save name in localStorage
//       const user = { username: this.userName.trim() };
//       localStorage.setItem('user', JSON.stringify(user));

//       // ✅ Navigate to subscriptionForm page
//       this.router.navigate(['/SubscriptionForm']);
//     } else {
//       alert('Please enter your name before sending a letter ✨');
//     }
//   }
// }












import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';  
import { GalleryService, ContactInfo } from '../../services/gallery';
@Component({
  selector: 'app-footer',
  imports: [CommonModule,FormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})



// export class Footer implements OnInit {
//   contactData: ContactInfo | null = null;
//   userName: string = '';

//   constructor(
//     private galleryService: GalleryService,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.contactData = this.galleryService.getContactData();
//   }

//   goToLetterPage() {
//     if (this.userName.trim()) {
//       // ✅ Save name in localStorage
//       const user = { username: this.userName.trim() };
//       localStorage.setItem('user', JSON.stringify(user));

//       // ✅ Navigate to subscriptionForm page
//       this.router.navigate(['/SubscriptionForm']);
//     } else {
//       alert('Please enter your name before sending a letter ✨');
//     }
//   }
// }


// footer.component.ts
export class Footer implements OnInit {
   contactData: ContactInfo | null = null;
  userName: string = '';
  userMessage: string = '';   // ✅ new field for message

  constructor(
    private galleryService: GalleryService,
    private router: Router
  ) {}

  ngOnInit() {
    this.contactData = this.galleryService.getContactData();
  }

 goToLetterPage() {
   if (this.userName.trim()) {
      // ✅ Save only username in localStorage
      this.galleryService.saveUser(this.userName.trim());

      // ✅ Navigate to SubscriptionForm page
      this.router.navigate(['/SubscriptionForm']);
    } else {
      alert('Please enter your name before sending a letter ✨');
    }
  }

}
