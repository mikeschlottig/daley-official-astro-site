# Lighthouse CLI — Machine Locations & Usage Reference

**Verified on:** 2026-12-03 (Windows 11 + WSL2 Ubuntu 24.04) · **Version:** Lighthouse `13.5.0`

## Installed Locations

| Runtime / Shell | Exact Executable Path | Notes |
|---|---|---|
| **Windows PowerShell (Primary, on `PATH`)** | `C:\Users\mikes\AppData\Roaming\npm\lighthouse.ps1` (`lighthouse.cmd` / `lighthouse`) | Global npm package at `C:\Users\mikes\AppData\Roaming\npm\node_modules\lighthouse` |
| **Windows Bun Global** | `C:\Users\mikes\.bun\bin\lighthouse.exe` (`lighthouse.bunx`) | Secondary Bun-installed shim |
| **WSL2 (via Windows PATH mount)** | `/mnt/c/Users/mikes/AppData/Roaming/npm/lighthouse` | Also note native Chrome exists in WSL at `/usr/bin/google-chrome` |
| **Chrome Binary (Windows)** | `C:\Program Files\Google\Chrome\Application\chrome.exe` | Used automatically by Windows `lighthouse` |

## Standard Commands (PowerShell 5.1)

### 1. Mobile Audit (Default Emulation + 4G Throttling)
```powershell
lighthouse "https://daleyorganics.com/" `
  --output=json `
  --output-path=".\lighthouse-mobile.json" `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu" `
  --quiet
```

### 2. Desktop Audit (`--preset=desktop`)
```powershell
lighthouse "https://daleyorganics.com/" `
  --preset=desktop `
  --output=json `
  --output-path=".\lighthouse-desktop.json" `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu" `
  --quiet
```

### 3. Emit Both Built-In HTML & JSON Reports
```powershell
lighthouse "https://daleyorganics.com/" `
  --preset=desktop `
  --output=html --output=json `
  --output-path=".\lh-report" `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu"
```

### 4. Specific Categories Only (Fast Performance + SEO Spot Check)
```powershell
lighthouse "https://daleyorganics.com/" `
  --only-categories=performance,seo,accessibility,best-practices `
  --output=json --output-path=".\lh-spot.json" `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu"
```

## Windows Gotchas
- Always pass `--chrome-flags="--headless=new --no-sandbox --disable-gpu"` in automated/CLI runs so Chrome never fights an open user profile.
- Run multiple URLs **sequentially** (not concurrently in parallel tabs) to avoid ephemeral Chrome profile lock contention on Windows temp dirs and to keep CPU throttling measurements accurate.
- When running from PowerShell 5.1, quote `--chrome-flags="..."` and avoid `&&` chaining (use `;` + `$LASTEXITCODE`).
- **PowerShell 5.1 `.ps1` Array-Splatting Gotcha:** Calling `& lighthouse $url @($args)` through `lighthouse.ps1` concatenates array arguments into a single malformed flag (producing `Argument 'output' must be an array from choices "json", "html", "csv"`). For scripted/looped PowerShell 5.1 runs, invoke the Node CLI entrypoint directly:
```powershell
node "C:\Users\mikes\AppData\Roaming\npm\node_modules\lighthouse\cli\index.js" `
  "https://daleyorganics.com/" `
  --output=json `
  --output-path=".\lighthouse-mobile.json" `
  --chrome-flags="--headless=new --no-sandbox --disable-gpu" `
  --quiet
```
- **Lighthouse 13.5.0 `agentic-browsing` Category:** Lighthouse `13.5.0` evaluates 5 categories by default (`performance`, `accessibility`, `best-practices`, `seo`, and the new `agentic-browsing` category checking agent accessibility tree & semantic discoverability).
