import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { from, switchMap } from 'rxjs';
import { API_URLS } from '../config/urls';
import { shrinkPhoto } from '../utils/shrink-photo';

@Injectable({ providedIn: 'root' })
export class PhotosService {
  private readonly http = inject(HttpClient);

  getAll() {
    return this.http.get<Record<string, number>>(API_URLS.photos.all);
  }

  upload(slot: string, file: File) {
    return from(shrinkPhoto(file)).pipe(
      switchMap((photo) => {
        const body = new FormData();
        body.append('file', photo, file.name);
        return this.http.put<void>(API_URLS.photos.one(slot), body);
      }),
    );
  }

  /** The place shows its built-in photo again. */
  remove(slot: string) {
    return this.http.delete<void>(API_URLS.photos.one(slot));
  }
}
