import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SharedModule } from '../../../shared/shared.module';
import { CampaignService, Campaign } from '../../../core/services/campaign.service';
import { FormatService } from '../../../shared/services/format.service';

@Component({
  selector: 'app-campaigns-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './campaigns-list.component.html',
  styleUrl: './campaigns-list.component.scss'
})
export class CampaignsListComponent implements OnInit {
  campaigns = signal<Campaign[]>([]);
  currentPage = signal(0);
  totalPages = signal(0);
  pageSize = signal(6);
  totalElements = signal(0);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor(
    private router: Router,
    private campaignService: CampaignService,
    public formatService: FormatService
  ) {}

  ngOnInit(): void {
    this.loadCampaigns();
  }

  loadCampaigns(page: number = 0): void {
    this.loading.set(true);
    this.error.set(null);

    this.campaignService.getPaginated(page, this.pageSize()).subscribe({
      next: (response) => {
        this.campaigns.set(response.content);
        this.totalPages.set(response.totalPages);
        this.totalElements.set(response.totalElements);
        this.currentPage.set(response.number);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao carregar campanhas');
        this.loading.set(false);
      }
    });
  }

  onPageChange(page: number): void {
    this.loadCampaigns(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  createCampaign(): void {
    this.router.navigate(['/campaigns/create']);
  }

  viewCampaign(id: number): void {
    this.router.navigate(['/campaigns', id]);
  }

  clearError(): void {
    this.error.set(null);
  }
}
