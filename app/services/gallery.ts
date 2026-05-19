
// import { Injectable } from '@angular/core';

// export interface GalleryItem {
//   id: string;
//   title: string;
//   imageUrls: string[]; 
//   videoUrl?: string; 
//   category: string;
//   description?: string;  
//   thoughts?: string;
//   memory?: string;

// }


// export interface ContactInfo {
//   name: string;
//   photo: string;
//   bio: string;
//   description1: string;
//   description2: string;
//   email: string;
//   social: {
//     instagram: string;
//     threads: string;
//     youtube: string;
//   };
// }



// @Injectable({
//   providedIn: 'root'
// })
// export class GalleryService {

//   private storageKey = 'galleryData';
//   private heroStorageKey = 'heroImages';

//   private contactStorageKey = 'contactData'; // ✅ new
//   // Seed localStorage (optional)
//   seedInitialData(): void {
//     const initialData: GalleryItem[] = [
//       {
//         id: '1', title: 'Angular Developer', imageUrls: ['/assets/gallery/Developer-img36..png'], category: 'Developer', description: 'Crafting responsive, dynamic, and elegant web applications with Angular’s ecosystem',
//         thoughts: 'A well-structured module is as satisfying as a completed puzzle',
//         memory: 'Late nights tweaking CSS until the layout felt just right'
//       },

//       {
//         id: '2', title: 'React Native App Developer', imageUrls: ['/assets/gallery/Developer-img43.png'], category: 'Developer',
//         description: 'Creating mobile applications with React Native that run seamlessly on both iOS and Android',
//         thoughts: 'Sometimes the best feature is the one the user doesn’t even notice — because it just works',
//         memory: 'That day when I tested my app on a real device — and it looked even better than on the simulator'
//       },


//       {
//         id: '3', title: 'Web Developer', imageUrls: ['/assets/gallery/Developer-img40.png'], category: 'Developer',
//         description: 'Designing and developing responsive, accessible, and engaging websites',
//         thoughts: 'There’s nothing like seeing a site load perfectly after hours of tweaking CSS',
//         memory: 'Staying up late perfecting an animation just because it felt right'
//       },

//       {
//         id: '4', title: 'Dal Lake', imageUrls: [
//           '/assets/gallery/travel-dalLake-img1.png',
//           '/assets/gallery/travel-dalLake-img2.png',

//         ], category: 'Traveler',
//         description: 'A stage for Kashmir’s timeless beauty — changing its colors from soft dawn pastels to the deep blues of twilight.',
//         thoughts: 'I could watch the floating gardens for hours and still not understand how nature and people coexist so effortlessly here',
//         memory: 'Drifting lazily in a shikara at sunset, the mountains turning orange and pink in the fading light'
//       },

//       {
//         id: '5', title: 'Gulmarg', imageUrls: ['/assets/gallery/travel-gulmarg-img1.png', '/assets/gallery/travel-gulmarg-img2.png', '/assets/gallery/travel-gulmarg-img3.png'], category: 'Traveler',
//         description: 'A serene escape where the scent of pine mingles with the chill mountain air, and every breath feels pure',
//         thoughts: 'There’s a purity in these mountains that refreshes not just the body but the soul',
//         memory: 'Riding the Gondola up to Apharwat Peak and feeling the world open up beneath my feet in stunning panoramic vistas'
//       },


//       {
//         id: '6', title: 'Sonamarg', imageUrls: ['/assets/gallery/travel-sonamarg-img1.png', '/assets/gallery/travel-sonamarg-img2.png'], category: 'Traveler',
//         description: 'Crystal-clear streams weave through the valley, their melodies blending with the soft rustle of the pine forests',
//         thoughts: 'The raw beauty of Sonamarg humbles you, reminding you of how small yet connected we are',
//         memory: 'Riding a pony through verdant meadows, with the backdrop of glaciers glinting in the sunlight'
//       },

