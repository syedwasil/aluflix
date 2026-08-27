# FreeStreams Dev Server Run Doc

## Reproduce artifacts
No special setup needed — `node_modules` already exist from `npm install`.

## Start the dev server
From the project root (`C:\ALL SHIH\DEV\APP\fumble`):

```bash
npx next dev -p 3000
```

The server binds to http://localhost:3000.

## Detach (Windows)
Use PowerShell `Start-Process` with `cmd.exe` wrapper if running from a non-interactive session. The actual working PID is the `node.exe` process running `next dev -p 3000`.

## Kill existing servers
```powershell
Get-WmiObject Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -like '*next*dev*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
```
