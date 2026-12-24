# Forms through Google Apps Script (free, no server)

1. Sign in with the company Google account and open https://script.google.com, then **New project**.
2. Replace the contents of `Code.gs` with the `Code.gs` in this folder. Put your address in `MAIL_TO` at the top (keep it out of GitHub). Save.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
4. Approve the permission to send email.
5. Copy the web app address (it ends in `/exec`) into `APPS_SCRIPT_URL` in `src/config.ts`, then publish the site.

After changing `Code.gs`, use **Deploy > Manage deployments > Edit > New version**, so the address stays the same.
Errors are listed under **Executions** in the Apps Script editor.
