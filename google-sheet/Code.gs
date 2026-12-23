/**
 * Receives the AjoGangan website forms and adds each one as a row in this Google Sheet.
 * Set-up steps are in README.md, next to this file.
 */
const TABS = {
  waitlist: {
    title: "Waitlist",
    headings: ["Submitted", "Name", "Phone", "Email", "Involvement in Ajo", "Group size"],
    fields: ["name", "phone", "email", "involvement", "groupSize"],
  },
  contact: {
    title: "Contact messages",
    headings: ["Submitted", "Name", "Phone", "Email", "Reason", "Message"],
    fields: ["name", "phone", "email", "reason", "message"],
  },
};

/** Run this once from the editor. It creates the two tabs and shows the password for the website. */
function setup() {
  Object.keys(TABS).forEach((form) => tabFor(form));
  const properties = PropertiesService.getScriptProperties();
  let secret = properties.getProperty("SECRET");
  if (!secret) {
    secret = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "");
    properties.setProperty("SECRET", secret);
  }
  Logger.log("FORMS_WEBHOOK_SECRET=" + secret);
}

function doPost(event) {
  try {
    const data = JSON.parse(event.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || data.secret !== secret) return reply({ saved: false, reason: "wrong_secret" });
    if (!Object.prototype.hasOwnProperty.call(TABS, data.form)) return reply({ saved: false, reason: "unknown_form" });

    const lock = LockService.getScriptLock();
    lock.waitLock(8000); // two people submitting at once must not share a row
    try {
      const values = TABS[data.form].fields.map((field) => asText(data[field]));
      tabFor(data.form).appendRow([new Date(data.submittedAt)].concat(values));
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    return reply({ saved: true });
  } catch (error) {
    console.error(error);
    return reply({ saved: false, reason: "error" });
  }
}

function tabFor(form) {
  const { title, headings } = TABS[form];
  const file = SpreadsheetApp.getActiveSpreadsheet();
  const existing = file.getSheetByName(title);
  if (existing) return existing;
  const tab = file.insertSheet(title);
  tab.appendRow(headings);
  tab.setFrozenRows(1);
  tab.getRange(1, 1, 1, headings.length).setFontWeight("bold");
  return tab;
}

/** The leading apostrophe keeps "+234..." intact and stops anyone submitting a live formula. It is not displayed. */
function asText(value) {
  return value === null || value === undefined || value === "" ? "" : "'" + String(value);
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