//       {
//         id: '7', title: 'ABC Valley ', imageUrls: ['/assets/gallery/travel-abc-valley-img1.png', '/assets/gallery/travel-abc-valley-img2.png', '/assets/gallery/travel-abc-valley-img3.png'], category: 'Traveler',
//         description: 'Aru Valley - Betaab Valley - Chandanwari Valley | A tranquil village surrounded by lush green pastures and majestic snow-capped Himalayan peaks',
//         thoughts: 'Every visit here reminds me of the mountains’ silent strength and gentle embrace',
//         memory: 'Feeling the crisp mountain air as snowflakes gently fall, turning the valley into a pristine white haven'
//       },


//       {
//         id: '8', title: 'Ladakh', imageUrls: ['/assets/gallery/travel-ladakh-img1.png', '/assets/gallery/travel-ladakh-img2.png', '/assets/gallery/travel-abc-valley-img3.png'], category: 'Traveler',
//         description: 'A vast canvas of rugged mountains painted in hues of ochre, rust, and slate under an endless sapphire sky',
//         thoughts: 'To visit Ladakh is to confront your own limits — of endurance, wonder, and humility',
//         memory: 'Riding a motorbike along the winding roads of the Indus Valley, every turn revealing more jaw-dropping views'
//       },


//       {
//         id: '9', title: 'Illustrator', imageUrls: ['/assets/gallery/illustraion-img4.png', '/assets/gallery/illustrator-img4.png', '/assets/gallery/illustration-img3.png'], category: 'Illustrator',
//         description: 'Light, texture, and emotion stitched together into a single frame',
//         thoughts: 'Colors don’t just fill spaces, they change moods',
//         memory: 'The thrill of seeing an illustration printed for the first time — my idea, out in the world.'
//       },


//       {
//         id: '10', title: 'Letters to the World', imageUrls: ['/assets/gallery/writer-img4.png'], category: 'Writer',
//         description: 'A mind in constant conversation with itself, spilling ideas onto paper before they escape',
//         thoughts: 'Some days the story writes itself… other days, I have to chase it down',
//         memory: 'Staying up past midnight to finish a chapter, even though no one was waiting for it'
//       },



//       {
//         id: '11', title: 'My Voice', imageUrls: ['/assets/gallery/singer-img2.png', '/assets/gallery/singer-img6.png'],
//         videoUrl: '/assets/gallery/singer-video1.mp4',
//         category: 'Singer',
//         description: 'A voice that carries both melody and meaning, bridging the gap between hearts',
//         thoughts: 'Some days I sing to be heard, other days I sing to heal',
//         memory: 'That one song that always brings tears — no matter how many times I sing it'
//       },


//       // { id: '10',title: 'downloadaa', imageUrls: ['/assets/gallery/download (1).jpeg'] , category: 'Cities',
//       //   description: 'Cityscape capturing the hustle.',
//       //   thoughts: 'Busy streets with endless stories.',
//       //   memory: 'Photographed during a city tour.'},


//       // {id: '11', title: 'downloadbb', imageUrls: ['/assets/gallery/download (2).jpeg'], category: 'Cities',
//       //   description: 'Night view of city lights.',
//       //   thoughts: 'The city never sleeps.',
//       //   memory: 'Shot during a late-night walk.' },


//     ];
//     if (!localStorage.getItem(this.storageKey)) {
//       localStorage.setItem(this.storageKey, JSON.stringify(initialData));
//     }
//   }

//   // Seed hero images
//   seedHeroImages(): void {
//     const heroImages = [
//       { id: 'h1', imageUrl: 'assets/gallery/travel-img2.png' },
//       { id: 'h2', imageUrl: 'assets/gallery/singer-img5.png' },
//       { id: 'h3', imageUrl: 'assets/gallery/dreamer-common-img1.png' },
//       { id: 'h4', imageUrl: 'assets/gallery/singer-img14.png' },
//       { id: 'h5', imageUrl: 'assets/gallery/writer-img7.png' },
//       { id: 'h6', imageUrl: 'assets/gallery/Developer-img46.png' },

//     ];
//     if (!localStorage.getItem(this.heroStorageKey)) {
//       localStorage.setItem(this.heroStorageKey, JSON.stringify(heroImages));
//     }
//   }


//   // Get hero images
//   getHeroImages(): { id: string; imageUrl: string }[] {
//     const data = localStorage.getItem(this.heroStorageKey);
//     return data ? JSON.parse(data) : [];
//   }

