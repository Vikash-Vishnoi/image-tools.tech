# Backend SEO Keyword Sync

This backend-side utility audits title/H1 alignment using Google Search Console top-query data.

## What Is Automatic Right Now

- Title/H1 sync is automatic on tool routes (H1 follows metadata title source).
- Top-volume keyword selection is **not** automatic yet.

## What You Need To Run Weekly

1. Export Search Console data with dimensions: `Page + Query` (last 28 or 90 days).
2. Save CSV anywhere in repo, for example:
   - `seo/reports/gsc-page-query-last-28d.csv`
3. Run:

```bash
npm run seo:keyword-sync -- --csv seo/reports/gsc-page-query-last-28d.csv --top 30
```

4. Review generated report:
   - `seo/reports/gsc-title-h1-alignment-YYYY-MM-DD.md`
   - `seo/reports/gsc-title-h1-alignment-YYYY-MM-DD.json`

## Do You Need To Do Anything This Week?

- If you already updated titles recently and have no new GSC export: no urgent action.
- For true top-volume optimization: run once per week with fresh CSV.

## Notes

- If CSV does not include both `page` and `query` columns, script will stop with a clear error.
- Script does not auto-edit titles yet; it generates prioritized recommendations.
