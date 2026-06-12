# Export `lab9-report.md` to PDF (with LaTeX)

## Option A (Recommended): Markdown Preview Enhanced

1. Install the VS Code extension **Markdown Preview Enhanced**.
2. Open `lab9-report.md`.
3. Open the preview: `Markdown Preview Enhanced: Open Preview to the Side`.
4. Export:
   - In the preview, right click → **Export** → **PDF**
   - Or run the command: `Markdown Preview Enhanced: Export (PDF)`

If you see `princexml is required to be installed`, you used the Prince export path.
Use the normal preview export / Chrome export path instead. This workspace is configured with:

- `chromePath = C:\Program Files\Google\Chrome\Application\chrome.exe`
- `.crossnote/config.js` for Crossnote/MPE local export settings

### Workspace typography

This repo includes a workspace stylesheet at `.mume/style.less` that forces preview/export output to use **Times New Roman** for body text, tables, code, and math where the renderer allows it.

### LaTeX math syntax

Use inline math:

`$V_o = -\\frac{V_{ref}D}{16}$`

Use block math:

```
$$
V_o = -\\frac{V_{ref}D}{16}
$$
```

## Option B: Use Pandoc (most consistent)

If you have `pandoc` and a LaTeX distribution installed, you can export from a terminal:

```bash
pandoc lab9-report.md -o lab9-report.pdf
```