//   // Get gallery items
//   getGalleryItems(): GalleryItem[] {
//     const data = localStorage.getItem(this.storageKey);
//     return data ? JSON.parse(data) : [];
//   }




//   getGalleryItemById(id: string): GalleryItem | undefined {
//     return this.getGalleryItems().find(item => item.id === id);
//   }

//   // Add new item
//   addGalleryItem(item: GalleryItem): void {
//     const current = this.getGalleryItems();
//     current.push(item);
//     localStorage.setItem(this.storageKey, JSON.stringify(current));
//   }

//   // Clear all (optional utility)
//   clearGallery(): void {
//     localStorage.removeItem(this.storageKey);
//   }



// seedContactData(): void {

//      const contact: ContactInfo = {
//       name: 'Jibi Babu',
//       photo: '/assets/gallery/author-photo.jpg',
//       bio: `Hi, I’m Jibi — <span>a solo traveler, software developer, and illustrator with a poetic soul.</span>`,
//       description1: `I love creating things that blend <strong>technology, art, and emotion</strong>. 
//                    Whether it’s building interactive websites, illustrating dreamy landscapes, or writing 
//                    verses inspired by my journeys, I pour my heart into every creation.`,
//       description2: `My work often reflects the <em>stories I’ve lived and the places I’ve wandered</em>.`,
//       email: 'alfiejibi@gmail.com',
//       social: {
//         instagram: 'https://www.instagram.com/_ji_bi___?igsh=MThtdG5wODM3YjRoeg==',
//         threads: 'https://www.threads.com/@_ji_bi___',
//         youtube: 'https://www.youtube.com/@Codes-nd-Chords_with-Jibi'
//       }
//     };

//     if (!localStorage.getItem(this.contactStorageKey)) {
//       localStorage.setItem(this.contactStorageKey, JSON.stringify(contact));
//     }
//   }

//   getContactData(): ContactInfo | null {
//     const data = localStorage.getItem(this.contactStorageKey);
//     return data ? JSON.parse(data) : null;
//   }


// }









































import { Injectable } from '@angular/core';

export interface GalleryItem {
  id: string;
  title: string;
  imageUrls: string[]; 
  videoUrl?: string; 
  category: string;
  description?: string;  
  thoughts?: string;
  memory?: string;

}


export interface ContactInfo {
  name: string;
  photo: string;
  bio: string;
  description1: string;
  description2: string;
  email: string;
  social: {
    instagram: string;
    threads: string;
    youtube: string;
  };
}

