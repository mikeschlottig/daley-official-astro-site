# daley-official-astro-site

The agent contract for this project is **[`AGENTS.md`](AGENTS.md)**. Read it.

Tool and index routing is canonical only at `/mnt/c/Dev/_hub/ROUTING.md`. If a tool is not listed
there, do not invoke it.

<!-- doc-intel:begin -->
## Docs index (doc-intel)

This project's documentation is indexed. Query it before opening files:

```bash
uv run --project /home/mikes/doc-intel doc-intel section "<heading>" --db /home/mikes/doc-intel/indexes/daley-official-astro-site.db --body
uv run --project /home/mikes/doc-intel doc-intel query "<terms>" --db /home/mikes/doc-intel/indexes/daley-official-astro-site.db
```

Browse: http://127.0.0.1:8490/#/c/daley-official-astro-site
Re-index: `uv run --project /home/mikes/doc-intel doc-intel index "/home/mikes/cloudflare-live-deployments/daley-official-astro-site" --db /home/mikes/doc-intel/indexes/daley-official-astro-site.db`
<!-- doc-intel:end -->
