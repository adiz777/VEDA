# Contributing to VEDA

Thank you for your interest in contributing to VEDA.

## Code of Conduct

This project adheres to a [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Development Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Pull Request Requirements

- All tests must pass
- No linting errors
- Documentation must be updated
- Changes must be backward compatible
- Commit messages must follow conventional commits

## Coding Standards

- TypeScript strict mode required
- No `any` types unless absolutely necessary
- Prefer interfaces over loose objects
- Prefer composition over inheritance
- Functions should do one thing only
- Favor pure functions where practical

## Architecture Rules

- No circular dependencies
- No hardcoded secrets
- No absolute paths
- No duplicated business logic
- No hidden singleton state
- No giant utility files

## Documentation

Every module must include:

- README.md with purpose, owner, dependencies, and public interfaces
- JSDoc comments on all exported functions and interfaces
- Inline comments for complex logic

## Testing

- Unit tests required for all new code
- Integration tests for cross-module functionality
- Performance tests for critical paths

## Questions?

Open an issue with the "question" label.