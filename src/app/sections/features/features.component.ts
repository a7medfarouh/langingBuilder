import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section, FeaturesData } from '../../core/models/section.model';

@Component({
  selector: 'app-features-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section [style.background]="section().style.backgroundColor"
             [style.color]="section().style.textColor"
             [style.padding]="section().style.padding">
      <div class="container">
        <h2 class="title">{{ data().title }}</h2>
        <div class="grid">
          @for (item of data().items; track item.title) {
            <div class="card">
              <div class="icon">{{ item.icon }}</div>
              <h3 class="card-title">{{ item.title }}</h3>
              <p class="card-desc">{{ item.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
    .title { font-size: 2.25rem; font-weight: 700; text-align: center;
             margin-bottom: 3rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 1.5rem; }
    .card { padding: 2rem 1.5rem; border-radius: 16px; text-align: center;
            background: rgba(0,0,0,.03); transition: transform .2s, box-shadow .2s; }
    .card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,.08); }
    .icon { font-size: 2.5rem; margin-bottom: 1rem; }
    .card-title { font-size: 1.125rem; font-weight: 600; margin-bottom: .5rem; }
    .card-desc { font-size: .9rem; opacity: .75; line-height: 1.6; }
  `]
})
export class FeaturesSectionComponent {
  section = input.required<Section>();
  data = input.required<FeaturesData>();
}
