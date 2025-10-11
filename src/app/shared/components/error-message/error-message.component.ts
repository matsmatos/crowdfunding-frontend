import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  template: `
    <div class="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded" role="alert">
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <mat-icon class="mr-2">error</mat-icon>
          <p class="font-medium">{{ message }}</p>
        </div>
        <button *ngIf="closable" mat-icon-button (click)="onClose()">
          <mat-icon>close</mat-icon>
        </button>
      </div>
      <p *ngIf="detail" class="text-sm mt-2">{{ detail }}</p>
    </div>
  `,
  styles: []
})
export class ErrorMessageComponent {
  @Input() message!: string;
  @Input() detail?: string;
  @Input() closable: boolean = false;
  @Output() close = new EventEmitter<void>();

  onClose(): void {
    this.close.emit();
  }
}
