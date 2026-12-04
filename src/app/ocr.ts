import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../environments/environment';

@Service()
export class Ocr {
  private http = inject(HttpClient);

  extractText(file: File): Observable<string> {
    const formData = new FormData();
    formData.append('image', file);

    return this.http
      .post<{ text: string }[]>(environment.apiUrl, formData, {
        headers: { 'X-Api-Key': environment.apiKey },
      })
      .pipe(
        map((blocks) => {
          const texts = blocks.map((block) => block.text);
          return texts.join(' ');
        }),
      );
  }
}
