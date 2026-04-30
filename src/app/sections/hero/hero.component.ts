import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section, HeroData } from '../../core/models/section.model';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section [style.background]="section().style.backgroundColor"
             [style.color]="section().style.textColor"
             [style.padding]="section().style.padding">
      <div class="container">
        @if (data().backgroundImage) {
          <div class="bg-image" [style.backgroundImage]="'url(' + data().backgroundImage + ')'"></div>
        }
        <div class="content">
          <h1 class="headline">{{ data().headline }}</h1>
          <p class="sub">{{ data().subheadline }}</p>
          <a class="cta" [href]="data().ctaLink">{{ data().ctaText }}</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    section { position: relative; overflow: hidden; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem;
                 text-align: center; position: relative; z-index: 1; }
    .bg-image { position: absolute; inset: 0; background-size: cover;
                background-position: center; opacity: .2; }
    .headline { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800;
                margin-bottom: 1rem; line-height: 1.15; }
    .sub { font-size: clamp(1rem, 2vw, 1.35rem); opacity: .8;
           margin-bottom: 2rem; max-width: 600px; margin-inline: auto; }
    .cta { display: inline-block; padding: 14px 36px; background: #6366f1;
           color: #fff; border-radius: 10px; text-decoration: none;
           font-weight: 700; font-size: 1rem; transition: opacity .2s; }
    .cta:hover { opacity: .85; }
  `]
})
export class HeroSectionComponent {
  section = input.required<Section>();
  data = input.required<HeroData>();
}
