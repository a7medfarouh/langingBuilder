import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSectionComponent } from '../../sections/hero/hero.component';
import { AboutSectionComponent } from '../../sections/about/about.component';
import { FeaturesSectionComponent } from '../../sections/features/features.component';
import { ContactSectionComponent } from '../../sections/contact/contact.component';
import { FooterSectionComponent } from '../../sections/footer/footer.component';
import { BuilderService } from '../../core/services/builder.service';
import {
  AboutData,
  ContactData,
  FeaturesData,
  FooterData,
  HeroData,
  SectionData,
} from '../../core/models/section.model';
import { HeaderSectionComponent } from '../../sections/header/header.component';
import { HeaderData } from '../../core/models/section.model';

@Component({
  selector: 'app-canvas',
  standalone: true,
  imports: [
    CommonModule,
    HeroSectionComponent,
    AboutSectionComponent,
    FeaturesSectionComponent,
    ContactSectionComponent,
    FooterSectionComponent,
    HeaderSectionComponent,
  ],
  template: `
    <main class="canvas">
      <div class="page-frame">
        @for (section of sections(); track section.id) {
          @if (section.visible) {
            <div
              class="section-wrapper"
              [class.active]="section.id === selectedId()"
              (click)="select(section.id)"
            >
              @switch (section.type) {
                @case ('header') {
                  <app-header-section
                    [section]="section"
                    [data]="asHeader(section.data)"
                  />
                }
                @case ('hero') {
                  <app-hero-section
                    [section]="section"
                    [data]="asHero(section.data)"
                  />
                }
                @case ('about') {
                  <app-about-section
                    [section]="section"
                    [data]="asAbout(section.data)"
                  />
                }
                @case ('features') {
                  <app-features-section
                    [section]="section"
                    [data]="asFeatures(section.data)"
                  />
                }
                @case ('contact') {
                  <app-contact-section
                    [section]="section"
                    [data]="asContact(section.data)"
                  />
                }
                @case ('footer') {
                  <app-footer-section
                    [section]="section"
                    [data]="asFooter(section.data)"
                  />
                }
              }

              <div class="section-overlay">
                <span class="section-label">{{
                  section.type | titlecase
                }}</span>
              </div>
            </div>
          }
        }

        @if (sections().length === 0) {
          <div class="empty-canvas">
            <p>🎨 Add sections from the left panel to start building</p>
          </div>
        }
      </div>
    </main>
  `,
  styles: [
    `
      .canvas {
        background: #f3f4f6;
        overflow-y: auto;
        padding: 2rem;
      }
      .page-frame {
        max-width: 1000px;
        margin: 0 auto;
        background: #fff;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
        border-radius: 12px;
        overflow: hidden;
      }
      .section-wrapper {
        position: relative;
        cursor: pointer;
      }
      .section-wrapper:hover .section-overlay {
        opacity: 1;
      }
      .section-wrapper.active {
        outline: 2px solid #6366f1;
      }
      .section-overlay {
        position: absolute;
        top: 8px;
        right: 8px;
        opacity: 0;
        transition: opacity 0.2s;
        pointer-events: none;
      }
      .section-label {
        background: #6366f1;
        color: #fff;
        font-size: 0.75rem;
        padding: 4px 10px;
        border-radius: 999px;
        font-weight: 500;
      }
      .empty-canvas {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 60vh;
        color: #9ca3af;
        font-size: 1rem;
      }
    `,
  ],
})
export class CanvasComponent {
  private builder = inject(BuilderService);
  sections = this.builder.sections;
  selectedId = this.builder.selectedId;
  constructor() {}

  select(id: string): void {
    this.builder.selectSection(id);
  }
  asHero(d: SectionData): HeroData {
    return d as HeroData;
  }
  asAbout(d: SectionData): AboutData {
    return d as AboutData;
  }
  asFeatures(d: SectionData): FeaturesData {
    return d as FeaturesData;
  }
  asContact(d: SectionData): ContactData {
    return d as ContactData;
  }
  asFooter(d: SectionData): FooterData {
    return d as FooterData;
  }
  asHeader(d: SectionData): HeaderData { return d as HeaderData; }
}
