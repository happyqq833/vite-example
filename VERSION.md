# Version Management Guide

## 📌 Current Version
Xem trong `package.json` → `"version": "0.0.0"`

## 🏷️ Cách Đánh Version

### 1. Update Version
```bash
# Bug fixes (0.0.0 → 0.0.1)
npm version patch -m "chore: release v%s"

# New features (0.0.1 → 0.1.0)
npm version minor -m "chore: release v%s"

# Breaking changes (0.1.0 → 1.0.0)
npm version major -m "chore: release v%s"
```

### 2. Push Tags to Git
```bash
git push origin main --tags
```

### 3. Xem tất cả versions
```bash
git tag                    # List all tags
git tag -l "v1.*"          # Filter tags
git show v1.0.0            # Show specific version
```

## 📝 Version History

### v0.0.0 (Initial) - 2025-11-27
- ✅ Setup project với Vite + React + TypeScript
- ✅ Material-UI migration
- ✅ Testing infrastructure (Vitest)
- ✅ Error Boundary
- ✅ Code splitting
- ✅ Git hooks (Husky)

### Planned Versions

#### v0.1.0 (Upcoming)
- [ ] Feature A
- [ ] Feature B

#### v1.0.0 (Production Ready)
- [ ] Full test coverage
- [ ] Performance optimizations
- [ ] Security audit
