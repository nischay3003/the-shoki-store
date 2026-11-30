/**
 * Google Apps Script for the Shoki Store availability sheet.
 * Paste into Extensions > Apps Script. Setup steps: docs/SETUP-CMS.md.
 *
 *  - doGet():          serves the "Items" tab as live CSV (the website reads this when it builds).
 *  - onSheetEdit():    marks the sheet as changed whenever someone edits it.
 *  - publishIfDirty(): runs every minute; once edits have settled for 60 seconds it asks Vercel
 *                      to rebuild the site, so the LAST edit is always published.
 *
 * Script property needed: VERCEL_DEPLOY_HOOK (the deploy hook URL from Vercel).
 */

var SHEET_NAME = "Items";
var SETTLE_MS = 60 * 1000;

function doGet() {
  var sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
  var rows = sheet.getDataRange().getValues();
  var csv = rows
    .map(function (row) {
      return row
        .map(function (v) {
          return '"' + String(v).replace(/"/g, '""') + '"';
        })
        .join(",");
    })
    .join("\n");
  return ContentService.createTextOutput(csv).setMimeType(ContentService.MimeType.TEXT);
}

// Install as a trigger: From spreadsheet > On edit.
function onSheetEdit(e) {
  if (e && e.range && e.range.getSheet().getName() !== SHEET_NAME) return;
  PropertiesService.getScriptProperties().setProperty("LAST_EDIT", String(Date.now()));
}

// Install as a trigger: Time-driven > every minute.
function publishIfDirty() {
  var props = PropertiesService.getScriptProperties();
  var lastEdit = Number(props.getProperty("LAST_EDIT") || 0);
  var lastPublish = Number(props.getProperty("LAST_PUBLISH") || 0);
  if (!lastEdit || lastEdit <= lastPublish) return; // nothing new
  if (Date.now() - lastEdit < SETTLE_MS) return; // still being edited

  var hook = props.getProperty("VERCEL_DEPLOY_HOOK");
  if (!hook) return;
  UrlFetchApp.fetch(hook, { method: "post", muteHttpExceptions: true });
  props.setProperty("LAST_PUBLISH", String(Date.now()));
}
