/** Saves quotixai.com form submissions to this sheet and emails you about each one. */
const TOKEN = 'PASTE_TOKEN_HERE';
const NOTIFY = 'vishesh@quotixai.com';
const HEAD = ['Received (IST)', 'Status', 'Name', 'Business', 'Phone', 'Email', 'Interested in', 'Message', 'Page', 'Source', 'Notes'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.token !== TOKEN) return out({ ok: false, error: 'unauthorised' });
    lock.waitLock(15000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(HEAD);
    const when = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm');
    const row = [when, 'New', d.name, d.business, d.phone, d.email, d.interest, d.message, d.page, d.source, ''].map(String);
    // Plain-text format stops anything typed in the form running as a formula.
    sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setNumberFormat('@').setValues([row]);
    SpreadsheetApp.flush();
    lock.releaseLock();
    try {
      MailApp.sendEmail(NOTIFY, 'Quotix lead: ' + d.business + ' (' + d.interest + ')',
        [d.name, d.business, d.phone, d.email, '', d.message, '', 'Page: ' + d.page, ss.getUrl()].join('\n'));
    } catch (err) { console.error(err); }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
