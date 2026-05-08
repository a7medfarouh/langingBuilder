# LandingBuilder

A modern, interactive landing page builder application built with Angular. Create beautiful, customizable landing pages without writing any code.

## Overview

LandingBuilder is a visual drag-and-drop page builder that allows users to design professional landing pages by:
- **Building sections** with a visual editor
- **Previewing in real-time** on an interactive canvas
- **Exporting pages** to standalone HTML/CSS
- **Managing components** through an organized sidebar interface

## Features

- 📝 **Multiple Section Types**: Header, Hero, Features, About, Contact, and Footer components
- 🎨 **Real-time Preview**: See changes instantly on the canvas
- 🖼️ **Visual Editor**: Intuitive sidebar for editing section properties
- 💾 **Export Functionality**: Export your landing page as standalone HTML/CSS files
- 🚀 **Angular Project Export**: Generate complete, runnable Angular projects from your designs
- 📱 **Responsive Design**: Built with SCSS for flexible styling
- ⚡ **Performance**: Angular 19 with optimized compilation

## Project Structure

```
src/
├── app/
│   ├── builder/              # Main builder interface
│   │   ├── canvas/          # Page preview canvas
│   │   ├── editor-panel/    # Property editor
│   │   └── sidebar/         # Section management
│   ├── core/                # Core services and models
│   │   ├── models/          # Data models (Section, etc.)
│   │   └── services/        # Builder and Export services
│   └── sections/            # Reusable section components
│       ├── header/
│       ├── hero/
│       ├── features/
│       ├── about/
│       ├── contact/
│       └── footer/
├── main.ts                  # Application entry point
├── styles.scss              # Global styles
└── index.html               # Root HTML
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd landing-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Development

### Start Development Server

Run the development server:
```bash
npm start
```

Or use Angular CLI directly:
```bash
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The application will automatically reload whenever you modify any source files.

### Build for Production

Compile and optimize your project:
```bash
npm run build
```

Build artifacts will be stored in the `dist/landing-builder/` directory.

### Watch Mode

Build in watch mode for development:
```bash
npm run watch
```

## Testing

### Run Unit Tests

Execute tests with the Karma test runner:
```bash
npm test
```

Tests are configured in the `karma.conf.js` file and use Jasmine as the testing framework.

## Code Scaffolding

Generate new components with Angular CLI:
```bash
ng generate component components/my-component
ng generate service services/my-service
ng generate directive directives/my-directive
```

For more schematics options:
```bash
ng generate --help
```

## Export Functionality

LandingBuilder provides two export options to suit different needs:

### HTML/CSS Export
Export your landing page as standalone HTML and CSS files that can be hosted anywhere without requiring a build process.

### Angular Project Export
Generate a complete, runnable Angular project that includes:
- ✅ **Full Angular Structure**: Complete project with all necessary files
- ✅ **Component Generation**: Each section becomes a standalone Angular component
- ✅ **SCSS Styling**: Preserved styling with SCSS compilation
- ✅ **Package Configuration**: Ready-to-run package.json with all dependencies
- ✅ **Build Configuration**: Angular CLI configuration for development and production builds
- ✅ **TypeScript Support**: Full TypeScript setup with proper configurations

To export an Angular project:
1. Design your landing page in the builder
2. Click the "Export Angular Project" button
3. Download the generated ZIP file
4. Extract and run `npm install` then `ng serve`

The exported project is a fully functional Angular application that you can customize further or deploy independently.
- **Sidebar**: Displays available sections and manages the section tree

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server on port 4200 |
| `npm run build` | Build for production |
| `npm run watch` | Build in watch mode |
| `npm test` | Run unit tests |

## Dependencies

- **jszip** - ZIP file generation for Angular project exports
### Production
- **@angular/core** - Angular framework
- **@angular/forms** - Form handling
- **@angular/router** - Routing
- **rxjs** - Reactive programming
- **uuid** - Unique ID generation

### Development
- **@angular/cli** - Angular command line tool
- **typescript** - TypeScript compiler
- **karma** - Test runner
- **jasmine** - Testing framework

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
