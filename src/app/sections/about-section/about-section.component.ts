import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutSectionComponent {
  stats = [
    { value: '3.6+', label: 'Years Experience' },
    { value: '8+', label: 'Enterprise Projects' },
    { value: '100K+', label: 'Users Served' },
    { value: '3', label: 'Organizations' }
  ];
}
