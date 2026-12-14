// ===== Copy the files cadets upload when they sign up (Ex. Parent consent) into Google Drive =====
// In the OLD PNC Apps Script project (the one that has ExportToSupabase): + (Add a file) > Script > name it SignupFilesToDrive. Paste this whole file.
// It uses SUPA_URL and SUPA_KEY from ExportToSupabase (already filled in).
// Run "copySignupFilesToDrive" once (allow access), then run "setupSignupFilesCopy" once: after that it runs by itself every hour.
// Files go to Google Drive > PNC ROTC Portal > Sign-up Files > (announcement title), named "COMPANY PLATOON - NAME - STUDENT NO".
// If a cadet replaces the file, the old copy goes to the Drive trash and the new one takes its place. Cancelled sign-ups are not copied.

function copySignupFilesToDrive() {
  var P = PropertiesService.getScriptProperties(), t0 = Date.now(), n = 0;
  var tab = function (name) { var v = supa_({ admin: 'export', key: SUPA_KEY, sheet: name }) || []; if (!v.length) return []; var h = v[0].map(String); return v.slice(1).map(function (r) { var o = {}; h.forEach(function (k, i) { o[k] = r[i]; }); return o; }); };
  var titles = {}; tab('Announcements').forEach(function (a) { titles[String(a.ID)] = String(a.TITLE || 'Announcement'); });
  var root = (function () { var it = DriveApp.getFoldersByName(DRIVE_MAIN), m = it.hasNext() ? it.next() : DriveApp.createFolder(DRIVE_MAIN); var s = m.getFoldersByName('Sign-up Files'); return s.hasNext() ? s.next() : m.createFolder('Sign-up Files'); })();
  var sub = {}, folderOf = function (title) { var nm = title.replace(/[\\\/:*?"<>|]/g, ' ').slice(0, 90); if (!sub[nm]) { var it = root.getFoldersByName(nm); sub[nm] = it.hasNext() ? it.next() : root.createFolder(nm); } return sub[nm]; };
  var rows = tab('Sign-ups');
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i], f = String(r.FILE || ''), k = f.indexOf('|'); if (k < 1 || String(r.STATUS).toUpperCase() !== 'JOINED') continue;
    var srcId = f.slice(0, k), key = 'SUF|' + r['ANN ID'] + '|' + r.SN, was = (P.getProperty(key) || '').split('|');
    if (was[0] === srcId) continue;
    if (Date.now() - t0 > 300000) { Logger.log('Time is almost up. It continues on the next run.'); break; }
    var g = supa_({ admin: 'fileGet', key: SUPA_KEY, id: srcId }), ext = (String(g.name).match(/\.[A-Za-z0-9]{2,5}$/) || [''])[0];
    var name = [String(r.UNIT || '').replace(/\s*\/\s*/g, ' '), String(r.NAME || ''), String(r.SN || '')].filter(String).join(' - ') + ext;
    var df = folderOf(titles[String(r['ANN ID'])] || 'Announcement').createFile(Utilities.newBlob(Utilities.base64Decode(g.data), g.mime, name));
    if (was[1]) { try { DriveApp.getFileById(was[1]).setTrashed(true); } catch (e) { } }
    P.setProperty(key, srcId + '|' + df.getId()); n++; Logger.log('Copied: ' + name);
  }
  Logger.log('DONE. ' + n + ' new file(s) copied to Drive > ' + DRIVE_MAIN + ' > Sign-up Files.');
}
function setupSignupFilesCopy() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'copySignupFilesToDrive') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('copySignupFilesToDrive').timeBased().everyHours(1).create();
  Logger.log('Ready: the consents are copied to Drive every hour.');
}
