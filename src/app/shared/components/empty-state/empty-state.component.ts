import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  template: `
    <div class="text-center py-12">
      <mat-icon class="!text-6xl !h-16 !w-16 text-gray-400 mx-auto">{{ icon }}</mat-icon>
      <h3 class="mt-4 text-xl font-semibold text-gray-900">{{ title }}</h3>
      <p class="mt-2 text-gray-600">{{ message }}</p>
      <div *ngIf="hasAction" class="mt-6">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: []
})
export class EmptyStateComponent {
  @Input() icon: string = 'inbox';
  @Input() title: string = 'Nenhum item encontrado';
  @Input() message: string = 'Não há itens para exibir no momento.';
  @Input() hasAction: boolean = false;
}
