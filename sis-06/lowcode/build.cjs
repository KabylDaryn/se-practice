const fs = require('node:fs');
process.chdir(__dirname);
const schema = JSON.parse(fs.readFileSync('form.json','utf8').replace(/^\uFEFF/, ''));
fs.writeFileSync('demo.html', `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Seat Check | SurveyJS</title>
<link rel="stylesheet" href="../node_modules/survey-core/survey-core.min.css">
<script src="../node_modules/survey-core/survey.core.min.js"></script>
<script src="../node_modules/survey-js-ui/survey-js-ui.min.js"></script>
<main id="survey"></main>
<p style="text-align:center;font:18px system-ui"><a href="demo.html">Check another group</a></p>
<script>
const survey = new Survey.Model(${JSON.stringify(schema).replaceAll('<','\\u003c')});
survey.render(document.getElementById('survey'));
</script></html>`);
