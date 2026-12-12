# Seat Check in SurveyJS

From sis-06 in PowerShell with Node and Chrome installed, run

```powershell
npm.cmd ci --ignore-scripts
node lowcode/build.cjs
Start-Process .\lowcode\demo.html
node tests/browser.cjs
```

The portable SurveyJS definition is form.json. Load it in a SurveyJS Designer JSON editor to inspect the question and completion rules visually. It was authored directly in JSON using the free Form Library. No hosted designer or account was used. build.cjs embeds the definition and local assets in a browser page without adding business rules. Rebuild after editing the definition.

Check 2, follow Check another group, try 1 and then 4. No request is stored. The tests exercise both pages and replace the demo screenshots.
