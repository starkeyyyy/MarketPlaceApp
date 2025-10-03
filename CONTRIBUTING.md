# Contributing Guidelines

## Always Read This File
Before making any changes to the project, **always read this `CONTRIBUTING.md` file**. It contains important instructions and best practices for contributing to the repository.

## Branching Strategy
- **Never commit directly to the `development` branch.**
- Always create a new branch from `development` for your changes.
- Name your branch clearly, e.g. `feature/login`, `bugfix/order-list`, or `chore/update-readme`.

### How to Create a Branch
1. Make sure you are on the `development` branch:
   ```sh
   git checkout development
   git pull origin development
   ```
2. Create a new branch:
   ```sh
   git checkout -b your-branch-name
   ```
3. Make your changes and commit them:
   ```sh
   git add .
   git commit -m "Describe your changes"
   ```
4. Push your branch to the remote repository:
   ```sh
   git push -u origin your-branch-name
   ```

## Tips for Branching
- Use short, descriptive branch names.
- Keep your branches focused on a single feature or fix.
- Regularly pull changes from `development` to keep your branch up to date:
  ```sh
  git pull origin development
  ```
- Delete your branch after merging to keep the repository clean.

## Summary
- **Read this file before contributing.**
- **Branch from `development` for all changes.**
- **Follow best practices for naming and managing branches.**

Thank you for helping keep the project organized and maintainable!
