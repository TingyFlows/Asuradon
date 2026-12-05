
import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

// The structure of one MongoDB Gallery record
export interface GalleryApiPost {
  _id: string;
  title: string;
  category: string;
  uploader: string;
  description: string;
  images: string[];
  characterName?: string;
  settlementName?: string;
}

// The structure of the Express API response
export interface GalleryApiResponse {
  success: boolean;
  count: number;
  gallery: GalleryApiPost[];
}

@Injectable({
  providedIn: 'root'
})
export class GalleryApiService {

  // Angular's HTTP client
  private http = inject(HttpClient);

  // Local Express API address
  private apiUrl = 'http://localhost:3000/api/gallery';

  // Request approved posts from Express
  getApprovedPosts(): Observable<GalleryApiResponse> {
    return this.http.get<GalleryApiResponse>(
      this.apiUrl
    );
  }
}
