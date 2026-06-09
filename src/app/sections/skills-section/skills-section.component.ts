import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PORTFOLIO_DATA, Skill } from '../../core/data/portfolio-data';

@Component({
  selector: 'app-skills-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsSectionComponent {
  skills: Skill[] = PORTFOLIO_DATA.skills;
  categories = PORTFOLIO_DATA.categories;

  getSkillsByCategory(category: string) {
    return this.skills.filter(skill => skill.category === category);
  }
}
