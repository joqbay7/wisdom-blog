# Commit Conventions

This project follows [Conventional Commits](https://www.conventionalcommits.org/) to maintain a clear and organized history.

## Format

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

## Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Formatting, semicolons, etc (no code change)
- **refactor**: Code refactoring
- **perf**: Performance improvement
- **test**: Adding or fixing tests
- **chore**: Maintenance tasks, configuration, etc
- **ci**: CI/CD changes
- **build**: Build system changes

## Examples

```bash
feat: add contact page
fix: resolve form validation error
docs: update README with installation instructions
style: apply prettier formatting
refactor: reorganize component structure
perf: optimize image loading
test: add tests for Header component
chore: update project dependencies
```

## Useful Git Commands

```bash
# Repository status
git status

# Add files
git add .

# Commit with message
git commit -m "type: description"

# View history
git log --oneline

# View differences
git diff

# Push to remote
git push origin main
```
