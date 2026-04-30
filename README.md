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
- 💾 **Export Functionality**: Export your landing page as standalone files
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

## Architecture

### Core Services

- **BuilderService**: Manages the state of sections and provides methods for adding, updating, and removing sections
- **ExportService**: Handles exporting the created landing page to HTML/CSS files

### Models

- **Section**: Represents a page section with properties and configuration

### Components

- **Builder**: Main component orchestrating the entire builder interface
- **Canvas**: Renders the preview of the landing page
- **EditorPanel**: Allows editing properties of selected sections
- **Sidebar**: Displays available sections and manages the section tree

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
