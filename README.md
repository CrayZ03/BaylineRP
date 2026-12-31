# Bayline RP website

A React + Vite starter website for a serious FiveM roleplay community using a custom framework.

## Run locally

1. Extract this folder.
2. Copy its contents into your existing `C:\Users\camer\baylinerp` project folder, replacing the starter files.
3. Open that folder in VS Code.
4. In the terminal, run:

```powershell
npm.cmd install
npm.cmd run dev
```

5. Open the local URL Vite prints, normally http://localhost:5173/.

If Vite says another process already owns the project, switch to the terminal where it is already running and use that server, or stop the old process with Ctrl+C before starting another one.

## Before publishing

Search `src/App.jsx` for:
- `YOUR_INVITE` and replace it with your real Discord invite.
- `YOUR_SERVER_ENDPOINT` and replace it with your FiveM connection endpoint.
- `SERVER_STATUS_URL` is intentionally blank. Live status needs a small server-side API/proxy that reads the FiveM server info endpoint. Do not put private API keys or RCON credentials in React/browser code.

The forms are front-end demos only. They do not submit, store, or transmit applications or ban appeals. Connect a secure backend or Discord application workflow before collecting real submissions.

Resource downloads are placeholders. Add approved documents only after storage and access controls are configured. Keep staff/player/private documents in private storage.

The supporter page does not collect payments. Before enabling donations, publish transparent terms, refund policy, and any supporter benefits, and confirm compliance with applicable platform rules.

## Suggested next integrations

- Discord invite and optional Discord OAuth (only if you later decide accounts are needed).
- FiveM status API endpoint for online players, capacity, and uptime.
- Secure backend for whitelist, department, and ban appeal submissions.
- Private cloud file storage with controlled public downloads.
- News publishing workflow for staff.


## Official Bayline artwork
The site now uses the actual Bayline RP community artwork supplied by the owner. The original image is preserved at `public/assets/bayline-community-artwork.png`; faithful logo and city/police crops derived from that artwork are used in the site header and hero. Replace these only with owner-approved Bayline brand assets.
