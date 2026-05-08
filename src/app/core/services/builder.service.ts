import { Injectable, signal, computed } from '@angular/core';
import {
  Section,
  SectionType,
  SectionData,
  HeaderData,
  PageTemplate,
} from '../models/section.model';
import { v4 as uuidv4 } from 'uuid';
import { PAGE_TEMPLATES } from '../data/templates.data';
@Injectable({ providedIn: 'root' })
export class BuilderService {
  private _sections = signal<Section[]>([]);
  private _selectedId = signal<string | null>(null);

  // Public readonly signals
  sections = this._sections.asReadonly();
  selectedId = this._selectedId.asReadonly();

  selectedSection = computed(
    () => this._sections().find((s) => s.id === this._selectedId()) ?? null,
  );

  private defaultData: Record<SectionType, SectionData> = {
    header: {
      logo: 'MyBrand',
      logoImage: '',
      links: [
        { label: 'Home', url: '#' },
        { label: 'About', url: '#about' },
        { label: 'Features', url: '#features' },
        { label: 'Contact', url: '#contact' },
      ],
      ctaText: 'Get Started',
      ctaLink: '#contact',
      sticky: true,
    } as HeaderData,
    hero: {
      headline: 'Welcome to Our Product',
      subheadline: 'The best solution for your business',
      ctaText: 'Get Started',
      ctaLink: '#contact',
      backgroundImage: '',
    },
    about: {
      title: 'About Us',
      description: 'We are a company dedicated to excellence.',
      image: '',
    },
    features: {
      title: 'Our Features',
      items: [
        {
          icon: '⚡',
          title: 'Fast',
          description: 'Lightning fast performance',
        },
        {
          icon: '🔒',
          title: 'Secure',
          description: 'Enterprise-grade security',
        },
        {
          icon: '📱',
          title: 'Responsive',
          description: 'Works on all devices',
        },
      ],
    },
    contact: {
      title: 'Contact Us',
      email: 'hello@company.com',
      phone: '+1 234 567 890',
      showForm: true,
    },
    footer: {
      companyName: 'My Company',
      links: [
        { label: 'Privacy', url: '#' },
        { label: 'Terms', url: '#' },
      ],
      copyright: '© 2025 My Company. All rights reserved.',
    },
  };

  addSection(type: SectionType): void {
    const newSection: Section = {
      id: uuidv4(),
      type,
      data: { ...this.defaultData[type] },
      style: {
        backgroundColor: '#ffffff',
        textColor: '#1a1a1a',
        padding: '80px 0',
      },
      visible: true,
    };
    this._sections.update((sections) => [...sections, newSection]);
    this.selectSection(newSection.id);
  }

  removeSection(id: string): void {
    this._sections.update((s) => s.filter((sec) => sec.id !== id));
    if (this._selectedId() === id) this._selectedId.set(null);
  }

  selectSection(id: string): void {
    this._selectedId.set(id);
  }

  updateSectionData(id: string, data: Partial<SectionData>): void {
    this._sections.update((sections) =>
      sections.map((s) =>
        s.id === id ? { ...s, data: { ...s.data, ...data } } : s,
      ),
    );
  }

  updateSectionStyle(id: string, style: Partial<Section['style']>): void {
    this._sections.update((sections) =>
      sections.map((s) =>
        s.id === id ? { ...s, style: { ...s.style, ...style } } : s,
      ),
    );
  }

  moveSection(fromIndex: number, toIndex: number): void {
    this._sections.update((sections) => {
      const arr = [...sections];
      const [moved] = arr.splice(fromIndex, 1);
      arr.splice(toIndex, 0, moved);
      return arr;
    });
  }

  toggleVisibility(id: string): void {
    this._sections.update((sections) =>
      sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)),
    );
  }

  saveToLocalStorage(): void {
    localStorage.setItem('builder_sections', JSON.stringify(this._sections()));
  }

  loadFromLocalStorage(): void {
    const saved = localStorage.getItem('builder_sections');
    if (saved) this._sections.set(JSON.parse(saved));
  }

  get templates(): PageTemplate[] {
  return PAGE_TEMPLATES;
}

  applyTemplate(templateId: string): void {
  const template = PAGE_TEMPLATES.find(t => t.id === templateId);
  if (!template) return;

  const sections: Section[] = template.sections.map(s => ({
    ...s,
    id: uuidv4()
  }));

  this._sections.set(sections);
  this._selectedId.set(null);
}
clearSections(): void {
  this._sections.set([]);
  this._selectedId.set(null);
}
}
