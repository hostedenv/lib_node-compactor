# @hostedenv/lib_node-compactor

A Node.js library for data compression and compaction utilities, designed with clean architecture principles.

## Features

- 🗜️ **Gzip Compression**: Built-in support for gzip compression/decompression
- 🏗️ **Clean Architecture**: Domain-driven design with clear separation of concerns
- 📦 **TypeScript Support**: Full TypeScript support with type definitions
- 🧪 **Well Tested**: Comprehensive test coverage with Jest
- 🔧 **Easy Integration**: Simple API for seamless integration into your projects

## Installation

```bash
npm install @hostedenv/lib_node-compactor
```

or with pnpm:

```bash
pnpm add @hostedenv/lib_node-compactor
```

## Requirements

- Node.js >= 20

## Quick Start

```typescript
import { Compactor } from '@hostedenv/lib_node-compactor';

// Example usage will be added as the implementation develops
const compactor = new Compactor();
```

## API Reference

### ICompactor Interface

The core interface defining compression and decompression operations.

```typescript
interface ICompactor {
  // Interface methods will be documented as they are implemented
}
```

### Gzip Compactor

Implementation of the compactor interface using gzip compression.

```typescript
// Usage examples will be added as the implementation develops
```

## Architecture

This library follows clean architecture principles with the following structure:

```
src/
├── domain/           # Business logic and interfaces
│   └── interfaces/   # Core abstractions
├── application/      # Use cases and application services
├── infrastructure/   # External concerns (compression implementations)
│   └── compactor/    # Compression strategy implementations
└── presentation/     # Examples and demos
```

## Development

### Prerequisites

- Node.js >= 20
- pnpm (recommended) or npm

### Setup

1. Clone the repository:
```bash
git clone https://github.com/hostedenv/lib_node-compactor.git
cd lib_node-compactor
```

2. Install dependencies:
```bash
pnpm install
```

### Scripts

- `pnpm test` - Run tests with Jest
- `pnpm lint` - Run ESLint
- `pnpm build` - Build the TypeScript project
- `pnpm format` - Format code with Prettier

### Testing

The project uses Jest for testing with TypeScript support:

```bash
pnpm test
```

Test results are output in JUnit format to `coverage/jest-junit.xml`.

### Code Quality

- **ESLint**: Configured with TypeScript and Prettier integration
- **Prettier**: Code formatting
- **Commitlint**: Conventional commit message linting
- **Husky**: Git hooks for quality assurance

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make your changes following the coding standards
4. Add tests for your changes
5. Commit using conventional commits: `git commit -m "feat: add new feature"`
6. Push to the branch: `git push origin feature/my-feature`
7. Submit a pull request

### Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test additions or modifications
- `chore:` - Maintenance tasks

## Dependencies

### Runtime Dependencies

- `@hostedenv/lib_node-logger` - Logging utilities
- `gzip` - Gzip compression support

### Development Dependencies

- TypeScript & ESLint for code quality
- Jest for testing
- Prettier for code formatting
- Husky for git hooks
- Commitlint for commit message validation

## License

See LICENSE file for details.

## Changelog

Changes are documented following semantic versioning principles.

## Support

For questions, issues, or contributions, please visit the [GitHub repository](https://github.com/hostedenv/lib_node-compactor).

---

Built with ❤️ by the Hostedenv.io team
