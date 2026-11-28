# Require CI on `main`

After the first successful Actions run of workflow **CI** / job **typecheck · build · test**:

1. GitHub → **Settings** → **Branches** → **Add branch ruleset** (or classic branch protection) for `main`
2. Require a pull request before merging (recommended)
3. Require status checks to pass: select **`typecheck · build · test`**
4. Do not allow bypassing for admins if you want a hard gate

Or via `gh` (needs `admin:repo_hook` / admin on the repo):

```bash
gh api repos/jedt3d/oxelicomponents/branches/main/protection \
  --method PUT \
  --input - <<'EOF'
{
  "required_status_checks": {
    "strict": true,
    "contexts": ["typecheck · build · test"]
  },
  "enforce_admins": true,
  "required_pull_request_reviews": null,
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
EOF
```

The check name must match the workflow **job** `name` in `.github/workflows/ci.yml`.
