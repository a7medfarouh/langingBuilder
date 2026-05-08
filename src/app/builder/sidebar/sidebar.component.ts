import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section, SectionType } from '../../core/models/section.model';
import { BuilderService } from '../../core/services/builder.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="sidebar">

      <div class="sidebar-block">
        <p class="label">Add Section</p>
        <div class="section-buttons">
          @for (type of sectionTypes; track type) {
            <button (click)="add(type)" class="add-btn">
              {{ icons[type] }} {{ type | titlecase }}
            </button>
          }
        </div>
      </div>

      <div class="sidebar-block">
        <p class="label">Page Structure</p>
        <div class="sections-list">
          @for (section of sections(); track section.id; let i = $index) {
            <div
              class="section-item"
              [class.selected]="section.id === selectedId()"
              (click)="select(section.id)"
              draggable="true"
              (dragstart)="onDragStart(i)"
              (dragover)="onDragOver($event, i)"
              (drop)="onDrop(i)">
              <span class="drag-handle">⠿</span>
              <span class="type-icon">{{ icons[section.type] }}</span>
              <span class="type-name">{{ section.type | titlecase }}</span>
              <div class="item-actions">
                <button (click)="toggle($event, section)" [title]="section.visible ? 'Hide' : 'Show'">
                  {{ section.visible ? '👁' : '🙈' }}
                </button>
                <button (click)="remove($event, section.id)">🗑</button>
              </div>
            </div>
          }
          @empty {
            <p class="empty-hint">Add a section to start building</p>
          }
        </div>
      </div>

    </aside>
  `,
  styles: [`
  .sidebar {
    border-right: 1px solid #e5e7eb;
    background: #fafafa;
    overflow: hidden;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .sidebar-block {
    padding: 1rem;
    border-bottom: 1px solid #f0f0f0;
  }
  .sidebar-block:last-child {
    flex: 1;
    overflow-y: auto;
    min-height: 0;
  }
  .label { font-size: .7rem; font-weight: 600; color: #9ca3af; text-transform: uppercase;
           letter-spacing: .08em; margin-bottom: .75rem; }
  .section-buttons { display: flex; flex-direction: column; gap: .5rem; }
  .add-btn { padding: 8px 12px; border: 1px dashed #d1d5db; border-radius: 8px;
             background: #fff; cursor: pointer; text-align: left; font-size: .875rem;
             transition: all .15s; }
  .add-btn:hover { border-color: #6366f1; color: #6366f1; background: #f0f0ff; }
  .sections-list { display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-height: 50%;
    overflow-y: scroll;
   padding: 0 0 2.5rem;}
  .section-item { display: flex; align-items: center; gap: .5rem; padding: 8px 10px;
                  border-radius: 8px; border: 1px solid transparent; cursor: pointer;
                  transition: all .15s; background: #fff; }
  .section-item:hover { border-color: #e5e7eb; }
  .section-item.selected { border-color: #6366f1; background: #f0f0ff; }
  .drag-handle { color: #d1d5db; cursor: grab; font-size: 1rem; }
  .type-name { flex: 1; font-size: .875rem; }
  .item-actions { display: flex; gap: 4px; }
  .item-actions button { background: none; border: none; cursor: pointer; padding: 2px; font-size: .875rem; }
  .empty-hint { font-size: .8rem; color: #9ca3af; text-align: center; padding: 1rem 0; }
`]
})
export class SidebarComponent {
  sectionTypes: SectionType[] = ['header', 'hero', 'about', 'features', 'contact', 'footer'];
  icons: Record<SectionType, string> = {
  header: '🔝',
  hero: '🦸',
  about: 'ℹ️',
  features: '⚡',
  contact: '📬',
  footer: '🔻'
};

  private dragIndex: number | null = null;
  private builder = inject(BuilderService);
  sections = this.builder.sections;
  selectedId = this.builder.selectedId;

  constructor() {}

  add(type: SectionType): void { this.builder.addSection(type); }
  select(id: string): void { this.builder.selectSection(id); }
  remove(e: Event, id: string): void { e.stopPropagation(); this.builder.removeSection(id); }
  toggle(e: Event, s: Section): void { e.stopPropagation(); this.builder.toggleVisibility(s.id); }

  onDragStart(index: number): void { this.dragIndex = index; }
  onDragOver(e: DragEvent, index: number): void { e.preventDefault(); }
  onDrop(toIndex: number): void {
    if (this.dragIndex !== null && this.dragIndex !== toIndex) {
      this.builder.moveSection(this.dragIndex, toIndex);
    }
    this.dragIndex = null;
  }
}
