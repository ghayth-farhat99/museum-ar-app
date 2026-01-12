import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="hero">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1 class="hero-title">
          Experience Art<br>
          <em>Beyond Boundaries</em>
        </h1>
        <p class="hero-subtitle">
          Place masterpiece statues and paintings in museum spaces using augmented reality.
          Reimagine how art lives in physical spaces.
        </p>
        <div class="hero-actions">
          <a routerLink="/ar" class="btn btn-primary">
            <span>🔮</span> Launch AR Experience
          </a>
          <a routerLink="/gallery" class="btn btn-secondary">
            <span>🖼️</span> Browse Gallery
          </a>
        </div>
      </div>
      
      <div class="features">
        <div class="feature">
          <div class="feature-icon">📱</div>
          <h3>Camera AR</h3>
          <p>Use your device camera to place art in real-world environments</p>
        </div>
        <div class="feature">
          <div class="feature-icon">🗿</div>
          <h3>3D Models</h3>
          <p>High-quality 3D statues and paintings ready for AR placement</p>
        </div>
        <div class="feature">
          <div class="feature-icon">🏛️</div>
          <h3>Museum Locations</h3>
          <p>Predefined spots in famous museums around the world</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: calc(100vh - 72px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      padding: 40px;
    }
    
    .hero-bg {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, var(--color-accent) 0%, transparent 70%);
      opacity: 0.05;
      pointer-events: none;
    }
    
    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 800px;
      animation: fadeIn 0.8s ease;
    }
    
    .hero-title {
      font-family: var(--font-display);
      font-size: clamp(48px, 10vw, 96px);
      font-weight: 300;
      line-height: 1.1;
      margin-bottom: 24px;
      letter-spacing: -2px;
    }
    
    .hero-title em {
      font-style: italic;
      color: var(--color-accent);
    }
    
    .hero-subtitle {
      font-size: 18px;
      font-weight: 300;
      color: var(--color-text-muted);
      max-width: 500px;
      line-height: 1.6;
      margin: 0 auto 48px;
    }
    
    .hero-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
    }
    
    .features {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
      margin-top: 80px;
      max-width: 1000px;
      width: 100%;
      position: relative;
      z-index: 1;
    }
    
    .feature {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: 32px 24px;
      text-align: center;
      transition: all var(--transition-base);
    }
    
    .feature:hover {
      border-color: var(--color-accent);
      transform: translateY(-4px);
    }
    
    .feature-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }
    
    .feature h3 {
      font-family: var(--font-display);
      font-size: 24px;
      margin-bottom: 8px;
    }
    
    .feature p {
      font-size: 14px;
      color: var(--color-text-muted);
      line-height: 1.5;
    }
    
    @media (max-width: 768px) {
      .features {
        grid-template-columns: 1fr;
        margin-top: 60px;
      }
      
      .hero {
        padding: 24px;
      }
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class HomeComponent {}
