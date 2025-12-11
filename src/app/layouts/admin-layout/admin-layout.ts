import { Component } from '@angular/core';
import { RouterOutlet  } from '@angular/router';
import { BackButtonComponent } from "@app/core/components/back-button/back-button.component";
import { RouterLinkActive, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.scss'],
  imports: [RouterOutlet, BackButtonComponent, RouterLinkActive,RouterLink]
})
export class AdminLayoutComponent {
  collapsed = false;           // mode desktop
  sidebarOpenMobile = false;   // mode mobile

  // TOUCH SWIPE VARIABLES
  private startX = 0;
  private currentX = 0;
  private isSwiping = false;

  toggleSidebar() {
    if (window.innerWidth < 768) {
      this.sidebarOpenMobile = !this.sidebarOpenMobile;
    } else {
      this.collapsed = !this.collapsed;
    }
  }

  /* ----------------- TOUCH START ----------------- */
  onTouchStart(event: TouchEvent) {
    this.startX = event.touches[0].clientX;
    this.isSwiping = true;
  }

  /* ----------------- TOUCH MOVE ------------------ */
  onTouchMove(event: TouchEvent) {
    if (!this.isSwiping) return;

    this.currentX = event.touches[0].clientX;

    const delta = this.currentX - this.startX;

    // Swipe from left → open sidebar
    if (delta > 80 && !this.sidebarOpenMobile) {
      this.sidebarOpenMobile = true;
      this.isSwiping = false;
    }

    // Swipe to the left → close sidebar
    if (delta < -80 && this.sidebarOpenMobile) {
      this.sidebarOpenMobile = false;
      this.isSwiping = false;
    }
  }

  /* ----------------- TOUCH END ------------------ */
  onTouchEnd() {
    this.isSwiping = false;
  }
}
