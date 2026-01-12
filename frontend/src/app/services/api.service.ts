import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import {
  Artwork,
  Location,
  Placement,
  ApiResponse,
  CreateArtworkDto,
  CreateLocationDto,
  CreatePlacementDto
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ==================== ARTWORKS ====================
  
  getArtworks(type?: string): Observable<Artwork[]> {
    let params = new HttpParams();
    if (type) {
      params = params.set('type', type);
    }
    return this.http.get<ApiResponse<Artwork[]>>(`${this.apiUrl}/artworks`, { params })
      .pipe(map(res => res.data || []));
  }

  getArtwork(id: string): Observable<Artwork> {
    return this.http.get<ApiResponse<Artwork>>(`${this.apiUrl}/artworks/${id}`)
      .pipe(map(res => res.data!));
  }

  createArtwork(artwork: CreateArtworkDto): Observable<Artwork> {
    return this.http.post<ApiResponse<Artwork>>(`${this.apiUrl}/artworks`, artwork)
      .pipe(map(res => res.data!));
  }

  updateArtwork(id: string, artwork: Partial<Artwork>): Observable<Artwork> {
    return this.http.put<ApiResponse<Artwork>>(`${this.apiUrl}/artworks/${id}`, artwork)
      .pipe(map(res => res.data!));
  }

  deleteArtwork(id: string): Observable<void> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/artworks/${id}`)
      .pipe(map(() => undefined));
  }

  // ==================== LOCATIONS ====================
  
  getLocations(museum?: string): Observable<Location[]> {
    let params = new HttpParams();
    if (museum) {
      params = params.set('museum', museum);
    }
    return this.http.get<ApiResponse<Location[]>>(`${this.apiUrl}/locations`, { params })
      .pipe(map(res => res.data || []));
  }

  getLocation(id: string): Observable<Location> {
    return this.http.get<ApiResponse<Location>>(`${this.apiUrl}/locations/${id}`)
      .pipe(map(res => res.data!));
  }

  getLocationPlacements(id: string): Observable<{ location: Location; placements: Placement[] }> {
    return this.http.get<any>(`${this.apiUrl}/locations/${id}/placements`)
      .pipe(map(res => ({ location: res.location, placements: res.data || [] })));
  }

  createLocation(location: CreateLocationDto): Observable<Location> {
    return this.http.post<ApiResponse<Location>>(`${this.apiUrl}/locations`, location)
      .pipe(map(res => res.data!));
  }

  updateLocation(id: string, location: Partial<Location>): Observable<Location> {
    return this.http.put<ApiResponse<Location>>(`${this.apiUrl}/locations/${id}`, location)
      .pipe(map(res => res.data!));
  }

  deleteLocation(id: string): Observable<void> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/locations/${id}`)
      .pipe(map(() => undefined));
  }

  // ==================== PLACEMENTS ====================
  
  getPlacements(active?: boolean, detailed = false): Observable<Placement[]> {
    let params = new HttpParams();
    if (active !== undefined) {
      params = params.set('active', active.toString());
    }
    if (detailed) {
      params = params.set('detailed', 'true');
    }
    return this.http.get<ApiResponse<Placement[]>>(`${this.apiUrl}/placements`, { params })
      .pipe(map(res => res.data || []));
  }

  getActivePlacements(): Observable<Placement[]> {
    return this.http.get<ApiResponse<Placement[]>>(`${this.apiUrl}/placements/active`)
      .pipe(map(res => res.data || []));
  }

  getPlacement(id: string, detailed = false): Observable<Placement> {
    let params = new HttpParams();
    if (detailed) {
      params = params.set('detailed', 'true');
    }
    return this.http.get<ApiResponse<Placement>>(`${this.apiUrl}/placements/${id}`, { params })
      .pipe(map(res => res.data!));
  }

  createPlacement(placement: CreatePlacementDto): Observable<Placement> {
    return this.http.post<ApiResponse<Placement>>(`${this.apiUrl}/placements`, placement)
      .pipe(map(res => res.data!));
  }

  updatePlacement(id: string, placement: Partial<Placement>): Observable<Placement> {
    return this.http.put<ApiResponse<Placement>>(`${this.apiUrl}/placements/${id}`, placement)
      .pipe(map(res => res.data!));
  }

  togglePlacement(id: string): Observable<Placement> {
    return this.http.patch<ApiResponse<Placement>>(`${this.apiUrl}/placements/${id}/toggle`, {})
      .pipe(map(res => res.data!));
  }

  deletePlacement(id: string): Observable<void> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/placements/${id}`)
      .pipe(map(() => undefined));
  }

  // ==================== HEALTH ====================
  
  checkHealth(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`);
  }

  // ==================== UTILS ====================
  
  getAssetUrl(path: string): string {
    if (path.startsWith('http')) {
      return path;
    }
    return `${environment.assetsUrl}${path.startsWith('/') ? '' : '/'}${path}`;
  }
}
