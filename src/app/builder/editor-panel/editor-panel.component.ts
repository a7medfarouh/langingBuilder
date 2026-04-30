import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BuilderService } from '../../core/services/builder.service';
import {
  HeroData,
  AboutData,
  FeaturesData,
  ContactData,
  FooterData,
} from '../../core/models/section.model';
import { HeaderData, NavLink } from '../../core/models/section.model';
@Component({
  selector: 'app-editor-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <aside class="panel">
      @if (selected()) {
        <div class="panel-inner">
          <p class="panel-title">{{ selected()!.type | titlecase }} Settings</p>

          <!-- Style controls -->
          <div class="field-group">
            <p class="group-label">Style</p>
            <label class="field">
              <span>Background</span>
              <input
                type="color"
                [ngModel]="selected()!.style.backgroundColor"
                (ngModelChange)="updateStyle('backgroundColor', $event)"
              />
            </label>
            <label class="field">
              <span>Text Color</span>
              <input
                type="color"
                [ngModel]="selected()!.style.textColor"
                (ngModelChange)="updateStyle('textColor', $event)"
              />
            </label>
            <label class="field">
              <span>Padding</span>
              <select
                [ngModel]="selected()!.style.padding"
                (ngModelChange)="updateStyle('padding', $event)"
              >
                <option value="40px 0">Small</option>
                <option value="80px 0">Medium</option>
                <option value="120px 0">Large</option>
              </select>
            </label>
          </div>

          <!-- Content controls per type -->
          @switch (selected()!.type) {
            @case ('header') {
              <div class="field-group">
                <p class="group-label">Brand</p>
                <label class="field col">
                  <span>Logo Text</span>
                  <input
                    type="text"
                    [ngModel]="headerData()!.logo"
                    (ngModelChange)="updateData('logo', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Logo Image URL</span>
                  <input
                    type="text"
                    [ngModel]="headerData()!.logoImage"
                    (ngModelChange)="updateData('logoImage', $event)"
                    placeholder="https://..."
                  />
                </label>
              </div>

              <div class="field-group">
                <p class="group-label">CTA Button</p>
                <label class="field col">
                  <span>Button Text</span>
                  <input
                    type="text"
                    [ngModel]="headerData()!.ctaText"
                    (ngModelChange)="updateData('ctaText', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Button Link</span>
                  <input
                    type="text"
                    [ngModel]="headerData()!.ctaLink"
                    (ngModelChange)="updateData('ctaLink', $event)"
                  />
                </label>
              </div>

              <div class="field-group">
                <p class="group-label">Nav Links</p>
                @for (
                  link of headerData()!.links;
                  track $index;
                  let i = $index
                ) {
                  <div class="nav-link-row">
                    <input
                      type="text"
                      [ngModel]="link.label"
                      (ngModelChange)="updateNavLink(i, 'label', $event)"
                      placeholder="Label"
                      class="mini-input"
                    />
                    <input
                      type="text"
                      [ngModel]="link.url"
                      (ngModelChange)="updateNavLink(i, 'url', $event)"
                      placeholder="URL"
                      class="mini-input"
                    />
                    <button (click)="removeNavLink(i)" class="remove-btn">
                      ✕
                    </button>
                  </div>
                }
                <button (click)="addNavLink()" class="add-link-btn">
                  + Add Link
                </button>
              </div>

              <div class="field-group">
                <p class="group-label">Behavior</p>
                <label class="field">
                  <span>Sticky on scroll</span>
                  <input
                    type="checkbox"
                    [ngModel]="headerData()!.sticky"
                    (ngModelChange)="updateData('sticky', $event)"
                  />
                </label>
              </div>
            }
            @case ('hero') {
              <div class="field-group">
                <p class="group-label">Content</p>
                <label class="field col">
                  <span>Headline</span>
                  <input
                    type="text"
                    [ngModel]="heroData()!.headline"
                    (ngModelChange)="updateData('headline', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Subheadline</span>
                  <textarea
                    [ngModel]="heroData()!.subheadline"
                    (ngModelChange)="updateData('subheadline', $event)"
                    rows="2"
                  ></textarea>
                </label>
                <label class="field col">
                  <span>Button Text</span>
                  <input
                    type="text"
                    [ngModel]="heroData()!.ctaText"
                    (ngModelChange)="updateData('ctaText', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Button Link</span>
                  <input
                    type="text"
                    [ngModel]="heroData()!.ctaLink"
                    (ngModelChange)="updateData('ctaLink', $event)"
                  />
                </label>
              </div>
            }
            @case ('about') {
              <div class="field-group">
                <p class="group-label">Content</p>
                <label class="field col">
                  <span>Title</span>
                  <input
                    type="text"
                    [ngModel]="aboutData()!.title"
                    (ngModelChange)="updateData('title', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Description</span>
                  <textarea
                    [ngModel]="aboutData()!.description"
                    (ngModelChange)="updateData('description', $event)"
                    rows="4"
                  ></textarea>
                </label>
                <label class="field col">
                  <span>Image URL</span>
                  <input
                    type="text"
                    [ngModel]="aboutData()!.image"
                    (ngModelChange)="updateData('image', $event)"
                    placeholder="https://..."
                  />
                </label>
              </div>
            }
            @case ('contact') {
              <div class="field-group">
                <p class="group-label">Content</p>
                <label class="field col">
                  <span>Title</span>
                  <input
                    type="text"
                    [ngModel]="contactData()!.title"
                    (ngModelChange)="updateData('title', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Email</span>
                  <input
                    type="email"
                    [ngModel]="contactData()!.email"
                    (ngModelChange)="updateData('email', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Phone</span>
                  <input
                    type="text"
                    [ngModel]="contactData()!.phone"
                    (ngModelChange)="updateData('phone', $event)"
                  />
                </label>
                <label class="field">
                  <span>Show Form</span>
                  <input
                    type="checkbox"
                    [ngModel]="contactData()!.showForm"
                    (ngModelChange)="updateData('showForm', $event)"
                  />
                </label>
              </div>
            }
            @case ('footer') {
              <div class="field-group">
                <p class="group-label">Content</p>
                <label class="field col">
                  <span>Company Name</span>
                  <input
                    type="text"
                    [ngModel]="footerData()!.companyName"
                    (ngModelChange)="updateData('companyName', $event)"
                  />
                </label>
                <label class="field col">
                  <span>Copyright</span>
                  <input
                    type="text"
                    [ngModel]="footerData()!.copyright"
                    (ngModelChange)="updateData('copyright', $event)"
                  />
                </label>
              </div>
            }
          }
        </div>
      } @else {
        <div class="empty-panel">
          <p>👈 Select a section to edit</p>
        </div>
      }
    </aside>
  `,
  styles: [
    `
      .panel {
        border-left: 1px solid #e5e7eb;
        background: #fff;
        overflow-y: auto;
      }
      .panel-inner {
        padding: 1rem;
      }
      .panel-title {
        font-weight: 600;
        font-size: 1rem;
        margin-bottom: 1rem;
      }
      .field-group {
        margin-bottom: 1.25rem;
      }
      .group-label {
        font-size: 0.7rem;
        font-weight: 600;
        color: #9ca3af;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: 0.75rem;
      }
      .field {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        gap: 0.5rem;
      }
      .field.col {
        flex-direction: column;
        align-items: stretch;
      }
      .field span {
        color: #6b7280;
      }
      .field input[type='text'],
      .field input[type='email'],
      .field textarea,
      .field select {
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        padding: 6px 10px;
        font-size: 0.875rem;
        width: 100%;
        font-family: inherit;
      }
      .field input[type='color'] {
        width: 40px;
        height: 32px;
        border-radius: 6px;
        border: 1px solid #e5e7eb;
        cursor: pointer;
      }
      .empty-panel {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        color: #9ca3af;
        font-size: 0.875rem;
      }
      .nav-link-row {
        display: flex;
        gap: 6px;
        margin-bottom: 6px;
        align-items: center;
      }
      .mini-input {
        flex: 1;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        padding: 5px 8px;
        font-size: 0.8rem;
      }
      .remove-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: #ef4444;
        font-size: 0.9rem;
        padding: 4px;
      }
      .add-link-btn {
        width: 100%;
        padding: 7px;
        border: 1px dashed #d1d5db;
        border-radius: 6px;
        background: transparent;
        cursor: pointer;
        font-size: 0.8rem;
        color: #6366f1;
        margin-top: 4px;
      }
    `,
  ],
})
export class EditorPanelComponent {
  private builder = inject(BuilderService);
  selected = this.builder.selectedSection;
  headerData = computed(() => this.selected()?.data as HeaderData | null);
  heroData = computed(() => this.selected()?.data as HeroData | null);
  aboutData = computed(() => this.selected()?.data as AboutData | null);
  contactData = computed(() => this.selected()?.data as ContactData | null);
  footerData = computed(() => this.selected()?.data as FooterData | null);

  constructor() {}

  updateData(key: string, value: any): void {
    const id = this.selected()?.id;
    if (id) this.builder.updateSectionData(id, { [key]: value });
  }

  updateStyle(key: string, value: string): void {
    const id = this.selected()?.id;
    if (id) this.builder.updateSectionStyle(id, { [key]: value });
  }

  addNavLink(): void {
    const id = this.selected()?.id;
    if (!id) return;
    const links = [
      ...(this.headerData()?.links ?? []),
      { label: 'New Link', url: '#' },
    ];
    this.builder.updateSectionData(id, { links });
  }

  removeNavLink(index: number): void {
    const id = this.selected()?.id;
    if (!id) return;
    const links = this.headerData()!.links.filter((_, i) => i !== index);
    this.builder.updateSectionData(id, { links });
  }

  updateNavLink(index: number, key: 'label' | 'url', value: string): void {
    const id = this.selected()?.id;
    if (!id) return;
    const links = this.headerData()!.links.map((l, i) =>
      i === index ? { ...l, [key]: value } : l,
    );
    this.builder.updateSectionData(id, { links });
  }
}
