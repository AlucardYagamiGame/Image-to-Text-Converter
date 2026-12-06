import { Component, inject, signal } from '@angular/core';
import { Ocr } from './ocr';

const MAX_SIZE = 2 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png'];

@Component({
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly ocr = inject(Ocr);
  protected readonly errorMessage = signal('');
  protected readonly selectedFile = signal<File | null>(null);
  protected readonly previewUrl = signal<string | null>(null);
  protected readonly text = signal('');

  protected onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      this.errorMessage.set('Only JPEG or PNG files are allowed');
      this.selectedFile.set(null);
      this.previewUrl.set(null);
      return;
    }

    if (file.size > MAX_SIZE) {
      this.errorMessage.set('File is larger than 2 MB');
      this.selectedFile.set(null);
      this.previewUrl.set(null);
      return;
    }

    this.errorMessage.set('');
    this.selectedFile.set(file);

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl.set(reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  protected extractText(): void {
    const file = this.selectedFile();
    if (!file) {
      return;
    }
    this.errorMessage.set('');
    this.ocr.extractText(file).subscribe({
      next: (text) => this.text.set(text),
      error: () => this.errorMessage.set('Failed to extract text. Please try again.'),
    });
  }

  protected copyText(): void {
    navigator.clipboard.writeText(this.text());
  }

  protected clear(fileInput: HTMLInputElement): void {
    this.selectedFile.set(null);
    this.previewUrl.set(null);
    this.text.set('');
    this.errorMessage.set('');
    fileInput.value = '';
  }
}
