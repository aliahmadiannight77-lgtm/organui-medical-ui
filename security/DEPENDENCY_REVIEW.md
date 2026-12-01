# Dependency review

Dependencies are installed by npm lockfile. Review direct and transitive packages with:

```bash
npm audit
npm outdated
npm ls --all
```

UI examples may inform layout and interaction patterns, but copied source must retain a compatible license and be reviewed for dependencies before integration.
