# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial project setup

## [0.0.0] - 2025-11-27

### Added
- ✨ React 18 + TypeScript + Vite setup
- ✨ Material-UI v5 integration (migrated from Ant Design)
- ✨ Testing infrastructure with Vitest + React Testing Library
- ✨ Error Boundary for graceful error handling
- ✨ Code splitting with lazy loading
- ✨ Git hooks with Husky + lint-staged
- ✨ i18n support with i18next
- ✨ RBAC (Role-Based Access Control)
- ✨ Dark/Light theme support
- ✨ Bundle optimization with vendor splitting
- ✨ Comprehensive documentation

### Changed
- 🔄 Migrated from Ant Design to Material-UI
- 🔄 Removed TanStack Query, use useState/useEffect

### Fixed
- 🐛 Type safety improvements

### Infrastructure
- 📦 Package.json with all scripts
- ⚙️ Vite config optimizations
- 🧪 Test setup with coverage
- 🐕 Pre-commit hooks
- 📝 README.md

---

## Template for Future Versions

```markdown
## [1.0.0] - YYYY-MM-DD

### Added
- New features

### Changed
- Changes to existing features

### Deprecated
- Features that will be removed

### Removed
- Removed features

### Fixed
- Bug fixes

### Security
- Security patches
```

---

## Version Guidelines

### When to bump MAJOR (1.0.0)
- Breaking API changes
- Incompatible UI changes
- Major architecture changes

### When to bump MINOR (0.1.0)
- New features (backward compatible)
- New components
- Performance improvements

### When to bump PATCH (0.0.1)
- Bug fixes
- Small improvements
- Documentation updates
