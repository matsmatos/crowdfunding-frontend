import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CampaignService, CreateCampaignRequest } from '../../../core/services/campaign.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-campaign-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './campaign-create.component.html',
  styleUrl: './campaign-create.component.scss'
})
export class CampaignCreateComponent {
  campaignForm: FormGroup;
  loading = signal(false);
  error = signal<string | null>(null);
  minDate = new Date();

  constructor(
    private fb: FormBuilder,
    private campaignService: CampaignService,
    private authService: AuthService,
    public router: Router
  ) {
    this.campaignForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      goalAmount: ['', [Validators.required, Validators.min(1)]],
      deadline: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.campaignForm.invalid) {
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const formValue = this.campaignForm.value;

    const campaignData: CreateCampaignRequest = {
      userId: this.authService.currentUser()?.userId,
      title: formValue.title,
      description: formValue.description,
      goalAmount: formValue.goalAmount,
      deadline: this.formatDate(formValue.deadline)
    };

    this.campaignService.create(campaignData).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/campaigns']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Erro ao criar campanha');
      }
    });
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
