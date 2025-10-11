import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './material.module';
import { CardComponent } from './components/card/card.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { ErrorMessageComponent } from './components/error-message/error-message.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { PaginationComponent } from './components/pagination/pagination.component';

const SHARED_COMPONENTS = [
  CardComponent,
  LoadingSpinnerComponent,
  ErrorMessageComponent,
  EmptyStateComponent,
  PaginationComponent
];

@NgModule({
  imports: [
    CommonModule,
    MaterialModule,
    ...SHARED_COMPONENTS
  ],
  exports: [
    CommonModule,
    MaterialModule,
    ...SHARED_COMPONENTS
  ]
})
export class SharedModule {}
