# Euphoria Frontend Architecture

This project follows a modern, scalable React folder structure designed for maximum component reusability and maintainability.

## Folder Structure

```text
src/
├── assets/             # Static assets like images and SVG icons
├── components/         # Shared and reusable UI components
│   ├── common/         # Atomic UI elements (Button, ProductCard, SectionHeading)
│   ├── layout/         # Structural components (Header, Footer)
│   └── sections/       # Complex sections used within pages (Hero, CategoryGrids)
├── context/            # React Context providers for global state
├── data/               # Static data and JSON files
├── pages/              # Top-level route components (Home, Login, Signup)
├── routes/             # App routing configuration
├── services/           # External API service logic
└── utils/              # Helper functions and constants
```

## Key Shared Components

### 1. `SectionHeading`
A consistent heading component used for all page sections.
**Usage**: `<SectionHeading title="Your Title" />`

### 2. `ProductCard`
The standard card for displaying products across the shop. Supports optional subtitles and action arrows.
**Usage**: `<ProductCard image={img} title="Name" onClick={handler} />`

## Best Practices
-   **DRY (Don't Repeat Yourself)**: Always check `components/common` before creating new UI elements.
-   **Sections vs Pages**: Keep `pages/` thin. Business logic and layout composition should happen in individual sections within `components/sections/`.
-   **Paths**: Use relative imports carefully. Shared components are located at `@/components/...`.
