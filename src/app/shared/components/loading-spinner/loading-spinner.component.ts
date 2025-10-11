import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  template: `
    <div [class]="containerClass">
      <mat-spinner [diameter]="diameter"></mat-spinner>
      <p *ngIf="message" class="mt-4 text-gray-600">{{ message }}</p>
    </div>
  `,
  styles: []
})
export class LoadingSpinnerComponent {
  @Input() diameter: number = 50;
  @Input() message?: string;
  @Input() containerClass: string = 'flex flex-col items-center justify-center py-12';
}
