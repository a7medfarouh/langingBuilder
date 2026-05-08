import { Injectable } from '@angular/core';
import {
  Section,
  HeaderData,
  HeroData,
  AboutData,
  FeaturesData,
  ContactData,
  FooterData,
} from '../models/section.model';
import JSZip from 'jszip';

@Injectable({ providedIn: 'root' })
export class ExportAngularService {
  async exportToAngular(
    sections: Section[],
    projectName: string = 'my-landing',
  ): Promise<void> {
    const zip = new JSZip();

    const visibleSections = sections.filter((s) => s.visible);

    // ── src/app/
    const app = zip.folder('src')!.folder('app')!;

    // 1. كل section component
    for (const section of visibleSections) {
      const folder = app.folder(`sections/${section.type}`)!;
      const { ts, html, scss } = this.generateSectionComponent(section);
      folder.file(`${section.type}.component.ts`, ts);
      folder.file(`${section.type}.component.html`, html);
      folder.file(`${section.type}.component.scss`, scss);
    }

    // 2. app.component
    app.file('app.component.ts', this.generateAppComponent(visibleSections));
    app.file('app.component.html', this.generateAppTemplate(visibleSections));
    app.file('app.component.scss', this.generateAppStyles());

    // 3. main.ts
    zip.folder('src')!.file('main.ts', this.generateMainTs());

    // 4. index.html
    zip.folder('src')!.file('index.html', this.generateIndexHtml(projectName));

    // 5. styles.scss
    zip.folder('src')!.file('styles.scss', this.generateGlobalStyles());

    // 6. angular.json + package.json + tsconfig
    zip.file('angular.json', this.generateAngularJson(projectName));
    zip.file('package.json', this.generatePackageJson(projectName));
    zip.file('tsconfig.json', this.generateTsConfig());
    zip.file('tsconfig.app.json', this.generateTsConfigApp());
    zip.file('README.md', this.generateReadme(projectName));

    // Download
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectName}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ─────────────────────────────────────────
  // Section Component Generator
  // ─────────────────────────────────────────

  private generateSectionComponent(section: Section): {
    ts: string;
    html: string;
    scss: string;
  } {
    const name = section.type;
    const className = name.charAt(0).toUpperCase() + name.slice(1);

    const ts = `import { Component } from '@angular/core';

@Component({
  selector: 'app-${name}',
  standalone: true,
  templateUrl: './${name}.component.html',
  styleUrls: ['./${name}.component.scss']
})
export class ${className}Component {}
`;

    const { html, scss } = this.generateSectionHtmlScss(section);
    return { ts, html, scss };
  }

