# Contributing to ORBIT Scout

We welcome contributions to ORBIT Scout! This document provides guidelines for participating in the project.

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/ORBIT.git`
3. Create a feature branch: `git checkout -b feature/amazing-feature`
4. Make your changes
5. Commit with semantic messages: `git commit -m "feat: Add amazing feature"`
6. Push to your fork: `git push origin feature/amazing-feature`
7. Open a Pull Request

## Development Setup

```bash
# Backend
cd backend
npm install
cp .env.example .env
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

## Commit Message Format

We follow semantic versioning:

```
type(scope): subject

body

footer
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Build, dependencies
- `ci`: CI/CD configuration

**Examples**:
```
feat(debris): Add collision prediction algorithm

fix(ui): Resolve Three.js rendering bug on mobile

docs: Update API documentation

chore(deps): Update Express to v4.19.0
```

## Pull Request Process

1. Ensure tests pass: `npm test`
2. Update documentation
3. Add changelog entry
4. Describe your changes clearly
5. Reference related issues
6. Wait for review and address feedback

## Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# Run all tests
npm run test:all
```

## Code Style

- Use consistent indentation (2 spaces)
- Follow ESLint rules
- Use meaningful variable names
- Add comments for complex logic
- Keep functions focused and small

## Documentation

- Update README for major features
- Add JSDoc comments to functions
- Include usage examples
- Update API documentation

## Issues & Bug Reports

**When reporting issues**:
1. Check existing issues first
2. Provide clear description
3. Include steps to reproduce
4. Attach screenshots if applicable
5. List your environment (OS, Node version)

**Example issue**:
```
Title: Three.js debris markers not rendering on Firefox

Description:
Debris markers don't appear in Firefox on Linux.

Steps to reproduce:
1. Open ORBIT Scout in Firefox
2. Navigate to debris visualization
3. Observe: markers missing

Expected: Red/green debris markers visible
Actual: Blank viewport

Environment:
- OS: Linux Ubuntu 22.04
- Firefox: 123.0
- Node: 18.14.0
```

## Feature Requests

Describe your feature clearly:
- What problem does it solve?
- Why is it needed?
- How would you implement it?
- Are there alternative approaches?

## Help Needed

Areas where contributions are welcome:
- 🐛 Bug fixes
- 📚 Documentation improvements
- 🎨 UI/UX enhancements
- ⚡ Performance optimizations
- 🧪 Test coverage
- 📱 Mobile responsiveness
- 🌍 Internationalization

## Project Structure

```
ORBIT/
├── backend/
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   └── server.js        # Entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API client
│   │   └── App.jsx          # Main component
│   └── package.json
└── docs/
    └── *.md                 # Documentation
```

## Maintainers

- Project Lead: [Your Name]
- Contributors: [Names]

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Open an issue or reach out to the maintainers.

---

**Thank you for contributing to ORBIT Scout!** 🛰️✨
