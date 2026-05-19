
// import { Component, OnInit  } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { GalleryService,GalleryItem } from '../../services/gallery';
// @Component({
//   selector: 'app-subscription-form',
//   imports: [CommonModule],
//   templateUrl: './subscription-form.html',
//   styleUrl: './subscription-form.scss'
// })
// export class SubscriptionForm  implements OnInit {
//   userName: string = '';

//   ngOnInit() {
//     const storedUser = localStorage.getItem('user');
//     if (storedUser) {
//       this.userName = JSON.parse(storedUser).username || '';
//     }
//   }
// }








import { Component, OnInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryService,GalleryItem } from '../../services/gallery';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-subscription-form',
  imports: [CommonModule,FormsModule],
  templateUrl: './subscription-form.html',
  styleUrl: './subscription-form.scss'
})
export class SubscriptionForm  implements OnInit {
  userName: string = '';
  userMessage: string = '';   // ✅ bind to textarea

  constructor(private galleryService: GalleryService) {}

  ngOnInit() {
    const storedUser = this.galleryService.getUser();
    if (storedUser) {
      this.userName = storedUser.username || '';
      this.userMessage = storedUser.userMessage || ''; // preload if exists
    }
  }

  sendLetter() {
    if (this.userMessage.trim()) {
      this.galleryService.saveUserMessage(this.userMessage.trim());
      alert('📮 Your letter has been saved successfully!');
    } else {
      alert('Please write a message before sending ✨');
    }
  }
}











