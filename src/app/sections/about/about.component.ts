import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section, AboutData } from '../../core/models/section.model';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section [style.background]="section().style.backgroundColor"
             [style.color]="section().style.textColor"
             [style.padding]="section().style.padding">
      <div class="container">
        <div class="grid">
          <div class="text-side">
            <h2 class="title">{{ data().title }}</h2>
            <p class="desc">{{ data().description }}</p>
          </div>
          <div class="image-side">
            @if (data().image) {
              <img [src]="data().image" alt="About" class="img"/>
            } @else {
              <div class="placeholder">🏢</div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
    .grid { display: grid; grid-template-columns: 1fr 1fr;
            gap: 4rem; align-items: center; }
    .title { font-size: 2.25rem; font-weight: 700; margin-bottom: 1.25rem; line-height: 1.2; }
    .desc { font-size: 1.05rem; line-height: 1.8; opacity: .8; }
    .img { width: 100%; border-radius: 16px; object-fit: cover; max-height: 400px; }
    .placeholder { width: 100%; height: 300px; background: #f3f4f6;
                   border-radius: 16px; display: flex; align-items: center;
                   justify-content: center; font-size: 4rem; }
    @media(max-width: 768px) { .grid { grid-template-columns: 1fr; gap: 2rem; } }
  `]
})
export class AboutSectionComponent {
  section = input.required<Section>();
  data = input.required<AboutData>();
}