export interface UserData {
  username: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class GalleryService {

  private storageKey = 'galleryData';
  private heroStorageKey = 'heroImages';

  private contactStorageKey = 'contactData'; // ✅ new
 private userStorageKey = 'user';   // ✅ new



  seedInitialData(): void {
    const initialData: GalleryItem[] = [
      {
        id: '1', title: 'Angular Developer', imageUrls: ['/assets/gallery/Developer-img36..png'], category: 'Developer', description: 'Crafting responsive, dynamic, and elegant web applications with Angular’s ecosystem',
        thoughts: 'A well-structured module is as satisfying as a completed puzzle',
        memory: 'Late nights tweaking CSS until the layout felt just right'
      },

      {
        id: '2', title: 'React Native App Developer', imageUrls: ['/assets/gallery/Developer-img43.png'], category: 'Developer',
        description: 'Creating mobile applications with React Native that run seamlessly on both iOS and Android',
        thoughts: 'Sometimes the best feature is the one the user doesn’t even notice — because it just works',
        memory: 'That day when I tested my app on a real device — and it looked even better than on the simulator'
      },


      {
        id: '3', title: 'Web Developer', imageUrls: ['/assets/gallery/Developer-img40.png'], category: 'Developer',
        description: 'Designing and developing responsive, accessible, and engaging websites',
        thoughts: 'There’s nothing like seeing a site load perfectly after hours of tweaking CSS',
        memory: 'Staying up late perfecting an animation just because it felt right'
      },

      {
        id: '4', title: 'Dal Lake', imageUrls: [
          '/assets/gallery/travel-dalLake-img1.png',
          '/assets/gallery/travel-dalLake-img2.png',

        ], category: 'Traveler',
        description: 'A stage for Kashmir’s timeless beauty — changing its colors from soft dawn pastels to the deep blues of twilight.',
        thoughts: 'I could watch the floating gardens for hours and still not understand how nature and people coexist so effortlessly here',
        memory: 'Drifting lazily in a shikara at sunset, the mountains turning orange and pink in the fading light'
      },

      {
        id: '5', title: 'Gulmarg', imageUrls: ['/assets/gallery/travel-gulmarg-img1.png', '/assets/gallery/travel-gulmarg-img2.png', '/assets/gallery/travel-gulmarg-img3.png'], category: 'Traveler',
        description: 'A serene escape where the scent of pine mingles with the chill mountain air, and every breath feels pure',
        thoughts: 'There’s a purity in these mountains that refreshes not just the body but the soul',
        memory: 'Riding the Gondola up to Apharwat Peak and feeling the world open up beneath my feet in stunning panoramic vistas'
      },


      {
        id: '6', title: 'Sonamarg', imageUrls: ['/assets/gallery/travel-sonamarg-img1.png', '/assets/gallery/travel-sonamarg-img2.png'], category: 'Traveler',
        description: 'Crystal-clear streams weave through the valley, their melodies blending with the soft rustle of the pine forests',
        thoughts: 'The raw beauty of Sonamarg humbles you, reminding you of how small yet connected we are',
        memory: 'Riding a pony through verdant meadows, with the backdrop of glaciers glinting in the sunlight'
      },

      {
        id: '7', title: 'ABC Valley ', imageUrls: ['/assets/gallery/travel-abc-valley-img1.png', '/assets/gallery/travel-abc-valley-img2.png', '/assets/gallery/travel-abc-valley-img3.png'], category: 'Traveler',
        description: 'Aru Valley - Betaab Valley - Chandanwari Valley | A tranquil village surrounded by lush green pastures and majestic snow-capped Himalayan peaks',
        thoughts: 'Every visit here reminds me of the mountains’ silent strength and gentle embrace',
        memory: 'Feeling the crisp mountain air as snowflakes gently fall, turning the valley into a pristine white haven'
      },


      {
        id: '8', title: 'Ladakh', imageUrls: ['/assets/gallery/travel-ladakh-img1.png', '/assets/gallery/travel-ladakh-img2.png', '/assets/gallery/travel-abc-valley-img3.png'], category: 'Traveler',
        description: 'A vast canvas of rugged mountains painted in hues of ochre, rust, and slate under an endless sapphire sky',
        thoughts: 'To visit Ladakh is to confront your own limits — of endurance, wonder, and humility',
        memory: 'Riding a motorbike along the winding roads of the Indus Valley, every turn revealing more jaw-dropping views'
      },


      {
        id: '9', title: 'Illustrator', imageUrls: ['/assets/gallery/illustraion-img4.png', '/assets/gallery/illustrator-img4.png', '/assets/gallery/illustration-img3.png'], category: 'Illustrator',
        description: 'Light, texture, and emotion stitched together into a single frame',
        thoughts: 'Colors don’t just fill spaces, they change moods',
        memory: 'The thrill of seeing an illustration printed for the first time — my idea, out in the world.'
      },


      {
        id: '10', title: 'Letters to the World', imageUrls: ['/assets/gallery/writer-img4.png'], category: 'Writer',
        description: 'A mind in constant conversation with itself, spilling ideas onto paper before they escape',
        thoughts: 'Some days the story writes itself… other days, I have to chase it down',
        memory: 'Staying up past midnight to finish a chapter, even though no one was waiting for it'
      },



      {
        id: '11', title: 'My Voice', imageUrls: ['/assets/gallery/singer-img2.png', '/assets/gallery/singer-img6.png'],
        videoUrl: '/assets/gallery/singer-video1.mp4',
        category: 'Singer',
        description: 'A voice that carries both melody and meaning, bridging the gap between hearts',
        thoughts: 'Some days I sing to be heard, other days I sing to heal',
        memory: 'That one song that always brings tears — no matter how many times I sing it'
      },


      // { id: '10',title: 'downloadaa', imageUrls: ['/assets/gallery/download (1).jpeg'] , category: 'Cities',
      //   description: 'Cityscape capturing the hustle.',
      //   thoughts: 'Busy streets with endless stories.',
      //   memory: 'Photographed during a city tour.'},


      // {id: '11', title: 'downloadbb', imageUrls: ['/assets/gallery/download (2).jpeg'], category: 'Cities',
      //   description: 'Night view of city lights.',
      //   thoughts: 'The city never sleeps.',
      //   memory: 'Shot during a late-night walk.' },


    ];
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(initialData));
    }
  }

  // Seed hero images
  seedHeroImages(): void {
    const heroImages = [
      { id: 'h1', imageUrl: 'assets/gallery/travel-img2.png' },
      { id: 'h2', imageUrl: 'assets/gallery/singer-img5.png' },
      { id: 'h3', imageUrl: 'assets/gallery/dreamer-common-img1.png' },
      { id: 'h4', imageUrl: 'assets/gallery/singer-img14.png' },
      { id: 'h5', imageUrl: 'assets/gallery/writer-img7.png' },
      { id: 'h6', imageUrl: 'assets/gallery/Developer-img46.png' },

    ];
    if (!localStorage.getItem(this.heroStorageKey)) {
      localStorage.setItem(this.heroStorageKey, JSON.stringify(heroImages));
    }
  }


  // Get hero images
  getHeroImages(): { id: string; imageUrl: string }[] {
    const data = localStorage.getItem(this.heroStorageKey);
    return data ? JSON.parse(data) : [];
  }

  // Get gallery items
  getGalleryItems(): GalleryItem[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }




  getGalleryItemById(id: string): GalleryItem | undefined {
    return this.getGalleryItems().find(item => item.id === id);
  }

  // Add new item
  addGalleryItem(item: GalleryItem): void {
    const current = this.getGalleryItems();
    current.push(item);
    localStorage.setItem(this.storageKey, JSON.stringify(current));
  }

  // Clear all (optional utility)
  clearGallery(): void {
    localStorage.removeItem(this.storageKey);
  }



