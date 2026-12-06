// Portfolio contact form: saves each message to this Sheet and emails you.
var NOTIFY_EMAIL = 'waththagenethminimansana@gmail.com';

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out('bad request'); }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Subject', 'Message', 'Email status']);
  }

  var status = 'sent';
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: d.email || NOTIFY_EMAIL,
      subject: 'Portfolio message: ' + (d.subject || '(no subject)'),
      body: 'Name: ' + d.name + '\nEmail: ' + d.email + '\nSubject: ' + d.subject + '\n\n' + d.message
    });
  } catch (err) {
    status = 'FAILED: ' + err.message;   // visible in column F of the Sheet
  }

  sheet.appendRow([d.timestamp || new Date().toISOString(), d.name, d.email, d.subject, d.message, status]);
  return out('ok');
}

// Opening the web app URL in a browser shows this, so you can check it is live.
function doGet() { return out('Contact form endpoint is live'); }

// RUN THIS ONCE from the editor (select "authorizeEmail" > Run > Allow).
// Without it, Google blocks the script from sending email.
function authorizeEmail() {
  MailApp.sendEmail(NOTIFY_EMAIL, 'Portfolio email test', 'Email sending is authorised.');
}

function out(t) { return ContentService.createTextOutput(t); }
