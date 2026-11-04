## Agent skills

### GitHub release

When I explicitly say **push**, publish the current task's changes to the configured GitHub remote and update the release history:

- Inspect the worktree, branch and remote first. Preserve existing user changes and stage only files belonging to this task.
- Choose a Semantic Versioning bump (patch for fixes, minor for features, major for breaking changes). Add the release entry to `CHANGELOG.md` and update the same version in `package.json` and `README.md`.
- For user-visible UI changes, rebuild and verify the affected screenshots in `docs/screenshots/`; include only screenshots that changed. Skip screenshots for non-visual changes.
- Run the repository checks documented in `README.md`. Do not publish with failing checks.
- Commit the release changes, tag the commit `vX.Y.Z`, then push the commit and tag with `git push --follow-tags`.
- Never force-push. If the branch has diverged, publishing would include unrelated changes, checks fail, or the remote is unavailable, stop and report the blocker.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
