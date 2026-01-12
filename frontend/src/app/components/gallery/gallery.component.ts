import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Artwork, ArtworkType } from '../../models';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page gallery-page">
      <div class="page-header">
        <h1 class="page-title">Art Gallery</h1>
        <p class="page-subtitle">Select artwork to place in your AR experience</p>
      </div>
      
      <!-- Filters -->
      <div class="filters">
        <button 
          *ngFor="let filter of filters"
          class="filter-btn"
          [class.active]="currentFilter === filter.value"
          (click)="setFilter(filter.value)">
          {{ filter.label }}
        </button>
      </div>
      
      <!-- Loading -->
      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading artworks...</p>
      </div>
      
      <!-- Error -->
      <div *ngIf="error" class="error-message">
        <p>{{ error }}</p>
        <button class="btn btn-secondary" (click)="loadArtworks()">Retry</button>
      </div>
      
      <!-- Gallery Grid -->
      <div *ngIf="!loading && !error" class="gallery-grid">
        <div 
          *ngFor="let artwork of filteredArtworks"
          class="artwork-card"
          (click)="selectArtwork(artwork)">
          <div class="artwork-image">
            <img *ngIf="artwork.thumbnailUrl" [src]="getThumbnailUrl(artwork.thumbnailUrl)" [alt]="artwork.name" (error)="onImageError($event)">
            <span *ngIf="!artwork.thumbnailUrl" class="artwork-placeholder">{{ getTypeEmoji(artwork.type) }}</span>
            <span class="artwork-type-badge">{{ artwork.type }}</span>
          </div>
          <div class="artwork-info">
            <h3 class="artwork-title">{{ artwork.name }}</h3>
            <p class="artwork-artist">{{ artwork.artist }}</p>
            <div class="artwork-meta">
              <span class="artwork-year">{{ artwork.year }}</span>
              <a 
                [routerLink]="['/ar', artwork.id]" 
                class="artwork-action"
                (click)="$event.stopPropagation()">
                View in AR
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Empty State -->
      <div *ngIf="!loading && !error && filteredArtworks.length === 0" class="empty-state">
        <div class="empty-icon">🎨</div>
        <h3>No artworks found</h3>
        <p>Try selecting a different filter</p>
      </div>
    </section>
  `,
  styles: [`
    .gallery-page {
      max-width: 1400px;
      margin: 0 auto;
    }
    
    .filters {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-bottom: 40px;
      flex-wrap: wrap;
    }
    
    .filter-btn {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      color: var(--color-text-muted);
      padding: 8px 20px;
      font-size: 13px;
      font-weight: 400;
      cursor: pointer;
      transition: all var(--transition-base);
      border-radius: 20px;
    }
    
    .filter-btn:hover,
    .filter-btn.active {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }
    
    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }
    
    .artwork-card {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      overflow: hidden;
      cursor: pointer;
      transition: all var(--transition-base);
    }
    
    .artwork-card:hover {
      transform: translateY(-8px);
      border-color: var(--color-accent);
      box-shadow: var(--shadow-lg);
    }
    
    .artwork-image {
      width: 100%;
      height: 240px;
      background: var(--color-bg-elevated);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }
    
    .artwork-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .artwork-placeholder {
      font-size: 64px;
      opacity: 0.3;
    }
    
    .artwork-type-badge {
      position: absolute;
      top: 12px;
      right: 12px;
      background: rgba(0, 0, 0, 0.7);
      color: var(--color-accent);
      padding: 4px 12px;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 1px;
      text-transform: uppercase;
      border-radius: 20px;
      backdrop-filter: blur(4px);
    }
    
    .artwork-info {
      padding: 20px;
    }
    
    .artwork-title {
      font-family: var(--font-display);
      font-size: 22px;
      font-weight: 500;
      margin-bottom: 6px;
    }
    
    .artwork-artist {
      color: var(--color-text-muted);
      font-size: 14px;
      margin-bottom: 12px;
    }
    
    .artwork-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .artwork-year {
      font-size: 12px;
      color: var(--color-accent-dim);
    }
    
    .artwork-action {
      background: var(--color-accent);
      color: var(--color-bg);
      border: none;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 500;
      text-decoration: none;
      border-radius: var(--radius-sm);
      transition: background var(--transition-fast);
    }
    
    .artwork-action:hover {
      background: var(--color-accent-hover);
      color: var(--color-bg);
    }
    
    .loading,
    .empty-state {
      text-align: center;
      padding: 60px 20px;
    }
    
    .spinner {
      width: 48px;
      height: 48px;
      border: 3px solid var(--color-border);
      border-top-color: var(--color-accent);
      border-radius: 50%;
      margin: 0 auto 16px;
      animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
      opacity: 0.5;
    }
    
    .empty-state h3 {
      font-family: var(--font-display);
      font-size: 24px;
      margin-bottom: 8px;
    }
    
    .error-message {
      text-align: center;
      padding: 40px;
      color: var(--color-danger);
    }
    
    .error-message button {
      margin-top: 16px;
    }
  `]
})
export class GalleryComponent implements OnInit {
  artworks: Artwork[] = [];
  filteredArtworks: Artwork[] = [];
  loading = true;
  error: string | null = null;
  currentFilter: string | null = null;
  
  filters = [
    { label: 'All Works', value: null },
    { label: 'Statues', value: 'statue' },
    { label: 'Paintings', value: 'painting' },
    { label: 'Reliefs', value: 'relief' }
  ];
  
  constructor(private api: ApiService) {}
  
  ngOnInit(): void {
    this.loadArtworks();
  }
  
  loadArtworks(): void {
    this.loading = true;
    this.error = null;
    
    this.api.getArtworks().subscribe({
      next: (artworks) => {
        this.artworks = artworks;
        this.applyFilter();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load artworks. Please check if the backend is running.';
        this.loading = false;
        console.error('Error loading artworks:', err);
      }
    });
  }
  
  setFilter(type: string | null): void {
    this.currentFilter = type;
    this.applyFilter();
  }
  
  applyFilter(): void {
    if (this.currentFilter) {
      this.filteredArtworks = this.artworks.filter(a => a.type === this.currentFilter);
    } else {
      this.filteredArtworks = [...this.artworks];
    }
  }
  
  getTypeEmoji(type: string): string {
    const emojis: Record<string, string> = {
      statue: '🗿',
      painting: '🖼️',
      relief: '📜'
    };
    return emojis[type] || '🎨';
  }
  
  getThumbnailUrl(url: string): string {
    // If it's already a full URL, use it directly
    if (url.startsWith('http')) {
      return url;
    }
    // Build full URL from backend
    return `http://localhost:3000${url}`;
  }
  
  onImageError(event: Event): void {
    // Hide broken image and show placeholder instead
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }
  
  selectArtwork(artwork: Artwork): void {
    console.log('Selected artwork:', artwork);
  }
}