seedContactData(): void {

     const contact: ContactInfo = {
      name: 'Jibi Babu',
      photo: '/assets/gallery/author-photo.jpg',
      bio: `Hi, I’m Jibi — <span>a solo traveler, software developer, and illustrator with a poetic soul.</span>`,
      description1: `I love creating things that blend <strong>technology, art, and emotion</strong>. 
                   Whether it’s building interactive websites, illustrating dreamy landscapes, or writing 
                   verses inspired by my journeys, I pour my heart into every creation.`,
      description2: `My work often reflects the <em>stories I’ve lived and the places I’ve wandered</em>.`,
      email: 'alfiejibi@gmail.com',
      social: {
        instagram: 'https://www.instagram.com/_ji_bi___?igsh=MThtdG5wODM3YjRoeg==',
        threads: 'https://www.threads.com/@_ji_bi___',
        youtube: 'https://www.youtube.com/@Codes-nd-Chords_with-Jibi'
      }
    };

    if (!localStorage.getItem(this.contactStorageKey)) {
      localStorage.setItem(this.contactStorageKey, JSON.stringify(contact));
    }
  }

  getContactData(): ContactInfo | null {
    const data = localStorage.getItem(this.contactStorageKey);
    return data ? JSON.parse(data) : null;
  }










  // // ✅ User-related methods
  //  // ✅ Save user
  // saveUser(username: string, message: string): void {
  //   const user: UserData = { username, message };
  //   localStorage.setItem(this.userStorageKey, JSON.stringify(user));
  // }

  // // ✅ Get user
  // getUser(): UserData | null {
  //   const data = localStorage.getItem(this.userStorageKey);
  //   return data ? JSON.parse(data) : null;
  // }

  // // ✅ Clear user
  // clearUser(): void {
  //   localStorage.removeItem(this.userStorageKey);
  // }


 saveUser(userName: string) {
    const user = { username: userName };
    localStorage.setItem('user', JSON.stringify(user));
  }

  // ✅ Update only the message for the stored user
  saveUserMessage(message: string) {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      user.userMessage = message;   // add/update message
      localStorage.setItem('user', JSON.stringify(user));
    }
  }

  // ✅ Optional: fetch stored user
  getUser() {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  }


}