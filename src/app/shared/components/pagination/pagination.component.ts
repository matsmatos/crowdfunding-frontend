import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  template: `
    <div class="flex items-center justify-center gap-4 py-6">
      <button
        mat-icon-button
        [disabled]="currentPage === 0"
        (click)="onPageChange(currentPage - 1)">
        <mat-icon>chevron_left</mat-icon>
      </button>

      <div class="flex items-center gap-2">
        <span class="text-sm text-gray-600">
          Página {{ currentPage + 1 }} de {{ totalPages }}
        </span>
      </div>

      <button
        mat-icon-button
        [disabled]="currentPage >= totalPages - 1"
        (click)="onPageChange(currentPage + 1)">
        <mat-icon>chevron_right</mat-icon>
      </button>
    </div>
  `,
  styles: []
})
export class PaginationComponent {
  @Input() currentPage: number = 0;
  @Input() totalPages: number = 0;
  @Output() pageChange = new EventEmitter<number>();

  onPageChange(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.pageChange.emit(page);
    }
  }
}
