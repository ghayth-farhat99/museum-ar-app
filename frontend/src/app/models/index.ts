/**
 * MuseumAR Data Models
 */

export interface Artwork {
  id: string;
  name: string;
  artist: string;
  year: string;
  type: 'statue' | 'painting' | 'relief';
  description: string;
  modelUrl: string;
  thumbnailUrl: string | null;
  scale: number;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  id: string;
  name: string;
  museum: string;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  arMarkerUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Placement {
  id: string;
  artworkId: string;
  locationId: string;
  active: boolean;
  position: {
    x: number;
    y: number;
    z: number;
  };
  rotation: {
    x: number;
    y: number;
    z: number;
  };
  scale: number;
  createdAt: string;
  updatedAt: string;
  // Populated fields
  artwork?: Artwork;
  location?: Location;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  error?: string;
  message?: string;
}

export type ArtworkType = 'statue' | 'painting' | 'relief';

export interface CreateArtworkDto {
  name: string;
  artist?: string;
  year?: string;
  type: ArtworkType;
  description?: string;
  modelUrl: string;
  thumbnailUrl?: string;
  scale?: number;
}

export interface CreateLocationDto {
  name: string;
  museum: string;
  description?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  arMarkerUrl?: string;
}

export interface CreatePlacementDto {
  artworkId: string;
  locationId: string;
  active?: boolean;
  position?: {
    x: number;
    y: number;
    z: number;
  };
  rotation?: {
    x: number;
    y: number;
    z: number;
  };
  scale?: number;
}
