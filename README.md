# Back to the Future Pricing App

Technical assessment implementing the Back to the Future DVD pricing engine.

## Objective

Calculate the total price of a basket according to the promotional rules defined for the Back to the Future saga.

## Features

- Basket input as plain text
- Automatic discount calculation
- Support for duplicate movies
- Support for non-Back to the Future movies
- Unit-tested business rules
- Clean separation between UI and business logic

## Business Rules

- Back to the Future DVD: 15€
- 2 distinct Back to the Future movies: 10% discount on all Back to the Future DVDs
- 3 distinct Back to the Future movies: 20% discount on all Back to the Future DVDs
- Other movies: 20€

## Architecture

```text
src/
├── components/
├── domain/
└── tests/
```

### Responsibilities

- `components/`: User interface components
- `domain/`: Business logic and pricing rules
- `tests/`: Unit tests

Business rules are isolated in `PricingService` to ensure maintainability and testability.

## Tech Stack

- React
- TypeScript
- Vite
- Vitest

## Run

```bash
npm install
npm run dev
```

## Run Tests

```bash
npm run test
```

## Quality Goals

- Readable and maintainable code
- Isolated business logic
- Unit test coverage for all specified scenarios
- Simple and extensible architecture