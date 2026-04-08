# Dashboard Application

A high-performance React dashboard application with advanced data visualization and table handling capabilities.

## Features

- **100k+ Row Table Handling**: Optimized virtualized table component using @tanstack/react-table and @tanstack/react-virtual
- **Interactive Charts**: Professional D3.js-based chart components (Line, Bar, Pie)
- **Advanced Filtering**: Real-time data filtering with multiple criteria
- **Responsive Design**: Mobile-first design that adapts to all screen sizes
- **Performance Optimized**: Code splitting, lazy loading, and efficient rendering
- **Type-Safe**: Written in TypeScript with comprehensive type definitions
- **Tested**: Comprehensive test suite with Vitest and React Testing Library
- **Storybook Integration**: Component documentation and isolated development
- **Modern Build Tools**: Vite for blazing-fast development and optimized builds

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 8
- **Styling**: Styled Components
- **Data Visualization**: D3.js
- **Table**: TanStack Table (React Table v8) with virtualization
- **State Management**: React hooks
- **Testing**: Vitest + React Testing Library
- **Documentation**: Storybook
- **Monorepo Tool**: Nx
- **Type Safety**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open Storybook
npm run storybook
```

### Development

```bash
# Start dev server (http://localhost:3000)
npm run dev

# Run tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Type checking
npm run type-check
```

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Build Storybook
npm run build-storybook

# Analyze bundle size
npm run analyze
```

## Project Structure

```
dashboard-app/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Main dashboard component
│   │   ├── VirtualizedTable.tsx   # High-performance table
│   │   ├── LineChart.tsx          # D3 line chart
│   │   ├── BarChart.tsx           # D3 bar chart
│   │   └── PieChart.tsx           # D3 pie chart
│   ├── types/
│   │   └── index.ts               # TypeScript type definitions
│   ├── utils/
│   │   └── dataGenerator.ts       # Mock data generation
│   ├── test/
│   │   ├── setup.ts               # Test configuration
│   │   └── *.test.tsx             # Component tests
│   ├── stories/
│   │   └── *.stories.tsx          # Storybook stories
│   ├── App.tsx                    # Root component
│   └── main.tsx                   # Application entry point
├── .storybook/                    # Storybook configuration
├── public/                        # Static assets
├── vite.config.ts                 # Vite configuration
├── vitest.config.ts               # Vitest configuration
├── nx.json                        # Nx configuration
└── package.json                   # Dependencies and scripts
```

## Performance Optimizations

### Table Performance
- **Virtualization**: Only renders visible rows using @tanstack/react-virtual
- **Memoization**: Components memoized with React.memo
- **Efficient Sorting**: Built-in optimized sorting algorithms
- **Lazy Rendering**: Rows rendered on-demand

### Chart Performance
- **D3 Optimization**: Efficient SVG rendering with D3.js
- **Update Strategy**: Smart chart updates only when data changes

### Build Optimizations
- **Code Splitting**: Automatic vendor chunk splitting
- **Tree Shaking**: Removes unused code
- **Minification**: ESBuild for fast minification
- **CSS Code Splitting**: Separate CSS bundles per route

## Component Documentation

See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment instructions.

## License

MIT
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
