import { Injectable } from '@angular/core';
import { Section } from '../models/section.model';
import { HeroData, AboutData, FeaturesData, ContactData, FooterData } from '../models/section.model';

@Injectable({ providedIn: 'root' })
export class ExportService {

  exportToHTML(sections: Section[]): void {
    const html = this.generateHTML(sections);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'landing-page.html';
    a.click();
    URL.revokeObjectURL(url);
  }

  private generateHTML(sections: Section[]): string {
    const visibleSections = sections.filter(s => s.visible);
    const sectionsHTML = visibleSections.map(s => this.sectionToHTML(s)).join('\n');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', sans-serif; }
    section { width: 100%; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
    .btn { display: inline-block; padding: 14px 32px; border-radius: 8px;
           text-decoration: none; font-weight: 600; cursor: pointer; }
    .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 2rem; }
    @media(max-width:768px){ .grid-3 { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
${sectionsHTML}
</body>
</html>`;
  }

  private sectionToHTML(section: Section): string {
    const { backgroundColor, textColor, padding } = section.style;
    const style = `background:${backgroundColor};color:${textColor};padding:${padding}`;

    switch (section.type) {
      case 'hero':     return this.heroHTML(section.data as HeroData, style);
      case 'about':    return this.aboutHTML(section.data as AboutData, style);
      case 'features': return this.featuresHTML(section.data as FeaturesData, style);
      case 'contact':  return this.contactHTML(section.data as ContactData, style);
      case 'footer':   return this.footerHTML(section.data as FooterData, style);
      default: return '';
    }
  }

  private heroHTML(d: HeroData, style: string): string {
    return `<section style="${style};text-align:center">
  <div class="container">
    <h1 style="font-size:3rem;font-weight:800;margin-bottom:1rem">${d.headline}</h1>
    <p style="font-size:1.25rem;margin-bottom:2rem;opacity:.8">${d.subheadline}</p>
    <a href="${d.ctaLink}" class="btn" style="background:#6366f1;color:#fff">${d.ctaText}</a>
  </div>
</section>`;
  }

  private aboutHTML(d: AboutData, style: string): string {
    return `<section style="${style}">
  <div class="container" style="display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center">
    <div>
      <h2 style="font-size:2rem;font-weight:700;margin-bottom:1rem">${d.title}</h2>
      <p style="line-height:1.8;opacity:.8">${d.description}</p>
    </div>
    ${d.image ? `<img src="${d.image}" style="width:100%;border-radius:16px"/>` : '<div style="background:#f0f0f0;height:300px;border-radius:16px"></div>'}
  </div>
</section>`;
  }

  private featuresHTML(d: FeaturesData, style: string): string {
    const items = d.items.map(f => `
    <div style="text-align:center;padding:2rem;border-radius:12px;background:rgba(255,255,255,.1)">
      <div style="font-size:2.5rem;margin-bottom:1rem">${f.icon}</div>
      <h3 style="font-size:1.25rem;font-weight:600;margin-bottom:.5rem">${f.title}</h3>
      <p style="opacity:.75">${f.description}</p>
    </div>`).join('');

    return `<section style="${style}">
  <div class="container">
    <h2 style="text-align:center;font-size:2rem;font-weight:700;margin-bottom:3rem">${d.title}</h2>
    <div class="grid-3">${items}</div>
  </div>
</section>`;
  }

  private contactHTML(d: ContactData, style: string): string {
    const form = d.showForm ? `
    <form style="display:flex;flex-direction:column;gap:1rem;max-width:500px;margin:2rem auto 0">
      <input type="text" placeholder="Your Name" style="padding:12px;border-radius:8px;border:1px solid #ddd;font-size:1rem"/>
      <input type="email" placeholder="Your Email" style="padding:12px;border-radius:8px;border:1px solid #ddd;font-size:1rem"/>
      <textarea placeholder="Your Message" rows="5" style="padding:12px;border-radius:8px;border:1px solid #ddd;font-size:1rem"></textarea>
      <button type="submit" class="btn" style="background:#6366f1;color:#fff">Send Message</button>
    </form>` : '';

    return `<section style="${style};text-align:center">
  <div class="container">
    <h2 style="font-size:2rem;font-weight:700;margin-bottom:1rem">${d.title}</h2>
    <p>📧 ${d.email} &nbsp;|&nbsp; 📞 ${d.phone}</p>
    ${form}
  </div>
</section>`;
  }

  private footerHTML(d: FooterData, style: string): string {
    const links = d.links.map(l =>
      `<a href="${l.url}" style="color:inherit;text-decoration:none;opacity:.7">${l.label}</a>`
    ).join(' &nbsp;·&nbsp; ');

    return `<footer style="${style};text-align:center">
  <div class="container">
    <p style="font-weight:700;font-size:1.25rem;margin-bottom:1rem">${d.companyName}</p>
    <p style="margin-bottom:1rem">${links}</p>
    <p style="opacity:.6;font-size:.875rem">${d.copyright}</p>
  </div>
</footer>`;
  }
}
