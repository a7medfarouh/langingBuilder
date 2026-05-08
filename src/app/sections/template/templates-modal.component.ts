import { Component, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BuilderService } from '../../core/services/builder.service';

@Component({
  selector: 'app-templates-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overlay" (click)="close.emit()">
      <div class="modal" (click)="$event.stopPropagation()">

        <div class="modal-header">
          <h2>Choose a Template</h2>
          <button class="close-btn" (click)="close.emit()">✕</button>
        </div>

        <div class="templates-grid">
          @for (template of builder.templates; track template.id) {
            <div class="template-card" (click)="apply(template.id)">
              <div class="thumbnail">{{ template.thumbnail }}</div>
              <p class="template-name">{{ template.name }}</p>
              <div class="sections-preview">
                @for (s of template.sections; track s.type) {
                  <span class="section-tag">{{ s.type }}</span>
                }
              </div>
              <button class="use-btn">Use Template →</button>
            </div>
          }

          <!-- Blank -->
          <div class="template-card blank" (click)="applyBlank()">
            <div class="thumbnail">✨</div>
            <p class="template-name">Start Blank</p>
            <p class="blank-desc">Build from scratch</p>
            <button class="use-btn outline">Start Fresh →</button>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5);
               display: flex; align-items: center; justify-content: center;
               z-index: 1000; backdrop-filter: blur(4px); }
    .modal { background: #fff; border-radius: 20px; width: 90%; max-width: 860px;
             max-height: 85vh; overflow: hidden; display: flex; flex-direction: column; }
    .modal-header { display: flex; align-items: center; justify-content: space-between;
                    padding: 1.5rem 2rem; border-bottom: 1px solid #e5e7eb; flex-shrink: 0; }
    .modal-header h2 { font-size: 1.35rem; font-weight: 700; }
    .close-btn { background: none; border: none; font-size: 1.25rem;
                 cursor: pointer; color: #6b7280; padding: 4px; }
    .templates-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                      gap: 1rem; padding: 1.5rem 2rem; overflow-y: auto; }
    .template-card { border: 1.5px solid #e5e7eb; border-radius: 16px; padding: 1.25rem;
                     cursor: pointer; transition: all .2s; display: flex;
                     flex-direction: column; gap: 8px; }
    .template-card:hover { border-color: #6366f1; box-shadow: 0 4px 20px rgba(99,102,241,.15);
                            transform: translateY(-2px); }
    .thumbnail { font-size: 2.5rem; text-align: center; padding: .5rem 0; }
    .template-name { font-weight: 600; font-size: .95rem; text-align: center; }
    .sections-preview { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
    .section-tag { font-size: .65rem; padding: 2px 7px; background: #f3f4f6;
                   border-radius: 999px; color: #6b7280; }
    .use-btn { margin-top: auto; padding: 9px; background: #6366f1; color: #fff;
               border: none; border-radius: 8px; cursor: pointer; font-size: .875rem;
               font-weight: 600; transition: opacity .2s; }
    .use-btn:hover { opacity: .85; }
    .use-btn.outline { background: transparent; border: 1.5px solid #6366f1;
                       color: #6366f1; }
    .blank-desc { font-size: .8rem; color: #9ca3af; text-align: center; }
  `]
})
export class TemplatesModalComponent {
  close = output<void>();
  builder = inject(BuilderService);

  apply(id: string): void {
    this.builder.applyTemplate(id);
    this.close.emit();
  }

  applyBlank(): void {
    this.builder.clearSections();
    this.close.emit();
  }
}
