import { Component, OnInit, OnDestroy, ViewChild, ElementRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Artwork, Location, Placement } from '../../models';
import { environment } from '@env/environment';

@Component({
  selector: 'app-ar-viewer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <section class="ar-page">
      <!-- Main AR Container -->
      <div class="ar-container">
        <!-- Placeholder when no artwork selected -->
        <div *ngIf="!selectedArtwork" class="ar-placeholder">
          <div class="placeholder-icon">🎨</div>
          <h3>Select an Artwork</h3>
          <p>Choose an artwork from the sidebar or <a routerLink="/gallery">browse the gallery</a></p>
        </div>
        
        <!-- Model Viewer -->
        <model-viewer
          #modelViewer
          *ngIf="selectedArtwork"
          [attr.src]="getModelUrl()"
          [attr.alt]="selectedArtwork?.name"
          camera-controls
          auto-rotate
          ar
          ar-modes="webxr scene-viewer quick-look"
          ar-scale="auto"
          shadow-intensity="1"
          exposure="0.8"
          environment-image="neutral"
          (ar-status)="onArStatus($event)"
          (load)="onModelLoad()"
          (error)="onModelError($event)">
          
          <!-- AR Button Slot -->
          <button slot="ar-button" class="ar-launch-btn">
            <span>📱</span> View in Your Space
          </button>
          
          <!-- Loading -->
          <div slot="progress-bar" class="progress-bar">
            <div class="progress-fill"></div>
          </div>
        </model-viewer>
        
        <!-- Controls -->
        <div *ngIf="selectedArtwork" class="ar-controls">
          <button class="control-btn" (click)="resetView()" title="Reset View">
            ↺
          </button>
          <button class="control-btn" (click)="toggleRotation()" [class.active]="autoRotate" title="Auto Rotate">
            ⟳
          </button>
          <button class="control-btn primary" (click)="launchAR()" title="Launch AR">
            AR
          </button>
          <button class="control-btn" (click)="zoomIn()" title="Zoom In">
            +
          </button>
          <button class="control-btn" (click)="zoomOut()" title="Zoom Out">
            −
          </button>
        </div>
        
        <!-- AR Status -->
        <div *ngIf="arStatus" class="ar-status" [class]="arStatus">
          {{ arStatusMessage }}
        </div>
      </div>
      
      <!-- Sidebar -->
      <aside class="ar-sidebar">
        <!-- Selected Artwork -->
        <div class="sidebar-section">
          <h3 class="sidebar-title">Selected Artwork</h3>
          <div *ngIf="selectedArtwork" class="selected-artwork">
            <div class="artwork-preview">
              <img *ngIf="selectedArtwork.thumbnailUrl" [src]="getThumbnailUrl(selectedArtwork.thumbnailUrl)" [alt]="selectedArtwork.name">
              <span *ngIf="!selectedArtwork.thumbnailUrl" class="preview-emoji">{{ getTypeEmoji(selectedArtwork.type) }}</span>
            </div>
            <div class="artwork-details">
              <h4>{{ selectedArtwork.name }}</h4>
              <p>{{ selectedArtwork.artist }} • {{ selectedArtwork.year }}</p>
              <p class="description">{{ selectedArtwork.description }}</p>
            </div>
          </div>
          <div *ngIf="!selectedArtwork" class="empty-selection">
            <p>No artwork selected</p>
          </div>
        </div>
        
        <!-- Locations -->
        <div class="sidebar-section">
          <h3 class="sidebar-title">Museum Locations</h3>
          <div class="location-list">
            <div 
              *ngFor="let location of locations"
              class="location-item"
              [class.selected]="selectedLocation?.id === location.id"
              (click)="selectLocation(location)">
              <div class="location-name">{{ location.name }}</div>
              <div class="location-museum">{{ location.museum }}</div>
            </div>
          </div>
        </div>
        
        <!-- Quick Select -->
        <div class="sidebar-section">
          <h3 class="sidebar-title">Quick Select</h3>
          <div class="quick-select">
            <div 
              *ngFor="let artwork of artworks.slice(0, 4)"
              class="quick-item"
              [class.selected]="selectedArtwork?.id === artwork.id"
              (click)="selectArtwork(artwork)">
              <span class="quick-emoji">{{ getTypeEmoji(artwork.type) }}</span>
              <span class="quick-name">{{ artwork.name }}</span>
            </div>
          </div>
        </div>
        
        <!-- AR Instructions -->
        <div class="sidebar-section instructions">
          <h3 class="sidebar-title">How to Use AR</h3>
          <ol>
            <li>Select an artwork above</li>
            <li>Click "View in Your Space" or AR button</li>
            <li>Point camera at a flat surface</li>
            <li>Tap to place the artwork</li>
            <li>Pinch to resize, drag to move</li>
          </ol>
        </div>
      </aside>
    </section>
  `,
  styles: [`
    .ar-page {
      display: flex;
      height: calc(100vh - 72px);
    }
    
    .ar-container {
      flex: 1;
      position: relative;
      background: var(--color-bg-elevated);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .ar-placeholder {
      text-align: center;
      padding: 40px;
    }
    
    .placeholder-icon {
      width: 120px;
      height: 120px;
      border: 2px dashed var(--color-border);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
      font-size: 48px;
      opacity: 0.5;
    }
    
    .ar-placeholder h3 {
      font-family: var(--font-display);
      font-size: 28px;
      margin-bottom: 12px;
    }
    
    .ar-placeholder p {
      color: var(--color-text-muted);
    }
    
    .ar-placeholder a {
      color: var(--color-accent);
    }
    
    model-viewer {
      width: 100%;
      height: 100%;
      background: var(--color-bg-elevated);
    }
    
    .ar-launch-btn {
      background: var(--color-accent);
      color: var(--color-bg);
      border: none;
      padding: 16px 32px;
      font-family: var(--font-body);
      font-size: 16px;
      font-weight: 500;
      border-radius: var(--radius-md);
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all var(--transition-base);
    }
    
    .ar-launch-btn:hover {
      background: var(--color-accent-hover);
      transform: scale(1.05);
    }
    
    .progress-bar {
      width: 200px;
      height: 4px;
      background: var(--color-border);
      border-radius: 2px;
      overflow: hidden;
    }
    
    .progress-fill {
      height: 100%;
      background: var(--color-accent);
      animation: progress 2s ease-in-out infinite;
    }
    
    @keyframes progress {
      0% { width: 0%; }
      50% { width: 100%; }
      100% { width: 0%; }
    }
    
    .ar-controls {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 12px;
      background: rgba(0, 0, 0, 0.8);
      padding: 16px 24px;
      border-radius: var(--radius-lg);
      backdrop-filter: blur(8px);
    }
    
    .control-btn {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      color: var(--color-text);
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all var(--transition-base);
      font-size: 20px;
    }
    
    .control-btn:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }
    
    .control-btn.active {
      background: var(--color-accent);
      border-color: var(--color-accent);
      color: var(--color-bg);
    }
    
    .control-btn.primary {
      background: var(--color-accent);
      border-color: var(--color-accent);
      color: var(--color-bg);
      width: 64px;
      height: 64px;
      font-weight: bold;
    }
    
    .control-btn.primary:hover {
      background: var(--color-accent-hover);
    }
    
    .ar-status {
      position: absolute;
      top: 24px;
      left: 50%;
      transform: translateX(-50%);
      padding: 12px 24px;
      border-radius: var(--radius-md);
      font-size: 14px;
      font-weight: 500;
      animation: fadeIn 0.3s ease;
    }
    
    .ar-status.session-started {
      background: rgba(124, 185, 124, 0.2);
      color: var(--color-success);
    }
    
    .ar-status.failed {
      background: rgba(212, 84, 84, 0.2);
      color: var(--color-danger);
    }
    
    .ar-sidebar {
      width: 360px;
      background: var(--color-bg-elevated);
      border-left: 1px solid var(--color-border);
      padding: 24px;
      overflow-y: auto;
    }
    
    .sidebar-section {
      margin-bottom: 32px;
    }
    
    .sidebar-title {
      font-family: var(--font-display);
      font-size: 14px;
      font-weight: 500;
      color: var(--color-accent);
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 16px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--color-border);
    }
    
    .selected-artwork {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: 16px;
    }
    
    .artwork-preview {
      width: 100%;
      height: 120px;
      background: var(--color-bg);
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
      overflow: hidden;
    }
    
    .artwork-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .preview-emoji {
      font-size: 48px;
      opacity: 0.5;
    }
    
    .artwork-details h4 {
      font-family: var(--font-display);
      font-size: 20px;
      margin-bottom: 4px;
    }
    
    .artwork-details p {
      font-size: 13px;
      color: var(--color-text-muted);
      margin-bottom: 8px;
    }
    
    .artwork-details .description {
      font-size: 12px;
      line-height: 1.5;
    }
    
    .empty-selection {
      padding: 24px;
      text-align: center;
      color: var(--color-text-muted);
    }
    
    .location-list,
    .quick-select {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .location-item,
    .quick-item {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      padding: 12px 16px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      transition: all var(--transition-base);
    }
    
    .location-item:hover,
    .location-item.selected,
    .quick-item:hover,
    .quick-item.selected {
      border-color: var(--color-accent);
    }
    
    .location-item.selected,
    .quick-item.selected {
      background: rgba(201, 169, 98, 0.1);
    }
    
    .location-name {
      font-weight: 500;
      margin-bottom: 4px;
    }
    
    .location-museum {
      font-size: 12px;
      color: var(--color-text-muted);
    }
    
    .quick-item {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .quick-emoji {
      font-size: 24px;
    }
    
    .quick-name {
      font-size: 14px;
    }
    
    .instructions ol {
      padding-left: 20px;
      color: var(--color-text-muted);
      font-size: 13px;
    }
    
    .instructions li {
      margin-bottom: 8px;
      line-height: 1.4;
    }
    
    @media (max-width: 1024px) {
      .ar-sidebar {
        display: none;
      }
    }
    
    @media (max-width: 768px) {
      .ar-controls {
        padding: 12px 16px;
        gap: 8px;
      }
      
      .control-btn {
        width: 40px;
        height: 40px;
        font-size: 16px;
      }
      
      .control-btn.primary {
        width: 56px;
        height: 56px;
      }
    }
  `]
})
export class ArViewerComponent implements OnInit, OnDestroy {
  @ViewChild('modelViewer') modelViewerRef!: ElementRef;
  
  artworks: Artwork[] = [];
  locations: Location[] = [];
  selectedArtwork: Artwork | null = null;
  selectedLocation: Location | null = null;
  
  autoRotate = true;
  arStatus: string | null = null;
  arStatusMessage = '';
  
  private fallbackModelUrl = 'https://modelviewer.dev/shared-assets/models/Astronaut.glb';
  
  constructor(
    private api: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadData();
    
    // Check for artwork ID in route
    this.route.params.subscribe(params => {
      if (params['artworkId']) {
        this.loadArtworkById(params['artworkId']);
      }
    });
  }
  
  ngOnDestroy(): void {
    // Cleanup if needed
  }
  
  loadData(): void {
    // Load artworks
    this.api.getArtworks().subscribe({
      next: (artworks) => {
        this.artworks = artworks;
        // Select first artwork if none selected
        if (!this.selectedArtwork && artworks.length > 0) {
          // Don't auto-select, let user choose
        }
      },
      error: (err) => console.error('Error loading artworks:', err)
    });
    
    // Load locations
    this.api.getLocations().subscribe({
      next: (locations) => {
        this.locations = locations;
        if (locations.length > 0) {
          this.selectedLocation = locations[0];
        }
      },
      error: (err) => console.error('Error loading locations:', err)
    });
  }
  
  loadArtworkById(id: string): void {
    this.api.getArtwork(id).subscribe({
      next: (artwork) => {
        this.selectedArtwork = artwork;
      },
      error: (err) => {
        console.error('Error loading artwork:', err);
        // Navigate to AR page without specific artwork
        this.router.navigate(['/ar']);
      }
    });
  }
  
  selectArtwork(artwork: Artwork): void {
    this.selectedArtwork = artwork;
  }
  
  selectLocation(location: Location): void {
    this.selectedLocation = location;
  }
  
  getModelUrl(): string {
    if (!this.selectedArtwork) return this.fallbackModelUrl;
    
    const url = this.selectedArtwork.modelUrl;
    
    // If it's already a full URL, use it directly
    if (url.startsWith('http')) {
      return url;
    }
    
    // Build full URL from backend
    // modelUrl: '/assets/models/test.glb' -> 'http://localhost:3000/assets/models/test.glb'
    const baseUrl = 'http://localhost:3000';
    return `${baseUrl}${url}`;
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
    if (url.startsWith('http')) {
      return url;
    }
    return `http://localhost:3000${url}`;
  }
  
  get modelViewer(): any {
    return this.modelViewerRef?.nativeElement;
  }
  
  resetView(): void {
    if (this.modelViewer) {
      this.modelViewer.cameraOrbit = 'auto auto auto';
      this.modelViewer.fieldOfView = 'auto';
    }
  }
  
  toggleRotation(): void {
    this.autoRotate = !this.autoRotate;
    if (this.modelViewer) {
      this.modelViewer.autoRotate = this.autoRotate;
    }
  }
  
  launchAR(): void {
    if (this.modelViewer && this.modelViewer.canActivateAR) {
      this.modelViewer.activateAR();
    } else {
      this.arStatus = 'failed';
      this.arStatusMessage = 'AR not supported on this device';
      setTimeout(() => {
        this.arStatus = null;
      }, 3000);
    }
  }
  
  zoomIn(): void {
    if (this.modelViewer) {
      const currentFov = parseFloat(this.modelViewer.getFieldOfView()) || 45;
      this.modelViewer.fieldOfView = `${Math.max(10, currentFov - 5)}deg`;
    }
  }
  
  zoomOut(): void {
    if (this.modelViewer) {
      const currentFov = parseFloat(this.modelViewer.getFieldOfView()) || 45;
      this.modelViewer.fieldOfView = `${Math.min(90, currentFov + 5)}deg`;
    }
  }
  
  onArStatus(event: any): void {
    console.log('AR Status:', event);
    this.arStatus = event.detail.status;
    
    switch (event.detail.status) {
      case 'session-started':
        this.arStatusMessage = 'AR session started - point at a surface';
        break;
      case 'object-placed':
        this.arStatusMessage = 'Artwork placed!';
        break;
      case 'failed':
        this.arStatusMessage = 'AR failed to start';
        break;
      default:
        this.arStatusMessage = '';
    }
    
    // Clear status after a delay
    if (this.arStatus !== 'session-started') {
      setTimeout(() => {
        this.arStatus = null;
      }, 3000);
    }
  }
  
  onModelLoad(): void {
    console.log('Model loaded successfully');
  }
  
  onModelError(event: any): void {
    console.error('Model error:', event);
  }
}