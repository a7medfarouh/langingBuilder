import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Section, ContactData } from '../../core/models/section.model';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section [style.background]="section().style.backgroundColor"
             [style.color]="section().style.textColor"
             [style.padding]="section().style.padding">
      <div class="container">
        <h2 class="title">{{ data().title }}</h2>
        <div class="info">
          <span>📧 {{ data().email }}</span>
          <span>📞 {{ data().phone }}</span>
        </div>
        @if (data().showForm) {
          <form class="form" (submit)="$event.preventDefault()">
            <input type="text"  placeholder="Your Name"    class="input"/>
            <input type="email" placeholder="Your Email"   class="input"/>
            <textarea placeholder="Your Message" rows="5"  class="input"></textarea>
            <button type="submit" class="submit">Send Message</button>
          </form>
        }
      </div>
    </section>
  `,
  styles: [`
    .container { max-width: 640px; margin: 0 auto; padding: 0 2rem; text-align: center; }
    .title { font-size: 2.25rem; font-weight: 700; margin-bottom: 1rem; }
    .info { display: flex; justify-content: center; gap: 2rem;
            margin-bottom: 2rem; font-size: 1rem; opacity: .8; flex-wrap: wrap; }
    .form { display: flex; flex-direction: column; gap: .875rem; text-align: left; }
    .input { padding: 12px 16px; border-radius: 10px; border: 1.5px solid #e5e7eb;
             font-size: .95rem; font-family: inherit; transition: border-color .2s;
             background: transparent; color: inherit; width: 100%; }
    .input:focus { outline: none; border-color: #6366f1; }
    .submit { padding: 14px; background: #6366f1; color: #fff; border: none;
              border-radius: 10px; font-size: 1rem; font-weight: 600;
              cursor: pointer; transition: opacity .2s; }
    .submit:hover { opacity: .85; }
  `]
})
export class ContactSectionComponent {
  section = input.required<Section>();
  data = input.required<ContactData>();
}
