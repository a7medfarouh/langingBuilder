import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './sidebar/sidebar.component';

import { EditorPanelComponent } from './editor-panel/editor-panel.component';
import { BuilderService } from '../core/services/builder.service';
import { ExportService } from '../core/services/export.service';
import { CanvasComponent } from './canvas/canvas.component';
import { ExportAngularService } from '../core/services/exportAngular.service';
import { TemplatesModalComponent } from '../sections/template/templates-modal.component';

@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [CommonModule, SidebarComponent, CanvasComponent, EditorPanelComponent, TemplatesModalComponent],
  template: `
     <div class="builder-layout">

      <!-- Topbar -->
      <header class="topbar">
        <div class="topbar-left">
          <span class="logo">PageBuilder</span>
          <button (click)="showTemplates = true" class="btn-ghost">🎨 Templates</button>
        </div>
        <div class="actions">
          <button (click)="save()" class="btn-ghost">💾 Save</button>
          <button (click)="export()" class="btn-primary">⬇️ Export HTML</button>
          <button (click)="exportAngularFolder()" class="btn-primary">⬇️ Export Angular Folder</button>
        </div>
      </header>

      <!-- Main area -->
      <div class="main">
        <app-sidebar />
        <app-canvas />
        <app-editor-panel />
      </div>

      <!-- Templates Modal -->
      @if (showTemplates) {
        <app-templates-modal (close)="showTemplates = false" />
      }

    </div>
  `,
  styles: [`
  .builder-layout { display: flex; flex-direction: column; height: 100vh; overflow: hidden; }
    .topbar { display: flex; align-items: center; justify-content: space-between;
              padding: 0 1.5rem; height: 56px; border-bottom: 1px solid #e5e7eb;
              background: #fff; z-index: 100; flex-shrink: 0; }
    .topbar-left { display: flex; align-items: center; gap: 1rem; }
    .logo { font-weight: 700; font-size: 1.25rem; color: #6366f1; }
    .actions { display: flex; gap: .75rem; }
    .btn-ghost { padding: 8px 16px; border: 1px solid #e5e7eb; border-radius: 8px;
                 background: transparent; cursor: pointer; font-size: .875rem; }
    .btn-ghost:hover { background: #f9fafb; }
    .btn-primary { padding: 8px 16px; background: #6366f1; color: #fff;
                   border: none; border-radius: 8px; cursor: pointer;
                   font-size: .875rem; font-weight: 600; }
    .main { display: grid; grid-template-columns: 240px 1fr 300px;
            flex: 1; min-height: 0; overflow: hidden; }
  `]
})
export class BuilderComponent implements OnInit {
  private exporterAngular = inject(ExportAngularService);
showTemplates = false;
  constructor(
    private builder: BuilderService,
    private exporter: ExportService
  ) {}

  ngOnInit(): void {
    this.builder.loadFromLocalStorage();
  }

  save(): void {
    this.builder.saveToLocalStorage();
  }

  export(): void {
    this.exporter.exportToHTML(this.builder.sections());
  }
  async exportAngularFolder(): Promise<void> {
  await this.exporterAngular.exportToAngular(this.builder.sections(), 'my-landing');
}

}
