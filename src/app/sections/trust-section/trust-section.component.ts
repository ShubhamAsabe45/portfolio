import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA } from '../../core/data/portfolio-data';

@Component({
  selector: 'app-trust-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trust-section.component.html',
  styleUrl: './trust-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrustSectionComponent {
  stats = PORTFOLIO_DATA.stats;
  companies = PORTFOLIO_DATA.companies;
}
