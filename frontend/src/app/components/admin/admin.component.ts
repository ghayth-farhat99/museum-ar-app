import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Artwork, Location, Placement, CreateArtworkDto, CreateLocationDto, CreatePlacementDto } from '../../models';

type ModalType = 'artwork' | 'location' | 'placement' | null;

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page admin-page">
      <div class="page-header">
        <h1 class="page-title">Admin Panel</h1>
        <p class="page-subtitle">Manage artworks, locations, and placements</p>
      </div>
      
      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">{{ artworks.length }}</div>
          <div class="stat-label">Artworks</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ locations.length }}</div>
          <div class="stat-label">Locations</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ activePlacementsCount }}</div>
          <div class="stat-label">Active Placements</div>
        </div>
      </div>
      
      <!-- Admin Grid -->
      <div class="admin-grid">
        <!-- Artworks -->
        <div class="admin-card">
          <div class="admin-card-header">
            <h2>Artworks</h2>
            <button class="btn btn-primary" (click)="openModal('artwork')">+ Add Artwork</button>
          </div>
          <div class="item-list">
            <div *ngFor="let artwork of artworks" class="list-item">
              <div class="list-item-info">
                <div class="list-item-title">{{ artwork.name }}</div>
                <div class="list-item-meta">{{ artwork.artist }} • {{ artwork.type }}</div>
              </div>
              <div class="list-item-actions">
                <button class="icon-btn" (click)="editArtwork(artwork)" title="Edit">✏️</button>
                <button class="icon-btn danger" (click)="deleteArtwork(artwork)" title="Delete">🗑️</button>
              </div>
            </div>
            <div *ngIf="artworks.length === 0" class="empty-state">
              <p>No artworks yet</p>
            </div>
          </div>
        </div>
        
        <!-- Locations -->
        <div class="admin-card">
          <div class="admin-card-header">
            <h2>Locations</h2>
            <button class="btn btn-primary" (click)="openModal('location')">+ Add Location</button>
          </div>
          <div class="item-list">
            <div *ngFor="let location of locations" class="list-item">
              <div class="list-item-info">
                <div class="list-item-title">{{ location.name }}</div>
                <div class="list-item-meta">{{ location.museum }}</div>
              </div>
              <div class="list-item-actions">
                <button class="icon-btn" (click)="editLocation(location)" title="Edit">✏️</button>
                <button class="icon-btn danger" (click)="deleteLocation(location)" title="Delete">🗑️</button>
              </div>
            </div>
            <div *ngIf="locations.length === 0" class="empty-state">
              <p>No locations yet</p>
            </div>
          </div>
        </div>
        
        <!-- Placements -->
        <div class="admin-card full-width">
          <div class="admin-card-header">
            <h2>Placements</h2>
            <button class="btn btn-primary" (click)="openModal('placement')">+ New Placement</button>
          </div>
          <div class="placement-grid">
            <div *ngFor="let placement of placements" class="placement-item">
              <div class="placement-header">
                <div>
                  <div class="placement-location">{{ getLocationName(placement.locationId) }}</div>
                  <div class="placement-artwork">{{ getArtworkName(placement.artworkId) }}</div>
                </div>
                <span class="placement-status" [class.inactive]="!placement.active">
                  <span class="status-dot"></span>
                  {{ placement.active ? 'Active' : 'Inactive' }}
                </span>
              </div>
              <div class="placement-actions">
                <button class="icon-btn" (click)="togglePlacement(placement)" [title]="placement.active ? 'Deactivate' : 'Activate'">
                  {{ placement.active ? '⏸️' : '▶️' }}
                </button>
                <button class="icon-btn" (click)="editPlacement(placement)" title="Edit">✏️</button>
                <button class="icon-btn danger" (click)="deletePlacement(placement)" title="Delete">🗑️</button>
              </div>
            </div>
            <div *ngIf="placements.length === 0" class="empty-state full-width">
              <p>No placements configured</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Modal -->
      <div class="modal-overlay" [class.active]="modalType !== null" (click)="closeModal()">
        <div class="modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>{{ modalTitle }}</h2>
            <button class="modal-close" (click)="closeModal()">&times;</button>
          </div>
          
          <div class="modal-body">
            <!-- Artwork Form -->
            <ng-container *ngIf="modalType === 'artwork'">
              <div class="form-group">
                <label class="form-label">Name *</label>
                <input type="text" class="form-input" [(ngModel)]="artworkForm.name" placeholder="e.g., David">
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Artist</label>
                  <input type="text" class="form-input" [(ngModel)]="artworkForm.artist" placeholder="e.g., Michelangelo">
                </div>
                <div class="form-group">
                  <label class="form-label">Year</label>
                  <input type="text" class="form-input" [(ngModel)]="artworkForm.year" placeholder="e.g., 1501-1504">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Type *</label>
                <select class="form-select" [(ngModel)]="artworkForm.type">
                  <option value="statue">Statue</option>
                  <option value="painting">Painting</option>
                  <option value="relief">Relief</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">3D Model URL (GLB/GLTF) *</label>
                <input type="url" class="form-input" [(ngModel)]="artworkForm.modelUrl" placeholder="https://...">
              </div>
              <div class="form-group">
                <label class="form-label">Thumbnail URL</label>
                <input type="url" class="form-input" [(ngModel)]="artworkForm.thumbnailUrl" placeholder="https://...">
              </div>
              <div class="form-group">
                <label class="form-label">Description</label>
                <textarea class="form-textarea" [(ngModel)]="artworkForm.description" placeholder="Brief description"></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">Scale</label>
                <input type="number" class="form-input" [(ngModel)]="artworkForm.scale" step="0.1" min="0.1" max="10">
              </div>
            </ng-container>
            
            <!-- Location Form -->
            <ng-container *ngIf="modalType === 'location'">
              <div class="form-group">
                <label class="form-label">Location Name *</label>
                <input type="text" class="form-input" [(ngModel)]="locationForm.name" placeholder="e.g., Main Hall - Center">
              </div>
              <div class="form-group">
                <label class="form-label">Museum / Building *</label>
                <input type="text" class="form-input" [(ngModel)]="locationForm.museum" placeholder="e.g., Louvre Museum">
              </div>
              <div class="form-group">
                <label class="form-label">Description</label>
                <textarea class="form-textarea" [(ngModel)]="locationForm.description" placeholder="Description of the location"></textarea>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Latitude</label>
                  <input type="number" class="form-input" [(ngModel)]="locationForm.lat" step="0.0001" placeholder="48.8606">
                </div>
                <div class="form-group">
                  <label class="form-label">Longitude</label>
                  <input type="number" class="form-input" [(ngModel)]="locationForm.lng" step="0.0001" placeholder="2.3376">
                </div>
              </div>
            </ng-container>
            
            <!-- Placement Form -->
            <ng-container *ngIf="modalType === 'placement'">
              <div class="form-group">
                <label class="form-label">Artwork *</label>
                <select class="form-select" [(ngModel)]="placementForm.artworkId">
                  <option value="">Select artwork...</option>
                  <option *ngFor="let a of artworks" [value]="a.id">{{ a.name }} ({{ a.artist }})</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Location *</label>
                <select class="form-select" [(ngModel)]="placementForm.locationId">
                  <option value="">Select location...</option>
                  <option *ngFor="let l of locations" [value]="l.id">{{ l.name }} - {{ l.museum }}</option>
                </select>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Position X</label>
                  <input type="number" class="form-input" [(ngModel)]="placementForm.posX" step="0.1">
                </div>
                <div class="form-group">
                  <label class="form-label">Position Y</label>
                  <input type="number" class="form-input" [(ngModel)]="placementForm.posY" step="0.1">
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Position Z</label>
                  <input type="number" class="form-input" [(ngModel)]="placementForm.posZ" step="0.1">
                </div>
                <div class="form-group">
                  <label class="form-label">Rotation Y (degrees)</label>
                  <input type="number" class="form-input" [(ngModel)]="placementForm.rotY" step="5">
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Scale</label>
                <input type="number" class="form-input" [(ngModel)]="placementForm.scale" step="0.1" min="0.1" max="10">
              </div>
            </ng-container>
          </div>
          
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="closeModal()">Cancel</button>
            <button class="btn btn-primary" (click)="saveModal()">Save</button>
          </div>
        </div>
      </div>
      
      <!-- Toast -->
      <div class="toast-container">
        <div *ngFor="let toast of toasts" class="toast" [class]="toast.type">
          <span>{{ toast.type === 'success' ? '✓' : '✗' }}</span>
          <span>{{ toast.message }}</span>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .admin-page {
      max-width: 1400px;
      margin: 0 auto;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      margin-bottom: 32px;
    }
    
    .stat-card {
      background: var(--color-bg-elevated);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: 24px;
      text-align: center;
    }
    
    .stat-value {
      font-family: var(--font-display);
      font-size: 42px;
      font-weight: 400;
      color: var(--color-accent);
      margin-bottom: 4px;
    }
    
    .stat-label {
      font-size: 12px;
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .admin-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }
    
    .admin-card {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      padding: 24px;
    }
    
    .admin-card.full-width {
      grid-column: span 2;
    }
    
    .admin-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }
    
    .admin-card-header h2 {
      font-family: var(--font-display);
      font-size: 24px;
    }
    
    .item-list {
      max-height: 400px;
      overflow-y: auto;
    }
    
    .list-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px;
      background: var(--color-bg-elevated);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      margin-bottom: 8px;
    }
    
    .list-item-title {
      font-weight: 500;
      margin-bottom: 4px;
    }
    
    .list-item-meta {
      font-size: 12px;
      color: var(--color-text-muted);
    }
    
    .list-item-actions {
      display: flex;
      gap: 8px;
    }
    
    .icon-btn {
      background: transparent;
      border: 1px solid var(--color-border);
      color: var(--color-text-muted);
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all var(--transition-base);
      font-size: 14px;
    }
    
    .icon-btn:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }
    
    .icon-btn.danger:hover {
      border-color: var(--color-danger);
      color: var(--color-danger);
    }
    
    .placement-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
    
    .placement-item {
      background: var(--color-bg-elevated);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: 16px;
    }
    
    .placement-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 12px;
    }
    
    .placement-location {
      font-weight: 500;
      font-size: 14px;
    }
    
    .placement-artwork {
      font-size: 13px;
      color: var(--color-text-muted);
      margin-top: 4px;
    }
    
    .placement-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      padding: 4px 8px;
      border-radius: 20px;
      background: rgba(124, 185, 124, 0.1);
      color: var(--color-success);
    }
    
    .placement-status.inactive {
      background: rgba(212, 84, 84, 0.1);
      color: var(--color-danger);
    }
    
    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }
    
    .placement-actions {
      display: flex;
      gap: 8px;
    }
    
    .empty-state {
      padding: 32px;
      text-align: center;
      color: var(--color-text-muted);
    }
    
    .empty-state.full-width {
      grid-column: span 2;
    }
    
    /* Modal */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 200;
      opacity: 0;
      visibility: hidden;
      transition: all var(--transition-base);
    }
    
    .modal-overlay.active {
      opacity: 1;
      visibility: visible;
    }
    
    .modal {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      width: 90%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
      transform: scale(0.9);
      transition: transform var(--transition-base);
    }
    
    .modal-overlay.active .modal {
      transform: scale(1);
    }
    
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 1px solid var(--color-border);
    }
    
    .modal-header h2 {
      font-family: var(--font-display);
      font-size: 28px;
    }
    
    .modal-close {
      background: transparent;
      border: none;
      color: var(--color-text-muted);
      font-size: 24px;
      cursor: pointer;
      transition: color var(--transition-fast);
    }
    
    .modal-close:hover {
      color: var(--color-text);
    }
    
    .modal-body {
      padding: 24px;
    }
    
    .modal-footer {
      padding: 24px;
      border-top: 1px solid var(--color-border);
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    
    /* Toast */
    .toast-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .toast {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      padding: 16px 24px;
      border-radius: var(--radius-sm);
      box-shadow: var(--shadow-lg);
      animation: slideIn 0.3s ease;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .toast.success {
      border-left: 3px solid var(--color-success);
    }
    
    .toast.error {
      border-left: 3px solid var(--color-danger);
    }
    
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(100px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    @media (max-width: 1024px) {
      .admin-grid {
        grid-template-columns: 1fr;
      }
      
      .admin-card.full-width {
        grid-column: span 1;
      }
      
      .placement-grid {
        grid-template-columns: 1fr;
      }
      
      .empty-state.full-width {
        grid-column: span 1;
      }
    }
    
    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: 1fr;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminComponent implements OnInit {
  artworks: Artwork[] = [];
  locations: Location[] = [];
  placements: Placement[] = [];
  
  modalType: ModalType = null;
  editingId: string | null = null;
  
  // Form data
  artworkForm: { name: string; artist: string; year: string; type: 'statue' | 'painting' | 'relief'; description: string; modelUrl: string; thumbnailUrl: string; scale: number } = this.getEmptyArtworkForm();
  locationForm = this.getEmptyLocationForm();
  placementForm = this.getEmptyPlacementForm();
  
  toasts: { message: string; type: 'success' | 'error' }[] = [];
  
  constructor(private api: ApiService) {}
  
  ngOnInit(): void {
    this.loadData();
  }
  
  loadData(): void {
    this.api.getArtworks().subscribe({
      next: (data) => this.artworks = data,
      error: (err) => this.showToast('Failed to load artworks', 'error')
    });
    
    this.api.getLocations().subscribe({
      next: (data) => this.locations = data,
      error: (err) => this.showToast('Failed to load locations', 'error')
    });
    
    this.api.getPlacements(undefined, true).subscribe({
      next: (data) => this.placements = data,
      error: (err) => this.showToast('Failed to load placements', 'error')
    });
  }
  
  get activePlacementsCount(): number {
    return this.placements.filter(p => p.active).length;
  }
  
  get modalTitle(): string {
    const prefix = this.editingId ? 'Edit' : 'Add';
    switch (this.modalType) {
      case 'artwork': return `${prefix} Artwork`;
      case 'location': return `${prefix} Location`;
      case 'placement': return `${prefix} Placement`;
      default: return '';
    }
  }
  
  // Form helpers
  getEmptyArtworkForm(): { name: string; artist: string; year: string; type: 'statue' | 'painting' | 'relief'; description: string; modelUrl: string; thumbnailUrl: string; scale: number } {
    return {
      name: '',
      artist: '',
      year: '',
      type: 'statue',
      description: '',
      modelUrl: '',
      thumbnailUrl: '',
      scale: 1.0
    };
  }
  
  getEmptyLocationForm() {
    return {
      name: '',
      museum: '',
      description: '',
      lat: 0,
      lng: 0
    };
  }
  
  getEmptyPlacementForm() {
    return {
      artworkId: '',
      locationId: '',
      posX: 0,
      posY: 0,
      posZ: -2,
      rotY: 0,
      scale: 1.0
    };
  }
  
  // Modal
  openModal(type: ModalType): void {
    this.modalType = type;
    this.editingId = null;
    
    // Reset forms
    this.artworkForm = this.getEmptyArtworkForm();
    this.locationForm = this.getEmptyLocationForm();
    this.placementForm = this.getEmptyPlacementForm();
  }
  
  closeModal(): void {
    this.modalType = null;
    this.editingId = null;
  }
  
  saveModal(): void {
    switch (this.modalType) {
      case 'artwork':
        this.saveArtwork();
        break;
      case 'location':
        this.saveLocation();
        break;
      case 'placement':
        this.savePlacement();
        break;
    }
  }
  
  // Artwork CRUD
  editArtwork(artwork: Artwork): void {
    this.modalType = 'artwork';
    this.editingId = artwork.id;
    this.artworkForm = {
      name: artwork.name,
      artist: artwork.artist,
      year: artwork.year,
      type: artwork.type,
      description: artwork.description,
      modelUrl: artwork.modelUrl,
      thumbnailUrl: artwork.thumbnailUrl || '',
      scale: artwork.scale
    };
  }
  
  saveArtwork(): void {
    if (!this.artworkForm.name || !this.artworkForm.modelUrl) {
      this.showToast('Name and Model URL are required', 'error');
      return;
    }
    
    const data: CreateArtworkDto = {
      name: this.artworkForm.name,
      artist: this.artworkForm.artist,
      year: this.artworkForm.year,
      type: this.artworkForm.type,
      description: this.artworkForm.description,
      modelUrl: this.artworkForm.modelUrl,
      thumbnailUrl: this.artworkForm.thumbnailUrl,
      scale: this.artworkForm.scale
    };
    
    const request = this.editingId
      ? this.api.updateArtwork(this.editingId, data)
      : this.api.createArtwork(data);
    
    request.subscribe({
      next: () => {
        this.showToast('Artwork saved successfully', 'success');
        this.closeModal();
        this.loadData();
      },
      error: () => this.showToast('Failed to save artwork', 'error')
    });
  }
  
  deleteArtwork(artwork: Artwork): void {
    if (!confirm(`Delete "${artwork.name}"?`)) return;
    
    this.api.deleteArtwork(artwork.id).subscribe({
      next: () => {
        this.showToast('Artwork deleted', 'success');
        this.loadData();
      },
      error: () => this.showToast('Failed to delete artwork', 'error')
    });
  }
  
  // Location CRUD
  editLocation(location: Location): void {
    this.modalType = 'location';
    this.editingId = location.id;
    this.locationForm = {
      name: location.name,
      museum: location.museum,
      description: location.description,
      lat: location.coordinates.lat,
      lng: location.coordinates.lng
    };
  }
  
  saveLocation(): void {
    if (!this.locationForm.name || !this.locationForm.museum) {
      this.showToast('Name and Museum are required', 'error');
      return;
    }
    
    const data: CreateLocationDto = {
      name: this.locationForm.name,
      museum: this.locationForm.museum,
      description: this.locationForm.description,
      coordinates: {
        lat: this.locationForm.lat,
        lng: this.locationForm.lng
      }
    };
    
    const request = this.editingId
      ? this.api.updateLocation(this.editingId, data)
      : this.api.createLocation(data);
    
    request.subscribe({
      next: () => {
        this.showToast('Location saved successfully', 'success');
        this.closeModal();
        this.loadData();
      },
      error: () => this.showToast('Failed to save location', 'error')
    });
  }
  
  deleteLocation(location: Location): void {
    if (!confirm(`Delete "${location.name}"?`)) return;
    
    this.api.deleteLocation(location.id).subscribe({
      next: () => {
        this.showToast('Location deleted', 'success');
        this.loadData();
      },
      error: () => this.showToast('Failed to delete location', 'error')
    });
  }
  
  // Placement CRUD
  editPlacement(placement: Placement): void {
    this.modalType = 'placement';
    this.editingId = placement.id;
    this.placementForm = {
      artworkId: placement.artworkId,
      locationId: placement.locationId,
      posX: placement.position.x,
      posY: placement.position.y,
      posZ: placement.position.z,
      rotY: placement.rotation.y,
      scale: placement.scale
    };
  }
  
  savePlacement(): void {
    if (!this.placementForm.artworkId || !this.placementForm.locationId) {
      this.showToast('Artwork and Location are required', 'error');
      return;
    }
    
    const data: CreatePlacementDto = {
      artworkId: this.placementForm.artworkId,
      locationId: this.placementForm.locationId,
      position: {
        x: this.placementForm.posX,
        y: this.placementForm.posY,
        z: this.placementForm.posZ
      },
      rotation: {
        x: 0,
        y: this.placementForm.rotY,
        z: 0
      },
      scale: this.placementForm.scale
    };
    
    const request = this.editingId
      ? this.api.updatePlacement(this.editingId, data)
      : this.api.createPlacement(data);
    
    request.subscribe({
      next: () => {
        this.showToast('Placement saved successfully', 'success');
        this.closeModal();
        this.loadData();
      },
      error: () => this.showToast('Failed to save placement', 'error')
    });
  }
  
  togglePlacement(placement: Placement): void {
    this.api.togglePlacement(placement.id).subscribe({
      next: () => {
        this.showToast(`Placement ${placement.active ? 'deactivated' : 'activated'}`, 'success');
        this.loadData();
      },
      error: () => this.showToast('Failed to toggle placement', 'error')
    });
  }
  
  deletePlacement(placement: Placement): void {
    if (!confirm('Delete this placement?')) return;
    
    this.api.deletePlacement(placement.id).subscribe({
      next: () => {
        this.showToast('Placement deleted', 'success');
        this.loadData();
      },
      error: () => this.showToast('Failed to delete placement', 'error')
    });
  }
  
  // Helpers
  getArtworkName(id: string): string {
    return this.artworks.find(a => a.id === id)?.name || 'Unknown';
  }
  
  getLocationName(id: string): string {
    return this.locations.find(l => l.id === id)?.name || 'Unknown';
  }
  
  showToast(message: string, type: 'success' | 'error'): void {
    const toast = { message, type };
    this.toasts.push(toast);
    
    setTimeout(() => {
      const index = this.toasts.indexOf(toast);
      if (index > -1) {
        this.toasts.splice(index, 1);
      }
    }, 3000);
  }
}
