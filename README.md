# Demo Ionic

A small Ionic + Angular demo app built with standalone components. It has a home screen, a simple calculator page and a showcase page that displays a wide range of Ionic UI components.

## Features

- **Home page**: welcome card with buttons to navigate to the other pages
- **Calculs page**: enter two numbers and add, subtract, multiply or divide them; the result is shown below the buttons
- **UI page**: a catalog of Ionic components with two-way data binding, including:
  - buttons, icons, cards, chips, badges, avatars and notes
  - form controls (input, textarea, toggle, checkbox, select, range, radio group) with a live summary of the chosen values
  - searchbar, segment, accordion, grid and colored text
  - progress bars, spinners and a date picker
  - toast, alert and a floating action button
- Shared `app-header` component used on the home and calculator pages
- Lazy-loaded routes (`/home`, `/calculs`, `/ui`), with `/` redirecting to `/home`

## Tech Stack

- Ionic Angular 9 and Ionicons 8
- Angular 22 (standalone components, `@if` control flow, `ngModel`)
- Capacitor 9 (Android platform package included)
- TypeScript 6
- Vitest for unit tests, Playwright for end-to-end tests
- ESLint and Prettier (Ionic configs)

## Project Structure

```
src/
├── app/
│   ├── app.routes.ts        # Lazy-loaded routes
│   ├── header/              # Shared header component
│   ├── home/                # Home page
│   ├── calculs/             # Calculator page
│   └── ui/                  # Ionic components showcase
├── theme/variables.scss     # Theme variables
└── global.scss
e2e/                         # Playwright tests
capacitor.config.ts          # Capacitor configuration (web output in www/)
```

## Getting Started

### Prerequisites

- Node.js and npm

### Installation

```bash
npm install
```

### Run the app

```bash
npm start
```

This runs `ng serve`; open the URL printed in the terminal (by default `http://localhost:4200`).

### Other scripts

| Command | Description |
|---|---|
| `npm run build` | Production build |
| `npm run watch` | Development build in watch mode |
| `npm run lint` | ESLint, e2e type check and Prettier check |
| `npm run lint:fix` | Fix lint and formatting issues |
| `npm run test:unit` | Unit tests |
| `npm run test:e2e` | Playwright end-to-end tests |
| `npm test` | Unit and end-to-end tests |

## Usage

1. Open the app; it starts on the **Home** page.
2. Choose **Go to Calculs!!!** to use the calculator, or **Go to UI** to browse the component showcase.
3. On the calculator, type two numbers and press `+`, `-`, `×` or `÷`. Use **Go to Home** to return.
4. On the UI page, interact with the form controls to see their values update in the summary card, and use the back arrow to return home.
