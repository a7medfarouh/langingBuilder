# LandingBuilder

A modern, interactive landing page builder application built with Angular. Create beautiful, customizable landing pages without writing any code.

## Overview

LandingBuilder is a visual drag-and-drop page builder that allows users to design professional landing pages by:
- **Building sections** with a visual editor
- **Previewing in real-time** on an interactive canvas
- **Exporting pages** to standalone HTML/CSS
- **Managing components** through an organized sidebar interface

## Templates

LandingBuilder comes with 4 professionally designed templates to get you started quickly:

- **🚀 SaaS Product**: Perfect for software companies and tech startups
- **🎨 Creative Agency**: Ideal for design studios and creative agencies  
- **🍽️ Restaurant**: Great for restaurants and food businesses
- **💼 Portfolio**: Perfect for personal portfolios and freelancers

To use a template:
1. Click the "🎨 Templates" button in the top navigation
2. Choose from the available templates or start with a blank canvas
3. Customize the content and styling to match your needs
4. Export your landing page when ready

## Features

- 📝 **Multiple Section Types**: Header, Hero, Features, About, Contact, and Footer components
- 🎨 **Real-time Preview**: See changes instantly on the canvas
- 🖼️ **Visual Editor**: Intuitive sidebar for editing section properties
- 💾 **Dual Export Options**: Export as standalone HTML/CSS or complete Angular projects
- 📋 **Pre-built Templates**: Choose from SaaS, Agency, Restaurant, and Portfolio templates
- ✨ **Start Fresh or Templated**: Build from scratch or use professional templates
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
│   │   ├── data/            # Static data (templates)
│   │   ├── models/          # Data models (Section, PageTemplate)
│   │   └── services/        # Builder, Export, and ExportAngular services
│   └── sections/            # Reusable section components
│       ├── header/
│       ├── hero/
│       ├── features/
│       ├── about/
│       ├── contact/
│       ├── footer/
│       └── template/        # Template selection modal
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

## Architecture

### Core Services

- **BuilderService**: Manages the state of sections and provides methods for adding, updating, and removing sections
- **ExportService**: Handles exporting the created landing page to HTML/CSS files
- **ExportAngularService**: Generates complete, runnable Angular projects from designs

### Models

- **Section**: Represents a page section with properties and configuration
- **PageTemplate**: Defines pre-built templates with complete section configurations

### Components

- **Builder**: Main component orchestrating the entire builder interface
- **Canvas**: Renders the preview of the landing page
- **EditorPanel**: Allows editing properties of selected sections
- **Sidebar**: Displays available sections and manages the section tree
- **TemplatesModal**: Modal for selecting and applying pre-built templates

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
2. Click the "⬇️ Export Angular Folder" button
3. Download the generated ZIP file
4. Extract and run `npm install` then `ng serve`

The exported project is a fully functional Angular application that you can customize further or deploy independently.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server on port 4200 |
| `npm run build` | Build for production |
| `npm run watch` | Build in watch mode |
| `npm test` | Run unit tests |

## Dependencies

### Production
- **@angular/core** - Angular framework
- **@angular/forms** - Form handling
- **@angular/router** - Routing
- **rxjs** - Reactive programming
- **uuid** - Unique ID generation
- **jszip** - ZIP file generation for Angular project exports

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
