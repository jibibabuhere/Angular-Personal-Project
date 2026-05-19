// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-nav-bar',
//   imports: [],
//   templateUrl: './nav-bar.html',
//   styleUrl: './nav-bar.scss'
// })
// export class NavBar {

// }

import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule, RouterModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss'
})
export class NavBar {
   menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

}
