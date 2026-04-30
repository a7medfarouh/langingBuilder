import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section, HeaderData } from '../../core/models/section.model';

@Component({
  selector: 'app-header-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header
      class="header"
      [class.sticky]="data().sticky"
      [style.background]="section().style.backgroundColor"
      [style.color]="section().style.textColor">

      <div class="inner">

        <!-- Logo -->
        <div class="logo-wrap">
          @if (data().logoImage) {
            <img [src]="data().logoImage" alt="logo" class="logo-img"/>
          } @else {
            <span class="logo-text">{{ data().logo }}</span>
          }
        </div>

        <!-- Nav Links -->
        <nav class="nav">
          @for (link of data().links; track link.label) {
            <a [href]="link.url" class="nav-link"
               [style.color]="section().style.textColor">
              {{ link.label }}
            </a>
          }
        </nav>

        <!-- CTA -->
        <a [href]="data().ctaLink" class="cta-btn">
          {{ data().ctaText }}
        </a>

        <!-- Mobile menu icon -->
        <button class="hamburger">☰</button>

      </div>
    </header>
  `,
  styles: [`
    .header { width: 100%; z-index: 100; border-bottom: 1px solid rgba(0,0,0,.08);
              transition: box-shadow .3s; }
    .header.sticky { position: sticky; top: 0;
                     box-shadow: 0 2px 16px rgba(0,0,0,.07); }
    .inner { max-width: 1200px; margin: 0 auto; padding: 0 2rem;
             display: flex; align-items: center; gap: 2rem; height: 64px; }
    .logo-wrap { flex-shrink: 0; }
    .logo-text { font-size: 1.35rem; font-weight: 800;
                 background: linear-gradient(135deg, #6366f1, #8b5cf6);
                 -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .logo-img { height: 36px; object-fit: contain; }
    .nav { display: flex; align-items: center; gap: 1.5rem; flex: 1; }
    .nav-link { text-decoration: none; font-size: .95rem; font-weight: 500;
                opacity: .75; transition: opacity .2s; }
    .nav-link:hover { opacity: 1; }
    .cta-btn { padding: 9px 22px; background: #6366f1; color: #fff !important;
               border-radius: 8px; text-decoration: none; font-weight: 600;
               font-size: .9rem; white-space: nowrap; transition: opacity .2s;
               flex-shrink: 0; }
    .cta-btn:hover { opacity: .85; }
    .hamburger { display: none; background: none; border: none;
                 font-size: 1.5rem; cursor: pointer; }
    @media(max-width: 768px) {
      .nav { display: none; }
      .hamburger { display: block; margin-left: auto; }
    }
  `]
})
export class HeaderSectionComponent {
  section = input.required<Section>();
  data    = input.required<HeaderData>();
}