  private generateSectionHtmlScss(section: Section): {
    html: string;
    scss: string;
  } {
    const bg = section.style.backgroundColor;
    const color = section.style.textColor;
    const padding = section.style.padding;

    switch (section.type) {
      case 'header': {
        const d = section.data as HeaderData;
        return {
          html: `<header class="header">
  <div class="inner">
    <span class="logo">${d.logo}</span>
    <nav class="nav">
      ${d.links.map((l) => `<a href="${l.url}">${l.label}</a>`).join('\n      ')}
    </nav>
    <a href="${d.ctaLink}" class="cta">${d.ctaText}</a>
  </div>
</header>`,
          scss: `
.header {
  background: ${bg};
  color: ${color};
  position: ${d.sticky ? 'sticky' : 'relative'};
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(0,0,0,.08);
}
.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  height: 64px;
}
.logo {
  font-size: 1.35rem;
  font-weight: 800;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  flex-shrink: 0;
}
.nav {
  display: flex;
  gap: 1.5rem;
  flex: 1;
  a {
    text-decoration: none;
    color: ${color};
    font-weight: 500;
    opacity: .75;
    transition: opacity .2s;
    &:hover { opacity: 1; }
  }
}
.cta {
  padding: 9px 22px;
  background: #6366f1;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
}`,
        };
      }

      case 'hero': {
        const d = section.data as HeroData;
        return {
          html: `<section class="hero">
  <div class="container">
    <h1>${d.headline}</h1>
    <p>${d.subheadline}</p>
    <a href="${d.ctaLink}" class="cta">${d.ctaText}</a>
  </div>
</section>`,
          scss: `
.hero {
  background: ${bg};
  color: ${color};
  padding: ${padding};
  text-align: center;
  h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    margin-bottom: 1rem;
  }
  p {
    font-size: 1.25rem;
    opacity: .8;
    margin-bottom: 2rem;
  }
}
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.cta {
  display: inline-block;
  padding: 14px 36px;
  background: #6366f1;
  color: #fff;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 700;
}`,
        };
      }

      case 'about': {
        const d = section.data as AboutData;
        return {
          html: `<section class="about">
  <div class="container">
    <div class="grid">
      <div class="text">
        <h2>${d.title}</h2>
        <p>${d.description}</p>
      </div>
      <div class="image">
        ${d.image ? `<img src="${d.image}" alt="About"/>` : '<div class="placeholder"></div>'}
      </div>
    </div>
  </div>
</section>`,
          scss: `
.about {
  background: ${bg};
  color: ${color};
  padding: ${padding};
}
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  @media(max-width: 768px) { grid-template-columns: 1fr; }
}
h2 { font-size: 2.25rem; font-weight: 700; margin-bottom: 1.25rem; }
p { font-size: 1.05rem; line-height: 1.8; opacity: .8; }
img { width: 100%; border-radius: 16px; }
.placeholder { width: 100%; height: 300px; background: #f3f4f6; border-radius: 16px; }`,
        };
      }

      case 'features': {
        const d = section.data as FeaturesData;
        return {
          html: `<section class="features">
  <div class="container">
    <h2>${d.title}</h2>
    <div class="grid">
      ${d.items
        .map(
          (f) => `<div class="card">
        <div class="icon">${f.icon}</div>
        <h3>${f.title}</h3>
        <p>${f.description}</p>
      </div>`,
        )
        .join('\n      ')}
    </div>
  </div>
</section>`,
          scss: `
.features {
  background: ${bg};
  color: ${color};
  padding: ${padding};
  h2 {
    font-size: 2.25rem;
    font-weight: 700;
    text-align: center;
    margin-bottom: 3rem;
  }
}
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}
.card {
  padding: 2rem 1.5rem;
  border-radius: 16px;
  text-align: center;
  background: rgba(0,0,0,.03);
  transition: transform .2s;
  &:hover { transform: translateY(-4px); }
  .icon { font-size: 2.5rem; margin-bottom: 1rem; }
  h3 { font-size: 1.125rem; font-weight: 600; margin-bottom: .5rem; }
  p { opacity: .75; line-height: 1.6; }
}`,
        };
      }

      case 'contact': {
        const d = section.data as ContactData;
        return {
          html: `<section class="contact">
  <div class="container">
    <h2>${d.title}</h2>
    <div class="info">
      <span>📧 ${d.email}</span>
      <span>📞 ${d.phone}</span>
    </div>
    ${
      d.showForm
        ? `<form class="form">
      <input type="text" placeholder="Your Name"/>
      <input type="email" placeholder="Your Email"/>
      <textarea rows="5" placeholder="Your Message"></textarea>
      <button type="submit">Send Message</button>
    </form>`
        : ''
    }
  </div>
</section>`,
          scss: `
.contact {
  background: ${bg};
  color: ${color};
  padding: ${padding};
  text-align: center;
  h2 { font-size: 2.25rem; font-weight: 700; margin-bottom: 1rem; }
}
.container { max-width: 640px; margin: 0 auto; padding: 0 2rem; }
.info {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 2rem;
  opacity: .8;
}
.form {
  display: flex;
  flex-direction: column;
  gap: .875rem;
  text-align: left;
  input, textarea {
    padding: 12px 16px;
    border-radius: 10px;
    border: 1.5px solid #e5e7eb;
    font-size: .95rem;
    width: 100%;
  }
  button {
    padding: 14px;
    background: #6366f1;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
  }
}`,
        };
      }

      case 'footer': {
        const d = section.data as FooterData;
        return {
          html: `<footer class="footer">
  <div class="container">
    <p class="company">${d.companyName}</p>
    <div class="links">
      ${d.links.map((l) => `<a href="${l.url}">${l.label}</a>`).join('\n      ')}
    </div>
    <p class="copy">${d.copyright}</p>
  </div>
</footer>`,
          scss: `
.footer {
  background: ${bg};
  color: ${color};
  padding: ${padding};
  text-align: center;
}
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.company { font-size: 1.35rem; font-weight: 700; margin-bottom: 1rem; }
.links {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
  a { color: inherit; text-decoration: none; opacity: .7; }
}
.copy { font-size: .8rem; opacity: .5; }`,
        };
      }

      default:
        return { html: '', scss: '' };
    }
  }

  // ─────────────────────────────────────────
  // App Component
  // ─────────────────────────────────────────

