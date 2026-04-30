import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section, FooterData } from '../../core/models/section.model';

@Component({
  selector: 'app-footer-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer [style.background]="section().style.backgroundColor"
            [style.color]="section().style.textColor"
            [style.padding]="section().style.padding">
      <div class="container">
        <p class="company">{{ data().companyName }}</p>
        <div class="links">
          @for (link of data().links; track link.label) {
            <a [href]="link.url" class="link">{{ link.label }}</a>
          }
        </div>
        <p class="copy">{{ data().copyright }}</p>
      </div>
    </footer>
  `,
  styles: [`
    .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; text-align: center; }
    .company { font-size: 1.35rem; font-weight: 700; margin-bottom: 1rem; }
    .links { display: flex; justify-content: center; gap: 1.5rem;
             flex-wrap: wrap; margin-bottom: 1rem; }
    .link { color: inherit; text-decoration: none; opacity: .7; font-size: .9rem;
            transition: opacity .2s; }
    .link:hover { opacity: 1; }
    .copy { font-size: .8rem; opacity: .5; }
  `]
})
export class FooterSectionComponent {
  section = input.required<Section>();
  data = input.required<FooterData>();
}
