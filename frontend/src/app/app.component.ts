import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <a routerLink="/" class="logo">
        <div class="logo-icon"></div>
        <span class="logo-text">Museum<span class="accent">AR</span></span>
      </a>
      
      <nav class="nav">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-link">
          Home
        </a>
        <a routerLink="/gallery" routerLinkActive="active" class="nav-link">
          Gallery
        </a>
        <a routerLink="/ar" routerLinkActive="active" class="nav-link">
          AR View
        </a>
        <a routerLink="/admin" routerLinkActive="active" class="nav-link">
          Admin
        </a>
      </nav>
      
      <button class="menu-toggle" (click)="toggleMenu()">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
    
    <!-- Mobile menu -->
    <div class="mobile-menu" [class.open]="menuOpen" (click)="closeMenu()">
      <nav class="mobile-nav">
        <a routerLink="/" (click)="closeMenu()">Home</a>
        <a routerLink="/gallery" (click)="closeMenu()">Gallery</a>
        <a routerLink="/ar" (click)="closeMenu()">AR View</a>
        <a routerLink="/admin" (click)="closeMenu()">Admin</a>
      </nav>
    </div>
    
    <main class="main">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 72px;
      background: linear-gradient(180deg, var(--color-bg) 0%, transparent 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;
      z-index: 100;
    }
    
    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
    }
    
    .logo-icon {
      width: 40px;
      height: 40px;
      border: 2px solid var(--color-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    
    .logo-icon::before {
      content: '';
      position: absolute;
      width: 20px;
      height: 20px;
      border: 1px solid var(--color-accent);
      transform: rotate(45deg);
    }
    
    .logo-text {
      font-family: var(--font-display);
      font-size: 24px;
      font-weight: 400;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: var(--color-text);
    }
    
    .logo-text .accent {
      color: var(--color-accent);
    }
    
    .nav {
      display: flex;
      gap: 8px;
    }
    
    .nav-link {
      background: transparent;
      border: 1px solid var(--color-border);
      color: var(--color-text);
      padding: 10px 20px;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      text-decoration: none;
      border-radius: var(--radius-sm);
      transition: all var(--transition-base);
    }
    
    .nav-link:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }
    
    .nav-link.active {
      background: var(--color-accent);
      border-color: var(--color-accent);
      color: var(--color-bg);
    }
    
    .menu-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 8px;
    }
    
    .menu-toggle span {
      width: 24px;
      height: 2px;
      background: var(--color-text);
      transition: all var(--transition-fast);
    }
    
    .mobile-menu {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.95);
      z-index: 99;
      opacity: 0;
      visibility: hidden;
      transition: all var(--transition-base);
    }
    
    .mobile-menu.open {
      opacity: 1;
      visibility: visible;
    }
    
    .mobile-nav {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      gap: 24px;
    }
    
    .mobile-nav a {
      font-family: var(--font-display);
      font-size: 32px;
      color: var(--color-text);
      text-decoration: none;
      transition: color var(--transition-fast);
    }
    
    .mobile-nav a:hover {
      color: var(--color-accent);
    }
    
    .main {
      padding-top: 72px;
      min-height: 100vh;
    }
    
    @media (max-width: 768px) {
      .header {
        padding: 0 16px;
      }
      
      .logo-text {
        font-size: 18px;
        letter-spacing: 2px;
      }
      
      .nav {
        display: none;
      }
      
      .menu-toggle {
        display: flex;
      }
      
      .mobile-menu {
        display: block;
      }
    }
  `]
})
export class AppComponent {
  menuOpen = false;
  
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }
  
  closeMenu(): void {
    this.menuOpen = false;
  }
}