  private generateAppComponent(sections: Section[]): string {
    const imports = sections
      .map((s) => {
        const name = s.type.charAt(0).toUpperCase() + s.type.slice(1);
        return `import { ${name}Component } from './sections/${s.type}/${s.type}.component';`;
      })
      .join('\n');

    const importNames = sections
      .map(
        (s) => s.type.charAt(0).toUpperCase() + s.type.slice(1) + 'Component',
      )
      .join(', ');

    return `import { Component } from '@angular/core';
${imports}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [${importNames}],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {}
`;
  }

  private generateAppTemplate(sections: Section[]): string {
    const tags = sections
      .map((s) => `<app-${s.type}></app-${s.type}>`)
      .join('\n');
    return `<main>\n${tags}\n</main>`;
  }

  private generateAppStyles(): string {
    return `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; }
`;
  }

  // ─────────────────────────────────────────
  // Config Files
  // ─────────────────────────────────────────

  private generateMainTs(): string {
  return `import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideZoneChangeDetection } from '@angular/core';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true })
  ]
}).catch(console.error);
`;
}

  private generateIndexHtml(name: string): string {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${name}</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <app-root></app-root>
</body>
</html>
`;
  }

  private generateGlobalStyles(): string {
    return `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
`;
  }

  private generateAngularJson(name: string): string {
  return JSON.stringify({
    "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
    "version": 1,
    "projects": {
      [name]: {
        "projectType": "application",
        "root": "",
        "sourceRoot": "src",
        "architect": {
          "build": {
            "builder": "@angular-devkit/build-angular:application",
            "options": {
              "outputPath": "dist",
              "index": "src/index.html",
              "browser": "src/main.ts",
              "tsConfig": "tsconfig.app.json",  // ✅ ده كان ناقص
              "styles": ["src/styles.scss"],
              "scripts": []
            }
          },
          "serve": {
            "builder": "@angular-devkit/build-angular:dev-server",
            "options": {
              "buildTarget": `${name}:build`
            }
          }
        }
      }
    }
  }, null, 2);
}

  private generatePackageJson(name: string): string {
  return JSON.stringify({
    "name": name,
    "version": "0.0.1",
    "scripts": {
      "start": "ng serve",
      "build": "ng build"
    },
    "dependencies": {
      "@angular/animations": "^19.0.0",
      "@angular/common": "^19.0.0",
      "@angular/compiler": "^19.0.0",
      "@angular/core": "^19.0.0",
      "@angular/forms": "^19.0.0",
      "@angular/platform-browser": "^19.0.0",
      "rxjs": "~7.8.0",
      "zone.js": "~0.15.0"
    },
    "devDependencies": {
      "@angular/cli": "^19.0.0",
      "@angular/compiler-cli": "^19.0.0",
      "@angular-devkit/build-angular": "^19.0.0",  // ✅ ده كان ناقص
      "typescript": "~5.6.0"
    }
  }, null, 2);
}

  private generateTsConfig(): string {
    return JSON.stringify(
      {
        compileOnSave: false,
        compilerOptions: {
          outDir: './dist/out-tsc',
          strict: true,
          noImplicitOverride: true,
          noPropertyAccessFromIndexSignature: true,
          noImplicitReturns: true,
          noFallthroughCasesInSwitch: true,
          skipLibCheck: true,
          esModuleInterop: true,
          sourceMap: true,
          declaration: false,
          experimentalDecorators: true,
          moduleResolution: 'bundler',
          importHelpers: true,
          target: 'ES2022',
          module: 'ES2022',
          useDefineForClassFields: false,
          lib: ['ES2022', 'dom'],
        },
        angularCompilerOptions: {
          enableI18nLegacyMessageIdFormat: false,
          strictInjectionParameters: true,
          strictInputAccessModifiers: true,
          strictTemplates: true,
        },
      },
      null,
      2,
    );
  }

  private generateTsConfigApp(): string {
    return JSON.stringify(
      {
        extends: './tsconfig.json',
        compilerOptions: {
          outDir: './out-tsc/app',
          types: [],
        },
        files: ['src/main.ts'],
        include: ['src/**/*.d.ts'],
      },
      null,
      2,
    );
  }

  private generateReadme(name: string): string {
    return `# ${name}

Generated by **PageBuilder** 🚀

## Getting Started

\`\`\`bash
npm install
ng serve
\`\`\`

## Build

\`\`\`bash
ng build
\`\`\`
`;
  }
}
