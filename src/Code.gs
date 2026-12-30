// PNC ROTC Portal (PNC: Student Number = 7 digits, Ex. 2501190; v23 (Dec 13, from the SVCC portal): announcements with a formatting toolbar (bold, italic, underline, lists, spacing kept) and an optional picture; CMO / S7 / Civil-Military (Cadet Officer or Training Staff) answers Help & Inquiries and publishes announcements to any unit without approval; My Tasks shows the reassigned sub-tasks under each task + Assign a task button; v22.1 (Dec 13): the Training Staff give / reassign tasks to the Corps Commander / CXO only; v22 (Dec 13, from the SVCC portal): tasks down the line for the Admin accounts (Commandant > Assistant Commandant > Admin Officer / Tactical Officer, who now have My Tasks); List of Names printed one page per platoon (from the SVCC portal); v21.4: absence / excused reason required for Cadet Officers and Training Staff (incl. Admin NCO) only, optional for the Admin Officer / Tactical Officer; the Admin NCO can also scan / record the Training Staff attendance; v21.3: last-name search in Merits / Demerits and Quizzes & Exams, Training Team absences / excused need a reason (shown to the people who report; no drop for the Training Team); v21.2: Attendance search by last name, QR code for Training Staff / Admin NCO / Admin Officer / Tactical Officer, duplicate records (same person, two Student Numbers): blocked at registration + Admin Tools > Duplicate names (merge); v21.1: a 2nd Class officer can choose "All companies" in the Showing bar (attendance, merits / demerits, quizzes / exams); v21 (features from the SVCC portal, Dec 12): only the one who gave a task can delete it; v20 (features from the SVCC portal, Dec 11): announcement sign-up / headcount with batches, delete announcement, emergency broadcast inside Announcements, Admin Tools tab, task files to Google Drive (one subfolder per uploader), reassigned tasks inside one box, notifications open the right place, Overview sections (current headcount / live TD / TD history with per company graph), Cadet Officer & Training Staff Monitoring, Birthdays & Holidays, Asst Commandant survey, evaluator names for the Admin only, Corps Commander / XO / Adjutant / S1 Overview and Manage Cadet Records (edit only; drop = Admin and Admin NCO), longer signed sessions, lighter polling and caches, Email Log, slow call report, height cm -> feet; v19 (features from the SVCC portal, Dec 7): Training Team attendance (scan / tick, own record in My Profile), one scan for cadets, Cadet Officers and Training Team, Knowledge Tracker (lectures and who may teach a topic), Error Log, other Google Sheets for heavy data (Admin), undo of the last attendance import and of a makeup, clear a quiz / exam, Voice of Cadets categories + delete, cancel / delete an inquiry, task Acknowledge, remove photo, special activities summary / delete, back-office functions locked from the web page (menu / trigger only), faster account and record lookup; v18.5: Help & Updates show the cadet's current company / platoon (not the one when the message was sent; the Inquiries tab is updated by the hourly job); v18.4: the TD sheet ticks can also set PRESENT / LATE / ABSENT / Clear for many cadets at once (any TD, no automatic late); v18.3: the TD sheet and the Tick list are one table (tick boxes on today's TD); v18.2: Users & Roles has Delete (Admin only; a copy is kept in the Deleted Accounts tab); v18.1: CMO is S7 (CIVIL-MILITARY OPERATIONS), saved S5 designations are renamed once; the Tick list shows why a cadet cannot be timed out yet; v18: printable List of Names per company / platoon (Admin, Admin NCO, S1 / Corps Adjutant / Corps Personnel); the printed reports follow the Showing company / platoon dropdowns; the Tick list starts with the Showing company / platoon; v17.1: Hard copy check shows who has not registered online yet (no Check & confirm for them); v17: places in the line companies are given in the order the hard copies were confirmed (first one: ALPHA, then BRAVO, CHARLIE, DELTA, then the 2nd Battalion; 1ST platoon male, 2ND female; HQ, COCC and locked squads keep their place), with a one-time Re-arrange for the cadets already confirmed; the Showing company / platoon dropdowns also filter Merits / Demerits, Makeup TD, Live TD Monitoring and Manage Cadet Records. v16.1: Hard copy check and Manage Cadet Records work when the Student Number is stored as a number in the sheet; v16: the Admin NCO can be created in the Admins tab (POSITION = ADMIN NCO) and keeps the Admin NCO access (Training Staff account, not Admin); Hard copy check follows the Showing company / platoon dropdowns. v15: passing grade 60; emails that cannot be sent (Gmail daily limit) wait in the Mail Queue tab and are sent by the hourly job; faster log in and cadet / roster pages; lighter page images. v14 (features from the SVCC portal): printable Cadets Profile / List of Beneficiaries / Roster of Cadets (Admin, Admin NCO, S1 / Corps Adjutant / Corps Personnel), dates in the sheet read as text, task reminders also in the bell + daily when overdue + 'not yet acknowledged', announcement 'Who read' shows counts per group, Date of Birth editable in Manage Cadet Records; v13: hard copy = 5 requirements (no Cadet Information Sheet), auto-filled PNC ROTC Registration Form + Certification and Cadet Record Card (PDF); v12: hard copy = 6 requirements; v10: adjustable terms (Admin Control > Term schedule), Cadet Officers get the quiz / exam automatically, email signature + attendance note; v9: COCC is a Battalion / Company / Platoon choice and the Admin assigns the platoon a COCC leads; v8: merits / demerits need only the Student Number (no company to choose); My Platoon view is for COCC cadets only; v7: Cadet Officers see their own record (attendance, running grade, merits / demerits); only Training Staff, Admin Officer and Tactical Officer encode for Cadet Officers; v6: COCC is declared by the cadet (old COCC unit cleared), COCC = Platoon Leader view; v5: automatic unit - companies fill in order, females always 3RD platoon (a registered cadet cannot change the unit; the Admin edits it); v4: manual DROP / NOT RETURNING with slot release, units of the old list fitted to the new company set-up, SLOTS report; v3: current cadets already in the AER verify + update their record, returnees fill the full form; v2: AER cleanup, new requirements, designation for 1st Class / Training Staff, admin split, photos in header and chat, company-level % for 1st Class / TS): login, registration, hard copy check, attendance, aptitude, quizzes/exams, grades, notices.
// Google Apps Script bound to a Google Sheet. Run setup() once, then Deploy > New deployment > Web app.
var UNIT = 'PNC ROTC Unit', UNIT_FULL = 'Pamantasan ng Cabuyao ROTC Unit', SEM_LABEL = 'SY 2026-2027';
var SHEET_ID = '1xTYEAJe2qaXRrwsVmWwemNoHk8U1rA7EDiuTuGUp8yw'; // Only needed if this script was NOT created from the sheet (Extensions > Apps Script). Paste the Google Sheet ID here: it is the long text between /d/ and /edit in the sheet's address.
var TZ = 'Asia/Manila', LATE_AFTER = '08:30';
var WARN_AT = 2;          // email warning at this many absences
var DROP_AT = 3;          // this many absences or more = UNOFFICIALLY DROPPED
var ABS_PENALTY = 6;      // aptitude points deducted per absence
var PLATOON_CAP = 37, COMPANY_CAP = 74; // 2 platoons of 37 per company; HQ has no limit
var STAFF_PREFIX = 'SR'; // old Security ID prefix (not used for new accounts: Training Staff, Cadet Officers and Admins now log in with RANK + LAST NAME, Ex. C/MAJ SANTOS)
var ADMIN_POS = ['ADMIN OFFICER', 'TACTICAL OFFICER', 'COMMANDANT', 'ASSISTANT COMMANDANT'];
var ADMIN_NCO_POS = 'ADMIN NCO';   // Admins tab: a row with this POSITION makes a Training Staff account with the Admin NCO access (not an Admin) // positions listed in the Admins tab (Admin accounts are created in the sheet, nobody registers as Admin). All four have the same full Admin access.
var EVAL_POS = ['ADMIN OFFICER', 'TACTICAL OFFICER']; // only these two are rated one by one in the Training Staff evaluation (the Commandant has his own survey)
var OFFICER_EMAIL = '';   // who receives cadet concerns (blank = owner of this script)
var SCANNER_URL = 'https://arvellesangoy0314-png.github.io/scanner2/'; // After you host Scanner.html (GitHub Pages / Netlify), paste its address here (Ex. 'https://yourname.github.io/scanner/'). Google blocks the live camera inside Apps Script pages, so the camera scanner runs on that page.
var QRURL = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=';
var PAGES_URL = ''; // Website address of the portal (GitHub Pages). On the website it is filled in automatically.
var PORTAL_URL = ''; // Paste the portal link here: Deploy > Manage deployments > Web app > URL (the one that ends with /exec). Password links, the emails and the camera scanner use it. Leave blank only if you never had a problem: Google sometimes gives a /dev link that only the script owner can open.
var SLOT_BY = 'HARDCOPY';
var SLOT_ORDER = true;   // PNC: line companies are filled in the order the hard copies are confirmed: ALPHA first, then BRAVO, CHARLIE, DELTA, then ECHO to INDIA (the company the cadet chose is not used). HQ and COCC keep the cadet's choice. // Who gets a place in a platoon. 'HARDCOPY' = first come, first served by HARD COPY: the cadets whose hard copy is confirmed first keep the place; registering online alone does not hold a place, and a cadet confirmed after the platoon is full goes to the next platoon with a vacancy. 'REGISTER' = first come, first served by ONLINE REGISTRATION: once a platoon has its limit of registered cadets it can no longer be chosen in the registration form.
var UNITS = { '1ST': ['HQ', 'ALPHA', 'BRAVO', 'CHARLIE', 'DELTA'], '2ND': ['ECHO', 'FOXTROT', 'GOLF', 'HOTEL', 'INDIA'], 'COCC': ['COCC'] }; // COCC = its own unit (Battalion COCC / Company COCC / Platoon COCC): no limit, never auto-assigned. A COCC cadet gets the Platoon Leader view (My Platoon).
var PLATOONS = ['1ST', '2ND']; // only 2 platoons per company (there is no 3RD platoon)
var RANKS = ['2LT', 'C/2LT', 'C/MAJ', 'C/1LT', 'C/LTC', 'SGT', 'CPL', 'PFC', 'PVT']; // rank dropdown for Cadet Officers and Training Staff; shown before the name
var HQ_PLATOONS = ['USHERETTES', 'MEDIC', 'OFFICE PERSONNEL', 'BAND', 'TECHNICAL', 'MEDIA', 'MILITARY POLICE', 'CYBER 37']; // HQ Company platoons (no cadet limit)
var HQ_CAP = { 'MEDIC': 37, 'MILITARY POLICE': 10, 'MEDIA': 10, 'TECHNICAL': 5, 'BAND': 37, 'USHERETTES': 10, 'CYBER 37': 37 }, USH_EACH = 5; // HQ platoon limits (Usherettes: 5 female + 5 male). OFFICE PERSONNEL has no limit.
var OFFICE_PLT = 'OFFICE PERSONNEL', BAND_PLT = 'BAND'; // OFFICE PERSONNEL also submit a Medical Certificate; BAND cadets say which instrument they play
function plt_(co) { return co === 'HQ' ? HQ_PLATOONS : co === 'COCC' ? ['COCC'] : PLATOONS; }
var CYBER_PLT = 'CYBER 37'; // Cyber Platoon 37: Admin/staff move cadets in with Manage cadet record (edit company + platoon); not offered in online registration
function pltReg_(co) { var l = plt_(co); return co === 'HQ' ? l.filter(function (x) { return x !== CYBER_PLT; }) : l; }   // never offered in online registration
function allPlt_() { return PLATOONS.concat(HQ_PLATOONS); }
var SQUAD_ROLES = ['SQUAD LEADER', 'ALPHA FIRE TEAM LEADER', 'ALPHA AUTOMATIC RIFLEMAN', 'ALPHA GRENADIER', 'ALPHA RIFLEMAN', 'BRAVO FIRE TEAM LEADER', 'BRAVO AUTOMATIC RIFLEMAN', 'BRAVO GRENADIER', 'BRAVO RIFLEMAN', 'PLATOON SERGEANT']; // squad designations (the Platoon Sergeant is the tallest cadet of the platoon, outside the squads: squad 'PS'). Auto-assign gives them in the order of this list: the tallest cadet takes the first ones (SQUAD_AUTO_ORDER). Only SQUAD LEADER gets the My Squad tab.
var PS_SQ = 'PS', PS_ROLE = 'PLATOON SERGEANT'; // one per platoon: the tallest cadet; the other cadets are formed into squads of 9
var SQUAD_AUTO_ORDER = ['SQUAD LEADER', 'ALPHA FIRE TEAM LEADER', 'BRAVO FIRE TEAM LEADER', 'ALPHA AUTOMATIC RIFLEMAN', 'BRAVO AUTOMATIC RIFLEMAN', 'ALPHA GRENADIER', 'BRAVO GRENADIER', 'ALPHA RIFLEMAN', 'BRAVO RIFLEMAN'];
var ROLES = { CADET: 'Cadet / Cadette', OFFICER: 'Cadet Officer', STAFF: 'Training Staff' };
var TERMS = ['Prelim', 'Midterm', 'Final'];
var PASSING = 60;   // PNC: a final grade of 60 and above is PASSED (the page colours grades green from 60 too)
var AH = ['NR', 'LN', 'GN', 'MN', 'MI', 'STUDENT NUMBER', 'NAME', 'COURSE', 'GENDER', 'DOB', 'CONTACT NR', 'BENEFICIARIES', 'HOME ADDRESS', 'B TYPE', 'RELIGION', 'HEIGHT', 'PROVINCE', 'REGISTRAR', 'BATTALION', 'COMPANY', 'PLATOON', '1ST SEM GRADE', 'STATUS', 'EMAIL', 'ROLE', 'SECTION CODE', 'BENEFICIARY CONTACT', 'REGISTERED ON', 'HARD COPY', 'HARD COPY BY', 'HARD COPY ON', 'REQUIREMENTS', 'QR SENT', 'OFFICIAL ON', 'FULL NAME', 'POSITION', 'SQUAD', 'SQUAD LEADER', 'SQUAD ROLE', 'SQUAD MAILED', 'SQUAD LOCKED', 'PLATOON LEADER', 'INSTRUMENT', 'INSTRUMENT ON HAND', 'DROP TYPE', 'DROP REASON', 'DROPPED ON', 'DROPPED BY', 'COCC', 'COCC LEADS', 'MOVED FROM', 'MP PURPOSE', 'RANK', 'UNIT 2', 'CADET TYPE'];
var DROP_TYPES = ['DROPPED', 'NOT RETURNING', 'UNOFFICIALLY DROPPED'];   // UNOFFICIALLY DROPPED (VIE, Dec 20) = no hard copy by TD PEND_DROP_TD (set by autoPendDrop_); works like DROPPED. // DROPPED = enrolled but stopped (personal reasons...). NOT RETURNING = from the old list but did not enrol / register. Both stop attendance and free the platoon slot.
var PH_HEAD = ['USERNAME', 'PHOTO', 'UPDATED'];
var ADM_HEAD = ['USERNAME', 'NAME', 'EMAIL', 'POSITION', 'PASSWORD (type it here; it is hashed and erased)', 'STATUS', 'RANK'];
var ANN_HEAD = ['ID', 'TIMESTAMP', 'TYPE', 'BATTALION', 'COMPANY', 'PLATOON', 'TITLE', 'BODY', 'BY', 'BY ROLE', 'STATUS', 'REVIEWED BY', 'REVIEWED ON', 'IMAGE', 'FILE']; // TYPE: OFFICIAL / UNIT. STATUS: PUBLISHED / PENDING / REJECTED / REMOVED
var VOICE_HEAD = ['ID', 'TIMESTAMP', 'STUDENT NUMBER', 'NAME', 'BATTALION', 'COMPANY', 'PLATOON', 'TYPE', 'TO', 'TEXT', 'STATUS', 'REVIEWED BY', 'REVIEWED ON', 'ANONYMOUS', 'CATEGORY', 'REPLY', 'REPLY BY', 'REPLY ON', 'SEEN ON']; // TYPE: SHOUT-OUT / SUGGESTION / COMPLAINT (with a CATEGORY). STATUS: PENDING / APPROVED / REJECTED
var INQ_HEAD = ['ID', 'TIMESTAMP', 'STUDENT NUMBER', 'NAME', 'BATTALION', 'COMPANY', 'PLATOON', 'CATEGORY', 'SUBJECT', 'STATUS', 'ASSIGNED TO', 'LAST UPDATE', 'ENDORSED BY', 'ENDORSED ROLE', 'ENDORSED ON', 'FROM ROLE']; // STATUS: OPEN / ANSWERED / FORWARDED / CLOSED
var TASK_HEAD = ['ID', 'CREATED', 'ASSIGNED BY', 'ASSIGNED BY SN', 'OFFICER SN', 'OFFICER NAME', 'COMPANY', 'TITLE', 'DETAILS', 'DATE ASSIGNED', 'DUE DATE', 'STATUS', 'PROGRESS', 'ACCOMPLISHMENT', 'SUBMITTED ON', 'VERIFIED BY', 'VERIFIED ON', 'REMARKS', 'PARENT ID', 'ENTERED BY', 'TEAM ID', 'TEAM ROLE', 'ACKNOWLEDGED ON']; // ENTERED BY: filled when the Cadet Officer typed the task himself / herself. STATUS: ASSIGNED / IN PROGRESS / SUBMITTED / VERIFIED / RETURNED
var SATT_HEAD = ['TD', 'USERNAME', 'NAME', 'POSITION', 'STATUS', 'BY', 'METHOD', 'TIMESTAMP', 'REASON'];   // REASON: why the Training Team member was absent / excused (required), for the people who report
var OATT_HEAD = ['TD', 'STUDENT NUMBER', 'NAME', 'COMPANY', 'STATUS', 'BY', 'METHOD', 'TIMESTAMP', 'REASON']; // STATUS: P / L / A / E (excused)
var EVAL_CRIT = ['LEADERSHIP', 'PUNCTUALITY', 'TASK COMPLETION', 'DISCIPLINE', 'COMMUNICATION', 'INITIATIVE', 'TEAMWORK', 'MILITARY BEARING AND DRILL', 'UNIFORM AND GROOMING', 'RESPECT AND FOLLOWS INSTRUCTIONS']; // the first 4 keep their old columns; the others are added at the end of the sheet
// Evaluation of the Training Staff by the Cadet Officers. The rater (RATER SN / NAME) is stored for the Admin Officer and the Tactical Officer only; the Training Staff see just a running average (myStaffEval). KEY stops a second evaluation in the same round.
var TSE_CRIT = ['Competent and knows the subject', 'Explains lessons clearly and uses effective methods', 'Professional attitude toward cadets', 'Controls the class and keeps discipline', 'Cares about the training of the cadets', 'Personally supervises the training', 'Is on time and present on Training Days', 'Follows the ROTC rules and the Program of Instructions', 'Prohibits hazing and sexual harassment', 'Provides references, training aids and handouts', 'Works well with the school administration', 'Takes part in school activities', 'Looks after the physical development of cadets', 'Uses the GMAs and Cadet Officers as instructors', 'Morally upright, no misconduct'];
var TSE_HEAD = ['ID', 'DATE', 'ROUND', 'TRAINING STAFF SN', 'TRAINING STAFF', 'KEY'].concat(TSE_CRIT, ['AVERAGE', 'PROBLEMS OBSERVED', 'GOOD OBSERVATIONS', 'OTHER COMMENTS', 'RATER SN', 'RATER NAME']), TSE_SETUP = ['SETTING', 'VALUE'];
// Overall survey (same style as the reference survey): A Commandant (results for the Admin only, who reports them to the Commandant), B Training Staff and Faculty, C Unit.
var SV_A = ['Good leader and manager', 'Qualified and competent instructor', 'Personally supervises the training', 'Cares about the unit and the students', 'Good relationship with the school administration', 'Knows ROTC matters well', 'Strictly implements Basic and Advance training', 'Enforces the anti-hazing and anti-sexual harassment policy'];
var SV_B = ['The Training Staff and the faculty work together as one team', 'Instructions, schedules and announcements are clear and given on time', 'The rules are applied to every cadet fairly and in the same way', 'Cadets can approach the Training Staff and the faculty with their concerns']; // general view of the whole group; the 15 items of each Training Staff are in TSE_CRIT
var SV_C = ['Provides references, training aids and handouts', 'Complies with directives and reports on time', 'Promotes the ROTC program and recruits cadets'];
var SV_CM = ['PROBLEMS OBSERVED', 'GOOD OBSERVATIONS', 'OTHER COMMENTS'];
var CM_HEAD = ['ID', 'DATE', 'ROUND', 'KEY'].concat(SV_A.map(function (x, i) { return 'A' + (i + 1); }), ['A AVG'], SV_CM, ['RATER SN', 'RATER NAME']); // Commandant survey: its own sheet, its own answers
var SV_HEAD = ['ID', 'DATE', 'ROUND', 'KEY'].concat(SV_B.map(function (x, i) { return 'B' + (i + 1); }), SV_C.map(function (x, i) { return 'C' + (i + 1); }), ['B AVG', 'C AVG'], SV_CM, ['RATER SN', 'RATER NAME']); // Training Staff and Faculty + Unit survey
var RATE_TXT = '5 Outstanding, 4 Excellent, 3 Satisfactory, 2 Poor, 1 Very Poor';
var EVAL_HEAD = ['ID', 'TIMESTAMP', 'OFFICER SN', 'OFFICER NAME', 'TD'].concat(EVAL_CRIT.slice(0, 4), ['AVERAGE', 'REMARKS', 'RECOMMENDATION', 'SHOW TO OFFICER', 'BY', 'UPDATED', 'NEEDS IMPROVEMENT', 'STRENGTHS'], EVAL_CRIT.slice(4));
var MSG_HEAD = ['INQUIRY ID', 'TIMESTAMP', 'FROM', 'FROM ROLE', 'TEXT', 'FROM SN'];
var CONTENT_HEAD = ['SECTION', 'TITLE', 'TEXT', 'IMAGE']; // SECTION: MISSION / OBJECTIVES (Vision and Core Values can be added later)
var INQ_CATS = ['Attendance', 'Aptitude (merits / demerits)', 'Quizzes and exams', 'Grades', 'Registration / hard copy', 'Others'];
var ACC = ['USERNAME', 'SALT', 'HASH', 'ROLE', 'NAME', 'EMAIL', 'CREATED', 'LAST LOGIN', 'CLASS', 'APPROVED']; // CLASS: 1ST / 2ND (Cadet Officers). APPROVED: YES / NO (Training Staff and all Cadet Officers need approval)
var ATT_HEAD = ['STUDENT NUMBER', 'NAME', 'BATTALION', 'COMPANY', 'PLATOON'];
// Initial (time-in) and final (time-out) attendance: the first scan of a TD is the TIME-IN, the second scan (at least MIN_STAY_MIN minutes later) is the TIME-OUT. No time-out when the TD is closed = ABSENT.
// Special TDs (16 = Orientation, 17 = Special firing): attendance is recorded in the 'Special Attendance' tab and is NEVER counted in the 15 TDs (no absence, no grade, no drop).
var SPEC_NAMES = { 16: 'Orientation', 17: 'Special firing' }, SPEC_HEAD = ['TD', 'EVENT', 'STUDENT NUMBER', 'NAME', 'BATTALION', 'COMPANY', 'PLATOON', 'STATUS', 'TIME', 'BY'];
// Weekday reporting of the Cadet Officers and the COCC cadets (Monday to Saturday, office hours). Time-in / time-out in the portal; the hours count toward the attendance share of their grade.
// Cadet Officers and COCC are graded differently from cadets: of the 40 attendance points, REP_W come from the weekday reporting hours and the rest from the Training Days.
var REP_HEAD = ['DATE', 'STUDENT NUMBER', 'NAME', 'ROLE', 'TIME IN', 'TIME OUT', 'MINUTES', 'ACTIVITY', 'STATUS', 'NOTE', 'APPROVED BY', 'APPROVED ON'], REP_SETUP = ['SETTING', 'VALUE'], REP_W = 20;
var REP_DEF = [['REQUIRED HOURS PER WEEK', 20], ['MINIMUM MINUTES PER SESSION', 30], ['MAX HOURS COUNTED PER DAY', 8], ['OFFICE OPENS', '08:00'], ['OFFICE CLOSES', '23:59']];
var IO_HEAD = ['TD', 'STUDENT NUMBER', 'NAME', 'TIME IN', 'IN BY', 'TIME OUT', 'OUT BY', 'NOTE'], MIN_STAY_MIN = 30;
for (var _i = 1; _i <= 15; _i++) ATT_HEAD.push('TD' + _i);
var APT_HEAD = ['TIMESTAMP', 'STUDENT NUMBER', 'NAME', 'TD', 'TYPE', 'CODE', 'ENTRY', 'POINTS', 'BY'];
var QZ_HEAD = ['TIMESTAMP', 'TERM', 'TYPE', 'LABEL', 'TOTAL ITEMS', 'STUDENT NUMBER', 'NAME', 'SCORE', 'ENCODED BY', 'TD'];
var OFFICER_QZ_SCORE = 1; // Cadet Officers get the quiz / exam automatically on the TD it is held: present or late = this share of the total items (1 = full score), absent = 0
var ACK_HEAD = ['TIMESTAMP', 'STUDENT NUMBER', 'NAME', 'TERM', 'CONFIRMATION', 'RECORD AT THE TIME'];
var CODE_ROWS = [["A1", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Gross disrespect to superior officers", "GROSS DISRESPECT", 10], ["A2", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Assaults a superior officer under any pretext", "ASSAULT SUPERIOR", 10], ["A3", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Abuse of authority or manhandles his subordinates", "ABUSE OF AUTHORITY", 10], ["A4", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Cheating during graded examinations", "CHEATING EXAM", 10], ["A5", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Collects any fees or contributions from the members of the Midshipman Corps without expressed authority of the ROTC Commandant", "ILLEGAL COLLECTION", 10], ["A6", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Ignore or violate standing instructions", "VIOLATE INSTRUCTIONS", 10], ["A7", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Deliberately mutilate, destroy, or render unserviceable any military or school property", "DESTROY PROPERTY", 10], ["A8", "DEMERIT", "Class A (10 Demerits) Punishable by Discharge", "Commits any act similar in nature and category to the aforementioned offenses", "SIMILAR OFFENSE", 10], ["B1", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Talking to a superior officer in a begrudging and hostile manner", "HOSTILE TO SUPERIOR", 6], ["B2", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Disobeys legal orders from superiors", "DISOBEY ORDERS", 6], ["B3", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Points his rifle at any person", "POINT RIFLE", 6], ["B4", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Deliberately telling things proved to be false", "FALSE STATEMENT", 6], ["B5", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Making boisterous remarks or catcalls at any woman while in ranks or in any prescribed formation", "CATCALLS", 6], ["B6", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Sleeping in classroom or in any place of instruction while such instruction is being conducted", "SLEEPING IN CLASS", 6], ["B7", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Report late in any formation or prescribed place of assembly", "LATE", 6], ["B8", "DEMERIT", "Class B (6 Demerits) Grave Misdemeanor", "Commits any act similar in nature and category to the aforementioned offenses", "SIMILAR OFFENSE", 6], ["C1", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Slouching in ranks", "SLOUCHING", 5], ["C2", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Walking in uniform without headgear", "NO HEADGEAR", 5], ["C3", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Sleeves of uniform rolled up or caught in the act rolling the sleeves of his ROTC uniform", "SLEEVES ROLLED", 5], ["C4", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Spitting while in ranks or formation", "SPITTING", 5], ["C5", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Rolling of eyeballs when at parade rest or does any act that would be detrimental to discipline while in ranks", "EYE ROLLING", 5], ["C6", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Chew gums or tobacco when reporting to an officer", "CHEWING GUM", 5], ["C7", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Carelessly lays aside his rifle", "CARELESS RIFLE", 5], ["C8", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Wearing dirty and slovenly uniform", "DIRTY UNIFORM", 5], ["C9", "DEMERIT", "Class C (5 Demerits) Less Grave Misdemeanor", "Commits any act similar in nature and category to the aforementioned offenses", "SIMILAR OFFENSE", 5], ["D1", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "No nameplate, insignias, and other uniform paraphernalia", "NO NAMEPLATE", 3], ["D2", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Shoes not shined and wrongly tied", "SHOES NOT SHINED", 3], ["D3", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Brass articles are not shined", "BRASS NOT SHINED", 3], ["D4", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Uncombed and Long hair", "LONG HAIR", 3], ["D5", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Dirty face and mustache", "DIRTY FACE", 3], ["D6", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Missing buttons or unbuttoned pockets", "MISSING BUTTONS", 3], ["D7", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Wearing uniform other than the prescribed", "WRONG UNIFORM", 3], ["D8", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Malingering", "MALINGERING", 3], ["D9", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Falling out from ranks without permission", "FALL OUT", 3], ["D10", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Standing on one leg or sitting while in ranks", "STANDING ON ONE LEG", 3], ["D11", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Leaning or sitting on his rifle", "LEANING ON RIFLE", 3], ["D12", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Drops or lazily drags his rifle", "DRAGS RIFLE", 3], ["D13", "DEMERIT", "Class D (3 Demerits) Minor Misdemeanor and Omissions", "Commits any act similar in nature and category to the aforementioned offenses", "SIMILAR OFFENSE", 3], ["SYMPOSIUM", "MERIT", "Merit (example from your sheet)", "Symposium", "", 15]]; // [code, type, class, offense, short reason, points]

// ---------- basics ----------
// JSON gateway used by the separate Scanner page (it needs the camera, which Google blocks inside Apps Script pages) and by the portal website.
// Same login token and the same permission checks as the portal: the page may call the top-level functions whose names do not end in _,
// except the editor / trigger / menu functions below. Every function still checks the login token itself.
var GLOBAL_ = this;
var API_NO = ['doGet', 'doPost', 'onEdit', 'onOpen', 'onSheetChange', 'onSheetEdit', 'setup', 'dailyBackup', 'backupNowMenu', 'approveFromMenu', 'autoAssignNow', 'cleanAER', 'movePersonnelNow', 'rebalanceUnits', 'recheckRegistrar', 'releaseNotEnrolledNow', 'resetCodes', 'runNoticesTrigger', 'sendNoticesNow', 'slotsNow', 'speedTest', 'syncAdminsNow', 'updateGrades', 'printAccess', 'fixUnitsNow', 'testEmail'];
function doPost(e) {
  var out = function (o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); };
  try {
    var q = JSON.parse(e.postData.contents), fn = String(q.fn || ''), a = q.args || [];
    if (!/^[A-Za-z][A-Za-z0-9]*$/.test(fn) || API_NO.indexOf(fn) >= 0) return out({ e: 'Not allowed.' });
    var f = GLOBAL_[fn];
    if (typeof f !== 'function' || !Object.prototype.hasOwnProperty.call(GLOBAL_, fn) || /\[native code\]/.test(Function.prototype.toString.call(f))) return out({ e: 'This function is not available. Deploy the latest Code.gs as a NEW version.' });
    var v = f.apply(null, a);
    return out({ v: v === undefined ? null : v });
  } catch (err) { return out({ e: String(err && err.message || err).replace(/^.*Error:\s*/, '') }); }
}
function doGet(e) {
  var q = (e && e.parameter) || {}; if (q.cal) return calFeed_(q.cal); if (q.px) return pixel_(q.px);
  var html = HtmlService.createHtmlOutputFromFile('Index').getContent().replace('var RESET_TOKEN="";', 'var RESET_TOKEN=' + JSON.stringify(String(q.reset || '').replace(/[^a-z0-9]/gi, '')) + ';');
  return HtmlService.createHtmlOutput(html).setTitle(UNIT_FULL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
var SSC_ = null; // the spreadsheet is opened once per request (it used to be opened again by every helper)
function ss_() {
  if (SSC_) return SSC_;
  var ss = null, id = SHEET_ID || PropertiesService.getScriptProperties().getProperty('SS');
  try { ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActive(); } catch (e) {}
  if (!ss) { try { ss = SpreadsheetApp.getActive(); } catch (e2) {} }
  if (!ss) throw new Error('The portal is not connected to a Google Sheet yet. In Code.gs, paste the sheet\'s ID in SHEET_ID (the text between /d/ and /edit in the sheet address), save, then Deploy > New version.');
  if (!ss.getSheetByName('AER') || !ss.getSheetByName('Accounts')) { var lock = LockService.getScriptLock(); lock.waitLock(30000); try { if (!ss.getSheetByName('AER') || !ss.getSheetByName('Accounts')) setup_(ss); } finally { lock.releaseLock(); } }
  try { var hc = CacheService.getScriptCache(); if (!hc.get('HDR7')) { fixHead_(ss.getSheetByName('AER'), AH); typeDd_(ss.getSheetByName('AER')); hc.put('HDR7', '1', 21600); } } catch (e3) {} // new columns are added by themselves: no "Set up / repair" needed
  SSC_ = ss; return ss;
}
function today_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }
var ACTOR_ = ''; // the person who is logged in for this request: every log line says who did it
var DEFER_ = null; // while a scan holds the lock, its log lines are only collected here and written AFTER the lock is released (so the next scanner is not kept waiting)
function log_(ss, type, by, detail) { try { var row = [stamp_(), type, (by === 'SYSTEM' || !by) && ACTOR_ ? ACTOR_ : by, detail]; if (DEFER_) { DEFER_.push(['LOG', ss, row]); return; } sh_(ss, 'Activity Log', ['TIMESTAMP', 'TYPE', 'BY', 'DETAIL']).appendRow(row); } catch (e) {} }
var SCAN_H = ['TIMESTAMP', 'TD', 'STUDENT NUMBER', 'NAME', 'RESULT', 'BY'];
function scanSh_(ss) { return sh_(ss, 'Scan Log', SCAN_H); }
function scanApp_(ss, row) { if (DEFER_) DEFER_.push(['SCAN', ss, row]); else scanSh_(ss).appendRow(row); }
function flushDefer_() {
  var q = DEFER_; DEFER_ = null; if (!q || !q.length) return;
  var put = function (s, rows) { try { if (!rows.length) return; var at = s.getLastRow() + 1; s.getRange(at, 1, rows.length, Math.max.apply(null, rows.map(function (r) { return r.length; }))).setValues(rows.map(function (r) { var m = Math.max.apply(null, rows.map(function (x) { return x.length; })); while (r.length < m) r.push(''); return r; })); } catch (e) { rows.forEach(function (r) { try { s.appendRow(r); } catch (e2) {} }); } };
  var L = [], S = []; q.forEach(function (x) { (x[0] === 'LOG' ? L : S).push(x[2]); });
  if (L.length) put(sh_(q[0][1], 'Activity Log', ['TIMESTAMP', 'TYPE', 'BY', 'DETAIL']), L);
  if (S.length) put(scanSh_(q[0][1]), S);
}
function stamp_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); }
// Google Sheets refuses to delete ALL the non-frozen rows ("it is not possible to delete all non-frozen rows"): add one spare row first, then delete.
function delRows_(s, r, n) { n = n || 1; if (r + n - 1 >= s.getMaxRows() && r <= s.getFrozenRows() + 1) s.insertRowsAfter(s.getMaxRows(), 1); s.deleteRows(r, n); }
function delRow_(s, r) { delRows_(s, r, 1); }
function nmFmt_(n) { n = String(n || '').trim(); var sx = '', m = n.match(/^(.*?)(\s*\([^()]*\))$/); if (m && m[1].indexOf(',') >= 0) { n = m[1].trim(); sx = m[2]; } if (!n || n.indexOf(',') < 0) return n + sx; var a = n.split(','), L = a[0].trim().split(/\s+/), rk = ''; if (L.length > 1 && (/\//.test(L[0]) || /^(GEN|COL|LTC|MAJ|CPT|LT|1LT|2LT|CSM|SGM|MSG|SFC|SSG|SGT|CPL|PFC|PVT|CDT)$/.test(L[0]))) rk = L.shift(); var F = a.slice(1).join(' ').trim().split(/\s+/).filter(Boolean), mi = ''; if (F.length > 1 && /^[A-Z\u00D1]\.?$/i.test(F[F.length - 1])) F.pop(); /* the stored middle initial is not shown (VIE, Dec 20); a second given name stays */ var tc = function (x) { return x.toLowerCase().replace(/(^|[\s-])([a-z])/g, function (m, p, c) { return p + c.toUpperCase(); }); }; return (rk ? rk + ' ' : '') + tc(F.join(' ')) + (mi ? ' ' + mi : '') + ' ' + tc(L.join(' ')) + sx; }   // Rank First Last (VIE, Dec 20)
function esc_(s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); }
function r2_(x) { return Math.round(x * 100) / 100; }
function cl_(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
function ci_(head, name) { return head.indexOf(name) + 1; }
// Some sheets can live in other Google Sheets (set by the Admin) so the main Sheet keeps only the important data. Falls back to the main Sheet if one cannot be opened.
var AUX_GROUPS = { LOGS: { label: 'Activity Log and Scan Log', sheets: ['Activity Log', 'Scan Log', 'Email Log'] }, MSG: { label: 'Messages, Inquiries, Voice of Cadets and Announcements', sheets: ['Messages', 'Inquiries', 'Voice', 'Announcements'] }, WORK: { label: 'Tasks, Evaluations, Weekday Reports and Lectures', sheets: ['Tasks', 'Evaluations', 'Weekday Reports', 'Lectures', 'Lecture Attendance'] } };
var AUX_OF_ = (function () { var m = {}; Object.keys(AUX_GROUPS).forEach(function (g) { AUX_GROUPS[g].sheets.forEach(function (n) { m[n] = g; }); }); return m; })(), AUXC_ = {};
function auxFor_(name) { var g = AUX_OF_[name]; if (!g) return null; if (g in AUXC_) return AUXC_[g]; AUXC_[g] = null; try { var id = PropertiesService.getScriptProperties().getProperty('AUX_' + g); if (id) AUXC_[g] = SpreadsheetApp.openById(id); } catch (e) { AUXC_[g] = null; } return AUXC_[g]; }
function sh_(ss, name, head) {
  var ax = AUX_OF_[name] ? auxFor_(name) : null; if (ax) ss = ax;
  var s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    if (head) { s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#3b5a2a').setFontColor('#ffffff'); s.setFrozenRows(1); }
  }
  return s;
}
// Read-only requests (the dashboards) turn RC_ on: a big sheet is then read from Google ONCE per request, not once per helper. Never turn it on in a function that writes to these sheets.
var RC_ = null, RC_OK_ = { 'AER': 1, 'PERSONNEL': 1, 'Accounts': 1, 'ATTENDANCE': 1, 'Officer Attendance': 1, 'APTITUDE LOG': 1, 'QUIZ-EXAM LOG': 1, 'Weekday Reports': 1, 'Time In-Out': 1 };
function sheetTz_(s) { if (TZC_) return TZC_; try { TZC_ = s.getParent().getSpreadsheetTimeZone() || TZ; } catch (e) { TZC_ = TZ; } return TZC_; }
// A Date that Google Sheets made from text, read in the sheet's own time zone: a time alone (year 1899) becomes HH:mm, a date becomes yyyy-MM-dd (with the time only when it has one).
function dStrS_(d, tz) { if (isNaN(d.getTime())) return ''; if (d.getTime() < -1e12) return Utilities.formatDate(d, tz, 'HH:mm'); return Utilities.formatDate(d, tz, Utilities.formatDate(d, tz, 'HHmmss') === '000000' ? 'yyyy-MM-dd' : 'yyyy-MM-dd HH:mm:ss'); }
function vals_(s) {
  var nm = RC_ ? s.getName() : '';
  if (RC_ && RC_OK_[nm] && RC_[nm]) return RC_[nm].map(function (r) { return r.slice(); });
  var n = s.getLastRow(), v = n < 2 ? [] : s.getRange(2, 1, n - 1, s.getLastColumn()).getValues();
  var tzs = sheetTz_(s); v.forEach(function (r) { for (var j = 0; j < r.length; j++) if (r[j] instanceof Date) r[j] = dStrS_(r[j], tzs); }); // Google Sheets turns text that looks like a date into a real Date; a Date in a reply makes the whole reply null on the page, so every cell is read as text
  if (RC_ && RC_OK_[nm]) { RC_[nm] = v; return v.map(function (r) { return r.slice(); }); }
  return v;
}
var TZC_ = ''; // the sheet's time zone is asked from Google once per request, not once per sheet read
function readOnce_(fn) { return function () { var on = !RC_; if (on) RC_ = {}; try { return fn.apply(this, arguments); } finally { if (on) RC_ = null; } }; }
var COMP2B_ = null;
function obj_(head, row, n) {
  var o = { _row: n }; for (var i = 0; i < head.length; i++) o[head[i]] = row[i] == null ? '' : row[i];
  if (head === AH) { // a unit typed by hand in the Google Sheet (small letters, extra spaces, a company with the wrong battalion) is read the right way
    var U = function (x) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().toUpperCase(); };
    o.BATTALION = U(o.BATTALION); o.COMPANY = U(o.COMPANY); o.PLATOON = U(o.PLATOON);
    if (!COMP2B_) { COMP2B_ = {}; Object.keys(UNITS).forEach(function (b) { UNITS[b].forEach(function (c) { COMP2B_[c] = b; }); }); }
    if (COMP2B_[o.COMPANY]) o.BATTALION = COMP2B_[o.COMPANY];
    if (o.BATTALION === 'COCC' || o.PLATOON === 'COCC') { o.BATTALION = 'COCC'; o.COMPANY = 'COCC'; o.PLATOON = 'COCC'; }
  }
  return o;
}
// A COCC cadet (Platoon Leader): the COCC column says YES, or the unit was typed as COCC by hand in the sheet.
function isCocc_(r) { return !!r && (String(r.COCC || '').toUpperCase() === 'YES' || r.BATTALION === 'COCC' || r.COMPANY === 'COCC' || r.PLATOON === 'COCC'); }
function objs_(s, head) { return vals_(s).map(function (r, i) { return obj_(head, r, i + 2); }); }
function setv_(s, row, head, name, v) { s.getRange(row, ci_(head, name)).setValue(v); }

// ---------- setup ----------
// ---- SECURITY: google.script.run can call ANY function whose name does not end with _ from the web page, without a login. The functions below have no login token, so each one only works
// where it is meant to: the sheet menu (needs the spreadsheet screen), a trigger, or the Apps Script editor. From the web page they do nothing (or at most once in a while). ----
function uiOk_() { try { return !!SpreadsheetApp.getUi(); } catch (e) { return false; } }
function throttle_(key, ms) { var p = PropertiesService.getScriptProperties(), now = Date.now(), last = Number(p.getProperty('TH_' + key) || 0); if (last && now - last < ms && now >= last) return false; p.setProperty('TH_' + key, String(now)); return true; }
function evOk_(e) { return !!(e && e.source && typeof e.source.getId === 'function'); }   // a real trigger event: a page cannot send a spreadsheet object
function setup() { if (!throttle_('SETUP', 5 * 60000)) return; setup_(SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActive()); }
function setup_(ss) {
  PropertiesService.getScriptProperties().setProperty('SS', ss.getId());
  var a = sh_(ss, 'AER', AH); fixHead_(a, AH); typeDd_(a); a.getRange('A:' + cl_(AH.length)).setNumberFormat('@'); a.getRange('A:A').setNumberFormat('0'); a.setColumnWidths(1, AH.length, 120); fillFullNames_(a);
  var pe = pers_(ss); fixHead_(pe, AH); try { pe.getRange(2, AH.indexOf('RANK') + 1, 500, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(RANKS, true).setAllowInvalid(true).build()); } catch (eRk) {} pe.getRange('A:' + cl_(AH.length)).setNumberFormat('@'); pe.getRange('A:A').setNumberFormat('0'); pe.setColumnWidths(1, AH.length, 120);
  try { movePersonnel_(ss); } catch (e) {}
  var ph = sh_(ss, 'Photos', PH_HEAD); ph.getRange('A:C').setNumberFormat('@'); try { ph.hideSheet(); } catch (e) {}
  var ac = sh_(ss, 'Accounts', ACC); ac.getRange('A:L').setNumberFormat('@');
  sh_(ss, 'ATTENDANCE', ATT_HEAD).getRange('A:T').setNumberFormat('@'); sh_(ss, 'Time In-Out', IO_HEAD).getRange('A:H').setNumberFormat('@'); sh_(ss, 'Weekday Reports', REP_HEAD).getRange('A:J').setNumberFormat('@'); repSetup_(ss); sh_(ss, 'Special Attendance', SPEC_HEAD).getRange('A:J').setNumberFormat('@');
  sh_(ss, 'APTITUDE LOG', APT_HEAD); sh_(ss, 'QUIZ-EXAM LOG', QZ_HEAD); sh_(ss, 'Confirmations', ACK_HEAD);
  sh_(ss, 'Announcements', ANN_HEAD).getRange('A:M').setNumberFormat('@'); var vo = sh_(ss, 'Voice', VOICE_HEAD); fixHead_(vo, VOICE_HEAD); vo.getRange('A:O').setNumberFormat('@'); migrateActive_(ss);
  var iq = sh_(ss, 'Inquiries', INQ_HEAD); fixHead_(iq, INQ_HEAD); iq.getRange('A:P').setNumberFormat('@'); var ms = sh_(ss, 'Messages', MSG_HEAD); fixHead_(ms, MSG_HEAD); ms.getRange('A:F').setNumberFormat('@');
  var ad = sh_(ss, 'Admins', ADM_HEAD); fixHead_(ad, ADM_HEAD); ad.getRange('A:G').setNumberFormat('@'); ad.setColumnWidths(1, 7, 200); try { ad.getRange('G2:G200').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(RANKS, true).setAllowInvalid(true).build()); } catch (e) {}
  try { ad.getRange('D2:D200').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(ADMIN_POS.concat([ADMIN_NCO_POS]), true).setAllowInvalid(true).build()); } catch (e) {}
  if (ad.getLastRow() < 2) ad.getRange(2, 1, 1, 6).setValues([['', '', '', 'ADMIN OFFICER', '', 'Fill in one row per Admin (Admin Officer / Tactical Officer / Commandant / Assistant Commandant). Type a password in column E and choose a RANK in column G, then they log in with the USERNAME.']]);
  var ct = sh_(ss, 'Content', CONTENT_HEAD); ct.getRange('A:C').setNumberFormat('@'); ct.setColumnWidths(1, 1, 140); ct.setColumnWidths(2, 1, 240); ct.setColumnWidths(3, 1, 700); if (ct.getLastRow() < 2) seedContent_(ct); else fixContent_(ct);
  sh_(ss, 'Tasks', TASK_HEAD).getRange('A:R').setNumberFormat('@'); sh_(ss, 'Officer Attendance', OATT_HEAD).getRange('A:I').setNumberFormat('@'); sh_(ss, 'Staff Attendance', SATT_HEAD).getRange('A:H').setNumberFormat('@'); sh_(ss, 'Evaluations', EVAL_HEAD).getRange('A:P').setNumberFormat('@'); sh_(ss, 'TS Survey', TSE_HEAD).getRange('A:N').setNumberFormat('@'); sh_(ss, 'TS Eval Setup', TSE_SETUP).getRange('A:B').setNumberFormat('@');
  sh_(ss, 'Activity Log', ['TIMESTAMP', 'TYPE', 'BY', 'DETAIL']);
  sh_(ss, 'Scan Log', ['TIMESTAMP', 'TD', 'STUDENT NUMBER', 'NAME', 'RESULT', 'BY']);
  sh_(ss, 'Notices', ['KEY', 'SENT ON', 'TO']);
  var td = ss.getSheetByName('TD Schedule');
  if (!td) {
    td = sh_(ss, 'TD Schedule', ['TD', 'DATE (yyyy-mm-dd)', 'TERM']); td.getRange('B:B').setNumberFormat('@');
    var rows = []; for (var i = 1; i <= 15; i++) rows.push([i, '', TERMS[Math.floor((i - 1) / 5)]]);
    td.getRange(2, 1, 15, 3).setValues(rows); td.setColumnWidths(1, 3, 150);
  }
  var cs = ss.getSheetByName('CODES');
  if (!cs) { cs = sh_(ss, 'CODES', ['Code', 'Type', 'Class', 'Offense', 'Short Reason', 'Points', 'Entry']); writeCodes_(cs); }
  var G = sh_(ss, 'GRADES', gradeHead_()); G.getRange('A:A').setNumberFormat('@');
  buildViews_(ss);
  ensureTriggers_();
  try { syncAdmins_(ss); } catch (e) {}
  try { cleanAER_(ss); } catch (e) {}
  try { prepareNewSemester_(ss); } catch (e) {}
  try { auxSetup_(ss); } catch (eAx) { try { log_(ss, 'SETTINGS', 'setup', 'Other Google Sheets: ' + eAx.message); } catch (e9) {} }
  var d = ss.getSheetByName('Sheet1'); if (d && ss.getSheets().length > 1 && d.getLastRow() === 0) ss.deleteSheet(d);
}
// CADET TYPE column of AER: a drop-down (CURRENT / RETURNEE / TRANSFEREE) so the staff can pick the value in the sheet. The registration page fills it in by itself for new registrants.
function typeDd_(a) { try { var c = AH.indexOf('CADET TYPE') + 1, r = a.getRange(2, c, 2000, 1); if (!r.getDataValidation() && !a.getRange(2, c).getDataValidation()) r.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['CURRENT', 'RETURNEE', 'TRANSFEREE'], true).setAllowInvalid(true).build()); } catch (e) {} }
// Adds any new header columns to an older sheet (the code reads columns by position).
function fixHead_(s, head) {
  var n = Math.max(s.getLastColumn(), 1), cur = s.getRange(1, 1, 1, n).getValues()[0], have = cur.filter(function (x) { return String(x) !== ''; }).length;
  for (var i = have; i < head.length; i++) s.getRange(1, i + 1).setValue(head[i]).setFontWeight('bold').setBackground('#3b5a2a').setFontColor('#ffffff');
}
function fullName_(ln, gn, mn) { return ln + ', ' + gn + (mn && mn !== 'N/A' ? ' ' + mn : ''); }
function fillFullNames_(a) {
  var n = a.getLastRow(); if (n < 2) return;
  var c = ci_(AH, 'FULL NAME'), v = a.getRange(2, 1, n - 1, AH.length).getValues(), out = [], any = false;
  v.forEach(function (r) { var cur = r[c - 1]; if (!cur && r[ci_(AH, 'LN') - 1]) { cur = fullName_(r[ci_(AH, 'LN') - 1], r[ci_(AH, 'GN') - 1], r[ci_(AH, 'MN') - 1]); any = true; } out.push([cur]); });
  if (any) a.getRange(2, c, out.length, 1).setValues(out);
}
function writeCodes_(cs) {
  var cr = CODE_ROWS.map(function (x) { return x.concat([(x[1] === 'MERIT' ? 'M-' : 'D-') + x[0] + (x[4] ? ' ' + x[4] : '') + ' (' + x[5] + ')']); });
  cs.getRange('A:G').setNumberFormat('@'); cs.getRange(2, 1, cr.length, 7).setValues(cr); cs.setColumnWidths(1, 7, 140); cs.setColumnWidth(4, 360);
}
function resetCodes() {
  var ui = SpreadsheetApp.getUi();
  if (ui.alert('Reset CODES', 'Replace the CODES tab with the built-in offense list (A=10, B=6, C=5, D=3)?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  var cs = sh_(ss_(), 'CODES', ['Code', 'Type', 'Class', 'Offense', 'Short Reason', 'Points', 'Entry']);
  if (cs.getLastRow() > 1) cs.getRange(2, 1, cs.getLastRow() - 1, 7).clearContent();
  writeCodes_(cs);
}
// Auto-updating roster tabs (formulas on the AER tab).
function buildViews_(ss) {
  var L = function (n) { return cl_(ci_(AH, n)); }, last = cl_(AH.length);
  // cols: [[AER column, heading shown in the tab], ...]
  var Q = function (cols, where, order, tab) { return '=IFERROR(QUERY(' + (tab || 'AER') + '!A:' + last + ',"select ' + cols.map(function (c) { return L(c[0]); }).join(',') + ' where ' + L('STUDENT NUMBER') + ' is not null and ' + where + ' order by ' + order.map(L).join(',') + ' label ' + cols.map(function (c) { return L(c[0]) + " '" + c[1] + "'"; }).join(', ') + '",1),"")'; };
  var cad = L('ROLE') + "='CADET'";
  var V = {
    'Roster of Cadets': Q([['LN', 'Last Name'], ['GN', 'Given Name'], ['MI', 'MI'], ['COURSE', 'Course'], ['DOB', 'Date of Birth'], ['CONTACT NR', 'Contact Number'], ['HOME ADDRESS', 'Home Address (Municipality, Province)']], cad, ['LN', 'GN']),
    'List of Beneficiaries': Q([['FULL NAME', 'Name (Last Name, First Name, Middle Name)'], ['COURSE', 'Course'], ['BENEFICIARIES', 'Beneficiary'], ['DOB', 'Date of Birth'], ['HOME ADDRESS', 'Home Address (Municipality, Province)']], cad, ['LN', 'GN']),
    'Cadet Profile': Q([['NAME', 'Name'], ['COURSE', 'Course'], ['DOB', 'Date of Birth'], ['B TYPE', 'Blood Type']], cad, ['LN', 'GN']),
    'Officers & Staff': Q([['ROLE', 'Role'], ['NAME', 'Name'], ['POSITION', 'Position'], ['STUDENT NUMBER', 'username (rank and last name)'], ['BATTALION', 'Battalion'], ['COMPANY', 'Company'], ['CONTACT NR', 'Contact Number'], ['EMAIL', 'Email']], L('ROLE') + "<>'CADET'", ['ROLE', 'NAME'], 'PERSONNEL')
  };
  for (var n in V) sh_(ss, n).getRange('A1').setFormula(V[n]);
}

// ---------- accounts / login ----------
function hash_(salt, pw) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + '|' + pw)); }
function setPw_(ss, row, pw) {   // writes a new salt + hash as plain text (a hash that starts with + or = must not be read by Sheets as a formula) and clears the cached lookups
  var salt = Utilities.getUuid(), r = ss.getSheetByName('Accounts').getRange(row, 2, 1, 2);
  r.setNumberFormat('@'); r.setValues([[salt, hash_(salt, String(pw))]]); SpreadsheetApp.flush();
}
function userKey_(x) { return String(x == null ? '' : x).normalize('NFC').toUpperCase().replace(/[.'’`\s]/g, ''); } // username = Student Number (cadets) or RANK + LAST NAME with no spaces, Ex. 2LTSANGOY or C/MAJDELACRUZ
function acct_(ss, u) {   // only the username column is read to find the row, then that one row (the whole Accounts sheet is not read on every request)
  var s = ss.getSheetByName('Accounts'); u = userKey_(u);
  if (RC_) { var v = vals_(s); for (var i = 0; i < v.length; i++) if (userKey_(v[i][0]) === u) return obj_(ACC, v[i], i + 2); return null; }   // "SGT DULLA", "SGT. DULLA" and "SGTDULLA" are the same username
  var ak = 'AC|' + u, ac = null; try { ac = CacheService.getScriptCache(); var ah = Number(ac.get(ak) || 0); if (ah >= 2 && ah <= s.getLastRow()) { var ar = s.getRange(ah, 1, 1, Math.min(ACC.length, s.getMaxColumns())).getValues()[0]; if (String(ar[0]).trim().toUpperCase() === u) return obj_(ACC, ar, ah); } } catch (e0) {}   // remembered row, checked before use
  var n = s.getLastRow(); if (n < 2) return null;
  var col = s.getRange(2, 1, n - 1, 1).getValues();
  for (var k = 0; k < col.length; k++) if (userKey_(col[k][0]) === u) { try { if (ac) ac.put(ak, String(k + 2), 1800); } catch (e1) {} return obj_(ACC, s.getRange(k + 2, 1, 1, Math.min(ACC.length, s.getMaxColumns())).getValues()[0], k + 2); }
  return null;
}
function tokSecret_() { var p = PropertiesService.getScriptProperties(), s = p.getProperty('TOK_SECRET'); if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('TOK_SECRET', s); } return s; }
function tokSig_(sn, exp, rnd, seed) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(sn + '|' + exp + '|' + rnd + '|' + String(seed).slice(0, 16), tokSecret_())).replace(/=+$/, '').slice(0, 32); }
function newToken_(sn, seed) {
  var exp = (Date.now() + 12 * 3600000).toString(36), rnd = Utilities.getUuid().replace(/-/g, '').slice(0, 10), hex = sn.split('').map(function (ch) { return ('0000' + ch.charCodeAt(0).toString(16)).slice(-4); }).join(''), t = hex + '.' + exp + '.' + rnd + '.' + tokSig_(sn, exp, rnd, seed);
  CacheService.getScriptCache().put('T|' + t, sn + '|' + Date.now(), 21600); return t;
}
function tokRestore_(ss, token) {   // the person's number from a signed token whose cache entry is gone, or ''
  token = String(token || ''); var p = token.split('.'); if (p.length !== 4 || token.length > 400 || p[0].length % 4 || !/^[0-9a-f]+$/.test(p[0])) return '';
  var sn = (p[0].match(/.{4}/g) || []).map(function (h) { return String.fromCharCode(parseInt(h, 16)); }).join(''), exp = parseInt(p[1], 36); if (!sn || !(exp > Date.now())) return '';
  try { if (CacheService.getScriptCache().get('X|' + token)) return ''; } catch (e1) {}
  var a = acct_(ss, sn); if (!a || !a.HASH || tokSig_(sn, p[1], p[2], a.HASH) !== p[3]) return ''; return sn;
}
// An account that is not official yet (a cadet whose status is not ACTIVE, or an officer / staff the Admin has not approved) can only open its own status, profile, forms and inquiries.
var API_FN_ = '', PEND_MSG_ = 'This opens once your registration is complete and you are official. See your status in My Profile.';
var PEND_OK_ = { myStatus: 1, getProfile: 1, changePassword: 1, savePhoto: 1, removePhoto: 1, getPhotos: 1, formFile: 1, overview: 1, calendarInfo: 1, submitInquiry: 1, myInquiries: 1, cadetFollowUp: 1, cancelInquiry: 1, notes: 1, notesSeen: 1, badges: 1, pollAll: 1, tabSeen: 1, lockInfo: 1 };
function setReq_(fn) { API_FN_ = String(fn || ''); }   // the server says which function the page asked for
function who_(token) {
  var cc = CacheService.getScriptCache(), v = token ? cc.get('T|' + token) : '', sn = '', ss0 = null;
  if (v) { var pv = String(v).split('|'); sn = pv[0]; if (!(Date.now() - Number(pv[1] || 0) < 1800000)) { try { cc.put('T|' + token, sn + '|' + Date.now(), 21600); } catch (e0) {} } }   // an active person stays logged in
  if (!sn && token) { ss0 = ss_(); sn = tokRestore_(ss0, token); if (sn) { try { cc.put('T|' + token, sn + '|' + Date.now(), 21600); } catch (e2) {} } }
  if (!sn) throw new Error('SESSION: Your session expired. Please log in again.');
  var ss = ss0 || ss_(), a = acct_(ss, sn); if (!a) throw new Error('SESSION: Account not found.');
  var u = a.ROLE === 'ADMIN' ? { _row: 0, EMAIL: a.EMAIL } : person_(ss, sn); u.role = a.ROLE; u.sn = sn;
  if (u._row && u['STUDENT NUMBER'] && String(u['STUDENT NUMBER']).trim().toUpperCase() !== sn && userKey_(u['STUDENT NUMBER']) === userKey_(sn)) u.sn = String(u['STUDENT NUMBER']).trim().toUpperCase();   // same username written with / without spaces: use the one in PERSONNEL (tasks, attendance and lists are saved under it)
  u.name = a.NAME; ACTOR_ = a.NAME + ' (' + sn + ')'; u.cls = a.CLASS; u.approved = String(a.APPROVED).toUpperCase() === 'YES';
  u.admin = u.role === 'ADMIN' && u.approved; u.pos = u.admin ? admPos_(ss, sn) : '';   // Admin (Admin Officer / Tactical Officer): created in the Admins tab; approvals, dashboard, activity log, announcements, password reset
  u.staff = (u.role === 'STAFF' && u.approved) || u.admin;                              // approved Training Staff and Admin: see and encode for ALL units
  u.approver = u.admin;
  u.full = u.staff || (u.role === 'OFFICER' && u.cls === '1ST' && u.approved);          // 1st Class officers also see and encode for ALL units; 2nd Class only their own company (or one they help)
  u.pend = u.role === 'CADET' ? String(u.STATUS || '').trim().toUpperCase() !== 'ACTIVE' : !u.approved;
  if (u.pend && API_FN_ && !PEND_OK_[API_FN_]) throw new Error(u.role === 'CADET' ? PEND_MSG_ : 'Your account is waiting for approval by the Admin. Please try again later.');
  return { ss: ss, u: u };
}
// PERSONNEL tab, RANK column (dropdown). The rank is the part of the NAME before the last name, in PERSONNEL and in Accounts (login header, profile, emails).
// Pick or change the RANK of a Cadet Officer / Training Staff in the sheet: the NAME is rewritten everywhere. If the RANK is empty but the NAME already starts with a rank, the RANK is filled in.
function stripRank_(nm) { var s = String(nm || '').trim().toUpperCase(), L = RANKS.slice().sort(function (a, b) { return b.length - a.length; }); for (var i = 0; i < L.length; i++) if (s.indexOf(L[i] + ' ') === 0) return { rank: L[i], base: s.slice(L[i].length + 1).trim() }; return { rank: '', base: s }; }
function syncRanks_(ss) {
  var t = pers_(ss); if (t.getLastRow() < 2) return 0; fixHead_(t, AH);
  var iN = AH.indexOf('NAME'), iR = AH.indexOf('RANK'), iS = AH.indexOf('STUDENT NUMBER'), iRole = AH.indexOf('ROLE'), n = t.getLastRow() - 1;
  var v = t.getRange(2, 1, n, AH.length).getValues(), ac = ss.getSheetByName('Accounts'), changed = 0;
  v.forEach(function (r, i) {
    if (r[iRole] !== 'OFFICER' && r[iRole] !== 'STAFF') return; if (!String(r[iS]).trim()) return;
    var sp = stripRank_(r[iN]), rk = String(r[iR] || '').trim().toUpperCase(), row = i + 2;
    if (!rk && sp.rank) { t.getRange(row, iR + 1).setValue(sp.rank); return; }          // fill the RANK from a name that already has one
    if (!rk || RANKS.indexOf(rk) < 0) return;                                           // no (valid) rank chosen yet
    var nm = rk + ' ' + sp.base; if (String(r[iN]) === nm) return;
    t.getRange(row, iN + 1).setValue(nm); changed++;
    var a = acct_(ss, String(r[iS]).trim().toUpperCase()); if (a && a._row) ac.getRange(a._row, ci_(ACC, 'NAME')).setValue(nm);
    log_(ss, 'ROLE', 'SHEET', 'Rank set: ' + nm + ' (' + r[iS] + ')');
  });
  return changed;
}
function pers_(ss) { return sh_(ss, 'PERSONNEL', AH); } // Cadet Officers and Training Staff (same columns as AER); AER holds Cadets / Cadettes only
function ph_(hc, hk, k, row) { try { if (hc) hc.put(hk, k + ':' + row, 1800); } catch (e) {} }
function person_(ss, sn) {   // find the row from the Student Number column only, then read that one row. The row number is remembered for 30 minutes and checked (the Student Number must still match) before it is used
  var hk = 'PR|' + normSn_(sn), hc = null, hv = '';
  try { hc = CacheService.getScriptCache(); hv = hc.get(hk) || ''; } catch (e0) {}
  if (hv) { var hp = hv.split(':'), hk0 = +hp[0], hr = +hp[1], hs = hk0 ? pers_(ss) : ss.getSheetByName('AER'); if (hs && hr >= 2 && hr <= hs.getLastRow()) { var ho = obj_(AH, hs.getRange(hr, 1, 1, Math.min(AH.length, hs.getMaxColumns())).getValues()[0], hr); if (String(ho['STUDENT NUMBER']).trim() && normSn_(ho['STUDENT NUMBER']) === normSn_(sn)) { ho._sheet = hk0 ? 'PERSONNEL' : 'AER'; return ho; } } }
  var src = [ss.getSheetByName('AER'), pers_(ss)], c = ci_(AH, 'STUDENT NUMBER');
  for (var k = 0; k < src.length; k++) {
    var n = src[k].getLastRow(); if (n < 2) continue;
    var col = src[k].getRange(2, c, n - 1, 1).getValues();
    for (var i = 0; i < col.length; i++) if (String(col[i][0]).toUpperCase() === sn) { var o = obj_(AH, src[k].getRange(i + 2, 1, 1, Math.min(AH.length, src[k].getMaxColumns())).getValues()[0], i + 2); o._sheet = k ? 'PERSONNEL' : 'AER'; ph_(hc, hk, k, i + 2); return o; }
  }
  var ns = normSn_(sn); // a scanner may drop a hyphen or a leading character; PNC Student Numbers are 7 digits (Ex. 2501190)
  for (var k2 = 0; k2 < src.length; k2++) {
    var n2 = src[k2].getLastRow(); if (n2 < 2) continue;
    var col2 = src[k2].getRange(2, c, n2 - 1, 1).getValues();
    for (var j = 0; j < col2.length; j++) if (normSn_(col2[j][0]) === ns) { var o2 = obj_(AH, src[k2].getRange(j + 2, 1, 1, Math.min(AH.length, src[k2].getMaxColumns())).getValues()[0], j + 2); o2._sheet = k2 ? 'PERSONNEL' : 'AER'; ph_(hc, hk, k2, j + 2); return o2; }
  }
  var uk = userKey_(sn); // a Training Staff / Cadet Officer username typed with or without spaces and dots (SGT DULLA = SGTDULLA)
  if (uk && !/^\d+$/.test(uk)) for (var k3 = 1; k3 >= 0; k3--) {
    var n3 = src[k3].getLastRow(); if (n3 < 2) continue;
    var col3 = src[k3].getRange(2, c, n3 - 1, 1).getValues();
    for (var q = 0; q < col3.length; q++) if (userKey_(col3[q][0]) === uk) { var o3 = obj_(AH, src[k3].getRange(q + 2, 1, 1, Math.min(AH.length, src[k3].getMaxColumns())).getValues()[0], q + 2); o3._sheet = k3 ? 'PERSONNEL' : 'AER'; return o3; }
  }
  return { _row: 0 };
}
function isStaff_(u) { return u.role === 'OFFICER' || u.role === 'STAFF' || u.role === 'ADMIN'; }
function need_(token) {
  var w = who_(token); if (!isStaff_(w.u)) throw new Error('This page is for Cadet Officers and Training Staff only.');
  if (!w.u.approved) throw new Error('Your account is waiting for approval by the Admin. Please try again later.');
  return w;
}
// One time: the CMO is S7, not S5. Renames 'S5 (CIVIL-MILITARY OPERATIONS)' and a bare 'S5' in the POSITION of the Cadet Officers / Training Staff (AER and PERSONNEL).
function cmoS7_(ss) {
  var pr = PropertiesService.getScriptProperties(); if (pr.getProperty('CMO_S7') === '1') return 0;
  var n = 0, fix = function (x) { return String(x).split(/\s*\/\s*/).map(function (t) { var u = t.trim().toUpperCase(); return (u === 'S5' || u === 'S5 (CIVIL-MILITARY OPERATIONS)' || u === 'S5 (CMO)') ? 'S7 (CIVIL-MILITARY OPERATIONS)' : t; }).join(' / '); };
  [ss.getSheetByName('AER'), ss.getSheetByName('PERSONNEL')].forEach(function (s) {
    if (!s || s.getLastRow() < 2) return; var c = ci_(AH, 'POSITION'), rg = s.getRange(2, c, s.getLastRow() - 1, 1), v = rg.getValues(), ch = false;
    v.forEach(function (r) { if (!r[0]) return; var f = fix(r[0]); if (f !== String(r[0])) { r[0] = f; ch = true; n++; } });
    if (ch) rg.setValues(v);
  });
  if (n) log_(ss, 'ROLE', 'SYSTEM', n + ' designation(s) renamed from S5 to S7 (CIVIL-MILITARY OPERATIONS)');
  pr.setProperty('CMO_S7', '1'); return n;
}
function login(sn, pw) {
  sn = userKey_(sn); pw = String(pw || '');
  // wrong passwords are counted in index.ts (per person and per connection), so a stranger cannot lock somebody else out
  var ss = ss_(); try { syncAdmins_(ss); } catch (e0) {} try { autoUnits_(ss); } catch (e0b) {} try { cmoS7_(ss); } catch (e0c) {} var a = acct_(ss, sn);
  if (!a || hash_(a.SALT, pw) !== a.HASH) return { ok: false, msg: 'Wrong username or password.' };
  ss.getSheetByName('Accounts').getRange(a._row, ci_(ACC, 'LAST LOGIN')).setValue(stamp_());
  return { ok: true, token: newToken_(String(a.USERNAME || sn).trim().toUpperCase() || sn, a.HASH), role: a.ROLE, name: a.NAME };   // the session keeps the username as written in the sheet (an older account may have a space: SGT DULLA)
}
function logout(token) { try { var cc = CacheService.getScriptCache(); cc.remove('T|' + token); cc.put('X|' + token, '1', 21600); } catch (e) {} return true; }
function changePassword(token, oldPw, newPw) {
  var w = who_(token), a = acct_(w.ss, w.u.sn); if (!a) return { ok: false, msg: 'Account not found.' };
  if (hash_(a.SALT, String(oldPw)) !== a.HASH) return { ok: false, msg: 'Your current password is wrong.' };
  if (String(newPw).length < 6) return { ok: false, msg: 'New password must be at least 6 characters.' };
  setPw_(w.ss, a._row, newPw);
  return { ok: true };
}
// ---- Password reset: the person gets a one-time LINK and a 6-digit CODE by email, both valid for 1 hour.
// The code works even when the link cannot be opened (a /dev link, the browser inside the email app, a phone without the Google account):
// log in page > Forgot your password? > I have a 6-digit code. If the email cannot be sent (Gmail daily limit), the Admin gets the code on screen to give in person.
function resetIssue_(sn) {
  var c = CacheService.getScriptCache(), tk = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8), code = ('00000' + (parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 10), 16) % 1000000)).slice(-6), url = portalUrl_();
  try { var old = JSON.parse(c.get('RC|' + sn) || 'null'); if (old && old.tk) c.remove('RP|' + old.tk); } catch (e) {}   // only the newest link / code works
  c.put('RP|' + tk, sn, 3600); c.put('RC|' + sn, JSON.stringify({ c: code, n: 0, tk: tk, t: Date.now() }), 3600);
  return { tk: tk, code: code, url: url ? url + (url.indexOf('?') < 0 ? '?' : '&') + 'reset=' + tk : '' };
}
function resetMail_(a, r, byAdmin) {
  var btn = 'background:#1f3a2e;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;display:inline-block';
  var inner = '<p>' + (byAdmin ? 'The Admin sent you a way to create a <b>new password</b>.' : 'You asked to reset your password.') + ' It works once and expires in <b>1 hour</b>.</p>' +
    '<p style="margin-bottom:2px">Your reset code:</p><p style="font-size:30px;letter-spacing:6px;font-weight:bold;margin:2px 0 12px">' + r.code + '</p>' +
    '<p>Open the portal, press <b>Forgot your password?</b>, then <b>I have a 6-digit code</b>. Type your username (' + esc_(a.USERNAME) + '), this code and your new password.</p>' +
    (r.url ? '<p>Or press this button:</p><p><a href="' + r.url + '" style="' + btn + '">Create my new password</a></p><p style="font-size:12px;color:#666">If the button does not work, copy this link into your browser:<br>' + esc_(r.url) + '</p>' : '') +
    '<p>If you did not ask for this, ignore this email; your current password still works.</p>';
  sendMail_({ to: a.EMAIL, name: UNIT, subject: UNIT + ': Your password reset code ' + r.code, htmlBody: mailShell_(a.NAME, inner) });
}
function mailLimitTxt_(e) { var m = String(e && e.message || e || ''); return /too many times|quota|limit/i.test(m) ? 'the portal reached today\'s email limit' : (m || 'unknown error'); }
function resetDone_(sn, tk) { var c = CacheService.getScriptCache(); try { var o = JSON.parse(c.get('RC|' + sn) || 'null'); if (o && o.tk) c.remove('RP|' + o.tk); } catch (e) {} if (tk) c.remove('RP|' + tk); c.remove('RC|' + sn); }
// Admin: email the person a reset link + code (no temporary password). If the email fails, the code is shown to the Admin.
function resetPassword(token, sn) {
  var w = need_(token); if (!w.u.approver) return { ok: false, msg: 'Only the Admin can reset passwords.' };
  sn = userKey_(sn); if (!sn) return { ok: false, msg: 'Type the Student Number, or the rank and last name.' };
  var a = acct_(w.ss, sn); if (!a) return { ok: false, msg: 'No account for ' + sn + '.' };
  var r = resetIssue_(sn), em = String(a.EMAIL || '').trim(), at = em.indexOf('@'), why = '';
  if (em) { try { resetMail_(a, r, true); } catch (e) { why = mailLimitTxt_(e); } } else why = 'this account has no email address';
  log_(w.ss, 'PASSWORD', w.u.name, why ? 'Reset code shown to the Admin for ' + sn + ' (email not sent: ' + why + ')' : 'Reset link and code emailed to ' + sn);
  if (!why) return { ok: true, msg: 'A reset code and link were sent to ' + em.slice(0, 2) + '***' + em.slice(at) + ' (valid for 1 hour). Ask ' + nmFmt_(a.NAME) + ' to check the Spam folder too.' };
  return { ok: true, code: r.code, msg: 'The email could not be sent (' + why + '). Give this one-time code to ' + nmFmt_(a.NAME) + ' in person: ' + r.code + ' (valid for 1 hour). On the log in page: Forgot your password? > I have a 6-digit code.' };
}

// Forgot password: a reset link + 6-digit code are emailed to the address on the account (the email typed must match). The person creates his or her own new password, saved to the Accounts sheet right away.
function forgotPassword(sn, email) {
  sn = userKey_(sn); email = String(email || '').trim().toLowerCase();
  var c = CacheService.getScriptCache(), k = 'FP|' + sn, n = Number(c.get(k) || 0), gen = { ok: true, msg: 'If the username and email match an account, a 6-digit code and a link to create a new password were sent to that email (valid for 1 hour). Check your Spam folder too, then use "I have a 6-digit code" below.' };
  if (!sn || !email) return { ok: false, msg: 'Type your username and the email address you registered with.' };
  if (n >= 3) return { ok: false, msg: 'Too many requests. Please try again in an hour, or ask the Admin (DMST office) for a reset code.' };
  var ss = ss_(), a = acct_(ss, sn); if (!a || String(a.EMAIL).trim().toLowerCase() !== email) return gen;
  c.put(k, String(n + 1), 3600);
  var r = resetIssue_(sn);
  try { resetMail_(a, r, false); }
  catch (e) { try { log_(ss, 'ERROR', a.NAME, 'Password reset email failed: ' + e.message + ' (menu: Test email / authorize)'); } catch (e2) {} return { ok: false, msg: 'We could not send the email (' + mailLimitTxt_(e) + '). Please ask the Admin (DMST office) for a reset code, or try again later.' }; }
  log_(ss, 'PASSWORD', a.NAME, 'Reset link and code emailed to ' + a.USERNAME);
  return gen;
}
function resetCheck(tk) { var sn = CacheService.getScriptCache().get('RP|' + String(tk || '')); return { ok: !!sn }; }
function resetWithToken(tk, newPw) {
  tk = String(tk || ''); newPw = String(newPw || ''); var c = CacheService.getScriptCache(), sn = c.get('RP|' + tk);
  if (!sn) return { ok: false, msg: 'This link has expired or was already used. Please use Forgot your password again.' };
  if (newPw.length < 6) return { ok: false, msg: 'New password must be at least 6 characters.' };
  var ss = ss_(), a = acct_(ss, sn); if (!a) return { ok: false, msg: 'Account not found.' };
  setPw_(ss, a._row, newPw); resetDone_(sn, tk);
  log_(ss, 'PASSWORD', a.NAME, 'New password created through the reset link (' + sn + ')');
  return { ok: true, sn: a.USERNAME || sn, msg: 'Your new password is saved. You can log in now.' };
}
function resetWithCode(sn, code, newPw) {
  sn = userKey_(sn); code = String(code || '').replace(/\D/g, ''); newPw = String(newPw || '');
  var c = CacheService.getScriptCache(), o = null; try { o = JSON.parse(c.get('RC|' + sn) || 'null'); } catch (e) {}
  var bad = 'That code is wrong or has expired. Check the newest email, or use Forgot your password again to get a new code.';
  if (!sn) return { ok: false, msg: 'Type your username first (Student Number, or rank and last name).' };
  if (!o || !o.c || (o.t && Date.now() - o.t > 3600000)) return { ok: false, msg: bad };
  if (code !== o.c) {
    o.n = (o.n || 0) + 1;
    if (o.n >= 5) { c.remove('RC|' + sn); if (o.tk) c.remove('RP|' + o.tk); return { ok: false, msg: 'Too many wrong codes. Use Forgot your password again to get a new code.' }; }
    c.put('RC|' + sn, JSON.stringify(o), Math.max(60, 3600 - Math.floor((Date.now() - (o.t || Date.now())) / 1000))); return { ok: false, msg: bad + ' (' + (5 - o.n) + ' tries left)' };
  }
  if (newPw.length < 6) return { ok: false, msg: 'New password must be at least 6 characters.' };
  var ss = ss_(), a = acct_(ss, sn); if (!a) return { ok: false, msg: 'Account not found.' };
  setPw_(ss, a._row, newPw); resetDone_(sn, o.tk);
  log_(ss, 'PASSWORD', a.NAME, 'New password created with the emailed code (' + sn + ')');
  return { ok: true, sn: a.USERNAME || sn, msg: 'Your new password is saved. You can log in now.' };
}
// ---------- registration ----------
function snOk_(role, sn) {
  var staffSn = sn.indexOf(STAFF_PREFIX) === 0;
  if (role === 'CADET') return !staffSn && /^\d{7}$/.test(sn) ? '' : 'Cadets must use their school Student Number: 7 digits (Ex. 2501190).';
  return /^[A-Z0-9\/ -]{3,60}$/.test(sn) ? '' : 'Please choose your rank and type your last name.';
}
function counts_(ss, skipSn, regOnly) {   // regOnly: cadets from the old list who have not registered online yet (no account) do NOT hold a place, so new registrants can fill it
  var c = { co: {}, pl: {}, g: {} }, accs = regOnly ? acctSet_(ss) : null;
  vals_(ss.getSheetByName('AER')).forEach(function (r) {
    if (accs && !accs[String(r[ci_(AH, 'STUDENT NUMBER') - 1]).toUpperCase()]) return;
    if (regOnly === 'hc' && r[ci_(AH, 'HARD COPY') - 1] !== 'SUBMITTED' && r[ci_(AH, 'STATUS') - 1] !== 'ACTIVE') return;   // hc: only cadets who already submitted the hard copy (or are official) hold a place
    if (r[ci_(AH, 'ROLE') - 1] !== 'CADET' || r[ci_(AH, 'DROP TYPE') - 1] || (skipSn && String(r[ci_(AH, 'STUDENT NUMBER') - 1]).toUpperCase() === skipSn)) return;
    var b = r[ci_(AH, 'BATTALION') - 1], co = r[ci_(AH, 'COMPANY') - 1], p = r[ci_(AH, 'PLATOON') - 1];
    c.co[b + '|' + co] = (c.co[b + '|' + co] || 0) + 1; c.pl[b + '|' + co + '|' + p] = (c.pl[b + '|' + co + '|' + p] || 0) + 1; var gk = b + '|' + co + '|' + p + '|' + String(r[ci_(AH, 'GENDER') - 1]).toUpperCase(); c.g[gk] = (c.g[gk] || 0) + 1;
  });
  return c;
}
function full_(c, b, co, p, gender) {
  if (co === 'COCC') return false;
  if (co === 'HQ') { var cap = HQ_CAP[p]; if (!cap) return false; if (p === 'USHERETTES' && gender) return (c.g[b + '|' + co + '|' + p + '|' + gender] || 0) >= USH_EACH; return (c.pl[b + '|' + co + '|' + p] || 0) >= cap; }
  return (c.pl[b + '|' + co + '|' + p] || 0) >= PLATOON_CAP || (c.co[b + '|' + co] || 0) >= COMPANY_CAP;
}
// The cadets who HOLD a place in a platoon (see SLOT_BY at the top): those whose hard copy was confirmed (or who are ACTIVE), or every cadet who registered online.
function slotCounts_(ss, skipSn) { return counts_(ss, skipSn || '', SLOT_BY === 'REGISTER' ? true : 'hc'); }
function capOf_(co, p) { if (co === 'COCC') return 0; if (co === 'HQ') return HQ_CAP[p] || 0; return PLATOON_CAP; } // 0 = no limit (COCC, Office Personnel)
function fullMsg_(co, p, gender) { return co === 'HQ' ? (p === 'USHERETTES' ? 'Usherettes slots for ' + (String(gender).toUpperCase() === 'FEMALE' ? 'female' : 'male') + ' cadets are already full (' + USH_EACH + ' each).' : p + ' platoon is already full (' + HQ_CAP[p] + ' cadets).') : co + ' Company ' + p + ' Platoon is already full (' + PLATOON_CAP + ' cadets).'; }
// One script lock per request. Code that already holds it (LOCK_N_ > 0) runs right away instead of asking for it again.
var LOCK_N_ = 0;
function locked_(fn, ms) { if (LOCK_N_) return fn(); var l = LockService.getScriptLock(); l.waitLock(ms || 30000); LOCK_N_++; try { return fn(); } finally { LOCK_N_--; l.releaseLock(); } }
// Line companies have two platoons: 1ST = male cadets, 2ND = female cadets (cadettes). HQ and COCC are mixed. There is no 3RD platoon.
function gPl_(gender) { var g = String(gender || '').trim().toUpperCase(); return g === 'FEMALE' ? '2ND' : g === 'MALE' ? '1ST' : ''; }
function gPls_(gender) { var gp = gPl_(gender); return gp ? [gp] : ['1ST', '2ND']; }
function gWrong_(gender, co, p) { var gp = gPl_(gender), c = String(co || '').toUpperCase(); return !!gp && c !== 'HQ' && c !== 'COCC' && String(p || '').toUpperCase() !== gp; }
function gMsg_(gender) { return String(gender || '').toUpperCase() === 'FEMALE' ? 'Female cadets (cadettes) are in the 2ND platoon of their company.' : 'Male cadets are in the 1ST platoon of their company. The 2ND platoon is for female cadets (cadettes).'; }
function autoUnit_(c, gender) { // the 1st Battalion is filled completely first (all its companies and platoons); the 2nd Battalion only receives cadets when the 1st Battalion is full
  var groups = [gPls_(gender)]; // 1ST platoon = male, 2ND platoon = female
  var bats = ['1ST', '2ND'];
  for (var k = 0; k < bats.length; k++) for (var g = 0; g < groups.length; g++) for (var i = 0; i < UNITS[bats[k]].length; i++) { var co = UNITS[bats[k]][i]; if (co === 'HQ' || co === 'COCC') continue; for (var j = 0; j < groups[g].length; j++) if (!full_(c, bats[k], co, groups[g][j])) return [bats[k], co, groups[g][j]]; }
  return null;
}
function bump_(c, b, co, p, gender) { var k = b + '|' + co + '|' + p; c.co[b + '|' + co] = (c.co[b + '|' + co] || 0) + 1; c.pl[k] = (c.pl[k] || 0) + 1; c.g[k + '|' + String(gender || '').toUpperCase()] = (c.g[k + '|' + String(gender || '').toUpperCase()] || 0) + 1; }
function setAttUnit_(ss, sn, b, co, p) { var t = ss.getSheetByName('ATTENDANCE'), v = vals_(t); for (var i = 0; i < v.length; i++) if (String(v[i][0]).toUpperCase() === String(sn).toUpperCase()) { t.getRange(i + 2, 3, 1, 3).setValues([[b, co, p]]); break; } }
function getRegInfo() {
  var ss = ss_(); try { autoUnits_(ss); } catch (eAu) {}
  RC_ = {};   // read-only from here: the AER and Accounts tabs are read once
  try {
    var c = slotCounts_(ss, ''), rc = SLOT_BY === 'REGISTER' ? c : counts_(ss, '', true), pl = {}, used = {}, regd = {};
    var po = {}; for (var b in UNITS) UNITS[b].forEach(function (co) { po[co] = pltReg_(co); plt_(co).forEach(function (p) { var k = b + '|' + co + '|' + p; pl[k] = full_(c, b, co, p) ? 1 : 0; used[k] = c.pl[k] || 0; regd[k] = rc.pl[k] || 0; if (co === 'HQ' && p === 'USHERETTES') ['MALE', 'FEMALE'].forEach(function (g) { pl[k + '|' + g] = full_(c, b, co, p, g) ? 1 : 0; used[k + '|' + g] = c.g[k + '|' + g] || 0; regd[k + '|' + g] = rc.g[k + '|' + g] || 0; }); }); });
    return { firstFull: { MALE: !firstSlot_(c, 'MALE'), FEMALE: !firstSlot_(c, 'FEMALE') }, closed: regClosed_(ss), closeTd: REG_CLOSE_TD, units: UNITS, platoons: PLATOONS, platoonsOf: po, full: pl, used: used, regd: regd, slotBy: SLOT_BY, ush: USH_EACH, cap: PLATOON_CAP, hqCap: HQ_CAP, unit: UNIT_FULL, sem: SEM_LABEL };
  } finally { RC_ = null; }
}
// The REGISTRAR tab must mirror the cadet: the Student Number AND the name must both match.
function normName_(x) { return String(x || '').normalize('NFC').toUpperCase().replace(/Ñ/g, 'N').replace(/\./g, ' ').replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').trim(); }
function normSn_(x) { return String(x).trim().toUpperCase().replace(/-/g, ''); }
function regRows_(ss) { // { studentNumber: [names in the registrar tab] }, or null when the tab does not exist
  var t = ss.getSheetByName('REGISTRAR'); if (!t) return null;
  var map = {}, n = t.getLastRow(); if (n < 2) return map;
  var w = Math.max(t.getLastColumn(), 2), h = t.getRange(1, 1, 1, w).getValues()[0], cs = 2, cn = 1;
  for (var i = 0; i < h.length; i++) { if (/STUDENT\s*(NO|NUM|#)/i.test(String(h[i]))) cs = i + 1; else if (/^\s*NAME/i.test(String(h[i]))) cn = i + 1; }
  t.getRange(2, 1, n - 1, w).getValues().forEach(function (r) { var k = normSn_(r[cs - 1]); if (k) (map[k] = map[k] || []).push(String(r[cn - 1])); });
  return map;
}
// Registrar name format: "LAST, FIRST MIDDLE". Last and first names must be equal; the middle name only has to agree by its first letter.
function nameMatch_(regName, ln, gn, mn) {
  var r = normName_(regName), i = r.indexOf(','); if (i < 0) return false;
  var L = normName_(ln), G = normName_(gn), M = normName_(mn === 'N/A' ? '' : mn);
  if (r.slice(0, i).trim() !== L) return false;
  var rest = r.slice(i + 1).trim(); if (rest !== G && rest.indexOf(G + ' ') !== 0) return false;
  var tail = rest.slice(G.length).trim(); if (!tail || !M) return true;
  return tail.charAt(0) === M.charAt(0);
}
// ENROLLED = Student Number and name both found; NAME MISMATCH = Student Number found but the name differs; NOT IN REGISTRAR.
function regStatus_(ss, sn, ln, gn, mn, map) { return 'ENROLLED'; }   // no registrar list any more: nothing to check

var REG_CLOSE_TD = 4; // online registration for cadets stays open until the date of this TD (late registrants only count from the day they become official)
function regClosed_(ss) { var d = tds_(ss)[REG_CLOSE_TD - 1]; return !!d && today_() > d; }
function nextTd_(ss) { var t = tds_(ss), n = today_(); for (var i = 0; i < t.length; i++) if (t[i] && t[i] >= n) return { n: i + 1, date: t[i] }; return null; }
function sendRegEmail_(ss, d, nm, role, reg, unit, approval) {
  if (!d.EMAIL) return false;
  var nt = nextTd_(ss), inner;
  if (role === 'CADET') {
    inner = '<p>Your online registration for <b>' + esc_(SEM_LABEL) + '</b> was received. Thank you!</p><p><b>Student Number:</b> ' + esc_(d.SN) + '<br><b>Unit:</b> ' + esc_(unit) + '</p>' +
      '<div style="background:#fff3cd;border-radius:8px;padding:10px 14px"><b>IMPORTANT: submit your hard copy requirements.</b><br>Please bring the following to the <b>DMST office, Monday to Friday, 8:00 AM to 5:00 PM</b>:<ol style="margin:6px 0"><li>ROTC Registration Form</li><li>Cadet Record Card</li><li>' + (d.MODE === 'TRF' ? 'ROTC 1st Semester / MS 1 Grade (or your 1st Semester Card from your previous school)' : '1st Semester Grade Card') + '</li><li>Photocopy of Class Schedule</li><li>Green Expanding Envelope (Long)</li></ol>' + (SLOT_BY === 'REGISTER' ? '' : '<b>Your place in the platoon is first come, first served:</b> it is kept for the cadets whose hard copy is confirmed first. If the platoon is already full when yours is confirmed, you will be placed in the next platoon with a vacancy.<br>') + '<small>Items 1 and 2 are filled in for you from your registration. Log in, open <b>My Profile</b> and press <b>Download your forms</b>. Write any blank item by hand, then sign.</small></div>' +
      (role === 'CADET' && d.COMPANY === 'HQ' && d.PLATOON === OFFICE_PLT ? '<div style="background:#fff3cd;border-radius:8px;padding:10px 14px;margin-top:8px"><b>Additional requirement for Office Personnel:</b> a <b>Medical Certificate</b>.</div>' : '') +
      '<p>Please submit them <b>before your Training Day (TD) starts</b>' + (nt ? ' (next: TD ' + nt.n + ', ' + esc_(nt.date) + ')' : '') + '. You will <b>not receive your attendance QR code and will not be counted in the attendance</b> until your hard copy is received. You become an official cadet when your requirements are checked, and the QR code will be emailed to you then.</p>';
  } else inner = '<p>Your <b>' + (role === 'STAFF' ? 'Training Staff' : 'Cadet Officer') + '</b> registration was received.</p><p><b>Username (rank and last name):</b> ' + esc_(d.SN) + '</p>' + (approval ? '<p><b>Your account must be approved by the Admin</b> before you can use the tools. You will be able to log in once it is approved.</p>' : '<p>You can now log in with your username (rank and last name) and password.</p>');
  return mailOrQueue_({ to: d.EMAIL, name: UNIT, subject: UNIT + ': Registration received (' + SEM_LABEL + ')', htmlBody: mailShell_(nm, inner) });
}
function statusText_(role, reg, hc) {   // there is no registrar list: a cadet becomes official (ACTIVE) when the hard copy requirements are submitted
  if (role !== 'CADET') return 'ACTIVE';
  return hc === 'SUBMITTED' ? 'ACTIVE' : 'PENDING: HARD COPY';
}
// ---------- v3: current cadets (already in the AER from the 1st semester) and returnees ----------
function acctSet_(ss) { var o = {}; vals_(ss.getSheetByName('Accounts')).forEach(function (r) { o[String(r[0]).trim().toUpperCase()] = 1; o[userKey_(r[0])] = 1; }); return o; }
// Date of Birth is kept in the sheet as text: day, month (3 letters), year (Ex. 14 Mar 2005).
var MON3_ = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function dobSheet_(v) { var n = dobNorm_(v), m = n.match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? (+m[3]) + ' ' + MON3_[+m[2] - 1] + ' ' + m[1] : String(v || ''); }
function setDob_(a, row, v) { var col = AH.indexOf('DOB') + 1, s = dobSheet_(v); if (!col || !s) return; a.getRange(row, col).setNumberFormat('@').setValue(s); }
function dobNorm_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  var s = String(v || '').trim(), m, p = function (x) { return ('0' + x).slice(-2); };
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return m[1] + '-' + p(m[2]) + '-' + p(m[3]);
  if ((m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/))) return m[3] + '-' + p(m[1]) + '-' + p(m[2]);
  var t = Date.parse(s); return isNaN(t) ? '' : Utilities.formatDate(new Date(t), TZ, 'yyyy-MM-dd');
}
// Contact numbers are kept in the sheet as 10 digits starting with 9 (no +63, no leading 0).
function mob_(v) { var d = phone10_(v); return /^9\d{9}$/.test(d) ? d : ''; }
// Section code per Student Number from the REGISTRAR tab (column with SECTION in its header); {} when the tab or column is missing.
function regSec_(ss) {
  return {};   // no registrar list any more
  /* old code, not used
  var t = ss.getSheetByName('REGISTRAR'), m = {}; if (!t || t.getLastRow() < 2) return m;
  var w = Math.max(t.getLastColumn(), 2), h = t.getRange(1, 1, 1, w).getValues()[0], cs = 2, sc = 0;
  for (var i = 0; i < h.length; i++) { if (/STUDENT\s*(NO|NUM|#)/i.test(String(h[i]))) cs = i + 1; else if (/SECTION/i.test(String(h[i]))) sc = i + 1; }
  if (!sc) return m;
  t.getRange(2, 1, t.getLastRow() - 1, w).getValues().forEach(function (r) { var k = normSn_(r[cs - 1]), s = String(r[sc - 1] || '').trim(), q = s.match(/(\d{1,4})\s*$/); if (k && q) m[k] = q[1]; });
  return m;
*/
}
function phone10_(v) { var d = String(v || '').replace(/\D/g, ''); if (d.indexOf('63') === 0 && d.length === 12) d = d.slice(2); else if (d.charAt(0) === '0' && d.length === 11) d = d.slice(1); return d.length === 10 ? d : ''; }
// Step 1 for a CURRENT cadet: Student Number + Last Name + Date of Birth must match the record in the AER. Returns the saved details so the cadet can check / correct them.
function cadetLookup(sn, ln, dob) {
  return { ok: false, msg: 'There is no list to search. Please fill in the registration form.' };   // PNC: no old list, so nobody can look up an account
  var ss = ss_(), cache = CacheService.getScriptCache(); sn = String(sn || '').trim().toUpperCase(); ln = String(ln || '').replace(/\s+/g, ' ').trim().toUpperCase();
  var key = 'LK|' + normSn_(sn), fails = Number(cache.get(key) || 0);
  if (fails >= 5) return { ok: false, msg: 'Too many wrong attempts. Please try again in 15 minutes or see the DMST office.' };
  var bad = function () { cache.put(key, String(fails + 1), 900); return { ok: false, msg: 'We could not verify those details. Check your Student Number, Last Name and Date of Birth. If you are not in the 1st semester list, register as a Returnee.' }; };
  var r = sn ? person_(ss, sn) : null; if (!r || !r._row || r.ROLE !== 'CADET') return bad();
  if (normName_(String(r.LN || '').normalize('NFC')) !== normName_(String(ln || '').normalize('NFC'))) return bad();
  var rd = dobNorm_(r.DOB); if (rd && rd !== dobNorm_(dob)) return bad();
  var csn = String(r['STUDENT NUMBER']).toUpperCase();
  if (acct_(ss, csn)) return { ok: false, msg: 'This Student Number is already registered. Please log in instead.' };
  if (regClosed_(ss)) return { ok: false, msg: 'Online registration for cadets closed after TD ' + REG_CLOSE_TD + '. Please see the DMST office.' };
  var addr = String(r['HOME ADDRESS'] || '').split(','), prov = String(r.PROVINCE || '').trim() || (addr.length > 1 ? addr[addr.length - 1].trim() : ''), city = addr.length > 1 ? addr.slice(0, -1).join(',').trim() : String(addr[0] || '').trim();
  if (r['DROP TYPE'] === 'DROPPED' || r['DROP TYPE'] === 'UNOFFICIALLY DROPPED') return { ok: false, msg: 'Your record is marked ' + r['DROP TYPE'] + '. Please see the DMST office if you want to come back.' };
  var un = normUnit_(r.BATTALION, r.COMPANY, r.PLATOON), moved = false;
  if (!unitOk_(un[0], un[1], un[2]) || gWrong_(r.GENDER, un[1], un[2]) || (r['DROP TYPE'] && full_(counts_(ss, csn), un[0], un[1], un[2], String(r.GENDER || '').toUpperCase()))) { un = ['', '', '']; moved = true; } // old place no longer exists / was given to someone else
  var token = Utilities.getUuid(); cache.put('CL|' + token, csn, 1800); cache.remove(key);
  return { ok: true, claim: token, d: { LN: r.LN, GN: r.GN, MN: r.MN, SN: csn, COURSE: course_(r.COURSE), GENDER: r.GENDER, DOB: dobNorm_(r.DOB), CONTACT: phone10_(r['CONTACT NR']), BNAME: r.BENEFICIARIES, BCONTACT: phone10_(r['BENEFICIARY CONTACT']), CITY: city, PROVINCE: prov, BLOOD: r['B TYPE'], RELIGION: r.RELIGION, HEIGHT: r.HEIGHT, SECTION: r['SECTION CODE'], GRADE: r['1ST SEM GRADE'], EMAIL: r.EMAIL, BATT: un[0], COMPANY: un[1], PLATOON: un[2], MOVED: moved, SUG: sug_(ss, csn, un, r.GENDER), COCC: isCocc_(r), INSTR: r.INSTRUMENT, INSTRON: r['INSTRUMENT ON HAND'] } };
}
// Runs by itself (setup and the hourly trigger, no menu): every cadet in the AER who has no account yet becomes NOT REGISTERED ONLINE with a clean hard copy / QR / official / squad record, so a pasted 1st-semester list can never count as official. Nobody is official until they register online, are in the registrar's list and pass the hard copy.
// The unit suggested to a cadet from the initial list: HQ stays fixed; a 2nd Battalion cadet is recommended the 1st Battalion platoon that has room (the old 2nd Battalion place is no longer shown).
function sug_(ss, sn, un, gender) {
  if (!un || !un[1]) return null; var t = un.slice(), rec = false;
  return { b: t[0], co: t[1], p: t[2], hq: t[1] === 'HQ', rec: rec, txt: unitTxt_(t[0], t[1], t[2]) };
}
function normUnit_(b, co, p) {
  var U = function (x) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().toUpperCase(); }; b = U(b); co = U(co); p = U(p);
  if (b === 'COCC' || co === 'COCC' || p === 'COCC') { b = 'COCC'; co = 'COCC'; p = 'COCC'; } // COCC is a unit of its own
  if (co === 'HEADQUARTERS' || co === 'HEADQUARTER' || co === 'HQ') { co = 'HQ'; b = '1ST'; }
  if (p === 'OP' || p === 'OFFICE PERSONNELS') p = OFFICE_PLT;
  return [b, co, p];
}
function unitOk_(b, co, p) { return !!(UNITS[b] && UNITS[b].indexOf(co) >= 0 && plt_(co).indexOf(p) >= 0); }
function normalizeUnit_(a, r) {
  var raw = ['BATTALION', 'COMPANY', 'PLATOON'].map(function (h) { return String(a.getRange(r._row, ci_(AH, h)).getValue() || ''); }), n = normUnit_(raw[0], raw[1], raw[2]), cur = raw;
  if (!COMP2B_) obj_(AH, [], 0); if (n[1] !== 'COCC' && COMP2B_[n[1]]) n[0] = COMP2B_[n[1]]; // a company always sits in its own battalion
  ['BATTALION', 'COMPANY', 'PLATOON'].forEach(function (h, i) { if (String(cur[i]) !== n[i] && (n[i] || cur[i])) setv_(a, r._row, AH, h, n[i]); });
  if (r.ROLE === 'CADET' && n[0] === 'COCC' && r.COCC !== 'YES') setv_(a, r._row, AH, 'COCC', 'YES'); // a COCC unit = Platoon Leader view
}
function prepareNewSemester_(ss) {
  var a = ss.getSheetByName('AER'), accs = acctSet_(ss), n = 0; fixHead_(a, AH);
  objs_(a, AH).forEach(function (r) {
    var sn = String(r['STUDENT NUMBER'] || '').toUpperCase(); if (!sn || accs[sn] || (r.ROLE && r.ROLE !== 'CADET') || sn.indexOf(STAFF_PREFIX) === 0 || r['DROP TYPE']) return;
    normalizeUnit_(a, r);
    if (r.STATUS === 'NOT REGISTERED ONLINE') return;
    if (!r.ROLE) setv_(a, r._row, AH, 'ROLE', 'CADET');
    if (!r.NAME && r.LN) { var mi = !r.MN || r.MN === 'N/A' ? '' : String(r.MN).charAt(0); setv_(a, r._row, AH, 'NAME', r.LN + ', ' + r.GN + (mi ? ' ' + mi : '')); setv_(a, r._row, AH, 'FULL NAME', fullName_(r.LN, r.GN, r.MN)); }
    ['REGISTRAR', 'HARD COPY', 'HARD COPY BY', 'HARD COPY ON', 'REQUIREMENTS', 'QR SENT', 'OFFICIAL ON', 'SQUAD', 'SQUAD LEADER', 'SQUAD ROLE', 'SQUAD MAILED', 'SQUAD LOCKED', 'PLATOON LEADER', 'REGISTERED ON', 'MOVED FROM', 'MP PURPOSE'].forEach(function (h) { setv_(a, r._row, AH, h, ''); });
    setv_(a, r._row, AH, 'STATUS', 'NOT REGISTERED ONLINE'); n++;
  });
  return n;
}
function submitRegistration(d) {
  var ss = ss_(), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var role = String(d.ROLE || ''); if (!ROLES[role]) return { ok: false, msg: 'Please choose Cadet/Cadette, Cadet Officer or Training Staff.' };
    var ALLK = ['LN', 'GN', 'MN', 'SN', 'COURSE', 'GENDER', 'DOB', 'CONTACT', 'BNAME', 'BCONTACT', 'CITY', 'PROVINCE', 'BLOOD', 'RELIGION', 'HEIGHT', 'SECTION', 'GRADE', 'DESIGNATION', 'INSTR', 'INSTRON', 'RANK'];
    ALLK.forEach(function (k) { d[k] = String(d[k] == null ? '' : d[k]).normalize('NFC').replace(/\s+/g, ' ').trim().toUpperCase(); });   // NFC: an N + a separate tilde (typed on some phones / Macs) becomes the one letter Ñ
    d.EMAIL = String(d.EMAIL || '').trim().toLowerCase(); var pw = String(d.PASSWORD || ''), mode = '', ctype = role !== 'CADET' ? '' : mode ? 'CURRENT' : d.MODE === 'TRF' ? 'TRANSFEREE' : 'RETURNEE';   // CADET TYPE column of AER: CURRENT (already in the list), RETURNEE (retaking) or TRANSFEREE (1st semester done in another school)
    if (mode) { var csn = CacheService.getScriptCache().get('CL|' + String(d.CLAIM || '')); if (!csn) return { ok: false, msg: 'Your verification expired. Please verify your Student Number again.' }; d.SN = csn.toUpperCase(); }
    // Which fields each role must fill in. Cadet Officers hold a whole company (no platoon / section code); Training Staff only monitor (no unit information).
    d.HEIGHT = String(d.HEIGHT || '').replace(/[’`]/g, "'").replace(/\s+/g, ''); if (/^\d{3}(\.\d+)?$/.test(d.HEIGHT) && +d.HEIGHT >= 100 && +d.HEIGHT <= 250) { var ti = Math.round(+d.HEIGHT / 2.54); d.HEIGHT = Math.floor(ti / 12) + "'" + (ti % 12); } if (d.HEIGHT && !/^[4-7]'(\d|1[01])?$/.test(d.HEIGHT)) return { ok: false, msg: "Height must be in feet and inches, for example 5'1." };
    d.SECTION = String(d.SECTION || '').toUpperCase().replace(/\s+/g, ''); if (d.SECTION && !/^[1-6][A-Z]{2,6}-[A-Z]$/.test(d.SECTION)) return { ok: false, msg: 'Section code must look like 1CPE-A (year level, course, dash, section letter).' };
    // Nothing is saved until every field has the right format.
    d.CONTACT = d.CONTACT ? (mob_(d.CONTACT) || 'X') : ''; d.BCONTACT = d.BCONTACT ? (mob_(d.BCONTACT) || 'X') : '';
    if (d.CONTACT === 'X') return { ok: false, msg: 'Contact Number must be 10 digits starting with 9 (Ex. 9123456789).' };
    if (d.BCONTACT === 'X') return { ok: false, msg: 'Beneficiary Contact Number must be 10 digits starting with 9 (Ex. 9123456789).' };
    if (d.COURSE) d.COURSE = course_(d.COURSE); if (d.COURSE && !/^[A-Z]{1,10}$/.test(d.COURSE)) return { ok: false, msg: 'Course must be letters only, no spaces, up to 10 letters (Ex. BSCRIM).' };
    if (d.BLOOD && ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].indexOf(d.BLOOD) < 0) return { ok: false, msg: 'Please choose a valid Blood Type.' };
    if (d.GENDER && d.GENDER !== 'MALE' && d.GENDER !== 'FEMALE') return { ok: false, msg: 'Please choose your gender.' };
    if (d.GRADE && !/^[1-5](\.\d{1,2})?$/.test(d.GRADE)) return { ok: false, msg: '1st Semester Grade must be from 1.00 to 5.00 (Ex. 1.75).' };
    if (d.GRADE && +d.GRADE > 5) return { ok: false, msg: '1st Semester Grade must be from 1.00 to 5.00 (Ex. 1.75).' };
    if (role === 'CADET' && !mode && d.GRADE && +d.GRADE >= 4.2) return { ok: false, msg: 'A 1st Semester Grade of 4.20 to 5.00 is a failing grade, so you cannot register as a ' + (ctype === 'TRANSFEREE' ? 'transferee' : 'returnee') + '. Please go to the DMST office for help.' };
    if (d.DOB && (!/^\d{4}-\d{2}-\d{2}$/.test(d.DOB) || Date.parse(d.DOB) >= Date.now())) return { ok: false, msg: 'Date of Birth is not valid.' };
    if (d.BNAME && d.BNAME.split(' ').length < 2) return { ok: false, msg: 'Beneficiary Name: enter first name, middle initial and last name.' };
    var nmRe = /^[A-ZÑ][A-ZÑ .'-]*$/; if ((d.LN && !nmRe.test(d.LN)) || (d.GN && !nmRe.test(d.GN)) || (d.MN && d.MN !== 'N/A' && !nmRe.test(d.MN))) return { ok: false, msg: 'Names must be letters only (use N/A if you have no middle name).' };
    if (role !== 'CADET') d.SN = userKey_(String(d.RANK || '') + ' ' + String(d.LN || '')); // no Security ID: the username is RANK + LAST NAME
    var need = ['LN', 'GN', 'MN', 'SN', 'COURSE', 'GENDER', 'DOB', 'CONTACT', 'BNAME', 'BCONTACT', 'CITY', 'PROVINCE', 'BLOOD', 'RELIGION', 'HEIGHT'];
    var cls0 = role === 'OFFICER' ? String(d.CLASS || '') : '', desig = role === 'STAFF' || (role === 'OFFICER' && cls0 === '1ST'); // 1st Class officers and Training Staff: designation instead of battalion / company
    if (role === 'CADET') need.push('SECTION', 'GRADE'); else if (role === 'OFFICER') need.push('GRADE');
    if (desig) need.push('DESIGNATION');
    if (role !== 'CADET') { need.push('RANK'); if (RANKS.indexOf(d.RANK) < 0) return { ok: false, msg: 'Please choose your rank.' }; }
    var band = role === 'CADET' && d.COMPANY === 'HQ' && d.PLATOON === BAND_PLT && d.AUTO !== true; if (band) { need.push('INSTR', 'INSTRON'); if (d.INSTRON !== 'YES' && d.INSTRON !== 'NO') return { ok: false, msg: 'Band: please say if you have an instrument on hand.' }; }
    for (var q = 0; q < need.length; q++) if (!d[need[q]]) return { ok: false, msg: 'Please fill in every field.' };
    if (role !== 'CADET') d.SECTION = '';
    if (role === 'STAFF') d.GRADE = ''; d.POSITION = (desig || role === 'OFFICER') ? String(d.DESIGNATION || '').slice(0, 100) : '';
    var m = snOk_(role, d.SN); if (m) return { ok: false, msg: m };
    if (role === 'CADET' && regClosed_(ss)) return { ok: false, msg: 'Online registration for cadets closed after TD ' + REG_CLOSE_TD + '. Please see the DMST office.' };
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(d.EMAIL)) return { ok: false, msg: 'Invalid email address.' };
    if (pw.length < 6) return { ok: false, msg: 'Password must be at least 6 characters.' };
    if (d.CONFIRM !== true) return { ok: false, msg: 'Please tick the confirmation box.' };
    if (acct_(ss, d.SN)) return { ok: false, msg: 'This ' + (role === 'CADET' ? 'Student Number' : 'rank and last name') + ' is already registered. Please log in instead.' };
    var ex = null; if (role === 'CADET') { var pe = person_(ss, d.SN); if (pe._row && pe.ROLE === 'CADET') ex = pe; }
    if (ex) return { ok: false, msg: 'This Student Number is already registered. Please log in, or see the DMST office.' };
    if (mode && !ex) return { ok: false, msg: 'Record not found. Please verify again.' };
    if (ex && (ex['DROP TYPE'] === 'DROPPED' || ex['DROP TYPE'] === 'UNOFFICIALLY DROPPED')) return { ok: false, msg: 'Your record is marked ' + ex['DROP TYPE'] + '. Please see the DMST office if you want to come back.' };
    if (role === 'CADET' && !ex) { var twin = objs_(ss.getSheetByName('AER'), AH).filter(function (r) { return r.ROLE === 'CADET' && r['DROP TYPE'] !== 'DROPPED' && String(r['STUDENT NUMBER']).trim().toUpperCase() !== String(d.SN).toUpperCase() && dupSame_(r, { LN: d.LN, GN: d.GN, MN: d.MN, DOB: d.DOB, EMAIL: d.EMAIL }); })[0]; if (twin) return { ok: false, msg: 'You are already registered as ' + nmFmt_(twin.NAME) + ' with Student Number ' + twin['STUDENT NUMBER'] + '. Please log in with that number. If that number is wrong, see the DMST office: the Admin will fix it (do not register again).' }; } // PNC v21.2: no second record for the same person
    var cls = role === 'OFFICER' ? String(d.CLASS || '') : ''; if (role === 'OFFICER' && cls !== '1ST' && cls !== '2ND') return { ok: false, msg: 'Please choose your Cadet Officer class (1st Class or 2nd Class).' };
    var c = slotCounts_(ss, ex ? String(ex['STUDENT NUMBER']).toUpperCase() : ''), b = '', co = '', p = '', auto = false; // the cadet's own old place does not count against the limit
    if (role === 'CADET' || (role === 'OFFICER' && cls === '2ND')) {
      b = String(d.BATT || ''); co = String(d.COMPANY || ''); p = role === 'CADET' ? String(d.PLATOON || '') : '';
      if (role === 'CADET' && d.KEEP === true && ex) { var kn = normUnit_(ex.BATTALION, ex.COMPANY, ex.PLATOON); if (unitOk_(kn[0], kn[1], kn[2])) { var ks = sug_(ss, String(ex['STUDENT NUMBER']).toUpperCase(), kn, d.GENDER); b = ks.b; co = ks.co; p = ks.p; d.BATT = b; d.COMPANY = co; d.PLATOON = p; d.AUTO = false; auto = true; } else d.AUTO = true; }
      if (role === 'CADET' && !d.BATT && !d.COMPANY && !d.PLATOON) return { ok: false, msg: 'Please choose your Battalion, Company and Platoon.' };
      if (!UNITS[b] || UNITS[b].indexOf(co) < 0 || (role === 'CADET' && pltReg_(co).indexOf(p) < 0)) return { ok: false, msg: role === 'CADET' ? 'Please choose your Battalion, Company and Platoon.' : 'Please choose your Battalion and Company.' };
      if (role === 'CADET' && gWrong_(d.GENDER, co, p)) return { ok: false, msg: gMsg_(d.GENDER) + ' Please choose the ' + gPl_(d.GENDER) + ' platoon.' };
      if (role === 'CADET' && (b === 'COCC' || co === 'COCC' || p === 'COCC') && !(ex && isCocc_(ex))) return { ok: false, msg: 'COCC cannot be chosen online. Please choose a company; the Admin will move you to COCC.' };
      if (role === 'CADET' && full_(c, b, co, p, d.GENDER)) return { ok: false, full: true, msg: fullMsg_(co, p, d.GENDER) + ' Please choose another platoon.' };
    }
    if (role === 'CADET') { var rsx = regSec_(ss)[normSn_(d.SN)]; if (rsx) d.SECTION = rsx; } // the registrar's section code wins
    var a = role === 'CADET' ? ss.getSheetByName('AER') : pers_(ss), n = Math.max(a.getLastRow(), 1), reg = role === 'CADET' ? regStatus_(ss, d.SN, d.LN, d.GN, d.MN) : '';
    var MI = d.MN === 'N/A' ? '' : d.MN.charAt(0), nm = (role !== 'CADET' ? d.RANK + ' ' : '') + d.LN + ', ' + d.GN + (MI ? ' ' + MI : ''), row = {
      'NR': n, 'LN': d.LN, 'GN': d.GN, 'MN': d.MN, 'MI': MI, 'STUDENT NUMBER': d.SN, 'NAME': nm, 'COURSE': d.COURSE, 'GENDER': d.GENDER, 'DOB': d.DOB, 'CONTACT NR': d.CONTACT,
      'BENEFICIARIES': d.BNAME, 'HOME ADDRESS': d.CITY + ', ' + d.PROVINCE, 'B TYPE': d.BLOOD, 'RELIGION': d.RELIGION, 'HEIGHT': d.HEIGHT, 'PROVINCE': d.PROVINCE, 'REGISTRAR': reg,
      'BATTALION': b, 'COMPANY': co, 'PLATOON': p, '1ST SEM GRADE': d.GRADE, 'STATUS': statusText_(role, reg, ''), 'EMAIL': d.EMAIL, 'ROLE': role, 'SECTION CODE': d.SECTION,
      'BENEFICIARY CONTACT': d.BCONTACT, 'REGISTERED ON': stamp_(), 'HARD COPY': '', 'HARD COPY BY': '', 'HARD COPY ON': '', 'REQUIREMENTS': '', 'QR SENT': '', 'OFFICIAL ON': '', 'FULL NAME': fullName_(d.LN, d.GN, d.MN), 'POSITION': d.POSITION, 'RANK': role === 'CADET' ? '' : d.RANK, 'INSTRUMENT': band ? d.INSTR : '', 'INSTRUMENT ON HAND': band ? d.INSTRON : '', 'DROP TYPE': '', 'DROP REASON': '', 'DROPPED ON': '', 'DROPPED BY': '', 'COCC': role === 'CADET' && (b === 'COCC' || (ex && ex.COCC === 'YES')) ? 'YES' : '', 'CADET TYPE': ctype };
    if (ex) { a.getRange(ex._row, 1, 1, AH.length).setValues([AH.map(function (h) { return h === 'NR' ? ex.NR : (row[h] == null ? (ex[h] == null ? '' : ex[h]) : row[h]); })]); }
    else a.appendRow(AH.map(function (h) { return row[h] == null ? '' : row[h]; }));
    if (role === 'CADET') setDob_(a, ex ? ex._row : a.getLastRow(), d.DOB);
    var salt = Utilities.getUuid(), appr = role === 'CADET' ? 'YES' : 'NO'; // Training Staff and every Cadet Officer must be approved by the Admin Officer / Tactical Officer
    ss.getSheetByName('Accounts').appendRow([d.SN, salt, hash_(salt, pw), role, nm, d.EMAIL, stamp_(), '', cls, appr]);
    if (role === 'CADET') attRow_(ss, d.SN, nm, b, co, p);
    var photoOk = d.PHOTO ? !!putPhoto_(ss, d.SN, d.PHOTO) : false;
    var unitTxt = role === 'CADET' ? b + ' Battalion, ' + co + ' Company, ' + p + ' Platoon' : (role === 'OFFICER' && cls === '2ND') ? b + ' Battalion, ' + co + ' Company' : desig ? 'Designation: ' + d.POSITION : '';
    var mailed = sendRegEmail_(ss, d, nm, role, reg, unitTxt, appr === 'NO');
    return { ok: true, mode: mode, ctype: ctype, emailed: mailed, role: role, approval: appr === 'NO', auto: auto, unit: auto ? unitTxt : '', registrar: reg, photo: photoOk };
  } finally { lock.releaseLock(); }
}

// ---------- 2x2 profile photo (stored as a small JPEG in the hidden Photos tab) ----------
// Profile photos are files (folder "Profile Photos"); the small 'Photo Files' tab says which file is whose (VIE, Dec 13: faster than keeping every photo inside the 'Photos' tab).
var PHF_HEAD = ['USERNAME', 'FILE ID', 'UPDATED'];
function phIdx_(ss) { var s = sh_(ss, 'Photo Files', PHF_HEAD), m = {}; vals_(s).forEach(function (r, i) { var k = String(r[0]).toUpperCase(); if (k) m[k] = { id: String(r[1] || ''), row: i + 2 }; }); return { s: s, m: m }; }
function phFile_(ss, sn, data, I) {   // saves one photo as a file and points the index to it
  var k = String(sn).toUpperCase(), m = /^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec(String(data || '')); if (!m) return false;
  I = I || phIdx_(ss); var id = driveSub_('Profile Photos').createFile(Utilities.newBlob(Utilities.base64Decode(m[1]), 'image/jpeg', k + '.jpg')).getId(), old = I.m[k];
  if (old) { try { if (old.id) DriveApp.getFileById(old.id).setTrashed(true); } catch (e) {} I.s.getRange(old.row, 2, 1, 2).setValues([[id, stamp_()]]); old.id = id; }
  else { I.s.appendRow([k, id, stamp_()]); I.m[k] = { id: id, row: I.s.getLastRow() }; }
  return true;
}
function putPhoto_(ss, sn, data) {
  data = String(data || '');
  if (!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(data) || data.length > 49000) return false;
  phFile_(ss, sn, data);
  try { CacheService.getScriptCache().remove('P|' + String(sn).toUpperCase()); } catch (e) {} return true;
}
function removePhoto(token) {
  var w = who_(token), sn = String(w.u.sn).toUpperCase(), I = phIdx_(w.ss), x = I.m[sn];
  if (x) { try { if (x.id) DriveApp.getFileById(x.id).setTrashed(true); } catch (e) {} delRow_(I.s, x.row); }
  if (!PropertiesService.getScriptProperties().getProperty('PHOTOS_MOVED')) { var s = sh_(w.ss, 'Photos', PH_HEAD), n = s.getLastRow(); if (n > 1) { var ids = s.getRange(2, 1, n - 1, 1).getValues(); for (var i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]).toUpperCase() === sn) delRow_(s, i + 2); } }
  try { CacheService.getScriptCache().remove('P|' + sn); } catch (e) {} log_(w.ss, 'PROFILE', w.u.name, 'Profile photo removed (' + sn + ')'); return { ok: true };
}
function getPhoto_(ss, sn) {
  var key = 'P|' + String(sn).toUpperCase(), cache = CacheService.getScriptCache(), hit = null; try { hit = cache.get(key); } catch (e) {}
  if (hit != null) return hit === '-' ? '' : hit;
  var out = '', x = phIdx_(ss).m[String(sn).toUpperCase()];
  if (x && x.id) { try { out = 'data:image/jpeg;base64,' + Utilities.base64Encode(DriveApp.getFileById(x.id).getBlob().getBytes()); } catch (e) { out = ''; } }
  else if (!PropertiesService.getScriptProperties().getProperty('PHOTOS_MOVED')) {   // not moved yet: the old 'Photos' tab
    var s = ss.getSheetByName('Photos');
    if (s && s.getLastRow() >= 2) { var ids = s.getRange(2, 1, s.getLastRow() - 1, 1).getValues(); for (var i = 0; i < ids.length; i++) if (String(ids[i][0]).toUpperCase() === String(sn).toUpperCase()) { out = String(s.getRange(i + 2, 2).getValue() || ''); break; } }
  }
  try { cache.put(key, out || '-', 21600); } catch (e) {} return out;
}
// One-time move of the old 'Photos' tab to files, max photos per run. When all are moved the 'Photos' tab is emptied (header kept).
function photosToFiles_(max) {
  var ss = ss_(), s = sh_(ss, 'Photos', PH_HEAD), n = s.getLastRow(), I = phIdx_(ss), done = 0, left = 0; max = Number(max) || 120;
  var v = n > 1 ? s.getRange(2, 1, n - 1, 2).getValues() : [];
  v.forEach(function (r) { var k = String(r[0]).toUpperCase(); if (!k || !r[1] || I.m[k]) return; if (done >= max) { left++; return; } if (phFile_(ss, k, r[1], I)) done++; });
  if (!left) { if (n > 1) delRows_(s, 2, n - 1); PropertiesService.getScriptProperties().setProperty('PHOTOS_MOVED', '1'); }
  return { moved: done, left: left };
}
// Photos of the people shown in a chat thread or list (one call, only the ones asked for).
function getPhotos(token, sns) {   // a cadet sees his or her own photo, the officers and staff, and the cadets of the same platoon (a Platoon Leader: also the platoon he or she leads and the other COCC cadets)
  var w = who_(token), u = w.u, out = {}, me = normSn_(u.sn), hide = u.role === 'CADET' && !u.pend ? phHide_(w.ss, u) : null;
  (sns || []).slice(0, 40).forEach(function (x) { var k = String(x || '').toUpperCase(), n = normSn_(k); if (!k || k in out) return; out[k] = n === me || (!u.pend && !(hide && hide[n])) ? getPhoto_(w.ss, k) : ''; }); return out;
}
function phHide_(ss, u) {   // the cadets whose photo this cadet may not open
  var h = {}, cc = isCocc_(u), l = cc ? String(u['COCC LEADS'] || '').split('/').map(function (x) { return x.trim().toUpperCase(); }) : [];
  objs_(ss.getSheetByName('AER'), AH).forEach(function (r) {
    var same = u.PLATOON && r.BATTALION === u.BATTALION && r.COMPANY === u.COMPANY && r.PLATOON === u.PLATOON, led = l[0] && l[1] && r.COMPANY === l[0] && r.PLATOON === l[1];
    if (!same && !led && !(cc && isCocc_(r))) h[normSn_(r['STUDENT NUMBER'])] = 1;
  });
  return h;
}
function savePhoto(token, data) {
  var w = who_(token); if (!putPhoto_(w.ss, w.u.sn, data)) return { ok: false, msg: 'The photo is not valid or is too big. Please choose another photo.' };
  log_(w.ss, 'PROFILE', w.u.name, 'Profile photo updated (' + w.u.sn + ')'); return { ok: true };
}
// Everything the person typed in the registration form, plus the photo.

// ---------- Auto-filled forms (ROTC Registration Form + Certification, Cadet Record Card) ----------
var FORM_SETUP = ['KEY', 'VALUE'], FORM_DEF = { NCO_NAME: 'Elmerose Faith L Dulla', NCO_RANK: 'Private First Class (Inf) PA', NCO_POST: 'Admin NCO', SIG_FILE_ID: '', SEMESTER: '1st', SCHOOL_YEAR: '2026-2027', SCHOOL: 'Pamantasan ng Cabuyao', ADJUTANT: '' };
function formSet_(ss) {
  var s = sh_(ss, 'Form Setup', FORM_SETUP), o = {}; Object.keys(FORM_DEF).forEach(function (k) { o[k] = FORM_DEF[k]; });
  var v = vals_(s); if (!v.length) { Object.keys(FORM_DEF).forEach(function (k) { s.appendRow([k, FORM_DEF[k]]); }); } else v.forEach(function (r) { if (r[0] && o.hasOwnProperty(String(r[0]))) o[String(r[0])] = String(r[1] == null ? '' : r[1]); });
  return o;
}
function formSetupGet(token) { var w = adminOnly_(token); return formSet_(w.ss); }
// Website (no Google Drive): the signature picture is uploaded here and its file ID is saved as SIG_FILE_ID.
function formSigUpload(token, img) {
  var w = adminOnly_(token), m = /^data:(image\/(png|jpeg));base64,([A-Za-z0-9+\/=]+)$/.exec(String(img || '')); if (!m) return { ok: false, msg: 'The signature must be a PNG or JPG image.' };
  var bytes = Utilities.base64Decode(m[3]); if (bytes.length > 1000000) return { ok: false, msg: 'The picture is too big (1 MB at most).' };
  var id = driveSub_('Signatures').createFile(Utilities.newBlob(bytes, m[1], 'SIGNATURE-' + stamp_().replace(/[: ]/g, '') + '.' + (m[2] === 'jpeg' ? 'jpg' : 'png'))).getId();
  formSetupSave(token, { SIG_FILE_ID: id }); return { ok: true, id: id };
}
function formSetupSave(token, o) {
  var w = adminOnly_(token), s = sh_(w.ss, 'Form Setup', FORM_SETUP); formSet_(w.ss); var v = vals_(s);
  Object.keys(FORM_DEF).forEach(function (k) { if (o[k] == null) return; var val = String(o[k]).trim().slice(0, 120), f = false; v.forEach(function (r, i) { if (r[0] === k) { s.getRange(i + 2, 2).setValue(val); f = true; } }); if (!f) s.appendRow([k, val]); });
  log_(w.ss, 'CONTENT', w.u.name, 'Form setup (Admin NCO signatory) updated'); return { ok: true };
}
function sigData_(id) { if (!id) return ''; try { var b = DriveApp.getFileById(id).getBlob(); return 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()); } catch (e) { return ''; } }
function he_(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function ftIn_(h) { h = String(h || '').trim(); if (/^\d{3}(\.\d+)?$/.test(h) && +h >= 100) { var t = Math.round(+h / 2.54); return Math.floor(t / 12) + "'" + (t % 12); } return h; }
function dobTxt_(d) { return dobSheet_(d); } // forms: same style as the sheet (14 Mar 2005)

// The PNC forms (ROTC Registration Form + Certification, Cadet Record Card) are kept as PDF at the end of this file (FORM_PDF), with where each blank is;
// the browser writes the cadet's data on it (Index.html fillFormPdf). A blank the system has no data for stays a blank line, to be written by hand.
function formPdf_(which) { try { return (typeof FORM_PDF !== 'undefined' && FORM_PDF[which]) || null; } catch (e) { return null; } } // the same forms as PDF + where each blank is
function schoolShort_(s) { s = String(s || '').trim(); if (s.length <= 14) return s; var w = s.split(/\s+/).filter(Boolean); return w.length > 1 ? w.map(function (x) { return x.charAt(0); }).join('').toUpperCase() : s; } // Pamantasan ng Cabuyao -> PNC
function formFile(token, which, sn) {
  var w = who_(token), u = w.u, p = u; which = String(which || ''); var pf = formPdf_(which);
  if (['form', 'record'].indexOf(which) < 0) return { ok: false, msg: 'Unknown form.' };
  if (!pf) return { ok: false, msg: 'This form is not available online yet. Please get it from the DMST office.' };
  if (sn && String(sn).toUpperCase() !== String(u.sn).toUpperCase()) { if (!u.staff) return { ok: false, msg: 'Not allowed.' }; p = person_(w.ss, String(sn).toUpperCase()); }
  else if (u.role !== 'CADET') return { ok: false, msg: 'These forms are for cadets.' };
  if (!p || !p._row) return { ok: false, msg: 'Cadet not found.' };
  var set = formSet_(w.ss), ad = String(p['HOME ADDRESS'] || '').split(','), prov = String(p.PROVINCE || '').trim() || (ad.length > 1 ? ad[ad.length - 1].trim() : ''), city = ad.length > 1 ? ad.slice(0, -1).join(',').trim() : String(ad[0] || '').trim();
  var ph = function (x) { return mob_(x) ? '0' + mob_(x) : String(x || ''); };
  var mn = p.MN === 'N/A' ? '' : String(p.MN || ''), addr = city && prov ? city + ', ' + prov : (city || prov), tel = ph(p['CONTACT NR']), btel = ph(p['BENEFICIARY CONTACT']);
  var d = { sn: String(p['STUDENT NUMBER'] || ''), date: Utilities.formatDate(new Date(), TZ, 'MM/dd/yyyy'), ln: p.LN || '', gn: p.GN || '', mn: mn, tel: tel, tel2: tel, email: String(p.EMAIL || '').toLowerCase(),
    course: p.COURSE || '', school: schoolShort_(set.SCHOOL), rel: p.RELIGION || '', dob: dobTxt_(p.DOB), gender: p.GENDER || '', ht: ftIn_(p.HEIGHT), bt: p['B TYPE'] || '', mun: city, prov: prov,
    en: p.BENEFICIARIES || '', et: btel, cname: (String(p.GN || '') + ' ' + (mn ? mn.charAt(0) + '. ' : '') + String(p.LN || '')).toUpperCase(), college: p.COURSE || '',
    addr: addr, guard: p.BENEFICIARIES || '', gtel: btel, batt: '', co: '', plt: '' };   // the unit is left blank: it is only final when the hard copy is confirmed (first come, first served)
  var nmv = { form: 'ROTC Registration Form', record: 'Cadet Record Card' }[which] + ' - ' + (p.LN || '');
  log_(w.ss, 'FORM', u.name, 'Generated ' + nmv + (p !== u ? ' (' + d.sn + ')' : '')); return { ok: true, name: nmv, kind: 'pdf', which: which, tpl: pf.pdf, f: pf.f, d: d };
}
function getProfile(token) {
  var w = who_(token), u = w.u, cad = u.role === 'CADET';
  return { role: u.role, roleLabel: ROLES[u.role] || 'ROTC Admin / DMST', cls: u.cls, pos: u.pos, idLabel: cad ? 'Student Number' : 'Username', sn: u.sn, name: u.name, fullName: u['FULL NAME'], course: u.COURSE, gender: u.GENDER, dob: u.DOB, contact: u['CONTACT NR'], email: u.EMAIL, home: u['HOME ADDRESS'],
    blood: u['B TYPE'], religion: u.RELIGION, height: u.HEIGHT, bname: u.BENEFICIARIES, bcontact: u['BENEFICIARY CONTACT'], batt: u.BATTALION, company: u.COMPANY, unit2: String(u['UNIT 2'] || ''), platoon: u.PLATOON, squad: u.SQUAD, sqRole: u['SQUAD ROLE'] || '', instr: u.INSTRUMENT || '', instrOn: u['INSTRUMENT ON HAND'] || '', leader: u['SQUAD LEADER'] === 'YES' && !!u.SQUAD, desig: u.POSITION || '', cocc: isCocc_(u), section: u['SECTION CODE'], grade: u['1ST SEM GRADE'], status: u.STATUS, registeredOn: u['REGISTERED ON'], photo: getPhoto_(w.ss, u.sn), approved: u.approved,
    staffQr: !!u.approved && (u.role === 'STAFF' || (u.role === 'ADMIN' && EVAL_POS.indexOf(String(u.pos || '').toUpperCase()) >= 0)) };   // Training Staff (Admin NCO too), Admin Officer and Tactical Officer: QR for the Training Team attendance
}

// ---------- approvals (Admin Officer / Tactical Officer only) ----------
function listApprovals(token) {
  var w = need_(token); if (!w.u.approver) throw new Error('Only the Admin can approve accounts.');
  return objs_(w.ss.getSheetByName('Accounts'), ACC).filter(function (a) { return a.ROLE === 'STAFF' || a.ROLE === 'OFFICER' || a.ROLE === 'ADMIN'; }).map(function (a) {
    var p = a.ROLE === 'ADMIN' ? { _row: 0 } : person_(w.ss, a.USERNAME); return { sn: a.USERNAME, name: a.NAME, role: a.ROLE, cls: a.CLASS, pos: a.ROLE === 'ADMIN' ? admPos_(w.ss, a.USERNAME) : '', approved: String(a.APPROVED).toUpperCase() === 'YES', desig: a.ROLE === 'ADMIN' ? '' : String(p.POSITION || ''), batt: p.BATTALION || '', company: p.COMPANY || '', unit2: String(p['UNIT 2'] || ''), unit: a.ROLE === 'STAFF' ? (p.COMPANY ? p.BATTALION + ' / ' + p.COMPANY + ' Company' : 'All companies') + (p.POSITION ? ' | ' + p.POSITION : '') : (a.ROLE === 'OFFICER' && a.CLASS === '1ST') ? (p.POSITION || '') : (p.COMPANY ? p.BATTALION + ' / ' + p.COMPANY + (String(p['UNIT 2'] || '').indexOf('|') > 0 ? ' + ' + String(p['UNIT 2']).replace('|', ' / ') : '') : ''), email: a.EMAIL, recEdit: a.ROLE === 'STAFF' && String(a.APPROVED).toUpperCase() === 'YES' && isAdminNcoPos_(p.POSITION) };
  });
}
// Email to a Cadet Officer / Training Staff when the Admin approves the account.
function approvedMail_(a) {
  if (!a || !a.EMAIL) return; try { var url = portalUrl_(); mailOrQueue_({ to: a.EMAIL, name: UNIT, subject: UNIT + ': Your account was approved', htmlBody: mailShell_(a.NAME, '<p>Good news! Your <b>' + (a.ROLE === 'STAFF' ? 'Training Staff' : 'Cadet Officer' + (a.CLASS ? ' (' + a.CLASS + ' Class)' : '')) + '</b> account was <b>approved</b> by the Admin.</p><p>You can now log in with your username <b>' + esc_(a.USERNAME) + '</b> and the password you chose when you registered.' + (url ? ' <a href="' + url + '">Open the portal</a>' : '') + '</p><p>If you forgot your password, use <b>Forgot password</b> on the log in page.</p>') }); } catch (em) {}
}
// Users & Roles: delete a Training Staff / Cadet Officer account (Admin only). The login is removed and so is the PERSONNEL record (a record in AER, the cadets' list, is kept).
// A copy (without the password) is kept in the Deleted Accounts tab. Admin accounts, and Admin NCO rows, come from the Admins tab: delete them there.
var DEL_HEAD = ['DELETED ON', 'DELETED BY', 'USERNAME', 'NAME', 'ROLE', 'EMAIL', 'ACCOUNT', 'RECORD'];
// ---------- PNC v21.2: duplicate cadet records (the same person registered twice, with two Student Numbers) ----------
function dupKey_(ln, gn) { var f = function (x) { return String(x || '').toUpperCase().replace(/Ñ/g, 'N').replace(/[^A-Z ]/g, ' ').replace(/\s+/g, ' ').trim(); }; return f(ln) + '|' + f(gn); }
function dupSame_(a, b) { // same last and first name, and the same middle name, birthday or email: the same person
  if (dupKey_(a.LN, a.GN) !== dupKey_(b.LN, b.GN) || dupKey_(a.LN, a.GN) === '|') return false;
  var mn = function (x) { return String(x || '').toUpperCase().replace(/[^A-Z]/g, ''); }, db = function (x) { try { return dobNorm_(x); } catch (e) { return String(x || ''); } };
  return (mn(a.MN) && mn(a.MN) === mn(b.MN)) || (db(a.DOB) && db(a.DOB) === db(b.DOB)) || (String(a.EMAIL || '').trim() && String(a.EMAIL).trim().toLowerCase() === String(b.EMAIL || '').trim().toLowerCase());
}
// Admin: the groups of cadet records with the same last and first name (a group can still be two different people: the Admin decides)
function dupCadets(token) {
  var w = need_(token); if (!w.u.approver) return { ok: false, msg: 'Admin only.' };
  var att = {}; vals_(w.ss.getSheetByName('ATTENDANCE')).forEach(function (r) { var n = 0; for (var i = 5; i < 20; i++) if (/^[PLM]$/.test(String(r[i]))) n++; att[String(r[0]).toUpperCase()] = n; });
  var acc = {}; vals_(w.ss.getSheetByName('Accounts')).forEach(function (r) { acc[String(r[0]).toUpperCase()] = 1; });
  var g = {}; objs_(w.ss.getSheetByName('AER'), AH).forEach(function (r) { if (r.ROLE !== 'CADET' || !String(r['STUDENT NUMBER']).trim()) return; var k = dupKey_(r.LN, r.GN); if (k === '|') return; (g[k] = g[k] || []).push(r); });
  var out = Object.keys(g).filter(function (k) { return g[k].length > 1; }).sort().map(function (k) {
    var L = g[k];
    return { key: k, same: L.some(function (a, i) { return L.some(function (b, j) { return j > i && dupSame_(a, b); }); }), list: L.map(function (r) { var sn = String(r['STUDENT NUMBER']).toUpperCase(); return { sn: sn, name: r.NAME, mn: r.MN, dob: String(r.DOB || ''), email: r.EMAIL, status: r['DROP TYPE'] ? 'DROPPED' : r.STATUS, unit: [r.BATTALION, r.COMPANY, r.PLATOON].filter(String).join(' / '), registeredOn: String(r['REGISTERED ON'] || ''), hardCopy: String(r['HARD COPY'] || ''), att: att[sn] || 0, account: !!acc[sn] }; }) };
  });
  return { ok: true, groups: out };
}
// Admin: keep one record and fold the wrong one into it. Everything recorded under the wrong Student Number (attendance, time-in / out, merits / demerits, quizzes / exams,
// special attendance, inquiries, Voice of Cadets, weekday reports, scans) moves to the kept one; then the wrong record and its account are removed (a copy goes to the Deleted Accounts tab).
function mergeDupCadet(token, wrongSn, keepSn) {
  var w = need_(token); if (!w.u.approver) return { ok: false, msg: 'Admin only.' };
  wrongSn = String(wrongSn || '').trim().toUpperCase(); keepSn = String(keepSn || '').trim().toUpperCase();
  if (!wrongSn || !keepSn || wrongSn === keepSn) return { ok: false, msg: 'Choose the record to keep and the one to remove.' };
  return locked_(function () {
    var ss = w.ss, a = ss.getSheetByName('AER'), A = objs_(a, AH), W = A.filter(function (r) { return r.ROLE === 'CADET' && String(r['STUDENT NUMBER']).trim().toUpperCase() === wrongSn; })[0], K = A.filter(function (r) { return r.ROLE === 'CADET' && String(r['STUDENT NUMBER']).trim().toUpperCase() === keepSn; })[0];
    if (!W || !K) return { ok: false, msg: 'Record not found. Press Check again.' };
    if (dupKey_(W.LN, W.GN) !== dupKey_(K.LN, K.GN)) return { ok: false, msg: 'The two records do not have the same last and first name.' };
    var moved = [];
    // 1. the enrollment progress: when only the wrong record has its hard copy / slot, it goes to the kept one
    var kActive = K.STATUS === 'ACTIVE' || !!String(K['HARD COPY'] || ''), wActive = W.STATUS === 'ACTIVE' || !!String(W['HARD COPY'] || '');
    if (!kActive && wActive) {
      ['BATTALION', 'COMPANY', 'PLATOON', 'STATUS', 'HARD COPY', 'HARD COPY BY', 'HARD COPY ON', 'REQUIREMENTS', 'OFFICIAL ON', 'SQUAD', 'SQUAD LEADER', 'SQUAD ROLE', 'SQUAD LOCKED', 'PLATOON LEADER'].forEach(function (h) { if (AH.indexOf(h) >= 0) setv_(a, K._row, AH, h, W[h] == null ? '' : W[h]); });
      setv_(a, K._row, AH, 'QR SENT', ''); moved.push('hard copy and unit');
    }
    // 2. ATTENDANCE: one row per cadet. TD marks of the wrong row fill the empty TDs of the kept row.
    var at = ss.getSheetByName('ATTENDANCE'), av = vals_(at), wi = -1, ki = -1;
    av.forEach(function (r, i) { var s = String(r[0]).trim().toUpperCase(); if (s === wrongSn) wi = i; else if (s === keepSn) ki = i; });
    if (wi >= 0) {
      if (ki >= 0) { var kr = av[ki].slice(), n = 0; for (var c = 5; c < 20; c++) if (!String(kr[c]) && String(av[wi][c])) { kr[c] = av[wi][c]; n++; } if (n) at.getRange(ki + 2, 1, 1, kr.length).setValues([kr]); if (n) moved.push(n + ' TD mark(s)'); delRow_(at, wi + 2); }
      else { at.getRange(wi + 2, 1).setValue(keepSn); moved.push('attendance row'); }
    }
    var K2 = person_(ss, keepSn); if (K2 && K2._row) { var av2 = vals_(at); for (var q = 0; q < av2.length; q++) if (String(av2[q][0]).trim().toUpperCase() === keepSn) { at.getRange(q + 2, 2, 1, 4).setValues([[K2.NAME, K2.BATTALION, K2.COMPANY, K2.PLATOON]]); break; } }   // the attendance list follows the kept unit
    // 3. the logs: the Student Number column is changed from the wrong one to the kept one
    ['Time In-Out', 'Special Attendance', 'APTITUDE LOG', 'QUIZ-EXAM LOG', 'Confirmations', 'Voice', 'Inquiries', 'Weekday Reports', 'Scan Log', 'Lecture Attendance', 'Makeup'].forEach(function (nm) {
      var s = ss.getSheetByName(nm); if (!s || s.getLastRow() < 2) return;
      var hd = s.getRange(1, 1, 1, s.getLastColumn()).getValues()[0].map(function (x) { return String(x).trim().toUpperCase(); }), c = hd.indexOf('STUDENT NUMBER'); if (c < 0) return;
      var col = s.getRange(2, c + 1, s.getLastRow() - 1, 1).getValues(), n = 0;
      col.forEach(function (r) { if (String(r[0]).trim().toUpperCase() === wrongSn) { r[0] = keepSn; n++; } });
      if (n) { s.getRange(2, c + 1, col.length, 1).setValues(col); moved.push(nm + ' ' + n); }
    });
    // 4. GRADES (one row per cadet, filled again by the portal): the wrong row is removed
    var gr = ss.getSheetByName('GRADES'); if (gr && gr.getLastRow() > 1) { var gv = gr.getRange(2, 1, gr.getLastRow() - 1, 1).getValues(); for (var gi = gv.length - 1; gi >= 0; gi--) if (String(gv[gi][0]).trim().toUpperCase() === wrongSn) delRow_(gr, gi + 2); }
    // 5. the account: kept as it is when the kept record has one; otherwise the wrong account is moved to the kept Student Number (same password)
    var ac = ss.getSheetByName('Accounts'), wa = acct_(ss, wrongSn), ka = acct_(ss, keepSn), accMsg = '';
    if (wa && !ka) { ac.getRange(wa._row, 1).setValue(keepSn); accMsg = 'The account (password) of ' + wrongSn + ' now logs in with ' + keepSn + '.'; }
    // 6. a copy of the wrong record, then it is removed
    var rec = {}; AH.forEach(function (h) { if (W[h] !== '' && W[h] != null) rec[h] = String(W[h]); });
    var accj = {}; if (wa && ka) ACC.forEach(function (h) { if (h !== 'SALT' && h !== 'HASH') accj[h] = wa[h] == null ? '' : String(wa[h]); });
    sh_(ss, 'Deleted Accounts', DEL_HEAD).appendRow([stamp_(), w.u.name, mqTxt_(wrongSn), mqTxt_(W.NAME), 'CADET (duplicate of ' + keepSn + ')', mqTxt_(String(W.EMAIL || '')), JSON.stringify(accj).slice(0, 49000), JSON.stringify(rec).slice(0, 49000)]);
    if (wa && ka) delRow_(ac, wa._row);
    delRow_(a, W._row);
    try { var hc = CacheService.getScriptCache(); hc.removeAll(['PR|' + normSn_(wrongSn), 'PR|' + normSn_(keepSn)]); } catch (e) {}
    log_(ss, 'APPROVAL', w.u.name, 'Duplicate record ' + wrongSn + ' (' + W.NAME + ') merged into ' + keepSn + (moved.length ? ': moved ' + moved.join(', ') : '') + '. A copy is in the Deleted Accounts tab.');
    return { ok: true, msg: nmFmt_(W.NAME) + ': ' + wrongSn + ' was merged into ' + keepSn + '.' + (moved.length ? ' Moved: ' + moved.join(', ') + '.' : '') + (accMsg ? ' ' + accMsg : ''), moved: moved };
  });
}
function deleteUser(token, sn) {
  var w = need_(token); if (!w.u.approver) return { ok: false, msg: 'Only the Admin can delete accounts.' };
  var key = userKey_(sn), a = acct_(w.ss, key); if (!a) return { ok: false, msg: 'Account not found.' };
  if (a.ROLE === 'ADMIN') return { ok: false, msg: 'Admin accounts come from the Admins tab. Delete the row there.' };
  if (a.ROLE === 'CADET') return { ok: false, msg: 'Cadet accounts are not deleted here.' };
  if (userKey_(a.USERNAME) === userKey_(w.u.sn)) return { ok: false, msg: 'You cannot delete your own account.' };
  var ad = w.ss.getSheetByName('Admins'); if (ad && ad.getLastRow() > 1 && ad.getRange(2, 1, ad.getLastRow() - 1, 1).getValues().some(function (r) { return userKey_(r[0]) === key; })) return { ok: false, msg: nmFmt_(a.NAME) + ' is in the Admins tab (Admin NCO). Delete the row in the Admins tab first, or the account comes back at the next log in.' };
  return locked_(function () {
    var ac = w.ss.getSheetByName('Accounts'), a2 = acct_(w.ss, key); if (!a2) return { ok: false, msg: 'Account not found.' };
    var p = person_(w.ss, String(a2.USERNAME).toUpperCase()), acc = {}; ACC.forEach(function (h) { if (h !== 'SALT' && h !== 'HASH') acc[h] = a2[h] == null ? '' : String(a2[h]); });
    var rec = {}; if (p && p._row) AH.forEach(function (h) { if (p[h] !== '' && p[h] != null) rec[h] = String(p[h]); });
    sh_(w.ss, 'Deleted Accounts', DEL_HEAD).appendRow([stamp_(), w.u.name, mqTxt_(String(a2.USERNAME)), mqTxt_(a2.NAME), a2.ROLE, mqTxt_(a2.EMAIL), JSON.stringify(acc).slice(0, 49000), JSON.stringify(rec).slice(0, 49000)]);
    var removedRec = false; if (p && p._row && p._sheet === 'PERSONNEL') { pers_(w.ss).deleteRow(p._row); removedRec = true; }
    ac.deleteRow(a2._row);
    log_(w.ss, 'APPROVAL', w.u.name, 'Deleted the account of ' + a2.NAME + ' (' + a2.USERNAME + ', ' + a2.ROLE + ')' + (removedRec ? ' and the PERSONNEL record' : '') + '; a copy is in the Deleted Accounts tab');
    return { ok: true, msg: a2.NAME + ' was deleted.' };
  });
}
function setApproval(token, sn, yes) {
  inChargeReset_();
  var w = need_(token); if (!w.u.approver) return { ok: false, msg: 'Only the Admin can approve accounts.' };
  var a = acct_(w.ss, sn); if (!a || (a.ROLE !== 'STAFF' && a.ROLE !== 'OFFICER')) return { ok: false, msg: 'Account not found.' };
  if (a.USERNAME === w.u.sn && !yes) return { ok: false, msg: 'You cannot remove your own approval.' };
  w.ss.getSheetByName('Accounts').getRange(a._row, ci_(ACC, 'APPROVED')).setValue(yes ? 'YES' : 'NO'); log_(w.ss, 'APPROVAL', w.u.name, (yes ? 'Approved ' : 'Removed approval of ') + a.NAME + ' (' + a.USERNAME + ')');
  if (yes && String(a.APPROVED).toUpperCase() !== 'YES') approvedMail_(a);
  return { ok: true };
}

// Admin: delete a Cadet Officer / Training Staff account (the login in Accounts and the record in PERSONNEL). Admin accounts are managed in the Admins tab. The old attendance, tasks and logs stay.
function firstSlot_(c, gender) { // first company of the 1st Battalion with room in the cadet's platoon (1ST = male, 2ND = female)
  var groups = [gPls_(gender)];
  for (var g = 0; g < groups.length; g++) for (var i = 0; i < UNITS['1ST'].length; i++) { var co = UNITS['1ST'][i]; if (co === 'HQ' || co === 'COCC') continue; for (var j = 0; j < groups[g].length; j++) if (!full_(c, '1ST', co, groups[g][j])) return [co, groups[g][j]]; }
  return null;
}
function slotAny_(c, gender) { // first company (1st Battalion first, then the 2nd) with a free place in the cadet's platoon: 1ST = male, 2ND = female
  var pls = gPls_(gender), bs = ['1ST', '2ND'];
  for (var b = 0; b < bs.length; b++) for (var i = 0; i < UNITS[bs[b]].length; i++) { var co = UNITS[bs[b]][i]; if (co === 'HQ' || co === 'COCC') continue; for (var j = 0; j < pls.length; j++) if (!full_(c, bs[b], co, pls[j], '')) return [bs[b], co, pls[j]]; }
  return null;
}
// First to submit the hard copy gets the place (SLOT_BY 'HARDCOPY'). When a hard copy is confirmed and the platoon is already full of cadets who were confirmed before, the cadet gets the first free place.
// HQ platoons with a limit (Medic, Military Police, Media, Technical, Band, Usherettes 5 + 5, Cyber 37) follow the same rule. Returns { from, to } when the cadet was moved.
// ---------- Places by hard copy order (SLOT_ORDER) ----------
// A line-company cadet (not HQ / COCC, squad not locked by hand) whose hard copy is confirmed gets the first free place in this order:
// 1st Battalion ALPHA, BRAVO, CHARLIE, DELTA, then 2nd Battalion ECHO to INDIA; 1ST platoon = male, 2ND platoon = female (slotAny_).
function orderLine_(r) { return r.ROLE === 'CADET' && !r['DROP TYPE'] && r.COMPANY !== 'HQ' && r.COMPANY !== 'COCC' && r['SQUAD LOCKED'] !== 'YES'; }
function orderPlace_(ss, row) {
  var a = ss.getSheetByName('AER'), r = obj_(AH, a.getRange(row, 1, 1, AH.length).getValues()[0], row);
  if (!SLOT_ORDER || !orderLine_(r)) return false;
  var g = String(r.GENDER || '').toUpperCase(), c = slotCounts_(ss, String(r['STUDENT NUMBER']).toUpperCase()), to = slotAny_(c, g);
  if (!to) { log_(ss, 'UNIT', 'SYSTEM', r.NAME + ' (' + r['STUDENT NUMBER'] + '): no free place in the line companies, stays in ' + unitTxt_(r.BATTALION, r.COMPANY, r.PLATOON)); return false; }
  if (to[0] === r.BATTALION && to[1] === r.COMPANY && to[2] === r.PLATOON) return false;
  var from = unitTxt_(r.BATTALION, r.COMPANY, r.PLATOON), why = 'places are given in the order the hard copies were submitted (ALPHA first)';
  setv_(a, row, AH, 'BATTALION', to[0]); setv_(a, row, AH, 'COMPANY', to[1]); setv_(a, row, AH, 'PLATOON', to[2]); setv_(a, row, AH, 'MOVED FROM', from);
  ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].forEach(function (h) { setv_(a, row, AH, h, ''); });
  setAttUnit_(ss, r['STUDENT NUMBER'], to[0], to[1], to[2]); log_(ss, 'UNIT', 'SYSTEM', r.NAME + ' (' + r['STUDENT NUMBER'] + ') placed in ' + unitTxt_(to[0], to[1], to[2]) + ' (was ' + from + '; ' + why + ')');
  if (r['QR SENT']) { unitMovedMail_(r, from, unitTxt_(to[0], to[1], to[2]), 'because ' + why); unitSeen_(ss, [[r['STUDENT NUMBER'], to[0], to[1], to[2]]]); }
  return { from: from, to: unitTxt_(to[0], to[1], to[2]), why: why };
}
// Re-arrange every confirmed line-company cadet by hard copy order (earliest first gets ALPHA). dry = true: only lists who would move.
// HQ, COCC, dropped cadets and squads locked by hand keep their place (and count first). Moved cadets lose their squad (a new platoon) and get one email (sent by the Mail Queue).
function rearrangeByHardCopy_(ss, dry) {
  var a = ss.getSheetByName('AER'), n = a.getLastRow() - 1; if (n < 1) return { moved: 0, list: [] };
  var v = a.getRange(2, 1, n, AH.length).getValues(), I = function (h) { return ci_(AH, h) - 1; }, U = function (x) { return String(x == null ? '' : x).trim().toUpperCase(); };
  var accs = acctSet_(ss), c = { co: {}, pl: {}, g: {} }, mov = [], list = [], att = {}, mails = [], stuck = 0;
  var holds = function (r) { return r[I('ROLE')] === 'CADET' && !r[I('DROP TYPE')] && !!accs[U(r[I('STUDENT NUMBER')])] && (r[I('STATUS')] === 'ACTIVE' || r[I('HARD COPY')] === 'SUBMITTED'); };
  var line = function (r) { return r[I('COMPANY')] !== 'HQ' && r[I('COMPANY')] !== 'COCC' && r[I('SQUAD LOCKED')] !== 'YES'; };
  v.forEach(function (r, i) { if (!holds(r)) return; if (line(r)) mov.push(i); else bump_(c, r[I('BATTALION')], r[I('COMPANY')], r[I('PLATOON')], U(r[I('GENDER')])); });
  var when = function (i) { var r = v[i]; return (tsx_(r[I('HARD COPY ON')]) || tsx_(r[I('OFFICIAL ON')]) || '9999') + '|' + (tsx_(r[I('REGISTERED ON')]) || '9999'); };
  mov.sort(function (x, y) { var p1 = when(x), p2 = when(y); return p1 < p2 ? -1 : p1 > p2 ? 1 : x - y; });
  mov.forEach(function (i) {
    var r = v[i], g = U(r[I('GENDER')]), to = slotAny_(c, g), b0 = r[I('BATTALION')], co0 = r[I('COMPANY')], p0 = r[I('PLATOON')];
    if (!to) { stuck++; bump_(c, b0, co0, p0, g); return; }
    bump_(c, to[0], to[1], to[2], g);
    if (to[0] === b0 && to[1] === co0 && to[2] === p0) return;
    var from = unitTxt_(b0, co0, p0), toTxt = unitTxt_(to[0], to[1], to[2]);
    list.push({ sn: String(r[I('STUDENT NUMBER')]), name: r[I('NAME')], from: b0 + ' / ' + co0 + ' / ' + p0, to: to.join(' / '), hc: String(tsx_(r[I('HARD COPY ON')]) || '') });
    if (dry) return;
    r[I('BATTALION')] = to[0]; r[I('COMPANY')] = to[1]; r[I('PLATOON')] = to[2]; r[I('MOVED FROM')] = from;
    ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].forEach(function (h) { r[I(h)] = ''; });
    att[U(r[I('STUDENT NUMBER')])] = to;
    if (r[I('QR SENT')]) mails.push({ EMAIL: r[I('EMAIL')], NAME: r[I('NAME')], from: from, to: toTxt, u: [r[I('STUDENT NUMBER')], to[0], to[1], to[2]] });
  });
  if (!dry && list.length) {
    saveAerCols_(a, v, ['BATTALION', 'COMPANY', 'PLATOON', 'MOVED FROM', 'SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED']); setAttUnits_(ss, att);
    log_(ss, 'UNIT', ACTOR_ || 'SYSTEM', list.length + ' cadet(s) re-arranged by hard copy order (ALPHA first)');
    MQ_FORCE_ = true; try { mails.forEach(function (m) { unitMovedMail_(m, m.from, m.to, 'because places are now given in the order the hard copies were submitted (ALPHA first)'); }); } finally { MQ_FORCE_ = false; }   // many emails: they wait in the Mail Queue and the hourly job sends them
    unitSeen_(ss, mails.map(function (m) { return m.u; }));
    try { slotsReport_(ss); } catch (e1) {}
  }
  return { moved: list.length, list: list.slice(0, 400), stuck: stuck, mails: mails.length };
}
// Admin / Admin NCO: preview (apply = false) or do (apply = true) the re-arrangement.
function slotRearrange(token, apply) {
  var w = need_(token); if (!(w.u.admin || adminNco_(w.u))) return { ok: false, msg: 'Only the Admin and the Admin NCO can re-arrange the places.' };
  if (!apply) { RC_ = {}; try { var d = rearrangeByHardCopy_(w.ss, true); d.ok = true; return d; } finally { RC_ = null; } }
  return locked_(function () { var r = rearrangeByHardCopy_(w.ss, false); r.ok = true; return r; }, 60000);
}
function settleSlot_(ss, row) {
  if (SLOT_BY === 'REGISTER') return false; // the place was given at registration (an over-full platoon is fixed by balanceSlots_, a wrong platoon by genderPlatoons_)
  var a = ss.getSheetByName('AER'), r = obj_(AH, a.getRange(row, 1, 1, AH.length).getValues()[0], row), g = String(r.GENDER || '').toUpperCase();
  if (r.ROLE !== 'CADET' || r['DROP TYPE'] || r.COMPANY === 'COCC') return false;
  var wrong = gWrong_(g, r.COMPANY, r.PLATOON);   // 1ST = male, 2ND = female
  if (!wrong && (r['SQUAD LOCKED'] === 'YES' || !capOf_(r.COMPANY, r.PLATOON))) return false;
  var cc = slotCounts_(ss, String(r['STUDENT NUMBER']).toUpperCase()), want = wrong ? gPl_(g) : r.PLATOON, to = null;
  if (!full_(cc, r.BATTALION, r.COMPANY, want, g)) { if (!wrong) return false; to = [r.BATTALION, r.COMPANY, want]; } else to = slotAny_(cc, g);
  if (!to) { log_(ss, 'UNIT', 'SYSTEM', r.NAME + ' (' + r['STUDENT NUMBER'] + '): ' + unitTxt_(r.BATTALION, r.COMPANY, want) + ' is full and no other platoon has a free place'); return false; }
  var from = unitTxt_(r.BATTALION, r.COMPANY, r.PLATOON), why = wrong ? 'the 1ST platoon is for male cadets and the 2ND platoon for female cadets' + (to[1] !== r.COMPANY ? ', and that platoon of the company was already full' : '') : 'the platoon was already full of cadets who were confirmed first';
  setv_(a, row, AH, 'BATTALION', to[0]); setv_(a, row, AH, 'COMPANY', to[1]); setv_(a, row, AH, 'PLATOON', to[2]); setv_(a, row, AH, 'MOVED FROM', from);
  ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].concat(wrong ? ['SQUAD LOCKED'] : []).forEach(function (h) { setv_(a, row, AH, h, ''); });
  setAttUnit_(ss, r['STUDENT NUMBER'], to[0], to[1], to[2]); log_(ss, 'UNIT', 'SYSTEM', r.NAME + ' (' + r['STUDENT NUMBER'] + ') moved from ' + from + ' to ' + unitTxt_(to[0], to[1], to[2]) + ' (' + why + ')');
  if (r['QR SENT']) { unitMovedMail_(r, from, unitTxt_(to[0], to[1], to[2]), 'because ' + why); unitSeen_(ss, [[r['STUDENT NUMBER'], to[0], to[1], to[2]]]); }
  return { from: from, to: unitTxt_(to[0], to[1], to[2]), why: why };
}
// Platoons that are over the limit: the first ones to be confirmed (SLOT_BY 'HARDCOPY') or to register (SLOT_BY 'REGISTER') keep the place, the latest ones go to a free place. One pass over the sheet.
function balanceSlots_(ss) {
  var a = ss.getSheetByName('AER'), n = a.getLastRow() - 1; if (n < 1) return 0;
  var v = a.getRange(2, 1, n, AH.length).getValues(), I = function (h) { return ci_(AH, h) - 1; }, U = function (x) { return String(x == null ? '' : x).trim().toUpperCase(); };
  var reg = SLOT_BY === 'REGISTER', accs = acctSet_(ss), c = slotCounts_(ss, ''), by = {}, att = {}, k = 0, mails = [];
  v.forEach(function (r, i) {
    if (r[I('ROLE')] !== 'CADET' || r[I('DROP TYPE')] || !accs[U(r[I('STUDENT NUMBER')])]) return;
    var b = r[I('BATTALION')], co = r[I('COMPANY')], p = r[I('PLATOON')]; if (!capOf_(co, p)) return;   // COCC and Office Personnel have no limit
    if (!reg && !(r[I('STATUS')] === 'ACTIVE' || r[I('HARD COPY')] === 'SUBMITTED')) return;          // HARDCOPY: only confirmed / active cadets hold a place
    var key = b + '|' + co + '|' + p + (co === 'HQ' && p === 'USHERETTES' ? '|' + U(r[I('GENDER')]) : '');
    (by[key] = by[key] || []).push(i);
  });
  var when = function (x) { return tsx_(reg ? v[x][I('REGISTERED ON')] : (v[x][I('HARD COPY ON')] || v[x][I('OFFICIAL ON')])) || '9999'; };
  Object.keys(by).forEach(function (key) {
    var pp = key.split('|'), ush = pp.length > 3, cap = ush ? USH_EACH : capOf_(pp[1], pp[2]), unitKey = pp.slice(0, 3).join('|'), cnt = function () { return ush ? (c.g[key] || 0) : (c.pl[unitKey] || 0); };
    if (cnt() <= cap) return;
    var L = by[key].sort(function (x, y) { var p1 = when(x), p2 = when(y); return p1 < p2 ? -1 : p1 > p2 ? 1 : x - y; });
    for (var q = L.length - 1; q >= 0 && cnt() > cap; q--) {   // the latest to be confirmed (or to register) leave first
      var r = v[L[q]]; if (r[I('SQUAD LOCKED')] === 'YES') continue;
      var g = U(r[I('GENDER')]), to = slotAny_(c, g); if (!to || (to[0] + '|' + to[1] + '|' + to[2]) === unitKey) continue;
      var b0 = r[I('BATTALION')], co0 = r[I('COMPANY')], p0 = r[I('PLATOON')], from = unitTxt_(b0, co0, p0), k0 = b0 + '|' + co0 + '|' + p0;
      c.pl[k0] = (c.pl[k0] || 1) - 1; c.co[b0 + '|' + co0] = (c.co[b0 + '|' + co0] || 1) - 1; c.g[k0 + '|' + g] = (c.g[k0 + '|' + g] || 1) - 1; bump_(c, to[0], to[1], to[2], g);
      r[I('BATTALION')] = to[0]; r[I('COMPANY')] = to[1]; r[I('PLATOON')] = to[2]; r[I('MOVED FROM')] = from;
      ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].forEach(function (h) { r[I(h)] = ''; });
      att[U(r[I('STUDENT NUMBER')])] = to; k++;
      if (r[I('QR SENT')]) mails.push({ EMAIL: r[I('EMAIL')], NAME: r[I('NAME')], from: from, to: unitTxt_(to[0], to[1], to[2]), u: [r[I('STUDENT NUMBER')], to[0], to[1], to[2]] });
    }
  });
  if (k) { saveAerCols_(a, v, ['BATTALION', 'COMPANY', 'PLATOON', 'MOVED FROM', 'SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED']); setAttUnits_(ss, att); log_(ss, 'UNIT', 'SYSTEM', k + ' cadet(s) who ' + (reg ? 'registered' : 'were confirmed') + ' last moved out of over-full platoons to free places'); mails.forEach(function (m) { unitMovedMail_(m, m.from, m.to, 'because your platoon was already full'); }); unitSeen_(ss, mails.map(function (m) { return m.u; })); }
  return k;
}
// An automatic move already emailed the cadet: remember the new unit in 'Unit Seen' so the hourly check (unitChangeMail_) does not email the same change a second time.
function unitSeen_(ss, list) { // list: [[student number, battalion, company, platoon], ...]
  if (!list || !list.length) return; var s = sh_(ss, 'Unit Seen', ['SN', 'BATTALION', 'COMPANY', 'PLATOON', 'SQUAD', 'SEEN ON']), idx = {}, add = [];
  vals_(s).forEach(function (r, i) { idx[String(r[0]).toUpperCase()] = i + 2; });
  list.forEach(function (x) { var sn = String(x[0]).toUpperCase(), line = [sn, x[1], x[2], x[3], '', stamp_()]; if (idx[sn]) s.getRange(idx[sn], 1, 1, 6).setValues([line]); else { add.push(line); idx[sn] = -1; } });
  if (add.length) s.getRange(s.getLastRow() + 1, 1, add.length, 6).setValues(add);
}
function unitMovedMail_(r, from, to, why) {
  if (!r.EMAIL) return; try { mailOrQueue_({ to: r.EMAIL, name: UNIT, subject: UNIT + ': Your unit assignment was updated', htmlBody: mailShell_(r.NAME, '<p>Your unit assignment was updated' + (why ? ' ' + why : '') + '.</p><p><b>Before:</b> ' + esc_(from) + '<br><b>Now:</b> ' + esc_(to) + '</p><p>Your attendance QR code is the same. Please report to your new unit on the next Training Day.</p>') }); } catch (e) {}
}
function unitTxt_(b, co, p) { return b + ' Battalion, ' + co + ' Company, ' + p + ' Platoon'; }
function moveToFirst_(ss, row, atHc) {
  // A 2nd Battalion cadet who passed the hard copy moves to a free place of the 1st Battalion (a place nobody chose). Everybody else keeps the unit chosen at registration.
  var a = ss.getSheetByName('AER'), r = obj_(AH, a.getRange(row, 1, 1, AH.length).getValues()[0], row);
  if (r.ROLE !== 'CADET' || r['DROP TYPE'] || r.BATTALION !== '2ND' || r.COMPANY === 'HQ' || r.COMPANY === 'COCC' || r['SQUAD LOCKED'] === 'YES') return false;
  if (!(atHc || r.STATUS === 'ACTIVE' || r['HARD COPY'] === 'SUBMITTED')) return false;
  var cc = counts_(ss, String(r['STUDENT NUMBER']).toUpperCase(), true), to = firstSlot_(cc, r.GENDER); if (!to) return false;
  var from = unitTxt_(r.BATTALION, r.COMPANY, r.PLATOON);
  setv_(a, row, AH, 'BATTALION', '1ST'); setv_(a, row, AH, 'COMPANY', to[0]); setv_(a, row, AH, 'PLATOON', to[1]); setv_(a, row, AH, 'MOVED FROM', from);
  ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].forEach(function (h) { setv_(a, row, AH, h, ''); });
  setAttUnit_(ss, r['STUDENT NUMBER'], '1ST', to[0], to[1]); log_(ss, 'UNIT', 'SYSTEM', r.NAME + ' (' + r['STUDENT NUMBER'] + ') moved from ' + from + ' to ' + unitTxt_('1ST', to[0], to[1]) + ' (free place in the 1st Battalion)');
  if (r['QR SENT']) { unitMovedMail_(r, from, unitTxt_('1ST', to[0], to[1]), 'because a place was free in the 1st Battalion'); unitSeen_(ss, [[r['STUDENT NUMBER'], '1ST', to[0], to[1]]]); }
  return true;
}
function setRow_(a, row, head, o) { var rg = a.getRange(row, 1, 1, head.length), v = rg.getValues()[0]; Object.keys(o).forEach(function (k) { var i = ci_(head, k); if (i > 0) v[i - 1] = o[k]; }); rg.setValues([v]); }
// Moves every ACTIVE 2nd Battalion cadet (earliest first) into the 1st Battalion while there is room. Runs automatically (no button).
function setAttUnits_(ss, mp) { // mp: Student Number -> [battalion, company, platoon]
  var t = ss.getSheetByName('ATTENDANCE'); if (!t || t.getLastRow() < 2) return;
  var n = t.getLastRow() - 1, v = t.getRange(2, 1, n, 5).getValues(), ch = false;
  v.forEach(function (r) { var k = String(r[0]).toUpperCase(); if (mp[k]) { r[2] = mp[k][0]; r[3] = mp[k][1]; r[4] = mp[k][2]; ch = true; } });
  if (ch) t.getRange(2, 3, n, 3).setValues(v.map(function (r) { return [r[2], r[3], r[4]]; }));
}
function saveAerCols_(a, v, heads) { heads.forEach(function (h) { var c = ci_(AH, h); a.getRange(2, c, v.length, 1).setValues(v.map(function (r) { return [r[c - 1]]; })); }); }
// Puts every cadet of a line company in the right platoon: 1ST = male, 2ND = female (cadettes); a 3RD platoon (no longer used) becomes 2ND.
// Runs by itself (autoUnits_), also for cadets who are already registered or active. The cadets who hold a place (see SLOT_BY) go first, earliest first:
// they move to the right platoon of their own company when it has room, otherwise to the first company with room in that platoon. The others stay in their company.
// Active cadets who already got their QR are emailed. Returns how many moved, and the platoons that are now over the limit.
function genderPlatoons_(ss) {
  var a = ss.getSheetByName('AER'), n = a.getLastRow() - 1; if (n < 1) return { n: 0, over: [] };
  var v = a.getRange(2, 1, n, AH.length).getValues(), I = function (h) { return ci_(AH, h) - 1; }, U = function (x) { return String(x == null ? '' : x).trim().toUpperCase(); };
  var reg = SLOT_BY === 'REGISTER', accs = acctSet_(ss), c = slotCounts_(ss, ''), todo = [], att = {}, mails = [], k = 0, stuck = 0;
  v.forEach(function (r, i) {
    if (r[I('ROLE')] !== 'CADET') return; var co = U(r[I('COMPANY')]), pl = U(r[I('PLATOON')]); if (!co || co === 'HQ' || co === 'COCC') return;
    var want = gPl_(r[I('GENDER')]) || (pl === '3RD' ? '2ND' : ''); if (want && pl !== want) todo.push(i);
  });
  if (!todo.length) return { n: 0, over: [] };
  var holds = function (r) { return !r[I('DROP TYPE')] && !!accs[U(r[I('STUDENT NUMBER')])] && (reg || r[I('STATUS')] === 'ACTIVE' || r[I('HARD COPY')] === 'SUBMITTED'); };
  var when = function (r) { return tsx_(reg ? r[I('REGISTERED ON')] : (r[I('HARD COPY ON')] || r[I('OFFICIAL ON')])) || '9999'; };
  todo.sort(function (x, y) { var hx = holds(v[x]) ? 0 : 1, hy = holds(v[y]) ? 0 : 1; if (hx !== hy) return hx - hy; var p1 = when(v[x]), p2 = when(v[y]); return p1 < p2 ? -1 : p1 > p2 ? 1 : x - y; });
  todo.forEach(function (i) {
    var r = v[i], b = r[I('BATTALION')], co = r[I('COMPANY')], pl = r[I('PLATOON')], g = U(r[I('GENDER')]), want = gPl_(g) || '2ND', h = holds(r), dest = [b, co, want];
    if (h && full_(c, b, co, want, g)) { var any = slotAny_(c, g); if (!any) { stuck++; return; } dest = any; }   // own company is full in that platoon: first company with room
    var from = unitTxt_(b, co, pl);
    if (h) { var k0 = b + '|' + co + '|' + pl; c.pl[k0] = (c.pl[k0] || 1) - 1; c.co[b + '|' + co] = (c.co[b + '|' + co] || 1) - 1; c.g[k0 + '|' + g] = (c.g[k0 + '|' + g] || 1) - 1; bump_(c, dest[0], dest[1], dest[2], g); }
    r[I('BATTALION')] = dest[0]; r[I('COMPANY')] = dest[1]; r[I('PLATOON')] = dest[2]; r[I('MOVED FROM')] = from;
    ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED', 'SQUAD LOCKED'].forEach(function (x) { r[I(x)] = ''; });   // a new platoon: the old squad no longer applies
    att[U(r[I('STUDENT NUMBER')])] = dest; k++;
    if (r[I('QR SENT')] && !r[I('DROP TYPE')]) mails.push({ EMAIL: r[I('EMAIL')], NAME: r[I('NAME')], from: from, to: unitTxt_(dest[0], dest[1], dest[2]), u: [r[I('STUDENT NUMBER')], dest[0], dest[1], dest[2]] });   // only ACTIVE cadets who already got their QR are emailed
  });
  if (k) {
    saveAerCols_(a, v, ['BATTALION', 'COMPANY', 'PLATOON', 'MOVED FROM', 'SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED', 'SQUAD LOCKED']); setAttUnits_(ss, att);
    log_(ss, 'UNIT', 'SYSTEM', k + ' cadet(s) moved to the right platoon (1ST = male cadets, 2ND = female cadets)');
    mails.forEach(function (m) { unitMovedMail_(m, m.from, m.to, 'because the 1ST platoon is for male cadets and the 2ND platoon is for female cadets (cadettes)'); }); unitSeen_(ss, mails.map(function (m) { return m.u; }));
  }
  if (stuck) log_(ss, 'UNIT', 'SYSTEM', stuck + ' cadet(s) are still in the wrong platoon (1ST = male, 2ND = female): every such platoon is full. See the SLOTS tab.');
  var c2 = slotCounts_(ss, ''), over = [];   // only the cadets who hold a place (see SLOT_BY) can make a platoon over the limit
  Object.keys(c2.pl).forEach(function (key) { var p = key.split('|'); if (p[1] !== 'HQ' && p[1] !== 'COCC' && c2.pl[key] > PLATOON_CAP) over.push(p[0] + ' ' + p[1] + ' ' + p[2] + ' (' + c2.pl[key] + ')'); });
  return { n: k, over: over };
}
// 2nd Battalion cadets who passed the hard copy (earliest first) move to the free places of the 1st Battalion that nobody chose. One pass over the sheet.
function fillFirstBattalion_(ss) {
  var a = ss.getSheetByName('AER'), n = a.getLastRow() - 1; if (n < 1) return 0;
  var v = a.getRange(2, 1, n, AH.length).getValues(), I = function (h) { return ci_(AH, h) - 1; }, c = counts_(ss, '', true), list = [], att = {}, mails = [], k = 0;
  v.forEach(function (r, i) { if (r[I('ROLE')] === 'CADET' && !r[I('DROP TYPE')] && r[I('BATTALION')] === '2ND' && r[I('COMPANY')] !== 'HQ' && r[I('COMPANY')] !== 'COCC' && r[I('SQUAD LOCKED')] !== 'YES' && (r[I('STATUS')] === 'ACTIVE' || r[I('HARD COPY')] === 'SUBMITTED')) list.push(i); });
  list.sort(function (x, y) { var a1 = String(v[x][I('HARD COPY ON')] || v[x][I('OFFICIAL ON')]), b1 = String(v[y][I('HARD COPY ON')] || v[y][I('OFFICIAL ON')]); return a1 < b1 ? -1 : a1 > b1 ? 1 : 0; });
  list.forEach(function (i) {
    var r = v[i], to = firstSlot_(c, r[I('GENDER')]); if (!to) return;
    var from = unitTxt_(r[I('BATTALION')], r[I('COMPANY')], r[I('PLATOON')]); bump_(c, '1ST', to[0], to[1], r[I('GENDER')]);
    r[I('BATTALION')] = '1ST'; r[I('COMPANY')] = to[0]; r[I('PLATOON')] = to[1]; r[I('MOVED FROM')] = from;
    ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].forEach(function (h) { r[I(h)] = ''; });
    att[String(r[I('STUDENT NUMBER')]).toUpperCase()] = ['1ST', to[0], to[1]]; k++;
    if (r[I('QR SENT')]) mails.push({ EMAIL: r[I('EMAIL')], NAME: r[I('NAME')], from: from, to: unitTxt_('1ST', to[0], to[1]), u: [r[I('STUDENT NUMBER')], '1ST', to[0], to[1]] });
  });
  if (k) {
    saveAerCols_(a, v, ['BATTALION', 'COMPANY', 'PLATOON', 'MOVED FROM', 'SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED']); setAttUnits_(ss, att);
    log_(ss, 'UNIT', 'SYSTEM', k + ' cadet(s) moved from the 2nd Battalion to free places of the 1st Battalion');
    mails.forEach(function (m) { unitMovedMail_(m, m.from, m.to, 'because a place was free in the 1st Battalion'); }); unitSeen_(ss, mails.map(function (m) { return m.u; }));
  }
  return k;
}
// Runs by itself (when the sheet is opened, at login, when somebody opens the registration, and on the timer): nothing to click. It does nothing when everything is already right.
function autoUnits_(ss, force) {
  var c = CacheService.getScriptCache(); if (!force && c.get('UNITS_AUTO')) return;
  var lock = LockService.getScriptLock(), own = !LOCK_N_; if (own) { if (!lock.tryLock(3000)) return; LOCK_N_++; }
  try {
    c.put('UNITS_AUTO', '1', 300);
    var r = genderPlatoons_(ss), b2 = balanceSlots_(ss), m = fillFirstBattalion_(ss);
    if (r.n || m || b2) { try { slotsReport_(ss); } catch (e1) {} if (r.over.length) log_(ss, 'UNIT', 'SYSTEM', 'Over the limit of ' + PLATOON_CAP + ' after the changes: ' + r.over.join(', ') + ' (move some by hand, see the SLOTS tab)'); }
  } finally { if (own) { LOCK_N_--; lock.releaseLock(); } }
}
function testEmail() { // run once so Google asks for the permission to send emails; then deploy a New version
  var ui = SpreadsheetApp.getUi(), to = Session.getEffectiveUser().getEmail();
  try { MailApp.sendEmail(to, UNIT + ': email test', 'If you can read this, the portal can send emails (password links, QR codes, announcements).'); ui.alert('Test email sent to ' + to + '. Remaining emails today: ' + MailApp.getRemainingDailyQuota()); }
  catch (e) { ui.alert('The email could not be sent: ' + e.message); }
}
function fixUnitsNow() {
  var ui = SpreadsheetApp.getUi(), ss = ss_();
  if (ui.alert('Fix platoons', 'Step 1: male cadets go to the 1ST platoon and female cadets (cadettes) to the 2ND platoon of their company (a 3RD platoon becomes 2ND). If that platoon of the company is full, the cadet goes to the first company with room. Their squad is cleared, form the squads again.\nStep 2: 2nd Battalion cadets who already passed the hard copy move, earliest first, to a free place of the 1st Battalion that nobody chose.\n\nContinue?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  var r = genderPlatoons_(ss), b2 = balanceSlots_(ss), m = fillFirstBattalion_(ss); try { slotsReport_(ss); } catch (e) {}
  ui.alert('Moved to the right platoon (1ST = male, 2ND = female): ' + r.n + ' cadet(s).\nMoved to the 1st Battalion: ' + m + '.' + (r.over.length ? '\n\nOver the limit of ' + PLATOON_CAP + ' now: ' + r.over.join(', ') + '. Move some by hand (Manage cadet record). See the SLOTS tab.' : '\n\nNo platoon is over its limit. See the SLOTS tab.'));
}
// ---------- Military Police: tall cadets who still have no company, or who will move to another company ----------
function mpCandidates(token, minCm, noUnit) {
  var w = recEditor_(token); minCm = Number(minCm) || 170;   // choosing the Military Police changes the cadet's unit: Admin and Admin NCO only
  var list = cadets_(w.ss, false).filter(function (r) { return !(r.COMPANY === 'HQ' && r.PLATOON === 'MILITARY POLICE') && heightCm_(r.HEIGHT) >= minCm && (!noUnit || !r.COMPANY); })
    .sort(function (x, y) { return heightCm_(y.HEIGHT) - heightCm_(x.HEIGHT) || (x.NAME < y.NAME ? -1 : 1); }).slice(0, 150)
    .map(function (r) { return { sn: r['STUDENT NUMBER'], name: r.NAME, gender: r.GENDER, height: heightCm_(r.HEIGHT), unit: r.COMPANY ? r.BATTALION + ' / ' + r.COMPANY + ' / ' + r.PLATOON : 'No company yet', status: r.STATUS }; });
  var c = counts_(w.ss), cap = HQ_CAP['MILITARY POLICE'] || 10, used = c.pl['1ST|HQ|MILITARY POLICE'] || 0;
  return { ok: true, list: list, cap: cap, used: used };
}
function assignMP(token, sn, purpose) {
  var w = recEditor_(token); purpose = String(purpose || '').trim();
  if (purpose.length < 5 || purpose.length > 200) return { ok: false, msg: 'Please type the purpose (5 to 200 characters).' };
  return locked_(function () {
  var p = person_(w.ss, String(sn).toUpperCase()); if (!p._row || p.ROLE !== 'CADET' || p['DROP TYPE']) return { ok: false, msg: 'Cadet not found.' };
  var c = counts_(w.ss, String(p['STUDENT NUMBER']).toUpperCase()); if (full_(c, '1ST', 'HQ', 'MILITARY POLICE')) return { ok: false, msg: 'Military Police is full (' + (HQ_CAP['MILITARY POLICE'] || 10) + ').' };
  var a = w.ss.getSheetByName('AER'), from = p.COMPANY ? unitTxt_(p.BATTALION, p.COMPANY, p.PLATOON) : 'No company yet';
  setv_(a, p._row, AH, 'BATTALION', '1ST'); setv_(a, p._row, AH, 'COMPANY', 'HQ'); setv_(a, p._row, AH, 'PLATOON', 'MILITARY POLICE'); setv_(a, p._row, AH, 'MOVED FROM', from); setv_(a, p._row, AH, 'MP PURPOSE', purpose + ' (' + w.u.name + ', ' + today_() + ')');
  ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].forEach(function (h) { setv_(a, p._row, AH, h, ''); }); setAttUnit_(w.ss, p['STUDENT NUMBER'], '1ST', 'HQ', 'MILITARY POLICE');
  log_(w.ss, 'UNIT', w.u.name, p.NAME + ' (' + p['STUDENT NUMBER'] + ') selected for Military Police. Purpose: ' + purpose);
  if (p.STATUS === 'ACTIVE' && p['QR SENT']) { unitMovedMail_(p, from, unitTxt_('1ST', 'HQ', 'MILITARY POLICE'), 'because you were selected for the Military Police'); unitSeen_(w.ss, [[p['STUDENT NUMBER'], '1ST', 'HQ', 'MILITARY POLICE']]); }
  return { ok: true };
  });
}
function recomputeStatus_(ss, row) {
  var a = ss.getSheetByName('AER'), r = obj_(AH, a.getRange(row, 1, 1, AH.length).getValues()[0], row);
  if (r['DROP TYPE']) { setv_(a, row, AH, 'STATUS', r['DROP TYPE']); return r['DROP TYPE']; }
  var st = statusText_(r.ROLE, r.REGISTRAR, r['HARD COPY']); if (r.ROLE === 'CADET' && !acct_(ss, String(r['STUDENT NUMBER']).toUpperCase())) st = 'NOT REGISTERED ONLINE'; setv_(a, row, AH, 'STATUS', st); if (r.STATUS !== st && r.STATUS) log_(ss, 'STATUS', ACTOR_ || 'SYSTEM', r.NAME + ' (' + r['STUDENT NUMBER'] + '): ' + r.STATUS + ' -> ' + st);
  if (st === 'ACTIVE' && r.ROLE === 'CADET' && !r['OFFICIAL ON']) setv_(a, row, AH, 'OFFICIAL ON', today_());
  if (st === 'ACTIVE' && r.ROLE === 'CADET') { try { if (SLOT_ORDER && r.STATUS !== 'ACTIVE' && orderLine_(r)) orderPlace_(ss, row); else settleSlot_(ss, row); moveToFirst_(ss, row); } catch (em) {} }   // becoming ACTIVE: place by hard copy order
  if (st === 'ACTIVE' && r.ROLE === 'CADET' && r.STATUS !== 'ACTIVE' && !r.SQUAD && r.COMPANY !== 'COCC') { try { var q1 = obj_(AH, a.getRange(row, 1, 1, AH.length).getValues()[0], row); autoSquads_(ss, { b: q1.BATTALION, co: q1.COMPANY, p: q1.PLATOON }); } catch (es) {} } // the squad and designation are given at the same moment the cadet becomes ACTIVE // initial 2nd Battalion cadet who is now complete: fill a company of the 1st Battalion
  return st;
}
// The sheet works too: type DROPPED or NOT RETURNING in the DROP TYPE column of the AER (with a reason). Clear the cell to reinstate.
function applyDrops_(ss) {
  var a = ss.getSheetByName('AER'), n = 0; fixHead_(a, AH); var col = ci_(AH, 'DROP TYPE');
  try { if (!a.getRange(2, col).getDataValidation()) a.getRange(2, col, Math.max(a.getMaxRows() - 1, 1), 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(DROP_TYPES, true).setAllowInvalid(true).build()); } catch (ev) {}
  objs_(a, AH).forEach(function (r) {
    if (r.ROLE !== 'CADET') return; var t = String(r['DROP TYPE'] || '').trim().toUpperCase(); if (t === 'DROP') t = 'DROPPED';
    if (t && DROP_TYPES.indexOf(t) < 0) return;
    if (t) {
      if (r['DROP TYPE'] !== t) setv_(a, r._row, AH, 'DROP TYPE', t);
      if (r.STATUS !== t) { setv_(a, r._row, AH, 'STATUS', t); if (!r['DROPPED ON']) setv_(a, r._row, AH, 'DROPPED ON', today_()); if (!r['DROPPED BY']) setv_(a, r._row, AH, 'DROPPED BY', 'SHEET'); log_(ss, t, 'SHEET', r.NAME + ' (' + r['STUDENT NUMBER'] + '): ' + (r['DROP REASON'] || 'no reason typed')); n++; }
    } else if (r.STATUS === 'DROPPED' || r.STATUS === 'NOT RETURNING' || r.STATUS === 'UNOFFICIALLY DROPPED') {
      ['DROP REASON', 'DROPPED ON', 'DROPPED BY'].forEach(function (h) { setv_(a, r._row, AH, h, ''); }); var st = recomputeStatus_(ss, r._row); log_(ss, 'REINSTATE', 'SHEET', r.NAME + ' (' + r['STUDENT NUMBER'] + ') -> ' + st); n++;
    }
  });
  return n;
}
// Cadets from the old list who never registered online keep their place (reserved) until online registration closes; then the place is freed. early = also free the places of those NOT in the Registrar enrolment list (menu).
function releaseUnregistered_(ss, early) {
  var a = ss.getSheetByName('AER'), map = regRows_(ss), closed = regClosed_(ss), accs = acctSet_(ss), n = 0; fixHead_(a, AH);
  if (!closed && !(early && map !== null && Object.keys(map).length)) return 0; // never free anyone while the Registrar tab is empty
  objs_(a, AH).forEach(function (r) {
    var sn = String(r['STUDENT NUMBER'] || '').toUpperCase(); if (!sn || r.ROLE !== 'CADET' || r['DROP TYPE'] || accs[sn]) return;
    var why = closed ? 'DID NOT REGISTER ONLINE BEFORE IT CLOSED (TD ' + REG_CLOSE_TD + ')' : regStatus_(ss, sn, r.LN, r.GN, r.MN, map) === 'NOT IN REGISTRAR' ? 'NOT IN THE REGISTRAR ENROLMENT LIST' : ''; if (!why) return;
    setv_(a, r._row, AH, 'DROP TYPE', 'NOT RETURNING'); setv_(a, r._row, AH, 'DROP REASON', why); setv_(a, r._row, AH, 'DROPPED ON', today_()); setv_(a, r._row, AH, 'DROPPED BY', closed ? 'AUTO' : 'MENU'); setv_(a, r._row, AH, 'STATUS', 'NOT RETURNING'); n++;
  });
  if (n) log_(ss, 'NOT RETURNING', closed ? 'AUTO' : 'MENU', n + ' place(s) freed from the old list');
  return n;
}
function releaseNotEnrolledNow() {
  if (!uiOk_()) return; var ui = SpreadsheetApp.getUi(); if (ui.alert('Free places', 'Cadets from the old list who have NOT registered online AND are not in the Registrar enrolment list will be marked NOT RETURNING and their places freed. Make sure the Registrar tab is complete. Continue?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  var n = releaseUnregistered_(ss_(), true); slotsReport_(ss_()); ui.alert('Places freed: ' + n + '. See the SLOTS tab.');
}
// SLOTS tab: per company / platoon: limit, the cadets who HOLD a place (see SLOT_BY), registered online, reserved (old list, not registered yet), vacant.
function slotsReport_(ss) {
  var accs = acctSet_(ss), cnt = {}, un = { hold: 0, reg: 0, res: 0 }, byReg = SLOT_BY === 'REGISTER';
  cadets_(ss, false).forEach(function (r) {
    var sn = String(r['STUDENT NUMBER']).toUpperCase(), reg = !!accs[sn], hold = reg && (byReg || r['HARD COPY'] === 'SUBMITTED' || r.STATUS === 'ACTIVE'), u = normUnit_(r.BATTALION, r.COMPANY, r.PLATOON), k = u.join('|');
    if (!unitOk_(u[0], u[1], u[2])) { if (hold) un.hold++; if (reg) un.reg++; else un.res++; return; }
    cnt[k] = cnt[k] || { hold: 0, reg: 0, res: 0 }; if (hold) cnt[k].hold++; if (reg) cnt[k].reg++; else cnt[k].res++;
  });
  var rows = [];
  for (var b in UNITS) UNITS[b].forEach(function (co) {
    var sh = 0, sr = 0, ss2 = 0;
    plt_(co).forEach(function (p) {
      var x = cnt[b + '|' + co + '|' + p] || { hold: 0, reg: 0, res: 0 }, cap = co === 'HQ' ? (HQ_CAP[p] || '') : co === 'COCC' ? '' : PLATOON_CAP, vac = cap === '' ? '' : Math.max(0, cap - x.hold);
      var note = cap !== '' && x.hold > cap ? 'OVER LIMIT by ' + (x.hold - cap) + ' (the latest ones move by themselves to a free place)' : cap !== '' && x.hold === cap ? 'FULL' : (!byReg && cap !== '' && x.reg > cap ? 'more registered than places: the first ' + cap + ' to be confirmed keep the place' : '');
      rows.push([co, p, cap, x.hold, x.reg, x.res, vac, note]); sh += x.hold; sr += x.reg; ss2 += x.res;
    });
    var ccap = co === 'HQ' || co === 'COCC' ? '' : COMPANY_CAP; rows.push([co + ' TOTAL', '', ccap, sh, sr, ss2, ccap === '' ? '' : Math.max(0, ccap - sh), '']);
  });
  rows.push(['NO VALID UNIT YET', '', '', un.hold, un.reg, un.res, '', 'old unit does not exist in this set-up: they will choose / auto-assign when they verify']);
  var head = ['COMPANY', 'PLATOON', 'LIMIT', byReg ? 'HOLD A PLACE (registered online)' : 'HOLD A PLACE (hard copy confirmed / active)', 'REGISTERED ONLINE', 'RESERVED (old list, not registered yet)', 'VACANT', 'NOTE'], s = sh_(ss, 'SLOTS', head);
  s.clear(); s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); s.getRange(2, 1, rows.length, head.length).setValues(rows); s.setFrozenRows(1);
  return rows.length;
}
function slotsNow() { if (!uiOk_()) return; var n = slotsReport_(ss_()); SpreadsheetApp.getUi().alert('SLOTS tab updated (' + n + ' lines).'); }
function recheckRegistrar_(ss) {
  var a = ss.getSheetByName('AER'), n = 0, map = regRows_(ss), accs = acctSet_(ss), todo = [], secMap = regSec_(ss);
  objs_(a, AH).forEach(function (r) {
    if (r.ROLE === 'CADET' && r.DOB) { var dn = dobSheet_(r.DOB); if (dn && dn !== String(r.DOB)) setDob_(a, r._row, r.DOB); } // old Date cells become text: 14 Mar 2005
    if (r.ROLE === 'CADET' && !r['DROP TYPE']) { // AER cross-check with the registrar's list: wrong section code and contact format are corrected automatically
      var sc = secMap[normSn_(r['STUDENT NUMBER'])]; if (sc && String(r['SECTION CODE']).trim() !== sc) setv_(a, r._row, AH, 'SECTION CODE', sc);
      ['CONTACT NR', 'BENEFICIARY CONTACT'].forEach(function (f) { var raw = String(r[f] || '').trim(), m = mob_(raw); if (m && m !== raw) setv_(a, r._row, AH, f, m); });
    }
    if (r.ROLE !== 'CADET' || r['DROP TYPE'] || r.REGISTRAR === 'ENROLLED' || !accs[String(r['STUDENT NUMBER']).toUpperCase()]) return;
    var rs = regStatus_(ss, r['STUDENT NUMBER'], r.LN, r.GN, r.MN, map);
    if (rs !== r.REGISTRAR) { setv_(a, r._row, AH, 'REGISTRAR', rs); recomputeStatus_(ss, r._row); }
    if (rs === 'ENROLLED') { n++; if (r['HARD COPY'] === 'SUBMITTED') todo.push(r._row); }
  });
  try { autoSquads_(ss); } catch (es) {} // all cadets that became active in this run are ranked together (tallest first), then the emails go out
  todo.forEach(function (row) { sendOfficial_(ss, row); });
  return n;
}
function recheckRegistrar() { if (!uiOk_()) return; var n = recheckRegistrar_(ss_()); SpreadsheetApp.getUi().alert('Registrar check done. Newly enrolled cadets: ' + n + '.'); }
function listHardCopy(token) {
  var w = need_(token); recheckRegistrar_(w.ss); var rmap = regRows_(w.ss) || {}, accs = acctSet_(w.ss);
  var out = objs_(w.ss.getSheetByName('AER'), AH).filter(function (r) { return r.ROLE === 'CADET'; }).map(function (r) {
    return { sn: String(r['STUDENT NUMBER']).trim().toUpperCase(), online: !!accs[userKey_(r['STUDENT NUMBER'])], name: r.NAME, course: course_(r.COURSE), unit: r.BATTALION + ' / ' + r.COMPANY + ' / ' + r.PLATOON, bn: r.BATTALION, co: r.COMPANY, pl: r.PLATOON, registrar: r.REGISTRAR, regName: (rmap[normSn_(r['STUDENT NUMBER'])] || []).join(' / '), type: r['CADET TYPE'] || '', hc: r['HARD COPY'], by: r['HARD COPY BY'], on: r['HARD COPY ON'], status: r.STATUS, qr: r['QR SENT'] ? 1 : 0, med: r.COMPANY === 'HQ' && r.PLATOON === OFFICE_PLT, instr: r.COMPANY === 'HQ' && r.PLATOON === BAND_PLT ? (r.INSTRUMENT || '') + (r['INSTRUMENT ON HAND'] ? ' (has instrument: ' + r['INSTRUMENT ON HAND'] + ')' : '') : '' };
  });
  return out;
}
function confirmHardCopy(token, sn, req) {
  var w = need_(token), ss = w.ss; sn = String(sn).toUpperCase();
  var p0 = person_(ss, sn), needMed = p0._row && p0.COMPANY === 'HQ' && p0.PLATOON === OFFICE_PLT;
  if (needMed && !(req && req.med)) return { ok: false, msg: 'Office Personnel must also submit a Medical Certificate.' };
  if (!req || !req.form || !req.record || !req.grade || !req.sched || !req.env) return { ok: false, msg: 'All five requirements must be complete: ROTC Registration Form, Cadet Record Card, 1st Semester Grade Card, Photocopy of Class Schedule and Green Expanding Envelope (Long).' };
  return locked_(function () {   // one confirmation at a time: two staff confirming at the same moment can never both take the last place of a platoon
    var p = person_(ss, sn); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
    if (p['DROP TYPE']) return { ok: false, msg: nmFmt_(p.NAME) + ' is marked ' + p['DROP TYPE'] + '. Reinstate the cadet first (Manage Cadet Records).' };
    if (!acct_(ss, String(p['STUDENT NUMBER']).toUpperCase())) return { ok: false, msg: nmFmt_(p.NAME) + ' has not completed the online registration yet.' };
    var a = ss.getSheetByName('AER'), again = p['HARD COPY'] === 'SUBMITTED' && !!p['HARD COPY ON'];   // confirmed before: keep the first time (it decides who keeps the place)
    setv_(a, p._row, AH, 'HARD COPY', 'SUBMITTED'); setv_(a, p._row, AH, 'HARD COPY BY', again ? p['HARD COPY BY'] : w.u.name); if (!again) setv_(a, p._row, AH, 'HARD COPY ON', stamp_());
    setv_(a, p._row, AH, 'REQUIREMENTS', 'ROTC REGISTRATION FORM, CADET RECORD CARD, ' + (p['CADET TYPE'] === 'TRANSFEREE' ? 'ROTC 1ST SEMESTER / MS 1 GRADE (OR 1ST SEMESTER CARD FROM PREVIOUS SCHOOL)' : '1ST SEMESTER GRADE CARD') + ', PHOTOCOPY OF CLASS SCHEDULE, GREEN EXPANDING ENVELOPE (LONG)' + (needMed ? ', MEDICAL CERTIFICATE' : '') + ' (COMPLETE)');
    var reg = p.REGISTRAR === 'ENROLLED' ? 'ENROLLED' : regStatus_(ss, sn, p.LN, p.GN, p.MN); setv_(a, p._row, AH, 'REGISTRAR', reg);
    var mv = false; try { mv = (SLOT_ORDER && !again && orderLine_(p)) ? orderPlace_(ss, p._row) : settleSlot_(ss, p._row); if (moveToFirst_(ss, p._row, true)) { var q = person_(ss, sn); mv = { from: mv ? mv.from : unitTxt_(p.BATTALION, p.COMPANY, p.PLATOON), to: unitTxt_(q.BATTALION, q.COMPANY, q.PLATOON), first: true }; } } catch (em) {}   // the place is given when the hard copy is submitted, even if the Registrar list is not uploaded yet
    var st = recomputeStatus_(ss, p._row), mailed = false;
    if (st === 'ACTIVE') mailed = sendOfficial_(ss, p._row);
    log_(ss, 'HARD COPY', w.u.name, 'Hard copy confirmed: ' + p.NAME + ' (' + sn + ') -> ' + st + (mv ? ' | moved from ' + mv.from + ' to ' + mv.to : ''));
    return { ok: true, status: st, registrar: reg, emailed: mailed, moved: mv ? { from: mv.from, to: mv.to, why: mv.first ? 'a place was free in the 1st Battalion' : (mv.why || 'the platoon was already full of cadets who were confirmed first') } : null };
  });
}
function reopenHardCopy(token, sn) {
  var w = need_(token), p = person_(w.ss, String(sn).toUpperCase()); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
  var a = w.ss.getSheetByName('AER');
  ['HARD COPY', 'HARD COPY BY', 'HARD COPY ON', 'REQUIREMENTS'].forEach(function (h) { setv_(a, p._row, AH, h, ''); });
  log_(w.ss, 'HARD COPY', w.u.name, 'Hard copy tag removed: ' + p.NAME + ' (' + p['STUDENT NUMBER'] + ')');
  return { ok: true, status: recomputeStatus_(w.ss, p._row) };
}
// Staff override when the registrar spells the name differently but it is clearly the same cadet.
function acceptRegistrar(token, sn) {
  var w = need_(token); if (!w.u.full) return { ok: false, msg: 'Only Training Staff and 1st Class officers can do this.' };
  var p = person_(w.ss, String(sn).toUpperCase()); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
  if (p.REGISTRAR === 'NOT IN REGISTRAR') return { ok: false, msg: 'This Student Number is not in the registrar list at all.' };
  var a = w.ss.getSheetByName('AER'); setv_(a, p._row, AH, 'REGISTRAR', 'ENROLLED'); var st = recomputeStatus_(w.ss, p._row), m = false;
  if (st === 'ACTIVE') m = sendOfficial_(w.ss, p._row);
  log_(w.ss, 'REGISTRAR', w.u.name, 'Name accepted as enrolled: ' + p.NAME + ' (' + p['STUDENT NUMBER'] + ')');
  return { ok: true, status: st, emailed: m };
}
function sendOfficial_(ss, row) {
  try { settleSlot_(ss, row); moveToFirst_(ss, row); } catch (em) {} // the unit is final BEFORE the email is written
  var a = ss.getSheetByName('AER'); try { var q0 = obj_(AH, a.getRange(row, 1, 1, AH.length).getValues()[0], row); if (q0.STATUS === 'ACTIVE' && !q0['QR SENT'] && !q0.SQUAD) autoSquads_(ss, { b: q0.BATTALION, co: q0.COMPANY, p: q0.PLATOON }); } catch (es) {} // squad + designation (tallest first) are in the email
  var r = obj_(AH, a.getRange(row, 1, 1, AH.length).getValues()[0], row);
  if (r['QR SENT'] || !r.EMAIL) return false;
  try {
    var img = QRURL + encodeURIComponent(r['STUDENT NUMBER']);
    var okm = mailOrQueue_({ to: r.EMAIL, name: UNIT, subject: UNIT + ': You are now an active cadet (' + SEM_LABEL + ') - your attendance QR code',
      htmlBody: mailShell_(r.NAME, '<p>Good day, Cadet! The DMST office has received and checked your hard copy requirements. <b>You are now an ACTIVE cadet of ' + esc_(UNIT) + '.</b></p>' +
        '<p><b>Unit:</b> ' + esc_(r.BATTALION + ' Battalion, ' + r.COMPANY + ' Company, ' + r.PLATOON + ' Platoon') + '<br><b>Student Number:</b> ' + esc_(r['STUDENT NUMBER']) + '</p>' +
        '<p style="text-align:center"><img src="' + img + '" width="240" height="240" alt="Attendance QR"><br><b>' + esc_(nmFmt_(r.NAME)) + '</b><br>' + esc_(r['STUDENT NUMBER']) + '</p><p><b>Save this QR code.</b> Show it to be scanned every Training Day (TD): <b>once when you arrive (time-in) and once at the end of the TD (final attendance, time-out)</b>. If there is no final scan you will be marked <b>ABSENT</b>. It contains your Student Number only.</p>' +
        (r['MOVED FROM'] ? '<p>Note: your unit was changed from <b>' + esc_(r['MOVED FROM']) + '</b> to the unit above. The 1ST platoon is for male cadets and the 2ND platoon for female cadets (cadettes), and a platoon place goes to the cadets who submitted their hard copy first.</p>' : '') + (r.SQUAD && r['SQUAD ROLE'] ? '<p>' + (r.SQUAD === PS_SQ ? '' : '<b>Squad:</b> ' + esc_(r.SQUAD) + ' &nbsp; ') + '<b>Designation:</b> ' + esc_(r['SQUAD ROLE']) + '</p>' : '') + '<p>You can log in anytime to view your attendance, aptitude, quizzes, exams and grades.</p>') });
    if (r.SQUAD && r['SQUAD ROLE']) setv_(a, row, AH, 'SQUAD MAILED', r.SQUAD + '|' + r['SQUAD ROLE']);
    if (!okm) return false;   // not sent and not queued: QR SENT stays empty, so it is tried again
    setv_(a, row, AH, 'QR SENT', stamp_() + (okm === 'queued' ? ' (queued)' : '')); return okm;
  } catch (e) { return false; }
}
var ATT_NOTE = 'If you believe that your attendance record is inaccurate or that any of your absences have been incorrectly recorded, you are required to personally report to the DMST Office for verification and clarification. Office hours available at Monday to Friday, from 0800H to 1700H.<br>Please address any discrepancies in your attendance record accordingly.';
var LOGO_FILE_ID = ''; // optional: Google Drive file ID of another logo file. Leave blank to use the built-in logo below.
var LOGO_B64 = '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'; // built-in unit logo (shown in the header of every email)
function logoBlob_() { try { if (LOGO_FILE_ID) return DriveApp.getFileById(LOGO_FILE_ID).getBlob().setName('logo.png'); return LOGO_B64 ? Utilities.newBlob(Utilities.base64Decode(LOGO_B64), 'image/png', 'logo.png') : null; } catch (e) { return null; } }
// ---------- Mail Queue: an email that cannot be sent now (Gmail daily limit, a Google hiccup) is saved in the Mail Queue tab and sent by the hourly job. ----------
// Password reset emails never wait here (the code expires in 1 hour; the Admin gets the code on screen instead). A queued email is tried up to 5 times, then marked FAILED.
var MQ_HEAD = ['ID', 'QUEUED ON', 'TO', 'SUBJECT', 'STATUS', 'TRIES', 'LAST ERROR', 'SENT ON', 'DATA'], MQ_RESERVE = 5;
function mqTxt_(s) { s = String(s == null ? '' : s); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function queueMail_(o, why) {
  try {
    var d = JSON.stringify({ to: o.to, name: o.name, subject: o.subject, htmlBody: o.htmlBody, cc: o.cc, bcc: o.bcc, replyTo: o.replyTo });
    if (d.length > 49000) return false;   // too big for one cell
    var s = sh_(ss_(), 'Mail Queue', MQ_HEAD); s.appendRow([uid_(), stamp_(), mqTxt_(String(o.to).slice(0, 500)), mqTxt_(String(o.subject).slice(0, 200)), 'WAITING', 0, mqTxt_(String(why || '').slice(0, 200)), '', d]);
    return true;
  } catch (e) { return false; }
}
// Send now if possible, otherwise put it in the queue. Never throws. Returns true (sent), 'queued', or false (could not even be queued).
var MQ_FORCE_ = false;   // true: put the email straight into the Mail Queue (bulk moves)
function mailOrQueue_(o) {
  if (MQ_FORCE_) return queueMail_(o, 'Bulk change: sent by the hourly job') ? 'queued' : false;
  var q = -1; try { q = MailApp.getRemainingDailyQuota(); } catch (e0) {}
  if (q >= 0 && q <= MQ_RESERVE) return queueMail_(o, 'Gmail daily limit reached') ? 'queued' : false;   // the last few emails of the day are kept for password resets
  try { sendMail_(o); return true; } catch (e) { return queueMail_(o, e && e.message) ? 'queued' : false; }
}
// Hourly job: send what is waiting, oldest first, while the daily limit allows.
function flushMailQueue_(ss) {
  var s = ss.getSheetByName('Mail Queue'); if (!s || s.getLastRow() < 2) return 0;
  var v = s.getRange(2, 1, s.getLastRow() - 1, MQ_HEAD.length).getValues(), sent = 0, q = 0; try { q = MailApp.getRemainingDailyQuota(); } catch (e0) { q = 50; }
  for (var i = 0; i < v.length; i++) {
    if (v[i][4] !== 'WAITING') continue;
    if (q - sent <= MQ_RESERVE) break;
    var row = i + 2, tries = Number(v[i][5]) || 0, o = null; try { o = JSON.parse(v[i][8]); } catch (ej) {}
    if (!o || !o.to) { s.getRange(row, 5, 1, 3).setValues([['FAILED', tries, 'The saved email is damaged']]); continue; }
    Object.keys(o).forEach(function (k) { if (o[k] == null) delete o[k]; });
    try { sendMail_(o); sent++; s.getRange(row, 5, 1, 4).setValues([['SENT', tries + 1, '', stamp_()]]); }
    catch (e) {
      var msg = String(e && e.message || e); tries++;
      s.getRange(row, 5, 1, 3).setValues([[tries >= 5 ? 'FAILED' : 'WAITING', tries, mqTxt_(msg.slice(0, 200))]]);
      if (/too many times|limit|quota/i.test(msg)) break;   // the daily limit: try again next hour
    }
  }
  if (sent) try { log_(ss, 'EMAIL', 'SYSTEM', 'Mail Queue: ' + sent + ' waiting email(s) sent'); } catch (el) {}
  return sent;
}
// Data Privacy Act notice (VIE, Dec 20): at the end of every email the portal sends. mailShell_ emails have it inside the card; any other email gets it added here.
var PRIVACY_TXT_ = 'DATA PRIVACY NOTICE: This email is intended only for the person it is addressed to and may contain personal information protected by the Data Privacy Act of 2012 (Republic Act No. 10173). The ' + UNIT_FULL + ' collects and uses personal data only for ROTC enrollment, training and records. If you received this email by mistake, please let us know by replying, then delete it. Do not copy, forward or share its contents.';
var PRIVACY_HTML_ = '<p style="color:#667060;font-size:11px;border-top:1px solid #d5d9cd;padding-top:8px;margin-top:8px">' + PRIVACY_TXT_ + '</p>';
function privacyAdd_(o) { if (o.htmlBody) { if (o.htmlBody.indexOf('Republic Act No. 10173') < 0) o.htmlBody += PRIVACY_HTML_; } else if (o.body != null && String(o.body).indexOf('Republic Act No. 10173') < 0) o.body = String(o.body) + '\n\n' + PRIVACY_TXT_; }
function sendMail_(o) { privacyAdd_(o); // every email goes through here so the logo (inline image) is attached when it is set
  if (o.htmlBody && o.htmlBody.indexOf('cid:unit-logo') >= 0) { var b = logoBlob_(); if (b) o.inlineImages = { 'unit-logo': b }; else o.htmlBody = o.htmlBody.replace(/<td[^>]*><img[^>]*cid:unit-logo[^>]*><\/td>/, ''); }
  try { MailApp.sendEmail(o); mailLog_(o, 'SENT', ''); } catch (e) { mailLog_(o, 'FAILED', String(e && e.message || e).slice(0, 140)); throw e; }
}
var MAIL_HEAD = ['SENT ON', 'TO', 'SUBJECT', 'STATUS', 'NOTE', 'TYPE'];
function mailType_(sub) { var t = String(sub || '').toLowerCase(); return /active cadet|attendance qr/.test(t) ? 'QR code (active cadet)' : /squad and designation/.test(t) ? 'Squad and designation' : /unit assignment/.test(t) ? 'Unit change' : /registration received|account was approved/.test(t) ? 'Registration and account' : /grade is now available/.test(t) ? 'Grades' : /attendance warning|unofficially dropped/.test(t) ? 'Attendance warning / drop' : /task/.test(t) ? 'Tasks' : /password/.test(t) ? 'Password' : /evaluation/.test(t) ? 'Evaluation' : /inquiry|inquiries/.test(t) ? 'Inquiries' : /important/.test(t) ? 'Announcements' : 'Other'; }
function mailLog_(o, st, note) { try { var s = sh_(ss_(), 'Email Log', MAIL_HEAD); if (s.getLastRow() > 6000) delRows_(s, 2, 1500); s.appendRow([stamp_(), String(o.to || ''), String(o.subject || '').slice(0, 160), st, note, mailType_(o.subject)]); } catch (e) {} }
function mailHead_() {
  if (!LOGO_FILE_ID && !LOGO_B64) return '<div style="background:#3b5a2a;color:#fff;padding:12px 16px"><small style="letter-spacing:.5px">DEPARTMENT OF MILITARY SCIENCE AND TACTICS</small><br><b>' + esc_(UNIT_FULL) + '</b><br><small>' + esc_(SEM_LABEL) + '</small></div>';
  return '<table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;background:#3b5a2a;color:#fff"><tr><td style="padding:10px 0 10px 16px;width:56px;vertical-align:middle"><img src="cid:unit-logo" width="48" height="48" alt="" style="display:block;border:0"></td><td style="padding:10px 16px 10px 12px;vertical-align:middle;color:#fff"><small style="letter-spacing:.5px">DEPARTMENT OF MILITARY SCIENCE AND TACTICS</small><br><b>' + esc_(UNIT_FULL) + '</b><br><small>' + esc_(SEM_LABEL) + '</small></td></tr></table>';
}
function mailShell_(name, inner, note) {
  return '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #d5d9cd;border-radius:10px;overflow:hidden">' + mailHead_() + '<div style="padding:16px;color:#1d2419;line-height:1.5"><p>Dear <b>' + esc_(nmFmt_(name)) + '</b>,</p>' + inner + '<p style="margin-top:16px">-' + UNIT + ' Admin</p>' + (note ? '<div style="background:#f2f4ee;border-left:4px solid #3b5a2a;border-radius:6px;padding:10px 12px;font-size:13px;margin:10px 0">' + note + '</div>' : '') + '<p style="color:#667060;font-size:12px">This is an automated message from the ' + esc_(UNIT) + ' portal.</p>' + PRIVACY_HTML_ + '</div></div>';
}

// ---------- term boundaries (adjustable) ----------
// The TERM column of the TD Schedule tab decides which TDs belong to Prelim / Midterm / Final. Default: TD 1-5, 6-10, 11-15. Change it in the sheet or in Admin Control > Term schedule (example: Prelim ends at TD 7).
function termEnds_(ss) {
  var def = [5, 10, 15], s = ss.getSheetByName('TD Schedule'); if (!s) return def;
  var v = vals_(s), idx = [], last = -1;
  for (var i = 0; i < 15; i++) { var t = TERMS.indexOf(String(v[i] ? v[i][2] : '').trim().replace(/^./, function (x) { return x.toUpperCase(); }).replace(/(.)(.*)/, function (m, a, b) { return a + b.toLowerCase(); })); if (t < 0 || t < last) return def; idx.push(t); last = t; }
  var e = [0, 0, 0]; idx.forEach(function (t, i) { e[t] = i + 1; });
  if (!e[0] || !e[1] || e[2] !== 15) return def; return e;
}
// ---- Settings (Admin): the 15 Training Day dates with their term, the second date of TD 1, and the weekday-reporting rules, all in one place
function settingsGet(token) {
  var w = adminOnly_(token), ss = w.ss, s = ss.getSheetByName('TD Schedule'), v = s ? vals_(s) : [], e = termEnds_(ss), tds = [];
  for (var i = 0; i < 15; i++) { var d = v[i] ? v[i][1] : ''; if (d instanceof Date) d = Utilities.formatDate(d, TZ, 'yyyy-MM-dd'); var t = String(v[i] ? v[i][2] : '').trim(); t = TERMS.filter(function (x) { return x.toLowerCase() === t.toLowerCase(); })[0] || (i + 1 <= e[0] ? TERMS[0] : i + 1 <= e[1] ? TERMS[1] : TERMS[2]); tds.push({ n: i + 1, date: String(d || '').slice(0, 10), term: t }); }
  var r = repSetup_(ss); return { tds: tds, terms: TERMS, b: tdB_(ss), rep: r };
}
function setTdSchedule(token, dates, terms, second) {
  var w = adminOnly_(token), ss = w.ss, s = ss.getSheetByName('TD Schedule'); if (!s) return { ok: false, msg: 'The TD Schedule tab is missing.' };
  if (!Array.isArray(dates) || !Array.isArray(terms) || dates.length !== 15 || terms.length !== 15) return { ok: false, msg: 'Fifteen Training Days are needed.' };
  var last = '', idx = [], lt = -1;
  for (var i = 0; i < 15; i++) {
    var d = String(dates[i] || '').trim(); if (d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) return { ok: false, msg: 'TD ' + (i + 1) + ': the date must be yyyy-mm-dd.' };
    if (d && last && d <= last) return { ok: false, msg: 'TD ' + (i + 1) + ' (' + d + ') must be after the TD before it (' + last + ').' }; if (d) last = d; dates[i] = d;
    var t = TERMS.indexOf(String(terms[i])); if (t < 0) return { ok: false, msg: 'TD ' + (i + 1) + ': choose Prelim, Midterm or Final.' }; if (t < lt) return { ok: false, msg: 'TD ' + (i + 1) + ': the term cannot go back (Prelim, then Midterm, then Final).' }; lt = t; idx.push(t);
  }
  if (idx.indexOf(0) < 0 || idx.indexOf(1) < 0 || idx[14] !== 2) return { ok: false, msg: 'Each term needs at least one Training Day, and TD 15 must be Final.' };
  var bd = String(second || '').trim(); if (bd && !/^\d{4}-\d{2}-\d{2}$/.test(bd)) return { ok: false, msg: 'The second date of TD 1 must be yyyy-mm-dd.' }; if (bd && !dates[0]) return { ok: false, msg: 'Set the date of TD 1 first.' }; if (bd && bd <= dates[0]) return { ok: false, msg: 'The second date of TD 1 (' + bd + ') must be after the first date (' + dates[0] + ').' };
  var rg = s.getRange(2, 2, 15, 2); rg.setNumberFormat('@'); rg.setValues(dates.map(function (d, i) { return [d, TERMS[idx[i]]]; }));
  if (!String(s.getRange(1, 4).getValue() || '').trim()) s.getRange(1, 4).setValue('BATCH B DATE (TD1 only)'); var c4 = s.getRange(2, 4); c4.setNumberFormat('@'); c4.setValue(bd);
  log_(ss, 'TD SCHEDULE', w.u.name, 'Training Day dates and terms saved'); try { updateGrades_(ss); } catch (e) {}
  return { ok: true, msg: 'Saved. The cadets\' and officers\' views now use these dates.' };
}
function setRepSetup(token, o) {
  var w = adminOnly_(token), ss = w.ss, t = function (x) { return /^\d{1,2}:\d{2}$/.test(String(x || '').trim()) ? ('0' + String(x).trim()).slice(-5) : ''; };
  var req = Number(o.req), mm = Number(o.minMin), mx = Number(o.maxH), op = t(o.opens), cl = t(o.closes);
  if (!(req >= 1 && req <= 60)) return { ok: false, msg: 'Required hours per week: 1 to 60.' }; if (!(mm >= 0 && mm <= 240)) return { ok: false, msg: 'Minimum minutes per session: 0 to 240.' }; if (!(mx >= 1 && mx <= 24)) return { ok: false, msg: 'Maximum hours counted per day: 1 to 24.' };
  if (!op || !cl || op >= cl) return { ok: false, msg: 'Write the times like 08:00 and 23:59; the opening time must be before the closing time.' };
  repSetup_(ss); var s = sh_(ss, 'Reporting Setup', REP_SETUP), v = vals_(s), put = function (k, x) { v.forEach(function (r, i) { if (String(r[0]).toUpperCase() === k) { var cl2 = s.getRange(i + 2, 2); cl2.setNumberFormat('@'); cl2.setValue(String(x)); } }); };
  put('REQUIRED HOURS PER WEEK', req); put('MINIMUM MINUTES PER SESSION', mm); put('MAX HOURS COUNTED PER DAY', mx); put('OFFICE OPENS', op); put('OFFICE CLOSES', cl);
  log_(ss, 'REPORT', w.u.name, 'Weekday reporting rules saved (' + op + ' to ' + cl + ', ' + req + ' h per term)'); return { ok: true, msg: 'Saved.' };
}
function tdBatchGet(token) { var w = adminOnly_(token), tds = tds_(w.ss); return { a: tds[0] || '', b: tdB_(w.ss) }; }
function tdBatchDate(token, d) {
  var w = adminOnly_(token), ss = w.ss; d = String(d || '').trim(); if (d && !/^\d{4}-\d{2}-\d{2}$/.test(d)) return { ok: false, msg: 'Use the date format yyyy-mm-dd.' };
  var s = ss.getSheetByName('TD Schedule'); if (!s) return { ok: false, msg: 'The TD Schedule tab is missing.' };
  if (!String(s.getRange(1, 4).getValue() || '').trim()) s.getRange(1, 4).setValue('BATCH B DATE (TD1 only)');
  var cl = s.getRange(2, 4); cl.setNumberFormat('@'); cl.setValue(d); log_(ss, 'TD', w.u.name, d ? 'TD 1 Batch B date set to ' + d : 'TD 1 Batch B date cleared (one batch)'); return { ok: true, msg: d ? 'Batch B will have TD 1 on ' + d + '.' : 'TD 1 is back to one batch.' };
}
function getTermEnds(token) { var w = adminOnly_(token); var e = termEnds_(w.ss); return { ends: e, tds: tds_(w.ss) }; }
function setTermEnds(token, e1, e2) {
  var w = adminOnly_(token); e1 = Number(e1); e2 = Number(e2);
  if (!(e1 >= 1 && e1 < e2 && e2 <= 14)) return { ok: false, msg: 'Prelim must end before Midterm, and Midterm must end before TD 15 (Final needs at least one TD).' };
  var s = w.ss.getSheetByName('TD Schedule'), rows = []; for (var i = 1; i <= 15; i++) rows.push([i <= e1 ? TERMS[0] : i <= e2 ? TERMS[1] : TERMS[2]]);
  s.getRange(2, 3, 15, 1).setValues(rows); log_(w.ss, 'TERMS', w.u.name, 'Prelim: TD 1-' + e1 + ', Midterm: TD ' + (e1 + 1) + '-' + e2 + ', Final: TD ' + (e2 + 1) + '-15');
  try { updateGrades_(w.ss); } catch (e) {}
  return { ok: true, ends: [e1, e2, 15] };
}

// ---------- schedule, attendance ----------
function tds_(ss) {
  var s = ss.getSheetByName('TD Schedule'), out = [], v = s ? vals_(s) : [];
  for (var i = 0; i < 15; i++) { var x = v[i] ? v[i][1] : ''; if (x instanceof Date) x = Utilities.formatDate(x, TZ, 'yyyy-MM-dd'); out.push(String(x || '').trim()); }
  return out;
}
// TD1 can be held on two dates (column D of the TD Schedule tab, row of TD 1): half of the cadets are at the firing on the first date and have their TD 1 on the second, then they swap.
// Nobody is pre-assigned: whoever is scanned present on either date has TD 1 (the others at the firing are recorded as a special activity). TD 1 is closed (absent) after the LAST of the two dates.
function tdB_(ss) { try { var s = ss.getSheetByName('TD Schedule'); if (!s || s.getLastColumn() < 4) return ''; var x = s.getRange(2, 4).getValue(); if (x instanceof Date) x = Utilities.formatDate(x, TZ, 'yyyy-MM-dd'); return String(x || '').trim(); } catch (e) { return ''; } }
function td1End_(ss, tds) { var b = tdB_(ss); return b && (!tds[0] || b > tds[0]) ? b : tds[0]; }
function tdTodayAny_(ss, tds) { var t = today_(), i = (tds || tds_(ss)).indexOf(t); if (i === 0 || (i < 0 && tdB_(ss) === t)) return 1; return i + 1; }   // today's TD number (TD 1 on either of its two dates)
function attRow_(ss, sn, name, b, co, p) {
  var s = ss.getSheetByName('ATTENDANCE'), n = s.getLastRow(), k = normSn_(sn);   // only the Student Number column is read (the whole sheet used to be read for every scan)
  if (n >= 2) { var col = s.getRange(2, 1, n - 1, 1).getValues(); for (var i = 0; i < col.length; i++) if (normSn_(col[i][0]) === k) return i + 2; }   // compared as text: a Student Number saved as a number (2312345) is the same cadet (it used to add a new line at every mark, Dec 19)
  s.appendRow([String(sn), name, b, co, p].concat(new Array(15).fill(''))); return s.getLastRow();
}
// The same cadet on more than one line of the ATTENDANCE tab (Student Number saved once as a number, once as text): the lines are joined into one.
// For each TD: the mark set by hand (Time In-Out note "Set to X by") wins, else the latest Present / Late / Makeup, else Absent. Runs before absences are filled in.
function attDedupe_(ss) {
  var s = ss.getSheetByName('ATTENDANCE'); if (!s) return false; var v = vals_(s), g = {}, dup = false;
  v.forEach(function (r, i) { var k = normSn_(r[0]); if (!String(r[0]).trim()) return; if (g[k]) { g[k].push(i); dup = true; } else g[k] = [i]; });
  if (!dup) return false;
  var aer = {}; cadets_(ss, false, true).forEach(function (r) { aer[normSn_(r['STUDENT NUMBER'])] = String(r['STUDENT NUMBER']); });
  var note = {}; vals_(ioSheet_(ss)).forEach(function (r) { var m = /^Set to ([PLAM]) by/.exec(String(r[7] || '')); if (m) note[Number(r[0]) + '|' + normSn_(r[1])] = m[1]; });
  var del = [];
  Object.keys(g).forEach(function (k) {
    var ix = g[k]; if (ix.length < 2) return;
    var keep = ix[0], out = v[keep].slice(0, 20); while (out.length < 20) out.push('');
    out[0] = aer[k] || String(v[keep][0]); ix.forEach(function (i) { if (String(v[i][1] || '').trim()) out[1] = v[i][1]; if (String(v[i][3] || '').trim()) { out[2] = v[i][2]; out[3] = v[i][3]; out[4] = v[i][4]; } });
    for (var td = 1; td <= 15; td++) {
      var c = 4 + td, best = '', anyA = false, oth = '';
      ix.forEach(function (i) { var x = String(v[i][c] || '').trim(); if (/^[PLM]$/.test(x)) best = x; else if (x === 'A') anyA = true; else if (x) oth = x; });
      out[c] = note[td + '|' + k] || best || (anyA ? 'A' : oth);
    }
    s.getRange(keep + 2, 1, 1, 20).setValues([out]); ix.slice(1).forEach(function (i) { del.push(i + 2); });
  });
  del.sort(function (a, b) { return b - a; }).forEach(function (r) { delRow_(s, r); });
  try { log_(ss, 'ATTENDANCE', 'SYSTEM', 'Joined ' + del.length + ' extra attendance line(s) of the same cadet'); } catch (e) {}
  return true;
}
function cadets_(ss, officialOnly, withDropped) {
  return objs_(ss.getSheetByName('AER'), AH).filter(function (r) { return r.ROLE === 'CADET' && (withDropped || !r['DROP TYPE']) && (!officialOnly || r.STATUS === 'ACTIVE'); });
}
// Who can see which cadets: full-access users (approved Training Staff, approved 1st Class officers) see every unit and may narrow it.
// A 2nd Class officer sees their own company, or (only for attendance, merits/demerits and quizzes/exams: help = true) another company they chose to help.
// A 2nd Class officer holds one company, or two when the Admin gives a second one (PERSONNEL tab, UNIT 2 = BATTALION|COMPANY): [[battalion, company], ...]
function ownUnits_(u) {
  var o = []; if (u.COMPANY) o.push([u.BATTALION, u.COMPANY]);
  var x = String(u['UNIT 2'] || '').split('|'); if (x[1] && UNITS[x[0]] && UNITS[x[0]].indexOf(x[1]) >= 0 && !(x[0] === u.BATTALION && x[1] === u.COMPANY)) o.push([x[0], x[1]]);
  return o;
}
function scope_(w, sc, help) {
  sc = sc || {}; var u = w.u;
  if (!u.full) {
    var own = ownUnits_(u), pick = own.filter(function (x) { return x[0] === sc.batt && x[1] === sc.company; });
    if (pick.length) own = pick;                                                         // one of his / her own companies chosen
    else if (help && sc.help && UNITS[sc.batt] && UNITS[sc.batt].indexOf(sc.company) >= 0) own = [[sc.batt, sc.company]]; // helping another company
    else if (help && sc.help && sc.all) return function (r) { return (!sc.platoon || r.PLATOON === sc.platoon); }; // PNC: helping ALL companies (attendance, merits / demerits, quizzes / exams)
    return function (r) { return own.some(function (x) { return r.BATTALION === x[0] && r.COMPANY === x[1]; }) && (!sc.platoon || r.PLATOON === sc.platoon); };
  }
  return function (r) { return (!sc.batt || r.BATTALION === sc.batt) && (!sc.company || r.COMPANY === sc.company) && (!sc.platoon || r.PLATOON === sc.platoon); };
}
function staffInit(token) {
  var w = need_(token), u = w.u, codes = vals_(w.ss.getSheetByName('CODES')).filter(function (r) { return r[0]; }).map(function (r) { return { code: r[0], type: r[1], cls: r[2], offense: r[3], entry: r[6], pts: Number(r[5]) }; });
  var exec = apiUrl_();   // the camera scanner page sends its scans here
  return { monitor: monitorOk_(u), lead: corpsLead_(u), inCharge: inCharge_(w.ss), scanner: SCANNER_URL, exec: exec, photo: getPhoto_(w.ss, u.sn), desig: u.POSITION || '', name: u.name, adminTac: adminTac_(u), adminOff: adminOff_(u), role: u.role, cls: u.cls, pos: u.pos, approved: u.approved, approver: u.approver, full: u.full, staff: u.staff, nco: adminNco_(u), recEdit: !!(u.approver || adminNco_(u)), inqResp: !!(u.admin || inqResponder_(u) || u.role === 'STAFF'), cmo: cmo_(u), qr: QRURL, bc: isBnCo_(u), specials: (function () { try { return specEvents(token); } catch (e) { return []; } })(), crit: EVAL_CRIT, rub: EVAL_RUB, sn: u.sn, unit: { batt: u.BATTALION, company: u.COMPANY }, own: ownUnits_(u).map(function (x) { return { batt: x[0], company: x[1] }; }), units: UNITS, platoons: allPlt_(), platoonsOf: (function () { var o = {}; for (var b in UNITS) UNITS[b].forEach(function (co) { o[co] = plt_(co); }); return o; })(), codes: codes, tds: tds_(w.ss), today: today_(), todayTd: tdTodayAny_(w.ss), late: LATE_AFTER, terms: TERMS };
}
function currentTd_(tds) {
  var t = today_(), nxt = 0;
  for (var i = 0; i < tds.length; i++) { if (tds[i] === t) return i + 1; if (!nxt && tds[i] && tds[i] > t) nxt = i + 1; }
  return nxt || 1;
}
function snFrom_(raw) { var t = String(raw).trim().toUpperCase().replace(/[_\u2010-\u2015\u2212]/g, '-'), m = /^\d{7}$/.test(t) ? [t, t] : /(?:^|\D)(\d{7})(?!\d)/.exec(t); return m ? m[1] : (/^[A-Z0-9Ñ\/-]{3,40}$/.test(t) ? t : (/^[A-Z0-9Ñ\/ .'-]{3,60}$/.test(t) ? userKey_(t) : null)); }   // a Cadet Officer username has a slash (C/MAJSANTOS) and may be typed with spaces (C/MAJ SANTOS)
// status: P (present), L (late), A (absent), '' (clear). raw may be a scanned QR text or a typed Student Number.
// One scan for everybody: the portal finds out whether the ID is a Training Team, a Cadet Officer or a cadet.
function attAuto(token, raw, td, sc, status, at) {
  var w = who_(token), ss = w.ss, sn = snFrom_(raw); if (!sn) return { ok: false, msg: 'Could not read an ID Number.' };
  var kd = function (r, k) { if (r && typeof r === 'object') r.kind = k; return r; };
  if (tseStaff_(ss).some(function (a) { return normSn_(a.USERNAME) === normSn_(sn); })) { if (!w.u.admin && !adminNco_(w.u)) return { ok: false, msg: sn + ' is Training Team. Only the Admin Officer, Tactical Officer or Admin NCO can record this.' }; return kd(staffAttMark(token, sn, td, status, at), 'staff'); }
  if (officers_(ss).some(function (r) { return normSn_(r['STUDENT NUMBER']) === normSn_(sn); })) { if (!w.u.staff) return { ok: false, msg: 'Only the Training Team can record Cadet Officers.' }; return kd(officerMark(token, sn, td, status, at), 'officer'); }
  return kd(markAttendance(token, raw, td, sc || {}, status, at), 'cadet');
}
function markAttendance(token, raw, td, sc, status, at) {
  lockCheck_();
  var w = need_(token), ss = w.ss, sn = snFrom_(raw); td = Number(td); at = atOk_(at); specLoad_(ss);
  if (!sn) return { ok: false, msg: 'Could not read a Student Number.' };
  if (!(td >= 1 && td <= 15) && !SPEC_NAMES[td]) return { ok: false, msg: 'Choose a TD.' };
  // everything that only READS is checked before the lock is taken: the lock is held for the writes only, so more scanners can be served at the same time
  var p = person_(ss, sn), offSpec = !!(p._row && p.ROLE === 'OFFICER' && SPEC_NAMES[td]);
  if (!offSpec) {
    if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: sn + ' is not a registered cadet.' }; sn = p['STUDENT NUMBER'];
    if (!scope_(w, sc, true)(p)) return { ok: false, msg: nmFmt_(p.NAME) + ' is not in the company you are showing (' + p.COMPANY + ' / ' + p.PLATOON + '). Change "Showing" above if you are helping another company.' };
    if (p['DROP TYPE']) return { ok: false, msg: nmFmt_(p.NAME) + ' is marked ' + p['DROP TYPE'] + (p['DROPPED ON'] ? ' since ' + String(p['DROPPED ON']).slice(0, 10) : '') + '. No attendance or absence is recorded for this cadet.' };
    if (p.STATUS !== 'ACTIVE' && !(/^PENDING:/.test(p.STATUS) && !/ADMIN HOLD/.test(p.STATUS))) return { ok: false, msg: nmFmt_(p.NAME) + (p.STATUS === 'PENDING: ADMIN HOLD' ? ' is on hold (set by the Admin). Please see the Admin.' : ' has not registered online yet (' + p.STATUS + '). Ask the cadet to register first.') };   // PENDING: REGISTRAR / HARD COPY = registered online, still waiting for the registrar list or the hard copy: the scan is kept and counts once the cadet is enrolled
  var pend = p.STATUS === 'ACTIVE' ? '' : ' (Not active yet: waiting for the registrar. The attendance is kept and counts once enrolled.)';
  }
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    DEFER_ = [];
    if (td >= 1 && td <= 15) tdSnap_(ss, td, 'INITIAL');
    if (offSpec) return markSpecial_(w, p, td, status); // Cadet Officers join special activities too
    if (SPEC_NAMES[td]) return markSpecial_(w, p, td, status);
    var row = attRow_(ss, sn, p.NAME, p.BATTALION, p.COMPANY, p.PLATOON), s = ss.getSheetByName('ATTENDANCE'), cell = s.getRange(row, 5 + td), cur = String(cell.getValue()), tds = tds_(ss), res;
    var io = ioFind_(ss, td, sn), nowT = at ? at.t : Utilities.formatDate(new Date(), TZ, 'HH:mm'), isToday = tds[td - 1] === (at ? at.d : today_());
    if (status === 'M') { res = 'M'; /* makeup done: no time-in / time-out */ }
    else if (status === 'P' || status === 'L' || status === 'A' || status === '') { // set by an officer: this settles the time-in / time-out of the cadet for this TD
      res = status; ioManual_(ss, td, sn, p.NAME, io, res, w.u.name);
    } else if (!isToday) { // encoding a TD of another day: one scan is enough
      if (cur === 'P' || cur === 'L') return { ok: true, dup: true, name: p.NAME, sn: sn, result: cur, msg: nmFmt_(p.NAME) + ' is already recorded (' + (cur === 'L' ? 'LATE' : 'PRESENT') + ').' };
      res = 'P'; ioManual_(ss, td, sn, p.NAME, io, res, w.u.name);
    } else if (io && io.out) {
      return { ok: true, dup: true, name: p.NAME, sn: sn, result: cur, msg: nmFmt_(p.NAME) + ': attendance is complete (IN ' + io.tin + ', OUT ' + io.out + ').' };
    } else if (io && io.tin && io.tin !== 'MANUAL') { // the cadet already timed in: this scan is the FINAL attendance (time-out)
      var gap = mins_(nowT) - mins_(io.tin);
      if (gap < MIN_STAY_MIN) return { ok: true, dup: true, name: p.NAME, sn: sn, result: 'IN', msg: nmFmt_(p.NAME) + ' already timed in at ' + io.tin + '. The final scan (time-out) opens at ' + hhmm_(mins_(io.tin) + MIN_STAY_MIN) + '.' };
      ioSet_(ss, io, { out: nowT, outBy: w.u.name });
      log_(ss, 'ATTENDANCE', w.u.name, 'TD ' + td + ': ' + p.NAME + ' (' + sn + ') TIME-OUT ' + nowT + (at ? ' (offline scan, synced later)' : ''));
      scanApp_(ss, [stamp_(), td, sn, p.NAME, 'OUT ' + nowT, w.u.name]);
      return { ok: true, name: p.NAME, sn: sn, unit: p.COMPANY + ' / ' + p.PLATOON, result: 'OUT', msg: nmFmt_(p.NAME) + ': TIME-OUT recorded at ' + nowT + '. Attendance complete (' + (cur === 'L' ? 'LATE' : 'PRESENT') + ').' + pend };
    } else if (cur === 'P' || cur === 'L') {
      return { ok: true, dup: true, name: p.NAME, sn: sn, result: cur, msg: nmFmt_(p.NAME) + ' is already recorded (' + (cur === 'L' ? 'LATE' : 'PRESENT') + ').' };
    } else { // first scan of the day: INITIAL attendance (time-in)
      res = nowT > LATE_AFTER ? 'L' : 'P'; ioAdd_(ss, td, sn, p.NAME, nowT, w.u.name);
      cell.setValue(res); log_(ss, 'ATTENDANCE', w.u.name, 'TD ' + td + ': ' + p.NAME + ' (' + sn + ') TIME-IN ' + nowT + ' ' + res + (at ? ' (offline scan, synced later)' : ''));
      scanApp_(ss, [stamp_(), td, sn, p.NAME, 'IN ' + nowT + ' ' + res, w.u.name]);
      return { ok: true, name: p.NAME, sn: sn, unit: p.COMPANY + ' / ' + p.PLATOON, result: 'IN', msg: nmFmt_(p.NAME) + ': TIME-IN recorded at ' + nowT + ' (' + (res === 'L' ? 'LATE' : 'PRESENT') + '). The cadet must scan again at the end (final attendance), or will be ABSENT.' + pend };
    }
    cell.setValue(res); log_(ss, 'ATTENDANCE', w.u.name, 'TD ' + td + ': ' + p.NAME + ' (' + sn + ') ' + (cur || '-') + ' -> ' + (res || 'cleared'));
    scanApp_(ss, [stamp_(), td, sn, p.NAME, res || 'CLEARED', w.u.name]);
    if (res === 'A') { try { runNotices_(ss, 5, sn); } catch (e) {} } // the warning / dropped email goes out right away
    return { ok: true, name: p.NAME, sn: sn, unit: p.COMPANY + ' / ' + p.PLATOON, result: res, msg: nmFmt_(p.NAME) + ': ' + (res === 'L' ? 'LATE' : res === 'P' ? 'PRESENT' : res === 'A' ? 'ABSENT' : 'cleared') };
  } finally { lock.releaseLock(); flushDefer_(); }
}
// ---- special TDs: orientation / special firing. One scan = present. Not counted anywhere (no absence, no grade, no drop notice). ----
function specSheet_(ss) { return sh_(ss, 'Special Attendance', SPEC_HEAD); }
// Special activities (orientation, firing, anything else): not one of the 15 TDs, no absence, no drop. Everyone who attends gets automatic merits (default 10).
var SPEV_HEAD = ['ID', 'EVENT', 'DATE', 'MERITS', 'BY'], SPEC_MERITS = { 16: 10, 17: 10 }, SPEC_DATES = {}, SPEC_MERIT_DEFAULT = 10;
function specLoad_(ss) { // custom events from the sheet are added to the two built-in ones (16 Orientation, 17 Special firing)
  try { vals_(sh_(ss, 'Special Events', SPEV_HEAD)).forEach(function (r) { var id = Number(r[0]); if (id >= 16 && String(r[1] || '').trim()) { SPEC_NAMES[id] = String(r[1]); SPEC_MERITS[id] = r[3] === '' || r[3] == null ? SPEC_MERIT_DEFAULT : Number(r[3]) || 0; SPEC_DATES[id] = String(r[2] || '').slice(0, 10); } }); } catch (e) {}
}
function specEvents(token) { var w = who_(token); specLoad_(w.ss); return Object.keys(SPEC_NAMES).map(Number).sort(function (a, b) { return a - b; }).map(function (id) { return { id: id, name: SPEC_NAMES[id], date: SPEC_DATES[id] || '', merits: SPEC_MERITS[id] == null ? SPEC_MERIT_DEFAULT : SPEC_MERITS[id] }; }); }
// Special Training Days (orientation, firing, ...) for the dashboards: shown like a Training Day, not counted in the TD 1 to 15 attendance rate.
function specialSummary(token, sc) {
  var w = who_(token); if (!monitorOk_(w.u)) return []; var ss = w.ss; specLoad_(ss); sc = sc || {};
  var f = scope_(w, sc, true), cad = {}, off = {}, nC = 0; cadets_(ss, false, true).forEach(function (r) { if (f(r)) { cad[normSn_(r['STUDENT NUMBER'])] = 1; nC++; } }); officers_(ss).forEach(function (r) { if (f(r)) off[normSn_(r['STUDENT NUMBER'])] = 1; });
  var narrow = !!(sc.company || sc.platoon || sc.batt), stf = {}; if (!narrow) tseStaff_(ss).forEach(function (a) { stf[normSn_(a.USERNAME)] = 1; });
  var E = {}; Object.keys(SPEC_NAMES).forEach(function (id) { E[id] = { id: Number(id), name: SPEC_NAMES[id], date: SPEC_DATES[id] || '', cp: 0, ca: 0, op: 0, oa: 0, sp: 0, sa: 0, any: 0 }; });
  vals_(specSheet_(ss)).forEach(function (r) { var e = E[Number(r[0])]; if (!e) return; var sn = normSn_(r[2]), p = r[7] === 'P' || r[7] === 'L', k = cad[sn] ? 'c' : off[sn] ? 'o' : stf[sn] ? 's' : ''; if (!k) return; e[k + (p ? 'p' : 'a')]++; e.any++; });
  var t = today_(); return Object.keys(E).map(function (k) { return E[k]; }).filter(function (e) { return e.any || (e.date && e.date <= t); }).map(function (e) { e.n = nC; return e; }).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id; });
}
function specSave(token, name, date, merits) { // Training Staff and the Admin add an event, or rename / change the merits of one
  var w = need_(token); if (!adminTac_(w.u)) return { ok: false, msg: 'Only the Admin Officer and the Tactical Officer can add or change special activities.' }; lockCheck_(); specLoad_(w.ss);
  name = String(name || '').trim(); date = String(date || '').trim(); merits = merits === '' || merits == null ? SPEC_MERIT_DEFAULT : Number(merits);
  if (name.length < 3 || name.length > 40) return { ok: false, msg: 'The event name must be 3 to 40 characters (example: Firing, Orientation, Community Service).' }; if (date && !dOk_(date)) return { ok: false, msg: 'Choose a valid date.' }; if (!(merits >= 0 && merits <= 30)) return { ok: false, msg: 'Merits must be 0 to 30.' };
  var s = sh_(w.ss, 'Special Events', SPEV_HEAD), v = vals_(s), id = 0; for (var i = 0; i < v.length; i++) if (String(v[i][1]).toLowerCase() === name.toLowerCase()) { id = Number(v[i][0]); s.getRange(i + 2, 3, 1, 3).setValues([[date, merits, byTag_(w.u)]]); break; }
  if (!id) { var mx = 17; Object.keys(SPEC_NAMES).forEach(function (k) { mx = Math.max(mx, Number(k)); }); id = mx + 1; s.appendRow([id, name, date, merits, byTag_(w.u)]); }
  log_(w.ss, 'SPECIAL', w.u.name, 'Special event: ' + name + ' (' + merits + ' merits)'); return { ok: true, id: id };
}
function specDelete(token, id) {
  var w = need_(token); if (!adminTac_(w.u)) return { ok: false, msg: 'Only the Admin Officer and the Tactical Officer can delete special activities.' }; lockCheck_(); id = Number(id);
  if (!(id > 17)) return { ok: false, msg: 'Orientation and Special firing are built in and cannot be deleted.' };
  var rec = vals_(specSheet_(w.ss)).filter(function (r) { return Number(r[0]) === id; }).length; if (rec) return { ok: false, msg: 'This event already has ' + rec + ' attendance record(s) and merits. It cannot be deleted. You can rename it instead.' };
  var s = sh_(w.ss, 'Special Events', SPEV_HEAD), v = vals_(s); for (var i = 0; i < v.length; i++) if (Number(v[i][0]) === id) { var nm = v[i][1]; delRow_(s, i + 2); delete SPEC_NAMES[id]; log_(w.ss, 'SPECIAL', w.u.name, 'Special event deleted: ' + nm); return { ok: true }; }
  return { ok: false, msg: 'Event not found.' };
}
// the term of the merit: the latest regular TD held on or before the event date (so the merit counts in the right term)
function specTdFor_(ss, td) { var tds = tds_(ss), d = SPEC_DATES[td] || today_(), n = 1; for (var i = 0; i < tds.length; i++) if (tds[i] && tds[i] <= d) n = i + 1; return n; }
function specMerit_(ss, p, td, give) {
  var pts = SPEC_MERITS[td] == null ? SPEC_MERIT_DEFAULT : SPEC_MERITS[td], code = 'SPECIAL-' + td, sn = String(p['STUDENT NUMBER']).toUpperCase(), s = ss.getSheetByName('APTITUDE LOG'), v = vals_(s), have = 0;
  for (var i = v.length - 1; i >= 0; i--) if (String(v[i][1]).toUpperCase() === sn && String(v[i][5]) === code) { if (give && !have) have = 1; else delRow_(s, i + 2); }
  if (give && !have && pts > 0) s.appendRow([stamp_(), sn, p.NAME, specTdFor_(ss, td), 'MERIT', code, 'Special activity: ' + SPEC_NAMES[td] + ' (attended)', pts, 'AUTOMATIC']);
}
function specMine_(ss, sn) { specLoad_(ss); sn = String(sn).toUpperCase(); var m = {}; vals_(specSheet_(ss)).forEach(function (r) { if (String(r[2]).toUpperCase() === sn) m[Number(r[0])] = r; });
  return Object.keys(SPEC_NAMES).map(Number).sort(function (a, b) { return a - b; }).filter(function (id) { return m[id] || (SPEC_DATES[id] && SPEC_DATES[id] <= today_()); }).map(function (id) { var r = m[id] || []; return { id: id, name: SPEC_NAMES[id], date: SPEC_DATES[id] || '', status: String(r[7] || ''), time: String(r[8] || ''), merits: String(r[7] || '') === 'P' ? (SPEC_MERITS[id] == null ? SPEC_MERIT_DEFAULT : SPEC_MERITS[id]) : 0 }; }); }   // an event that already took place is listed even if the cadet has no record yet (shown as NOT RECORDED)
function markSpecial_(w, p, td, status) {
  var ss = w.ss, s = specSheet_(ss), v = vals_(s), sn = p['STUDENT NUMBER'], idx = -1, nm = SPEC_NAMES[td], t = Utilities.formatDate(new Date(), TZ, 'HH:mm');
  for (var i = 0; i < v.length; i++) if (Number(v[i][0]) === td && String(v[i][2]).toUpperCase() === String(sn).toUpperCase()) { idx = i; break; }
  if (status === '') { if (idx >= 0) delRow_(s, idx + 2); specMerit_(ss, p, td, false); return { ok: true, name: p.NAME, sn: sn, unit: p.COMPANY + ' / ' + p.PLATOON, result: '', msg: nmFmt_(p.NAME) + ': cleared (' + nm + ').' }; }
  if (idx >= 0 && (status == null)) return { ok: true, dup: true, name: p.NAME, sn: sn, result: v[idx][7], msg: nmFmt_(p.NAME) + ' is already recorded for ' + nm + ' (' + v[idx][8] + ').' };
  var res = status === 'A' ? 'A' : 'P', row = [td, nm, sn, p.NAME, p.BATTALION, p.COMPANY, p.PLATOON, res, t, w.u.name];
  if (idx >= 0) s.getRange(idx + 2, 1, 1, SPEC_HEAD.length).setValues([row]); else s.appendRow(row);
  specMerit_(ss, p, td, res === 'P');
  log_(ss, 'ATTENDANCE', w.u.name, nm + ' (special, not counted): ' + p.NAME + ' (' + sn + ') ' + res);
  return { ok: true, name: p.NAME, sn: sn, unit: p.COMPANY + ' / ' + p.PLATOON, result: res, msg: nmFmt_(p.NAME) + ': ' + nm + ' ' + (res === 'A' ? 'ABSENT' : 'PRESENT') + ' at ' + t + ' (' + (res === 'P' && (SPEC_MERITS[td] == null ? SPEC_MERIT_DEFAULT : SPEC_MERITS[td]) > 0 ? '+' + (SPEC_MERITS[td] == null ? SPEC_MERIT_DEFAULT : SPEC_MERITS[td]) + ' merits' : 'recorded') + ')' };
}
// ---- time-in / time-out records (sheet "Time In-Out") ----
function mins_(t) { var x = String(t).split(':'); return (+x[0]) * 60 + (+x[1]); }
function hhmm_(m) { m = Math.min(m, 1439); return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); }
function ioSheet_(ss) { return sh_(ss, 'Time In-Out', IO_HEAD); }
function ioFind_(ss, td, sn) {
  var s = ioSheet_(ss), n = s.getLastRow(); if (n < 2) return null;
  var v = s.getRange(2, 1, n - 1, 6).getValues(), u = String(sn).toUpperCase(), tz = sheetTz_(s), T = function (x) { return x instanceof Date ? dStrS_(x, tz) : String(x || ''); };   // 6 columns only; a time that Sheets turned into a Date is read back as HH:mm
  for (var i = 0; i < v.length; i++) if (Number(v[i][0]) === td && String(v[i][1]).toUpperCase() === u) return { row: i + 2, tin: T(v[i][3]), out: T(v[i][5]) };
  return null;
}
function ioAdd_(ss, td, sn, name, tin, by) { ioSheet_(ss).appendRow([td, sn, name, tin, by, '', '', '']); }
function ioSet_(ss, io, o) { var s = ioSheet_(ss); if (o.out != null) { s.getRange(io.row, 6).setValue(o.out); s.getRange(io.row, 7).setValue(o.outBy || ''); } if (o.note != null) s.getRange(io.row, 8).setValue(o.note); }
function ioManual_(ss, td, sn, name, io, res, by) { // an officer set P / L / A (or cleared) by hand
  var s = ioSheet_(ss);
  if (!res) { if (io) delRow_(s, io.row); return; }
  if (!io) { s.appendRow([td, sn, name, 'MANUAL', by, 'MANUAL', by, 'Set to ' + res + ' by ' + by]); return; }
  s.getRange(io.row, 4, 1, 5).setValues([[io.tin || 'MANUAL', '', 'MANUAL', by, 'Set to ' + res + ' by ' + by]]);
}
function attToday_(ss, td, f) {
  var s = ss.getSheetByName('ATTENDANCE'), out = [], offi = {};
  cadets_(ss, true).forEach(function (r) { offi[normSn_(r['STUDENT NUMBER'])] = r; });
  var io = {}; vals_(ioSheet_(ss)).forEach(function (r) { if (Number(r[0]) === td) io[normSn_(r[1])] = { tin: String(r[3] || ''), out: String(r[5] || '') }; });
  var at = {}; // one line per cadet: the same Student Number twice in the ATTENDANCE tab shows once, the line with a mark wins
  vals_(s).forEach(function (r) {
    var k = normSn_(r[0]), c = offi[k]; if (!c) return;
    var o = { BATTALION: c.BATTALION || r[2], COMPANY: c.COMPANY || r[3], PLATOON: c.PLATOON || r[4] }; if (!f(o)) return;   // the company / platoon of the enrollment record (the ATTENDANCE line can still have the old one after a unit change)
    var x = io[k] || {}, it = { sn: c['STUDENT NUMBER'], name: c.NAME || r[1], plat: o.PLATOON, code: String(r[4 + td]), tin: x.tin || '', tout: x.out || '' };
    if (at[k] !== undefined) { var p = out[at[k]]; if (!p.code && it.code) out[at[k]] = it; return; } at[k] = out.length; out.push(it);
  });
  return out;
}
function tdSheet(token, td, sc) {
  var w = need_(token); td = Number(td); specLoad_(w.ss); if (!SPEC_NAMES[td]) return attToday_(w.ss, td, scope_(w, sc, true));
  var f = scope_(w, sc, true), rec = {}; vals_(specSheet_(w.ss)).forEach(function (r) { if (Number(r[0]) === td) rec[String(r[2]).toUpperCase()] = r; });
  return cadets_(w.ss, true).filter(function (r) { return f(r); }).map(function (r) { var q = rec[String(r['STUDENT NUMBER']).toUpperCase()]; return { sn: r['STUDENT NUMBER'], name: r.NAME, plat: r.PLATOON, code: q ? String(q[7]) : '', tin: q ? String(q[8]) : '', tout: '' }; });
}
// Marks everybody still blank as ABSENT for TDs whose date has passed (or the chosen TD when forced).
function fillAbsent_(ss, force) {
  attDedupe_(ss);
  var tds = tds_(ss), t = today_(), s = ss.getSheetByName('ATTENDANCE'), v = vals_(s), changed = false;
  if (!v.length) return false;
  var offi = {}; cadets_(ss, true).forEach(function (r) { offi[r['STUDENT NUMBER']] = String(r['OFFICIAL ON'] || '0000-00-00').slice(0, 10); });
  var iov = vals_(ioSheet_(ss)), ios = ioSheet_(ss);
  for (var i = 0; i < 15; i++) {
    var d = i === 0 ? td1End_(ss, tds) : tds[i]; if (!d || !(d < t || (force === i + 1 && d <= t))) continue;   // TD 1 with two dates closes after the second one
    var any0 = v.some(function (r) { return r[5 + i] === 'P' || r[5 + i] === 'L'; });
    iov.forEach(function (q, qi) { // timed in but no final scan (time-out) when the TD is closed: ABSENT
      if (Number(q[0]) !== i + 1 || !String(q[3]) || String(q[5])) return;
      v.forEach(function (r) { if (String(r[0]).toUpperCase() === String(q[1]).toUpperCase() && (r[5 + i] === 'P' || r[5 + i] === 'L')) { r[5 + i] = 'A'; changed = true; } });
      ios.getRange(qi + 2, 6, 1, 3).setValues([['NO SCAN', 'SYSTEM', 'No final scan: marked absent']]); q[5] = 'NO SCAN';
    });
    var any = any0 || v.some(function (r) { return r[5 + i] === 'P' || r[5 + i] === 'L'; }); if (!any && force !== i + 1) continue; // no scanning happened that day
    v.forEach(function (r) { if (offi[r[0]] && offi[r[0]] <= d && !String(r[5 + i])) { r[5 + i] = 'A'; changed = true; } });
  }
  if (changed) s.getRange(2, 1, v.length, 20).setValues(v);
  return changed;
}
function finalizeTd(token, td) {
  var w = need_(token); specLoad_(w.ss); if (SPEC_NAMES[Number(td)]) return { ok: true }; if (!w.u.full) return { ok: false, msg: 'Only Training Staff and 1st Class officers can finalize a TD.' };
  tdSnap_(w.ss, Number(td), 'INITIAL'); fillAbsent_(w.ss, Number(td)); runNotices_(w.ss, 200); tdSnap_(w.ss, Number(td), 'FINAL'); log_(w.ss, 'ATTENDANCE', w.u.name, 'TD ' + td + ' finalized (unscanned cadets marked absent)'); return { ok: true };
}

// ---------- aptitude (merits / demerits) ----------
function addAptitude(token, sn, td, code, entry, pts, type, sc) {
  lockCheck_();
  var w = need_(token), ss = w.ss; sn = String(sn).toUpperCase(); td = Number(td); pts = Number(pts);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var p = person_(ss, sn), isOff = !!p._row && p.ROLE === 'OFFICER'; if (isOff && !w.u.staff) return { ok: false, msg: 'Only Training Team can give merits / demerits to Cadet Officers.' };
    if (!p._row || (p.ROLE !== 'CADET' && !isOff)) return { ok: false, msg: 'Cadet not found.' };
    if (!(td >= 1 && td <= 15)) return { ok: false, msg: 'Choose a TD.' };
    if (!(pts > 0 && pts <= 100)) return { ok: false, msg: 'Invalid points.' };
    type = type === 'MERIT' ? 'MERIT' : 'DEMERIT';
    // SIMILAR OFFENSE codes (A8, B8, C9, D13 ...): the encoder must write what the similar offense was (VIE, Dec 14); it is saved in the entry after " - "
    var cr = vals_(ss.getSheetByName('CODES')).filter(function (r) { return String(r[0]) === String(code) && String(r[1]) === type; })[0], sim = !!(cr && /similar in nature/i.test(String(cr[3])));
    if (sim && !(String(entry || '').indexOf(String(cr[6]) + ' - ') === 0 && String(entry).length >= String(cr[6]).length + 6)) return { ok: false, msg: 'This is a SIMILAR OFFENSE code. Type what the cadet did (the similar offense) before saving.' };
    var s = ss.getSheetByName('APTITUDE LOG'), dup = vals_(s).filter(function (r) { return String(r[1]) === sn && Number(r[3]) === td && r[4] === type && String(r[5]) === String(code) && code !== 'OTHERS' && !(sim && String(r[6]) !== String(entry)); });
    if (dup.length) return { ok: false, dup: true, msg: nmFmt_(p.NAME) + ' already has this ' + (type === 'MERIT' ? 'merit' : 'offense') + ' (' + code + ') on TD ' + td + '. Please select a different one.' };
    s.appendRow([stamp_(), sn, p.NAME, td, type, code, entry, pts, w.u.name]); log_(ss, 'APTITUDE', w.u.name, 'TD ' + td + ': ' + p.NAME + ' (' + sn + ') ' + entry);
    return { ok: true, msg: 'Saved: ' + nmFmt_(p.NAME) + ' - ' + entry };
  } finally { lock.releaseLock(); }
}
// The same merit / demerit for a whole company or platoon (VIE, Dec 13). sns = null: returns the list (name, platoon, attendance mark on that TD) to tick.
// sns = [ticked Student Numbers]: saves each one through addAptitude (same checks: TD, points, no duplicate on the same TD). Only cadets of that group are taken.
function aptGroup(token, td, sc, code, entry, pts, type, sns) {
  var w = need_(token), u = w.u; if (!(u.staff || (u.role === 'OFFICER' && u.approved))) throw new Error('Not allowed.');
  sc = sc || {}; td = Number(td); if (!sc.company) return { ok: false, msg: 'Choose the company (and the platoon if it is only one platoon).' };
  if (!(td >= 1 && td <= 15)) return { ok: false, msg: 'Choose a TD.' };
  var g = { batt: String(sc.batt || ''), company: String(sc.company), platoon: String(sc.platoon || '') }, f0 = scope_(w, g, false), f = function (r) { return f0(r) && r.COMPANY === g.company && (!g.batt || r.BATTALION === g.batt) && (!g.platoon || r.PLATOON === g.platoon); };
  var mk = {}; attToday_(w.ss, td, f).forEach(function (x) { var k = normSn_(x.sn); if (!mk[k] || (!mk[k].code && x.code)) mk[k] = x; });   // the attendance mark on that TD
  var L = cadets_(w.ss, true).filter(f).map(function (r) { var x = mk[normSn_(r['STUDENT NUMBER'])]; return { sn: r['STUDENT NUMBER'], name: r.NAME, plat: r.PLATOON, code: x ? x.code : '' }; }).sort(function (a, b) { return String(a.plat).localeCompare(String(b.plat)) || String(a.name).localeCompare(String(b.name)); });
  if (!sns && !L.length) return { ok: false, msg: 'No active cadets in that company / platoon.' };
  if (!sns) return { ok: true, list: L.map(function (x) { return { sn: String(x.sn), name: String(x.name), plat: String(x.plat || ''), att: String(x.code || '').toUpperCase() }; }), noAtt: L.filter(function (x) { return !String(x.code || '').trim(); }).length };
  var inG = {}; L.forEach(function (x) { inG[normSn_(x.sn)] = x.sn; }); var pick = (sns || []).map(function (s) { return inG[normSn_(s)]; }).filter(Boolean);
  if (!pick.length) return { ok: false, msg: 'Tick at least one cadet.' };
  var ok = 0, dup = 0, bad = 0, why = ''; pick.forEach(function (sn) { var x = addAptitude(token, sn, td, code, entry, pts, type); if (x.ok) ok++; else if (x.dup) dup++; else { bad++; why = why || x.msg; } });
  return { ok: ok > 0, n: ok, dup: dup, bad: bad, msg: 'Saved for ' + ok + ' cadet(s).' + (dup ? ' ' + dup + ' already had it on this TD.' : '') + (bad ? ' ' + bad + ' not saved: ' + why : '') };
}
// What is already recorded for this person on this TD (shown while the Student Number is typed / scanned, before anything is saved): attendance, time in / out, merits and demerits.
function existingRecord(token, raw, td) {
  var w = need_(token), ss = w.ss, u = w.u; if (!(u.staff || u.role === 'OFFICER')) return { ok: false, msg: 'Not allowed.' };
  var sn = snFrom_(raw); td = Number(td); if (!sn) return { ok: true, found: false }; specLoad_(ss);
  var U = String(sn).toUpperCase(), kind = '', name = '', unit = '', att = null, N = normSn_(sn);
  var me = tseStaff_(ss).filter(function (a) { return normSn_(a.USERNAME) === N; })[0];
  var of = !me && officers_(ss).filter(function (r) { return normSn_(r['STUDENT NUMBER']) === N; })[0], p = (!me && !of) ? person_(ss, sn) : null;
  if (me) { kind = 'Training Team'; name = me.NAME; U = String(me.USERNAME).toUpperCase(); unit = me._pos || ''; }
  else if (of) { kind = 'Cadet Officer'; name = of.NAME; U = String(of['STUDENT NUMBER']).toUpperCase(); unit = of.COMPANY || ''; }
  else if (p && p._row && p.ROLE === 'CADET') { kind = 'Cadet'; name = p.NAME; U = String(p['STUDENT NUMBER']).toUpperCase(); unit = (p.COMPANY || '') + ' / ' + (p.PLATOON || ''); }
  else return { ok: true, found: false };
  if (SPEC_NAMES[td]) { vals_(specSheet_(ss)).forEach(function (r) { if (Number(r[0]) === td && String(r[2]).toUpperCase() === U) att = { code: String(r[7]), tin: String(r[8]), by: String(r[9]), event: SPEC_NAMES[td] }; }); }
  else if (td >= 1 && td <= 15) {
    if (me) vals_(staffAtt_(ss)).forEach(function (r) { if (Number(r[0]) === td && String(r[1]).toUpperCase() === U) att = { code: String(r[4]), by: String(r[5]), method: String(r[6]), at: String(r[7]), reason: String(r[8] || '') }; });
    else if (of) vals_(officerAtt_(ss)).forEach(function (r) { if (Number(r[0]) === td && String(r[1]).toUpperCase() === U) att = { code: String(r[4]), by: String(r[5]), method: String(r[6]), at: String(r[7]), reason: String(r[8] || '') }; });
    else { vals_(ss.getSheetByName('ATTENDANCE')).forEach(function (r) { if (String(r[0]).toUpperCase() === U) { var c = String(r[4 + td] || ''), io = ioFind_(ss, td, U); if (c || io) att = { code: c, tin: io ? io.tin : '', tout: io ? io.out : '' }; } }); }
  }
  var apt = vals_(ss.getSheetByName('APTITUDE LOG')).filter(function (r) { return String(r[1]).toUpperCase() === U && Number(r[3]) === td; }).map(function (r) { return { type: r[4], entry: r[6], pts: r[7], by: r[8] }; });
  return { ok: true, found: true, name: name, kind: kind, unit: unit, td: td, att: att, apt: apt };
}
function cadetRecord(token, raw) {
  var w = need_(token), ss = w.ss, u = w.u; if (!(u.staff || u.role === 'OFFICER')) return { ok: false, msg: 'Not allowed.' };
  var sn = snFrom_(raw); if (!sn) return { ok: false, msg: 'Could not read a Student Number.' };
  var p = person_(ss, sn); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: sn + ' is not a registered cadet.' }; sn = p['STUDENT NUMBER'];
  if (u.role !== 'OFFICER' && !scope_(w, {}, true)(p)) return { ok: false, msg: nmFmt_(p.NAME) + ' is not in your company / platoon.' }; // every Cadet Officer may view any cadet's record (VIE, Dec 14)
  var o = { ok: true, sn: sn, name: p.NAME, unit: p.BATTALION + ' Battalion, ' + p.COMPANY + ' Company, ' + p.PLATOON + ' Platoon', course: p.COURSE, status: p.STATUS, ctype: p['CADET TYPE'] || '', sem1: p['1ST SEM GRADE'] || '', squad: p.SQUAD || '', drop: p['DROP TYPE'] || '', photo: '' };
  if (p.STATUS !== 'ACTIVE') return o;
  var c = ctx_(ss), g = calc_(c, sn), io = {}; vals_(ioSheet_(ss)).forEach(function (r) { if (String(r[1]).toUpperCase() === String(sn).toUpperCase()) io[Number(r[0])] = { tin: String(r[3] || ''), tout: String(r[5] || '') }; });
  o.abs = g.abs; o.dropped = g.dropped; o.warned = g.warned; o.run = g.run; o.dropAt = DROP_AT; o.dropConsec = 0;
  o.tds = c.tds.map(function (d, i) { var q = io[i + 1] || {}; return { n: i + 1, date: d, code: (c.att[sn] || [])[i] || '', tin: q.tin || '', tout: q.tout || '' }; });
  try { o.special = specMine_(ss, sn); } catch (e) { o.special = []; }
  o.terms = g.terms; o.finalReady = g.finalReady; o.finalGrade = g.finalGrade; o.remark = g.remark;
  var low = []; g.terms.forEach(function (t) { if (t.done && t.grade < PASSING) low.push(t.name + ' ' + t.grade); }); o.concerns = low;
  try { o.badges = badgesAll_(ss)[sn] || []; } catch (e2) { o.badges = []; }
  return o;
}
function aptList(token, td, sc) {
  var w = need_(token), f = scope_(w, sc, true), ok = {};
  cadets_(w.ss, false).forEach(function (r) { if (f(r)) ok[r['STUDENT NUMBER']] = 1; });
  var picked = w.u.full && sc && (sc.batt || sc.company || sc.platoon);   // a company / platoon chosen in the Showing dropdowns: only that unit's cadets
  if (w.u.staff && !picked) officers_(w.ss).forEach(function (r) { ok[String(r['STUDENT NUMBER']).toUpperCase()] = 1; });
  return vals_(w.ss.getSheetByName('APTITUDE LOG')).map(function (r, i) { return { row: i + 2, r: r }; }).filter(function (x) { return (ok[x.r[1]] || (!picked && x.r[8] === w.u.name)) && Number(x.r[3]) === Number(td); }).map(function (x) { var r = x.r; return { row: x.row, sn: r[1], name: r[2], type: r[4], entry: r[6], pts: r[7], by: r[8] }; });
}

// Training Staff / 1st Class officers / Admin can correct a wrong merit or demerit by removing it (then adding the right one).
function removeAptitude(token, row) {
  lockCheck_();
  var w = need_(token); if (!w.u.full) return { ok: false, msg: 'Only Training Staff, 1st Class officers and the Admin can remove an entry.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = w.ss.getSheetByName('APTITUDE LOG'); row = Number(row); if (!(row >= 2 && row <= s.getLastRow())) return { ok: false, msg: 'Entry not found. Reload the list.' };
    var r = s.getRange(row, 1, 1, APT_HEAD.length).getValues()[0]; delRow_(s, row);
    log_(w.ss, 'APTITUDE', w.u.name, 'Removed TD ' + r[3] + ': ' + r[2] + ' (' + r[1] + ') ' + r[6]); return { ok: true };
  } finally { lock.releaseLock(); }
}

// ---------- quizzes & exams ----------
function encodeList(token, term, type, label, sc) {
  var w = need_(token), f = scope_(w, sc, true), ss = w.ss, rows = vals_(ss.getSheetByName('QUIZ-EXAM LOG')), total = '';
  var have = {}, qtd = ''; rows.forEach(function (r) { if (r[1] === term && r[2] === type && r[3] === label) { have[r[5]] = r[7]; total = r[4]; if (r[9]) qtd = r[9]; } });
  var list = cadets_(ss, true).filter(f).sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; }).map(function (r) { return { sn: r['STUDENT NUMBER'], name: r.NAME, score: have[r['STUDENT NUMBER']] == null ? '' : have[r['STUDENT NUMBER']] }; });
  return { list: list, total: total, td: qtd };
}
function saveScores(token, term, type, label, total, scores, sc, td) {
  lockCheck_();
  var w = need_(token), ss = w.ss; total = Number(total); td = Number(td) >= 1 && Number(td) <= 15 ? Number(td) : '';
  if (TERMS.indexOf(term) < 0 || (type !== 'QUIZ' && type !== 'EXAM')) return { ok: false, msg: 'Choose a term and Quiz or Exam.' };
  if (type === 'QUIZ' && !/^Q[1-8]$/.test(label)) return { ok: false, msg: 'Choose Quiz 1 to 8.' };
  if (type === 'EXAM') label = 'EXAM';
  if (!(total > 0 && total <= 1000)) return { ok: false, msg: 'Enter the total number of items.' };
  var f = scope_(w, sc, true), mine = {}; cadets_(ss, true).forEach(function (r) { if (f(r)) mine[r['STUDENT NUMBER']] = r.NAME; });
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = ss.getSheetByName('QUIZ-EXAM LOG'); fixHead_(s, QZ_HEAD); var v = vals_(s), idx = {}, n = 0, bad = [];
    if (td) v.forEach(function (r, i) { if (r[1] === term && r[2] === type && r[3] === label && Number(r[9]) !== td) s.getRange(i + 2, 10).setValue(td); }); // the TD it was held: Cadet Officers who attended that TD get it automatically
    v.forEach(function (r, i) { if (r[1] === term && r[2] === type && r[3] === label) idx[r[5]] = i + 2; });
    // the total is shared by the whole class for that quiz/exam: update the rows already saved by other units too
    v.forEach(function (r, i) { if (r[1] === term && r[2] === type && r[3] === label && Number(r[4]) !== total) s.getRange(i + 2, 5).setValue(total); });
    scores.forEach(function (x) {
      var sn = String(x.sn).toUpperCase(); if (!mine[sn] || x.score === '' || x.score == null) return;
      var sc2 = Number(x.score); if (!(sc2 >= 0 && sc2 <= total)) { bad.push(mine[sn]); return; }
      if (idx[sn]) { s.getRange(idx[sn], 8).setValue(sc2); s.getRange(idx[sn], 9).setValue(w.u.name); }
      else s.appendRow([stamp_(), term, type, label, total, sn, mine[sn], sc2, w.u.name, td]);
      n++;
    });
    log_(ss, 'QUIZ/EXAM', w.u.name, term + ' ' + label + ' (' + total + ' items): ' + n + ' score(s) saved');
    if (bad.length) return { ok: false, msg: 'Score is above the total items or invalid for: ' + bad.join('; ') + '. Others were saved.', saved: n };
    return { ok: true, saved: n };
  } finally { lock.releaseLock(); }
}

// Remove the scores of one quiz / exam for the cadets of the unit you are showing (wrong quiz, wrong class).
function qzClear(token, term, type, label, sc) {
  lockCheck_(); var w = need_(token), ss = w.ss;
  if (TERMS.indexOf(term) < 0 || (type !== 'QUIZ' && type !== 'EXAM')) return { ok: false, msg: 'Choose a term and Quiz or Exam.' }; if (type === 'EXAM') label = 'EXAM';
  var f = scope_(w, sc, true), mine = {}; cadets_(ss, false, true).forEach(function (r) { if (f(r)) mine[String(r['STUDENT NUMBER']).toUpperCase()] = 1; });
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = ss.getSheetByName('QUIZ-EXAM LOG'), v = vals_(s), n = 0; for (var i = v.length - 1; i >= 0; i--) if (v[i][1] === term && v[i][2] === type && v[i][3] === label && mine[String(v[i][5]).toUpperCase()]) { delRow_(s, i + 2); n++; }
    log_(ss, 'QUIZ/EXAM', w.u.name, term + ' ' + label + ': ' + n + ' score(s) removed'); return { ok: true, removed: n };
  } finally { lock.releaseLock(); }
}
// ---------- grading ----------
function ctx_(ss) {
  var c = { tds: tds_(ss), te: termEnds_(ss), today: today_(), att: {}, apt: {}, qz: {}, rel: relState_(ss).on };
  var off = {}; cadets_(ss, false).forEach(function (r) { var d = String(r['OFFICIAL ON'] || '').slice(0, 10); if (d) off[r['STUDENT NUMBER']] = d; }); c.off = off; c.late = lateSet_(ss);
  // TDs held before the cadet became official (VIE, Dec 21): they are ABSENCES (A) unless the Training Staff tagged the cadet as a LATE ENROLLEE (Makeup TD page).
  // Tagged: never an absence ('X', no -6); the cadet makes them up (Late enrollees card). Not tagged: a held TD with no mark counts as A.
  var av = vals_(ss.getSheetByName('ATTENDANCE')), held = []; for (var hi = 0; hi < 15; hi++) held.push(!!(c.tds[hi] && c.tds[hi] < c.today && av.some(function (r) { return r[5 + hi] === 'P' || r[5 + hi] === 'L' || r[5 + hi] === 'A'; })));
  av.forEach(function (r) { c.att[r[0]] = r.slice(5, 20).map(function (x) { return String(x); }); });
  Object.keys(off).forEach(function (k) { var a = c.att[k]; if (!a) { a = c.att[k] = []; while (a.length < 15) a.push(''); } var lt = !!c.late[String(k).toUpperCase()];
    for (var i = 0; i < 15; i++) { if (!(c.tds[i] && c.tds[i] < off[k])) continue; if (lt && a[i] === 'A') a[i] = 'X'; else if (!lt && !a[i] && held[i]) a[i] = 'A'; } });
  var offSn = {}; vals_(officerAtt_(ss)).forEach(function (r) { var k = String(r[1]).toUpperCase(), i = Number(r[0]) - 1; if (!(i >= 0 && i < 15)) return; offSn[k] = 1; c.att[k] = c.att[k] || []; while (c.att[k].length < 15) c.att[k].push(''); c.att[k][i] = String(r[4]); }); // Cadet Officers: their TD attendance (marked by Training Staff / Admin) feeds the same record
  vals_(ss.getSheetByName('APTITUDE LOG')).forEach(function (r) { (c.apt[r[1]] = c.apt[r[1]] || []).push({ td: Number(r[3]), type: r[4], entry: r[6], pts: Number(r[7]) }); });
  var qdef = {}; c.hasQ = {}; vals_(ss.getSheetByName('QUIZ-EXAM LOG')).forEach(function (r) { if (r[2] === 'QUIZ') c.hasQ[r[1]] = 1; (c.qz[r[5]] = c.qz[r[5]] || []).push({ term: r[1], type: r[2], label: r[3], total: Number(r[4]), score: Number(r[7]) }); var td = Number(r[9]); if (td >= 1 && td <= 15) qdef[r[1] + '|' + r[2] + '|' + r[3]] = { term: r[1], type: r[2], label: r[3], total: Number(r[4]), td: td }; });
  Object.keys(offSn).forEach(function (sn) { Object.keys(qdef).forEach(function (k) { var q = qdef[k], code = (c.att[sn] || [])[q.td - 1]; // an officer who attended the TD of a cadet quiz / exam gets it automatically
    if (code === 'P' || code === 'L') (c.qz[sn] = c.qz[sn] || []).push({ term: q.term, type: q.type, label: q.label, total: q.total, score: r2_(q.total * OFFICER_QZ_SCORE) }); else if (code === 'A') (c.qz[sn] = c.qz[sn] || []).push({ term: q.term, type: q.type, label: q.label, total: q.total, score: 0 }); }); });
  try { c.repMin = repMinutes_(ss, c); c.repReq = repSetup_(ss).req; c.repOn = {}; objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) { if (a.ROLE === 'OFFICER' && String(a.APPROVED).toUpperCase() === 'YES') c.repOn[String(a.USERNAME).toUpperCase()] = 1; }); cadets_(ss, false).forEach(function (r) { if (isCocc_(r)) c.repOn[String(r['STUDENT NUMBER']).toUpperCase()] = 1; }); } catch (er) { c.repOn = {}; }
  return c;
}
// TD index i was held before this cadet became official (late enrollee): never an absence; it is made up through Makeup TD > Late enrollees
function lateTd_(c, sn, i) { var o = (c.off || {})[sn] || (c.off || {})[String(sn).toUpperCase()]; return !!(o && c.tds[i] && c.tds[i] < o && (c.late || {})[String(sn).toUpperCase()]); }
// Late enrollee tags (set by hand by the Training Staff / Admins on the Makeup TD page). Tab "Late Enrollees".
var LATE_HEAD = ['STUDENT NUMBER', 'NAME', 'TAGGED BY', 'TAGGED ON'];
function lateSet_(ss) { var o = {}; objs_(sh_(ss, 'Late Enrollees', LATE_HEAD), LATE_HEAD).forEach(function (r) { if (r['STUDENT NUMBER']) o[String(r['STUDENT NUMBER']).toUpperCase()] = 1; }); return o; }
function calc_(c, sn) {
  var a = c.att[sn] || [], ap = c.apt[sn] || [], qz = c.qz[sn] || [], o = { abs: 0, terms: [] }, cd = 0, cm = 0, ca = 0;
  a.forEach(function (x) { if (x === 'A') o.abs++; }); // M (makeup done) is not counted as an absence for the warning / drop, but it keeps the aptitude deduction
  o.dropped = o.abs >= DROP_AT;
  for (var t = 0; t < 3; t++) {
    var te = c.te || [5, 10, 15], f = t ? te[t - 1] : 0, en = te[t], nT = en - f, pr = 0, ab = 0;
    var mk = 0, mkL = 0; for (var i = f; i < en; i++) { if (a[i] === 'P' || a[i] === 'L' || a[i] === 'M') pr++; else if (a[i] === 'A') ab++; if (a[i] === 'M') { mk++; if (lateTd_(c, sn, i)) mkL++; } }
    var ents = ap.filter(function (x) { return x.td > f && x.td <= en; }), dem = 0, mer = 0;
    var absE = []; for (var ai = f; ai < en; ai++) if (a[ai] === 'A' || (a[ai] === 'M' && !lateTd_(c, sn, ai))) absE.push({ td: ai + 1, type: 'DEMERIT', entry: a[ai] === 'M' ? 'Absent (made up, the deduction stays)' : 'Absent', pts: ABS_PENALTY, abs: true }); // shown with the demerits; computed from attendance, so it goes away when the mark becomes P / L (VIE, Dec 20)
    ents.forEach(function (x) { if (x.type === 'MERIT') mer += x.pts; else dem += x.pts; });
    cd += dem; cm += mer; ca += ab + mk - mkL; // a late enrollee's makeup of a TD held before the cadet became official has no -6 (VIE, Dec 21)
    var apt = Math.max(0, Math.min(100, 100 - cd - ABS_PENALTY * ca + cm));
    var qs = qz.filter(function (x) { return x.term === TERMS[t] && x.type === 'QUIZ'; }), ex = qz.filter(function (x) { return x.term === TERMS[t] && x.type === 'EXAM'; })[0];
    var qS = 0, qT = 0; qs.forEach(function (x) { qS += x.score; qT += x.total; });
    var rw = c.repOn && c.repOn[String(sn).toUpperCase()] ? REP_W : 0, repH = rw ? (((c.repMin || {})[String(sn).toUpperCase()] || [0, 0, 0])[t] || 0) / 60 : 0, repP = rw ? Math.min(1, repH / ((c.repReq || 20) * nT)) * rw : 0, attT = pr / nT * (40 - rw), attP = attT + repP, aptP = apt / 100 * 10, noQ = !(c.hasQ && c.hasQ[TERMS[t]]), quizP = qT ? qS / qT * 20 : 0, examP = ex && ex.total ? ex.score / ex.total * (noQ ? 30 + 20 : 30) : 0; // a term with no quiz at all: the quiz share goes to the exam (VIE, Dec 20)
    var done = !!(c.rel && c.rel[t]); // the grade shows (and the cadet is emailed) only after an Admin presses Release for that term (Overview > Release grades). Entering scores or an exam never opens it (VIE, Dec 20)
    o.terms.push({ name: TERMS[t], done: done, noQ: noQ, present: pr, absent: ab, makeup: mk, att: r2_(attP), attTd: r2_(attT), rep: r2_(repP), repHours: r2_(repH), repReq: rw ? (c.repReq || 20) * nT : 0, apt: r2_(aptP), aptRaw: apt, quiz: r2_(quizP), exam: r2_(examP), grade: r2_(attP + aptP + quizP + examP), merits: ents.filter(function (x) { return x.type === 'MERIT'; }), demerits: ents.filter(function (x) { return x.type !== 'MERIT'; }).concat(absE),
      quizzes: qs.map(function (x) { return { label: x.label, score: x.score, total: x.total }; }), examRec: ex ? { score: ex.score, total: ex.total } : null });
  }
  o.finalReady = o.terms[2].done; var T = o.terms; o.finalGrade = r2_(T[0].grade * 0.3 + T[1].grade * 0.3 + T[2].grade * 0.4);
  o.remark = !o.finalReady ? 'PENDING' : o.finalGrade >= PASSING ? 'PASSED' : 'FAILED';
  return o;
}
function gradeHead_() { return ['STUDENT NUMBER', 'NAME', 'BATTALION', 'COMPANY', 'PLATOON', 'ABSENCES', 'STANDING', 'PRELIM ATT', 'PRELIM APT', 'PRELIM QUIZ', 'PRELIM EXAM', 'PRELIM', 'MIDTERM ATT', 'MIDTERM APT', 'MIDTERM QUIZ', 'MIDTERM EXAM', 'MIDTERM', 'FINAL ATT', 'FINAL APT', 'FINAL QUIZ', 'FINAL EXAM', 'FINAL', 'FINAL GRADE (30/30/40)', 'REMARK']; }
function updateGrades() { if (!throttle_('GRADES', 2 * 60000)) return; var n = updateGrades_(ss_()); try { SpreadsheetApp.getUi().alert('GRADES tab updated for ' + n + ' official cadets.'); } catch (e) {} }
function updateGrades_(ss) {
  var c = ctx_(ss), rows = cadets_(ss, true).map(function (r) {
    var g = calc_(c, r['STUDENT NUMBER']), x = [r['STUDENT NUMBER'], r.NAME, r.BATTALION, r.COMPANY, r.PLATOON, g.abs, g.dropped ? 'UNOFFICIALLY DROPPED' : 'ACTIVE'];
    g.terms.forEach(function (t) { x.push(t.att, t.apt, t.quiz, t.exam, t.done ? t.grade : 'PENDING'); });
    x.push(g.finalReady ? g.finalGrade : 'PENDING', g.dropped ? 'DROPPED' : g.remark); return x;
  });
  var s = sh_(ss, 'GRADES', gradeHead_()), n = s.getLastRow(); if (n > 1) s.getRange(2, 1, n - 1, gradeHead_().length).clearContent();
  if (rows.length) s.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
  return rows.length;
}

// ---------- cadet view ----------
function ackKey_(term) { return term; }
function myStatus(token) {
  var w = who_(token), ss = w.ss, u = w.u, o = { pleader: isCocc_(u) && !u.pend, squad: u.SQUAD || '', sqRole: u['SQUAD ROLE'] || '', leader: u['SQUAD LEADER'] === 'YES' && !!u.SQUAD && !u.pend, photo: getPhoto_(w.ss, u.sn), sn: u.sn, name: u.name, role: u.role, unit: u.role === 'CADET' ? u.BATTALION + ' Battalion, ' + u.COMPANY + ' Company, ' + u.PLATOON + ' Platoon' : '', email: u.EMAIL, sem: SEM_LABEL, unitName: UNIT_FULL };
  if (u.role !== 'CADET') return o;
  o.ctype = u['CADET TYPE'] || ''; o.med = u.COMPANY === 'HQ' && u.PLATOON === OFFICE_PLT; o.reg = u.REGISTRAR; o.hardcopy = u['HARD COPY'] === 'SUBMITTED'; o.official = u.STATUS === 'ACTIVE'; o.statusText = u.STATUS;
  if (!o.official) return o;
  var rc0 = RC_; RC_ = null; try { var fl = LockService.getScriptLock(); if (LOCK_N_ || fl.tryLock(3000)) { try { fillAbsentThrottled_(ss); } finally { if (!LOCK_N_) fl.releaseLock(); } } } catch (ef) {} finally { RC_ = rc0 ? {} : null; }   // the write happens with the read-once cache off; then every tab is read fresh, once
  var c = ctx_(ss);
  var g = calc_(c, u.sn); o.abs = g.abs; o.dropped = g.dropped; o.dropAt = DROP_AT; o.warnAt = WARN_AT; o.penalty = ABS_PENALTY;
  o.officialOn = String(u['OFFICIAL ON'] || '').slice(0, 10); o.lateTag = !!(c.late || {})[String(u.sn).toUpperCase()]; try { o.special = specMine_(ss, u.sn); } catch (eS) { o.special = []; }
  var dB_ = tdB_(ss); o.tds = c.tds.map(function (d, i) { return { n: i + 1, date: d, date2: i === 0 && dB_ ? dB_ : '', code: (c.att[u.sn] || [])[i] || '' }; });
  if (!g.dropped) { // a term's grade is only sent to the cadet once its last Training Day has arrived
    o.terms = g.terms.map(function (t) { return t.done ? t : { name: t.name, done: false, present: t.present, absent: t.absent }; });
    o.finalReady = g.finalReady; o.finalGrade = g.finalReady ? g.finalGrade : null; o.remark = g.remark;
  }
  var acks = {}; vals_(ss.getSheetByName('Confirmations')).forEach(function (r) { if (r[1] === u.sn) acks[r[3]] = r[0]; });
  o.acks = acks; return o;
}
function fillAbsentThrottled_(ss) {
  var c = CacheService.getScriptCache(); if (c.get('FA')) return false; c.put('FA', '1', 300);
  try { return fillAbsent_(ss); } catch (e) { return false; }
}
function submitAck(token, term, agree) {
  var w = who_(token), u = w.u; if (u.role !== 'CADET' || u.STATUS !== 'ACTIVE') return { ok: false, msg: 'Not available.' };
  if (agree !== true) return { ok: false, msg: 'Please tick the confirmation box.' };
  var c = ctx_(w.ss), g = calc_(c, u.sn), ti = TERMS.indexOf(term); if (ti < 0 || !g.terms[ti].done || g.dropped) return { ok: false, msg: 'This term is not ready for confirmation yet.' };
  var s = w.ss.getSheetByName('Confirmations'); if (vals_(s).some(function (r) { return r[1] === u.sn && r[3] === term; })) return { ok: false, msg: 'You already confirmed this term.' };
  var t = g.terms[ti], snap = 'Att ' + t.att + ' | Apt ' + t.apt + ' | Quiz ' + t.quiz + ' | Exam ' + t.exam + ' | ' + term + ' ' + t.grade;
  s.appendRow([stamp_(), u.sn, u.name, term, 'I, ' + u.name + ' (' + u.sn + '), hereby confirm the accuracy of the record or information stated on this page for the ' + term + '.', snap]);
  return { ok: true };
}
// ---------- Admin accounts (typed in the Admins tab of the sheet; nobody registers as Admin) ----------
function admPos_(ss, sn) {
  var t = ss.getSheetByName('Admins'); if (!t || t.getLastRow() < 2) return '';
  var v = t.getRange(2, 1, t.getLastRow() - 1, 4).getValues();
  for (var i = 0; i < v.length; i++) if (userKey_(v[i][0]) === userKey_(sn)) return String(v[i][3] || 'ADMIN OFFICER').toUpperCase();
  return '';
}
// One row per Admin: USERNAME, NAME, EMAIL, POSITION, PASSWORD. The password is hashed into the Accounts tab and erased from the sheet.
// Admins tab row with POSITION = ADMIN NCO. The account is a Training Staff account (role STAFF, approved) with a PERSONNEL row whose POSITION is ADMIN NCO,
// so the Admin NCO keeps exactly the Admin NCO access (not the Admin's). An Admin NCO who already registered in the portal is simply linked (approved, position set).
// Returns the text for the STATUS column ('NEW' when the account was just created).
function syncAdminNco_(ss, ac, sn, nm, em, pw, rk, a) {
  if (a && a.ROLE !== 'STAFF' && a.ROLE !== 'ADMIN') return 'Username already used by a cadet / cadet officer account. Choose another.';
  if (!nm || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(em)) return 'Fill in NAME and a valid EMAIL.';
  if (!a && !rk) return 'Choose a RANK in column G.';
  if (!a && pw.length < 6) return 'Type a password (at least 6 characters) in column E.';
  var ps = pers_(ss), p = person_(ss, sn), isNew = !a, txt = 'ACTIVE (Admin NCO)';
  if (!p._row) {   // PERSONNEL row (same columns as AER); the rest of the profile can be filled in later
    var bare = nm.replace(new RegExp('^' + (rk || '').replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&') + '\\s+'), ''), parts = bare.split(','), ln = String(parts[0] || '').trim(), gn = String(parts[1] || '').trim();
    var row = { 'NR': Math.max(ps.getLastRow(), 1), 'LN': ln, 'GN': gn, 'STUDENT NUMBER': sn, 'NAME': nm, 'EMAIL': em, 'ROLE': 'STAFF', 'STATUS': 'ACTIVE', 'REGISTERED ON': stamp_(), 'FULL NAME': bare, 'POSITION': ADMIN_NCO_POS, 'RANK': rk };
    ps.appendRow(AH.map(function (h) { return row[h] == null ? '' : row[h]; }));
  } else {
    if (!isAdminNcoPos_(p.POSITION)) setv_(ps, p._row, AH, 'POSITION', ADMIN_NCO_POS);
    if (String(p.ROLE) !== 'STAFF') setv_(ps, p._row, AH, 'ROLE', 'STAFF');
    if (String(p.EMAIL).trim().toLowerCase() !== em) setv_(ps, p._row, AH, 'EMAIL', em);
  }
  if (isNew) {
    var salt = Utilities.getUuid(); ac.appendRow([sn, salt, hash_(salt, pw), 'STAFF', nm, em, stamp_(), '', '', 'YES']);
    log_(ss, 'APPROVAL', 'SHEET', 'Admin NCO account created from the Admins tab: ' + nm + ' (' + sn + ')'); return 'NEW';
  }
  if (a.ROLE === 'ADMIN') { ac.getRange(a._row, ci_(ACC, 'ROLE')).setValue('STAFF'); log_(ss, 'APPROVAL', 'SHEET', nm + ' (' + sn + ') changed from Admin to Admin NCO (Admins tab)'); }
  if (String(a.NAME) !== nm) ac.getRange(a._row, ci_(ACC, 'NAME')).setValue(nm);
  if (String(a.EMAIL).trim().toLowerCase() !== em) ac.getRange(a._row, ci_(ACC, 'EMAIL')).setValue(em);
  if (String(a.APPROVED).toUpperCase() !== 'YES') { ac.getRange(a._row, ci_(ACC, 'APPROVED')).setValue('YES'); log_(ss, 'APPROVAL', 'SHEET', 'Admin NCO approved from the Admins tab: ' + nm + ' (' + sn + ')'); }
  if (pw.length >= 6) { var s2 = Utilities.getUuid(); ac.getRange(a._row, 2, 1, 2).setValues([[s2, hash_(s2, pw)]]); log_(ss, 'PASSWORD', 'SHEET', 'Admin NCO password set: ' + sn); txt += ' (password changed ' + stamp_() + ')'; }
  return txt;
}
function syncAdmins_(ss) {
  var t = ss.getSheetByName('Admins'), ac = ss.getSheetByName('Accounts'); if (!t || !ac || t.getLastRow() < 2) return 0;
  var v = t.getRange(2, 1, t.getLastRow() - 1, 7).getValues(), n = 0;
  v.forEach(function (r, i) {
    var sn = userKey_(r[0]), nm = String(r[1]).trim().toUpperCase(), em = String(r[2]).trim().toLowerCase(), pos = String(r[3]).trim().toUpperCase(), pw = String(r[4]), rk = String(r[6] || '').trim().toUpperCase(), row = i + 2;
    if (!sn) return;
    if (rk && nm.indexOf(rk + ' ') !== 0) nm = rk + ' ' + nm; // the rank is shown before the name everywhere
    var a = acct_(ss, sn), st = '';
    if (isAdminNcoPos_(pos)) { st = syncAdminNco_(ss, ac, sn, nm, em, pw, rk, a); if (st === 'NEW' || /password changed/.test(st)) n++; if (st === 'NEW') st = 'ACTIVE (Admin NCO) since ' + stamp_(); if (pw && /^ACTIVE/.test(st)) t.getRange(row, 5).setValue(''); if (String(r[5]) !== st) t.getRange(row, 6).setValue(st); return; }
    if (a && a.ROLE !== 'ADMIN') st = 'Username already used by a cadet / officer / staff account. Choose another.';
    else if (!nm || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(em)) st = 'Fill in NAME and a valid EMAIL.';
    else if (ADMIN_POS.indexOf(pos) < 0) st = 'POSITION must be ADMIN OFFICER, TACTICAL OFFICER, COMMANDANT, ASSISTANT COMMANDANT or ADMIN NCO.';
    else if (!a && !rk) st = 'Choose a RANK in column G.';
    else if (!a && pw.length < 6) st = 'Type a password (at least 6 characters) in column E.';
    else {
      if (!a) { var salt = Utilities.getUuid(); ac.appendRow([sn, salt, hash_(salt, pw), 'ADMIN', nm, em, stamp_(), '', '', 'YES']); log_(ss, 'APPROVAL', 'SHEET', 'Admin account created: ' + nm + ' (' + sn + ')'); n++; st = 'ACTIVE since ' + stamp_(); }
      else {
        if (String(a.NAME) !== nm) ac.getRange(a._row, ci_(ACC, 'NAME'), 1, 1).setValue(nm); if (String(a.EMAIL).trim().toLowerCase() !== em) ac.getRange(a._row, ci_(ACC, 'EMAIL')).setValue(em); if (String(a.APPROVED).toUpperCase() !== 'YES') ac.getRange(a._row, ci_(ACC, 'APPROVED')).setValue('YES');   // write only what changed (this runs on every log in)
        if (pw.length >= 6) { var s2 = Utilities.getUuid(); ac.getRange(a._row, 2, 1, 2).setValues([[s2, hash_(s2, pw)]]); log_(ss, 'PASSWORD', 'SHEET', 'Admin password set: ' + sn); n++; st = 'ACTIVE (password changed ' + stamp_() + ')'; } else st = 'ACTIVE';
      }
      if (pw) t.getRange(row, 5).setValue('');
    }
    if (String(r[5]) !== st) t.getRange(row, 6).setValue(st);
  });
  return n;
}
function syncAdminsNow() { if (!uiOk_()) return; var n = syncAdmins_(ss_()); SpreadsheetApp.getUi().alert('Admin accounts created / updated: ' + n + '. See the STATUS column of the Admins tab.'); }
function nameEdit_(e) { // LN / GN / MN typed in the AER: NAME, MI and FULL NAME follow, then every other sheet gets the new name
  var sh = e.range.getSheet(); if (sh.getName() !== 'AER') return;
  var c1 = e.range.getColumn(), c2 = e.range.getLastColumn(), lo = ci_(AH, 'LN'), hi = ci_(AH, 'MN'); if (c2 < lo || c1 > hi) return;
  var r1 = Math.max(2, e.range.getRow()), r2 = Math.min(sh.getLastRow(), e.range.getLastRow()); if (r2 - r1 > 100) return;
  var only = {};
  for (var r = r1; r <= r2; r++) {
    var o = obj_(AH, sh.getRange(r, 1, 1, AH.length).getValues()[0], r); if (o.ROLE !== 'CADET' || !o.LN || !o.GN) continue;
    var mn = o.MN && o.MN !== 'N/A' ? String(o.MN) : '', mi = mn.charAt(0).toUpperCase(), nm = o.LN + ', ' + o.GN + (mi ? ' ' + mi : '');
    setRow_(sh, r, AH, { MI: mi, NAME: nm, 'FULL NAME': fullName_(o.LN, o.GN, o.MN) }); only[String(o['STUDENT NUMBER']).toUpperCase()] = true;
  }
  if (Object.keys(only).length) { RUN_T0_ = Date.now(); syncNames_(e.source, only); }
}
// A unit (or the COCC flag) typed by hand in AER / PERSONNEL: clean it up and set the COCC flag right away.
function unitEdit_(e) {
  var sh = e.range.getSheet(), nm = sh.getName(); if (nm !== 'AER' && nm !== 'PERSONNEL') return;
  var c1 = e.range.getColumn(), c2 = e.range.getLastColumn(), lo = Math.min(ci_(AH, 'BATTALION'), ci_(AH, 'COMPANY'), ci_(AH, 'PLATOON')), hi = Math.max(ci_(AH, 'BATTALION'), ci_(AH, 'COMPANY'), ci_(AH, 'PLATOON'));
  if (c2 < lo || c1 > hi) return;
  var r1 = Math.max(2, e.range.getRow()), r2 = Math.min(sh.getLastRow(), e.range.getLastRow()); if (r2 - r1 > 300) return;
  for (var r = r1; r <= r2; r++) { var row = sh.getRange(r, 1, 1, AH.length).getValues()[0], o = obj_(AH, row, r); if (o.ROLE !== 'CADET') continue; normalizeUnit_(sh, o); }
}
function onEdit(e) { if (!evOk_(e)) return; try { if (e && e.range) { unitEdit_(e); nameEdit_(e); } if (e && e.source && e.range && e.range.getSheet().getName() === 'Admins') syncAdmins_(e.source); if (e && e.source && e.range && e.range.getSheet().getName() === 'PERSONNEL' && e.range.getColumn() <= AH.indexOf('RANK') + 1 && e.range.getLastColumn() >= AH.indexOf('RANK') + 1) syncRanks_(e.source); } catch (x) {} }

// ---------- Content: Mission and Objectives (editable by the Admin) ----------
var MISSION_TXT = 'To train and develop college students in the rudiments of military service in order to produce a capable reservist and a future reserve officer of the Armed Forces of the Philippines.';
var OBJECTIVES_TXT = 'a. To promote and protect the physical, moral, spiritual, intellectual, and social well-being of the Filipino youth.\nb. To inculcate patriotism and nationalism among Filipino youth.\nc. To encourage youth involvement in public and civil affairs activities.\nd. To train potential officers for commission in the Reserve Force of the Armed Forces of the Philippines.\ne. To prepare and develop college students for possible entry into the defense and/or security and public sector.';
// Vision, Core Values and Policies are not used yet: the Admin can add Vision / Core Values later in the Content tab.
function seedContent_(ct) { ct.getRange(2, 1, 2, 3).setValues([['MISSION', 'Mission', MISSION_TXT], ['OBJECTIVES', 'Objectives', OBJECTIVES_TXT]]); }
// Older sheets: replace the empty placeholders and make sure Mission and Objectives exist.
function fixContent_(ct) {
  var v = vals_(ct), hasM = false, hasO = false;
  v.forEach(function (r, i) { var sec = String(r[0]).toUpperCase(), txt = String(r[2]);
    if (/^\(The Admin can type/.test(txt)) { if (sec === 'MISSION') { ct.getRange(i + 2, 3).setValue(MISSION_TXT); hasM = true; } else ct.getRange(i + 2, 1, 1, 3).clearContent(); return; }
    if (sec === 'MISSION') hasM = true; if (sec === 'OBJECTIVES') hasO = true; });
  if (!hasM) ct.appendRow(['MISSION', 'Mission', MISSION_TXT]); if (!hasO) ct.appendRow(['OBJECTIVES', 'Objectives', OBJECTIVES_TXT]);
}
var CONTENT_SECS = ['MISSION', 'OBJECTIVES', 'VISION', 'CORE VALUES', 'ORGANIZATION CHART'];
function contentRows_(ss) { var s = sh_(ss, 'Content', CONTENT_HEAD); fixHead_(s, CONTENT_HEAD); var n = s.getLastRow(); return n < 2 ? [] : s.getRange(2, 1, n - 1, 4).getValues(); }
function getContent(token) {
  var w = who_(token); return contentRows_(w.ss).filter(function (r) { return r[0] && (r[1] || r[2] || r[3]); }).map(function (r, i) { return { section: String(r[0]), title: String(r[1]), text: String(r[2]), img: String(r[3] || '') }; });
}
function listContent(token) {
  var w = need_(token); if (!w.u.admin) throw new Error('Admin only.');
  return contentRows_(w.ss).map(function (r, i) { return { row: i + 2, section: String(r[0]), title: String(r[1]), text: String(r[2]), img: String(r[3] || '') }; }).filter(function (x) { return x.section || x.title || x.text || x.img; });
}
// img: a picture (Ex. the organization chart) as a data URL; '' keeps the old one; dropImg removes it (VIE, Dec 13)
function saveContent(token, row, section, title, text, img, dropImg) {
  var w = need_(token); if (!w.u.admin) return { ok: false, msg: 'Admin only.' };
  section = String(section || '').toUpperCase().trim(); title = String(title || '').trim(); text = String(text || '');
  if (CONTENT_SECS.indexOf(section) < 0) return { ok: false, msg: 'Choose the section.' };
  if (!title || text.length > 4000) return { ok: false, msg: 'Type a title (text up to 4000 characters).' };
  var s = sh_(w.ss, 'Content', CONTENT_HEAD); fixHead_(s, CONTENT_HEAD); row = Number(row); var old = row >= 2 && row <= s.getLastRow() ? String(s.getRange(row, 4).getValue() || '') : '', imgId = dropImg ? '' : old;
  if (img) { var m = /^data:(image\/(jpeg|png|webp|gif));base64,([A-Za-z0-9+\/=]+)$/.exec(String(img)); if (!m) return { ok: false, msg: 'The picture must be a JPG, PNG, WEBP or GIF image.' }; var bytes = Utilities.base64Decode(m[3]); if (bytes.length > 3000000) return { ok: false, msg: 'The picture is too big (3 MB at most).' };
    imgId = driveSub_('Content Images').createFile(Utilities.newBlob(bytes, m[1], 'CONTENT-' + stamp_().replace(/[: ]/g, '') + '.' + (m[2] === 'jpeg' ? 'jpg' : m[2]))).getId(); }
  if (!text.trim() && !imgId) return { ok: false, msg: 'Type the text or add a picture.' };
  if (row >= 2 && row <= s.getLastRow()) s.getRange(row, 1, 1, 4).setValues([[section, title, text, imgId]]); else s.appendRow([section, title, text, imgId]);
  log_(w.ss, 'CONTENT', w.u.name, 'Edited ' + section + ': ' + title); return { ok: true };
}
function contentImage(token, fileId) {   // a picture of the Mission / Objectives / Organization chart content, for anyone logged in
  var w = who_(token); fileId = String(fileId || ''); if (!fileId || !contentRows_(w.ss).some(function (r) { return String(r[3] || '') === fileId; })) throw new Error('Not found.');
  var b = DriveApp.getFileById(fileId).getBlob(); return { ok: true, data: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) };
}
function deleteContent(token, row) {
  var w = need_(token); if (!w.u.admin) return { ok: false, msg: 'Admin only.' };
  var s = sh_(w.ss, 'Content', CONTENT_HEAD); row = Number(row); if (!(row >= 2 && row <= s.getLastRow())) return { ok: false, msg: 'Not found.' };
  var t = s.getRange(row, 2).getValue(); delRow_(s, row); log_(w.ss, 'CONTENT', w.u.name, 'Deleted: ' + t); return { ok: true };
}

// ---------- Announcements ----------
function uid_() { return Utilities.getUuid().replace(/-/g, '').slice(0, 8).toUpperCase(); }
function byTag_(u) { return u.name + ' (' + u.sn + ')'; }
function annScopeTxt_(a) { return a.TYPE === 'OFFICIAL' ? 'Official - whole unit' : (a.COMPANY ? a.COMPANY + ' Company' + (a.PLATOON ? ' / ' + a.PLATOON + ' Platoon' : '') : a.BATTALION + ' Battalion'); }
function annSeen_(a, u) { // is this published announcement meant for this cadet?
  if (a.STATUS !== 'PUBLISHED') return false; if (a.TYPE === 'OFFICIAL') return true;
  return (!a.BATTALION || a.BATTALION === u.BATTALION) && (!a.COMPANY || a.COMPANY === u.COMPANY) && (!a.PLATOON || a.PLATOON === u.PLATOON);
}
function annWho_(a) { return (a.TYPE === 'OFFICIAL' || a['BY ROLE'] !== 'OFFICER') ? 'Admin' : 'Training Staff'; } // who has to approve it: Cadet Officer announcements to a company / platoon: Training Staff. Everything from Training Staff, and every official (whole unit) announcement: Admin.
function annCanReview_(a, u) { return a.STATUS === 'PENDING' && (u.admin || (u.role === 'STAFF' && u.staff && annWho_(a) === 'Training Staff')) && String(a.BY).indexOf('(' + u.sn + ')') < 0; }
function annOut_(a) { return { id: a.ID, on: tsx_(a.TIMESTAMP), type: a.TYPE, scope: annScopeTxt_(a), title: a.TITLE, body: a.BODY, img: String(a.IMAGE || ''), file: annFileOut_(a.FILE), by: a.BY, role: a['BY ROLE'], status: a.STATUS, reviewer: a['REVIEWED BY'], reviewedOn: tsx_(a['REVIEWED ON']), waiting: a.STATUS === 'PENDING' ? annWho_(a) : '' }; }
// Dashboard overview for a cadet: published announcements for them. Shout-outs have their own page (shoutWall).
function overview(token) {
  var w = who_(token), ss = w.ss, u = w.u;
  if (u.pend) return { announcements: [], inCharge: [], chain: [], pend: true };
  var rdA = annIdsRead_(ss, String(u.sn).toUpperCase()), suM = suMap_(ss, String(u.sn).toUpperCase()), ntM = annNtMap_(ss, u.sn), anns = objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (a) { return annSeen_(a, u); }).reverse().slice(0, 15).map(function (a) { var o = annOut_(a); o.read = !!rdA[a.ID]; o.su = suOut_(suM[a.ID]); return annNtAdd_(o, ntM); });
  var cc = u.COMPANY, cb = u.BATTALION, cp = u.PLATOON;
  if (isCocc_(u)) { var ld = String(u['COCC LEADS'] || '').split('/').map(function (x) { return x.trim().toUpperCase(); }); if (!COMP2B_) { COMP2B_ = {}; Object.keys(UNITS).forEach(function (b2) { UNITS[b2].forEach(function (c2) { COMP2B_[c2] = b2; }); }); } if (ld[0] && COMP2B_[ld[0]]) { cc = ld[0]; cb = COMP2B_[ld[0]]; cp = ''; } }
  return { announcements: anns, inCharge: cc ? (inCharge_(ss)[cc] || []) : [], chain: chain_(ss, cb, cc, cp) };
}
// Shout-out Wall: every approved shout-out of the whole unit, visible to everybody who is logged in. A cadet who chose to stay anonymous shows as Anonymous.
function shoutWall(token) {
  var w = who_(token), RX = shoutRx_(w.ss, w.u.sn);
  return objs_(sh_(w.ss, 'Voice', VOICE_HEAD), VOICE_HEAD).filter(function (r) { return r.TYPE === 'SHOUT-OUT' && r.STATUS === 'APPROVED'; }).reverse().slice(0, 100).map(function (r) { var an = r.ANONYMOUS === 'YES', x = RX[r.ID] || { c: {}, mine: '' }; return { id: r.ID, rx: x.c, mine: x.mine, on: r.TIMESTAMP, to: r.TO, text: r.TEXT, anon: an, from: an ? 'Anonymous' : r.NAME, unit: an ? '' : r.COMPANY + ' / ' + r.PLATOON }; });
}
function postAnnouncement(token, type, batt, company, platoon, title, body, suOn, suSlots, suDeadline, suBatches, img, file, suNeed) {
  var w = need_(token), u = w.u, ss = w.ss; type = type === 'OFFICIAL' ? 'OFFICIAL' : 'UNIT'; title = String(title || '').trim(); body = String(body || '').replace(/\s+$/, '');
  if (/^HTML:/.test(body)) { body = 'HTML:' + annClean_(body.slice(5)); if (body.length > 12000) return { ok: false, msg: 'The message is too long.' }; }   // formatted message (bold, italic, lists, spacing)
  var plain = annPlain_(body);
  if (title.length < 3 || title.length > 80) return { ok: false, msg: 'The title must be 3 to 80 characters.' };
  if (plain.length < 5 || plain.length > 3000) return { ok: false, msg: 'The message must be 5 to 3000 characters.' };
  var imgId = ''; if (img) { var im = annImgSave_(img, title); if (!im.ok) return im; imgId = im.id; }
  var fileTag = ''; if (file && file.data) { var fs = annFileSave_(file); if (!fs.ok) return fs; fileTag = fs.tag; }
  var b = '', co = '', pl = '', status, cm = cmo_(u);
  if (type === 'OFFICIAL') { status = u.admin || cm ? 'PUBLISHED' : 'PENDING'; }   // the CMO publishes right away
  else {
    if (!u.full && !cm) { b = u.BATTALION; co = u.COMPANY; var ou = ownUnits_(u).filter(function (x) { return x[0] === String(batt || '') && x[1] === String(company || ''); })[0]; if (ou) { b = ou[0]; co = ou[1]; } pl = String(platoon || ''); if (pl && plt_(co).indexOf(pl) < 0) return { ok: false, msg: 'Choose a platoon of your company.' }; }
    else {
      b = String(batt || ''); co = String(company || ''); pl = String(platoon || '');
      if (!UNITS[b]) return { ok: false, msg: 'Choose the battalion. (For the whole unit, use an Official announcement.)' };
      if (co && UNITS[b].indexOf(co) < 0) return { ok: false, msg: 'Choose a company of that battalion.' };
      if (pl && (!co || plt_(co).indexOf(pl) < 0)) return { ok: false, msg: 'Choose the company, then a platoon of it.' };
    }
    status = u.admin || cm ? 'PUBLISHED' : 'PENDING'; // CMO: published right away. Cadet Officer: the Training Staff approves it first. Training Staff: the Admin approves it. Admin: published right away.
  }
  var suN = 0, suD = ''; if (suOn === true || suOn === 'true') { suN = suSlots === '' || suSlots == null ? 0 : parseInt(suSlots, 10); if (isNaN(suN) || suN < 0 || suN > 5000) return { ok: false, msg: 'Slots must be a number from 1 to 5000 (or leave it empty for no limit).' }; suD = String(suDeadline || '').trim(); if (suD && (!/^\d{4}-\d{2}-\d{2}$/.test(suD) || suD < today_())) return { ok: false, msg: 'The sign-up deadline must be today or a later date.' }; }
  var suB = []; if (suOn === true || suOn === 'true') { var rawB = suBatches; if (typeof rawB === 'string') { try { rawB = JSON.parse(rawB); } catch (eB) { rawB = []; } } (rawB || []).forEach(function (x) { var lb = String(x && x.label || '').replace(/\s+/g, ' ').trim().slice(0, 60); if (!lb) return; var sl = parseInt(x.slots, 10); suB.push({ label: lb, slots: isNaN(sl) || sl < 0 ? 0 : Math.min(sl, 5000) }); }); if (suB.length > 6) return { ok: false, msg: 'Up to 6 date / time options (batches).' }; }
  var da = dupSeen_('ann', u.sn, [type, b, co, pl, title, body, suOn ? 'SU' : '', suN, suD, JSON.stringify(suB)]); if (da) return { ok: false, dup: true, msg: dupMsg_('announcement', da) };
  var id = uid_(), ash = sh_(ss, 'Announcements', ANN_HEAD); fixHead_(ash, ANN_HEAD); ash.appendRow([id, stamp_(), type, b, co, pl, title, body, byTag_(u), u.role, status, status === 'PUBLISHED' ? byTag_(u) : '', status === 'PUBLISHED' ? stamp_() : '', imgId, fileTag]);
  if (suOn === true || suOn === 'true') { var ss0 = sh_(ss, 'Sign-up Setup', SU_SETUP); fixHead_(ss0, SU_SETUP); ss0.appendRow([id, suN || '', suD, '', suB.length ? JSON.stringify(suB) : '', String(suNeed || '').replace(/\s+/g, ' ').trim().slice(0, 60)]); }
  log_(ss, 'ANNOUNCEMENT', u.name, (status === 'PUBLISHED' ? 'Published ' : 'Suggested ') + type + ': ' + title + (suOn ? ' (with sign-up)' : ''));
  return { ok: true, status: status, waiting: status === 'PENDING' ? annWho_({ TYPE: type, 'BY ROLE': u.role }) : '' };
}
var ANN_TAGS = ['b', 'strong', 'i', 'em', 'u', 's', 'br', 'p', 'div', 'ul', 'ol', 'li', 'blockquote', 'h3'];
function annClean_(h) {
  h = String(h || '').replace(/<a\b[^>]*?href\s*=\s*["']?(https?:\/\/[^"'\s>]+)["']?[^>]*>([\s\S]*?)<\/a\s*>/gi, function (m, u, t) { return t.indexOf(u) >= 0 ? t : t + ' ' + u + ' '; })   // pasted hyperlinks keep their address (shown as an Open link button)
    .replace(/<(script|style|iframe|object|embed|svg|math|template|noscript|textarea|select|button)[\s\S]*?<\/\1\s*>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
  return h.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/g, function (m, t) { t = t.toLowerCase(); if (ANN_TAGS.indexOf(t) < 0) return ''; if (t === 'br') return '<br>'; return m.charAt(1) === '/' ? '</' + t + '>' : '<' + t + '>'; }).replace(/<(?![a-z\/])/gi, '&lt;');
}
function annPlain_(body) { var s = String(body || ''); if (!/^HTML:/.test(s)) return s.trim(); return s.slice(5).replace(/<br>|<\/(p|div|li|h3|blockquote)>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim(); }
var ANN_IMG_MAX = 1500000;
function annImgSave_(img, title) {
  var m = /^data:(image\/(jpeg|png|webp|gif));base64,([A-Za-z0-9+\/=]+)$/.exec(String(img || ''));
  if (!m) return { ok: false, msg: 'The picture must be a JPG, PNG, WEBP or GIF image.' };
  var bytes = Utilities.base64Decode(m[3]); if (bytes.length > ANN_IMG_MAX) return { ok: false, msg: 'The picture is too big (1.5 MB at most).' };
  var nm = 'ANN-' + stamp_().replace(/[: ]/g, '') + '-' + String(title || '').replace(/[^\w\- ]/g, '').slice(0, 40) + '.' + (m[2] === 'jpeg' ? 'jpg' : m[2]);
  return { ok: true, id: driveSub_('Announcement Images').createFile(Utilities.newBlob(bytes, m[1], nm)).getId() };
}
// Attached file of an announcement (Ex. a PDF form to download), VIE Dec 13. Saved as "fileId|name".
var ANN_FILE_MAX = 8000000;
function annFileOut_(v) { var s = String(v || ''), k = s.indexOf('|'); return k > 0 ? { id: s.slice(0, k), name: s.slice(k + 1) } : null; }
function annFileSave_(f) {
  var m = /^data:([\w.+\/-]+);base64,([A-Za-z0-9+\/=]+)$/.exec(String(f.data || '')), name = String(f.name || 'file').replace(/[\\\/:*?"<>|]/g, ' ').trim().slice(0, 80) || 'file';
  if (!m || !/\.(pdf|docx?|xlsx?|pptx?|jpe?g|png)$/i.test(name)) return { ok: false, msg: 'The file must be a PDF, Word, Excel, PowerPoint or picture.' };
  var bytes = Utilities.base64Decode(m[2]); if (bytes.length > ANN_FILE_MAX) return { ok: false, msg: 'The file is too big (8 MB at most).' };
  var id = driveSub_('Announcement Files').createFile(Utilities.newBlob(bytes, m[1], name)).getId(); return { ok: true, tag: id + '|' + name };
}
function annFile(token, fileId) {   // same rule as the picture: anyone who can see that announcement
  var w = who_(token), u = w.u; fileId = String(fileId || ''); if (!fileId) throw new Error('Not found.');
  var a = objs_(sh_(w.ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { var f = annFileOut_(x.FILE); return f && f.id === fileId; })[0]; if (!a) throw new Error('Not found.');
  var mine = String(a.BY).indexOf('(' + u.sn + ')') >= 0, ok = mine || u.staff || u.admin || (a.STATUS === 'PUBLISHED' && (u.role === 'CADET' ? annSeen_(a, u) : annVisible_(w.ss, u).some(function (x) { return x.ID === a.ID; })));
  if (!ok) throw new Error('Not allowed.');
  var b = DriveApp.getFileById(fileId).getBlob(); return { ok: true, name: annFileOut_(a.FILE).name, data: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) };
}
function annImage(token, fileId) {   // the picture of an announcement, for anyone logged in who can see that announcement
  var w = who_(token), u = w.u; fileId = String(fileId || ''); if (!fileId) throw new Error('Not found.');
  var a = objs_(sh_(w.ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { return String(x.IMAGE || '') === fileId; })[0]; if (!a) throw new Error('Not found.');
  var mine = String(a.BY).indexOf('(' + u.sn + ')') >= 0, ok = mine || u.staff || u.admin || (a.STATUS === 'PUBLISHED' && (u.role === 'CADET' ? annSeen_(a, u) : annVisible_(w.ss, u).some(function (x) { return x.ID === a.ID; })));
  if (!ok) throw new Error('Not allowed.');
  var b = DriveApp.getFileById(fileId).getBlob(); return { ok: true, data: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) };
}
var SU_SETUP = ['ANN ID', 'SLOTS', 'DEADLINE', 'CLOSED', 'BATCHES', 'NEED FILE'], SU_HEAD = ['ANN ID', 'SN', 'NAME', 'UNIT', 'ON', 'STATUS', 'BATCH', 'CONTACT', 'FILE']; // NEED FILE: what the cadet must upload to sign up (Ex. Parent's consent), VIE Dec 14
function suMap_(ss, sn) {   // announcement id -> { slots, deadline, closed, open, count, mine }
  var M = {}, st = ss.getSheetByName('Sign-up Setup'); if (!st || st.getLastRow() < 2) return M;
  var td = today_(); objs_(st, SU_SETUP).forEach(function (r) { var dl = tsx_(r.DEADLINE).slice(0, 10), cl = String(r.CLOSED).toUpperCase() === 'YES'; var bt = []; try { bt = JSON.parse(String(r.BATCHES || '[]')); } catch (eJ) {} M[String(r['ANN ID'])] = { slots: parseInt(r.SLOTS, 10) || 0, deadline: dl, closed: cl, open: !cl && (!dl || td <= dl), count: 0, mine: false, mineBatch: 0, mineFile: '', need: String(r['NEED FILE'] || ''), row: r._row, batches: (bt || []).map(function (b, i) { return { n: i + 1, label: String(b.label || ''), slots: parseInt(b.slots, 10) || 0, count: 0 }; }) }; });
  var sg = ss.getSheetByName('Sign-ups'); if (sg && sg.getLastRow() > 1) objs_(sg, SU_HEAD).forEach(function (r) { var m = M[String(r['ANN ID'])]; if (m && String(r.STATUS).toUpperCase() === 'JOINED') { m.count++; var bi = parseInt(r.BATCH, 10) || 0; if (bi >= 1 && bi <= m.batches.length) m.batches[bi - 1].count++; if (sn && String(r.SN).toUpperCase() === sn) { m.mine = true; m.mineBatch = bi; m.mineFile = annFileOut_(r.FILE) ? annFileOut_(r.FILE).name : ''; } } });
  return M;
}
function suOut_(m) { if (!m) return null; var bs = m.batches.map(function (b) { return { n: b.n, label: b.label, slots: b.slots, count: b.count, full: !!b.slots && b.count >= b.slots }; }); return { slots: m.slots, deadline: m.deadline, closed: m.closed, open: m.open, count: m.count, mine: m.mine, mineBatch: m.mineBatch, need: m.need, mineFile: m.mineFile, batches: bs, full: bs.length ? bs.every(function (b) { return b.full; }) : (!!m.slots && m.count >= m.slots) }; }
function annJoin(token, id, join, batch, file) {
  var w = who_(token), u = w.u, ss = w.ss; id = String(id || ''); var sn = String(u.sn).toUpperCase();
  if (u.role !== 'CADET' && u.role !== 'OFFICER' && u.role !== 'STAFF') return { ok: false, msg: 'Only cadets, cadet officers and training staff can sign up.' };
  var a = objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!a || a.STATUS !== 'PUBLISHED') return { ok: false, msg: 'This announcement is not available.' };
  var seen = u.role === 'CADET' ? annSeen_(a, u) : annVisible_(ss, u).some(function (x) { return String(x.ID) === String(id); }); if (!seen) return { ok: false, msg: 'This announcement is not for you.' };
  var lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return { ok: false, msg: 'The system is busy. Please try again in a moment.' };
  try {
    var m = suMap_(ss, sn)[id]; if (!m) return { ok: false, msg: 'This announcement has no sign-up.' };
    var sg = sh_(ss, 'Sign-ups', SU_HEAD); fixHead_(sg, SU_HEAD); sg.getRange('A:B').setNumberFormat('@'); sg.getRange('H:H').setNumberFormat('@');
    var mine = objs_(sg, SU_HEAD).filter(function (r) { return String(r['ANN ID']) === id && String(r.SN).toUpperCase() === sn; })[0], was = mine && String(mine.STATUS).toUpperCase() === 'JOINED';
    if (join === true || join === 'true') {
      var bn = 0, ftag = '';
      if (m.need && file && file.data) { if (!m.open) return { ok: false, msg: m.closed ? 'The sign-up is closed.' : 'The sign-up deadline has passed.' }; var sf = suFileSave_(file, sn); if (!sf.ok) return sf; ftag = sf.tag; }
      if (m.need && !ftag && !(mine && annFileOut_(mine.FILE))) return { ok: false, msg: 'Please upload the ' + m.need + ' first (PDF or picture), then press the button again.' };
      if (ftag && was) { sg.getRange(mine._row, 9).setValue(ftag); if (!m.batches.length || (parseInt(mine.BATCH, 10) || 0) === (parseInt(batch, 10) || 0)) return { ok: true, su: suOut_(suMap_(ss, sn)[id]) }; }
      if (m.batches.length) { bn = parseInt(batch, 10) || 0; if (bn < 1 || bn > m.batches.length) return { ok: false, msg: 'Please choose a date / time.' }; if (was && (parseInt(mine.BATCH, 10) || 0) === bn) return { ok: true, su: suOut_(m) }; }
      else if (was) return { ok: true, su: suOut_(m) };
      if (!m.open) return { ok: false, msg: m.closed ? 'The sign-up is closed.' : 'The sign-up deadline has passed.' };
      if (m.batches.length) { var bb = m.batches[bn - 1]; if (bb.slots && bb.count >= bb.slots) return { ok: false, msg: 'Batch ' + bn + ' (' + bb.label + ') is full. Please choose another one.' }; }
      else if (m.slots && m.count >= m.slots) return { ok: false, msg: 'The slots are full (' + m.slots + ').' };
      var unit = u.role === 'CADET' ? [u.COMPANY, u.PLATOON].filter(String).join(' / ') : String(u.COMPANY || u.POSITION || roleTxt_(u)), ph = String(u['CONTACT NR'] || '');
      if (mine) { sg.getRange(mine._row, 3, 1, 6).setValues([[u.name, unit, stamp_(), 'JOINED', bn || '', ph]]); if (ftag) sg.getRange(mine._row, 9).setValue(ftag); } else sg.appendRow([id, sn, u.name, unit, stamp_(), 'JOINED', bn || '', ph, ftag]);
    } else {
      if (!was) return { ok: true, su: suOut_(m) };
      if (!m.open) return { ok: false, msg: 'The sign-up is already closed, so it can no longer be cancelled here. Please tell the one who posted it.' };
      sg.getRange(mine._row, 6).setValue('CANCELLED');
    }
    return { ok: true, su: suOut_(suMap_(ss, sn)[id]) };
  } finally { lock.releaseLock(); }
}
function roleTxt_(u) { return u.role === 'STAFF' ? 'Training Staff' : u.role === 'OFFICER' ? 'Cadet Officer' : 'Cadet'; }
function suAllowed_(u, a) { return !!(u.admin || u.staff || String(a.BY).indexOf('(' + u.sn + ')') >= 0); }
function annSignups(token, id) {   // the list of those who are willing to join: the one who posted it, the Training Staff and the Admin
  var w = need_(token), u = w.u, ss = w.ss; id = String(id || ''); var a = objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0];
  if (!a) return { ok: false, msg: 'Announcement not found.' }; if (!suAllowed_(u, a)) return { ok: false, msg: 'Only the one who posted it, the Training Staff and the Admin can see the list.' };
  var m = suMap_(ss, '')[id]; if (!m) return { ok: false, msg: 'This announcement has no sign-up.' };
  var rows = [], cancelled = 0, sg = ss.getSheetByName('Sign-ups'); if (sg && sg.getLastRow() > 1) objs_(sg, SU_HEAD).forEach(function (r) { if (String(r['ANN ID']) !== id) return; if (String(r.STATUS).toUpperCase() === 'JOINED') rows.push({ sn: String(r.SN), name: String(r.NAME), unit: String(r.UNIT), on: tsx_(r.ON), batch: parseInt(r.BATCH, 10) || 0, contact: String(r.CONTACT || ''), file: annFileOut_(r.FILE) }); else cancelled++; });
  rows.sort(function (x, y) { return x.batch - y.batch || (x.unit < y.unit ? -1 : x.unit > y.unit ? 1 : x.name < y.name ? -1 : 1); });
  return { ok: true, title: a.TITLE, su: suOut_(m), rows: rows, cancelled: cancelled };
}
// The file a cadet uploads to sign up (Ex. Parent's consent): PDF or picture, 8 MB at most, kept in Drive "Sign-up Files"
function suFileSave_(f, sn) {
  var m = /^data:([\w.+\/-]+);base64,([A-Za-z0-9+\/=]+)$/.exec(String(f.data || '')), name = String(f.name || 'file').replace(/[\\\/:*?"<>|]/g, ' ').trim().slice(0, 80) || 'file';
  if (!m || !/\.(pdf|jpe?g|png|heic|webp|docx?)$/i.test(name)) return { ok: false, msg: 'The file must be a PDF, a picture (JPG / PNG) or a Word file.' };
  var bytes = Utilities.base64Decode(m[2]); if (bytes.length > ANN_FILE_MAX) return { ok: false, msg: 'The file is too big (8 MB at most). Take the photo again in a smaller size.' };
  var id = driveSub_('Sign-up Files').createFile(Utilities.newBlob(bytes, m[1], sn + ' - ' + name)).getId(); return { ok: true, tag: id + '|' + sn + ' - ' + name };
}
function suFile(token, annId, sn) {   // the one who posted it, the Training Staff, the Admin, or the cadet who uploaded it
  var w = who_(token), u = w.u, ss = w.ss; annId = String(annId || ''); sn = String(sn || u.sn || '').toUpperCase();
  var a = objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { return String(x.ID) === String(annId); })[0]; if (!a) throw new Error('Not found.');
  if (!(suAllowed_(u, a) || String(u.sn).toUpperCase() === sn)) throw new Error('Not allowed.');
  var sg = ss.getSheetByName('Sign-ups'), r = sg ? objs_(sg, SU_HEAD).filter(function (x) { return String(x['ANN ID']) === annId && String(x.SN).toUpperCase() === sn; })[0] : null, f = r && annFileOut_(r.FILE); if (!f) throw new Error('No file uploaded.');
  var b = DriveApp.getFileById(f.id).getBlob(); return { ok: true, name: f.name, data: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) };
}
function annSignupClose(token, id, closed) {
  var w = need_(token), u = w.u, ss = w.ss; id = String(id || ''); var a = objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0];
  if (!a) return { ok: false, msg: 'Announcement not found.' }; if (!suAllowed_(u, a)) return { ok: false, msg: 'Only the one who posted it, the Training Staff and the Admin can close the sign-up.' };
  var m = suMap_(ss, '')[id]; if (!m) return { ok: false, msg: 'This announcement has no sign-up.' };
  ss.getSheetByName('Sign-up Setup').getRange(m.row, 4).setValue(closed === true || closed === 'true' ? 'YES' : ''); log_(ss, 'ANNOUNCEMENT', u.name, (closed === true || closed === 'true' ? 'Closed' : 'Reopened') + ' sign-up: ' + a.TITLE);
  return { ok: true };
}
// Staff view: Admin sees every announcement (newest first). Training Staff see their own and the Cadet Officer announcements waiting for them. Cadet Officers see the ones they posted.
function listAnnouncements(token) {
  var w = need_(token), u = w.u; var all = objs_(sh_(w.ss, 'Announcements', ANN_HEAD), ANN_HEAD).reverse();
  if (!u.admin) all = all.filter(function (a) { return String(a.BY).indexOf('(' + u.sn + ')') >= 0 || (u.role === 'STAFF' && u.staff && a['BY ROLE'] === 'OFFICER' && a.TYPE === 'UNIT'); });
  all.sort(function (x, y) { return (annCanReview_(y, u) ? 1 : 0) - (annCanReview_(x, u) ? 1 : 0); }); // the ones waiting for my approval first
  var suM = suMap_(w.ss, ''), ntM = annNtMap_(w.ss, u.sn); return all.slice(0, 150).map(function (a) { var o = annOut_(a); o.canReview = annCanReview_(a, u); o.su = suOut_(suM[a.ID]); return annNtAdd_(o, ntM); });
}
function reviewAnnouncement(token, id, action) {
  var w = need_(token), u = w.u, s = sh_(w.ss, 'Announcements', ANN_HEAD), rows = objs_(s, ANN_HEAD), a = rows.filter(function (x) { return String(x.ID) === String(id); })[0];
  if (!a) return { ok: false, msg: 'Announcement not found.' };
  var own = String(a.BY).indexOf('(' + u.sn + ')') >= 0, st;
  if (action === 'DELETE') {
    if (!u.admin && !own) return { ok: false, msg: 'You can only delete your own announcements.' };
    var su = suMap_(w.ss, '')[id]; try { var sp = w.ss.getSheetByName('Sign-ups'); if (sp && sp.getLastRow() > 1) { var sv = sp.getRange(2, 1, sp.getLastRow() - 1, 1).getValues(), first = 0, cnt = 0; for (var q = sv.length - 1; q >= 0; q--) if (String(sv[q][0]) === id) { sp.deleteRow(q + 2); } } if (su) w.ss.getSheetByName('Sign-up Setup').deleteRow(su.row); } catch (eS) {}
    s.deleteRow(a._row); log_(w.ss, 'ANNOUNCEMENT', u.name, 'DELETED: ' + a.TITLE + (su ? ' (and its sign-up list)' : '')); return { ok: true };
  }
  if (action === 'REMOVE') { if (!u.admin && !own) return { ok: false, msg: 'You can only remove your own announcements.' }; st = 'REMOVED'; }
  else if (action === 'PUBLISH' || action === 'REJECT') { if (a.STATUS !== 'PENDING') return { ok: false, msg: 'This announcement is not waiting for approval.' }; if (!annCanReview_(a, u)) return { ok: false, msg: annWho_(a) === 'Admin' ? 'Only the Admin can approve this announcement.' : 'Only the Training Staff or the Admin can approve a Cadet Officer announcement. You cannot approve your own.' }; st = action === 'PUBLISH' ? 'PUBLISHED' : 'REJECTED'; }
  else return { ok: false, msg: 'Unknown action.' };
  s.getRange(a._row, ci_(ANN_HEAD, 'STATUS'), 1, 3).setValues([[st, byTag_(u), stamp_()]]); log_(w.ss, 'ANNOUNCEMENT', u.name, st + ': ' + a.TITLE); return { ok: true };
}

// ---------- Voice of Cadets: suggestions and shout-outs ----------
// Duplicate guard: the same person sending the same details again is refused, and the screen says it was already submitted.
function dupSeen_(kind, sn, parts, hours) {
  var c = CacheService.getScriptCache(), raw = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, [kind, sn].concat(parts).map(function (x) { return String(x == null ? '' : x).trim().toLowerCase(); }).join('|'), Utilities.Charset.UTF_8)).slice(0, 40), k = 'D|' + raw, at = c.get(k);
  if (at) return at; c.put(k, stamp_(), Math.min(21600, (hours || 6) * 3600)); return '';
}
function dupMsg_(what, at) { return 'Already submitted' + (at ? ' on ' + at : '') + ': you already sent this same ' + what + '. It was not sent again.'; }
var VOICE_CATS = ['Grade', 'Training', 'Attendance', 'Merits / Demerits', 'Instructor / Staff', 'Facilities / Equipment', 'Safety', 'Other'];
function submitVoice(token, type, to, text, anon, cat) {
  var w = who_(token), u = w.u; if (u.role !== 'CADET') return { ok: false, msg: 'Cadets only.' };
  type = type === 'SHOUT-OUT' ? 'SHOUT-OUT' : type === 'COMPLAINT' ? 'COMPLAINT' : 'SUGGESTION'; cat = type === 'COMPLAINT' ? (VOICE_CATS.indexOf(cat) >= 0 ? cat : 'Other') : ''; text = String(text || '').trim(); to = String(to || '').trim().slice(0, 60);
  if (text.length < 5) return { ok: false, msg: 'Please type your message.' }; if (text.length > 600) return { ok: false, msg: 'Message is too long (600 characters max).' };
  var c = CacheService.getScriptCache(), k = 'V|' + u.sn, n = Number(c.get(k) || 0); if (n >= 5) return { ok: false, msg: 'You sent a lot of messages. Please try again in an hour.' }; c.put(k, String(n + 1), 3600);
  var dv = dupSeen_('voice', u.sn, [type, cat, to, text]); if (dv) return { ok: false, dup: true, msg: dupMsg_('message', dv) };
  fixHead_(sh_(w.ss, 'Voice', VOICE_HEAD), VOICE_HEAD); sh_(w.ss, 'Voice', VOICE_HEAD).appendRow([uid_(), stamp_(), u.sn, u.name, u.BATTALION, u.COMPANY, u.PLATOON, type, to, text, 'PENDING', '', '', type === 'SHOUT-OUT' && anon ? 'YES' : '', cat]);
  return { ok: true, msg: type === 'COMPLAINT' ? 'Your complaint (' + cat + ') was sent to the officers. They will read it.' : type === 'SHOUT-OUT' ? 'Thank you! Your shout-out will show on the Shout-out Wall once an officer approves it' + (anon ? ' (as Anonymous).' : '.') : 'Thank you! Your suggestion was sent to the officers.' };
}
function myVoice(token) {
  var w = who_(token); return objs_(sh_(w.ss, 'Voice', VOICE_HEAD), VOICE_HEAD).filter(function (r) { return r['STUDENT NUMBER'] === w.u.sn; }).reverse().map(function (r) { return { id: r.ID, on: r.TIMESTAMP, type: r.TYPE, to: r.TO, text: r.TEXT, status: r.STATUS, anon: r.ANONYMOUS === 'YES', reviewedOn: tsx_(r['REVIEWED ON']), cat: r.CATEGORY || '', reply: r.REPLY || '', replyBy: r['REPLY BY'] || '', replyOn: tsx_(r['REPLY ON']), seen: tsx_(r['SEEN ON']) }; });
}
// The cadet deletes his / her own message; a reviewer deletes one of his / her company.
function voiceDelete(token, id) {
  var w = who_(token), s = sh_(w.ss, 'Voice', VOICE_HEAD), r = objs_(s, VOICE_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Not found.' };
  var own = String(r['STUDENT NUMBER']).toUpperCase() === String(w.u.sn).toUpperCase(); if (!own && !(w.u.staff || w.u.role === 'OFFICER') ) return { ok: false, msg: 'Not allowed.' };
  if (!own && !voiceScope_(w)(r)) return { ok: false, msg: 'This is not from your company.' };
  delRow_(s, r._row); log_(w.ss, 'VOICE', w.u.name, 'Deleted ' + String(r.TYPE).toLowerCase() + ' of ' + r.NAME + (own ? ' (by the sender)' : '')); return { ok: true };
}
function voiceScope_(w) { var u = w.u; return function (r) { return u.full || ownUnits_(u).some(function (x) { return r.BATTALION === x[0] && r.COMPANY === x[1]; }); }; }
function listVoice(token) {
  var w = need_(token), f = voiceScope_(w);
  return objs_(sh_(w.ss, 'Voice', VOICE_HEAD), VOICE_HEAD).filter(f).reverse().slice(0, 200).map(function (r) { return { id: r.ID, on: r.TIMESTAMP, sn: r['STUDENT NUMBER'], name: r.NAME, unit: r.COMPANY + ' / ' + r.PLATOON, type: r.TYPE, to: r.TO, text: r.TEXT, status: r.STATUS, by: r['REVIEWED BY'], reviewedOn: r['REVIEWED ON'], anon: r.ANONYMOUS === 'YES', cat: r.CATEGORY || '', reply: r.REPLY || '', replyBy: r['REPLY BY'] || '', replyOn: tsx_(r['REPLY ON']), seen: tsx_(r['SEEN ON']) }; });
}
function voiceCats() { return VOICE_CATS; }
// A reviewer answers a complaint / suggestion (before or after marking it Noted). The cadet sees the answer in Voice of Cadets; the reviewer sees an eye once the cadet has opened it.
function replyVoice(token, id, text) {
  var w = need_(token), s = sh_(w.ss, 'Voice', VOICE_HEAD); fixHead_(s, VOICE_HEAD); var r = objs_(s, VOICE_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0];
  if (!r) return { ok: false, msg: 'Not found.' }; if (!(w.u.staff || w.u.role === 'OFFICER' || w.u.admin)) return { ok: false, msg: 'Not allowed.' }; if (!voiceScope_(w)(r)) return { ok: false, msg: 'This is not from your company.' };
  text = String(text || '').trim(); if (text.length < 2) return { ok: false, msg: 'Please type your reply.' }; if (text.length > 1000) return { ok: false, msg: 'The reply is too long (1000 characters max).' };
  s.getRange(r._row, ci_(VOICE_HEAD, 'REPLY'), 1, 4).setValues([[text, byTag_(w.u), stamp_(), '']]);
  notify_(w.ss, r['STUDENT NUMBER'], 'VOICE', 'Reply to your ' + (r.TYPE === 'COMPLAINT' ? 'complaint' : r.TYPE === 'SHOUT-OUT' ? 'shout-out' : 'suggestion'), text, 'vc');
  log_(w.ss, 'VOICE', w.u.name, 'Replied to the ' + String(r.TYPE).toLowerCase() + ' of ' + r.NAME); return { ok: true };
}
// The cadet opened Voice of Cadets: replies and reviews not seen yet are marked seen (the reviewer sees an eye).
function voiceSeen(token) {
  var w = who_(token); if (w.u.role !== 'CADET') return { ok: true }; var s = sh_(w.ss, 'Voice', VOICE_HEAD), n = 0, sn = String(w.u.sn).toUpperCase(), col = ci_(VOICE_HEAD, 'SEEN ON'); if (s.getLastColumn() < VOICE_HEAD.length) fixHead_(s, VOICE_HEAD);
  objs_(s, VOICE_HEAD).forEach(function (r) { if (String(r['STUDENT NUMBER']).toUpperCase() === sn && !r['SEEN ON'] && (r.REPLY || r.STATUS !== 'PENDING')) { s.getRange(r._row, col).setValue(stamp_()); n++; } });
  return { ok: true, n: n };
}
// Reactions on the Shout-out Wall: one reaction per person per shout-out (tap the same one again to take it back).
var SHR_HEAD = ['SHOUT ID', 'USERNAME', 'REACTION', 'ON'], SHR_OK = ['👍', '❤️', '😂', '👏', '🔥'];
function shoutRx_(ss, me) { var m = {}; me = String(me || '').toUpperCase(); var s = ss.getSheetByName('Shout Reactions'); if (!s) return m; vals_(s).forEach(function (r) { var id = String(r[0]); if (!id) return; var o = m[id] = m[id] || { c: {}, mine: '' }; o.c[r[2]] = (o.c[r[2]] || 0) + 1; if (String(r[1]).toUpperCase() === me) o.mine = r[2]; }); return m; }
function shoutReact(token, id, rx) {
  var w = who_(token), me = String(w.u.sn).toUpperCase(); id = String(id || ''); if (SHR_OK.indexOf(rx) < 0) return { ok: false, msg: 'Unknown reaction.' };
  var ok = objs_(sh_(w.ss, 'Voice', VOICE_HEAD), VOICE_HEAD).some(function (r) { return String(r.ID) === String(id) && r.TYPE === 'SHOUT-OUT' && r.STATUS === 'APPROVED'; }); if (!ok) return { ok: false, msg: 'This shout-out is not on the wall.' };
  var s = sh_(w.ss, 'Shout Reactions', SHR_HEAD), v = vals_(s), at = -1; for (var i = 0; i < v.length; i++) if (String(v[i][0]) === id && String(v[i][1]).toUpperCase() === me) { at = i; break; }
  if (at >= 0 && v[at][2] === rx) delRow_(s, at + 2); else if (at >= 0) s.getRange(at + 2, 3, 1, 2).setValues([[rx, stamp_()]]); else s.appendRow([id, me, rx, stamp_()]);
  var o = shoutRx_(w.ss, me)[id] || { c: {}, mine: '' }; return { ok: true, c: o.c, mine: o.mine };
}

function reviewVoice(token, id, yes) {
  var w = need_(token), s = sh_(w.ss, 'Voice', VOICE_HEAD), r = objs_(s, VOICE_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0];
  if (!r) return { ok: false, msg: 'Not found.' }; if (!voiceScope_(w)(r)) return { ok: false, msg: 'This is not from your company.' };
  fixHead_(s, VOICE_HEAD); s.getRange(r._row, ci_(VOICE_HEAD, 'STATUS'), 1, 3).setValues([[yes ? 'APPROVED' : 'REJECTED', byTag_(w.u), stamp_()]]); s.getRange(r._row, ci_(VOICE_HEAD, 'SEEN ON')).setValue(''); log_(w.ss, 'VOICE', w.u.name, (yes ? 'Approved ' : 'Rejected ') + r.TYPE.toLowerCase() + ' of ' + r.NAME); return { ok: true };
}

// ---------- Help & Inquiries (a conversation per inquiry: cadet <-> officer, forwardable to the Admin) ----------
function inqMsgs_(ss) { var m = {}, nm = {}; objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) { nm[String(a.NAME).toUpperCase()] = a.USERNAME; });
  vals_(sh_(ss, 'Messages', MSG_HEAD)).forEach(function (r) { var sn = r[5] || nm[String(r[2]).toUpperCase()] || ''; (m[r[0]] = m[r[0]] || []).push({ on: r[1], from: r[2], role: r[3], text: r[4], sn: sn }); }); return m; }
function inqOut_(r, m) { return { id: r.ID, on: r.TIMESTAMP, sn: r['STUDENT NUMBER'], name: r.NAME, unit: r.COMPANY + ' / ' + r.PLATOON, category: r.CATEGORY, subject: r.SUBJECT, status: r.STATUS, assigned: r['ASSIGNED TO'], updated: r['LAST UPDATE'], endorsedBy: r['ENDORSED BY'], endorsedRole: r['ENDORSED ROLE'], endorsedOn: r['ENDORSED ON'], fromRole: r['FROM ROLE'] === 'OFFICER' ? 'Cadet Officer' : 'Cadet', msgs: m[r.ID] || [] }; }
function addMsg_(ss, id, u, text) { sh_(ss, 'Messages', MSG_HEAD).appendRow([id, stamp_(), u.name, u.role === 'CADET' ? 'CADET' : u.role, text, u.sn]); }
function setInq_(ss, r, status, assigned) { var s = sh_(ss, 'Inquiries', INQ_HEAD); s.getRange(r._row, ci_(INQ_HEAD, 'STATUS'), 1, 1).setValue(status); s.getRange(r._row, ci_(INQ_HEAD, 'ASSIGNED TO'), 1, 2).setValues([[assigned, stamp_()]]); }
function cmo_(u) { if (!u || (u.role !== 'OFFICER' && u.role !== 'STAFF') || !u.approved) return false; var p = String(u.POSITION || '').toUpperCase(); return /(^|[^A-Z0-9])(CMO|S[- .]?7)($|[^A-Z0-9])/.test(p) || /CIVIL[\s-]*MILITARY/.test(p); }
// Who answers: a cadet's inquiry is answered by the Training Staff (S1) and the Admin only. A Cadet Officer's own inquiry is answered by the Admin only. Cadet Officers never answer inquiries.
function inqResponder_(u) { // Cadet Officers or Training Staff whose designation is S1, Corps Adjutant, Corps Personnel or CMO answer inquiries too
  if (!u || (u.role !== 'OFFICER' && u.role !== 'STAFF') || !u.approved) return false; var p = String(u.POSITION || '').toUpperCase();
  if (cmo_(u)) return true;
  return /(^|[^A-Z0-9])S[- .]?1($|[^A-Z0-9])/.test(p) || /CORPS\s+ADJUTANT/.test(p) || /CORPS\s+PERSONNEL/.test(p) || /CORPS\s+COMMANDER/.test(p) || isAdminNcoPos_(p);
}
// Other Training Staff can READ the cadet inquiries (view only); only the Admin, Admin NCO, S1, Corps Adjutant, Corps Personnel and Corps Commander answer.
function inqCanView_(u, r) { if (String(r['STUDENT NUMBER']).toUpperCase() === String(u.sn).toUpperCase()) return false; return inqCanHandle_(u, r) || (u.role === 'STAFF' && !!u.staff && r['FROM ROLE'] !== 'OFFICER'); }
function inqCanHandle_(u, r) {
  if (String(r['STUDENT NUMBER']).toUpperCase() === String(u.sn).toUpperCase()) return false; // never your own inquiry
  return !!(u.admin || inqResponder_(u)); // the Admin, Admin NCO, S1, Corps Adjutant, Corps Personnel, Corps Commander: cadet AND Cadet Officer inquiries
}
function inqResponderEmails_(ss, skipSn) { var out = []; objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) { if ((a.ROLE !== 'OFFICER' && a.ROLE !== 'STAFF') || String(a.APPROVED).toUpperCase() !== 'YES' || !a.EMAIL || String(a.USERNAME).toUpperCase() === String(skipSn).toUpperCase()) return; var p = person_(ss, a.USERNAME); if (inqResponder_({ role: a.ROLE, approved: true, POSITION: p.POSITION })) out.push(a.EMAIL); }); return out; }
function submitInquiry(token, category, subject, text) {
  var w = who_(token), u = w.u; if (u.role !== 'CADET' && u.role !== 'OFFICER') return { ok: false, msg: 'Cadets and Cadet Officers only.' }; var isOff = u.role === 'OFFICER';
  text = String(text || '').trim(); subject = String(subject || '').trim(); if (INQ_CATS.indexOf(category) < 0) category = 'Others'; if (!subject) subject = text.slice(0, 50);
  if (text.length < 5) return { ok: false, msg: 'Please type your message.' }; if (text.length > 1500) return { ok: false, msg: 'Message is too long (1500 characters max).' };
  var di = dupSeen_('inq', u.sn, [category, subject, text]); if (di) return { ok: false, dup: true, msg: dupMsg_('inquiry', di) };
  var id = uid_(); fixHead_(sh_(w.ss, 'Inquiries', INQ_HEAD), INQ_HEAD); sh_(w.ss, 'Inquiries', INQ_HEAD).appendRow([id, stamp_(), u.sn, u.name, u.BATTALION, u.COMPANY, u.PLATOON, category, subject.slice(0, 80), 'OPEN', isOff ? 'ADMIN' : 'Training Staff / Admin', stamp_(), '', '', '', isOff ? 'OFFICER' : 'CADET']); addMsg_(w.ss, id, u, text);
  try { mailOrQueue_({ to: [OFFICER_EMAIL || Session.getEffectiveUser().getEmail()].concat(inqResponderEmails_(w.ss, u.sn)).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(','), name: UNIT, replyTo: u.EMAIL, subject: UNIT + ': ' + (isOff ? 'Cadet Officer inquiry: ' : 'Cadet inquiry: ') + u.name + ' (' + u.sn + ') - ' + category, htmlBody: mailShell_('Officer', '<p><b>' + esc_(u.name) + '</b> (' + esc_(u.sn) + ', ' + esc_(u.COMPANY + ' / ' + u.PLATOON) + ') sent an inquiry about <b>' + esc_(category) + '</b>:</p><blockquote>' + esc_(text).replace(/\n/g, '<br>') + '</blockquote><p>Reply from the portal (Help &amp; Inquiries).</p>') }); } catch (e) {}
  return { ok: true };
}
function myInquiries(token) {
  var w = who_(token), m = inqMsgs_(w.ss); return inqRowsNow_(w.ss).filter(function (r) { return userKey_(r['STUDENT NUMBER']) === userKey_(w.u.sn); }).reverse().map(function (r) { return inqOut_(r, m); });
}
function cadetFollowUp(token, id, text) {
  var w = who_(token), u = w.u; if (u.role !== 'CADET' && u.role !== 'OFFICER') return { ok: false, msg: 'Not allowed.' }; 
  var  s = sh_(w.ss, 'Inquiries', INQ_HEAD), r = objs_(s, INQ_HEAD).filter(function (x) { return String(x.ID) === String(id) && x['STUDENT NUMBER'] === u.sn; })[0];
  text = String(text || '').trim(); if (!r) return { ok: false, msg: 'Not found.' }; if (text.length < 2 || text.length > 1500) return { ok: false, msg: 'Type your message (1500 characters max).' };
  addMsg_(w.ss, id, u, text); setInq_(w.ss, r, 'OPEN', (r.STATUS === 'FORWARDED' || r['FROM ROLE'] === 'OFFICER') ? 'ADMIN' : 'Training Staff / Admin'); return { ok: true };
}
// Staff: officers see their own company, Training Staff / 1st Class see all, Admin sees all (forwarded ones are marked).
function listInquiries(token) {
  var w = need_(token), u = w.u, m = inqMsgs_(w.ss);
  return inqRowsNow_(w.ss).filter(function (r) { return inqCanView_(u, r); }).reverse().slice(0, 200).map(function (r) { var o = inqOut_(r, m); o.canReply = inqCanHandle_(u, r); return o; });
}
function replyInquiry(token, id, text) {
  var w = need_(token), u = w.u, s = sh_(w.ss, 'Inquiries', INQ_HEAD), r = objs_(s, INQ_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0];
  text = String(text || '').trim(); if (!r) return { ok: false, msg: 'Not found.' }; if (!inqCanHandle_(u, r)) return { ok: false, msg: 'Inquiries are answered by the Admin, the Admin NCO, the S1, Corps Commander, Corps Adjutant and Corps Personnel.' }; if (!text) return { ok: false, msg: 'Type a reply.' }; if (text.length > 1500) return { ok: false, msg: 'Reply is too long.' };
  addMsg_(w.ss, id, u, text); setInq_(w.ss, r, 'ANSWERED', ''); var p = person_(w.ss, String(r['STUDENT NUMBER']));
  notify_(w.ss, r['STUDENT NUMBER'], 'INQUIRY', 'Reply to your inquiry', r.SUBJECT + ': ' + text, r['FROM ROLE'] === 'OFFICER' ? 'cn' : 'hi');
  try { if (p.EMAIL) mailOrQueue_({ to: p.EMAIL, name: UNIT, subject: UNIT + ': Reply to your inquiry from ' + u.name, htmlBody: mailShell_(p.NAME, '<p>About your inquiry <b>' + esc_(r.SUBJECT) + '</b>:</p><blockquote>' + esc_(text).replace(/\n/g, '<br>') + '</blockquote><p>Log in to the portal (Help &amp; Inquiries) to see the whole conversation or reply.</p>') }); } catch (e) {}
  log_(w.ss, 'INQUIRY', u.name, 'Replied to ' + r.NAME + ': ' + r.SUBJECT); return { ok: true };
}
function forwardInquiry(token, id, note) {
  var w = need_(token), u = w.u; if (u.admin) return { ok: false, msg: 'You are the Admin: please reply directly.' };
  var s = sh_(w.ss, 'Inquiries', INQ_HEAD), r = objs_(s, INQ_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Not found.' }; if (!inqCanHandle_(u, r)) return { ok: false, msg: 'Not allowed.' };
  addMsg_(w.ss, id, u, '(Forwarded to the Admin) ' + String(note || 'Needs the Admin\'s decision.').slice(0, 500)); setInq_(w.ss, r, 'FORWARDED', 'ADMIN'); fixHead_(s, INQ_HEAD); s.getRange(r._row, ci_(INQ_HEAD, 'ENDORSED BY'), 1, 3).setValues([[byTag_(u), u.role === 'STAFF' ? 'Training Staff' : 'Cadet Officer', stamp_()]]);
  log_(w.ss, 'INQUIRY', u.name, 'Forwarded to Admin: ' + r.NAME + ' - ' + r.SUBJECT); return { ok: true };
}
function closeInquiry(token, id) {
  var w = need_(token), s = sh_(w.ss, 'Inquiries', INQ_HEAD), r = objs_(s, INQ_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r || !inqCanHandle_(w.u, r)) return { ok: false, msg: 'Not found.' };
  setInq_(w.ss, r, 'CLOSED', ''); return { ok: true };
}

// The sender takes an inquiry back (only while nobody has answered yet).
function cancelInquiry(token, id) {
  var w = who_(token), s = sh_(w.ss, 'Inquiries', INQ_HEAD), r = objs_(s, INQ_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0];
  if (!r || String(r['STUDENT NUMBER']).toUpperCase() !== String(w.u.sn).toUpperCase()) return { ok: false, msg: 'Not found.' };
  var msgs = vals_(sh_(w.ss, 'Messages', MSG_HEAD)).filter(function (m) { return m[0] === id; }), me = String(w.u.sn).toUpperCase();
  if (msgs.some(function (m) { return String(m[5] || '').toUpperCase() !== me && String(m[2]) !== w.u.name; })) return { ok: false, msg: 'This inquiry was already answered. You can only close it.' };
  if (r.STATUS !== 'OPEN') return { ok: false, msg: 'This inquiry is already ' + String(r.STATUS).toLowerCase() + '.' };
  var ms = sh_(w.ss, 'Messages', MSG_HEAD), mv = vals_(ms); for (var i = mv.length - 1; i >= 0; i--) if (mv[i][0] === id) delRow_(ms, i + 2);
  delRow_(s, r._row); log_(w.ss, 'INQUIRY', w.u.name, 'Inquiry cancelled by the sender: ' + r.SUBJECT); return { ok: true };
}
// Admin: delete an inquiry and its messages (junk or test inquiry).
function deleteInquiry(token, id) {
  var w = need_(token); if (!w.u.admin) return { ok: false, msg: 'Only the Admin can delete an inquiry.' };
  var s = sh_(w.ss, 'Inquiries', INQ_HEAD), r = objs_(s, INQ_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Not found.' };
  var ms = sh_(w.ss, 'Messages', MSG_HEAD), mv = vals_(ms); for (var i = mv.length - 1; i >= 0; i--) if (mv[i][0] === id) delRow_(ms, i + 2);
  delRow_(s, r._row); log_(w.ss, 'INQUIRY', w.u.name, 'Inquiry deleted: ' + r.SUBJECT + ' (' + r.NAME + ')'); return { ok: true };
}
var NAME_SHEETS_ = [['ATTENDANCE', 'STUDENT NUMBER', 'NAME'], ['Accounts', 'USERNAME', 'NAME'], ['Officer Attendance', 'STUDENT NUMBER', 'NAME'], ['APTITUDE LOG', 'STUDENT NUMBER', 'NAME'], ['QUIZ-EXAM LOG', 'STUDENT NUMBER', 'NAME'], ['Weekday Reports', 'STUDENT NUMBER', 'NAME'], ['Time In-Out', 'STUDENT NUMBER', 'NAME']];
function syncNames_(ss, only) { // only = optional { STUDENTNUMBER: true }; returns how many cells were changed
  var nm = {}; cadets_(ss, false, true).forEach(function (r) { var k = String(r['STUDENT NUMBER']).toUpperCase(); if (r.NAME && (!only || only[k])) nm[k] = String(r.NAME); });
  var n = 0; if (!Object.keys(nm).length) return 0;
  NAME_SHEETS_.forEach(function (d) {
    var t = ss.getSheetByName(d[0]); if (!t || t.getLastRow() < 2 ) return;
    var h = t.getRange(1, 1, 1, Math.max(t.getLastColumn(), 1)).getValues()[0].map(function (x) { return String(x).toUpperCase().trim(); }), cs = h.indexOf(d[1]) + 1, cn = h.indexOf(d[2]) + 1, cr = h.indexOf('ROLE') + 1; if (!cs || !cn) return;
    var rows = t.getLastRow() - 1, S = t.getRange(2, cs, rows, 1).getValues(), N = t.getRange(2, cn, rows, 1), V = N.getValues(), R = d[0] === 'Accounts' && cr ? t.getRange(2, cr, rows, 1).getValues() : null, ch = 0;
    for (var i = 0; i < rows; i++) { var k = String(S[i][0]).toUpperCase(), w = nm[k]; if (!w || (R && R[i][0] !== 'CADET')) continue; if (String(V[i][0]) !== w) { V[i][0] = w; ch++; } }
    if (ch) { N.setValues(V); n += ch; }
  });
  return n;
}
// ---------- Admin Officer / Tactical Officer only: dashboard and activity log ----------
function staffDashboard(token) {
  var w = need_(token); if (!w.u.approver) throw new Error('Admin only.');
  var cc = CacheService.getScriptCache(), hit = cc.get('SD'); if (hit) { try { return JSON.parse(hit); } catch (e) {} }   // kept 30 seconds (the same for every Admin)
  var list = cadets_(w.ss, false), c = ctx_(w.ss), D = { total: list.length, official: 0, noReg: 0, mismatch: 0, noHc: 0, dropped: 0, near: [], pending: [], mmList: [], regClosed: regClosed_(w.ss), companies: {}, pendFrom: PEND_FROM_TD, pendOn: pendRemindOn_(w.ss), pendDrop: pendDropInfo_(w.ss) }, psent = pendSent_(w.ss);
  list.forEach(function (r) {
    var co = r.BATTALION + ' / ' + r.COMPANY, o = D.companies[co] = D.companies[co] || { name: co, total: 0, official: 0, pending: 0, pHc: 0, pReg: 0, pMis: 0, present: 0, absent: 0, warned: 0, dropped: 0 }, unit = r.COMPANY + ' / ' + r.PLATOON; o.total++;
    if (r.STATUS === 'ACTIVE') { D.official++; o.official++; var g = calc_(c, r['STUDENT NUMBER']); (c.att[r['STUDENT NUMBER']] || []).forEach(function (x) { if (x === 'P' || x === 'L' || x === 'M') o.present++; else if (x === 'A') o.absent++; }); if (g.dropped) { D.dropped++; o.dropped++; } else if (g.abs >= WARN_AT) { o.warned++; D.near.push({ sn: r['STUDENT NUMBER'], name: r.NAME, unit: unit, abs: g.abs }); } }
    else { o.pending++; if (r['HARD COPY'] !== 'SUBMITTED') o.pHc++; if (r.REGISTRAR === 'NAME MISMATCH') { o.pMis++; } else if (r.REGISTRAR !== 'ENROLLED') o.pReg++; if (r.REGISTRAR === 'NAME MISMATCH') D.mismatch++; else if (r.REGISTRAR !== 'ENROLLED') D.noReg++; if (r['HARD COPY'] !== 'SUBMITTED') D.noHc++; D.pending.push({ sn: r['STUDENT NUMBER'], name: r.NAME, unit: unit, registrar: r.REGISTRAR, hc: r['HARD COPY'] === 'SUBMITTED', st: r.STATUS, need: r['HARD COPY'] === 'SUBMITTED' ? [] : ['HARD COPY'], em: pendMailOk_(r), sent: psent[normSn_(r['STUDENT NUMBER'])] || '' }); }
  });
  D.companies = Object.keys(D.companies).sort().map(function (k) { var o = D.companies[k]; o.pct = o.present + o.absent ? r2_(o.present / (o.present + o.absent) * 100) : null; return o; }); D.ic = inCharge_(w.ss); try { var sj = JSON.stringify(D); if (sj.length < 90000) cc.put('SD', sj, 30); } catch (e3) {} return D;
}
// Enrollment summary (Admin / Tactical Officer / Training Staff): enrolled cadets, male/female of cadets and cadet officers, and per course who registered online, who already submitted the hard copy and are only waiting for the registrar list.
function enrollSummary(token) {
  var w = need_(token); if (!(w.u.staff || corpsLead_(w.u))) throw new Error('Not allowed.');
  var cad = cadets_(w.ss, false), accs = acctSet_(w.ss), offs = officers_(w.ss), notOn = 0, G = function () { return { M: 0, F: 0, U: 0 }; };
  var S = { cadets: { total: cad.length, active: 0, waitReg: 0, noHc: 0, sex: G(), activeSex: G() }, officers: { total: offs.length, sex: G(), c1: 0, c2: 0 }, courses: [], canPrint: printOk_(w.u), canArrange: !!(SLOT_ORDER && (w.u.admin || adminNco_(w.u))) }, by = {};
  var cad0 = cad; cad = [];   // 'registered online' = has an account; cadets only on the old list (AER row, no account yet) are counted apart
  cad0.forEach(function (r) { if (accs[String(r['STUDENT NUMBER']).toUpperCase()]) cad.push(r); else { notOn++; var kk = course_(r.COURSE) || 'NO COURSE'; (by[kk] = by[kk] || { course: kk, online: 0, active: 0, hc: 0, waitReg: 0, noHc: 0, m: 0, f: 0, notOn: 0 }).notOn = (by[kk].notOn || 0) + 1; } });
  S.cadets.total = cad.length; S.cadets.notOnline = notOn;
  cad.forEach(function (r) {
    var act = r.STATUS === 'ACTIVE', hc = r['HARD COPY'] === 'SUBMITTED', enr = r.REGISTRAR === 'ENROLLED', k = course_(r.COURSE) || 'NO COURSE', g = gk_(r.GENDER);
    var o = by[k] = by[k] || { course: k, online: 0, active: 0, hc: 0, waitReg: 0, noHc: 0, m: 0, f: 0, notOn: 0 };
    S.cadets.sex[g]++; o.online++; if (g === 'M') o.m++; else if (g === 'F') o.f++;
    if (act) { S.cadets.active++; S.cadets.activeSex[g]++; o.active++; } else if (hc && !enr) { S.cadets.waitReg++; o.waitReg++; } else if (!hc) { S.cadets.noHc++; o.noHc++; }
    if (hc) o.hc++;
  });
  offs.forEach(function (r) { S.officers.sex[gk_(r.GENDER)]++; if (r.CLS === '1ST') S.officers.c1++; else S.officers.c2++; });
  S.courses = Object.keys(by).sort().map(function (k) { return by[k]; });
  return S;
}
// ---------- Pending hard copy: one reminder email to each registered cadet who is not active yet (VIE, Dec 20) ----------
var PEND_FROM_TD = 3;   // PNC: from the date of TD 3 the hourly job emails each one once
var PEND_HEAD = ['STUDENT NUMBER', 'SENT ON', 'SENT BY', 'DEADLINE'];
function pendRemindOn_(ss) { var d = tds_(ss)[PEND_FROM_TD - 1]; return !!d && today_() >= d; }
function pendDeadline_(ss) { var t = tds_(ss), n = today_(); if (t[PEND_DROP_TD - 1] && t[PEND_DROP_TD - 1] > n) return { n: PEND_DROP_TD, date: t[PEND_DROP_TD - 1] }; for (var i = 0; i < t.length; i++) if (t[i] && t[i] > n) return { n: i + 1, date: t[i] }; return null; }   // the first TD after today (on a TD day, the next one)
function pendRemindList_(ss) { var accs = acctSet_(ss); return cadets_(ss, false).filter(function (r) { return r.STATUS !== 'ACTIVE' && r.STATUS !== 'NOT REGISTERED ONLINE' && !/HOLD/.test(String(r.STATUS)) && r['HARD COPY'] !== 'SUBMITTED' && !!accs[String(r['STUDENT NUMBER']).trim().toUpperCase()]; }); }
function pendSent_(ss) { var s = ss.getSheetByName('Pending Reminders'), m = {}; if (s && s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, 2).getValues().forEach(function (r) { m[normSn_(r[0])] = String(r[1]); }); return m; }
// When the absence warning (kind 'ABS') or the drop email (kind 'DROP') went out, per cadet: read from the Notices tab, where runNotices_ writes each one once.
function noticeSent_(ss, kind) { var s = ss.getSheetByName('Notices'), m = {}; if (s) vals_(s).forEach(function (r) { var k = String(r[0]).split('|'); if (k[0] === kind && k.length === 2) m[normSn_(k[1])] = String(r[1]); }); return m; }
function pendMailOk_(r) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(r.EMAIL || '').trim()); }
function pendRemindMail_(r, td) {
  var inner = '<p>This is a reminder that your ROTC enrollment for <b>' + esc_(SEM_LABEL) + '</b> is <b>not complete yet</b>: we have not received your <b>hard copy requirements</b>.</p>' +
    '<p>Please bring them to the <b>DMST office, Monday to Friday, 8:00 AM to 5:00 PM</b>:</p><ol style="margin:6px 0"><li>ROTC Registration Form</li><li>Cadet Record Card</li><li>1st Semester Grade Card (transferees: ROTC 1st Semester / MS 1 Grade)</li><li>Photocopy of Class Schedule</li><li>Green Expanding Envelope (Long)</li></ol><p><small>Items 1 and 2 are filled in for you: log in, open <b>My Profile</b> and press <b>Download your forms</b>.</small></p>' +
    '<p>Until your hard copy is received you will <b>not receive your attendance QR code and will not be counted in the attendance</b>.</p>' +
    '<div style="background:#fdecea;border-radius:8px;padding:10px 14px"><b>Deadline:</b> cadets who have not submitted their hard copy requirements ' + (td ? '<b>before TD ' + td.n + ' (' + esc_(td.date) + ')</b>' : '<b>before the next Training Day</b>') + ' will be tagged as <b>UNOFFICIALLY DROPPED</b>.</div>' +
    '<p>If you already submitted, please ignore this email or send an inquiry in the portal (Help &amp; Inquiries) so the office can check.</p>';
  return { to: String(r.EMAIL).trim(), name: UNIT, subject: UNIT + ': Reminder - submit your hard copy requirements (' + SEM_LABEL + ')', htmlBody: mailShell_(r.NAME, inner) };
}
function pendSend_(ss, L, by, max, again) {
  var s = sh_(ss, 'Pending Reminders', PEND_HEAD), sent = pendSent_(ss), td = pendDeadline_(ss), n = 0, noEmail = 0, failed = 0, left = 0; s.getRange('A:A').setNumberFormat('@');
  for (var i = 0; i < L.length; i++) {
    var r = L[i], k = normSn_(r['STUDENT NUMBER']); if (sent[k] && !again) continue;
    if (!pendMailOk_(r)) { noEmail++; continue; }
    if (n >= max) { left = L.length - i; break; }
    var st = mailOrQueue_(pendRemindMail_(r, td));
    if (st) { s.appendRow([String(r['STUDENT NUMBER']), stamp_(), by, td ? 'TD ' + td.n + ' (' + td.date + ')' : '']); sent[k] = stamp_(); n++; } else failed++;
  }
  if (n) log_(ss, 'EMAIL', by, 'Hard copy reminder emailed to ' + n + ' cadet(s)');
  return { ok: true, sent: n, noEmail: noEmail, failed: failed, left: left };
}
// Automatic drop (VIE, Dec 20): on the date of TD PEND_DROP_TD, every registered cadet who is not active yet and has NO hard copy is tagged UNOFFICIALLY DROPPED, once. Reinstate as usual in Manage Cadet Records.
var PEND_DROP_TD = 4;
function autoPendDrop_(ss) {
  var d = tds_(ss)[PEND_DROP_TD - 1]; if (!d || today_() < d) return 0;
  var pr = PropertiesService.getScriptProperties(), key = 'PEND_DROP|' + d; if (pr.getProperty(key)) return 0;
  var a = ss.getSheetByName('AER'), n = 0, why = 'No hard copy requirements by TD ' + PEND_DROP_TD + ' (' + d + ')'; fixHead_(a, AH);
  pendRemindList_(ss).forEach(function (r) {
    if (r['HARD COPY'] === 'SUBMITTED' || r['DROP TYPE'] || !r._row) return;
    setv_(a, r._row, AH, 'DROP TYPE', 'UNOFFICIALLY DROPPED'); setv_(a, r._row, AH, 'DROP REASON', why); setv_(a, r._row, AH, 'DROPPED ON', today_()); setv_(a, r._row, AH, 'DROPPED BY', 'AUTO'); setv_(a, r._row, AH, 'STATUS', 'UNOFFICIALLY DROPPED'); n++;
  });
  pr.setProperty(key, stamp_() + ' (' + n + ')');
  if (n) log_(ss, 'UNOFFICIALLY DROPPED', 'AUTO', n + ' cadet(s) without hard copy unofficially dropped on TD ' + PEND_DROP_TD);
  return n;
}
function pendDropInfo_(ss) { var d = tds_(ss)[PEND_DROP_TD - 1] || ''; return { td: PEND_DROP_TD, date: d, done: d ? (PropertiesService.getScriptProperties().getProperty('PEND_DROP|' + d) || '') : '' }; }
function autoPendRemind_(ss) { if (!pendRemindOn_(ss)) return 0; return pendSend_(ss, pendRemindList_(ss), 'AUTO', 40, false).sent; }   // hourly; the mail server spreads them out
function sendPendRemind(token, sns) {   // Admin: email the ticked cadets now (again, even if already emailed)
  var w = adminOnly_(token), want = {}; (sns || []).forEach(function (x) { want[normSn_(x)] = 1; });
  var L = pendRemindList_(w.ss).filter(function (r) { return want[normSn_(r['STUDENT NUMBER'])]; }); if (!L.length) return { ok: false, msg: 'Tick at least one cadet who is registered online and has no hard copy yet.' };
  return pendSend_(w.ss, L, w.u.name, 60, true);
}
// Audit log (VIE, Dec 14): who changed what and when. Search by type, by words (a name, a Student Number, a TD) and by date. Only the newest 20,000 rows are searched.
function activityLog(token, type, opt) {
  var w = need_(token); if (!w.u.approver) throw new Error('Admin only.'); opt = opt || {};
  var q = String(opt.q || '').trim().toUpperCase(), d1 = dOk_(String(opt.from || '')) ? String(opt.from) : '', d2 = dOk_(String(opt.to || '')) ? String(opt.to) : '', deep = !!(type || q || d1 || d2);
  var al = sh_(w.ss, 'Activity Log', ['TIMESTAMP', 'TYPE', 'BY', 'DETAIL']), last = al.getLastRow(), from = Math.max(2, last - (deep ? 20000 : 800) + 1);   // only the newest rows are read: a log of tens of thousands of rows must not slow the page
  var v = last < 2 ? [] : al.getRange(from, 1, last - from + 1, 4).getValues(), out = [];
  for (var i = v.length - 1; i >= 0 && out.length < 500; i--) { var r = v[i]; if (type && r[1] !== type) continue; var on = tsx_(r[0]), dd = String(on).slice(0, 10);
    if (d1 && dd < d1) continue; if (d2 && dd > d2) continue; if (q && (String(r[2]) + ' ' + String(r[3]) + ' ' + String(r[1])).toUpperCase().indexOf(q) < 0) continue;
    out.push({ on: on, type: r[1], by: r[2], detail: r[3] }); }
  if (!opt.types) return out;
  var T = {}; v.forEach(function (r) { if (r[1]) T[r[1]] = 1; }); return { rows: out, types: Object.keys(T).sort(), searched: v.length };
}
// ---------- roster & summary ----------
// =====================================================================
// Badges and the monthly leaderboard (VIE, Dec 14)
// =====================================================================
// Badges are given only AFTER a term ends (the day after its last TD). Rules:
//   PERFECT ATTENDANCE: PRESENT at every TD of the term (BADGE_LATE_OK = a LATE still counts); an absence, a make-up or a TD before becoming official loses it.
//   TOP MERITS: the 3 cadets with the most merit points in each company for the term (ties at 3rd place included; at least 1 point).
//   QUIZ STREAK: passed every quiz of the term (at least 2 quizzes; passing = PASSING percent of the items (PNC: 60)).
// BADGE_SEMESTER = true gives them only once, after the Final term, for the whole semester.
var BADGE_LATE_OK = false, BADGE_SEMESTER = false, BADGE_QUIZ_PASS = PASSING / 100, BADGE_TOP_N = 3;
var BADGE_INFO = { PERFECT: { name: 'Perfect Attendance', icon: '🎖️' }, MERIT: { name: 'Top Merits', icon: '🏅' }, QUIZ: { name: 'Quiz Streak', icon: '🔥' } };
function badgesAll_(ss) {
  var cc = CacheService.getScriptCache(), hit = cc.get('BADGES'); if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var c = ctx_(ss), te = c.te || [5, 10, 15], out = {}, per = [];
  if (BADGE_SEMESTER) per.push({ name: 'Semester', f: 0, en: te[2], terms: TERMS.slice() }); else for (var t = 0; t < 3; t++) per.push({ name: TERMS[t], f: t ? te[t - 1] : 0, en: te[t], terms: [TERMS[t]] });
  var L = cadets_(ss, true).filter(function (r) { return r.COMPANY && r.COMPANY !== 'COCC' && !isCocc_(r); });
  per.forEach(function (P) {
    var last = c.tds[P.en - 1]; if (!last || !(last < c.today)) return;   // the term is not over yet
    var give = function (sn, k, detail) { (out[sn] = out[sn] || []).push({ term: P.name, badge: k, name: BADGE_INFO[k].name, icon: BADGE_INFO[k].icon, detail: detail }); }, mer = {};
    L.forEach(function (r) {
      var sn = r['STUDENT NUMBER'], a = c.att[sn] || [], g = null; try { g = calc_(c, sn); } catch (e) { g = null; } if (!g || g.dropped) return;
      var ok = true, n = 0; for (var i = P.f; i < P.en; i++) { if (!c.tds[i]) continue; n++; var x = a[i]; if (!(x === 'P' || (BADGE_LATE_OK && x === 'L'))) { ok = false; break; } }
      if (ok && n) give(sn, 'PERFECT', 'Present at all ' + n + ' Training Days');
      var m = 0; (c.apt[sn] || []).forEach(function (e) { if (e.type === 'MERIT' && e.td > P.f && e.td <= P.en) m += Number(e.pts) || 0; }); if (m > 0) (mer[r.COMPANY] = mer[r.COMPANY] || []).push({ sn: sn, m: m });
      var qs = (c.qz[sn] || []).filter(function (q) { return q.type === 'QUIZ' && P.terms.indexOf(q.term) >= 0 && q.total > 0; });
      if (qs.length >= 2 && qs.every(function (q) { return q.score / q.total >= BADGE_QUIZ_PASS; })) give(sn, 'QUIZ', 'Passed all ' + qs.length + ' quizzes');
    });
    Object.keys(mer).forEach(function (co) { var M = mer[co].sort(function (x, y) { return y.m - x.m; }), cut = M[Math.min(BADGE_TOP_N, M.length) - 1].m;
      M.forEach(function (x, i) { if (x.m >= cut) give(x.sn, 'MERIT', '#' + (M.filter(function (y) { return y.m > x.m; }).length + 1) + ' in ' + co + ' Company (' + r2_(x.m) + ' merit points)'); }); });
  });
  try { cc.put('BADGES', JSON.stringify(out), 600); } catch (e2) {} return out;
}
// the badges of one cadet: the cadet themself, or Training Staff / Admin / Cadet Officers
function cadetBadges(token, sn) {
  var w = who_(token), u = w.u; sn = String(sn || u.sn).toUpperCase();
  if (sn !== String(u.sn).toUpperCase() && !(u.staff || u.admin || u.role === 'OFFICER')) throw new Error('Not allowed.');
  var p = person_(w.ss, sn), key = p && p['STUDENT NUMBER'] ? p['STUDENT NUMBER'] : sn;
  return { ok: true, badges: badgesAll_(w.ss)[key] || [], semester: BADGE_SEMESTER };
}
// Monthly leaderboard: companies and platoons ranked by attendance rate (present, late or make-up out of the TDs held that month)
// and by merit points per cadet (merits minus demerits, divided by the number of cadets). Everybody who is logged in can see it.
function leaderboard(token, month) {
  var w = who_(token), ss = w.ss, cc = CacheService.getScriptCache(), tds = tds_(ss), td0 = today_(), months = [];
  tds.forEach(function (d) { if (d && d <= td0 && months.indexOf(d.slice(0, 7)) < 0) months.push(d.slice(0, 7)); }); months.sort();
  month = String(month || ''); if (months.indexOf(month) < 0) month = months[months.length - 1] || '';
  if (!month) return { ok: true, months: [], month: '', companies: [], platoons: [], tds: [] };
  var ck = 'LB|' + month, hit = cc.get(ck); var me = { company: String(w.u.COMPANY || ''), platoon: String(w.u.PLATOON || '') }; if (hit) { try { var o0 = JSON.parse(hit); o0.months = months; o0.me = me; return o0; } catch (e) {} }
  var idx = []; tds.forEach(function (d, i) { if (d && d.slice(0, 7) === month && d <= td0) idx.push(i); });
  var c = ctx_(ss), U = {}, unit = function (k, label, co) { return U[k] = U[k] || { key: k, label: label, company: co, cadets: 0, pres: 0, held: 0, mer: 0, dem: 0 }; };
  cadets_(ss, true).forEach(function (r) {
    if (!r.COMPANY || r.COMPANY === 'COCC' || isCocc_(r)) return; var sn = r['STUDENT NUMBER'], a = c.att[sn] || [], A = [unit('C|' + r.COMPANY, r.COMPANY + ' Company', r.COMPANY)]; if (r.PLATOON) A.push(unit('P|' + r.COMPANY + '|' + r.PLATOON, r.COMPANY + ' / ' + r.PLATOON + ' Platoon', r.COMPANY));
    var pr = 0, hd = 0; idx.forEach(function (i) { var x = String(a[i] || ''); if (x === 'P' || x === 'L' || x === 'M') { pr++; hd++; } else if (x === 'A') hd++; });
    var me = 0, de = 0; (c.apt[sn] || []).forEach(function (e) { if (idx.indexOf(e.td - 1) < 0) return; if (e.type === 'MERIT') me += Number(e.pts) || 0; else de += Number(e.pts) || 0; });
    A.forEach(function (u) { u.cadets++; u.pres += pr; u.held += hd; u.mer += me; u.dem += de; });
  });
  var fin = function (pre) { return Object.keys(U).filter(function (k) { return k.indexOf(pre) === 0; }).map(function (k) { var u = U[k]; return { label: u.label, company: u.company, cadets: u.cadets, att: u.held ? r2_(u.pres / u.held * 100) : null, merits: r2_(u.mer), demerits: r2_(u.dem), net: u.cadets ? r2_((u.mer - u.dem) / u.cadets) : 0 }; }); };
  var o = { ok: true, month: month, tds: idx.map(function (i) { return { td: i + 1, date: tds[i] }; }), companies: fin('C|'), platoons: fin('P|'), on: stamp_() };
  try { cc.put(ck, JSON.stringify(o), 600); } catch (e2) {} o.months = months; o.me = me; return o;
}
// ---------- roster & summary ----------
function roster(token, sc) {
  // VIE (Dec 14): the Roster lists the same cadets as Manage Cadet Records (dropped ones included), and every Cadet Officer sees all companies (View record of any cadet)
  var w = need_(token), f = (w.u.role === 'OFFICER' && !w.u.full) ? function () { return true; } : scope_(w, sc), c = ctx_(w.ss);
  return cadets_(w.ss, false, true).filter(f).sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; }).map(function (r) {
    var g = null; try { g = r.STATUS === 'ACTIVE' ? calc_(c, r['STUDENT NUMBER']) : null; } catch (e) { g = null; }
    return { sn: r['STUDENT NUMBER'], name: r.NAME, course: course_(r.COURSE), unit: r.COMPANY + ' / ' + r.PLATOON, squad: r.SQUAD, sqRole: r['SQUAD ROLE'], leader: r['SQUAD LEADER'] === 'YES', status: r.STATUS, abs: g ? g.abs : '', dropped: !!(g && g.dropped) || !!r['DROP TYPE'], dropType: r['DROP TYPE'] || '', grade: g && g.finalReady && !g.dropped ? g.finalGrade : '' };
  });
}
// Attendance summary: average per company and per TD (numbers and percentages).
function summary(token, sc) {
  var w = need_(token), f = scope_(w, sc), c = ctx_(w.ss), list = cadets_(w.ss, true).filter(f), tds = c.tds, byCo = {}, perTd = [], held = [];
  for (var i = 0; i < 15; i++) { var p = 0, a = 0; list.forEach(function (r) { var x = (c.att[r['STUDENT NUMBER']] || [])[i]; if (x === 'P' || x === 'L' || x === 'M') p++; else if (x === 'A') a++; });
    perTd.push({ td: i + 1, date: tds[i], present: p, absent: a, total: p + a, pct: p + a ? r2_(p / (p + a) * 100) : null }); }
  list.forEach(function (r) {
    var k = r.BATTALION + ' / ' + r.COMPANY, o = byCo[k] = byCo[k] || { name: k, cadets: 0, present: 0, absent: 0, perTd: [] };
    for (var j = 0; j < 15; j++) o.perTd[j] = o.perTd[j] || { p: 0, a: 0 };
    o.cadets++; (c.att[r['STUDENT NUMBER']] || []).forEach(function (x, j) { if (x === 'P' || x === 'L' || x === 'M') { o.present++; o.perTd[j].p++; } else if (x === 'A') { o.absent++; o.perTd[j].a++; } });
  });
  var cos = Object.keys(byCo).sort().map(function (k) { var o = byCo[k]; return { name: o.name, cadets: o.cadets, present: o.present, absent: o.absent, pct: o.present + o.absent ? r2_(o.present / (o.present + o.absent) * 100) : null,
    perTd: o.perTd.map(function (x) { return x.p + x.a ? r2_(x.p / (x.p + x.a) * 100) : null; }),
    cum: (function () { var P = 0, A = 0; return o.perTd.map(function (x) { P += x.p; A += x.a; return x.p + x.a ? r2_(P / (P + A) * 100) : null; }); })() }; });
  var tp = 0, ta = 0; perTd.forEach(function (x) { tp += x.present; ta += x.absent; });
  return { totalCadets: list.length, overall: tp + ta ? r2_(tp / (tp + ta) * 100) : null, perTd: perTd, companies: cos, dropped: list.filter(function (r) { return calc_(c, r['STUDENT NUMBER']).dropped; }).length };
}

// Company / Platoon dashboard (Cadet Officer) and Training Day monitoring (Training Staff / Admin): attendance % per TD, per platoon, and who is warned or dropped.
function unitDashboard(token, sc) {
  var w = need_(token), f = scope_(w, sc), c = ctx_(w.ss), all = cadets_(w.ss, false).filter(f), off = all.filter(function (r) { return r.STATUS === 'ACTIVE'; });
  var perTd = [], pl = {}, cm = {}, warned = [], dropped = [], tp = 0, ta = 0, mW = noticeSent_(w.ss, 'ABS'), mD = noticeSent_(w.ss, 'DROP');
  for (var i = 0; i < 15; i++) perTd.push({ td: i + 1, date: c.tds[i], present: 0, absent: 0, total: 0, pct: null });
  off.forEach(function (r) {
    var sn = r['STUDENT NUMBER'], g = calc_(c, sn), k = r.BATTALION + ' / ' + r.COMPANY + ' / ' + r.PLATOON, o = pl[k] = pl[k] || { name: k, company: r.BATTALION + ' / ' + r.COMPANY, cadets: 0, present: 0, absent: 0, perTd: [] };
    o.cadets++; var unit = r.COMPANY + ' / ' + r.PLATOON, oc = cm[r.COMPANY] = cm[r.COMPANY] || { name: r.COMPANY, cadets: 0, present: 0, absent: 0, perTd: [] }; oc.cadets++;
    if (g.dropped) dropped.push({ sn: sn, name: r.NAME, unit: unit, abs: g.abs, em: pendMailOk_(r), sent: mD[normSn_(sn)] || '' }); else if (g.abs >= WARN_AT) warned.push({ sn: sn, name: r.NAME, unit: unit, abs: g.abs, em: pendMailOk_(r), sent: mW[normSn_(sn)] || '' });
    (c.att[sn] || []).forEach(function (x, j) {
      var isP = x === 'P' || x === 'L' || x === 'M', isA = x === 'A'; if (!isP && !isA) return;
      o.perTd[j] = o.perTd[j] || { p: 0, a: 0 }; oc.perTd[j] = oc.perTd[j] || { p: 0, a: 0 };
      if (isP) { o.perTd[j].p++; oc.perTd[j].p++; o.present++; oc.present++; perTd[j].present++; tp++; } else { o.perTd[j].a++; oc.perTd[j].a++; o.absent++; oc.absent++; perTd[j].absent++; ta++; }
    });
  });
  perTd.forEach(function (t) { t.total = t.present + t.absent; t.pct = t.total ? r2_(t.present / t.total * 100) : null; });
  var plat = Object.keys(pl).sort().map(function (k) { var o = pl[k]; var pt = []; for (var j = 0; j < 15; j++) { var x = o.perTd[j]; pt.push(x && x.p + x.a ? r2_(x.p / (x.p + x.a) * 100) : null); }
    return { name: o.name.split(' / ').slice(1).join(' / '), company: o.company, cadets: o.cadets, present: o.present, absent: o.absent, pct: o.present + o.absent ? r2_(o.present / (o.present + o.absent) * 100) : null, perTd: pt }; });
  var comps = Object.keys(cm).sort().map(function (k) { var o = cm[k], pt = []; for (var j = 0; j < 15; j++) { var x = o.perTd[j]; pt.push(x && x.p + x.a ? r2_(x.p / (x.p + x.a) * 100) : null); }
    return { name: o.name, cadets: o.cadets, present: o.present, absent: o.absent, pct: o.present + o.absent ? r2_(o.present / (o.present + o.absent) * 100) : null, perTd: pt }; });
  var by = function (a, b) { return b.abs - a.abs || (a.name < b.name ? -1 : 1); };
  return { level: w.u.full ? 'company' : 'platoon', total: all.length, official: off.length, pending: all.length - off.length, avg: tp + ta ? r2_(tp / (tp + ta) * 100) : null, perTd: perTd, platoons: w.u.full ? [] : plat, companies: w.u.full ? comps : [], ic: inCharge_(w.ss), warned: warned.sort(by), dropped: dropped.sort(by) };
}
// ---- Training Day Monitoring: the LIVE count of the initial attendance (time-in) and the final attendance (time-out) of a TD.
// Only the Training Team, the Corps Commander and the Corps Intelligence Officer can see it.
function monitorOk_(u) { if (!u) return false; if (u.staff) return true; if (u.role !== 'OFFICER' || !u.approved) return false; if (corpsLead_(u)) return true; var p = String(u.POSITION || '').toUpperCase(); return /CORPS\s+COMMANDER/.test(p) || /INTELLIGENCE/.test(p) || /(^|[^A-Z0-9])(CC|CIO|S2)($|[^A-Z0-9])/.test(p); }
function tdLive(token, td, sc) {
  var w = need_(token), u = w.u, ss = w.ss; if (!monitorOk_(u)) throw new Error('Training Day Monitoring is for the Training Team, Corps Commander and Corps Intelligence Officer.');
  var c = ctx_(ss), tdn = Number(td) || currentTd_(c.tds) || 0; if (!tdn) { for (var k = 14; k >= 0; k--) if (c.tds[k] && c.tds[k] <= today_()) { tdn = k + 1; break; } } tdn = tdn || 1;
  var io = {}; vals_(ioSheet_(ss)).forEach(function (r) { if (Number(r[0]) === tdn) io[String(r[1]).toUpperCase()] = { tin: String(r[3] || ''), out: String(r[5] || '') }; });
  var by = {}, tot = { exp: 0, ini: 0, fin: 0, late: 0 }, rows = [];
  var inS = scope_(w, sc || {}, true);   // the Showing company / platoon dropdowns
  cadets_(ss, true).filter(inS).forEach(function (r) {
    var sn = String(r['STUDENT NUMBER']).toUpperCase(), x = io[sn] || {}, code = ((c.att[sn] || [])[tdn - 1]) || '', co = r.COMPANY || '(no company)', o = by[co] = by[co] || { name: co, exp: 0, ini: 0, fin: 0, late: 0 };
    var ini = !!x.tin, fin = !!x.out && x.out !== 'NO SCAN'; o.exp++; tot.exp++; if (ini) { o.ini++; tot.ini++; if (code === 'L') { o.late++; tot.late++; } } if (fin) { o.fin++; tot.fin++; }
    if (ini) rows.push({ sn: sn, name: r.NAME, unit: co + ' / ' + r.PLATOON, tin: x.tin, out: fin ? x.out : '', late: code === 'L' });
  });
  var oo = { exp: 0, ini: 0, fin: 0 }; officers_(ss).forEach(function (r) { var x = io[String(r['STUDENT NUMBER']).toUpperCase()] || {}; oo.exp++; if (x.tin) oo.ini++; if (x.out && x.out !== 'NO SCAN') oo.fin++; });
  rows.sort(function (a, b) { return a.tin < b.tin ? 1 : a.tin > b.tin ? -1 : 0; });
  return { td: tdn, date: c.tds[tdn - 1] || '', tds: c.tds.map(function (d, i) { return { td: i + 1, date: d }; }).filter(function (x) { return x.date; }), cadets: tot, officers: oo, companies: Object.keys(by).sort().map(function (k) { return by[k]; }), recent: rows.slice(0, 40), at: Utilities.formatDate(new Date(), TZ, 'HH:mm:ss'), final: !!(vals_(snapSheet_(ss)).some(function (r) { return r[0] === 'TD' + tdn + ' FINAL'; })) };
}
// ---------- Phase 2: tasks, officer attendance, evaluations, officer reports ----------
function officers_(ss) {
  var acc = {}; objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) { if (a.ROLE === 'OFFICER' && String(a.APPROVED).toUpperCase() === 'YES') acc[String(a.USERNAME).toUpperCase()] = a; });
  return objs_(ss.getSheetByName('AER'), AH).concat(objs_(pers_(ss), AH)).filter(function (r) { return r.ROLE === 'OFFICER' && acc[String(r['STUDENT NUMBER']).toUpperCase()]; }).map(function (r) { r.CLS = acc[String(r['STUDENT NUMBER']).toUpperCase()].CLASS; return r; }).sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; });
}
function staffOnly_(token) { var w = need_(token); if (!w.u.staff) throw new Error('Training Team only.'); return w; }
function offUnit_(r) { return r.CLS === '1ST' ? (r.POSITION || '1st Class') : (r.BATTALION + ' / ' + r.COMPANY); }
function taskHome(token) { var w = needTk_(token), u = w.u; return { lite: true, cmd: canRelay_(u), tasks: taskList(token), role: u.role }; }
function officerList(token) { var w = staffOnly_(token); return assignPeople_(w.ss, w.u).map(function (r) { return { sn: r['STUDENT NUMBER'], name: r.NAME, cls: r.CLS, unit: r.CLS === 'ADM' ? r.POSITION : r.CLS === 'TS' ? 'Training Staff' : r.CLS === 'COCC' ? 'COCC' + (r['COCC LEADS'] ? ' leads ' + r['COCC LEADS'] : '') : offUnit_(r) }; }); }
function course_(s) { return String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10); }
function dOk_(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')); }
// Days between the due date and the day the accomplishment was submitted (0 = on time). Works for SUBMITTED and VERIFIED tasks, so a task that was overdue and then completed stays marked as late.
function lateDays_(r) { if (r.STATUS !== 'SUBMITTED' && r.STATUS !== 'VERIFIED') return 0; var sub = tsx_(r['SUBMITTED ON']).slice(0, 10), due = String(r['DUE DATE'] || '').slice(0, 10); if (!sub || !due || sub <= due) return 0; return Math.max(1, Math.round((Date.parse(sub) - Date.parse(due)) / 86400000)); }
function taskOut_(r) {
  var t = today_(), pend = r.STATUS !== 'VERIFIED' && r.STATUS !== 'SUBMITTED';
  return { id: r.ID, by: r['ASSIGNED BY'], bySn: r['ASSIGNED BY SN'], sn: r['OFFICER SN'], officer: r['OFFICER NAME'], unit: r.COMPANY, title: r.TITLE, details: r.DETAILS, assigned: String(r['DATE ASSIGNED']), due: String(r['DUE DATE']), status: r.STATUS, progress: Number(r.PROGRESS) || 0, acc: r.ACCOMPLISHMENT, submitted: r['SUBMITTED ON'], verifiedBy: r['VERIFIED BY'], verifiedOn: r['VERIFIED ON'], remarks: r.REMARKS, parent: r['PARENT ID'] || '', entered: r['ENTERED BY'] || '', overdue: pend && !!r['DUE DATE'] && String(r['DUE DATE']) < t, lateDays: lateDays_(r), team: r['TEAM ID'] || '', teamRole: r['TEAM ROLE'] || '', ack: r['ACKNOWLEDGED ON'] ? tsx_(r['ACKNOWLEDGED ON']) : '' };
}
// The person who received the task confirms that he / she has seen it (the one who gave it sees "Acknowledged").
function taskAck(token, id) {
  var w = needTk_(token), s = sh_(w.ss, 'Tasks', TASK_HEAD); fixHead_(s, TASK_HEAD); var r = objs_(s, TASK_HEAD).filter(function (x) { return String(x.ID) === String(id) && String(x['OFFICER SN']).toUpperCase() === String(w.u.sn).toUpperCase(); })[0];
  if (!r) return { ok: false, msg: 'Task not found.' }; if (r['ACKNOWLEDGED ON']) return { ok: true, already: true };
  s.getRange(r._row, ci_(TASK_HEAD, 'ACKNOWLEDGED ON')).setNumberFormat('@').setValue(stamp_()); try { notify_(w.ss, String(r['ASSIGNED BY SN']), 'TASK', 'Task acknowledged', w.u.name + ' acknowledged the task: ' + r.TITLE, 'tkg' + tref_(r.TITLE)); } catch (e) {} return { ok: true };
}
function corpsLead_(u) { if (!u || u.role !== 'OFFICER' || !u.approved) return false; var p = String(u.POSITION || '').toUpperCase(); return taskCmdr_(u) || /(^|[^A-Z0-9])S[- .]?1($|[^A-Z0-9])/.test(p) || /CORPS\s+(ADJUTANT|PERSONNEL)/.test(p) || /(^|[^A-Z0-9])(ADJUTANT|ADJ)($|[^A-Z0-9])/.test(p); }
// Corps Commander / Corps Executive Officer (by designation): they monitor every task and pass a task they received down to other Cadet Officers as sub-tasks.
function taskCmdr_(u) { if (!u || u.role !== 'OFFICER' || !u.approved) return false; var p = String(u.POSITION || '').toUpperCase(); return /CORPS\s+COMMANDER/.test(p) || /CORPS\s+EX(ECUTIVE)?[\s.-]*O(FFICER)?/.test(p) || /CORPS\s+XO/.test(p) || /(^|[^A-Z0-9])(CC|CXO|CORPS\s+EXO)($|[^A-Z0-9])/.test(p); }
// Training Staff / Admin see every task (sub-tasks come with a PARENT ID). A Cadet Officer sees the tasks given to him or her and the sub-tasks he or she passed down; the Corps Commander / Executive Officer also see all the others (monitoring, view only).
function needTk_(token) { var w = who_(token); if (!isStaff_(w.u) && !(w.u.role === 'CADET' && isCocc_(w.u))) throw new Error('This page is for Cadet Officers, COCC cadets and Training Staff only.'); if (!w.u.approved) throw new Error('Your account is waiting for approval by the Admin. Please try again later.'); return w; }
function staffPeople_(ss) { return tseStaff_(ss).filter(function (a) { return a.ROLE === 'STAFF'; }).map(function (a) { return { 'STUDENT NUMBER': String(a.USERNAME).toUpperCase(), NAME: a.NAME, COMPANY: 'Training Staff', EMAIL: a.EMAIL, CLS: 'TS', ROLE: 'STAFF', POSITION: 'Training Staff' }; }); }
function taskPeople_(ss, withStaff) { var L = officers_(ss).slice(); if (withStaff) L = L.concat(staffPeople_(ss)); cadets_(ss, false).forEach(function (r) { if (isCocc_(r) && String(r.STATUS || 'ACTIVE').toUpperCase() !== 'DROPPED') { r.CLS = 'COCC'; r.POSITION = r.POSITION || 'COCC (Platoon Leader)'; L.push(r); } }); return L; }
function taskList(token) {
  var w = needTk_(token), u = w.u, all = objs_(sh_(w.ss, 'Tasks', TASK_HEAD), TASK_HEAD), cm = taskCmdr_(u), idx = {}, kids = {};
  (function () { var sh = null, ld = {}; all.forEach(function (r) { if (r['TEAM ID'] && r['TEAM ROLE'] === 'LEADER') ld[r['TEAM ID']] = r; });   // repair old team rows whose giver was the team leader himself: members take the leader's giver
    all.forEach(function (r) { var L = r['TEAM ID'] && r['TEAM ROLE'] === 'MEMBER' ? ld[r['TEAM ID']] : null; if (!L || String(L['ASSIGNED BY SN']).toUpperCase() === String(L['OFFICER SN']).toUpperCase()) return; if (String(r['ASSIGNED BY SN']).toUpperCase() === String(L['ASSIGNED BY SN']).toUpperCase()) return;
      sh = sh || sh_(w.ss, 'Tasks', TASK_HEAD); sh.getRange(r._row, ci_(TASK_HEAD, 'ASSIGNED BY'), 1, 2).setValues([[L['ASSIGNED BY'], L['ASSIGNED BY SN']]]); if (!r['ENTERED BY']) sh.getRange(r._row, ci_(TASK_HEAD, 'ENTERED BY')).setValue(L['ENTERED BY'] || ''); r['ASSIGNED BY'] = L['ASSIGNED BY']; r['ASSIGNED BY SN'] = L['ASSIGNED BY SN']; r['ENTERED BY'] = r['ENTERED BY'] || L['ENTERED BY'] || ''; }); })();
  all.forEach(function (r) { idx[r.ID] = r; if (r['PARENT ID']) { var k = kids[r['PARENT ID']] = kids[r['PARENT ID']] || { n: 0, v: 0, L: [] }; k.n++; if (r.STATUS === 'VERIFIED') k.v++; k.L.push({ name: r['OFFICER NAME'], status: r.STATUS }); } });
  // Only the Admin accounts (Commandant, Assistant Commandant, Tactical Officer, Admin Officer) see every task. Everyone else sees the tasks given to him / her, the tasks he / she gave or reassigned, and what was reassigned from those (COCC cadets see only their own).
  if (!u.admin) { if (u.role !== 'OFFICER' && u.role !== 'STAFF' && !isCocc_(u)) throw new Error('Not allowed.');
    var mineRow_ = function (r) { return String(r['OFFICER SN']).toUpperCase() === u.sn || String(r['ASSIGNED BY SN']).toUpperCase() === u.sn; };
    var offs = {}; if (u.role === 'STAFF' && u.approved) officers_(w.ss).forEach(function (o) { offs[String(o['STUDENT NUMBER']).toUpperCase()] = 1; });   // the Training Staff also see the pending tasks of every Cadet Officer
    all = all.filter(function (r) { if (offs[String(r['OFFICER SN']).toUpperCase()] && r.STATUS !== 'VERIFIED') return true; var x = r, n = 0; while (x && n++ < 12) { if (mineRow_(x)) return true; x = idx[x['PARENT ID']]; } return false; }); }
  var tm = {}; objs_(sh_(w.ss, 'Tasks', TASK_HEAD), TASK_HEAD).forEach(function (r) { if (r['TEAM ID']) (tm[r['TEAM ID']] = tm[r['TEAM ID']] || []).push({ sn: r['OFFICER SN'], name: r['OFFICER NAME'], role: r['TEAM ROLE'] }); });
  return all.reverse().slice(0, 600).map(function (r) { var o = taskOut_(r), P = idx[r['PARENT ID']], K = kids[r.ID]; o.teamList = r['TEAM ID'] ? tm[r['TEAM ID']] || [] : []; o.parentTitle = P ? P.TITLE : ''; o.parentBy = P ? P['ASSIGNED BY'] : ''; o.subs = K ? K.n : 0; o.subsDone = K ? K.v : 0; o.subList = K ? K.L : []; o.me = String(r['OFFICER SN']).toUpperCase() === u.sn; o.mine = String(r['ASSIGNED BY SN']).toUpperCase() === u.sn; o.canDel = taskCanDel_(u, r); return o; });
}
// Corps Commander / Executive Officer: the Cadet Officers they can pass a sub-task to.
function canRelay_(u) { return !!u && !isCocc_(u) && !!u.approved && (u.role === 'OFFICER' || u.role === 'STAFF' || u.role === 'ADMIN'); }
function relayWide_(u) { return !!u && (u.role === 'STAFF' || u.role === 'ADMIN' || taskCmdr_(u)); }
function relayChain_(u) { return !!u && (u.role === 'STAFF' || u.role === 'ADMIN'); }   // the Admin accounts reassign down the line only (same list as when they give a task)
function taskOfficers(token) { var w = needTk_(token); if (!canRelay_(w.u)) throw new Error('Cadet Officers and Training Staff only.'); if (relayChain_(w.u)) return assignPeople_(w.ss, w.u).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() !== w.u.sn; }).map(function (r) { return { sn: r['STUDENT NUMBER'], name: r.NAME, unit: r.CLS === 'ADM' ? r.POSITION : r.CLS === 'TS' ? 'Training Staff' : offUnit_(r) }; }); var wide = relayWide_(w.u); return (wide ? officers_(w.ss) : []).concat(cadets_(w.ss, false).filter(isCocc_)).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() !== w.u.sn; }).map(function (r) { return { sn: r['STUDENT NUMBER'], name: r.NAME, unit: isCocc_(r) ? 'COCC cadet' : offUnit_(r) }; }); }
function admRank_(pos) { pos = String(pos || '').toUpperCase(); return pos === 'COMMANDANT' ? 0 : pos === 'ASSISTANT COMMANDANT' ? 1 : (pos === 'ADMIN OFFICER' || pos === 'TACTICAL OFFICER') ? 2 : 9; }
function admLabel_(pos) { return { 'COMMANDANT': 'Commandant', 'ASSISTANT COMMANDANT': 'Assistant Commandant', 'ADMIN OFFICER': 'Admin Officer', 'TACTICAL OFFICER': 'Tactical Officer' }[String(pos || '').toUpperCase()] || 'Admin'; }
// Down the line (from the SVCC portal): Commandant > Assistant Commandant > Admin Officer / Tactical Officer. The Commandant can task the ASCOM, Admin Officer and Tactical Officer; the ASCOM can task the Admin Officer and Tactical Officer. Never up or sideways.
function admDown_(ss, u) { var me = admRank_(u.pos); if (me > 1) return []; var pos = {}, t = ss.getSheetByName('Admins'); if (t && t.getLastRow() > 1) t.getRange(2, 1, t.getLastRow() - 1, 4).getValues().forEach(function (r) { pos[String(r[0]).trim().toUpperCase()] = String(r[3] || '').trim().toUpperCase(); });
  return objs_(ss.getSheetByName('Accounts'), ACC).filter(function (a) { var sn = String(a.USERNAME).toUpperCase(), rk = admRank_(pos[sn]); return a.ROLE === 'ADMIN' && String(a.APPROVED).toUpperCase() === 'YES' && sn !== String(u.sn).toUpperCase() && rk > me && rk <= 2; })
    .map(function (a) { var p = admLabel_(pos[String(a.USERNAME).toUpperCase()]); return { 'STUDENT NUMBER': String(a.USERNAME).toUpperCase(), NAME: a.NAME, COMPANY: p, EMAIL: a.EMAIL, CLS: 'ADM', ROLE: 'ADMIN', POSITION: p }; }); }
function assignPeople_(ss, u) { var L = taskPeople_(ss, false), cc = L.filter(function (r) { return r.CLS !== 'COCC' && taskCmdr_({ role: 'OFFICER', approved: true, POSITION: r.POSITION }); }); if (u.role === 'STAFF') return cc; if (u.role !== 'ADMIN') return L; return cc.concat(staffPeople_(ss)).concat(admDown_(ss, u)); }   // PNC (VIE, Dec 13, same as SVCC): the Training Staff give / reassign tasks to the Corps Commander / CXO only
// Pass a task you received down to another Cadet Officer. The sub-task has its own due date (not later than the main task), and you verify it before you submit the main task.
function taskDelegate(token, parentId, officerSns, title, details, due) {
  var list = Array.isArray(officerSns) ? officerSns : [officerSns], seen = {}, ok = 0, fail = [], r;
  list.forEach(function (x) { x = String(x || '').toUpperCase(); if (!x || seen[x]) return; seen[x] = 1; r = taskDelegate1_(token, parentId, x, title, details, due); if (r && r.ok) ok++; else if (r) fail.push(r.msg); });
  if (!ok && !fail.length) return { ok: false, msg: 'Tick at least one person.' }; if (!ok) return { ok: false, msg: fail[0], dup: /^Already submitted/.test(fail[0]) };
  return { ok: true, n: ok, msg: 'Sub-task given to ' + ok + ' person(s).' + (fail.length ? ' Not created: ' + fail.join(' ') : '') };
}
function taskDelegate1_(token, parentId, officerSn, title, details, due) {
  var w = needTk_(token), u = w.u; if (!canRelay_(u)) return { ok: false, msg: 'Only Cadet Officers and Training Staff can reassign a task (COCC cadets cannot).' };
  title = String(title || '').trim(); details = String(details || '').trim(); officerSn = String(officerSn || '').toUpperCase();
  if (!title) return { ok: false, msg: 'Type the sub-task title.' }; if (title.length > 100 || details.length > 1500) return { ok: false, msg: 'Title (100) or details (1500 characters) too long.' };
  var s = sh_(w.ss, 'Tasks', TASK_HEAD), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var P = objs_(s, TASK_HEAD).filter(function (x) { return String(x.ID) === String(parentId); })[0];
    if (!P || String(P['OFFICER SN']).toUpperCase() !== u.sn) return { ok: false, msg: 'Task not found. You can only pass down a task given to you.' };
    var byId = {}; objs_(s, TASK_HEAD).forEach(function (x) { byId[x.ID] = x; }); var chainSn = {}, cx = P, cg = 0; while (cx && cg++ < 12) { chainSn[String(cx['OFFICER SN']).toUpperCase()] = 1; chainSn[String(cx['ASSIGNED BY SN']).toUpperCase()] = 1; cx = byId[cx['PARENT ID']]; }
    if (P.STATUS === 'VERIFIED' || P.STATUS === 'SUBMITTED') return { ok: false, msg: 'This task is already submitted.' };
    var asg = today_(); if (!dOk_(due) || due < asg) return { ok: false, msg: 'Choose a due date (today or later).' }; if (P['DUE DATE'] && due > String(P['DUE DATE'])) return { ok: false, msg: 'The sub-task cannot be due after the main task (' + P['DUE DATE'] + ').' };
    var of = (relayChain_(u) ? assignPeople_(w.ss, u) : officers_(w.ss).concat(cadets_(w.ss, false).filter(isCocc_))).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === officerSn; })[0]; if (!of || officerSn === u.sn) return { ok: false, msg: u.role === 'STAFF' ? 'The Training Staff reassign a task only to the Corps Commander / Corps Executive Officer. They pass it down to the other Cadet Officers.' : u.role === 'ADMIN' ? 'You can reassign only down the line: ' + (admRank_(u.pos) <= 1 ? 'the Admin Officer / Tactical Officer, ' : '') + 'a Training Staff or the Corps Commander / Corps Executive Officer.' : 'Choose another approved Cadet Officer or COCC cadet.' };
    if (!relayWide_(u) && !isCocc_(of)) return { ok: false, msg: 'You can reassign a task to COCC cadets only. Only the Corps Commander / Corps Executive Officer can reassign it to other Cadet Officers.' };
    if (chainSn[officerSn]) return { ok: false, msg: nmFmt_(of.NAME) + ' already holds or gave this task, so it cannot be reassigned to him / her.' };
    if (objs_(s, TASK_HEAD).some(function (x) { return String(x['PARENT ID']) === String(parentId) && String(x['OFFICER SN']).toUpperCase() === officerSn && String(x.TITLE).toLowerCase() === title.toLowerCase() && x.STATUS !== 'CANCELLED'; })) return { ok: false, dup: true, msg: 'Already submitted: this sub-task was already given to ' + nmFmt_(of.NAME) + '. It was not created again.' };
    s.appendRow([uid_(), stamp_(), byTag_(u), u.sn, officerSn, of.NAME, of.COMPANY, title, details, asg, due, 'ASSIGNED', 0, '', '', '', '', '', parentId]);
    log_(w.ss, 'TASK', u.name, 'Sub-task of "' + P.TITLE + '": ' + title + ' -> ' + of.NAME);
    notify_(w.ss, of['STUDENT NUMBER'] || officerSn, 'TASK', 'New sub-task from ' + u.name, title, 'tasks' + tref_(title));
    try { var gv = String(P['ASSIGNED BY SN'] || '').toUpperCase(); if (gv) { notify_(w.ss, gv, 'TASK', u.name + ' gave a sub-task to ' + of.NAME, title + ' (part of: ' + P.TITLE + ', due ' + due + ')', 'tkg' + tref_(title)); var gm = mailOf_(w.ss, gv); if (gm.email) taskMail_(gm.email, UNIT + ': ' + u.name + ' gave a task to ' + of.NAME, gm.name, '<p><b>' + esc_(u.name) + '</b> passed down a sub-task of your task <b>' + esc_(P.TITLE) + '</b> to <b>' + esc_(of.NAME) + '</b>.</p>' + taskBox_(title, details, byTag_(u), asg, due)); } } catch (eN) {} var mailed = taskMail_(of.EMAIL, UNIT + ': New sub-task - ' + title, of.NAME, '<p>You have been given a <b>sub-task</b> by ' + esc_(u.name) + '. It is part of the task <b>' + esc_(P.TITLE) + '</b> given by ' + esc_(P['ASSIGNED BY']) + '.</p>' + taskBox_(title, details, byTag_(u), asg, due) + '<p>Open My Tasks to update your progress. When you are done, write your accomplishment and press Submit so ' + esc_(u.name) + ' can verify it.</p>');
    return { ok: true, emailed: mailed };
  } finally { lock.releaseLock(); }
}
// ---- task emails: new / updated task, returned or verified, submitted, and reminders (due tomorrow, due today, overdue) ----
// The portal link put in emails: PORTAL_URL (top of this file) when it is set. Otherwise Google's own answer, but never a /dev link (only the script owner can open it).
// The server address (calendar feed, read receipts, camera scanner). Inside Apps Script it is the portal link itself; on the website it is the Supabase server, not the web page.
function apiUrl_() { if (PAGES_URL) { try { return ScriptApp.getService().getUrl() || ''; } catch (e) { return ''; } } return portalUrl_(true); }
function portalUrl_(allowDev) { if (PAGES_URL) return PAGES_URL; var u = String(PORTAL_URL || '').trim(); if (u) return u; try { u = ScriptApp.getService().getUrl() || ''; } catch (e) { u = ''; } return !allowDev && /\/dev(\?|#|$)/.test(u) ? '' : u; }
// server link with a query (?px read receipt, ?cal calendar feed): never the website page
function apiQ_(q) { var u = apiUrl_(); return u ? u + (u.indexOf('?') < 0 ? '?' : '&') + q : ''; }
function dDiff_(a, b) { var x = String(a).split('-'), y = String(b).split('-'); return Math.round((Date.UTC(+x[0], +x[1] - 1, +x[2]) - Date.UTC(+y[0], +y[1] - 1, +y[2])) / 86400000); }
function taskBox_(title, details, by, assigned, due) {
  return '<table style="border-collapse:collapse;width:100%;margin:8px 0;font-size:14px"><tr><td style="padding:6px 8px;background:#eef2e8;width:130px"><b>Task</b></td><td style="padding:6px 8px;border:1px solid #e0e5d8">' + esc_(title) + '</td></tr>' +
    (details ? '<tr><td style="padding:6px 8px;background:#eef2e8"><b>Details</b></td><td style="padding:6px 8px;border:1px solid #e0e5d8">' + esc_(details).replace(/\n/g, '<br>') + '</td></tr>' : '') +
    '<tr><td style="padding:6px 8px;background:#eef2e8"><b>Assigned by</b></td><td style="padding:6px 8px;border:1px solid #e0e5d8">' + esc_(by) + '</td></tr><tr><td style="padding:6px 8px;background:#eef2e8"><b>Date assigned</b></td><td style="padding:6px 8px;border:1px solid #e0e5d8">' + esc_(assigned) + '</td></tr><tr><td style="padding:6px 8px;background:#eef2e8"><b>Due date</b></td><td style="padding:6px 8px;border:1px solid #e0e5d8"><b>' + esc_(due) + '</b></td></tr></table>';
}
function taskMail_(to, subject, name, inner) {
  if (!to) return false; var u = portalUrl_(); return mailOrQueue_({ to: to, name: UNIT, subject: subject, htmlBody: mailShell_(name, inner + (u ? '<p><a href="' + u + '">Open the portal</a> (My Tasks)</p>' : '')) });
}
function mailOf_(ss, sn) { try { var p = person_(ss, String(sn).toUpperCase()); if (p && p._row) return { email: p.EMAIL, name: p.NAME }; var a = acct_(ss, String(sn).toUpperCase()); return a && a.ROLE === 'ADMIN' ? { email: a.EMAIL, name: a.NAME } : { email: '', name: '' }; } catch (e) { return { email: '', name: '' }; } }
// Reminders go out as ONE email per person per day (a summary of all their tasks), not one email per task: fewer emails, so Gmail does not flag the portal.
function taskReminders_(ss, send, done) {
  var t = today_(), off = {}, who = {}, by = {}; done = done || {}; taskPeople_(ss, true).forEach(function (o) { off[String(o['STUDENT NUMBER']).toUpperCase()] = o; });
  var add = function (m, k, o, item) { if (done[item.key]) return; (m[k] = m[k] || { o: o, items: [] }).items.push(item); };
  objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD).forEach(function (r) {
    if (r.STATUS === 'VERIFIED' || r.STATUS === 'SUBMITTED' || r.STATUS === 'CANCELLED' || !dOk_(r['DUE DATE'])) return;
    var osn = String(r['OFFICER SN']).toUpperCase(), d = dDiff_(r['DUE DATE'], t), o = off[osn]; if (!o || !o.EMAIL) return;
    var it = function (kind, key, bellT) { return { kind: kind, key: key, r: r, d: d, bell: bellT }; };
    if (d === 1) add(who, osn, o, it('tomorrow', 'TASK1|' + r.ID, 'Task due tomorrow'));
    else if (d === 0) add(who, osn, o, it('today', 'TASK0|' + r.ID, 'Task due today'));
    else if (d < 0) {
      // overdue: the officer is reminded EVERY day until the task is submitted; the one who assigned it is told on the first day and then every 3rd day
      add(who, osn, o, it('overdue', 'TASKO|' + r.ID + '|' + t, 'Task OVERDUE (' + (-d) + ' day' + (d === -1 ? '' : 's') + ')'));
      if ((-d - 1) % 3 === 0) { var bsn = String(r['ASSIGNED BY SN']).toUpperCase(), bm = mailOf_(ss, bsn); if (bm.email) add(by, bsn, { EMAIL: bm.email, NAME: bm.name }, it('given', 'TASKOS|' + r.ID + '|' + t, '')); }
    }
    // not acknowledged: still ASSIGNED with 0% one day or more after it was given (every 2nd day: day 1, 3, 5 ...), until the officer opens it and updates the progress
    if (d >= 0 && r.STATUS === 'ASSIGNED' && !(Number(r.PROGRESS) > 0) && dOk_(r['DATE ASSIGNED'])) {
      var since = dDiff_(t, r['DATE ASSIGNED']); if (since >= 1 && since % 2 === 1) add(who, osn, o, it('unseen', 'TASKU|' + r.ID + '|' + t, 'New task not yet acknowledged'));
    }
  });
  var td = 'padding:6px 8px;border:1px solid #e0e5d8', th = 'padding:6px 8px;background:#eef2e8;text-align:left';
  var table = function (items, cols) { return '<table style="border-collapse:collapse;width:100%;margin:6px 0 12px;font-size:14px"><tr>' + cols.map(function (c) { return '<th style="' + th + '">' + c[0] + '</th>'; }).join('') + '</tr>' + items.map(function (x) { return '<tr>' + cols.map(function (c) { return '<td style="' + td + '">' + c[1](x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; };
  var late = function (x) { return '<b style="color:#c0392b">' + (-x.d) + ' day' + (x.d === -1 ? '' : 's') + '</b>'; }, pct = function (x) { return (Number(x.r.PROGRESS) || 0) + '%'; };
  var mine = [['Task', function (x) { return '<b>' + esc_(x.r.TITLE) + '</b>'; }], ['Assigned by', function (x) { return esc_(x.r['ASSIGNED BY']); }], ['Due', function (x) { return esc_(x.r['DUE DATE']); }], ['Progress', pct]];
  var SEC = [['overdue', '<b style="color:#c0392b">Overdue</b>: please submit your accomplishment as soon as possible or talk to the one who assigned it.', mine.concat([['Late', late]])], ['today', '<b>Due today</b>', mine], ['tomorrow', '<b>Due tomorrow</b>', mine], ['unseen', '<b>Not yet acknowledged</b>: open My Tasks and update the progress (even 10%) so the one who assigned it knows you saw it.', mine]];
  Object.keys(who).forEach(function (sn) {
    var g = who[sn], n = g.items.length, has = function (k) { return g.items.some(function (x) { return x.kind === k; }); };
    var subj = UNIT + ': ' + (has('overdue') ? 'Task reminder - you have overdue tasks' : has('today') ? 'Task reminder - due today' : has('tomorrow') ? 'Task reminder - due tomorrow' : 'Task reminder - task not yet acknowledged') + (n > 1 ? ' (' + n + ')' : '');
    var html = '<p>Here is your task summary for today.</p>' + SEC.map(function (s) { var l = g.items.filter(function (x) { return x.kind === s[0]; }); return l.length ? '<p style="margin:10px 0 2px">' + s[1] + '</p>' + table(l, s[2]) : ''; }).join('') + '<p>Open <b>My Tasks</b> to update your progress or to submit your accomplishment.</p>';
    if (send(g.items.map(function (x) { return x.key; }), g.o.EMAIL, subj, g.o.NAME, html)) g.items.forEach(function (x) { try { notify_(ss, sn, 'TASK', x.bell, x.r.TITLE, 'tasks' + tref_(x.r.TITLE)); } catch (e) {} });
  });
  Object.keys(by).forEach(function (sn) {
    var g = by[sn], n = g.items.length;
    send(g.items.map(function (x) { return x.key; }), g.o.EMAIL, UNIT + ': Overdue tasks you assigned' + (n > 1 ? ' (' + n + ')' : ''), g.o.NAME, '<p>These tasks you assigned are overdue:</p>' + table(g.items, [['Task', function (x) { return '<b>' + esc_(x.r.TITLE) + '</b>'; }], ['Assigned to', function (x) { return esc_(x.r['OFFICER NAME']); }], ['Due', function (x) { return esc_(x.r['DUE DATE']); }], ['Late', late], ['Progress', pct]]));
  });
}
function isWeekend_(d) { var x = new Date(String(d) + 'T00:00:00Z').getUTCDay(); return x === 0 || x === 6; }
var WKND_MSG = 'Tasks can only be given on weekdays (Monday to Friday). Choose a date that is not a Saturday or Sunday.';
// Team task: several Cadet Officers work together on ONE task. One of them is the leader and submits for everybody; the Training Staff verifies once for the whole team. They write to each other in the task Messages.
function taskTeam(token, leaderSn, memberSns, title, details, assigned, due) {
  var w = staffOnly_(token), u = w.u; title = String(title || '').trim(); details = String(details || '').trim(); leaderSn = String(leaderSn || '').toUpperCase();
  if (!title) return { ok: false, msg: 'Type the task title.' }; if (title.length > 100 || details.length > 1500) return { ok: false, msg: 'Title (100) or details (1500 characters) too long.' };
  if (!dOk_(assigned) || !dOk_(due)) return { ok: false, msg: 'Choose the date assigned and the due date.' }; if (due < assigned) return { ok: false, msg: 'The due date is before the date assigned.' }; if (isWeekend_(assigned) || isWeekend_(due)) return { ok: false, msg: WKND_MSG };
  var sns = [leaderSn]; (memberSns || []).forEach(function (x) { x = String(x || '').toUpperCase(); if (x && sns.indexOf(x) < 0) sns.push(x); });
  if (sns.length < 2) return { ok: false, msg: 'A team needs a leader and at least one more Cadet Officer.' }; if (sns.length > 8) return { ok: false, msg: 'A team can have 8 members at most.' };
  var offs = assignPeople_(w.ss, w.u), list = sns.map(function (sn) { return offs.filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === sn; })[0]; }); if (list.some(function (x) { return !x; })) return { ok: false, msg: 'Choose approved Cadet Officers only.' };
  var s = sh_(w.ss, 'Tasks', TASK_HEAD); fixHead_(s, TASK_HEAD); var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var dup = objs_(s, TASK_HEAD).filter(function (x) { return x['TEAM ID'] && String(x.TITLE).toLowerCase() === title.toLowerCase() && String(x['DATE ASSIGNED']).slice(0, 10) === assigned && String(x['OFFICER SN']).toUpperCase() === leaderSn && x.STATUS !== 'CANCELLED'; })[0];
    if (dup) return { ok: false, dup: true, msg: 'Already submitted: this team task was already created. It was not created again.' };
    var tid = uid_(), names = list.map(function (o) { return o.NAME; }).join(', ');
    list.forEach(function (o, i) { var sn = sns[i]; s.appendRow([uid_(), stamp_(), byTag_(u), u.sn, sn, o.NAME, o.COMPANY, title, details, assigned, due, 'ASSIGNED', 0, '', '', '', '', '', '', '', tid, i === 0 ? 'LEADER' : 'MEMBER']);
      notify_(w.ss, sn, 'TASK', (i === 0 ? 'Team task: you are the LEADER. ' : 'Team task from ') + u.name, title + ' (with ' + names + ')', 'tasks' + tref_(title));
      taskMail_(o.EMAIL, UNIT + ': Team task - ' + title, o.NAME, '<p>You were given a <b>team task</b> by ' + esc_(u.name) + '.</p><p><b>Team:</b> ' + esc_(names) + '<br><b>Team leader:</b> ' + esc_(list[0].NAME) + (i === 0 ? ' (that is you: you submit the accomplishment for the whole team)' : '') + '</p>' + taskBox_(title, details, byTag_(u), assigned, due) + '<p>Use Messages inside the task to talk to your team.</p>'); });
    log_(w.ss, 'TASK', u.name, 'Assigned TEAM task: ' + title + ' -> ' + names); return { ok: true, team: sns.length };
  } finally { lock.releaseLock(); }
}
function taskSave(token, id, officerSn, title, details, assigned, due) {
  var w = staffOnly_(token), u = w.u; title = String(title || '').trim(); details = String(details || '').trim(); officerSn = String(officerSn || '').toUpperCase();
  if (!title) return { ok: false, msg: 'Type the task title.' }; if (title.length > 100 || details.length > 1500) return { ok: false, msg: 'Title (100) or details (1500 characters) too long.' };
  if (!dOk_(assigned) || !dOk_(due)) return { ok: false, msg: 'Choose the date assigned and the due date.' }; if (due < assigned) return { ok: false, msg: 'The due date is before the date assigned.' };
  if (isWeekend_(assigned) || isWeekend_(due)) { var old = id ? objs_(sh_(w.ss, 'Tasks', TASK_HEAD), TASK_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0] : null; // a task that was given before this rule keeps its weekend dates; a new or changed date may not be a weekend
    var okA = !isWeekend_(assigned) || (old && String(old['DATE ASSIGNED']).slice(0, 10) === assigned), okD = !isWeekend_(due) || (old && String(old['DUE DATE']).slice(0, 10) === due); if (!okA || !okD) return { ok: false, msg: WKND_MSG }; }
  var of = assignPeople_(w.ss, u).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === officerSn; })[0];
  if (!of && id) { var o0 = objs_(sh_(w.ss, 'Tasks', TASK_HEAD), TASK_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (o0 && String(o0['OFFICER SN']).toUpperCase() === officerSn) of = taskPeople_(w.ss, true).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === officerSn; })[0]; }   // an old task keeps its holder when only the text or dates are edited
  if (!of) return { ok: false, msg: u.role === 'STAFF' ? 'The Training Staff give a task only to the Corps Commander / Corps Executive Officer. They pass it down to the other Cadet Officers (and they to the COCC).' : u.role === 'ADMIN' ? 'You can give a task only to the Corps Commander / Corps Executive Officer' + (admRank_(u.pos) <= 1 ? ', a Training Staff or an Admin account below you (down the line)' : ' or a Training Staff') + '. They reassign it to the others.' : 'Choose an approved Cadet Officer or COCC cadet.' };
  var s = sh_(w.ss, 'Tasks', TASK_HEAD), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (id) {
      var r = objs_(s, TASK_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Task not found.' };
      if (r['TEAM ID']) { teamRows_(w.ss, r['TEAM ID']).forEach(function (m) { s.getRange(m._row, ci_(TASK_HEAD, 'TITLE'), 1, 3).setValues([[title, details, assigned]]); s.getRange(m._row, ci_(TASK_HEAD, 'DUE DATE')).setValue(due); }); }   // a team task: everyone in the team gets the new text and dates (the members stay as they are)
      else { s.getRange(r._row, ci_(TASK_HEAD, 'OFFICER SN'), 1, 6).setValues([[officerSn, of.NAME, of.COMPANY, title, details, assigned]]); s.getRange(r._row, ci_(TASK_HEAD, 'DUE DATE')).setValue(due); }
      log_(w.ss, 'TASK', u.name, 'Edited task: ' + title + ' -> ' + of.NAME);
      notify_(w.ss, officerSn, 'TASK', 'Task updated', title, 'tasks' + tref_(title)); taskMail_(of.EMAIL, UNIT + ': Task updated - ' + title, of.NAME, '<p>Your task was <b>updated</b> by ' + esc_(u.name) + '.</p>' + taskBox_(title, details, byTag_(u), assigned, due)); return { ok: true };
    }
    var tdup = objs_(s, TASK_HEAD).filter(function (x) { return !x['PARENT ID'] && String(x['OFFICER SN']).toUpperCase() === officerSn && String(x.TITLE).toLowerCase() === title.toLowerCase() && String(x['DATE ASSIGNED'] || x.ASSIGNED).slice(0, 10) === String(assigned).slice(0, 10) && x.STATUS !== 'CANCELLED'; })[0];
    if (tdup) return { ok: false, dup: true, msg: 'Already submitted: this task (' + title + ') was already given to ' + nmFmt_(of.NAME) + ' on ' + assigned + '. It was not created again.' };
    s.appendRow([uid_(), stamp_(), byTag_(u), u.sn, officerSn, of.NAME, of.COMPANY, title, details, assigned, due, 'ASSIGNED', 0, '', '', '', '', '']);
    log_(w.ss, 'TASK', u.name, 'Assigned task: ' + title + ' -> ' + of.NAME);
    notify_(w.ss, officerSn, 'TASK', 'New task from ' + u.name, title, 'tasks' + tref_(title)); var mailed = taskMail_(of.EMAIL, UNIT + ': New task - ' + title, of.NAME, '<p>You have been given a <b>new task</b> by ' + esc_(u.name) + '.</p>' + taskBox_(title, details, byTag_(u), assigned, due) + '<p>Open My Tasks to update your progress. When you are done, write your accomplishment and press Submit so the Training Staff can verify it.</p>'); return { ok: true, emailed: mailed };
  } finally { lock.releaseLock(); }
}
// Staff: change the status, verify the accomplishment, or send it back with remarks.
function taskSame_(ss, r, skip) { var key = function (x) { return [String(x.TITLE).toLowerCase(), String(x['DATE ASSIGNED']).slice(0, 10), String(x['ASSIGNED BY SN']).toUpperCase(), String(x['PARENT ID'] || '')].join('|'); }, k = key(r), have = {}; skip.forEach(function (m) { have[m.ID] = 1; });
  return objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD).filter(function (x) { return !have[x.ID] && x.STATUS === 'SUBMITTED' && key(x) === k; }); }
// The same task given to several people one by one: how many others also submitted it (so one click can verify them all).
function taskSiblings(token, id) {
  var w = need_(token), r = taskRow_(w.ss, id); if (!r || r.STATUS !== 'SUBMITTED') return { n: 0, names: [] };
  if (!w.u.staff && !((r['PARENT ID'] || r['ENTERED BY']) && String(r['ASSIGNED BY SN']).toUpperCase() === w.u.sn)) return { n: 0, names: [] };
  var o = taskSame_(w.ss, r, r['TEAM ID'] ? teamRows_(w.ss, r['TEAM ID']) : [r]); return { n: o.length, names: o.map(function (x) { return x['OFFICER NAME']; }).slice(0, 30) };
}
function taskSetStatus(token, id, status, remarks, alsoSame) {
  var w = need_(token); if (['ASSIGNED', 'IN PROGRESS', 'RETURNED', 'VERIFIED'].indexOf(status) < 0) return { ok: false, msg: 'Unknown status.' };
  var s = sh_(w.ss, 'Tasks', TASK_HEAD), r = objs_(s, TASK_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Task not found.' };
  if (!w.u.staff) { if (!((r['PARENT ID'] || r['ENTERED BY']) && String(r['ASSIGNED BY SN']).toUpperCase() === w.u.sn && ['RETURNED', 'VERIFIED'].indexOf(status) >= 0)) throw new Error('Training Team only (a Cadet Officer can verify or return only the sub-tasks he or she passed down, or the task that names him or her as the giver).'); }
  var mates = r['TEAM ID'] ? teamRows_(w.ss, r['TEAM ID']) : [r]; // a team task is verified / returned for the whole team at once
  if (status === 'VERIFIED' && alsoSame) mates = mates.concat(taskSame_(w.ss, r, mates));   // the same task of the others who also submitted it
  mates.forEach(function (m) { var set = function (h, v) { s.getRange(m._row, ci_(TASK_HEAD, h)).setValue(v); };
    set('STATUS', status); set('REMARKS', String(remarks || '').slice(0, 500));
    if (status === 'VERIFIED') { set('PROGRESS', 100); set('VERIFIED BY', byTag_(w.u)); set('VERIFIED ON', stamp_()); } else { set('VERIFIED BY', ''); set('VERIFIED ON', ''); } });
  log_(w.ss, 'TASK', w.u.name, status + ': ' + r.TITLE + ' (' + r['OFFICER NAME'] + ')');
  if (status === 'VERIFIED' || status === 'RETURNED') { mates.forEach(function (m) { if (m.ID !== r.ID) notify_(w.ss, m['OFFICER SN'], 'TASK', 'Task ' + status.toLowerCase(), m.TITLE + (remarks ? ': ' + remarks : ''), 'tasks' + tref_(m.TITLE)); }); notify_(w.ss, r['OFFICER SN'], 'TASK', 'Task ' + status.toLowerCase(), r.TITLE + (remarks ? ': ' + remarks : ''), 'tasks' + tref_(r.TITLE)); var om = mailOf_(w.ss, r['OFFICER SN']); taskMail_(om.email, UNIT + (status === 'VERIFIED' ? ': Task verified - ' : ': Task returned - ') + r.TITLE, om.name, status === 'VERIFIED' ? '<p>Good job! Your accomplishment for <b>' + esc_(r.TITLE) + '</b> was <b>verified</b> by ' + esc_(w.u.name) + '.</p>' + (remarks ? '<p>Remarks: ' + esc_(remarks) + '</p>' : '') : '<p>Your accomplishment for <b>' + esc_(r.TITLE) + '</b> was <b>returned</b> by ' + esc_(w.u.name) + '. Please fix it and submit again.</p>' + (remarks ? '<blockquote>' + esc_(remarks) + '</blockquote>' : '')); }
  return { ok: true };
}
function taskCanDel_(u, r) { if (u && u.admin) return true;   // the Admin accounts may delete any task (VIE, Dec 17)
  var by = String(r['ASSIGNED BY SN'] || '').toUpperCase(); if (!by) return adminTac_(u); return by === String(u.sn).toUpperCase() && (!!u.staff || !!u.admin || r.STATUS !== 'VERIFIED'); }
function taskDelete(token, id) {
  var w = need_(token), s = sh_(w.ss, 'Tasks', TASK_HEAD), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { var r = objs_(s, TASK_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Task not found.' };
    if (!taskCanDel_(w.u, r)) throw new Error('Only the one who gave this task, or an Admin, can delete it.');
    var kids = objs_(s, TASK_HEAD).filter(function (x) { return x['PARENT ID'] === id || (r['TEAM ID'] && x['TEAM ID'] === r['TEAM ID'] && x.ID !== id); }).map(function (x) { return x._row; }).sort(function (a, b) { return b - a; }); var rows = kids.concat([r._row]).sort(function (a, b) { return b - a; }); rows.forEach(function (n) { delRow_(s, n); }); log_(w.ss, 'TASK', w.u.name, 'Deleted task: ' + r.TITLE + ' (' + r['OFFICER NAME'] + ')'); return { ok: true }; } finally { lock.releaseLock(); }
}
// Cadet Officer: update progress, or submit the accomplishment for verification.
function taskProgress(token, id, pct, submit, text) {
  var w = needTk_(token), u = w.u; if (u.role !== 'OFFICER' && u.role !== 'STAFF' && u.role !== 'ADMIN' && !isCocc_(u)) return { ok: false, msg: 'Cadet Officers, COCC cadets and Training Staff only.' };
  var s = sh_(w.ss, 'Tasks', TASK_HEAD), r = objs_(s, TASK_HEAD).filter(function (x) { return String(x.ID) === String(id) && String(x['OFFICER SN']).toUpperCase() === u.sn; })[0]; if (!r) return { ok: false, msg: 'Task not found.' };
  if (r.STATUS === 'VERIFIED') return { ok: false, msg: 'This task is already verified.' };
  text = String(text || '').trim(); pct = Math.max(0, Math.min(100, Math.round(Number(pct) || 0))); if (text.length > 1500) return { ok: false, msg: 'Accomplishment is too long (1500 characters).' };
  if (submit && r['TEAM ROLE'] === 'MEMBER') return { ok: false, msg: 'This is a team task. Your team leader submits the accomplishment for the whole team. Send your updates to the leader in Messages.' };
  if (submit && text.length < 3) return { ok: false, msg: 'Describe your accomplishment before submitting.' };
  if (submit) { var subs = objs_(s, TASK_HEAD).filter(function (x) { return x['PARENT ID'] === id; }), open = subs.filter(function (x) { return x.STATUS !== 'VERIFIED'; }); if (open.length) return { ok: false, msg: open.length + ' of ' + subs.length + ' sub-task(s) are not verified yet. Verify (or return) them first.' }; }
  var set = function (h, v) { s.getRange(r._row, ci_(TASK_HEAD, h)).setValue(v); };
  set('ACCOMPLISHMENT', text); if (submit) { set('STATUS', 'SUBMITTED'); set('PROGRESS', 100); set('SUBMITTED ON', stamp_()); if (r['TEAM ID']) teamRows_(w.ss, r['TEAM ID']).forEach(function (x) { if (x.ID !== r.ID) { var q = function (h, v) { s.getRange(x._row, ci_(TASK_HEAD, h)).setValue(v); }; q('ACCOMPLISHMENT', text); q('STATUS', 'SUBMITTED'); q('PROGRESS', 100); q('SUBMITTED ON', stamp_()); } }); } else { set('STATUS', pct > 0 ? 'IN PROGRESS' : 'ASSIGNED'); set('PROGRESS', pct); }
  log_(w.ss, 'TASK', u.name, (submit ? 'Submitted: ' : 'Progress ' + pct + '%: ') + r.TITLE);
  if (submit) { notify_(w.ss, r['ASSIGNED BY SN'], 'TASK', 'Task submitted by ' + u.name, r.TITLE, 'tkg' + tref_(r.TITLE)); var bm = mailOf_(w.ss, r['ASSIGNED BY SN']); taskMail_(bm.email, UNIT + ': Task submitted by ' + u.name, bm.name, '<p><b>' + esc_(u.name) + '</b> submitted the accomplishment for <b>' + esc_(r.TITLE) + '</b>:</p><blockquote>' + esc_(text).replace(/\n/g, '<br>') + '</blockquote><p>Please verify it or send it back in Officers, Task Management.</p>'); }
  return { ok: true };
}

// Officer attendance (QR scanned by Training Staff / Admin, or marked by hand). One row per TD and officer.
function officerAtt_(ss) { var s = sh_(ss, 'Officer Attendance', OATT_HEAD); try { if (s.getLastColumn() < OATT_HEAD.length || String(s.getRange(1, 9).getValue()) !== 'REASON') s.getRange(1, 9).setValue('REASON').setFontWeight('bold').setBackground('#3b5a2a').setFontColor('#ffffff'); } catch (e) {} return s; }
function tdOk_(ss, td) { if (td >= 1 && td <= 15) return true; specLoad_(ss); return !!SPEC_NAMES[td]; }
function officerMark(token, raw, td, status, at, reason) {
  lockCheck_();
  var w = staffOnly_(token), ss = w.ss, sn = snFrom_(raw); td = Number(td); at = atOk_(at);
  if (!sn) return { ok: false, msg: 'Could not read a username (rank and last name).' }; if (!tdOk_(ss, td)) return { ok: false, msg: 'Choose a TD.' };
  var key = userKey_(sn), of = officers_(ss).filter(function (r) { return normSn_(r['STUDENT NUMBER']) === normSn_(sn) || userKey_(r['STUDENT NUMBER']) === key; })[0]; if (!of) return { ok: false, msg: sn + ' is not an approved Cadet Officer.' }; sn = String(of['STUDENT NUMBER']).toUpperCase();
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    DEFER_ = [];
    if (td > 15) { if (status === 'E') return { ok: false, msg: 'Excused is not used for special activities.' }; return markSpecial_(w, person_(ss, sn), td, status === 'L' ? 'P' : status); }
    var s = officerAtt_(ss), v = vals_(s), row = 0, cur = ''; v.forEach(function (r, i) { if (Number(r[0]) === td && String(r[1]).toUpperCase() === sn) { row = i + 2; cur = r[4]; } });
    var res; if (status === 'P' || status === 'L' || status === 'A' || status === 'E' || status === '') res = status;
    else { if (cur === 'P' || cur === 'L') return { ok: true, dup: true, name: of.NAME, result: cur, msg: nmFmt_(of.NAME) + ' is already recorded (' + (cur === 'L' ? 'LATE' : 'PRESENT') + ').' }; var tds = tds_(ss); res = tds[td - 1] === (at ? at.d : today_()) && (at ? at.t : Utilities.formatDate(new Date(), TZ, 'HH:mm')) > LATE_AFTER ? 'L' : 'P'; }
    reason = String(reason || '').replace(/\s+/g, ' ').trim().slice(0, 200); if ((res === 'A' || res === 'E') && !reason) return { ok: false, msg: 'Type the reason why ' + nmFmt_(of.NAME) + ' is ' + (res === 'A' ? 'absent' : 'excused') + '.' };   // PNC: Cadet Officer absences always have a reason (for the people who report)
    var by = w.u.name, meth = status === undefined || status === null ? 'QR' : 'MANUAL', rz = res === 'A' || res === 'E' ? mqTxt_(reason) : '';
    if (res === '') { if (row) delRow_(s, row); }
    else if (row) s.getRange(row, 5, 1, 5).setValues([[res, by, meth, stamp_(), rz]]);
    else s.appendRow([td, sn, of.NAME, of.COMPANY, res, by, meth, stamp_(), rz]);
    log_(ss, 'OFFICER ATT', by, 'TD ' + td + ': ' + of.NAME + ' (' + sn + ') ' + (cur || '-') + ' -> ' + (res || 'cleared') + (rz ? ' (reason: ' + reason + ')' : ''));
    return { ok: true, name: of.NAME, sn: sn, result: res, msg: nmFmt_(of.NAME) + ': ' + (res === 'L' ? 'LATE' : res === 'P' ? 'PRESENT' : res === 'A' ? 'ABSENT' : res === 'E' ? 'EXCUSED' : 'cleared') + (rz ? ' (' + reason + ')' : '') };
  } finally { lock.releaseLock(); flushDefer_(); }
}
function officerSheet(token, td) {
  var w = staffOnly_(token), m = {}, rsn = {}; vals_(Number(td) > 15 ? specSheet_(w.ss) : officerAtt_(w.ss)).forEach(function (r) { if (Number(r[0]) === Number(td)) { m[String(r[Number(td) > 15 ? 2 : 1]).toUpperCase()] = r[Number(td) > 15 ? 7 : 4]; if (Number(td) <= 15) rsn[String(r[1]).toUpperCase()] = String(r[8] || ''); } });
  return officers_(w.ss).map(function (r) { var k = String(r['STUDENT NUMBER']).toUpperCase(); return { sn: r['STUDENT NUMBER'], name: r.NAME, unit: r.COMPANY, code: String(m[k] || ''), reason: rsn[k] || '' }; });
}

// Training evaluation at TD 7 and TD 14: ratings (1-5) + remarks, and a recommendation for the Admin.
// The evaluation of the Training Team opens BY ITSELF on the date of the 14th Training Day (once). After that the Admin can close or reopen it manually and it stays that way.
function tseAuto_(ss) {
  var d14 = tds_(ss)[13]; if (!d14 || today_() < d14) return; var s = sh_(ss, 'TS Eval Setup', TSE_SETUP), v = vals_(s);
  for (var i = 0; i < v.length; i++) if (v[i][0] === 'AUTO OPENED') return;
  var set = function (k, val) { var f = false; v.forEach(function (r, j) { if (r[0] === k) { s.getRange(j + 2, 2).setValue(val); f = true; } }); if (!f) s.appendRow([k, val]); };
  set('ROUND', 'Final evaluation (TD 14)'); set('OPEN', 'YES'); notify_(ss, 'OFFICERS', 'EVAL', 'Evaluation of the Training Staff is open', 'Please finish the surveys and one card for each person.', 'te'); s.appendRow(['AUTO OPENED', d14]);
  log_(ss, 'EVALUATION', 'SYSTEM', 'The evaluation of the Training Team opened by itself on the 14th Training Day (' + d14 + ')');
  try { var url = portalUrl_(); officers_(ss).forEach(function (o) { if (o.EMAIL) mailOrQueue_({ to: o.EMAIL, name: UNIT, subject: UNIT + ': The evaluation of the Training Staff is now open', htmlBody: mailShell_(o.NAME, '<p>The <b>evaluation of the Training Team</b> is now open. It is anonymous: nobody can see who answered. Please open the portal and finish it: the Commandant survey, the Training Staff and Unit survey, and one card for each person.</p>' + (url ? '<p><a href="' + url + '">Open the portal</a></p>' : '')) }); }); } catch (em) {}
}
function tseSetup_(ss) {
  try { tseAuto_(ss); } catch (ea) {}
  var s = sh_(ss, 'TS Eval Setup', TSE_SETUP), v = vals_(s), o = { round: '', open: false };
  v.forEach(function (r) { if (r[0] === 'ROUND') o.round = String(r[1] || ''); if (r[0] === 'OPEN') o.open = String(r[1]).toUpperCase() === 'YES'; });
  return o;
}
var TSE_SEC_ = '';
function tseKey_(sn, ts, round) {
  var sec = TSE_SEC_; if (!sec) { var pr = PropertiesService.getScriptProperties(); sec = pr.getProperty('TSE_SECRET'); if (!sec) { sec = Utilities.getUuid(); pr.setProperty('TSE_SECRET', sec); } TSE_SEC_ = sec; }   // the secret is read once per request (it was read once per officer x staff = hundreds of slow calls)
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sec + '|' + sn + '|' + ts + '|' + round, Utilities.Charset.UTF_8)).slice(0, 16);
}
function tseStaff_(ss) { // Training Staff + the Admin Officer and the Tactical Officer: each one is evaluated individually
  var pos = {}, t = ss.getSheetByName('Admins'); if (t && t.getLastRow() > 1) t.getRange(2, 1, t.getLastRow() - 1, 4).getValues().forEach(function (r) { pos[String(r[0]).trim().toUpperCase()] = String(r[3]).trim().toUpperCase(); });
  var L = objs_(ss.getSheetByName('Accounts'), ACC).filter(function (a) { return (a.ROLE === 'STAFF' || (a.ROLE === 'ADMIN' && EVAL_POS.indexOf(pos[String(a.USERNAME).toUpperCase()]) >= 0)) && String(a.APPROVED).toUpperCase() === 'YES'; });
  L.forEach(function (a) { a._pos = a.ROLE === 'ADMIN' ? (pos[String(a.USERNAME).toUpperCase()] === 'TACTICAL OFFICER' ? 'Tactical Officer' : 'Admin Officer') : 'Training Staff'; });
  return L.sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; });
}
// Cadet Officers: the list of Training Staff to evaluate (and which ones were already done in the open round)
function tsEvalInit(token) {
  var w = need_(token), u = w.u; if (u.role !== 'OFFICER') throw new Error('Only Cadet Officers evaluate the Training Staff.');
  var st = tseSetup_(w.ss), done = {}, ic = inCharge_(w.ss), icOf = {};
  Object.keys(ic).forEach(function (co) { ic[co].forEach(function (nm) { icOf[nm.replace(/ \((Training Staff|Company Commander)\)$/, '')] = co; }); });
  var rows = vals_(sh_(w.ss, 'TS Survey', TSE_HEAD)), keys = {}; rows.forEach(function (r) { keys[String(r[5])] = 1; });
  var list = tseStaff_(w.ss).map(function (a) { var sn = String(a.USERNAME).toUpperCase(); return { sn: sn, name: a.NAME, pos: a._pos, co: icOf[a.NAME] || '', done: !!keys[tseKey_(u.sn, sn, st.round)] }; });
  var sk = tseKey_(u.sn, 'SURVEY', st.round), sd = vals_(sh_(w.ss, 'Unit Survey', SV_HEAD)).some(function (r) { return String(r[3]) === sk; }), ck = tseKey_(u.sn, 'COMMANDANT', st.round), cd = vals_(sh_(w.ss, 'Commandant Survey', CM_HEAD)).some(function (r) { return String(r[3]) === ck; }), ak = tseKey_(u.sn, 'ASCOM', st.round), ad = vals_(sh_(w.ss, 'Asst Commandant Survey', CM_HEAD)).some(function (r) { return String(r[3]) === ak; });
  return { open: st.open, round: st.round, crit: TSE_CRIT, rub: TSE_RUB, staff: list, rate: RATE_TXT, survey: { A: SV_A, B: SV_B, C: SV_C, done: sd, doneA: cd, doneAA: ad } };
}
function tsEvalSave(token, tsSn, ratings, problems, good, other) {
  var w = need_(token), u = w.u; if (u.role !== 'OFFICER') return { ok: false, msg: 'Only Cadet Officers evaluate the Training Staff.' };
  var st = tseSetup_(w.ss); if (!st.open) return { ok: false, msg: 'The evaluation of the Training Staff is closed right now. The Admin opens it for each round.' };
  tsSn = String(tsSn || '').toUpperCase(); var a = tseStaff_(w.ss).filter(function (x) { return String(x.USERNAME).toUpperCase() === tsSn; })[0]; if (!a) return { ok: false, msg: 'Choose a Training Team member or COCC cadet.' };
  if (!ratings || ratings.length !== TSE_CRIT.length) return { ok: false, msg: 'Rate every item from 1 to 5.' };
  var rt = ratings.map(Number); for (var i = 0; i < rt.length; i++) if (!(rt[i] >= 1 && rt[i] <= 5)) return { ok: false, msg: 'Rate every item from 1 to 5.' };
  var tx = function (v) { return String(v || '').trim().slice(0, 600); }; problems = tx(problems); good = tx(good); other = tx(other); if (problems.length < 5 && good.length < 5) return { ok: false, msg: 'Write your details: what problems you observed or what was good (at least one box).' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = sh_(w.ss, 'TS Survey', TSE_HEAD), key = tseKey_(u.sn, tsSn, st.round);
    if (vals_(s).some(function (r) { return String(r[5]) === key; })) return { ok: false, msg: 'You already evaluated this person in this round. Your evaluation cannot be changed.' };
    var avg = Math.round(rt.reduce(function (x, y) { return x + y; }, 0) / rt.length * 100) / 100;
    s.appendRow([uid_(), today_(), st.round, tsSn, a.NAME, key].concat(rt, [avg, problems, good, other, u.sn, u.name]));
    return { ok: true };
  } finally { lock.releaseLock(); }
}
// ---------- COCC evaluation: separate from the Training Staff evaluation ----------
// Who rates the COCC cadets (Platoon Leaders): the Cadet Officers (here, anonymous) and the Training Staff (Training Evaluation, 7th and 14th TD). The Admin Officer and the Tactical Officer see the results.
var COC_HEAD = ['ID', 'DATE', 'ROUND', 'COCC SN', 'COCC CADET', 'KEY'].concat(EVAL_CRIT, ['AVERAGE', 'PROBLEMS OBSERVED', 'GOOD OBSERVATIONS', 'OTHER COMMENTS', 'RATER SN', 'RATER NAME']);
function cocList_(ss) { var L = []; cadets_(ss, false).forEach(function (r) { if (isCocc_(r)) L.push({ sn: String(r['STUDENT NUMBER']).toUpperCase(), name: r.NAME, lead: r['COCC LEADS'] || '' }); }); return L.sort(function (a, b) { return a.name < b.name ? -1 : 1; }); }
function cocEvalInit(token) {
  var w = need_(token), u = w.u; if (u.role !== 'OFFICER') throw new Error('Only Cadet Officers rate the COCC cadets.');
  var st = tseSetup_(w.ss), keys = {}; vals_(sh_(w.ss, 'COCC Survey', COC_HEAD)).forEach(function (r) { keys[String(r[5])] = 1; });
  return { open: st.open, round: st.round, crit: EVAL_CRIT, rub: EVAL_RUB, rate: RATE_TXT, list: cocList_(w.ss).map(function (c) { return { sn: c.sn, name: c.name, lead: c.lead, done: !!keys[tseKey_(u.sn, 'COCC-' + c.sn, st.round)] }; }) };
}
function cocEvalSave(token, sn, ratings, problems, good, other) {
  var w = need_(token), u = w.u; if (u.role !== 'OFFICER') return { ok: false, msg: 'Only Cadet Officers rate the COCC cadets.' };
  var st = tseSetup_(w.ss); if (!st.open) return { ok: false, msg: 'The evaluation is closed right now. The Admin opens it for each round.' };
  sn = String(sn || '').toUpperCase(); var c = cocList_(w.ss).filter(function (x) { return x.sn === sn; })[0]; if (!c) return { ok: false, msg: 'Choose a COCC cadet.' };
  if (!ratings || ratings.length !== EVAL_CRIT.length) return { ok: false, msg: 'Rate every item from 1 to 5.' };
  var rt = ratings.map(Number); for (var i = 0; i < rt.length; i++) if (!(rt[i] >= 1 && rt[i] <= 5)) return { ok: false, msg: 'Rate every item from 1 to 5.' };
  var tx = function (v) { return String(v || '').trim().slice(0, 600); }; problems = tx(problems); good = tx(good); other = tx(other); if (problems.length < 5 && good.length < 5) return { ok: false, msg: 'Write your details: what problems you observed or what was good (at least one box).' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = sh_(w.ss, 'COCC Survey', COC_HEAD), key = tseKey_(u.sn, 'COCC-' + sn, st.round);
    if (vals_(s).some(function (r) { return String(r[5]) === key; })) return { ok: false, msg: 'You already rated this cadet in this round. It cannot be changed.' };
    s.appendRow([uid_(), today_(), st.round, sn, c.name, key].concat(rt, [Math.round(rt.reduce(function (x, y) { return x + y; }, 0) / rt.length * 100) / 100, problems, good, other, u.sn, u.name])); return { ok: true };
  } finally { lock.releaseLock(); }
}
// Admin Officer and Tactical Officer: the ratings of the Cadet Officers (averages, comments in random order) and the ratings of the Training Staff
function cocEvalResults(token) {
  var w = adminOnly_(token), st = tseSetup_(w.ss), by = {}, offs = officers_(w.ss).length;
  objs_(sh_(w.ss, 'COCC Survey', COC_HEAD), COC_HEAD).forEach(function (r) { var k = r['COCC SN'] + '|' + r.ROUND, o = by[k] = by[k] || { sn: r['COCC SN'], name: r['COCC CADET'], round: r.ROUND, n: 0, sum: EVAL_CRIT.map(function () { return 0; }), comments: [] }; o.n++; (o.raters = o.raters || []).push({ sn: r['RATER SN'] || '', name: r['RATER NAME'] || '' }); EVAL_CRIT.forEach(function (c, i) { o.sum[i] += Number(r[c]) || 0; }); ['PROBLEMS OBSERVED', 'GOOD OBSERVATIONS', 'OTHER COMMENTS'].forEach(function (f, fi) { if (r[f]) o.comments.push(['Problems: ', 'Good: ', 'Other: '][fi] + String(r[f])); }); });
  var byOff = Object.keys(by).map(function (k) { var o = by[k], avg = o.sum.map(function (x) { return Math.round(x / o.n * 100) / 100; }); return { sn: o.sn, name: o.name, round: o.round, n: o.n, avg: avg, overall: Math.round(avg.reduce(function (x, y) { return x + y; }, 0) / avg.length * 100) / 100, comments: o.comments.slice().sort(function () { return Math.random() - 0.5; }), raters: adminTac_(w.u) ? (o.raters || []).filter(function (q) { return q.sn || q.name; }) : [] }; }).sort(function (a, b) { return a.round < b.round ? 1 : a.round > b.round ? -1 : a.name < b.name ? -1 : 1; });
  var coc = {}; cocList_(w.ss).forEach(function (c) { coc[c.sn] = 1; });
  var byTs = objs_(sh_(w.ss, 'Evaluations', EVAL_HEAD), EVAL_HEAD).map(function (r) { return evalOut_(r, false); }).filter(function (e) { return coc[String(e.sn).toUpperCase()]; }).sort(function (a, b) { return a.td - b.td; });
  return { open: st.open, round: st.round, crit: EVAL_CRIT, rub: EVAL_RUB, officers: offs, byOfficers: byOff, byStaff: byTs, cocc: cocList_(w.ss).length };
}
// Grades and rates board: the Cadet Officers or the COCC cadets (Platoon Leaders) in one table (attendance per TD, rate, grade, merits). Training Team.
function gradeBoard(token, kind) {
  var w = staffOnly_(token), ss = w.ss, c = ctx_(ss), held = 0, tdHeld = [], i, list;
  kind = kind === 'COCC' ? 'COCC' : 'OFFICER';
  list = kind === 'COCC' ? cocList_(ss).map(function (x) { return { sn: x.sn, name: x.name, unit: x.lead ? 'leads ' + x.lead : 'COCC' }; }) : officers_(ss).map(function (r) { return { sn: String(r['STUDENT NUMBER']).toUpperCase(), name: r.NAME, unit: offUnit_(r) }; });
  var rows = list.map(function (p) {
    var a = c.att[p.sn] || c.att[p.sn.toLowerCase()] || [], g = calc_(c, p.sn), pr = 0, la = 0, ab = 0, ex = 0, mer = 0, dem = 0, mkc = 0;
    for (i = 0; i < 15; i++) { var x = a[i] || ''; if (x === 'P') pr++; else if (x === 'M') { pr++; mkc++; } else if (x === 'L') { pr++; la++; } else if (x === 'A') ab++; else if (x === 'E') ex++; }
    (c.apt[p.sn] || []).forEach(function (e) { if (e.type === 'MERIT') mer += e.pts; else dem += e.pts; });
    var held = pr + ab; return { sn: p.sn, name: p.name, unit: p.unit, marks: a.slice(0, 15), present: pr, late: la, absent: ab, makeup: mkc, excused: ex, rate: held ? r2_(pr / held * 100) : null, merits: mer, demerits: dem, terms: g.terms.map(function (t) { return t.done ? t.grade : null; }), finalGrade: g.finalReady ? g.finalGrade : null, remark: g.dropped ? 'DROPPED' : g.remark, apt: g.terms[2].aptRaw };
  });
  var tds = c.tds.slice(0, 15), used = []; for (i = 0; i < 15; i++) { var any = false; rows.forEach(function (r) { if (r.marks[i] === 'P' || r.marks[i] === 'L' || r.marks[i] === 'A' || r.marks[i] === 'M') any = true; }); used.push(any || (!!tds[i] && tds[i] <= c.today)); }
  var rr = rows.filter(function (r) { return r.rate !== null; });
  return { kind: kind, rows: rows.sort(function (a, b) { return a.name < b.name ? -1 : 1; }), used: used, dates: tds, avgRate: rr.length ? r2_(rr.reduce(function (x, y) { return x + y.rate; }, 0) / rr.length) : null, terms: TERMS };
}
function svRates_(groups) {
  var vals = [], avgs = [];
  for (var g = 0; g < groups.length; g++) { var arr = (groups[g][0] || []).map(Number); if (arr.length !== groups[g][1].length) return null; for (var i = 0; i < arr.length; i++) if (!(arr[i] >= 1 && arr[i] <= 5)) return null; vals = vals.concat(arr); avgs.push(Math.round(arr.reduce(function (x, y) { return x + y; }, 0) / arr.length * 100) / 100); }
  return { vals: vals, avgs: avgs };
}
function svSave_(token, sheetName, head, kind, groups, problems, good, other) {
  var w = need_(token), u = w.u; if (u.role !== 'OFFICER') return { ok: false, msg: 'Only Cadet Officers answer the survey.' };
  var st = tseSetup_(w.ss); if (!st.open) return { ok: false, msg: 'The survey is closed right now. The Admin opens it for each round.' };
  var rr = svRates_(groups); if (!rr) return { ok: false, msg: 'Rate every item from 1 to 5.' };
  var tx = function (v) { return String(v || '').trim().slice(0, 600); }; problems = tx(problems); good = tx(good); other = tx(other);
  if (problems.length < 5 && good.length < 5) return { ok: false, msg: 'Write your details: what problems you observed or what was good (at least one box).' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = sh_(w.ss, sheetName, head), key = tseKey_(u.sn, kind, st.round);
    if (vals_(s).some(function (r) { return String(r[3]) === key; })) return { ok: false, msg: 'You already answered this survey in this round. It cannot be changed.' };
    s.appendRow([uid_(), today_(), st.round, key].concat(rr.vals, rr.avgs, [problems, good, other, u.sn, u.name])); return { ok: true };
  } finally { lock.releaseLock(); }
}
// Survey 1: the Commandant (the Admin Officer and the Tactical Officer see the answers and who answered)
function cmdSave(token, a, problems, good, other) { return svSave_(token, 'Commandant Survey', CM_HEAD, 'COMMANDANT', [[a, SV_A]], problems, good, other); }
function ascSave(token, a, problems, good, other) { return svSave_(token, 'Asst Commandant Survey', CM_HEAD, 'ASCOM', [[a, SV_A]], problems, good, other); }
// Survey 2: Training Staff and Faculty (B) and the Unit (C). Each Training Staff also has his or her own evaluation (tsEvalSave).
function surveySave(token, b, cc, problems, good, other) { return svSave_(token, 'Unit Survey', SV_HEAD, 'SURVEY', [[b, SV_B], [cc, SV_C]], problems, good, other); }
function svCm_(r, o) { SV_CM.forEach(function (f, fi) { if (r[f]) o.cm.push(['Problems: ', 'Good: ', 'Other: '][fi] + String(r[f])); }); }
// Admin Officer and Tactical Officer: results of the Commandant survey and of the Training Staff and Unit survey (averages per item, comments in random order, and who answered)
function surveyResults(token) {
  var w = adminTacOnly_(token), av = function (a, n) { return a.map(function (x) { return Math.round(x / n * 100) / 100; }); }, mean = function (a) { return a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length * 100) / 100 : 0; }, shuf = function (a) { return a.slice().sort(function () { return Math.random() - 0.5; }); };
  var cmdBy = {}, unitBy = {}, ascBy = {};
  objs_(sh_(w.ss, 'Asst Commandant Survey', CM_HEAD), CM_HEAD).forEach(function (r) { var o = ascBy[r.ROUND] = ascBy[r.ROUND] || { round: r.ROUND, n: 0, sA: SV_A.map(function () { return 0; }), cm: [] }; o.n++; (o.rt = o.rt || []).push({ sn: r['RATER SN'] || '', name: r['RATER NAME'] || '' }); SV_A.forEach(function (q, qi) { o.sA[qi] += Number(r['A' + (qi + 1)]) || 0; }); svCm_(r, o); });
  objs_(sh_(w.ss, 'Commandant Survey', CM_HEAD), CM_HEAD).forEach(function (r) { var o = cmdBy[r.ROUND] = cmdBy[r.ROUND] || { round: r.ROUND, n: 0, sA: SV_A.map(function () { return 0; }), cm: [] }; o.n++; (o.rt = o.rt || []).push({ sn: r['RATER SN'] || '', name: r['RATER NAME'] || '' }); SV_A.forEach(function (x, i) { o.sA[i] += Number(r['A' + (i + 1)]) || 0; }); svCm_(r, o); });
  objs_(sh_(w.ss, 'Unit Survey', SV_HEAD), SV_HEAD).forEach(function (r) { var o = unitBy[r.ROUND] = unitBy[r.ROUND] || { round: r.ROUND, n: 0, sB: SV_B.map(function () { return 0; }), sC: SV_C.map(function () { return 0; }), cm: [] }; o.n++; (o.rt = o.rt || []).push({ sn: r['RATER SN'] || '', name: r['RATER NAME'] || '' }); SV_B.forEach(function (x, i) { o.sB[i] += Number(r['B' + (i + 1)]) || 0; }); SV_C.forEach(function (x, i) { o.sC[i] += Number(r['C' + (i + 1)]) || 0; }); svCm_(r, o); });
  return { A: SV_A, B: SV_B, C: SV_C,
    cmd: Object.keys(cmdBy).map(function (k) { var o = cmdBy[k], a = av(o.sA, o.n); return { round: o.round, n: o.n, a: a, ma: mean(a), comments: shuf(o.cm), raters: adminTac_(w.u) ? (o.rt || []).filter(function (q) { return q.sn || q.name; }) : [] }; }),
    asc: Object.keys(ascBy).map(function (k) { var o = ascBy[k], a = av(o.sA, o.n); return { round: o.round, n: o.n, a: a, ma: mean(a), comments: shuf(o.cm), raters: adminTac_(w.u) ? (o.rt || []).filter(function (q) { return q.sn || q.name; }) : [] }; }),
    list: Object.keys(unitBy).map(function (k) { var o = unitBy[k], b = av(o.sB, o.n), cc = av(o.sC, o.n); return { round: o.round, n: o.n, b: b, c: cc, mb: mean(b), mc: mean(cc), comments: shuf(o.cm), raters: adminTac_(w.u) ? (o.rt || []).filter(function (q) { return q.sn || q.name; }) : [] }; }) };
}
// Admin: open / close the evaluation and name the round (example: "Midterm evaluation")
function tsEvalSetup(token, open, round) {
  var w = adminOnly_(token), s = sh_(w.ss, 'TS Eval Setup', TSE_SETUP); round = String(round || '').trim().slice(0, 40); if (open && !round) return { ok: false, msg: 'Type the name of the round (example: Midterm evaluation).' };
  var v = vals_(s), set = function (k, val) { var f = false; v.forEach(function (r, i) { if (r[0] === k) { s.getRange(i + 2, 2).setValue(val); f = true; } }); if (!f) s.appendRow([k, val]); };
  if (round) set('ROUND', round); set('OPEN', open ? 'YES' : 'NO'); log_(w.ss, 'EVALUATION', w.u.name, 'Evaluation of the Training Staff ' + (open ? 'opened: ' : 'closed: ') + (round || tseSetup_(w.ss).round)); return { ok: true };
}
// Admin only: averages per Training Staff and the comments (without any name of the evaluator, in random order)
function tsEvalResults(token) {
  var w = adminOnly_(token), st = tseSetup_(w.ss), rows = objs_(sh_(w.ss, 'TS Survey', TSE_HEAD), TSE_HEAD), by = {}, rounds = {};
  rows.forEach(function (r) { rounds[r.ROUND] = 1; var k = r['TRAINING STAFF SN'] + '|' + r.ROUND; (by[k] = by[k] || { sn: r['TRAINING STAFF SN'], name: r['TRAINING STAFF'], round: r.ROUND, n: 0, sum: TSE_CRIT.map(function () { return 0; }), comments: [] }); var o = by[k]; o.n++; (o.raters = o.raters || []).push({ sn: r['RATER SN'] || '', name: r['RATER NAME'] || '' }); TSE_CRIT.forEach(function (c, i) { o.sum[i] += Number(r[c]) || 0; }); ['PROBLEMS OBSERVED', 'GOOD OBSERVATIONS', 'OTHER COMMENTS'].forEach(function (f, fi) { if (r[f]) o.comments.push(['Problems: ', 'Good: ', 'Other: '][fi] + String(r[f])); }); });
  var out = Object.keys(by).map(function (k) { var o = by[k], avg = o.sum.map(function (x) { return Math.round(x / o.n * 100) / 100; }); var cm = o.comments.slice().sort(function () { return Math.random() - 0.5; }); return { sn: o.sn, name: o.name, round: o.round, n: o.n, avg: avg, overall: Math.round(avg.reduce(function (x, y) { return x + y; }, 0) / avg.length * 100) / 100, comments: cm, raters: adminTac_(w.u) ? (o.raters || []).filter(function (q) { return q.sn || q.name; }) : [] }; }).sort(function (a, b) { return a.round < b.round ? 1 : a.round > b.round ? -1 : a.name < b.name ? -1 : 1; });
  var offs = officers_(w.ss).length, pm = {}; tseStaff_(w.ss).forEach(function (a) { pm[String(a.USERNAME).toUpperCase()] = a._pos; }); out.forEach(function (o) { o.pos = pm[String(o.sn).toUpperCase()] || 'Training Staff'; });
  return { open: st.open, round: st.round, crit: TSE_CRIT, rub: TSE_RUB, officers: offs, list: out, rounds: Object.keys(rounds) };
}
// A Training Staff member (not the Admin / Tactical, who see the full results): his or her OWN running average only. No comments, no names, no rounds with a single rater shown separately.
// A COCC cadet: his or her OWN running average from the Cadet Officers (COCC Survey). No names, no comments.
function myCoccPeer(token) {
  var w = who_(token), u = w.u; if (u.role !== 'CADET' || !isCocc_(u)) throw new Error('COCC cadets only.');
  var me = String(u.sn).toUpperCase(), rows = objs_(sh_(w.ss, 'COCC Survey', COC_HEAD), COC_HEAD).filter(function (r) { return String(r['COCC SN']).toUpperCase() === me; }), n = rows.length, byR = {}, sum = EVAL_CRIT.map(function () { return 0; });
  rows.forEach(function (r) { EVAL_CRIT.forEach(function (c, i) { sum[i] += Number(r[c]) || 0; }); var o = byR[r.ROUND] = byR[r.ROUND] || { n: 0, t: 0 }; o.n++; o.t += Number(r.AVERAGE) || 0; });
  var avg = sum.map(function (x) { return n ? r2_(x / n) : null; });
  return { crit: EVAL_CRIT, n: n, avg: avg, overall: n ? r2_(avg.reduce(function (a, b) { return a + b; }, 0) / avg.length) : null, rounds: Object.keys(byR).map(function (k) { return { round: k, n: byR[k].n, overall: r2_(byR[k].t / byR[k].n) }; }) };
}
function myStaffEval(token) {
  var w = need_(token), u = w.u, me = String(u.sn || u.username || '').toUpperCase(); if (!u.staff) throw new Error('Training Staff only.');
  var rows = objs_(sh_(w.ss, 'TS Survey', TSE_HEAD), TSE_HEAD).filter(function (r) { return String(r['TRAINING STAFF SN']).toUpperCase() === me; }), n = rows.length, byR = {};
  var sum = TSE_CRIT.map(function () { return 0; }); rows.forEach(function (r) { TSE_CRIT.forEach(function (c, i) { sum[i] += Number(r[c]) || 0; }); var o = byR[r.ROUND] = byR[r.ROUND] || { round: r.ROUND, n: 0, t: 0 }; o.n++; o.t += Number(r.AVERAGE) || 0; });
  var avg = sum.map(function (x) { return n ? r2_(x / n) : null; });
  return { crit: TSE_CRIT, n: n, avg: avg, overall: n ? r2_(avg.reduce(function (a, b) { return a + b; }, 0) / avg.length) : null, rounds: Object.keys(byR).map(function (k) { return { round: k, n: byR[k].n, overall: r2_(byR[k].t / byR[k].n) }; }),
    comments: rows.filter(function (r) { return r['PROBLEMS OBSERVED'] || r['GOOD OBSERVATIONS'] || r['OTHER COMMENTS']; }).map(function (r) { return { round: r.ROUND, problems: String(r['PROBLEMS OBSERVED'] || ''), good: String(r['GOOD OBSERVATIONS'] || ''), other: String(r['OTHER COMMENTS'] || '') }; }).sort(function (x, y) { return x.round < y.round ? -1 : x.round > y.round ? 1 : (x.problems + x.good) < (y.problems + y.good) ? -1 : 1; }) };   // anonymous: no rater name, ordered by text so the order does not show who wrote it
}
function evalOut_(r, forOfficer) {
  var o = { id: r.ID, sn: r['OFFICER SN'], name: r['OFFICER NAME'], td: Number(r.TD), ratings: EVAL_CRIT.map(function (c) { return Number(r[c]) || 0; }), avg: Number(r.AVERAGE) || 0, remarks: r.REMARKS, show: true, by: forOfficer ? '' : r.BY, on: forOfficer ? String(r.UPDATED || '').slice(0, 10) : r.UPDATED, improve: r['NEEDS IMPROVEMENT'] || '', strengths: r.STRENGTHS || '', coc: String(r['OFFICER SN']).indexOf(STAFF_PREFIX) !== 0 };
  o.rec = r.RECOMMENDATION || ''; return o; // the officer sees the ratings, the comments and the recommendation, never who evaluated
}
function evalList(token) {
  var w = who_(token), u = w.u, all = objs_(sh_(w.ss, 'Evaluations', EVAL_HEAD), EVAL_HEAD); // Training Staff / Admin: all. A Cadet Officer or a COCC cadet (Platoon Leader): only the ones shown to him or her.
  if (u.role === 'CADET' && isCocc_(u)) return all.filter(function (r) { return String(r['OFFICER SN']).toUpperCase() === u.sn.toUpperCase() && true; }).map(function (r) { return evalOut_(r, true); });
  if (!isStaff_(u) || !u.approved) throw new Error('Not allowed.');
  if (!u.staff) { if (u.role !== 'OFFICER') throw new Error('Not allowed.'); return all.filter(function (r) { return String(r['OFFICER SN']).toUpperCase() === u.sn ; }).map(function (r) { return evalOut_(r, true); }); }
  var seeBy = adminTac_(u); return all.map(function (r) { var o = evalOut_(r, false); if (!seeBy) o.by = ''; return o; });
}
// Who can be evaluated: the approved Cadet Officers and the COCC cadets (Platoon Leaders).
function myEvals(token) { if (who_(token).u.staff) return { evals: [], evRun: null, crit: EVAL_CRIT, rub: EVAL_RUB }; var L = evalList(token); return { evals: L, evRun: evRun_(L), crit: EVAL_CRIT, rub: EVAL_RUB }; } // officers and COCC cadets (Platoon Leaders): their own evaluations, shown automatically
function evalSubjects_(ss) {
  var L = officers_(ss).map(function (r) { return { sn: r['STUDENT NUMBER'], NAME: r.NAME, unit: offUnit_(r), kind: 'OFFICER' }; });
  cadets_(ss, false).forEach(function (r) { if (isCocc_(r)) L.push({ sn: r['STUDENT NUMBER'], NAME: r.NAME, unit: 'COCC' + (r['COCC LEADS'] ? ' - leads ' + r['COCC LEADS'] : ''), kind: 'COCC' }); });
  return L;
}
function evalSubjects(token) { var w = staffOnly_(token); return evalSubjects_(w.ss).map(function (x) { return { sn: x.sn, name: x.NAME, unit: x.unit, kind: x.kind }; }); }
function evalSave(token, sn, td, ratings, remarks, rec, show, improve, strengths) {
  var w = staffOnly_(token); sn = String(sn || '').toUpperCase(); td = Number(td);
  if (td !== 7 && td !== 14) return { ok: false, msg: 'Evaluations are done at the 7th and 14th TD.' };
  var of = evalSubjects_(w.ss).filter(function (r) { return String(r.sn).toUpperCase() === sn; })[0]; if (!of) return { ok: false, msg: 'Choose an approved Cadet Officer or a COCC cadet.' }; of.NAME = of.NAME;
  if (!ratings || ratings.length !== EVAL_CRIT.length) return { ok: false, msg: 'Rate every item.' };
  var rt = ratings.map(Number); if (rt.some(function (x) { return !(x >= 1 && x <= 5); })) return { ok: false, msg: 'Rate every item from 1 to 5.' };
  remarks = String(remarks || '').trim().slice(0, 1000); rec = String(rec || '').trim().slice(0, 1000); if (remarks.length < 3 || String(improve || '').trim().length < 3 || String(strengths || '').trim().length < 3) return { ok: false, msg: 'Write the details too: the strengths (what went well), what needs to improve, and your remarks (write None if there is nothing).' }; var avg = r2_(rt.reduce(function (a, b) { return a + b; }, 0) / rt.length);
  var s = sh_(w.ss, 'Evaluations', EVAL_HEAD), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ex = objs_(s, EVAL_HEAD).filter(function (x) { return String(x['OFFICER SN']).toUpperCase() === sn && Number(x.TD) === td; })[0];
    improve = String(improve || '').trim().slice(0, 1000); var vm = { 'ID': ex ? ex.ID : uid_(), 'TIMESTAMP': stamp_(), 'OFFICER SN': sn, 'OFFICER NAME': of.NAME, 'TD': td, 'AVERAGE': avg, 'REMARKS': remarks, 'RECOMMENDATION': rec, 'SHOW TO OFFICER': 'YES', 'BY': byTag_(w.u), 'UPDATED': stamp_(), 'NEEDS IMPROVEMENT': improve, 'STRENGTHS': String(strengths || '').trim().slice(0, 1000) }; EVAL_CRIT.forEach(function (n, i) { vm[n] = rt[i]; }); var row = EVAL_HEAD.map(function (h) { return vm[h] == null ? '' : vm[h]; });
    if (ex) s.getRange(ex._row, 1, 1, EVAL_HEAD.length).setValues([row]); else s.appendRow(row);
    log_(w.ss, 'EVALUATION', w.u.name, 'TD ' + td + ': ' + of.NAME + ' avg ' + avg); notify_(w.ss, sn, 'EVAL', 'You have a new evaluation', 'TD ' + td + ': open My Evaluation to see your ratings, comments and recommendation.', 'mt'); return { ok: true };
  } finally { lock.releaseLock(); }
}

// What a Cadet Officer sees on "My Tasks": tasks, evaluations allowed to be shown, own attendance, own QR.
function officerHome(token) {
  var w = need_(token), u = w.u; if (u.role !== 'OFFICER') throw new Error('Cadet Officers only.');
  var att = []; vals_(officerAtt_(w.ss)).forEach(function (r) { if (String(r[1]).toUpperCase() === u.sn) att.push({ td: Number(r[0]), status: r[4], reason: String(r[8] || '') }); });
  var c = ctx_(w.ss), g = calc_(c, u.sn), apt = (c.apt[u.sn] || []).slice().sort(function (a, b) { return a.td - b.td; }).map(function (x) { return { td: x.td, type: x.type, entry: x.entry, pts: x.pts }; });
  return { cmd: canRelay_(u), tasks: taskList(token), evals: evalList(token), evRun: evRun_(evalList(token)), att: att.sort(function (a, b) { return a.td - b.td; }), qr: QRURL + encodeURIComponent(u.sn), crit: EVAL_CRIT, rub: EVAL_RUB,
    abs: g.abs, penalty: ABS_PENALTY, terms: g.terms.map(function (t) { return t.done ? t : { name: t.name, done: false, present: t.present, absent: t.absent }; }), finalReady: g.finalReady, finalGrade: g.finalReady ? g.finalGrade : null, remark: g.remark, apt: apt, chain: (function () { try { return myChain(token); } catch (e) { return []; } })(), special: (function () { try { return specMine_(w.ss, u.sn); } catch (e) { return []; } })() };
}
// Consolidated performance per Cadet Officer (Training Staff "Cadet Officer Reports" and Admin "Officer Monitoring").
function officerReport(token) {
  var w = staffOnly_(token), ss = w.ss, tasks = objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD).map(taskOut_), evs = objs_(sh_(ss, 'Evaluations', EVAL_HEAD), EVAL_HEAD).map(function (r) { return evalOut_(r, false); });
  var att = vals_(officerAtt_(ss)), held = {}; att.forEach(function (r) { held[Number(r[0])] = 1; }); var nHeld = Object.keys(held).length;
  var kLec = {}; objs_(sh_(ss, 'Lectures', LEC_HEAD), LEC_HEAD).forEach(function (r) { if (r.STATUS !== 'CANCELLED') kLec[r.ID] = r; });
  var kHas = {}; vals_(sh_(ss, 'Lecture Attendance', LECA_HEAD)).forEach(function (a) { var l = kLec[a[0]]; if (a[5] !== 'P' || !l) return; var k = String(a[1]).toUpperCase(), o = kHas[k] = kHas[k] || {}; o[knTopic_(l.TOPIC)] = l.TOPIC; });
  var list = officers_(ss).map(function (r) {
    var sn = String(r['STUDENT NUMBER']).toUpperCase(), kn = Object.keys(kHas[sn] || {}).map(function (k) { return kHas[sn][k]; }).sort(), my = tasks.filter(function (t) { return String(t.sn).toUpperCase() === sn; }), c = { total: my.length, verified: 0, submitted: 0, pending: 0, overdue: 0, onTime: 0, late: 0 };
    my.forEach(function (t) { if (t.status === 'VERIFIED') c.verified++; else if (t.status === 'SUBMITTED') c.submitted++; else { c.pending++; if (t.overdue) c.overdue++; } if (t.status === 'VERIFIED' || t.status === 'SUBMITTED') { if (t.lateDays > 0) c.late++; else c.onTime++; } });
    var a = { P: 0, L: 0, A: 0, E: 0 }, marks = []; att.forEach(function (x) { if (String(x[1]).toUpperCase() === sn) { a[x[4]] = (a[x[4]] || 0) + 1; marks.push({ td: Number(x[0]), status: x[4] }); } });
    var attended = a.P + a.L, absent = nHeld - attended - a.E;
    return { sn: r['STUDENT NUMBER'], name: r.NAME, cls: r.CLS, unit: offUnit_(r), knowledge: kn, tasks: c, taskList: my, attHeld: nHeld, attended: attended, late: a.L, excused: a.E, absent: Math.max(0, absent), attPct: nHeld - a.E > 0 ? r2_(attended / (nHeld - a.E) * 100) : null, marks: marks.sort(function (x, y) { return x.td - y.td; }), evals: evs.filter(function (e) { return String(e.sn).toUpperCase() === sn; }).sort(function (x, y) { return x.td - y.td; }) };
  });
  return { crit: EVAL_CRIT, rub: EVAL_RUB, officers: list, tasksTotal: tasks.length, overdue: tasks.filter(function (t) { return t.overdue; }).length };
}
function monPeople_(ss, kind) {
  kind = String(kind || 'OFFICER').toUpperCase();
  if (kind === 'STAFF') return staffPeople_(ss);
  if (kind === 'COCC') return cadets_(ss, false).filter(function (r) { return isCocc_(r) && String(r.STATUS || 'ACTIVE').toUpperCase() !== 'DROPPED'; });
  return officers_(ss);
}
function monCount_(L) { var c = { total: L.length, done: 0, waiting: 0, pending: 0, overdue: 0, late: 0 }; L.forEach(function (t) { if (t.status === 'VERIFIED') c.done++; else if (t.status === 'SUBMITTED') c.waiting++; else { c.pending++; if (t.overdue) c.overdue++; } if ((t.status === 'VERIFIED' || t.status === 'SUBMITTED') && t.lateDays > 0) c.late++; }); return c; }
function staffMonList(token, kind) {
  var w = staffOnly_(token), ss = w.ss, k = String(kind || 'OFFICER').toUpperCase(), rows = objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD).map(taskOut_);
  return monPeople_(ss, k).map(function (r) {
    var sn = String(r['STUDENT NUMBER']).toUpperCase(), my = rows.filter(function (t) { return String(t.sn).toUpperCase() === sn; });
    return { sn: r['STUDENT NUMBER'], name: r.NAME, unit: k === 'STAFF' ? (r.POSITION || 'Training Staff') : k === 'COCC' ? 'COCC' + (r['COCC LEADS'] ? ' leads ' + r['COCC LEADS'] : '') : (r.CLS === '1ST' ? (r.POSITION || '1st Class') + ' | 1st Class' : offUnit_(r) + ' | 2nd Class'), tasks: monCount_(my) };
  }).sort(function (a, b) { return a.name < b.name ? -1 : 1; });
}
function staffProfile(token, kind, raw) {
  var w = staffOnly_(token), ss = w.ss, k = String(kind || 'OFFICER').toUpperCase(), sn = String(raw || '').toUpperCase().trim();
  var p = monPeople_(ss, k).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === sn; })[0]; if (!p) return { ok: false, msg: 'Person not found.' };
  var c = ctx_(ss), o = { ok: true, kind: k, sn: sn, name: p.NAME, tds: c.tds, position: p.POSITION || '', unit: k === 'STAFF' ? (p.POSITION || 'Training Staff') : k === 'COCC' ? 'COCC' : offUnit_(p) };
  var rows = objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD), idx = {}; rows.forEach(function (r) { idx[r.ID] = r; });
  var out = function (r) { var t = taskOut_(r), P = idx[r['PARENT ID']]; t.parentTitle = P ? P.TITLE : ''; t.parentBy = P ? P['ASSIGNED BY'] : ''; return t; };
  var mine = rows.filter(function (r) { return String(r['OFFICER SN']).toUpperCase() === sn; }).map(out), gave = rows.filter(function (r) { return String(r['ASSIGNED BY SN']).toUpperCase() === sn && r['PARENT ID']; }).map(out);
  o.tasks = { c: monCount_(mine), list: mine.reverse().slice(0, 80) }; o.reassigned = { c: monCount_(gave), list: gave.reverse().slice(0, 80) };
  var att = [];
  if (k === 'OFFICER') vals_(officerAtt_(ss)).forEach(function (r) { if (String(r[1]).toUpperCase() === sn) att.push({ td: Number(r[0]), status: String(r[4]), reason: String(r[8] || '') }); });
  else if (k === 'STAFF') vals_(staffAtt_(ss)).forEach(function (r) { if (String(r[1]).toUpperCase() === sn) att.push({ td: Number(r[0]), status: String(r[4]), reason: String(r[8] || '') }); });
  else (c.att[sn] || []).forEach(function (code, i) { if (code && code !== 'X') att.push({ td: i + 1, status: code }); });
  o.att = att.sort(function (a, b) { return a.td - b.td; });
  if (k !== 'STAFF') {
    var g = calc_(c, sn); o.abs = g.abs; o.penalty = ABS_PENALTY; o.terms = g.terms; o.finalReady = g.finalReady; o.finalGrade = g.finalGrade; o.remark = g.remark; o.dropped = g.dropped; o.warned = g.warned;
    o.apt = (c.apt[sn] || []).slice().sort(function (a, b) { return a.td - b.td; }).map(function (x) { return { td: x.td, type: x.type, entry: x.entry, pts: x.pts }; });
  }
  var rp = repRows_(ss).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === sn; }).sort(function (a, b) { return String(b.DATE) < String(a.DATE) ? -1 : 1; });
  var mins = {}; try { mins = repMinutes_(ss, c, true); } catch (e) { mins = { term: {}, week: {} }; }
  o.rep = { hours: (mins.term[sn] || [0, 0, 0]).map(function (m) { return r2_(m / 60); }), week: r2_((mins.week[sn] || 0) / 60), rows: rp.slice(0, 40).map(function (r) { return { date: String(r.DATE).slice(0, 10), tin: r['TIME IN'], tout: r['TIME OUT'], min: Number(r.MINUTES) || 0, activity: r.ACTIVITY, status: r.STATUS, approved: r['APPROVED BY'] ? true : false }; }) };
  return o;
}
var HOL_HEAD = ['DATE', 'NAME', 'TYPE', 'ADDED BY', 'ADDED ON'];
function easter_(y) { var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return Date.UTC(y, mo - 1, da); }
var HOL_LIST = [['2026-12-08', 'Feast of the Immaculate Conception of Mary', 'Special non-working day'], ['2026-12-24', 'Christmas Eve', 'Special non-working day'], ['2026-12-25', 'Christmas Day', 'Regular holiday'], ['2026-12-30', 'Rizal Day', 'Regular holiday'], ['2026-12-31', 'Last Day of the Year', 'Special non-working day'],
  ['2027-01-01', "New Year's Day", 'Regular holiday'], ['2027-02-06', 'Chinese New Year', 'Special non-working day'], ['2027-02-25', 'EDSA People Power Revolution Anniversary', 'Special working day'], ['2027-03-10', "Eid'l Fitr (tentative: date to be proclaimed)", 'Regular holiday'], ['2027-03-25', 'Maundy Thursday', 'Regular holiday'], ['2027-03-26', 'Good Friday', 'Regular holiday'], ['2027-03-27', 'Black Saturday', 'Special non-working day'],
  ['2027-04-09', 'Araw ng Kagitingan', 'Regular holiday'], ['2027-05-01', 'Labor Day', 'Regular holiday'], ['2027-05-17', "Eid'l Adha (tentative: date to be proclaimed)", 'Regular holiday'], ['2027-06-12', 'Independence Day', 'Regular holiday']];
function holidaysOf_() { return HOL_LIST.map(function (h) { return { date: h[0], name: h[1], type: h[2] }; }); }
function calendarInfo(token) {
  var w = who_(token), ss = w.ss, u = w.u, t = today_(), hol = holidaysOf_();
  try { var hs = sh_(ss, 'Holidays', HOL_HEAD); fixHead_(hs, HOL_HEAD); objs_(hs, HOL_HEAD).forEach(function (r) { var d = dobNorm_(r.DATE); if (d && r.NAME) hol.push({ date: d, name: String(r.NAME), type: String(r.TYPE || 'School holiday'), custom: true }); }); } catch (e) {}
  var eidSet = hol.some(function (h) { return h.custom && /eid/i.test(h.name); }); if (eidSet) hol = hol.filter(function (h) { return h.custom || h.name.indexOf('tentative') < 0; });
  hol = hol.filter(function (h) { return h.date.slice(0, 7) >= t.slice(0, 7) && h.date <= '2027-06-30'; }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
  if (u.pend) return { today: t, holidays: hol, birthdaysToday: [], birthdays: [], full: false, canEdit: false };
  var seen = {}, B = [], isAdm = !!u.admin, full = u.staff || u.role === 'OFFICER', md = t.slice(5), mm = t.slice(5, 7), nx = ('0' + ((+mm % 12) + 1)).slice(-2);
  var people = objs_(ss.getSheetByName('AER'), AH).concat(objs_(pers_(ss), AH));
  people.forEach(function (r) {
    if (r['DROP TYPE'] || String(r.STATUS || '').toUpperCase() === 'DROPPED') return; var d = dobNorm_(r.DOB); if (!d) return; var k = String(r['STUDENT NUMBER']).toUpperCase(); if (seen[k]) return; seen[k] = 1;
    var m = d.slice(5, 7); if (m !== mm && m !== nx) return; B.push({ name: r.NAME, md: d.slice(5), day: +d.slice(8), month: +m, unit: r.ROLE === 'CADET' ? (r.COMPANY ? r.COMPANY + ' Company' : '') : r.ROLE === 'OFFICER' ? 'Cadet Officer' : 'Training Team', today: d.slice(5) === md, cdt: r.ROLE === 'CADET' }); });
  B.sort(function (a, b) { return (a.month === +mm ? 0 : 1) - (b.month === +mm ? 0 : 1) || a.day - b.day || (a.name < b.name ? -1 : 1); });
  return { today: t, holidays: hol, birthdaysToday: B.filter(function (x) { return x.today; }).map(function (x) { return { name: x.name, cdt: x.cdt }; }), birthdays: full ? B.map(function (x) { return { name: x.name, cdt: x.cdt, md: x.md, unit: x.unit, today: x.today, thisMonth: x.month === +mm }; }) : [], full: !!full, canEdit: isAdm };
}
function holidayAdd(token, date, name, type) {
  var w = need_(token); if (!w.u.admin) return { ok: false, msg: 'Admin only.' }; date = dobNorm_(date); name = String(name || '').trim();
  if (!date) return { ok: false, msg: 'Choose the date.' }; if (!name || name.length > 80) return { ok: false, msg: 'Type the holiday name (80 characters at most).' };
  var s = sh_(w.ss, 'Holidays', HOL_HEAD); fixHead_(s, HOL_HEAD); if (objs_(s, HOL_HEAD).some(function (r) { return dobNorm_(r.DATE) === date && String(r.NAME).toLowerCase() === name.toLowerCase(); })) return { ok: false, msg: 'Already added.' };
  s.getRange(s.getLastRow() + 1, 1, 1, 5).setNumberFormat('@').setValues([[date, name, String(type || 'School holiday').slice(0, 40), w.u.name, stamp_()]]); log_(w.ss, 'HOLIDAY', w.u.name, 'Added holiday: ' + date + ' ' + name); return { ok: true };
}
function holidayDel(token, date, name) {
  var w = need_(token); if (!w.u.admin) return { ok: false, msg: 'Admin only.' }; var s = sh_(w.ss, 'Holidays', HOL_HEAD); fixHead_(s, HOL_HEAD);
  var r = objs_(s, HOL_HEAD).filter(function (x) { return dobNorm_(x.DATE) === dobNorm_(date) && String(x.NAME) === String(name); })[0]; if (!r) return { ok: false, msg: 'Not found.' }; delRow_(s, r._row); log_(w.ss, 'HOLIDAY', w.u.name, 'Removed holiday: ' + date + ' ' + name); return { ok: true };
}

// ---------- Admin control: cadet records, grades and official status, users and roles ----------
// Who may CHANGE cadet records (Manage Cadet Records: edit, drop / reinstate, move to another unit, Military Police): the Admin and the Training Staff whose designation is ADMIN NCO.
// Other Training Staff (Training Staff NCO, Tactical NCO, ...) can still see the rosters but cannot change a cadet's record.
function isAdminNcoPos_(pos) { return /(^|[^A-Z])ADMIN(ISTRATIVE)?[\s.\-]*NCO($|[^A-Z])/.test(String(pos || '').toUpperCase()); }
function adminNco_(u) { return !!u && u.role === 'STAFF' && !!u.approved && isAdminNcoPos_(u.POSITION); }
// Who may print the Cadets Profile, List of Beneficiaries and Roster of Cadets: Admin, Admin NCO, and the Cadet Officers designated Corps Adjutant, Corps Personnel or S1.
function printOk_(u) { return !!u && !!(u.approver || adminNco_(u) || (u.role === 'OFFICER' && u.approved && /(^|[^A-Z0-9])S[- .]?1($|[^A-Z0-9])|CORPS\s+(ADJUTANT|PERSONNEL)/.test(String(u.POSITION || '').toUpperCase()))); }
function printAccess(token) { var w = need_(token); return { ok: true, can: printOk_(w.u) }; }
function adminTac_(u) { return !!(u && u.admin); }   // PNC: the four Admin positions have the same access
// Only the Admin Officer: the other Google Sheets (the back end).
function adminOff_(u) { return !!(u && u.admin); }   // PNC: the four Admin positions have the same access
function adminTacOnly_(token) { var w = need_(token); if (!adminTac_(w.u)) throw new Error('Only the Admin Officer and the Tactical Officer can do this.'); return w; }
function recEditor_(token) { var w = need_(token); if (!w.u.approver && !adminNco_(w.u)) throw new Error('Only the Admin and the Admin NCO can change cadet records.'); return w; }
function recOnly_(token) { var w = need_(token); if (!w.u.approver && !adminNco_(w.u) && !corpsLead_(w.u)) throw new Error('Admin, Admin NCO and the Corps Commander / Executive Officer / Corps Personnel (Adjutant) / S1 only.'); return w; }   // Manage Cadet Records
function adminOnly_(token) { var w = need_(token); if (!w.u.approver) throw new Error('Admin only.'); return w; }
var REC_FIELDS = ['COURSE', 'CONTACT NR', 'HOME ADDRESS', 'B TYPE', 'RELIGION', 'HEIGHT', 'BENEFICIARIES', 'BENEFICIARY CONTACT', 'BATTALION', 'COMPANY', 'PLATOON', 'SECTION CODE', '1ST SEM GRADE', 'COCC LEADS'];
function adminCadets(token) {
  var w = recOnly_(token), c = ctx_(w.ss);
  return cadets_(w.ss, false, true).sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; }).map(function (r) {
    var g = null; try { g = r.STATUS === 'ACTIVE' ? calc_(c, r['STUDENT NUMBER']) : null; } catch (e) { g = null; } var o = { sn: r['STUDENT NUMBER'], name: r.NAME, dob: profDob_(r.DOB), dobIso: dobNorm_(r.DOB), GENDER: String(r.GENDER || '').toUpperCase(), status: r.STATUS, registrar: r.REGISTRAR, hc: r['HARD COPY'], abs: g ? g.abs : '', dropped: g ? g.dropped : false, final: g && g.finalReady ? g.finalGrade : '', remark: g ? (g.dropped ? 'DROPPED' : g.remark) : '', dropType: r['DROP TYPE'] || '', dropReason: r['DROP REASON'] || '', dropOn: String(r['DROPPED ON'] || '').slice(0, 10), cocc: isCocc_(r) };
    REC_FIELDS.forEach(function (f) { o[f] = r[f]; }); o.EMAIL = String(r.EMAIL || ''); o.LN = String(r.LN || ''); o.GN = String(r.GN || ''); o.MN = String(r.MN || ''); return o;
  });
}
// Menu: cadets from the old list with no valid unit (blank, COCC, ...) get an automatic unit: companies fill in order, females 3RD. HQ platoons are left for the Admin.
function autoAssign_(ss) {
  var a = ss.getSheetByName('AER'), c = counts_(ss, ''), n = 0, skipped = 0;
  objs_(a, AH).forEach(function (r) {
    if (r.ROLE !== 'CADET' || r['DROP TYPE']) return; var u = normUnit_(r.BATTALION, r.COMPANY, r.PLATOON); if (unitOk_(u[0], u[1], u[2])) return;
    if (u[1] === 'HQ') { skipped++; return; }
    var g = String(r.GENDER || '').toUpperCase(), x = autoUnit_(c, g); if (!x) { skipped++; return; }
    setv_(a, r._row, AH, 'BATTALION', x[0]); setv_(a, r._row, AH, 'COMPANY', x[1]); setv_(a, r._row, AH, 'PLATOON', x[2]); setAttUnit_(ss, r['STUDENT NUMBER'], x[0], x[1], x[2]); bump_(c, x[0], x[1], x[2], g); n++;
  });
  if (n) log_(ss, 'AUTO UNIT', 'MENU', n + ' cadet(s) without a valid unit were assigned automatically'); return { assigned: n, skipped: skipped };
}
function autoAssignNow() {
  if (!uiOk_()) return; var ui = SpreadsheetApp.getUi(), ss = ss_(), a = ss.getSheetByName('AER'), k = 0;
  objs_(a, AH).forEach(function (r) { if (r.ROLE === 'CADET' && !r['DROP TYPE']) { var u = normUnit_(r.BATTALION, r.COMPANY, r.PLATOON); if (!unitOk_(u[0], u[1], u[2]) && u[1] !== 'HQ') k++; } });
  if (ui.alert('Automatic units', k + ' cadet(s) have no valid company / platoon. Assign them automatically (companies fill in order, ALPHA first; HQ is left for the Admin)?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  var r = autoAssign_(ss); slotsReport_(ss); ui.alert('Assigned: ' + r.assigned + '. Left for you to place by hand: ' + r.skipped + '. See the SLOTS tab.');
}
// Manual drop (Admin Officer / Tactical Officer): mode = DROPPED (enrolled but stopped, e.g. personal matters), NOT RETURNING (did not enrol / register) or REINSTATE.
// From the next TD on, the cadet is no longer scanned, no absence is tagged, and the platoon slot is free. The old attendance stays in the record.
function adminDropCadet(token, sn, mode, reason) { var w = recOnly_(token); if (!adminTac_(w.u) && !adminNco_(w.u)) return { ok: false, msg: 'Only the Admin Officer, Tactical Officer and Admin NCO can drop or reinstate a cadet.' }; return locked_(function () { return adminDrop1_(w, sn, mode, reason); }); }
function adminDrop1_(w, sn, mode, reason) {
  var ss = w.ss, p = person_(ss, String(sn || '').toUpperCase()); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
  var a = ss.getSheetByName('AER'); fixHead_(a, AH); reason = String(reason || '').trim().slice(0, 150);
  if (mode === 'REINSTATE') {
    if (!p['DROP TYPE']) return { ok: false, msg: nmFmt_(p.NAME) + ' is not dropped.' };
    var un = normUnit_(p.BATTALION, p.COMPANY, p.PLATOON); if (unitOk_(un[0], un[1], un[2]) && full_(slotCounts_(ss, String(p['STUDENT NUMBER']).toUpperCase()), un[0], un[1], un[2], String(p.GENDER || '').toUpperCase())) return { ok: false, msg: un[1] + ' / ' + un[2] + ' is already full. Move ' + nmFmt_(p.NAME) + ' to a platoon with a vacancy first (Edit record), then reinstate.' };
    ['DROP TYPE', 'DROP REASON', 'DROPPED ON', 'DROPPED BY'].forEach(function (h) { setv_(a, p._row, AH, h, ''); }); var st = recomputeStatus_(ss, p._row);
    log_(ss, 'REINSTATE', w.u.name, p.NAME + ' (' + p['STUDENT NUMBER'] + ') reinstated. Status: ' + st); return { ok: true, status: st };
  }
  if (DROP_TYPES.indexOf(mode) < 0) return { ok: false, msg: 'Choose DROPPED or NOT RETURNING.' };
  if (reason.length < 3) return { ok: false, msg: 'Please type the reason (Ex. personal matters, transferred, did not enrol).' };
  setv_(a, p._row, AH, 'DROP TYPE', mode); setv_(a, p._row, AH, 'DROP REASON', reason); setv_(a, p._row, AH, 'DROPPED ON', today_()); setv_(a, p._row, AH, 'DROPPED BY', w.u.name); setv_(a, p._row, AH, 'STATUS', mode);
  log_(ss, mode, w.u.name, p.NAME + ' (' + p['STUDENT NUMBER'] + '): ' + reason); return { ok: true, status: mode };
}
// Places taken per company / platoon (the same count the Save button checks, PNC slot rule), so the edit form can show the open slots.
function slotInfo(token, sn) { var w = recOnly_(token), k = String(sn || '').toUpperCase(), p = k ? person_(w.ss, k) : null, c = slotCounts_(w.ss, k);   // this cadet is left out of the count, then added back to his / her own unit (the form takes one off there)
  if (p && p._row) { var b = p.BATTALION, co = p.COMPANY, pl = p.PLATOON, gk = b + '|' + co + '|' + pl + '|' + String(p.GENDER || '').toUpperCase(); c.co[b + '|' + co] = (c.co[b + '|' + co] || 0) + 1; c.pl[b + '|' + co + '|' + pl] = (c.pl[b + '|' + co + '|' + pl] || 0) + 1; c.g[gk] = (c.g[gk] || 0) + 1; }
  return { hc: false, co: c.co, pl: c.pl, g: c.g, pcap: PLATOON_CAP, ccap: COMPANY_CAP, hq: HQ_CAP, ush: USH_EACH }; }
function adminSaveCadet(token, sn, f, status) { var w = recOnly_(token); if ((status === 'DROPPED' || status === 'NOT RETURNING' || status === 'REINSTATE') && !adminTac_(w.u) && !adminNco_(w.u)) return { ok: false, msg: 'Only the Admin Officer, Tactical Officer and Admin NCO can drop or reinstate a cadet.' }; return locked_(function () { return adminSave1_(w, sn, f, status); }); }
function inChargeReset_() { try { CacheService.getScriptCache().remove('INCH'); } catch (e) {} }
function adminSave1_(w, sn, f, status) {
  var p = person_(w.ss, String(sn).toUpperCase()); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
  f = f || {};
  if (status === 'DROPPED' || status === 'NOT RETURNING' || status === 'REINSTATE') return adminDrop1_(w, sn, status, f.DROP_REASON);
  if (status === 'ACTIVE' && p['DROP TYPE']) return { ok: false, msg: 'This cadet is marked ' + p['DROP TYPE'] + '. Reinstate first.' };
  var b = String(f.BATTALION || p.BATTALION), co = String(f.COMPANY || p.COMPANY), pl = String(f.PLATOON || p.PLATOON);
  if (!UNITS[b] || UNITS[b].indexOf(co) < 0) return { ok: false, msg: 'That company is not in that battalion.' }; if (plt_(co).indexOf(pl) < 0) return { ok: false, msg: 'That platoon does not exist in ' + co + ' Company.' };
  var g0 = String(p.GENDER || '').toUpperCase(), gen = f.GENDER != null && String(f.GENDER).trim() ? String(f.GENDER).trim().toUpperCase() : g0; if (gen !== g0 && gen !== 'MALE' && gen !== 'FEMALE') return { ok: false, msg: 'Gender must be MALE or FEMALE.' };
  var moving = b !== p.BATTALION || co !== p.COMPANY || pl !== p.PLATOON, toActive = status === 'ACTIVE' && p.STATUS !== 'ACTIVE';
  if ((moving || gen !== g0) && gWrong_(gen, co, pl)) return { ok: false, msg: gMsg_(gen) };
  if ((moving || toActive) && capOf_(co, pl) && full_(slotCounts_(w.ss, String(p['STUDENT NUMBER']).toUpperCase()), b, co, pl, gen)) return { ok: false, msg: fullMsg_(co, pl, gen) + ' The places go to the cadets who were confirmed first. Choose a platoon with a vacancy (see the SLOTS tab of the sheet), or move or drop someone first.' };
  var a = w.ss.getSheetByName('AER'), ch = [], dt = [], bl = function (x) { x = String(x == null ? '' : x); return x === '' ? '(blank)' : x; }; // dt: what changed, old > new, for the audit log
  if (gen !== g0) { setv_(a, p._row, AH, 'GENDER', gen); ch.push('GENDER'); dt.push('GENDER: ' + bl(g0) + ' > ' + gen); }
  // name (VIE, Dec 17): Last / First / Middle name; NAME, MI and FULL NAME follow and every other tab gets the new name
  if (f.LN != null || f.GN != null || f.MN != null) {
    var cl = function (v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().toUpperCase().slice(0, 60); };
    var ln = f.LN != null ? cl(f.LN) : String(p.LN || ''), gn = f.GN != null ? cl(f.GN) : String(p.GN || ''), mn = f.MN != null ? cl(f.MN) : String(p.MN || '');
    if (!ln || !gn) return { ok: false, msg: 'Last name and first name cannot be empty.' };
    if (/[^A-Z\u00D1\u00C0-\u00DE .'\-]/.test(ln + gn + mn)) return { ok: false, msg: 'Names may only have letters, spaces, dots, hyphens and apostrophes.' };
    if (ln !== String(p.LN || '') || gn !== String(p.GN || '') || mn !== String(p.MN || '')) {
      var mm = mn && mn !== 'N/A' ? mn : '', mi = mm.charAt(0);
      setRow_(a, p._row, AH, { LN: ln, GN: gn, MN: mn, MI: mi, NAME: ln + ', ' + gn + (mi ? ' ' + mi : ''), 'FULL NAME': fullName_(ln, gn, mn) }); ch.push('NAME'); dt.push('NAME: ' + bl(p.NAME) + ' > ' + ln + ', ' + gn + (mi ? ' ' + mi : ''));
      var only = {}; only[String(p['STUDENT NUMBER']).toUpperCase()] = true; try { syncNames_(w.ss, only); } catch (eN) {}
    }
  }
  if (f.EMAIL != null && String(f.EMAIL).trim() !== '') { var em = String(f.EMAIL).trim().toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return { ok: false, msg: 'Please enter a valid email address.' }; if (em !== String(p.EMAIL || '').trim().toLowerCase()) { setv_(a, p._row, AH, 'EMAIL', em); try { var acs = w.ss.getSheetByName('Accounts'), psn = String(p['STUDENT NUMBER']).toUpperCase(); objs_(acs, ACC).forEach(function (x) { if (String(x.USERNAME).toUpperCase() === psn) acs.getRange(x._row, ci_(ACC, 'EMAIL')).setValue(em); }); } catch (eE) {} ch.push('EMAIL'); dt.push('EMAIL: ' + bl(p.EMAIL) + ' > ' + em); } } // email (VIE, Dec 20): AER + the login account
  REC_FIELDS.forEach(function (h) { if (f[h] == null) return; var v = String(f[h]).trim().slice(0, 120); if (h === 'CONTACT NR' || h === 'BENEFICIARY CONTACT') { var mv = mob_(v); if (v && !mv) return; v = mv; } if (h === 'COURSE') v = v.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6); if (v !== String(p[h])) { setv_(a, p._row, AH, h, v); ch.push(h); dt.push(h + ': ' + bl(p[h]) + ' > ' + bl(v)); } });
  if (f.DOB != null && String(f.DOB).trim() !== '') { var nd = dobNorm_(f.DOB); if (!/^\d{4}-\d{2}-\d{2}$/.test(nd) || nd < '1950-01-01' || nd > today_()) return { ok: false, msg: 'Please enter a valid date of birth.' }; if (nd !== dobNorm_(p.DOB)) { setDob_(a, p._row, nd); ch.push('DOB'); dt.push('DOB: ' + bl(dobNorm_(p.DOB)) + ' > ' + nd); } }
  if (b === 'COCC') { if (String(p.COCC || '').toUpperCase() !== 'YES') { setv_(a, p._row, AH, 'COCC', 'YES'); ch.push('COCC'); } } else { if (p.BATTALION === 'COCC' && p.COCC === 'YES') { setv_(a, p._row, AH, 'COCC', ''); setv_(a, p._row, AH, 'COCC LEADS', ''); ch.push('COCC'); } } // COCC follows the unit
  if (status === 'ACTIVE' && p.STATUS !== 'ACTIVE') { setv_(a, p._row, AH, 'STATUS', 'ACTIVE'); if (!p['OFFICIAL ON']) setv_(a, p._row, AH, 'OFFICIAL ON', today_()); ch.push('STATUS'); dt.push('STATUS: ' + bl(p.STATUS) + ' > ACTIVE'); }
  else if (status === 'NOT ACTIVE' && p.STATUS === 'ACTIVE') { setv_(a, p._row, AH, 'STATUS', 'PENDING: ADMIN HOLD'); ch.push('STATUS'); dt.push('STATUS: ACTIVE > PENDING: ADMIN HOLD'); }
  if (ch.length && (ch.indexOf('BATTALION') >= 0 || ch.indexOf('COMPANY') >= 0 || ch.indexOf('PLATOON') >= 0)) { var s = w.ss.getSheetByName('ATTENDANCE'), v = vals_(s); for (var i = 0; i < v.length; i++) if (normSn_(v[i][0]) === normSn_(p['STUDENT NUMBER'])) { s.getRange(i + 2, 3, 1, 3).setValues([[b, co, pl]]); break; }
    setv_(a, p._row, AH, 'MOVED FROM', unitTxt_(p.BATTALION, p.COMPANY, p.PLATOON)); if (p.SQUAD) ['SQUAD', 'SQUAD ROLE', 'SQUAD LEADER', 'SQUAD MAILED'].forEach(function (h) { setv_(a, p._row, AH, h, ''); }); }   // a new platoon: the old squad no longer applies
  if (ch.length) log_(w.ss, 'ADMIN EDIT', w.u.name, 'Cadet ' + p.NAME + ' (' + p['STUDENT NUMBER'] + '): ' + (dt.length ? dt.join('; ') + (ch.indexOf('COCC') >= 0 ? '; COCC' : '') : ch.join(', '))); return { ok: true, changed: ch.length };
}
// Training Staff in charge of each company: { 'ALPHA': ['SGT SANTOS, MARK S', ...] } (only approved Training Staff who were assigned a company by the Admin)
function inCharge_(ss) {   // cached for 5 minutes; cleared when an approval, a staff unit or a designation changes
  var cc = null; try { cc = CacheService.getScriptCache(); var hit = cc.get('INCH'); if (hit) return JSON.parse(hit); } catch (e0) {}
  var r = inCharge0_(ss); try { if (cc) cc.put('INCH', JSON.stringify(r), 300); } catch (e1) {} return r;
}
function inCharge0_(ss) {
  var m = {}; objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) {
    if (a.ROLE !== 'STAFF' || String(a.APPROVED).toUpperCase() !== 'YES') return; var p = person_(ss, String(a.USERNAME).toUpperCase()); if (!p || !p.COMPANY) return;
    (m[p.COMPANY] = m[p.COMPANY] || []).push(a.NAME + ' (Training Staff)');
  });
  // The Company Commander is a Cadet Officer whose designation says COMPANY COMMANDER; he or she is shown next to the Training Staff.
  objs_(pers_(ss), AH).forEach(function (p) { if (p.ROLE !== 'OFFICER' || !p.COMPANY || !/COMPANY COMMANDER/i.test(String(p.POSITION || ''))) return; var a = acct_(ss, String(p['STUDENT NUMBER']).toUpperCase()); if (!a || String(a.APPROVED).toUpperCase() !== 'YES') return; (m[p.COMPANY] = m[p.COMPANY] || []).push(a.NAME + ' (Company Commander)'); });
  return m;
}
function setOfficerUnit2(token, sn, batt, company) { // Admin: a 2nd Class officer may hold two companies (the second one is optional)
  var w = adminOnly_(token), a = acct_(w.ss, sn); if (!a || a.ROLE !== 'OFFICER' || a.CLASS !== '2ND') return { ok: false, msg: 'Only a 2nd Class Cadet Officer can hold a second company.' };
  batt = String(batt || ''); company = String(company || ''); if (company && (!UNITS[batt] || UNITS[batt].indexOf(company) < 0 || company === 'COCC')) return { ok: false, msg: 'Choose a valid company.' };
  var s = pers_(w.ss), p = person_(w.ss, sn); if (!p || !p._row) return { ok: false, msg: 'Record not found.' };
  if (company && p.BATTALION === batt && p.COMPANY === company) return { ok: false, msg: 'That is already his / her first company.' };
  fixHead_(s, AH); s.getRange(p._row, AH.indexOf('UNIT 2') + 1).setValue(company ? batt + '|' + company : '');
  log_(w.ss, 'ROLE', w.u.name, a.NAME + ' (' + a.USERNAME + ') second company: ' + (company ? batt + ' / ' + company : 'none')); return { ok: true };
}
function setOfficerUnit1(token, sn, batt, company) { // Admin: change the first company of a 2nd Class Cadet Officer
  var w = adminOnly_(token), a = acct_(w.ss, sn); if (!a || a.ROLE !== 'OFFICER' || a.CLASS !== '2ND') return { ok: false, msg: 'Only a 2nd Class Cadet Officer holds a company.' };
  batt = String(batt || ''); company = String(company || ''); if (!UNITS[batt] || UNITS[batt].indexOf(company) < 0 || company === 'COCC') return { ok: false, msg: 'Choose a valid company.' };
  var s = pers_(w.ss), p = person_(w.ss, sn); if (!p || !p._row) return { ok: false, msg: 'Record not found.' };
  var from = p.COMPANY ? p.BATTALION + ' / ' + p.COMPANY : 'none'; fixHead_(s, AH);
  s.getRange(p._row, AH.indexOf('BATTALION') + 1).setValue(batt); s.getRange(p._row, AH.indexOf('COMPANY') + 1).setValue(company);
  if (String(p['UNIT 2'] || '') === batt + '|' + company) s.getRange(p._row, AH.indexOf('UNIT 2') + 1).setValue('');
  log_(w.ss, 'ROLE', w.u.name, a.NAME + ' (' + a.USERNAME + ') first company: ' + from + ' to ' + batt + ' / ' + company); return { ok: true };
}
function setStaffUnit(token, sn, batt, company) { // the company a Training Staff is assigned to (optional; Training Staff can still see every unit)
  inChargeReset_();
  var w = adminOnly_(token), a = acct_(w.ss, sn); if (!a || a.ROLE !== 'STAFF') return { ok: false, msg: 'Training Staff account not found.' };
  batt = String(batt || ''); company = String(company || ''); if (company && (!UNITS[batt] || UNITS[batt].indexOf(company) < 0)) return { ok: false, msg: 'Choose a valid company.' };
  var s = pers_(w.ss), p = person_(w.ss, sn); if (!p || !p._row) return { ok: false, msg: 'Record not found.' };
  s.getRange(p._row, AH.indexOf('BATTALION') + 1, 1, 2).setValues([[company ? batt : '', company]]);
  log_(w.ss, 'ROLE', w.u.name, a.NAME + ' (' + a.USERNAME + ') assigned company: ' + (company ? batt + ' / ' + company : 'all companies')); return { ok: true };
}
// Designation(s) of a Training Staff or Cadet Officer, picked from a dropdown. A dual designation is stored as 'S1 / CORPS ADJUTANT'.
function setDesignation(token, sn, desig) {
  inChargeReset_();
  var w = adminOnly_(token); sn = String(sn || '').toUpperCase(); var a = acct_(w.ss, sn); if (!a || (a.ROLE !== 'OFFICER' && a.ROLE !== 'STAFF')) return { ok: false, msg: 'Account not found.' };
  var p = person_(w.ss, sn); if (!p || !p._row) return { ok: false, msg: 'Record not found.' }; desig = String(desig || '').toUpperCase().replace(/[|]/g, '').replace(/\s+/g, ' ').trim().slice(0, 100);
  setv_(p._sheet === 'AER' ? w.ss.getSheetByName('AER') : pers_(w.ss), p._row, AH, 'POSITION', desig); log_(w.ss, 'ROLE', w.u.name, a.NAME + ' (' + sn + ') designation: ' + (desig || '(none)')); return { ok: true };
}
function setClass(token, sn, cls) {
  var w = adminOnly_(token); if (cls !== '1ST' && cls !== '2ND') return { ok: false, msg: 'Choose 1st or 2nd Class.' };
  var a = acct_(w.ss, sn); if (!a || a.ROLE !== 'OFFICER') return { ok: false, msg: 'Cadet Officer account not found.' };
  w.ss.getSheetByName('Accounts').getRange(a._row, ci_(ACC, 'CLASS')).setValue(cls); log_(w.ss, 'ROLE', w.u.name, a.NAME + ' (' + a.USERNAME + ') is now ' + cls + ' Class'); return { ok: true };
}
// ---------- Squads: a squad belongs to a platoon; one cadet per squad can be the Squad Leader (view-only monitoring of the squad) ----------
function squadList(token, sc) {
  var w = need_(token), f = scope_(w, sc);
  return { inCharge: inCharge_(w.ss), roles: SQUAD_ROLES, list: cadets_(w.ss, false).filter(f).sort(function (a, b) { return (a.COMPANY + a.PLATOON + a.SQUAD + a.NAME) < (b.COMPANY + b.PLATOON + b.SQUAD + b.NAME) ? -1 : 1; }).map(function (r) {
    return { sn: r['STUDENT NUMBER'], name: r.NAME, unit: r.COMPANY + ' / ' + r.PLATOON, squad: r.SQUAD, role: r.SQUAD ? r['SQUAD ROLE'] : '', locked: r['SQUAD LOCKED'] === 'YES', pl: r['PLATOON LEADER'] === 'YES', leader: r['SQUAD LEADER'] === 'YES' && !!r.SQUAD, status: r.STATUS };
  }) };
}
// Give a cadet a squad and a designation (Squad Leader, Grenadier, ...). Blank squad = no squad.
function squadAssign(token, sn, squad, role) {
  var w = need_(token), ss = w.ss, p = person_(ss, String(sn || '').toUpperCase());
  if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
  if (!scope_(w, {})(p)) return { ok: false, msg: nmFmt_(p.NAME) + ' is not in your company.' };
  squad = String(squad || '').replace(/[|]/g, '').replace(/\s+/g, ' ').trim().toUpperCase().replace(/^SQUAD\s*/, '').slice(0, 12);
  role = String(role === true ? 'SQUAD LEADER' : role || '').toUpperCase(); if (role && SQUAD_ROLES.indexOf(role) < 0) return { ok: false, msg: 'Unknown designation.' }; if (!squad) role = '';
  var leader = role === 'SQUAD LEADER';
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var a = ss.getSheetByName('AER'); fixHead_(a, AH);
    if (role) objs_(a, AH).forEach(function (r) { if (r.ROLE === 'CADET' && r['STUDENT NUMBER'] !== p['STUDENT NUMBER'] && r.BATTALION === p.BATTALION && r.COMPANY === p.COMPANY && r.PLATOON === p.PLATOON && r.SQUAD === squad && r['SQUAD ROLE'] === role) { setv_(a, r._row, AH, 'SQUAD LEADER', ''); setv_(a, r._row, AH, 'SQUAD ROLE', ''); } });
    setv_(a, p._row, AH, 'SQUAD', squad); setv_(a, p._row, AH, 'SQUAD ROLE', role); setv_(a, p._row, AH, 'SQUAD LEADER', leader ? 'YES' : '');
    log_(ss, 'SQUAD', w.u.name, p.NAME + ' (' + p['STUDENT NUMBER'] + '): ' + (squad ? 'Squad ' + squad + (role ? ' - ' + role : '') : 'no squad')); return { ok: true, squad: squad, role: role, leader: leader };
  } finally { lock.releaseLock(); }
}
// Auto-designation: inside every squad (of the cadets you can see, optionally one platoon only) the tallest cadets get the leading designations, in SQUAD_AUTO_ORDER. Height comes from the AER (cm, or like 5'7"); no height = last. Extra members beyond the list get no designation.
function heightCm_(v) {
  var s = String(v || '').trim(), m;
  if ((m = s.match(/^(\d)\s*(?:'|ft|feet|\.)\s*(\d{1,2})?/i)) && +m[1] >= 4 && +m[1] <= 7) return Math.round(+m[1] * 30.48 + (+m[2] || 0) * 2.54);
  var n = parseFloat(s.replace(/[^0-9.]/g, '')); return isNaN(n) ? 0 : (n < 3 ? n * 100 : n);
}
// mode 'form' (default): for each platoon, take the OFFICIAL cadets, rank them tallest first and FORM the squads (9 per squad). The tallest cadets become the Squad Leaders (one per squad), the next tallest the Alpha Fire Team Leaders, then the Bravo Fire Team Leaders, Automatic Riflemen, Grenadiers and Riflemen, dealt out snake-style so every squad gets a balanced mix.
// mode 'roles': keep the squads you already made and only give designations inside each squad (tallest first).
function squadAuto(token, sc, unit, mode, onlyActive) {
  var w = need_(token); return squadCore_(w.ss, scope_(w, sc), mode !== 'roles', unit, onlyActive, w.u.name, null);
}
// fixed(r) (optional): cadets that must not be moved (locked, or already told their squad); everybody else is (re)formed tallest first.
function squadCore_(ss, f, form, unit, onlyActive, who, fixed) {
  var lock = LockService.getScriptLock(), own = !LOCK_N_; if (own) { lock.waitLock(20000); LOCK_N_++; }   // already inside a locked step (Ex. a hard copy confirmation): do not wait for the lock again
  fixed = fixed || function (r) { return r['SQUAD LOCKED'] === 'YES'; };
  try {
    var a = ss.getSheetByName('AER'), G = {}, n = 0, sq = 0, extra = 0; fixHead_(a, AH);
    var tall = function (x, y) { return (heightCm_(y.HEIGHT) - heightCm_(x.HEIGHT)) || (String(x.NAME) < String(y.NAME) ? -1 : 1); };
    cadets_(ss, !!onlyActive).filter(f).forEach(function (r) { if ((!form && !r.SQUAD) || (unit && r.COMPANY + ' / ' + r.PLATOON !== unit)) return; var k = [r.BATTALION, r.COMPANY, r.PLATOON].concat(form ? [] : [r.SQUAD]).join('|'); (G[k] = G[k] || []).push(r); });
    var put = function (r, squad, role) { if (!role) extra++; setv_(a, r._row, AH, 'SQUAD', squad); setv_(a, r._row, AH, 'SQUAD ROLE', role); setv_(a, r._row, AH, 'SQUAD LEADER', role === 'SQUAD LEADER' ? 'YES' : ''); n++; };
    Object.keys(G).forEach(function (k) {
      var L = G[k].filter(function (r) { return !fixed(r); }).sort(tall), K = G[k].filter(function (r) { return fixed(r) && r.SQUAD; }); // locked cadets are never changed
      if (!form) { sq++; L.forEach(function (r, i) { put(r, r.SQUAD, r.SQUAD === PS_SQ ? PS_ROLE : (SQUAD_AUTO_ORDER[i] || '')); }); return; }
      var per = SQUAD_AUTO_ORDER.length, taken = {}, top = 0;
      var hasPs = K.some(function (r) { return r.SQUAD === PS_SQ; }); K = K.filter(function (r) { return r.SQUAD !== PS_SQ; });
      if (!hasPs && L.length) put(L.shift(), PS_SQ, PS_ROLE); // the tallest cadet of the platoon is the Platoon Sergeant; everybody else is formed into squads of 9
      K.forEach(function (r) { taken[r.SQUAD + '|' + r['SQUAD ROLE']] = 1; var n0 = parseInt(r.SQUAD, 10); if (n0 > top) top = n0; });
      var sqs = {}; K.forEach(function (r) { sqs[r.SQUAD] = 1; });
      var slots = []; SQUAD_AUTO_ORDER.forEach(function (role) { Object.keys(sqs).sort(function (x, y) { return (parseInt(x, 10) || 0) - (parseInt(y, 10) || 0) || (x < y ? -1 : 1); }).forEach(function (s) { if (!taken[s + '|' + role]) slots.push([s, role]); }); }); // vacant posts of locked squads, leading posts first
      L.slice(0, slots.length).forEach(function (r, i) { put(r, slots[i][0], slots[i][1]); });
      var rest = L.slice(slots.length), cnt = Math.ceil(rest.length / per); sq += Object.keys(sqs).length + cnt;
      rest.forEach(function (r, i) { var tier = Math.floor(i / cnt), pos = i % cnt; if (tier % 2) pos = cnt - 1 - pos; put(r, String(top + pos + 1), SQUAD_AUTO_ORDER[tier]); });
    });
    log_(ss, 'SQUAD', who, 'Auto ' + (form ? 'squads + designations' : 'designations') + ' (tallest first): ' + sq + ' squads, ' + n + ' cadets' + (unit ? ' in ' + unit : '')); return { ok: true, squads: sq, cadets: n, extra: extra };
  } finally { if (own) { LOCK_N_--; lock.releaseLock(); } }
}
// Automatic squads: every platoon that has ACTIVE cadets without a squad is formed tallest first. Cadets who are locked or were already told their squad keep it; the new cadets fill the vacant posts of those squads (or start a new squad).
// Runs right before the welcome email, so the squad and the designation are in it.
function autoSquads_(ss, plat) { // plat (optional): { b, co, p }
  var a = ss.getSheetByName('AER'), need = {}; fixHead_(a, AH);
  cadets_(ss, true).forEach(function (r) { if (!r.SQUAD && r.COMPANY !== 'COCC' && (!plat || (r.BATTALION === plat.b && r.COMPANY === plat.co && r.PLATOON === plat.p))) need[r.BATTALION + '|' + r.COMPANY + '|' + r.PLATOON] = 1; });
  Object.keys(need).forEach(function (k) {
    var x = k.split('|'); squadCore_(ss, function (r) { return r.BATTALION === x[0] && r.COMPANY === x[1] && r.PLATOON === x[2]; }, true, x[1] + ' / ' + x[2], true, 'SYSTEM', function (r) { return r['SQUAD LOCKED'] === 'YES' || !!r['SQUAD MAILED'] || (!!r['QR SENT'] && !!r.SQUAD); });
  });
}
// Lock (or unlock) the squads of the official cadets you can see (optionally one platoon). Locked cadets keep their squad and designation when Form squads is run again; new official cadets only fill the vacant posts (or start a new squad).
function squadLock(token, sc, unit, lock) {
  var w = need_(token), ss = w.ss, f = scope_(w, sc), a = ss.getSheetByName('AER'), n = 0; fixHead_(a, AH);
  cadets_(ss, false).filter(f).forEach(function (r) { if (!r.SQUAD || (unit && r.COMPANY + ' / ' + r.PLATOON !== unit)) return; setv_(a, r._row, AH, 'SQUAD LOCKED', lock ? 'YES' : ''); n++; });
  log_(ss, 'SQUAD', w.u.name, (lock ? 'Squads locked: ' : 'Squads unlocked: ') + n + ' cadets' + (unit ? ' in ' + unit : '')); return { ok: true, cadets: n };
}
// Emails every OFFICIAL cadet who has a squad + designation and has not yet been told (or whose assignment changed): squad, designation, unit and the attendance QR.
function squadMail(token, sc, unit) {
  var w = need_(token), ss = w.ss, f = scope_(w, sc), a = ss.getSheetByName('AER'), sent = 0, skip = 0, quota = 0; fixHead_(a, AH);
  try { quota = MailApp.getRemainingDailyQuota(); } catch (e) {}
  cadets_(ss, true).filter(f).forEach(function (r) {
    if (!r.SQUAD || !r['SQUAD ROLE'] || (unit && r.COMPANY + ' / ' + r.PLATOON !== unit)) return;
    var key = r.SQUAD + '|' + r['SQUAD ROLE']; if (r['SQUAD MAILED'] === key || !r.EMAIL) { skip++; return; }
    if (quota && sent >= quota - 5) return;
    try { sendMail_({ to: r.EMAIL, name: UNIT, subject: UNIT + ': Your squad and designation (' + SEM_LABEL + ')', htmlBody: mailShell_(r.NAME, squadMailBody_(r)) }); setv_(a, r._row, AH, 'SQUAD MAILED', key); sent++; } catch (e) {}
  });
  log_(ss, 'SQUAD', w.u.name, 'Squad emails sent: ' + sent); return { ok: true, sent: sent, skipped: skip };
}
function squadMailBody_(r) {
  return '<p>Your squad has been assigned.</p><p><b>Unit:</b> ' + esc_(r.BATTALION + ' Battalion, ' + r.COMPANY + ' Company, ' + r.PLATOON + ' Platoon') + (r.SQUAD === PS_SQ ? '' : '<br><b>Squad:</b> ' + esc_(r.SQUAD)) + '<br><b>Designation:</b> ' + esc_(r['SQUAD ROLE']) + '<br><b>Student Number:</b> ' + esc_(r['STUDENT NUMBER']) + '</p>' +
    '<p>Your attendance QR code is the same one we already sent you (it is also in your portal profile).' + (r['SQUAD LEADER'] === 'YES' ? ' As Squad Leader you can monitor your squad in the <b>My Squad</b> tab.' : '') + '</p>';
}
// The Squad Leader's own view: only the members of the same platoon and squad, no editing.
// One Platoon Leader per platoon (a cadet). The Platoon Leader gets the "My Platoon" tab: a view-only list of the status of everyone in the platoon.
function platoonLeaderSet(token, sn, yes) {
  var w = need_(token), ss = w.ss, p = person_(ss, String(sn || '').toUpperCase());
  if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
  if (!scope_(w, {})(p)) return { ok: false, msg: nmFmt_(p.NAME) + ' is not in your company.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var a = ss.getSheetByName('AER'); fixHead_(a, AH);
    if (yes) objs_(a, AH).forEach(function (r) { if (r.ROLE === 'CADET' && r['STUDENT NUMBER'] !== p['STUDENT NUMBER'] && r.BATTALION === p.BATTALION && r.COMPANY === p.COMPANY && r.PLATOON === p.PLATOON && r['PLATOON LEADER'] === 'YES') setv_(a, r._row, AH, 'PLATOON LEADER', ''); });
    setv_(a, p._row, AH, 'PLATOON LEADER', yes ? 'YES' : '');
    log_(ss, 'SQUAD', w.u.name, p.NAME + ' (' + p['STUDENT NUMBER'] + '): ' + (yes ? 'Platoon Leader of ' + p.COMPANY + ' / ' + p.PLATOON : 'no longer Platoon Leader')); return { ok: true, pl: !!yes };
  } finally { lock.releaseLock(); }
}
function members_(c, list, u) {
  return list.sort(function (a, b) { return (a.SQUAD + a.NAME) < (b.SQUAD + b.NAME) ? -1 : 1; }).map(function (r) {
    var sn = r['STUDENT NUMBER'], off = r.STATUS === 'ACTIVE', g = off ? calc_(c, sn) : null, att = (c.att[sn] || []).map(function (x) { return x === 'P' || x === 'L' || x === 'A' || x === 'M' ? x : ''; }), mer = 0, dem = 0;
    (c.apt[sn] || []).forEach(function (x) { if (x.type === 'MERIT') mer += x.pts; else dem += x.pts; });
    return { sn: sn, name: r.NAME, me: sn === u.sn, leader: r['SQUAD LEADER'] === 'YES', squad: r.SQUAD, sqRole: r['SQUAD ROLE'], pl: r['PLATOON LEADER'] === 'YES', status: r.STATUS, official: off, abs: g ? g.abs : 0, dropped: g ? g.dropped : false, warned: g ? !g.dropped && g.abs >= WARN_AT : false, att: att, merits: mer, demerits: dem };
  });
}
function platoonView(token) {
  var w = who_(token), u = w.u; if (u.role !== 'CADET' || !isCocc_(u)) throw new Error('This page is for COCC cadets only.');
  var c = ctx_(w.ss), b = u.BATTALION, co = u.COMPANY, pl = u.PLATOON;
  if (b === 'COCC') { // a cadet in the COCC unit leads the platoon the Admin assigned ("ALPHA / 1ST"); before that, nothing to show yet
    var lead = String(u['COCC LEADS'] || '').split('/').map(function (x) { return x.trim().toUpperCase(); });
    if (lead.length < 2 || !lead[0] || !lead[1]) return { unit: '', pending: true, tds: c.tds, members: [] };
    co = lead[0]; pl = lead[1]; b = '';
  }
  return { unit: co + ' / ' + pl, tds: c.tds, members: members_(c, cadets_(w.ss, false).filter(function (r) { return (!b || r.BATTALION === b) && r.COMPANY === co && r.PLATOON === pl; }), u) };
}
// ---- Platoon Leader attendance: a tick list of the platoon, TIME-IN (initial) or TIME-OUT (final), Save. What was saved cannot be edited by the Platoon Leader; only the officers fix mistakes. Manual QR / student-number input is for the Cadet Officers only. ----
function plUnit_(u) {
  if (u.role !== 'CADET' || !isCocc_(u)) throw new Error('This page is for Platoon Leaders (COCC cadets) only.');
  if (u.BATTALION === 'COCC') { var l = String(u['COCC LEADS'] || '').split('/').map(function (x) { return x.trim().toUpperCase(); }); return l[0] && l[1] ? { co: l[0], p: l[1] } : null; }
  return { b: u.BATTALION, co: u.COMPANY, p: u.PLATOON };
}
function plAttInit(token) {
  var w = who_(token), ss = w.ss, un = plUnit_(w.u); if (!un) return { pending: true };
  var tds = tds_(ss), td = tdTodayAny_(ss, tds), uname = un.co + ' / ' + un.p; if (!td) { var nx = nextTd_(ss); return { unit: uname, noTd: true, next: nx ? 'TD ' + nx.n + ' (' + nx.date + ')' : '' }; }
  var io = {}; vals_(ioSheet_(ss)).forEach(function (r) { if (Number(r[0]) === td) io[String(r[1]).toUpperCase()] = { tin: String(r[3] || ''), out: String(r[5] || ''), by: String(r[4] || ''), oby: String(r[6] || '') }; });
  var cur = {}; vals_(ss.getSheetByName('ATTENDANCE')).forEach(function (r) { cur[String(r[0]).toUpperCase()] = String(r[4 + td] || ''); });
  var list = cadets_(ss, true).filter(function (r) { return (!un.b || r.BATTALION === un.b) && r.COMPANY === un.co && r.PLATOON === un.p; }).sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; }).map(function (r) {
    var k = String(r['STUDENT NUMBER']).toUpperCase(), x = io[k] || {}; return { sn: r['STUDENT NUMBER'], name: r.NAME, squad: r.SQUAD, code: cur[k] || '', tin: x.tin || '', tout: x.out || '', by: x.by || '' };
  });
  return { unit: uname, td: td, date: tds[td - 1], now: Utilities.formatDate(new Date(), TZ, 'HH:mm'), minStay: MIN_STAY_MIN, list: list };
}
function plAttSave(token, phase, sns) {
  lockCheck_();
  var w = who_(token), ss = w.ss, un = plUnit_(w.u); if (!un) return { ok: false, msg: 'The Admin has not assigned your platoon yet.' };
  var td = tdTodayAny_(ss); if (!td) return { ok: false, msg: 'There is no Training Day today.' };
  phase = phase === 'OUT' ? 'OUT' : 'IN'; sns = (sns || []).map(function (x) { return String(x).toUpperCase(); }); if (!sns.length) return { ok: false, msg: 'Tick at least one cadet.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var nowT = Utilities.formatDate(new Date(), TZ, 'HH:mm'), cell = ss.getSheetByName('ATTENDANCE'), done = 0, skip = [], by = w.u.name + ' (Platoon Leader)';
    var mine = {}; cadets_(ss, true).forEach(function (r) { if ((!un.b || r.BATTALION === un.b) && r.COMPANY === un.co && r.PLATOON === un.p) mine[String(r['STUDENT NUMBER']).toUpperCase()] = r; });
    sns.forEach(function (sn) {
      var p = mine[sn]; if (!p) { skip.push(sn + ' is not an active cadet of your platoon'); return; }
      var io = ioFind_(ss, td, sn), row = attRow_(ss, sn, p.NAME, p.BATTALION, p.COMPANY, p.PLATOON);
      if (phase === 'IN') {
        if (io) { skip.push(p.NAME + ' is already recorded'); return; }
        var res = nowT > LATE_AFTER ? 'L' : 'P'; ioAdd_(ss, td, sn, p.NAME, nowT, by); cell.getRange(row, 5 + td).setValue(res);
        scanSh_(ss).appendRow([stamp_(), td, sn, p.NAME, 'IN ' + nowT + ' ' + res + ' (PL)', by]); done++;
      } else {
        if (!io || !io.tin || io.tin === 'MANUAL') { skip.push(p.NAME + ' has no time-in yet'); return; }
        if (io.out) { skip.push(p.NAME + ' is already recorded (OUT ' + io.out + ')'); return; }
        if (mins_(nowT) - mins_(io.tin) < MIN_STAY_MIN) { skip.push(p.NAME + ': the final attendance opens at ' + hhmm_(mins_(io.tin) + MIN_STAY_MIN)); return; }
        ioSet_(ss, io, { out: nowT, outBy: by }); scanSh_(ss).appendRow([stamp_(), td, sn, p.NAME, 'OUT ' + nowT + ' (PL)', by]); done++;
      }
    });
    log_(ss, 'ATTENDANCE', w.u.name, 'Platoon Leader saved TIME-' + phase + ' for ' + done + ' cadet(s), TD ' + td + ' (' + un.co + ' / ' + un.p + ')');
    return { ok: true, saved: done, skipped: skip };
  } finally { lock.releaseLock(); }
}
// Tick list for Cadet Officers (their own company or companies) and Training Staff / Admin (any company): the same as scanning the QR, without the scanner.
function tickWho_(token) {
  var w = who_(token), u = w.u; if (!(u.staff || (u.role === 'OFFICER' && u.approved))) throw new Error('Not allowed.');
  var cos = []; if (!u.staff) { if (u.COMPANY) cos.push(u.COMPANY); var u2 = String(u['UNIT 2'] || '').split('|')[1]; if (u2) cos.push(u2); if (!cos.length && !u.full) throw new Error('You have no company yet. Ask the Admin.'); }   // a 1st Class Cadet Officer has no company (a designation instead) and may tick any company
  w.mine = cos; w.cos = []; /* any company: a Cadet Officer can help another company (own company first in the list) */ w.tag = u.name + (u.staff ? ' (Training Staff)' : ' (Cadet Officer)'); return w;
}
function tickInit(token, co, plat) {
  var w = tickWho_(token), ss = w.ss, tds = tds_(ss), td = tdTodayAny_(ss, tds);
  var all = cadets_(ss, true).filter(function (r) { return r.COMPANY && r.COMPANY !== 'HQ' && (!w.cos.length || w.cos.indexOf(r.COMPANY) >= 0); });
  var companies = []; all.forEach(function (r) { if (companies.indexOf(r.COMPANY) < 0) companies.push(r.COMPANY); }); companies.sort(function (a, b) { var x = w.mine.indexOf(a) >= 0 ? 0 : 1, y = w.mine.indexOf(b) >= 0 ? 0 : 1; return x - y || (a < b ? -1 : 1); });
  var plats = []; all.forEach(function (r) { if ((!co || r.COMPANY === co) && plats.indexOf(r.PLATOON) < 0) plats.push(r.PLATOON); }); plats.sort();
  if (!td) { var nx = nextTd_(ss); return { noTd: true, next: nx ? 'TD ' + nx.n + ' (' + nx.date + ')' : '', companies: companies, mine: w.mine || [], plats: plats }; }
  if (!co) return { td: td, date: tds[td - 1], companies: companies, mine: w.mine || [], plats: plats, list: [], need: true, minStay: MIN_STAY_MIN };
  var io = {}; vals_(ioSheet_(ss)).forEach(function (r) { if (Number(r[0]) === td) io[String(r[1]).toUpperCase()] = { tin: String(r[3] || ''), out: String(r[5] || '') }; });
  var cur = {}; vals_(ss.getSheetByName('ATTENDANCE')).forEach(function (r) { cur[String(r[0]).toUpperCase()] = String(r[4 + td] || ''); });
  var list = all.filter(function (r) { return r.COMPANY === co && (!plat || r.PLATOON === plat); }).sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; }).map(function (r) { var k = String(r['STUDENT NUMBER']).toUpperCase(), x = io[k] || {}; return { sn: r['STUDENT NUMBER'], name: r.NAME, plat: r.PLATOON, code: cur[k] || '', tin: x.tin || '', tout: x.out || '' }; });
  return { td: td, date: tds[td - 1], now: Utilities.formatDate(new Date(), TZ, 'HH:mm'), minStay: MIN_STAY_MIN, companies: companies, mine: w.mine || [], plats: plats, list: list };
}
// Tick list "change": set PRESENT / LATE / ABSENT (or clear) for the ticked cadets of any Training Day. Same rules as the Change... box of one cadet (markAttendance).
function tickSet(token, status, sns, td, sc) {
  var w = tickWho_(token); status = status === 'C' ? '' : String(status || '').toUpperCase();
  if (['P', 'L', 'A', ''].indexOf(status) < 0) return { ok: false, msg: 'Choose Present, Late, Absent or Clear.' };
  sns = (sns || []).map(function (x) { return String(x).toUpperCase(); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }); if (!sns.length) return { ok: false, msg: 'Tick at least one cadet.' };
  if (sns.length > 300) return { ok: false, msg: 'Tick at most 300 cadets at a time.' };
  var done = 0, skip = [];
  sns.forEach(function (sn) { try { var r = markAttendance(token, sn, td, sc, status); if (r && r.ok) done++; else skip.push(sn + ': ' + (r && r.msg || 'not saved')); } catch (e) { skip.push(sn + ': ' + String(e && e.message || e).slice(0, 80)); } });
  return { ok: true, saved: done, skipped: skip };
}
function attBulkSet(token, td, sc, status, sns) {
  status = status === 'P' || status === 'L' || status === 'A' ? status : ''; sns = (sns || []).slice(0, 400); if (!sns.length) return { ok: false, msg: 'Tick at least one cadet.' };
  var done = 0, skipped = [], t0 = Date.now();
  for (var i = 0; i < sns.length; i++) {
    if (Date.now() - t0 > 300000) { skipped.push((sns.length - i) + ' cadet(s) not done yet (time limit): tick them again and save'); break; }
    try { var r = markAttendance(token, sns[i], td, sc, status); if (r && r.ok) done++; else skipped.push(r && r.msg || String(sns[i])); } catch (e) { skipped.push(String(sns[i]) + ': ' + (e && e.message || e)); }
  }
  return { ok: true, saved: done, skipped: skipped };
}
function tickSave(token, phase, sns, showTd) {
  lockCheck_();
  var w = tickWho_(token), ss = w.ss, td = tdTodayAny_(ss); if (!td) return { ok: false, msg: 'There is no Training Day today.' };
  if (showTd && Number(showTd) !== td) return { ok: false, msg: 'Ticking works for today\'s Training Day only (TD ' + td + '). Choose TD ' + td + ' above.' };
  phase = phase === 'OUT' ? 'OUT' : 'IN'; sns = (sns || []).map(function (x) { return String(x).toUpperCase(); }); if (!sns.length) return { ok: false, msg: 'Tick at least one cadet.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var nowT = Utilities.formatDate(new Date(), TZ, 'HH:mm'), cell = ss.getSheetByName('ATTENDANCE'), done = 0, skip = [], by = w.tag, mine = {};
    cadets_(ss, true).forEach(function (r) { if (!w.cos.length || w.cos.indexOf(r.COMPANY) >= 0) mine[String(r['STUDENT NUMBER']).toUpperCase()] = r; });
    sns.forEach(function (sn) {
      var p = mine[sn]; if (!p) { skip.push(sn + ' is not an active cadet of your company'); return; }
      var io = ioFind_(ss, td, sn), row = attRow_(ss, sn, p.NAME, p.BATTALION, p.COMPANY, p.PLATOON);
      if (phase === 'IN') {
        if (io) { skip.push(p.NAME + ' is already recorded'); return; }
        var res = nowT > LATE_AFTER ? 'L' : 'P'; ioAdd_(ss, td, sn, p.NAME, nowT, by); cell.getRange(row, 5 + td).setValue(res);
        scanSh_(ss).appendRow([stamp_(), td, sn, p.NAME, 'IN ' + nowT + ' ' + res + ' (TICK)', by]); done++;
      } else {
        if (!io || !io.tin || io.tin === 'MANUAL') { skip.push(p.NAME + ' has no time-in yet'); return; }
        if (io.out) { skip.push(p.NAME + ' is already recorded (OUT ' + io.out + ')'); return; }
        if (mins_(nowT) - mins_(io.tin) < MIN_STAY_MIN) { skip.push(p.NAME + ': the final attendance opens at ' + hhmm_(mins_(io.tin) + MIN_STAY_MIN)); return; }
        ioSet_(ss, io, { out: nowT, outBy: by }); scanSh_(ss).appendRow([stamp_(), td, sn, p.NAME, 'OUT ' + nowT + ' (TICK)', by]); done++;
      }
    });
    log_(ss, 'ATTENDANCE', w.u.name, 'Tick list saved TIME-' + phase + ' for ' + done + ' cadet(s), TD ' + td);
    return { ok: true, saved: done, skipped: skip };
  } finally { lock.releaseLock(); }
}
// ---- weekday reporting ----
function repSetup_(ss) {
  var s = sh_(ss, 'Reporting Setup', REP_SETUP), v = vals_(s), o = {}; v.forEach(function (r) { if (r[0]) o[String(r[0]).toUpperCase()] = r[1]; });
  if (o['REQUIRED HOURS PER WEEK'] === undefined && o['REQUIRED HOURS PER TERM'] !== undefined) { v.forEach(function (r, i) { if (String(r[0]).toUpperCase() === 'REQUIRED HOURS PER TERM') s.getRange(i + 2, 1).setValue('REQUIRED HOURS PER WEEK'); }); o['REQUIRED HOURS PER WEEK'] = o['REQUIRED HOURS PER TERM']; }   // the 20 hours are PER WEEK (the old label said per term)
  REP_DEF.forEach(function (d) { if (o[d[0]] === undefined || o[d[0]] === '') { s.appendRow([d[0], d[1]]); o[d[0]] = d[1]; } });
  try { var pp = PropertiesService.getScriptProperties(); if (!pp.getProperty('REP_CLOSE_2359')) { var cr = v.map(function (r) { return String(r[0]).toUpperCase(); }).indexOf('OFFICE CLOSES'); if (cr >= 0 && /17:00/.test(String(o['OFFICE CLOSES'] instanceof Date ? Utilities.formatDate(o['OFFICE CLOSES'], TZ, 'HH:mm') : o['OFFICE CLOSES']))) { var cc = s.getRange(cr + 2, 2); cc.setNumberFormat('@'); cc.setValue('23:59'); o['OFFICE CLOSES'] = '23:59'; } pp.setProperty('REP_CLOSE_2359', '1'); } } catch (e5) {}   // one time: the old 17:00 closing becomes 23:59 (open until midnight)
  var t = function (x, f) { if (x instanceof Date) return Utilities.formatDate(x, TZ, 'HH:mm'); x = String(x || ''); return /^\d{1,2}:\d{2}/.test(x) ? ('0' + x).slice(-5) : f; };
  return { req: Number(o['REQUIRED HOURS PER WEEK']) || 20, minMin: Number(o['MINIMUM MINUTES PER SESSION']) || 30, maxH: Number(o['MAX HOURS COUNTED PER DAY']) || 8, opens: t(o['OFFICE OPENS'], '08:00'), closes: t(o['OFFICE CLOSES'], '17:00') };
}
function repWho_(token) { var w = who_(token), u = w.u; if (!((u.role === 'OFFICER' && u.approved) || (u.role === 'CADET' && isCocc_(u)))) throw new Error('Weekday reporting is for Cadet Officers and COCC cadets only.'); return w; }
function repWeekday_(d) { var p = String(d).split('-'), g = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay(); return g >= 1 && g <= 6; }   // Monday to Saturday
function repTerm_(c, d) { var te = c.te || [5, 10, 15]; for (var t = 0; t < 3; t++) { var last = c.tds[te[t] - 1]; if (!last || d <= last) return t; } return 2; }   // a term is closed only when its last TD date is set and already passed: with no TD dates yet, reports belong to Prelim
// Google Sheets turns "2026-11-23" and "10:20" into real date / time values unless the cell is text; those come back as Date objects and the OPEN entry of today was then not recognised
// (time-in stayed green, time-out stayed grey, duplicates appeared). Every date / time read here is turned back into text.
function repRows_(ss) {
  var s = sh_(ss, 'Weekday Reports', REP_HEAD); fixHead_(s, REP_HEAD); var tz = ss.getSpreadsheetTimeZone() || TZ;
  return objs_(s, REP_HEAD).map(function (r) {
    if (r.DATE instanceof Date) r.DATE = Utilities.formatDate(r.DATE, tz, 'yyyy-MM-dd');
    ['TIME IN', 'TIME OUT'].forEach(function (k) { if (r[k] instanceof Date) r[k] = Utilities.formatDate(r[k], tz, 'HH:mm'); });
    ['TIME IN', 'TIME OUT'].forEach(function (k) { if (/^\d:\d{2}$/.test(String(r[k]))) r[k] = '0' + r[k]; });
    return r;
  });
}
// minutes counted per Training Term for every person: { SN: [prelim, midterm, final] } (sessions of the status OK, at most MAX HOURS per day)
// Hours that count: per day at most "max hours per day", per week (Monday to Sunday) at most "required hours per week" (extra hours do not carry over to another week). Returned per person and term, in minutes.
function wkKey_(d) { var p = String(d).slice(0, 10).split('-'), t = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])), g = (t.getUTCDay() + 6) % 7; t = new Date(t.getTime() - g * 86400000); return t.toISOString().slice(0, 10); }
function repMinutes_(ss, c, wk) {
  var set = repSetup_(ss), per = {}, out = {}, wkOut = {};
  repRows_(ss).forEach(function (r) { if (r.STATUS !== 'OK' || !r['APPROVED BY']) return; var k = String(r['STUDENT NUMBER']).toUpperCase() + '|' + String(r.DATE).slice(0, 10); per[k] = (per[k] || 0) + (Number(r.MINUTES) || 0); });
  var used = {}; Object.keys(per).sort(function (a, b) { var x = a.split('|')[1], y = b.split('|')[1]; return x < y ? -1 : x > y ? 1 : a < b ? -1 : 1; }).forEach(function (k) {
    var x = k.split('|'), wkk = x[0] + '|' + wkKey_(x[1]), left = Math.max(0, set.req * 60 - (used[wkk] || 0)), m = Math.min(per[k], set.maxH * 60, left), t = repTerm_(c, x[1]);
    used[wkk] = (used[wkk] || 0) + m; out[x[0]] = out[x[0]] || [0, 0, 0]; out[x[0]][t] += m; });
  if (wk) { var cur = wkKey_(today_()); Object.keys(used).forEach(function (k) { var p = k.split('|'); if (p[1] === cur) wkOut[p[0]] = used[k]; }); return { term: out, week: wkOut }; }
  return out;
}
function repToday(token) {
  var w = repWho_(token), ss = w.ss, u = w.u, set = repSetup_(ss), td = today_(), now = Utilities.formatDate(new Date(), TZ, 'HH:mm'), c = { tds: tds_(ss), te: termEnds_(ss) }, mm_ = repMinutes_(ss, c, true), min = mm_.term[u.sn.toUpperCase()] || [0, 0, 0], wkMin = mm_.week[u.sn.toUpperCase()] || 0, te_ = c.te || [5, 10, 15];
  var mine = repRows_(ss).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === u.sn.toUpperCase(); }).reverse(), open = mine.filter(function (r) { return r.STATUS === 'OPEN' && String(r.DATE).slice(0, 10) === td; })[0];
  return { today: td, now: now, weekday: repWeekday_(td), opens: set.opens, closes: set.closes, req: set.req, week: r2_(wkMin / 60), weekPct: Math.min(100, r2_(wkMin / 60 / set.req * 100)), minMin: set.minMin, open: open ? { tin: String(open['TIME IN']) } : null,
    approver: u.role === 'OFFICER' ? 'a Training Team member' : 'a Cadet Officer or a Training Team member', terms: TERMS.map(function (n, i) { var rq = set.req * (te_[i] - (i ? te_[i - 1] : 0)); return { name: n, hours: r2_(min[i] / 60), req: rq, pct: Math.min(100, r2_(min[i] / 60 / rq * 100)) }; }),
    list: mine.slice(0, 40).map(function (r) { return { date: String(r.DATE).slice(0, 10), tin: String(r['TIME IN']), tout: String(r['TIME OUT']), min: Number(r.MINUTES) || 0, act: r.ACTIVITY, status: r.STATUS, note: r.NOTE, appr: r['APPROVED BY'] || '' }; }) };
}
function repIn(token) {
  var w = repWho_(token), ss = w.ss, u = w.u, set = repSetup_(ss), td = today_(), now = Utilities.formatDate(new Date(), TZ, 'HH:mm');
  if (!repWeekday_(td)) return { ok: false, msg: 'Weekday reporting is Monday to Saturday only.' };
  if (now < set.opens || now >= set.closes) return { ok: false, msg: 'Reporting is open from ' + set.opens + ' to ' + set.closes + '.' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var mine = repRows_(ss).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === u.sn.toUpperCase() && r.STATUS === 'OPEN'; });
    var sh = sh_(ss, 'Weekday Reports', REP_HEAD);
    mine.forEach(function (r) { if (String(r.DATE).slice(0, 10) < td) { sh.getRange(r._row, 6, 1, 5).setValues([['NO TIME-OUT', 0, r.ACTIVITY || '', 'NO TIME-OUT', 'No time-out: counted 0 hours']]); } });
    if (mine.some(function (r) { return String(r.DATE).slice(0, 10) === td; })) return { ok: false, msg: 'You already timed in. Time out first.' };
    var nr = sh.getLastRow() + 1, rg = sh.getRange(nr, 1, 1, REP_HEAD.length); rg.setNumberFormat('@');   // text cells: the date and the time stay exactly as written
    rg.setValues([[td, u.sn, u.name, u.role === 'OFFICER' ? 'CADET OFFICER' : 'COCC', now, '', '', '', 'OPEN', '', '', '']]);
    log_(ss, 'REPORT', u.name, 'Weekday reporting TIME-IN ' + now); return { ok: true, msg: 'Time-in recorded at ' + now + '. Do not forget to time out before ' + set.closes + '.' };
  } finally { lock.releaseLock(); }
}
function repOut(token, activity) {
  var w = repWho_(token), ss = w.ss, u = w.u, set = repSetup_(ss), td = today_(), now = Utilities.formatDate(new Date(), TZ, 'HH:mm'); activity = String(activity || '').trim();
  if (activity.length < 3 || activity.length > 200) return { ok: false, msg: 'Write what you did today (3 to 200 characters).' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var r = repRows_(ss).filter(function (x) { return String(x['STUDENT NUMBER']).toUpperCase() === u.sn.toUpperCase() && x.STATUS === 'OPEN' && String(x.DATE).slice(0, 10) === td; })[0]; if (!r) return { ok: false, msg: 'You have no time-in today.' };
    var out = now > set.closes ? set.closes : now, m = Math.max(0, mins_(out) - mins_(String(r['TIME IN']))), ok = m >= set.minMin;
    sh_(ss, 'Weekday Reports', REP_HEAD).getRange(r._row, 6, 1, 5).setValues([[out, ok ? m : 0, activity, ok ? 'OK' : 'SHORT', ok ? '' : 'Less than ' + set.minMin + ' minutes: not counted']]);
    log_(ss, 'REPORT', u.name, 'Weekday reporting TIME-OUT ' + out + ' (' + m + ' min)');
    return { ok: true, counted: ok, minutes: m, msg: ok ? 'Time-out recorded at ' + out + '. ' + r2_(m / 60) + ' hour(s) counted.' : 'Time-out recorded, but less than ' + set.minMin + ' minutes: not counted.' };
  } finally { lock.releaseLock(); }
}
// Training Staff / Admin: the latest weekday reports and the hours per person; a wrong or doubtful entry can be voided.
function repLog(token) {
  var w = staffOnly_(token), ss = w.ss; try { repDedup_(ss); } catch (e) {}
  var c = { tds: tds_(ss), te: termEnds_(ss) }, set = repSetup_(ss), mins = repMinutes_(ss, c), rows = repRows_(ss), names = {};
  rows.forEach(function (r) { names[String(r['STUDENT NUMBER']).toUpperCase()] = r.NAME; });
  var totals = Object.keys(names).sort(function (a, b) { return names[a] < names[b] ? -1 : 1; }).map(function (k) { var m = mins[k] || [0, 0, 0]; return { sn: k, name: names[k], h: m.map(function (x) { return r2_(x / 60); }) }; });
  return { req: set.req, termReq: (function () { var te = c.te || [5, 10, 15]; return [0, 1, 2].map(function (i) { return set.req * (te[i] - (i ? te[i - 1] : 0)); }); })(), totals: totals, rows: rows.slice(-120).reverse().map(function (r) { return { row: r._row, date: String(r.DATE).slice(0, 10), name: r.NAME, role: r.ROLE, tin: String(r['TIME IN']), tout: String(r['TIME OUT']), min: Number(r.MINUTES) || 0, act: r.ACTIVITY, status: r.STATUS, note: r.NOTE, appr: r['APPROVED BY'] || '', sn: String(r['STUDENT NUMBER']) }; }) };
}
// Approval: a session counts only after it is approved. COCC cadets: any Cadet Officer, Training Staff or Admin. Cadet Officers: Training Staff or Admin only (never self-approval).
function repCan_(u, r) { if (String(r['STUDENT NUMBER']).toUpperCase() === String(u.sn).toUpperCase()) return false; if (u.staff) return true; return u.role === 'OFFICER' && u.approved && r.ROLE === 'COCC'; }
function repReview(token) {
  var w = who_(token), u = w.u; if (!(u.staff || (u.role === 'OFFICER' && u.approved))) throw new Error('Not allowed.');
  var list = repRows_(w.ss).filter(function (r) { return r.STATUS === 'OK' && !r['APPROVED BY'] && repCan_(u, r); });
  return { list: list.slice(-100).reverse().map(function (r) { return { row: r._row, date: String(r.DATE).slice(0, 10), name: r.NAME, role: r.ROLE, tin: String(r['TIME IN']), tout: String(r['TIME OUT']), min: Number(r.MINUTES) || 0, act: r.ACTIVITY }; }) };
}
function repApprove(token, rows) {
  var w = who_(token), u = w.u; if (!(u.staff || (u.role === 'OFFICER' && u.approved))) return { ok: false, msg: 'Not allowed.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var s = sh_(w.ss, 'Weekday Reports', REP_HEAD), n = 0; fixHead_(s, REP_HEAD); if (!Array.isArray(rows)) rows = [rows];
    rows.forEach(function (row) { row = Number(row); if (!(row >= 2 && row <= s.getLastRow())) return; var r = obj_(REP_HEAD, s.getRange(row, 1, 1, REP_HEAD.length).getValues()[0], row);
      if (r.STATUS !== 'OK' || r['APPROVED BY'] || !repCan_(u, r)) return; s.getRange(row, 11, 1, 2).setValues([[u.name, stamp_()]]); n++; });
    if (n) log_(w.ss, 'REPORT', u.name, 'Approved ' + n + ' weekday report(s)'); return { ok: true, n: n, msg: n ? n + ' report(s) approved.' : 'Nothing to approve (already approved, or not yours to approve).' };
  } finally { lock.releaseLock(); }
}
function repVoid(token, row, note) {
  var w = staffOnly_(token), s = sh_(w.ss, 'Weekday Reports', REP_HEAD); row = Number(row); note = String(note || '').trim().slice(0, 150);
  if (!(row >= 2 && row <= s.getLastRow())) return { ok: false, msg: 'Entry not found. Reload the list.' }; if (!note) return { ok: false, msg: 'Write the reason.' };
  var r = obj_(REP_HEAD, s.getRange(row, 1, 1, REP_HEAD.length).getValues()[0], row); if (r.STATUS === 'VOID') return { ok: false, msg: 'Already voided.' };
  s.getRange(row, 9, 1, 2).setValues([['VOID', 'Voided by ' + w.u.name + ': ' + note]]); log_(w.ss, 'REPORT', w.u.name, 'Voided weekday report of ' + r.NAME + ' (' + String(r.DATE).slice(0, 10) + '): ' + note); return { ok: true };
}
// Staff: give a time-out to an entry that stayed OPEN (the cadet could not time out).
// Admin: entries with a time-in but no time-out (the portal closed too early, or the officer forgot): add the time-out with a reason, in one go
// Entries the Admin can complete: no time-out at all, or a time-out that the old 17:00 closing time cut short
function missedKind_(r, t) { var d = String(r.DATE).slice(0, 10); if (d >= t) return ''; if (r.STATUS === 'NO TIME-OUT' || r.STATUS === 'OPEN') return 'NONE'; if ((r.STATUS === 'OK' || r.STATUS === 'SHORT') && String(r['TIME OUT']).slice(0, 5) === '17:00' && !r['APPROVED BY'] && !/^Time-out (added|corrected) by /.test(String(r.NOTE || ''))) return 'CUT'; return ''; }
function repMissed(token) {
  var w = adminOnly_(token), ss = w.ss, t = today_(), set = repSetup_(ss);
  return { closes: set.closes, rows: repRows_(ss).filter(function (r) { return missedKind_(r, t) !== ''; }).map(function (r) { return { row: r._row, date: String(r.DATE).slice(0, 10), name: r.NAME, role: r.ROLE, tin: String(r['TIME IN']), tout: String(r['TIME OUT'] || ''), min: Number(r.MINUTES) || 0, act: r.ACTIVITY || '', status: r.STATUS, kind: missedKind_(r, t) }; }).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : a.name < b.name ? -1 : 1; }) };
}
// Admin: delete missed / cut time-out entries (VIE, Dec 13). Only entries that are in the Missed or cut time-outs list can be deleted.
function repDelMissed(token, rows, reason) {
  var w = adminOnly_(token), ss = w.ss, t = today_(), s = sh_(ss, 'Weekday Reports', REP_HEAD); reason = String(reason || '').trim().slice(0, 150); if (!reason) return { ok: false, msg: 'Write the reason.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var want = {}; (rows || []).forEach(function (n) { want[Number(n)] = 1; }); var del = repRows_(ss).filter(function (r) { return want[r._row] && missedKind_(r, t) !== ''; });
    if (!del.length) return { ok: false, msg: 'Nothing to delete. Reload the list.' };
    del.sort(function (a, b) { return b._row - a._row; }).forEach(function (r) { delRow_(s, r._row); });
    log_(ss, 'REPORT', w.u.name, 'Deleted ' + del.length + ' missed / cut time-out entr' + (del.length === 1 ? 'y' : 'ies') + ': ' + del.slice(0, 15).map(function (r) { return r.NAME + ' ' + String(r.DATE).slice(0, 10); }).join('; ') + '. Reason: ' + reason);
    return { ok: true, n: del.length, msg: 'Deleted ' + del.length + ' entr' + (del.length === 1 ? 'y' : 'ies') + '.' };
  } finally { lock.releaseLock(); }
}
function repFixMissed(token, items, reason, approve) {
  var w = adminOnly_(token), ss = w.ss, set = repSetup_(ss), s = sh_(ss, 'Weekday Reports', REP_HEAD); reason = String(reason || '').trim().slice(0, 150);
  if (reason.length < 5) return { ok: false, msg: 'Write the reason (at least 5 characters).' }; if (!Array.isArray(items) || !items.length) return { ok: false, msg: 'Tick at least one entry.' };
  var n = 0, skip = [], lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    items.forEach(function (it) {
      var row = Number(it.row), out = String(it.out || '').trim(); if (!(row >= 2 && row <= s.getLastRow())) return;
      var r = obj_(REP_HEAD, s.getRange(row, 1, 1, REP_HEAD.length).getValues()[0], row), who = r.NAME + ' (' + String(r.DATE).slice(0, 10) + ')';
      if (!missedKind_(r, today_())) { skip.push(who + ': not waiting for a time-out'); return; }
      if (!/^\d{1,2}:\d{2}$/.test(out)) { skip.push(who + ': write the time like 19:30'); return; } out = ('0' + out).slice(-5);
      if (out > '23:59') { skip.push(who + ': time is beyond 23:59'); return; }
      var m = mins_(out) - mins_(String(r['TIME IN'])); if (m <= 0) { skip.push(who + ': the time-out must be after the time-in (' + r['TIME IN'] + ')'); return; }
      var ok = m >= set.minMin; if (!ok) { skip.push(who + ': only ' + m + ' minutes (minimum ' + set.minMin + ')'); return; }
      s.getRange(row, 6, 1, 5).setValues([[out, m, String(r.ACTIVITY || '').replace(/^NO TIME-OUT$/, '') || 'Time-out added by the Admin', 'OK', (r.STATUS === 'NO TIME-OUT' || r.STATUS === 'OPEN' ? 'Time-out added by ' : 'Time-out corrected by ') + w.u.name + ': ' + reason]]);
      if (approve && !r['APPROVED BY']) s.getRange(row, 11, 1, 2).setValues([[w.u.name, stamp_()]]); n++;
      log_(ss, 'REPORT', w.u.name, 'Added time-out ' + out + ' to the weekday report of ' + r.NAME + ' (' + String(r.DATE).slice(0, 10) + '): ' + reason);
    });
  } finally { lock.releaseLock(); }
  return { ok: true, n: n, skip: skip, msg: n + ' entr' + (n === 1 ? 'y' : 'ies') + ' fixed' + (approve ? ' and approved' : ' (waiting for approval)') + '.' + (skip.length ? ' Not fixed: ' + skip.join('; ') + '.' : '') };
}
function repClose(token, row, out, activity) {
  var w = staffOnly_(token), ss = w.ss, set = repSetup_(ss), s = sh_(ss, 'Weekday Reports', REP_HEAD); row = Number(row); out = String(out || '').trim(); activity = String(activity || '').trim().slice(0, 200) || 'Closed by staff';
  if (!/^\d{1,2}:\d{2}$/.test(out)) return { ok: false, msg: 'Write the time out like 17:00.' }; out = ('0' + out).slice(-5);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (!(row >= 2 && row <= s.getLastRow())) return { ok: false, msg: 'Entry not found. Reload the list.' };
    var r = obj_(REP_HEAD, s.getRange(row, 1, 1, REP_HEAD.length).getValues()[0], row); if (r.STATUS !== 'OPEN') return { ok: false, msg: 'This entry is not OPEN any more.' };
    if (mins_(out) < mins_(String(r['TIME IN']))) return { ok: false, msg: 'The time out is earlier than the time in (' + r['TIME IN'] + ').' };
    if (out > set.closes) out = set.closes;
    var m = Math.max(0, mins_(out) - mins_(String(r['TIME IN']))), ok = m >= set.minMin;
    s.getRange(row, 6, 1, 5).setValues([[out, ok ? m : 0, activity, ok ? 'OK' : 'SHORT', (ok ? '' : 'Less than ' + set.minMin + ' minutes: not counted. ') + 'Closed by ' + w.u.name]]);
    log_(ss, 'REPORT', w.u.name, 'Closed weekday report of ' + r.NAME + ' (' + String(r.DATE).slice(0, 10) + ') time-out ' + out); return { ok: true, msg: 'Closed.' };
  } finally { lock.releaseLock(); }
}
// Automatic: a repeated entry (same person, same day, same time in) is voided by the system. Runs when someone times in and when the staff opens the log.
function repDedup_(ss) {
  var s = sh_(ss, 'Weekday Reports', REP_HEAD), seen = {}, n = 0;
  repRows_(ss).forEach(function (r) {
    if (r.STATUS === 'VOID') return; var k = String(r['STUDENT NUMBER']).toUpperCase() + '|' + String(r.DATE).slice(0, 10) + '|' + String(r['TIME IN']);
    if (seen[k]) { s.getRange(r._row, 9, 1, 2).setValues([['VOID', 'Duplicate entry (removed automatically)']]); n++; } else seen[k] = 1;
  });
  if (n) log_(ss, 'REPORT', 'SYSTEM', 'Voided ' + n + ' duplicate weekday entr' + (n === 1 ? 'y' : 'ies'));
  return n;
}
function squadView(token) {
  var w = who_(token), u = w.u; if (u.role !== 'CADET' || u['SQUAD LEADER'] !== 'YES' || !u.SQUAD) throw new Error('This page is for Squad Leaders only.');
  var c = ctx_(w.ss), list = cadets_(w.ss, false).filter(function (r) { return r.BATTALION === u.BATTALION && r.COMPANY === u.COMPANY && r.PLATOON === u.PLATOON && r.SQUAD === u.SQUAD; }).sort(function (a, b) { return a.NAME < b.NAME ? -1 : 1; });
  return { inCharge: (inCharge_(w.ss)[u.COMPANY] || []), squad: u.SQUAD, unit: u.COMPANY + ' / ' + u.PLATOON, tds: c.tds, members: list.map(function (r) {
    var sn = r['STUDENT NUMBER'], off = r.STATUS === 'ACTIVE', g = off ? calc_(c, sn) : null, att = (c.att[sn] || []).map(function (x) { return x === 'P' || x === 'L' || x === 'A' || x === 'M' ? x : ''; }), mer = 0, dem = 0;
    (c.apt[sn] || []).forEach(function (x) { if (x.type === 'MERIT') mer += x.pts; else dem += x.pts; });
    return { sn: sn, name: r.NAME, me: sn === u.sn, leader: r['SQUAD LEADER'] === 'YES', sqRole: r['SQUAD ROLE'], status: r.STATUS, official: off, abs: g ? g.abs : 0, dropped: g ? g.dropped : false, warned: g ? !g.dropped && g.abs >= WARN_AT : false, att: att, merits: mer, demerits: dem };
  }) };
}

// ---------- email notices (once each, logged in the Notices tab) ----------
function runNotices_(ss, max, only, noFill) {
  var log = ss.getSheetByName('Notices'), done = {}; vals_(log).forEach(function (r) { done[r[0]] = 1; });
  var c = ctx_(ss), sent = 0, quota = 0; try { quota = MailApp.getRemainingDailyQuota(); } catch (e) {} if (quota && quota < max) max = quota;
  if (!only) { if (!noFill) fillAbsent_(ss); c = ctx_(ss); }
  var send = function (key, to, subject, name, inner, note) {
    var keys = [].concat(key).filter(function (k) { return !done[k]; }); // a summary email carries several keys (one per task); each is logged so it is not sent again
    if (sent >= max || !keys.length || !to) return; try { sendMail_({ to: to, name: UNIT, subject: subject, htmlBody: mailShell_(name, inner, note) }); keys.forEach(function (k) { log.appendRow([k, stamp_(), to]); done[k] = 1; }); sent++; return true; } catch (e) {}
  };
  if (!only) try { taskReminders_(ss, send, done); } catch (et) {}
  cadets_(ss, true).forEach(function (r) {
    if (only && r['STUDENT NUMBER'] !== only) return;
    var sn = r['STUDENT NUMBER'], g = calc_(c, sn), url = '';
    try { url = portalUrl_(); } catch (e) {}
    if (g.dropped) send('DROP|' + sn, r.EMAIL, UNIT + ': You are now UNOFFICIALLY DROPPED (' + g.abs + ' absences)', r.NAME, '<p>Our records show you now have <b>' + g.abs + ' absences</b>. The maximum allowed is ' + (DROP_AT - 1) + ' absences, so you are classified as <b style="color:#c0392b">UNOFFICIALLY DROPPED</b>.</p>', ATT_NOTE);
    else if (g.abs >= WARN_AT) send('ABS|' + sn, r.EMAIL, UNIT + ': Attendance warning (' + g.abs + ' absences)', r.NAME, '<p>This is a warning. You now have <b>' + g.abs + ' absences</b>.</p><p>The maximum allowed is ' + (DROP_AT - 1) + ' absences. <b>Once you reach ' + DROP_AT + ' absences, you will be classified as UNOFFICIALLY DROPPED.</b> Each absence also deducts ' + ABS_PENALTY + ' points from your aptitude.</p>', ATT_NOTE);
    if (!g.dropped) g.terms.forEach(function (t) {
      if (t.done) send('TERM|' + t.name + '|' + sn, r.EMAIL, UNIT + ': Your ' + t.name + ' grade is now available', r.NAME, '<p>The <b>' + t.name + '</b> term has finished. You can now log in to the portal to view your attendance, aptitude, quizzes, exam and ' + t.name + ' grade.</p><p>Please review them and <b>confirm that the record is accurate</b>, or send a concern if something is wrong.</p>' + (url ? '<p><a href="' + url + '">Open the portal</a></p>' : ''), ATT_NOTE);
    });
  });
  return sent;
}
// Hourly and automatic (no menu): clean the AER (sample / empty rows, officers and staff moved to PERSONNEL), carry-over cadets, registrar check + QR emails, absence / drop / term notices, GRADES tab.
function runNoticesTrigger() {
  if (!throttle_('NOTICES', 40 * 60000)) return;   // the hourly trigger is allowed; repeated calls from anywhere else are not
  var lock = LockService.getScriptLock(); if (!lock.tryLock(25000)) return; LOCK_N_++; var ss;
  try {
    ss = ss_();
    try { cleanAER_(ss); } catch (e1) {}
    try { prepareNewSemester_(ss); } catch (e2) {}
    try { applyDrops_(ss); } catch (e2a) {}
    try { autoPendDrop_(ss); } catch (e2p) {}   // no hard copy by TD PEND_DROP_TD = dropped (once)
    try { releaseUnregistered_(ss, false); } catch (e2b) {}
    try { recheckRegistrar_(ss); } catch (e3) {}
    try { slotsReport_(ss); } catch (e3a) {}
    try { fillAbsent_(ss); } catch (e3f) {}
    try { updateGrades_(ss); } catch (e5) {}
    try { inqUnitSync_(ss); } catch (e6) {}
  } finally { LOCK_N_--; lock.releaseLock(); }
  // emails after the lock is released: sending can take minutes, and the portal must keep saving meanwhile
  mailRun_(function () {
    try { flushMailQueue_(ss); } catch (eq) {}
    try { runNotices_(ss, 400, '', true); } catch (e4) {}
    try { unitChangeMail_(ss); } catch (e4u) {}
    try { autoPendRemind_(ss); } catch (e4p) {}   // hard copy reminder (from TD PEND_FROM_TD)
  });
}
function mailRun_(fn) {
  var p = PropertiesService.getScriptProperties(), t = Number(p.getProperty('MAILRUN') || 0);
  if (t && Date.now() - t < 360000) return false;
  p.setProperty('MAILRUN', String(Date.now()));
  try { fn(); } finally { p.setProperty('MAILRUN', '0'); }
  return true;
}
function sendNoticesNow() { if (!uiOk_()) return; var n = runNotices_(ss_(), 400); SpreadsheetApp.getUi().alert('Notices sent: ' + n); }
function ensureTriggers_() { // an hourly safety run + the sheet reacts by itself when someone edits / pastes / imports data
  try {
    var book = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActive(), mine = { runNoticesTrigger: 1, onSheetEdit: 1, onSheetChange: 1, dailyBackup: 1 };
    ScriptApp.getProjectTriggers().forEach(function (t) { if (mine[t.getHandlerFunction()]) ScriptApp.deleteTrigger(t); });
    ScriptApp.newTrigger('runNoticesTrigger').timeBased().everyHours(1).create();
    ScriptApp.newTrigger('onSheetEdit').forSpreadsheet(book).onEdit().create();
    ScriptApp.newTrigger('onSheetChange').forSpreadsheet(book).onChange().create();
    ScriptApp.newTrigger('dailyBackup').timeBased().atHour(1).everyDays(1).create();
  } catch (e) {} // if it cannot be created here, run setup() once from the editor
}
// Automatic: whoever pastes / edits the sheet, the system reacts right away (no button to press). Changes made by the portal itself do not fire these triggers.
var WATCH = { 'REGISTRAR': ['reg'], 'AER': ['clean', 'prep', 'reg', 'units'], 'Admins': ['adm'], 'TD Schedule': ['notice', 'grades'], 'ATTENDANCE': ['notice', 'grades'], 'APTITUDE LOG': ['grades'], 'QUIZ-EXAM LOG': ['grades'], 'PERSONNEL': ['clean'] };
function onSheetEdit(e) {
  if (!evOk_(e)) return;
  try { auditEdit_(e); } catch (xa) {}
  var nm = ''; try { nm = e.range.getSheet().getName(); } catch (x) {} var acts = WATCH[nm]; if (acts) autoRun_(acts);
}
function onSheetChange(e) { if (!evOk_(e) || e.changeType === 'EDIT') return; autoRun_(['clean', 'prep', 'reg', 'adm', 'notice', 'grades']); }   // a normal cell edit is handled by onSheetEdit; running everything on every edit kept the portal waiting // inserted rows / imported data
// Cadets whose registration is complete are now shown as ACTIVE (it used to say OFFICIAL). Renames the old value once; safe to run again.
function migrateActive_(ss) {
  var a = ss.getSheetByName('AER'); if (!a || a.getLastRow() < 2) return; var c = ci_(AH, 'STATUS'), v = a.getRange(2, c, a.getLastRow() - 1, 1).getValues(), ch = false;
  v.forEach(function (r) { if (r[0] === 'OFFICIAL') { r[0] = 'ACTIVE'; ch = true; } else if (r[0] === 'NOT OFFICIAL') { r[0] = 'NOT ACTIVE'; ch = true; } });
  if (ch) a.getRange(2, c, v.length, 1).setValues(v);
}
function autoRun_(acts) {
  var lock = LockService.getScriptLock(); if (!lock.tryLock(25000)) return; LOCK_N_++; var ss, has = function (a) { return acts.indexOf(a) >= 0; };
  try {
    ss = ss_(); try { migrateActive_(ss); } catch (e00) {}
    if (has('adm')) try { syncAdmins_(ss); } catch (e0) {}
    if (has('clean')) { try { cleanAER_(ss); } catch (e1) {} try { syncRanks_(ss); } catch (e1r) {} try { syncNames_(ss); } catch (e1n) {} }
    if (has('prep')) { try { prepareNewSemester_(ss); } catch (e2) {} try { applyDrops_(ss); } catch (e2a) {} try { releaseUnregistered_(ss, false); } catch (e2b) {} }
    if (has('reg')) try { recheckRegistrar_(ss); } catch (e3) {}
    if (has('reg') || has('prep') || has('notice')) { try { autoUnits_(ss, true); } catch (e3b) {} }
    if (has('prep') || has('reg')) try { slotsReport_(ss); } catch (e3a) {}
    if (has('notice')) try { fillAbsent_(ss); } catch (e4f) {}
    if (has('grades')) try { updateGrades_(ss); } catch (e5) {}
  } finally { LOCK_N_--; lock.releaseLock(); }
  if (has('notice') || has('units')) mailRun_(function () {   // emails after the lock is released
    if (has('notice')) try { runNotices_(ss, 400, '', true); } catch (e4) {}
    if (has('units')) try { unitChangeMail_(ss); } catch (e4u) {}
  });
}
// Fallback: the sheet owner approves a Training Staff / Cadet Officer by username (rank and last name) from the menu (the Admin can also do it in the portal).
function approveFromMenu() {
  if (!uiOk_()) return; var ui = SpreadsheetApp.getUi(), r = ui.prompt('Approve account', 'username (rank and last name) of the Training Staff / Cadet Officer to approve:', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var ss = ss_(), a = acct_(ss, r.getResponseText());
  if (!a || (a.ROLE !== 'STAFF' && a.ROLE !== 'OFFICER')) { ui.alert('No officer or staff account with that username (rank and last name).'); return; }
  ss.getSheetByName('Accounts').getRange(a._row, ci_(ACC, 'APPROVED')).setValue('YES'); if (String(a.APPROVED).toUpperCase() !== 'YES') approvedMail_(a); ui.alert(a.NAME + ' is now approved and was notified by email.');
}
// Clean the AER tab: removes the sample cadet (AY-1234-56789), renumbers NR, and deletes the thousands of empty rows below the last record
// so only the current records stay. Safe to run again. New registrations are added automatically below the last record.
var SAMPLE_SN = 'AY123456789';
function cleanAER() {
  if (!uiOk_()) return; var ui = SpreadsheetApp.getUi();
  if (ui.alert('Clean AER tab', 'Move Cadet Officers / Training Staff to the PERSONNEL tab, remove the sample cadet and all empty rows below the last record? Real cadet records are NOT touched.', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  var r = cleanAER_(ss_()); ui.alert('AER cleaned. Records kept: ' + r.kept + '. Sample rows removed: ' + r.sample + '. Empty rows removed: ' + r.blank + '.');
}
// ---- AER / PERSONNEL maintenance. Only the first few columns are read for the blank-row checks, so it stays fast even when the tab has 50,000+ empty rows.
function isRec_(r) { return !!(String(r[0]).trim() || String(r[1]).trim() || String(r[4]).trim() || String(r[5]).trim()); } // r = columns B..G: LN, GN, MN, MI, STUDENT NUMBER, NAME
function keys_(sh) { var lr = sh.getLastRow(); return lr < 2 ? [] : sh.getRange(2, 2, lr - 1, 6).getValues(); }
// Deletes the empty rows that sit BETWEEN the header and the last record (e.g. records that start at row 50501). Returns how many rows were removed.
function compactBlankRows_(sh) {
  var k = keys_(sh), last = -1, runs = [], st = -1, removed = 0, i;
  for (i = 0; i < k.length; i++) if (isRec_(k[i])) last = i;
  for (i = 0; i <= last; i++) { if (!isRec_(k[i])) { if (st < 0) st = i; } else if (st >= 0) { runs.push([st, i - st]); st = -1; } }
  for (var j = runs.length - 1; j >= 0; j--) { delRows_(sh, runs[j][0] + 2, runs[j][1]); removed += runs[j][1]; }
  return removed;
}
function renumber_(sh) { // NR = 1, 2, 3... for real records only
  var k = keys_(sh), out = [], n = 0; if (!k.length) return;
  k.forEach(function (r) { out.push([isRec_(r) ? ++n : '']); }); sh.getRange(2, 1, out.length, 1).setValues(out);
}
// Moves every Cadet Officer / Training Staff row out of AER into the PERSONNEL tab (AER keeps Cadets / Cadettes only). Safe to run again.
function movePersonnel_(ss) {
  var a = ss.getSheetByName('AER'), p = pers_(ss); if (!a) return 0; var lr = a.getLastRow(); if (lr < 2) return 0;
  var iR = ci_(AH, 'ROLE'), iS = ci_(AH, 'STUDENT NUMBER'), roles = a.getRange(2, iR, lr - 1, 1).getValues(), have = {}, add = [], del = [];
  vals_(p).forEach(function (r) { have[String(r[iS - 1]).toUpperCase()] = 1; });
  for (var i = 0; i < roles.length; i++) { var role = String(roles[i][0]); if (role && role !== 'CADET') { var row = a.getRange(i + 2, 1, 1, AH.length).getValues()[0]; if (!have[String(row[iS - 1]).toUpperCase()]) add.push(row); del.push(i + 2); } }
  if (add.length) { var at = Math.max(p.getLastRow(), 1) + 1; p.getRange(at, 1, add.length, AH.length).setValues(add); }
  for (var k = del.length - 1; k >= 0; k--) delRow_(a, del[k]);
  renumber_(a); renumber_(p); return del.length;
}
function movePersonnelNow() { if (!uiOk_()) return; var n = movePersonnel_(ss_()); SpreadsheetApp.getUi().alert('Moved to the PERSONNEL tab: ' + n + ' Cadet Officer / Training Staff record(s). AER now has Cadets / Cadettes only.'); }
function normHeight_(v) {
  var s = String(v == null ? '' : v).trim().replace(/[’`´]/g, "'").replace(/[”“″]/g, '"'); if (!s) return null; if (/^[4-7]'(\d|1[01])?$/.test(s)) return null;   // already fine
  var m, ft = function (cm) { var ti = Math.round(cm / 2.54); return Math.floor(ti / 12) + "'" + (ti % 12); }, ok = function (cm) { return cm >= 120 && cm <= 230; };
  if ((m = s.match(/^(\d{3})(?:\.\d+)?\s*(?:cm|centimeters?|centimetres?)?$/i)) && ok(+s.replace(/[^0-9.]/g, ''))) return ft(parseFloat(s));
  if ((m = s.match(/^(\d)(?:\.(\d{1,2}))?\s*(?:m|meters?|metres?)$/i)) || (m = s.match(/^(1\.\d{2}|2\.[0-2]\d)$/))) { var mt = parseFloat(s); if (ok(mt * 100)) return ft(mt * 100); }
  if ((m = s.match(/^(\d)\s*(?:'|ft\.?|feet|foot|-|\s)\s*(\d{1,2})?\s*(?:"|in\.?|inches|inch)?$/i)) && +m[1] >= 4 && +m[1] <= 7) { var i2 = m[2] == null || m[2] === '' ? 0 : +m[2]; if (i2 <= 11) return m[1] + "'" + i2; }
  return null;
}
function cleanAER_(ss) {
  var a = ss.getSheetByName('AER'); if (!a) return { kept: 0, sample: 0, blank: 0 };
  var sample = 0, blank = 0, lr = a.getLastRow();
  // 1) sample cadet (bottom to top so the row numbers stay right)
  if (lr >= 2) {
    var v = a.getRange(2, 2, lr - 1, 6).getValues();
    for (var i = v.length - 1; i >= 0; i--) {
      var sn = String(v[i][4]).toUpperCase().replace(/[^A-Z0-9]/g, ''), ln = String(v[i][0]).trim().toUpperCase();
      if (sn === SAMPLE_SN || ln === 'SAMPLE') {
        delRow_(a, i + 2); sample++;
        ['ATTENDANCE', 'Accounts', 'Photos'].forEach(function (t) { // the same sample cadet in other tabs
          var s2 = ss.getSheetByName(t); if (!s2 || s2.getLastRow() < 2) return; var ids = s2.getRange(2, 1, s2.getLastRow() - 1, 1).getValues();
          for (var q = ids.length - 1; q >= 0; q--) if (String(ids[q][0]).toUpperCase().replace(/[^A-Z0-9]/g, '') === SAMPLE_SN) delRow_(s2, q + 2);
        });
      }
    }
  }
  try { // heights written in centimetres / metres / other spellings become feet and inches
    var hn = a.getLastRow() - 1, hc = ci_(AH, 'HEIGHT'); if (hn > 0) { var hr = a.getRange(2, hc, hn, 1), hv = hr.getValues(), hch = 0; hv.forEach(function (x) { var nh = normHeight_(x[0]); if (nh && nh !== String(x[0])) { x[0] = nh; hch++; } }); if (hch) { hr.setNumberFormat('@'); hr.setValues(hv); } }
  } catch (eh) {}
  // 2) empty rows ABOVE / between the records (e.g. the data starts at row 50501): delete them so the records move up under the header
  blank += compactBlankRows_(a);
  // 3) Cadet Officers / Training Staff go to PERSONNEL, then NR is renumbered 1..n
  try { movePersonnel_(ss); } catch (e0) {}
  renumber_(a);
  // 4) delete the empty rows below the last record (keep at least one row under the frozen header) and the unused columns on the right
  var k = keys_(a), last = 1; for (var j = k.length - 1; j >= 0; j--) if (isRec_(k[j])) { last = j + 2; break; }
  var keep = Math.max(last, a.getFrozenRows() + 1, 2), max = a.getMaxRows();
  if (max > keep) { blank += max - keep; delRows_(a, keep + 1, max - keep); }
  var mc = a.getMaxColumns(); if (mc > AH.length) a.deleteColumns(AH.length + 1, mc - AH.length);
  return { kept: Math.max(last - 1, 0), sample: sample, blank: blank };
}
// =====================================================================
// v13: audit log (who changed what), daily backup, offline scans, officer tick list, bulk attendance, dashboards, officer self-tasks
// =====================================================================
// An offline scan carries the day and the time it was really scanned ({d:'yyyy-MM-dd', t:'HH:mm'}). Only the last 3 days, never the future.
function atOk_(at) {
  if (!at || typeof at !== 'object') return null; var d = String(at.d || ''), t = String(at.t || ''); if (!dOk_(d) || !/^\d{2}:\d{2}$/.test(t)) return null;
  var td = today_(); if (d > td) return null; if ((new Date(td + 'T00:00:00Z').getTime() - new Date(d + 'T00:00:00Z').getTime()) > 3 * 86400000) return null;
  if (d === td && t > Utilities.formatDate(new Date(), TZ, 'HH:mm')) return null; return { d: d, t: t };
}
// ---- audit: whoever edits these tabs directly in the Google Sheet is written to the Activity Log (type SHEET EDIT) ----
var AUDIT_SHEETS = { 'AER': 1, 'ATTENDANCE': 1, 'Officer Attendance': 1, 'Staff Attendance': 1, 'Time In-Out': 1, 'Evaluations': 1, 'APTITUDE LOG': 1, 'QUIZ-EXAM LOG': 1, 'PERSONNEL': 1, 'TD Schedule': 1, 'Tasks': 1 };
function auditEdit_(e) {
  var rg = e.range, sh = rg.getSheet(), nm = sh.getName(); if (!AUDIT_SHEETS[nm] || rg.getRow() < 2) return;
  var who = ''; try { who = (e.user && e.user.getEmail()) || ''; } catch (x) {} if (!who) { try { who = Session.getActiveUser().getEmail(); } catch (x2) {} } who = who || 'sheet editor';
  var n = rg.getNumRows() * rg.getNumColumns(), lab = ''; try { lab = sh.getRange(rg.getRow(), 1, 1, Math.min(sh.getLastColumn(), 7)).getValues()[0].filter(function (x) { return String(x) !== ''; }).slice(0, 3).join(' '); } catch (x3) {}
  var d = n === 1 ? '[' + sh.getRange(1, rg.getColumn()).getValue() + '] ' + (e.oldValue === undefined ? '(empty)' : e.oldValue) + ' -> ' + (e.value === undefined ? '(cleared)' : e.value) : n + ' cells changed';
  log_(ss_(), 'SHEET EDIT', who, nm + ' ' + rg.getA1Notation() + ' ' + d + ' | ' + lab);
}
function logMany_(ss, type, by, list) { if (!list.length) return; var s = sh_(ss, 'Activity Log', ['TIMESTAMP', 'TYPE', 'BY', 'DETAIL']), t = stamp_(); s.getRange(s.getLastRow() + 1, 1, list.length, 4).setValues(list.map(function (d) { return [t, type, by, d]; })); }
var BACKUP_KEEP = 30, BACKUP_FOLDER = 'Backups', TASK_FOLDER = 'Task Files', DRIVE_MAIN = 'PNC ROTC Portal';
function driveSub_(name, legacy) {
  var mi = DriveApp.getFoldersByName(DRIVE_MAIN), main = mi.hasNext() ? mi.next() : DriveApp.createFolder(DRIVE_MAIN), si = main.getFoldersByName(name); if (si.hasNext()) return si.next();
  var li = DriveApp.getFoldersByName(legacy || name); while (li.hasNext()) { var f = li.next(); try { var ps = f.getParents(), inMain = false; while (ps.hasNext()) if (ps.next().getId() === main.getId()) inMain = true; if (inMain) continue; f.moveTo(main); if (f.getName() !== name) f.setName(name); return f; } catch (eM) {} }
  return main.createFolder(name);
}
// ---- daily backup: a copy of the whole sheet in the Drive folder "PNC ROTC Backups" (the last 30 copies are kept) ----
function backupRun_(by) {
  var ss = ss_(), fo = driveSub_(BACKUP_FOLDER, 'PNC ROTC Backups'), when = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HHmm'), nm = 'PNC ROTC Backup ' + when;
  DriveApp.getFileById(ss.getId()).makeCopy(nm, fo);
  // The other Google Sheets (Logs, Messages, Work) are backed up too; two groups in the same Sheet are copied once.
  var P = PropertiesService.getScriptProperties(), ids = {}, extra = 0; Object.keys(AUX_GROUPS).forEach(function (g) { var id = P.getProperty('AUX_' + g); if (id) (ids[id] = ids[id] || []).push(g); });
  Object.keys(ids).forEach(function (id) { try { DriveApp.getFileById(id).makeCopy('PNC ROTC Backup ' + ids[id].join('+') + ' ' + when, fo); extra++; } catch (e) { log_(ss, 'BACKUP', by, 'The other Sheet (' + ids[id].join('+') + ') could not be copied: ' + e.message); } });
  // keep the last BACKUP_KEEP copies of each kind (main, LOGS, MSG, ...)
  var K = {}, f = fo.getFiles(); while (f.hasNext()) { var x = f.next(), m = /^PNC ROTC Backup ([A-Z+]+) /.exec(x.getName()), k = m ? m[1] : 'MAIN'; (K[k] = K[k] || []).push(x); }
  var removed = 0; Object.keys(K).forEach(function (k) { var L = K[k].sort(function (a, b) { return a.getDateCreated() - b.getDateCreated(); }); while (L.length > BACKUP_KEEP) { L.shift().setTrashed(true); removed++; } });
  P.setProperty('LAST_BACKUP', stamp_() + '|' + nm);
  log_(ss, 'BACKUP', by, nm + ' saved in the Drive folder "' + DRIVE_MAIN + ' > ' + BACKUP_FOLDER + '"' + (extra ? ' (+ ' + extra + ' other Sheet copy/copies)' : '') + (removed ? ' (' + removed + ' old copy removed)' : ''));
  return { name: nm, on: stamp_() };
}
function trimNotes_(ss) { var s = ss.getSheetByName('Notifications'); if (!s) return 0; var n = s.getLastRow() - 1; if (n <= 3000) return 0; delRows_(s, 2, n - 2000); return n - 2000; }
function dailyBackup() { if (!throttle_('BACKUP', 20 * 3600000)) return; try { backupRun_('AUTO'); } catch (e) { log_(ss_(), 'BACKUP', 'AUTO', 'FAILED: ' + e.message); } try { trimNotes_(ss_()); } catch (eT) {} }
function backupStatus(token) { var w = need_(token); if (!adminTac_(w.u)) return { ok: false }; return { ok: true, b: backupInfo_() }; }
function backupNow(token) { adminTacOnly_(token); try { var r = backupRun_(ACTOR_); return { ok: true, name: r.name, on: r.on }; } catch (e) { return { ok: false, msg: 'The backup failed: ' + e.message + ' (the portal owner must allow Drive access: run setup() once from the editor).' }; } }
function backupNowMenu() { if (!uiOk_()) return; try { var r = backupRun_('MENU'); SpreadsheetApp.getUi().alert('Backup saved: ' + r.name); } catch (e) { SpreadsheetApp.getUi().alert('Backup failed: ' + e.message); } }
function backupInfo_() { var v = String(PropertiesService.getScriptProperties().getProperty('LAST_BACKUP') || '').split('|'); return { on: v[0] || '', name: v[1] || '' }; }

// ---- Cadet Officer attendance: tick list (Training Staff / Admin) ----
// ---- Attendance of the Training Team: recorded by the Admin Officer / Tactical Officer (Admin accounts). Each one sees his or her own record in My Profile. ----
function staffAtt_(ss) { var s = sh_(ss, 'Staff Attendance', SATT_HEAD); try { if (s.getLastColumn() < SATT_HEAD.length || String(s.getRange(1, 9).getValue()) !== 'REASON') s.getRange(1, 9).setValue('REASON').setFontWeight('bold').setBackground('#3b5a2a').setFontColor('#ffffff'); } catch (e) {} return s; }
function satWho_(token) { var w = need_(token); if (!w.u.admin && !adminNco_(w.u)) throw new Error('Only the Admin Officer, the Tactical Officer and the Admin NCO can record the attendance of the Training Staff.'); w.nco = !w.u.admin; return w; }   // PNC: the Admin NCO records the Training Staff only
function staffAttSheet(token, td) {
  var w = satWho_(token), m = {}, rsn = {}; vals_(Number(td) > 15 ? specSheet_(w.ss) : staffAtt_(w.ss)).forEach(function (r) { if (Number(r[0]) === Number(td)) { m[String(r[Number(td) > 15 ? 2 : 1]).toUpperCase()] = r[Number(td) > 15 ? 7 : 4]; if (Number(td) <= 15) rsn[String(r[1]).toUpperCase()] = String(r[8] || ''); } });
  return tseStaff_(w.ss).filter(function (a) { return !w.nco || a.ROLE === 'STAFF'; }).map(function (a) { var sn = String(a.USERNAME).toUpperCase(); return { sn: sn, name: a.NAME, unit: a._pos, code: String(m[sn] || ''), reason: rsn[sn] || '' }; });
}
function staffAttMark(token, raw, td, status, at, reason) {
  lockCheck_();
  var w = satWho_(token), ss = w.ss, sn = snFrom_(raw); td = Number(td); at = atOk_(at);
  if (!sn) return { ok: false, msg: 'Could not read an ID Number.' }; if (!tdOk_(ss, td)) return { ok: false, msg: 'Choose a TD.' };
  var me = tseStaff_(ss).filter(function (a) { return normSn_(a.USERNAME) === normSn_(sn); })[0]; if (!me) return { ok: false, msg: sn + ' is not an approved Training Team member.' }; if (w.nco && me.ROLE !== 'STAFF') return { ok: false, msg: nmFmt_(me.NAME) + ' is the ' + me._pos + '. The Admin NCO records the Training Staff only.' }; sn = String(me.USERNAME).toUpperCase();
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    DEFER_ = [];
    if (td > 15) { // special activity: counted as attendance, no merits for the staff
      var ps = specSheet_(ss), pv = vals_(ps), px = -1; pv.forEach(function (r, i) { if (Number(r[0]) === td && String(r[2]).toUpperCase() === sn) px = i; }); var nm2 = SPEC_NAMES[td], t2 = Utilities.formatDate(new Date(), TZ, 'HH:mm');
      if (status === 'E') return { ok: false, msg: 'Excused is not used for special activities.' };
      if (status === '') { if (px >= 0) delRow_(ps, px + 2); return { ok: true, name: me.NAME, sn: sn, result: '', msg: nmFmt_(me.NAME) + ': cleared (' + nm2 + ').' }; }
      if (px >= 0 && (status === undefined || status === null)) return { ok: true, dup: true, name: me.NAME, result: pv[px][7], msg: nmFmt_(me.NAME) + ' is already recorded for ' + nm2 + '.' };
      var rs = status === 'A' ? 'A' : 'P', rw = [td, nm2, sn, me.NAME, '', me._pos, '', rs, t2, w.u.name]; if (px >= 0) ps.getRange(px + 2, 1, 1, SPEC_HEAD.length).setValues([rw]); else ps.appendRow(rw);
      log_(ss, 'STAFF ATT', w.u.name, nm2 + ' (special): ' + me.NAME + ' ' + rs); return { ok: true, name: me.NAME, sn: sn, result: rs, msg: nmFmt_(me.NAME) + ': ' + nm2 + ' ' + (rs === 'A' ? 'ABSENT' : 'PRESENT') };
    }
    var s = staffAtt_(ss), v = vals_(s), row = 0, cur = ''; v.forEach(function (r, i) { if (Number(r[0]) === td && String(r[1]).toUpperCase() === sn) { row = i + 2; cur = r[4]; } });
    var res; if (status === 'P' || status === 'L' || status === 'A' || status === 'E' || status === '') res = status;
    else { if (cur === 'P' || cur === 'L') return { ok: true, dup: true, name: me.NAME, result: cur, msg: nmFmt_(me.NAME) + ' is already recorded (' + (cur === 'L' ? 'LATE' : 'PRESENT') + ').' }; var tds = tds_(ss); res = tds[td - 1] === (at ? at.d : today_()) && (at ? at.t : Utilities.formatDate(new Date(), TZ, 'HH:mm')) > LATE_AFTER ? 'L' : 'P'; }
    reason = String(reason || '').replace(/\s+/g, ' ').trim().slice(0, 200); if ((res === 'A' || res === 'E') && !reason && me.ROLE === 'STAFF') return { ok: false, msg: 'Type the reason why ' + nmFmt_(me.NAME) + ' is ' + (res === 'A' ? 'absent' : 'excused') + '.' };   // PNC: Training Staff (incl. Admin NCO) absences always have a reason (optional for the Admin Officer / Tactical Officer); no drop for the Training Team
    var by = w.u.name, meth = status === undefined || status === null ? 'QR' : 'MANUAL';
    if (res === '') { if (row) delRow_(s, row); }
    else if (row) s.getRange(row, 5, 1, 5).setValues([[res, by, meth, stamp_(), res === 'A' || res === 'E' ? mqTxt_(reason) : '']]);
    else s.appendRow([td, sn, me.NAME, me._pos, res, by, meth, stamp_(), res === 'A' || res === 'E' ? mqTxt_(reason) : '']);
    log_(ss, 'STAFF ATT', by, 'TD ' + td + ': ' + me.NAME + ' (' + sn + ') ' + (cur || '-') + ' -> ' + (res || 'cleared') + (reason && (res === 'A' || res === 'E') ? ' (reason: ' + reason + ')' : ''));
    return { ok: true, name: me.NAME, sn: sn, result: res, msg: nmFmt_(me.NAME) + ': ' + (res === 'L' ? 'LATE' : res === 'P' ? 'PRESENT' : res === 'A' ? 'ABSENT' : res === 'E' ? 'EXCUSED' : 'cleared') + (reason && (res === 'A' || res === 'E') ? ' (' + reason + ')' : '') };
  } finally { lock.releaseLock(); flushDefer_(); }
}
function staffAttTick(token, td, sns, status, reason) {
  var w0 = satWho_(token); td = Number(td); if (!tdOk_(w0.ss, td)) return { ok: false, msg: 'Choose a TD.' };
  sns = (sns || []).map(String); if (!sns.length) return { ok: false, msg: 'Tick at least one person.' };
  if (status === 'C') status = ''; if (['P', 'L', 'A', 'E', ''].indexOf(status) < 0) status = null;
  var done = 0, skip = []; sns.forEach(function (sn) { var r = staffAttMark(token, sn, td, status, null, reason); if (r.ok && !r.dup) done++; else skip.push(r.msg); });
  return { ok: true, saved: done, skipped: skip };
}
// My Profile (Training Team): my own attendance per Training Day.
function staffAttMine(token) {
  var w = need_(token), sn = String(w.u.sn).toUpperCase(), me = tseStaff_(w.ss).filter(function (a) { return String(a.USERNAME).toUpperCase() === sn; })[0];
  if (!me) return { listed: false };
  var att = []; vals_(staffAtt_(w.ss)).forEach(function (r) { if (String(r[1]).toUpperCase() === sn) att.push({ td: Number(r[0]), status: String(r[4]), method: String(r[6] || ''), reason: String(r[8] || '') }); });
  var sp = []; try { sp = specMine_(w.ss, sn); } catch (e) {} return { listed: true, att: att.sort(function (a, b) { return a.td - b.td; }), tds: tds_(w.ss), special: sp };
}
function officerTickSave(token, td, sns, status, reason) {
  var w0 = staffOnly_(token); td = Number(td); if (!tdOk_(w0.ss, td)) return { ok: false, msg: 'Choose a TD.' };
  sns = (sns || []).map(String); if (!sns.length) return { ok: false, msg: 'Tick at least one Cadet Officer.' };
  if (status === 'C') status = '';
  if (['P', 'L', 'A', 'E', ''].indexOf(status) < 0) status = null; // null = present, late only if after the time
  var done = 0, skip = []; sns.forEach(function (sn) { var r = officerMark(token, sn, td, status, null, reason); if (r.ok && !r.dup) done++; else skip.push(r.msg); });
  return { ok: true, saved: done, skipped: skip };
}

// ---- Bulk import / export of attendance (Training Staff, S1, Admin) ----
var UNDO_HEAD = ['SAVED ON', 'STUDENT NUMBER', 'NAME', 'TYPE', 'TD', 'WAS', 'IMPORTED', 'BY'];
// What the last import changed (to show the Undo button).
function attImportLast(token) { var w = bulkWho_(token), v = vals_(sh_(w.ss, 'Import Undo', UNDO_HEAD)); return { n: v.length, on: v.length ? tsx_(v[0][0]) : '', by: v.length ? String(v[0][7]) : '' }; }
// Undo the LAST bulk import: every cell that still shows the imported value goes back to what it was; a cell that was changed afterwards is left alone.
function attImportUndo(token) {
  var w = bulkWho_(token), ss = w.ss; lockCheck_();
  var us = sh_(ss, 'Import Undo', UNDO_HEAD), v = vals_(us); if (!v.length) return { ok: false, msg: 'There is no import to undo.' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var by = w.u.name + ' (' + w.u.sn + ')', cs = ss.getSheetByName('ATTENDANCE'), cad = {}, off = {}, cur = {}, ocur = {}, done = 0, skip = 0, logs = [], scan = [];
    cadets_(ss, false, true).forEach(function (r) { cad[normSn_(r['STUDENT NUMBER'])] = r; }); officers_(ss).forEach(function (r) { off[normSn_(r['STUDENT NUMBER'])] = r; });
    vals_(cs).forEach(function (r) { cur[normSn_(r[0])] = r.slice(5, 20).map(String); }); vals_(officerAtt_(ss)).forEach(function (r) { ocur[Number(r[0]) + '|' + normSn_(r[1])] = String(r[4]); });
    v.forEach(function (r) {
      var sn = normSn_(r[1]), td = Number(r[4]), was = String(r[5] || ''), to = String(r[6] || ''), isC = String(r[3]) === 'CADET', now = isC ? String((cur[sn] || [])[td - 1] || '') : String(ocur[td + '|' + sn] || ''); if (now === 'X') now = '';
      if (now !== to) { skip++; return; }
      if (isC) { var p = cad[sn]; if (!p) { skip++; return; } var row = attRow_(ss, p['STUDENT NUMBER'], p.NAME, p.BATTALION, p.COMPANY, p.PLATOON); cs.getRange(row, 5 + td).setValue(was); ioManual_(ss, td, p['STUDENT NUMBER'], p.NAME, ioFind_(ss, td, p['STUDENT NUMBER']), was, by); scan.push([stamp_(), td, p['STUDENT NUMBER'], p.NAME, (was || 'CLEARED') + ' (IMPORT UNDONE)', by]); }
      else { var o = off[sn]; if (!o) { skip++; return; } offSet_(ss, String(o['STUDENT NUMBER']).toUpperCase(), o.NAME, o.COMPANY, td, was, by, 'IMPORT'); }
      logs.push('TD ' + td + ': ' + r[2] + ' (' + r[1] + ') ' + (to || '-') + ' -> ' + (was || 'cleared') + ' [bulk import undone]'); done++;
    });
    if (scan.length) { var sl = scanSh_(ss); sl.getRange(sl.getLastRow() + 1, 1, scan.length, 6).setValues(scan); }
    logMany_(ss, 'ATTENDANCE', by, logs); log_(ss, 'ATTENDANCE', by, 'Bulk import undone: ' + done + ' change(s) restored, ' + skip + ' left as they are (changed after the import).');
    us.getRange(2, 1, us.getLastRow() - 1, UNDO_HEAD.length).clearContent();
    return { ok: true, undone: done, skipped: skip };
  } finally { lock.releaseLock(); }
}
function bulkWho_(token) { var w = need_(token); if (!(w.u.staff || inqResponder_(w.u))) throw new Error('Training Staff, the S1 and the Admin only.'); return w; }
function csvCell_(v) { v = String(v == null ? '' : v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function parseCsv_(t) {
  t = String(t || '').replace(/^﻿/, ''); var first = t.split(/\r?\n/)[0] || '', dl = (first.split(';').length > first.split(',').length) ? ';' : (first.split('\t').length > first.split(',').length ? '\t' : ',');
  var rows = [], row = [], cur = '', q = false;
  for (var i = 0; i < t.length; i++) {
    var ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === dl) { row.push(cur); cur = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.some(function (x) { return String(x).trim() !== ''; })) rows.push(row); row = []; }
    else cur += ch;
  }
  row.push(cur); if (row.some(function (x) { return String(x).trim() !== ''; })) rows.push(row); return rows;
}
function attExport(token) {
  var w = bulkWho_(token), ss = w.ss, c = ctx_(ss), head = ['TYPE', 'STUDENT NUMBER', 'NAME', 'GENDER', 'BATTALION', 'COMPANY', 'PLATOON'], i, rows;
  for (i = 1; i <= 15; i++) head.push('TD' + i); rows = [head];
  var cell = function (a, k) { var x = (a || [])[k] || ''; return x === 'X' ? '' : x; };
  cadets_(ss, true).forEach(function (r) { var sn = String(r['STUDENT NUMBER']).toUpperCase(), a = c.att[sn] || [], x = ['CADET', sn, r.NAME, r.GENDER, r.BATTALION, r.COMPANY, r.PLATOON]; for (var k = 0; k < 15; k++) x.push(cell(a, k)); rows.push(x); });
  officers_(ss).forEach(function (r) { var sn = String(r['STUDENT NUMBER']).toUpperCase(), a = c.att[sn] || [], x = ['OFFICER', sn, r.NAME, r.GENDER, r.CLS === '1ST' ? '' : r.BATTALION, r.CLS === '1ST' ? '' : r.COMPANY, '']; for (var k = 0; k < 15; k++) x.push(cell(a, k)); rows.push(x); });
  return { name: 'PNC-ROTC-attendance-' + today_() + '.csv', csv: rows.map(function (r) { return r.map(csvCell_).join(','); }).join('\r\n'), n: rows.length - 1 };
}
var ATT_WORDS = { P: 'P', PRESENT: 'P', L: 'L', LATE: 'L', A: 'A', ABSENT: 'A', E: 'E', EXCUSED: 'E', CLEAR: '', '-': '' };
// apply = false: only checks the file and lists the changes (preview). apply = true: saves the valid changes. Blank cells never change anything; type CLEAR to empty a cell.
function attImport(token, text, apply) {
  var w = bulkWho_(token), ss = w.ss, rows = parseCsv_(text); if (rows.length < 2) return { ok: false, msg: 'The file is empty.' };
  var h = rows[0].map(function (x) { return String(x).trim().toUpperCase(); }), ci = h.indexOf('STUDENT NUMBER'); if (ci < 0) ci = h.indexOf('SN'); if (ci < 0) return { ok: false, msg: 'The file needs a STUDENT NUMBER column. Use the exported file as the template.' };
  var tdc = {}, ti = h.indexOf('TD'), si = h.indexOf('STATUS'); h.forEach(function (x, i) { var m = /^TD\s*(\d{1,2})$/.exec(x); if (m && +m[1] >= 1 && +m[1] <= 15) tdc[+m[1]] = i; });
  var wide = Object.keys(tdc).length > 0; if (!wide && !(ti >= 0 && si >= 0)) return { ok: false, msg: 'The file needs the columns TD1 ... TD15 (like the exported file), or the columns TD and STATUS.' };
  var cad = {}, off = {}, cur = {}, ocur = {}; cadets_(ss, true).forEach(function (r) { cad[normSn_(r['STUDENT NUMBER'])] = r; }); officers_(ss).forEach(function (r) { off[normSn_(r['STUDENT NUMBER'])] = r; });
  vals_(ss.getSheetByName('ATTENDANCE')).forEach(function (r) { cur[normSn_(r[0])] = r.slice(5, 20).map(String); }); vals_(officerAtt_(ss)).forEach(function (r) { ocur[Number(r[0]) + '|' + normSn_(r[1])] = String(r[4]); });
  var ch = [], err = [], same = 0, seen = {};
  var add = function (line, snRaw, td, raw) {
    var sn = normSn_(snRaw), code = ATT_WORDS[String(raw).trim().toUpperCase()]; if (code === undefined) { err.push({ line: line, msg: snRaw + ' TD' + td + ': "' + raw + '" is not P, L, A, E or CLEAR.' }); return; }
    var isC = !!cad[sn], isO = !!off[sn]; if (!isC && !isO) { err.push({ line: line, msg: snRaw + ' is not an active cadet or an approved Cadet Officer.' }); return; }
    if (isC && code === 'E') { err.push({ line: line, msg: snRaw + ' TD' + td + ': EXCUSED is only for Cadet Officers.' }); return; }
    var was = isC ? String((cur[sn] || [])[td - 1] || '') : String(ocur[td + '|' + sn] || ''); if (was === 'X') was = ''; var k = sn + '|' + td; if (seen[k]) { err.push({ line: line, msg: snRaw + ' TD' + td + ' appears twice in the file.' }); return; } seen[k] = 1;
    if (was === code) { same++; return; }
    ch.push({ sn: isC ? String(cad[sn]['STUDENT NUMBER']).toUpperCase() : String(off[sn]['STUDENT NUMBER']).toUpperCase(), name: (isC ? cad[sn] : off[sn]).NAME, type: isC ? 'CADET' : 'OFFICER', td: td, from: was, to: code });
  };
  rows.slice(1).forEach(function (r, i) {
    var line = i + 2, sn = String(r[ci] || '').trim(); if (!sn) return;
    if (wide) Object.keys(tdc).forEach(function (t) { var v = String(r[tdc[t]] == null ? '' : r[tdc[t]]).trim(); if (v !== '') add(line, sn, Number(t), v); });
    else { var t = Number(String(r[ti]).replace(/\D/g, '')); if (!(t >= 1 && t <= 15)) err.push({ line: line, msg: sn + ': TD must be 1 to 15.' }); else if (String(r[si]).trim() !== '') add(line, sn, t, r[si]); }
  });
  if (apply) lockCheck_();
  if (!apply) return { ok: true, preview: true, changes: ch.slice(0, 300), total: ch.length, errors: err.slice(0, 60), errorCount: err.length, same: same };
  if (ch.length > 1500) return { ok: false, msg: 'Too many changes at once (' + ch.length + '). Import the file in smaller parts.' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var by = w.u.name + ' (' + w.u.sn + ')', cs = ss.getSheetByName('ATTENDANCE'), logs = [], scan = [];
    ch.forEach(function (x) {
      var d = 'TD ' + x.td + ': ' + x.name + ' (' + x.sn + ') ' + (x.from || '-') + ' -> ' + (x.to || 'cleared') + ' [bulk import]';
      if (x.type === 'CADET') {
        var p = cad[normSn_(x.sn)], row = attRow_(ss, x.sn, p.NAME, p.BATTALION, p.COMPANY, p.PLATOON); cs.getRange(row, 5 + x.td).setValue(x.to); ioManual_(ss, x.td, x.sn, p.NAME, ioFind_(ss, x.td, x.sn), x.to, by);
        scan.push([stamp_(), x.td, x.sn, p.NAME, (x.to || 'CLEARED') + ' (IMPORT)', by]); logs.push(d);
      } else { offSet_(ss, x.sn, x.name, off[normSn_(x.sn)].COMPANY, x.td, x.to, by, 'IMPORT'); logs.push('OFFICER ' + d); }
    });
    if (scan.length) { var sl = scanSh_(ss); sl.getRange(sl.getLastRow() + 1, 1, scan.length, 6).setValues(scan); }
    logMany_(ss, 'ATTENDANCE', by, logs); if (ch.length) log_(ss, 'ATTENDANCE', by, 'Bulk import: ' + ch.length + ' change(s) saved, ' + err.length + ' row(s) skipped.');
    try { var us = sh_(ss, 'Import Undo', UNDO_HEAD); if (us.getLastRow() > 1) us.getRange(2, 1, us.getLastRow() - 1, UNDO_HEAD.length).clearContent(); if (ch.length) { us.getRange(2, 1, ch.length, UNDO_HEAD.length).setNumberFormat('@').setValues(ch.map(function (x) { return [stamp_(), x.sn, x.name, x.type, x.td, x.from, x.to, by]; })); } } catch (eu) {}
  } finally { lock.releaseLock(); }
  return { ok: true, saved: ch.length, errorCount: err.length, errors: err.slice(0, 60), same: same };
}
function offSet_(ss, sn, name, co, td, res, by, meth) {
  var s = officerAtt_(ss), v = vals_(s), row = 0; v.forEach(function (r, i) { if (Number(r[0]) === td && normSn_(r[1]) === normSn_(sn)) row = i + 2; });
  if (res === '') { if (row) delRow_(s, row); } else if (row) s.getRange(row, 5, 1, 4).setValues([[res, by, meth, stamp_()]]); else s.appendRow([td, sn, name, co, res, by, meth, stamp_()]);
}

// ---- Dashboards ----
function gk_(g) { g = String(g || '').toUpperCase(); return g === 'MALE' ? 'M' : g === 'FEMALE' ? 'F' : 'U'; }
function cntLive_(ss) {
  var by = {}, tot = { active: { M: 0, F: 0, U: 0 }, pending: { M: 0, F: 0, U: 0 }, dropped: { M: 0, F: 0, U: 0 }, nr: { M: 0, F: 0, U: 0 } }, kinds = ['active', 'pending', 'dropped', 'nr'];
  var cx = ctx_(ss);   // 'Dropped' = marked as dropped OR dropped by the absence rule: the same count is used in Attendance and in the Battalion dashboard
  cadets_(ss, false, true).forEach(function (r) {
    var sn = String(r['STUDENT NUMBER']), ab = calc_(cx, sn);
    var k = r['DROP TYPE'] === 'NOT RETURNING' ? 'nr' : (r['DROP TYPE'] || ab.dropped) ? 'dropped' : r.STATUS === 'ACTIVE' ? 'active' : 'pending', g = gk_(r.GENDER), co = r.COMPANY || '(no unit)';
    if (!by[co]) { by[co] = {}; kinds.forEach(function (x) { by[co][x] = { M: 0, F: 0, U: 0 }; }); by[co].warned = 0; by[co].present = 0; by[co].absent = 0; } by[co][k][g]++; tot[k][g]++;
    if (k === 'active') { if (ab.warned) by[co].warned++; (cx.att[sn] || []).forEach(function (x) { if (x === 'P' || x === 'L' || x === 'M') by[co].present++; else if (x === 'A') by[co].absent++; }); }
  });
  var o = { '1ST': { M: 0, F: 0, U: 0 }, '2ND': { M: 0, F: 0, U: 0 } }; officers_(ss).forEach(function (r) { var c = r.CLS === '1ST' ? '1ST' : '2ND'; o[c][gk_(r.GENDER)]++; });
  var staff = 0, adm = 0; objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) { if (String(a.APPROVED).toUpperCase() !== 'YES') return; if (a.ROLE === 'STAFF') staff++; if (a.ROLE === 'ADMIN') adm++; });
  return { on: stamp_(), by: by, tot: tot, officers: o, staff: staff, admins: adm };
}
// Count of enrolled cadets for ONE Training Day, saved by itself: INITIAL when the first attendance of that TD is recorded, FINAL when the TD is finalized.
function tdSnap_(ss, td, kind) {
  var ck = 'SNAP|' + td + '|' + kind, cc = null; try { cc = CacheService.getScriptCache(); if (kind === 'INITIAL' && cc.get(ck)) return; } catch (e0) {}   // the first scan of a TD saves the starting counts; later scans skip the sheet read
  try {
    var s = snapSheet_(ss), key = 'TD' + td + ' ' + kind, row = 0; vals_(s).forEach(function (r, i) { if (r[0] === key) row = i + 2; });
    if (row && kind === 'INITIAL') { try { if (cc) cc.put(ck, '1', 1800); } catch (e1) {} return; }
    var line = [key, stamp_(), 'AUTO', JSON.stringify(cntLive_(ss))];
    if (row) s.getRange(row, 1, 1, 4).setValues([line]); else s.appendRow(line);
    if (kind === 'INITIAL') { try { if (cc) cc.put(ck, '1', 1800); } catch (e2) {} }
  } catch (e) {}
}
function snapSheet_(ss) { return sh_(ss, 'Count Snapshots', ['KIND', 'SAVED ON', 'SAVED BY', 'DATA']); }
function countSnap(token, kind) {
  var w = adminOnly_(token); kind = String(kind || '').toUpperCase(); if (kind !== 'INITIAL' && kind !== 'FINAL') return { ok: false, msg: 'Choose INITIAL or FINAL.' };
  var s = snapSheet_(w.ss), live = cntLive_(w.ss), row = 0; vals_(s).forEach(function (r, i) { if (r[0] === kind) row = i + 2; });
  var line = [kind, stamp_(), w.u.name, JSON.stringify(live)]; if (row) s.getRange(row, 1, 1, 4).setValues([line]); else s.appendRow(line);
  log_(w.ss, 'COUNT', w.u.name, kind + ' count saved for reporting (active ' + (live.tot.active.M + live.tot.active.F + live.tot.active.U) + ')'); return { ok: true };
}
function evalCounts_(ss) {
  var st = tseSetup_(ss), off = officers_(ss), staff = tseStaff_(ss), keys = {}, sk = {}, ck = {};
  vals_(sh_(ss, 'TS Survey', TSE_HEAD)).forEach(function (r) { keys[String(r[5])] = 1; }); vals_(sh_(ss, 'Unit Survey', SV_HEAD)).forEach(function (r) { sk[String(r[3])] = 1; }); vals_(sh_(ss, 'Commandant Survey', CM_HEAD)).forEach(function (r) { ck[String(r[3])] = 1; });
  var cmd = 0, unit = 0, all = 0, started = 0;
  off.forEach(function (o) {
    var sn = String(o['STUDENT NUMBER']).toUpperCase(), a = !!ck[tseKey_(sn, 'COMMANDANT', st.round)], b = !!sk[tseKey_(sn, 'SURVEY', st.round)], n = 0; staff.forEach(function (t) { if (keys[tseKey_(sn, String(t.USERNAME).toUpperCase(), st.round)]) n++; });
    if (a) cmd++; if (b) unit++; if (a && b && n === staff.length) all++; if (a || b || n) started++;
  });
  var ev = objs_(sh_(ss, 'Evaluations', EVAL_HEAD), EVAL_HEAD), subj = evalSubjects_(ss).length, e7 = {}, e14 = {}; ev.forEach(function (r) { (Number(r.TD) === 7 ? e7 : Number(r.TD) === 14 ? e14 : {})[String(r['OFFICER SN']).toUpperCase()] = 1; });
  return { round: st.round, open: st.open, officers: off.length, people: staff.length, cmd: cmd, unit: unit, all: all, started: started, subjects: subj, td7: Object.keys(e7).length, td14: Object.keys(e14).length };
}
function unitOverview(token) {
  var w = need_(token), u = w.u, ss = w.ss; if (!(u.staff || corpsLead_(u))) throw new Error('Not allowed.');
  var c = ctx_(ss), act = cadets_(ss, true), offs = officers_(ss), per = [], i, n = { M: 0, F: 0, U: 0 };
  act.forEach(function (r) { n[gk_(r.GENDER)]++; });
  var inField = {}; vals_(ioSheet_(ss)).forEach(function (q) { if (String(q[3] || '') && !String(q[5] || '')) inField[Number(q[0]) + '|' + String(q[1]).toUpperCase()] = 1; });
  var coT = {};   // per company, every Training Day: present / absent (final attendance, same rule as the TD report)
  for (i = 0; i < 15; i++) {
    var t = { td: i + 1, date: c.tds[i], m: { p: 0, a: 0, n: n.M }, f: { p: 0, a: 0, n: n.F }, u: { p: 0, a: 0, n: n.U }, o: { p: 0, a: 0, e: 0, n: offs.length } };
    // The TD report counts the FINAL attendance only: a cadet who timed in but has not scanned out yet is not counted (until the TD is finalized he or she is just "in the field").
    act.forEach(function (r) { var x = ((c.att[String(r['STUDENT NUMBER'])] || [])[i]) || '', k = gk_(r.GENDER).toLowerCase(); if (inField[i + 1 + '|' + String(r['STUDENT NUMBER']).toUpperCase()]) return; if (x === 'P' || x === 'L') t[k].p++; else if (x === 'A') t[k].a++; var cq = r.COMPANY || '(no unit)'; if (!coT[cq]) coT[cq] = []; if (!coT[cq][i]) coT[cq][i] = { p: 0, a: 0 }; if (x === 'P' || x === 'L') coT[cq][i].p++; else if (x === 'A') coT[cq][i].a++; });
    offs.forEach(function (r) { var x = ((c.att[String(r['STUDENT NUMBER']).toUpperCase()] || [])[i]) || ''; if (inField[i + 1 + '|' + String(r['STUDENT NUMBER']).toUpperCase()]) return; if (x === 'P' || x === 'L') t.o.p++; else if (x === 'A') t.o.a++; else if (x === 'E') t.o.e++; });
    t.held = (t.m.p + t.m.a + t.f.p + t.f.a + t.u.p + t.u.a + t.o.p + t.o.a) > 0; var pp = t.m.p + t.f.p + t.u.p, aa = t.m.a + t.f.a + t.u.a; t.pct = pp + aa ? r2_(pp / (pp + aa) * 100) : null; per.push(t);
  }
  var snaps = {}; vals_(snapSheet_(ss)).forEach(function (r) { try { snaps[r[0]] = { on: r[1], by: r[2], d: JSON.parse(r[3]) }; } catch (e) {} });
  // The semester Initial and Final counts are saved by themselves: Initial = the count when the first TD of the semester started, Final = the count when the latest TD was finalized. Nobody presses anything.
  var ini = null, fin = null; for (i = 1; i <= 15; i++) { if (!ini && snaps['TD' + i + ' INITIAL']) ini = snaps['TD' + i + ' INITIAL']; if (snaps['TD' + i + ' FINAL']) fin = snaps['TD' + i + ' FINAL']; }
  var coRows = Object.keys(coT).sort().map(function (k) { var tds = [], sum = 0, nn = 0; for (var q = 0; q < 15; q++) { var z = coT[k][q]; if (z && z.p + z.a > 0) { var pc = r2_(z.p / (z.p + z.a) * 100); tds.push(pc); sum += pc; nn++; } else tds.push(null); } return { company: k, tds: tds, avg: nn ? r2_(sum / nn) : null }; });
  var out = { perTd: per, coTd: coRows, live: cntLive_(ss), initial: ini || snaps.INITIAL || null, final: fin || snaps.FINAL || null, canSnap: false, tdNow: currentTd_(c.tds), activeN: act.length };
  if (u.staff) {
    var pend = 0; objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) { if ((a.ROLE === 'STAFF' || a.ROLE === 'OFFICER') && String(a.APPROVED).toUpperCase() !== 'YES') pend++; });
    out.staff = true; out.pendingApprovals = pend; out.waiting = cadets_(ss, false).filter(function (r) { return r.STATUS !== 'ACTIVE'; }).length; out.evals = u.role === 'ADMIN' ? evalCounts_(ss) : null; if (u.approver) if (adminTac_(u)) out.backup = backupInfo_();
  }
  if (!u.staff && corpsLead_(u)) { out.lead = true; out.waiting = cadets_(ss, false).filter(function (r) { return r.STATUS !== 'ACTIVE'; }).length; }
  return out;
}

// ---- Cadet Officers add their own tasks (the Training Team who gave it is named, and checks it later) ----
// Who can be named as the giver of a task you add yourself. Training Team as before; a 2CL Cadet Officer can also name a 1CL Cadet Officer, and a 1CL Cadet Officer another 1CL Cadet Officer (never himself / herself).
function giverPool_(ss, u) {
  var L = tseStaff_(ss).filter(function (a) { return u.role !== 'STAFF' || a.ROLE === 'ADMIN'; }).map(function (a) { return { sn: String(a.USERNAME).toUpperCase(), name: a.NAME, pos: a._pos, email: a.EMAIL }; });
  if (u.role === 'OFFICER') officers_(ss).forEach(function (r) { var sn = String(r['STUDENT NUMBER']).toUpperCase(); if (r.CLS === '1ST' && !isCocc_(r) && sn !== String(u.sn).toUpperCase()) L.push({ sn: sn, name: r.NAME, pos: 'Cadet Officer (1CL)', email: r.EMAIL }); });
  if (u.role === 'CADET' && isCocc_(u)) officers_(ss).filter(function (r) { return !isCocc_(r); }).forEach(function (r) { L.push({ sn: String(r['STUDENT NUMBER']).toUpperCase(), name: r.NAME, pos: 'Cadet Officer (' + (r.CLS === '1ST' ? '1CL' : '2CL') + ')', email: r.EMAIL }); });   // a COCC cadet can receive a task from any Cadet Officer too
  return L;
}
function taskGivers(token) { var w = needTk_(token), u = w.u; if (!u.approved) throw new Error('Not approved.'); return giverPool_(w.ss, u).map(function (a) { return { sn: a.sn, name: a.name, pos: a.pos }; }); }
// People one can work with in a team self-task: the Training Staff pick Cadet Officers and COCC cadets, a Cadet Officer picks other Cadet Officers and COCC cadets, a COCC cadet picks other COCC cadets.
function teamPool_(ss, u) {
  var offs = officers_(ss).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() !== String(u.sn).toUpperCase(); }), cc = cadets_(ss, false).filter(function (r) { return isCocc_(r) && String(r['STUDENT NUMBER']).toUpperCase() !== String(u.sn).toUpperCase(); });
  if (u.role === 'STAFF' || u.role === 'OFFICER') return offs.concat(cc); return cc;
}
function taskMates(token) { var w = needTk_(token); return teamPool_(w.ss, w.u).map(function (r) { return { sn: String(r['STUDENT NUMBER']).toUpperCase(), name: r.NAME, unit: isCocc_(r) ? 'COCC cadet' : (r.COMPANY || '') }; }).sort(function (a, b) { return a.name < b.name ? -1 : 1; }); }
function taskSelf(token, giverSn, title, details, assigned, due, members) {
  return { ok: false, msg: 'Creating your own task is no longer allowed. Tasks are given by the Training Team; the one who holds a task can reassign it.' };
  var w = needTk_(token), u = w.u; if ((u.role !== 'OFFICER' && u.role !== 'STAFF' && !isCocc_(u)) || !u.approved) return { ok: false, msg: 'Cadet Officers, COCC cadets and Training Staff only.' };
  title = String(title || '').trim(); details = String(details || '').trim(); giverSn = String(giverSn || '').toUpperCase();
  if (!title) return { ok: false, msg: 'Type the task title.' }; if (title.length > 100 || details.length > 1500) return { ok: false, msg: 'Title (100) or details (1500 characters) too long.' };
  if (!dOk_(assigned) || !dOk_(due)) return { ok: false, msg: 'Choose the date assigned and the due date.' }; if (due < assigned) return { ok: false, msg: 'The due date is before the date assigned.' };
  if (isWeekend_(assigned) || isWeekend_(due)) return { ok: false, msg: WKND_MSG };
  var g0 = giverPool_(w.ss, u).filter(function (a) { return a.sn === giverSn; })[0]; if (!g0) return { ok: false, msg: u.role === 'STAFF' ? 'Choose the Admin Officer or the Tactical Officer who gave you this task.' : u.role === 'OFFICER' ? 'Choose who gave you this task: a Training Team member or a 1CL Cadet Officer.' : 'Choose who gave you this task: a Training Team member or a Cadet Officer.' };
  var g = { NAME: g0.name, EMAIL: g0.email };
  var s = sh_(w.ss, 'Tasks', TASK_HEAD); fixHead_(s, TASK_HEAD); var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var dup = objs_(s, TASK_HEAD).filter(function (x) { return !x['PARENT ID'] && String(x['OFFICER SN']).toUpperCase() === u.sn && String(x.TITLE).toLowerCase() === title.toLowerCase() && String(x['DATE ASSIGNED']).slice(0, 10) === assigned && x.STATUS !== 'CANCELLED'; })[0];
    if (dup) return { ok: false, dup: true, msg: 'Already submitted: you already have this task (' + title + ') dated ' + assigned + '. It was not created again.' };
    var by = g.NAME + ' (' + giverSn + ')'; var mem = []; { var pool = teamPool_(w.ss, u); (members || []).forEach(function (x) { x = String(x || '').toUpperCase(); var o = pool.filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === x; })[0]; if (o && x !== u.sn && !mem.some(function (m) { return String(m['STUDENT NUMBER']).toUpperCase() === x; })) mem.push(o); }); if (mem.length > 7) return { ok: false, msg: 'A team can have 8 members at most (you and 7 others).' }; }
    var tid = mem.length ? uid_() : '', names = mem.map(function (o) { return o.NAME; }).join(', ');
    s.appendRow([uid_(), stamp_(), by, giverSn, u.sn, u.name, u.COMPANY || (u.role === 'STAFF' ? 'Training Staff' : ''), title, details, assigned, due, 'ASSIGNED', 0, '', '', '', '', '', '', byTag_(u), tid, mem.length ? 'LEADER' : '']);
    mem.forEach(function (o) { s.appendRow([uid_(), stamp_(), by, giverSn, String(o['STUDENT NUMBER']).toUpperCase(), o.NAME, o.COMPANY, title, details, assigned, due, 'ASSIGNED', 0, '', '', '', '', '', '', byTag_(u), tid, 'MEMBER']);   // the members have the same giver as the leader (never the leader himself)
      notify_(w.ss, String(o['STUDENT NUMBER']).toUpperCase(), 'TASK', 'Team task from ' + u.name, title + ' (with ' + u.name + (names ? ', ' + names : '') + ')', 'tasks' + tref_(title));
      taskMail_(o.EMAIL, UNIT + ': Team task - ' + title, o.NAME, '<p>' + esc_(u.name) + ' added you to a <b>team task</b>. The team leader submits it for everyone.</p>' + taskBox_(title, details, byTag_(u), assigned, due)); });
    log_(w.ss, 'TASK', u.name, 'Self-entered task: ' + title + ' (given by ' + g.NAME + ')');
    notify_(w.ss, giverSn, 'TASK', 'Task entered by ' + u.name, title, 'tkg' + tref_(title)); var mailed = taskMail_(g.EMAIL, UNIT + ': Task entered by ' + u.name + ' - ' + title, g.NAME, '<p><b>' + esc_(u.name) + '</b> typed a task and named you as the one who gave it. Please check it (open Task Management) and verify it when it is done.</p>' + taskBox_(title, details, by, assigned, due));
    return { ok: true, emailed: mailed };
  } finally { lock.releaseLock(); }
}

// =====================================================================
// v14: notifications (bell + tab badges), announcement read receipts, emergency broadcast, task messages + photo proof,
//      calendar feed, Makeup TD, term lock, report pack, rubric
// =====================================================================
function tsx_(v) { return v instanceof Date ? Utilities.formatDate(v, TZ, 'yyyy-MM-dd HH:mm:ss') : String(v == null ? '' : v); }
// ---- rubric: what 1, 3 and 5 mean (shown under every evaluation item) ----
var EVAL_RUB = [
  ['Does not take charge; others must lead for him or her.', 'Leads when told; gives clear orders most of the time.', 'Takes charge by himself or herself; guides and inspires others.'],
  ['Often late or absent without notice.', 'Usually on time; sometimes late.', 'Always early and ready before the formation.'],
  ['Tasks are usually not done or very late.', 'Tasks are done, sometimes late or incomplete.', 'Tasks are always complete and on time.'],
  ['Often breaks rules; needs frequent correction.', 'Follows the rules; needs a reminder sometimes.', 'Always follows the rules and sets the example.'],
  ['Unclear; does not report or reply.', 'Understandable; reports when asked.', 'Clear and respectful; reports without being asked.'],
  ['Waits for instructions for everything.', 'Acts alone on simple things.', 'Sees what must be done and does it without being told.'],
  ['Works alone or causes conflict.', 'Works with others when needed.', 'Helps build the team and solves problems.'],
  ['Poor posture and drill; many errors.', 'Acceptable posture and drill; some errors.', 'Excellent posture and drill; a model for others.'],
  ['Incomplete or untidy uniform.', 'Complete uniform; small lapses.', 'Always complete, neat and within regulations.'],
  ['Argues with or ignores instructions.', 'Follows instructions, sometimes unwillingly.', 'Always respectful and follows instructions promptly.']];
var TSE_RUB = [
  ['Often unsure or wrong about the subject.', 'Knows the subject; sometimes has to check.', 'Knows the subject very well; answers confidently.'],
  ['Hard to understand; no clear method.', 'Understandable; usual methods.', 'Very clear; uses examples and good methods.'],
  ['Rude or unprofessional toward cadets.', 'Polite most of the time.', 'Always respectful, fair and professional.'],
  ['The class is out of control.', 'Keeps order most of the time.', 'Keeps discipline firmly and fairly.'],
  ['Seems not interested.', 'Interested; does what is usual.', 'Clearly cares; goes the extra mile.'],
  ['Rarely present at the training.', 'Present; supervises sometimes.', 'Always present and checks the training personally.'],
  ['Often late or absent.', 'Usually on time and present.', 'Always on time and present.'],
  ['Ignores the rules or the Program of Instructions.', 'Follows them most of the time.', 'Follows them completely.'],
  ['Allows or ignores it.', 'Warns, but does not always act.', 'Strictly prohibits it and acts right away.'],
  ['None provided.', 'Some provided.', 'Complete, useful and on time.'],
  ['Poor coordination; conflicts.', 'Coordinates when needed.', 'Excellent coordination and cooperation.'],
  ['Does not take part.', 'Takes part sometimes.', 'Takes part actively.'],
  ['No attention to it.', 'Some physical training.', 'Regular, safe and well planned.'],
  ['Never uses them.', 'Uses them sometimes.', 'Uses them often, with guidance and feedback.'],
  ['Known misconduct.', 'No known misconduct.', 'A model of honesty and good conduct.']];

// ---- notifications ----
var NOTE_HEAD = ['ID', 'TIMESTAMP', 'TO', 'TYPE', 'TITLE', 'TEXT', 'TAB'];
function tref_(t) { return '#' + String(t || '').replace(/\s+/g, ' ').trim().slice(0, 60); } // TO: a username (rank and last name), or * (everybody), OFFICERS, STAFF, CADETS
function notify_(ss, to, type, title, text, tab) { try { if (!/^(\*|OFFICERS|STAFF|CADETS)$/i.test(String(to))) CacheService.getScriptCache().removeAll(['BDG|' + String(to).toUpperCase(), 'NT|' + String(to).toUpperCase()]); } catch (e0) {} try { sh_(ss, 'Notifications', NOTE_HEAD).appendRow([uid_(), stamp_(), String(to).toUpperCase() === '*' ? '*' : String(to).toUpperCase(), type, String(title || '').slice(0, 100), String(text || '').slice(0, 200), tab || '']); } catch (e) {} }
function noteFor_(to, u) { to = String(to).toUpperCase(); return to === '*' || to === String(u.sn).toUpperCase() || (to === 'OFFICERS' && u.role === 'OFFICER') || (to === 'STAFF' && !!u.staff) || (to === 'CADETS' && u.role === 'CADET'); }
function seenOf_(ss, sn) { var v = vals_(sh_(ss, 'Notif Seen', ['SN', 'SEEN'])); for (var i = 0; i < v.length; i++) if (String(v[i][0]).toUpperCase() === sn) return { row: i + 2, at: tsx_(v[i][1]) }; return { row: 0, at: '' }; }
function notes(token) { return notesOf_(who_(token)); }
function notesOf_(w) {   // kept 45 seconds per person (the 1-minute check read the whole Notifications sheet every time)
  var u = w.u, sn = String(u.sn).toUpperCase(), cc = null, ck = 'NT|' + sn; try { cc = CacheService.getScriptCache(); var h = cc.get(ck); if (h) return JSON.parse(h); } catch (e0) {}
  var seen = seenOf_(w.ss, sn).at, L = [];
  vals_(sh_(w.ss, 'Notifications', NOTE_HEAD)).forEach(function (r) { if (u.pend ? String(r[2]).toUpperCase() === sn : noteFor_(r[2], u)) { var on = tsx_(r[1]); L.push({ id: r[0], on: on, type: r[3], title: r[4], text: r[5], tab: r[6], isNew: on > seen }); } });
  L.sort(function (a, b) { return a.on < b.on ? 1 : -1; }); L = L.slice(0, 40);
  var res = { list: L, newCount: L.filter(function (x) { return x.isNew; }).length }; try { if (cc) cc.put(ck, JSON.stringify(res), 45); } catch (e1) {} return res;
}
function notesSeen(token) {
  var w = who_(token), sn = String(w.u.sn).toUpperCase(), s = sh_(w.ss, 'Notif Seen', ['SN', 'SEEN']), o = seenOf_(w.ss, sn);
  if (o.row) s.getRange(o.row, 2).setValue(stamp_()); else s.appendRow([sn, stamp_()]); try { CacheService.getScriptCache().removeAll(['BDG|' + sn, 'NT|' + sn]); } catch (e) {} return { ok: true };
}
function annIdsRead_(ss, sn) {
  var cc = null, ck = 'AR|' + sn, o = {}; try { cc = CacheService.getScriptCache(); var h = cc.get(ck); if (h) { JSON.parse(h).forEach(function (x) { o[x] = 1; }); return o; } } catch (e0) {}
  var s = sh_(ss, 'Ann Reads', ['ID', 'SN', 'NAME', 'ON']), n = s.getLastRow(); if (n > 1) s.getRange(2, 1, n - 1, 2).getValues().forEach(function (r) { if (String(r[1]).toUpperCase() === sn) o[String(r[0])] = 1; });
  try { if (cc) cc.put(ck, JSON.stringify(Object.keys(o)), 21600); } catch (e1) {} return o;
}
function annRead(token, id) {
  var w = who_(token), u = w.u, sn = String(u.sn).toUpperCase(); id = String(id || ''); if (!id) return { ok: false };
  var s = sh_(w.ss, 'Ann Reads', ['ID', 'SN', 'NAME', 'ON']); if (!annIdsRead_(w.ss, sn)[id]) s.appendRow([id, sn, u.name, stamp_()]);
  try { var cc = CacheService.getScriptCache(), h = cc.get('AR|' + sn); if (h) { var L = JSON.parse(h); if (L.indexOf(id) < 0) L.push(id); cc.put('AR|' + sn, JSON.stringify(L), 21600); } cc.remove('BDG|' + sn); } catch (e) {} return { ok: true };
}
function annVisible_(ss, u) { // published announcements meant for this person
  var org = u.role === 'OFFICER' ? (officers_(ss).filter(function (o) { return String(o['STUDENT NUMBER']).toUpperCase() === String(u.sn).toUpperCase(); })[0] || {}) : u;
  var me = { BATTALION: org.BATTALION || '', COMPANY: org.COMPANY || '', PLATOON: u.role === 'OFFICER' ? '' : (org.PLATOON || '') };
  return objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (a) { return annSeen_(a, me); });
}
function evalPending_(ss, sn) {
  var st = tseSetup_(ss); if (!st.open) return false; var keys = {}, sk = {}, ck = {}; vals_(sh_(ss, 'TS Survey', TSE_HEAD)).forEach(function (r) { keys[String(r[5])] = 1; });
  vals_(sh_(ss, 'Unit Survey', SV_HEAD)).forEach(function (r) { sk[String(r[3])] = 1; }); vals_(sh_(ss, 'Commandant Survey', CM_HEAD)).forEach(function (r) { ck[String(r[3])] = 1; });
  if (!ck[tseKey_(sn, 'COMMANDANT', st.round)] || !sk[tseKey_(sn, 'SURVEY', st.round)]) return true;
  return tseStaff_(ss).some(function (t) { return !keys[tseKey_(sn, String(t.USERNAME).toUpperCase(), st.round)]; });
}
function activeBroadcast_(ss) { var L = objs_(sh_(ss, 'Broadcast', BC_HEAD), BC_HEAD).filter(function (b) { return b.ACTIVE === 'YES'; }); return L.length ? L[L.length - 1] : null; }
// numbers for the red badges, the bell and the red banner. Cached for 45 seconds per person.
function badges(token, fresh) { return badgesOf_(who_(token), fresh); }
function badgesOf_(w, fresh) {
  var u = w.u, ss = w.ss, sn = String(u.sn).toUpperCase(), ck = 'BDG|' + sn, cc = CacheService.getScriptCache(), hit = fresh ? null : cc.get(ck);
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var o = { notes: notesOf_(w).newCount, tasks: 0, ann: 0, eval: 0, makeup: 0, rp: 0, help: 0, voice: 0, banner: null }, td = today_(), T = (u.role === 'OFFICER' || u.staff) ? objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD) : [];   // cadets have no tasks: the Tasks sheet is not read for them
  if (u.role === 'OFFICER') o.tasks = T.filter(function (r) { return String(r['OFFICER SN']).toUpperCase() === sn && r.STATUS !== 'VERIFIED' && r.STATUS !== 'SUBMITTED' && r.STATUS !== 'CANCELLED' && (r.STATUS === 'ASSIGNED' || r.STATUS === 'RETURNED' || String(r['DUE DATE']).slice(0, 10) < td); }).length;
  if (u.staff) o.tasks += T.filter(function (r) { return r.STATUS === 'SUBMITTED' && (!r['PARENT ID'] || String(r['ASSIGNED BY SN']).toUpperCase() === sn); }).length;
  else if (u.role === 'OFFICER') o.tasks += T.filter(function (r) { return r.STATUS === 'SUBMITTED' && r['PARENT ID'] && String(r['ASSIGNED BY SN']).toUpperCase() === sn; }).length;
  if (!u.pend && (u.role === 'CADET' || u.role === 'OFFICER')) { var rd = annIdsRead_(ss, sn); o.ann = annVisible_(ss, u).filter(function (a) { return !rd[a.ID]; }).length; }
  if (u.staff) o.ann += objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (a) { return annCanReview_(a, u); }).length;
  if (u.role === 'OFFICER') o.eval = evalPending_(ss, sn) ? 1 : 0;
  if (u.staff) o.makeup = objs_(sh_(ss, 'Makeup', MK_HEAD), MK_HEAD).filter(function (r) { return r.STATUS === 'REQUESTED'; }).length;
  if (u.staff || (u.role === 'OFFICER' && u.approved)) { try { o.rp = repRows_(ss).filter(function (r) { return r.STATUS === 'OK' && !r['APPROVED BY'] && repCan_(u, r); }).length; } catch (e5) { o.rp = 0; } }
  try { var sm = tabSeenGet_(ss, sn); o.help = helpBadge_(ss, u, sn, sm[u.role === 'CADET' ? 'hi' : 'cn']); o.voice = voiceBadge_(ss, w, u, sn, sm.vc); } catch (e3) { o.help = 0; o.voice = 0; }
  var b = activeBroadcast_(ss); if (b && !u.pend && !annIdsRead_(ss, sn)['B' + b.ID]) o.banner = { id: 'B' + b.ID, title: b.TITLE, body: b.BODY, on: tsx_(b.TIMESTAMP) };
  try { cc.put(ck, JSON.stringify(o), 45); } catch (e2) {} return o;
}
// who read an announcement (Training Staff, Admin, or the one who wrote it)
function annReaders(token, id) {
  var w = who_(token), u = w.u, ss = w.ss; id = String(id || ''); var isB = id.charAt(0) === 'B' && id.length > 1 && !objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).some(function (a) { return a.ID === id; }), a = null;
  if (isB) { if (!u.admin) throw new Error('Admin only.'); } else { a = objs_(sh_(ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!a) return { ok: false, msg: 'Not found.' }; if (!u.staff && String(a.BY).indexOf('(' + u.sn + ')') < 0) throw new Error('Not allowed.'); }
  var people = [], add = function (sn, name, kind, unit) { people.push({ sn: String(sn).toUpperCase(), name: name, kind: kind, unit: unit || '' }); };
  cadets_(ss, true).forEach(function (r) { if (isB || annSeen_(a, r)) add(r['STUDENT NUMBER'], r.NAME, 'Cadet', [r.COMPANY, r.PLATOON].filter(String).join(' / ')); });
  officers_(ss).forEach(function (r) { if (isB || annSeen_(a, { BATTALION: r.BATTALION, COMPANY: r.COMPANY, PLATOON: '' })) add(r['STUDENT NUMBER'], r.NAME, 'Cadet Officer', r.COMPANY || ''); });
  tseStaff_(ss).forEach(function (r) { add(r.USERNAME, r.NAME, 'Training Staff', ''); });
  var reads = {}; vals_(sh_(ss, 'Ann Reads', ['ID', 'SN', 'NAME', 'ON'])).forEach(function (r) { if (String(r[0]) === id) reads[String(r[1]).toUpperCase()] = tsx_(r[3]); });
  var opens = {}; vals_(sh_(ss, 'Mail Opens', ['ID', 'SN', 'ON'])).forEach(function (r) { if (String(r[0]) === id) opens[String(r[1]).toUpperCase()] = 1; });
  // counts only (no names): how many of the Cadets, Cadet Officers and Training Staff have seen it
  var nt = {}; annNtRows_(ss).forEach(function (r) { if (String(r[0]) === id) nt[String(r[1]).toUpperCase()] = { on: r[3] ? tsx_(r[3]) : '', rx: String(r[4] || '') }; });
  // VIE (Dec 14): Seen = it was on the person's screen; Noted = the person tapped Noted. The names are listed for the Training Staff / Admin / the writer.
  var G = {}; ['Cadet', 'Cadet Officer', 'Training Staff'].forEach(function (k) { G[k] = { kind: k, total: 0, read: 0, noted: 0, maybe: 0 }; });
  people.forEach(function (p) { var g = G[p.kind] || (G[p.kind] = { kind: p.kind, total: 0, read: 0, noted: 0, maybe: 0 }), n = nt[p.sn]; g.total++; if (n && n.on) g.noted++; if (reads[p.sn] || (n && n.on)) g.read++; else if (opens[p.sn]) g.maybe++; });
  var gs = Object.keys(G).map(function (k) { return G[k]; }).filter(function (g) { return g.total; }), tot = 0, rd = 0, mb = 0, nd = 0; gs.forEach(function (g) { tot += g.total; rd += g.read; mb += g.maybe; nd += g.noted; });
  var list = people.map(function (p) { var n = nt[p.sn] || {}; return { name: p.name, kind: p.kind, unit: p.unit, seen: reads[p.sn] || (n.on ? n.on : ''), noted: n.on || '', rx: n.rx || '' }; }).sort(function (x, y) { return (x.name < y.name ? -1 : x.name > y.name ? 1 : 0); });
  var rxc = {}; Object.keys(nt).forEach(function (k) { if (nt[k].rx) rxc[nt[k].rx] = (rxc[nt[k].rx] || 0) + 1; });
  return { ok: true, total: tot, readCount: rd, notedCount: nd, groups: gs, maybeOpened: mb, people: list, rx: rxc };
}
// ---- "Noted" and reactions on announcements (VIE, Dec 14). One row per person per announcement: NOTED ON is set when the person taps Noted; REACTION is one of SHR_OK (tap again to remove).
// "Seen" (Ann Reads) is still set by itself when the announcement is on the person's screen; Noted is the person's own confirmation.
var ANN_NT_HEAD = ['ID', 'SN', 'NAME', 'NOTED ON', 'REACTION', 'REACTED ON'];
function annNtRows_(ss) { var s = ss.getSheetByName('Ann Noted'); return s ? vals_(s) : []; }
function annNtMap_(ss, me) { // id -> { c: {emoji: count}, mine: '', noted: bool, nc: count noted }
  var m = {}; me = String(me || '').toUpperCase();
  annNtRows_(ss).forEach(function (r) { var id = String(r[0]); if (!id) return; var o = m[id] = m[id] || { c: {}, mine: '', noted: false, nc: 0 }, mine = String(r[1]).toUpperCase() === me;
    if (r[3]) { o.nc++; if (mine) o.noted = true; } if (r[4]) { o.c[r[4]] = (o.c[r[4]] || 0) + 1; if (mine) o.mine = String(r[4]); } });
  return m;
}
function annNtAdd_(o, m) { var x = m[o.id] || { c: {}, mine: '', noted: false, nc: 0 }; o.rx = x.c; o.mine = x.mine; o.noted = x.noted; o.notedN = x.nc; return o; }
function annMayTouch_(w, id) { // the person can see this announcement (or it is the active emergency broadcast)
  var u = w.u; if (id.charAt(0) === 'B') { var b = activeBroadcast_(w.ss); if (b && 'B' + b.ID === id) return true; }
  var a = objs_(sh_(w.ss, 'Announcements', ANN_HEAD), ANN_HEAD).filter(function (x) { return String(x.ID) === id; })[0]; if (!a || a.STATUS !== 'PUBLISHED') return false;
  if (u.staff || u.admin || String(a.BY).indexOf('(' + u.sn + ')') >= 0) return true;
  if (u.role === 'OFFICER') return annVisible_(w.ss, u).some(function (x) { return x.ID === id; });
  return annSeen_(a, u);
}
function annNtSet_(w, id, col, val) { // col: 'NOTED' or 'REACTION'
  var me = String(w.u.sn).toUpperCase(), s = sh_(w.ss, 'Ann Noted', ANN_NT_HEAD), v = vals_(s), at = -1;
  for (var i = 0; i < v.length; i++) if (String(v[i][0]) === id && String(v[i][1]).toUpperCase() === me) { at = i; break; }
  if (at < 0) { var row = [id, me, w.u.name, '', '', '']; if (col === 'NOTED') row[3] = stamp_(); else if (val) { row[4] = val; row[5] = stamp_(); } if (row[3] || row[4]) s.appendRow(row); return; }
  if (col === 'NOTED') { if (!v[at][3]) s.getRange(at + 2, 4).setValue(stamp_()); }
  else s.getRange(at + 2, 5, 1, 2).setValues([[val || '', val ? stamp_() : '']]);
}
function annNoted(token, id) {
  var w = who_(token); id = String(id || ''); if (!id) return { ok: false, msg: 'Not found.' }; if (!annMayTouch_(w, id)) return { ok: false, msg: 'This announcement is no longer posted.' };
  annRead(token, id); annNtSet_(w, id, 'NOTED'); var o = annNtMap_(w.ss, w.u.sn)[id] || { c: {}, mine: '', nc: 0 }; return { ok: true, noted: true, notedN: o.nc };
}
function annReact(token, id, rx) {
  var w = who_(token); id = String(id || ''); rx = String(rx || ''); if (SHR_OK.indexOf(rx) < 0) return { ok: false, msg: 'Unknown reaction.' };
  if (!id || id.charAt(0) === 'B' || !annMayTouch_(w, id)) return { ok: false, msg: 'This announcement is no longer posted.' };
  var cur = (annNtMap_(w.ss, w.u.sn)[id] || {}).mine || ''; annNtSet_(w, id, 'REACTION', cur === rx ? '' : rx);
  var o = annNtMap_(w.ss, w.u.sn)[id] || { c: {}, mine: '' }; return { ok: true, c: o.c, mine: o.mine };
}
// ---- emergency broadcast: a red banner on every page + a bell message + as many emails as today's Gmail quota allows ----
var BC_HEAD = ['ID', 'TIMESTAMP', 'TITLE', 'BODY', 'BY', 'ACTIVE', 'EMAILED', 'ENDED ON'];
function broadcastSend(token, title, body, email) {
  var w = adminOnly_(token), ss = w.ss; title = String(title || '').trim(); body = String(body || '').trim();
  if (title.length < 3 || title.length > 80) return { ok: false, msg: 'The title must be 3 to 80 characters.' }; if (body.length < 5 || body.length > 800) return { ok: false, msg: 'The message must be 5 to 800 characters.' };
  var id = uid_(), s = sh_(ss, 'Broadcast', BC_HEAD); objs_(s, BC_HEAD).forEach(function (b) { if (b.ACTIVE === 'YES') { s.getRange(b._row, 6).setValue('NO'); s.getRange(b._row, 8).setValue(stamp_()); } });
  s.appendRow([id, stamp_(), title, body, byTag_(w.u), 'YES', 0, '']); notify_(ss, '*', 'BROADCAST', title, body, ''); log_(ss, 'BROADCAST', w.u.name, title);
  var sent = 0, skipped = 0, queued = 0, quota = 0; try { quota = MailApp.getRemainingDailyQuota(); } catch (e) { quota = 90; }
  if (email) {
    var url = ''; try { url = portalUrl_(); } catch (e1) {}
    var to = []; cadets_(ss, true).forEach(function (r) { if (r.EMAIL) to.push([r['STUDENT NUMBER'], r.NAME, r.EMAIL]); }); officers_(ss).forEach(function (r) { if (r.EMAIL) to.push([r['STUDENT NUMBER'], r.NAME, r.EMAIL]); }); tseStaff_(ss).forEach(function (r) { if (r.EMAIL) to.push([r.USERNAME, r.NAME, r.EMAIL]); });
    to.forEach(function (p) { var api = apiUrl_(), px = api ? '<img src="' + api + (api.indexOf('?') < 0 ? '?' : '&') + 'px=' + Utilities.base64EncodeWebSafe('B' + id + '|' + String(p[0]).toUpperCase()) + '" width="1" height="1" style="display:none" alt="">' : '', mo = { to: p[2], name: UNIT, subject: UNIT + ': IMPORTANT - ' + title, htmlBody: mailShell_(p[1], '<p style="font-size:16px"><b>' + esc_(title) + '</b></p><p>' + esc_(body).replace(/\n/g, '<br>') + '</p>' + (url ? '<p><a href="' + url + '">Open the portal</a> and press "Noted".</p>' : '') + px) };
      if (sent >= quota - 10) { if (queueMail_(mo, 'Gmail daily limit reached')) queued++; else skipped++; return; }   // over the daily limit: sent by the hourly job
      try { sendMail_(mo); sent++; } catch (e3) { if (queueMail_(mo, e3 && e3.message)) queued++; else skipped++; } });
    s.getRange(s.getLastRow(), 7).setValue(sent);
  }
  try { var cc = CacheService.getScriptCache(); cadets_(ss, true).forEach(function (r) { cc.remove('BDG|' + String(r['STUDENT NUMBER']).toUpperCase()); }); } catch (e4) {}
  return { ok: true, id: id, sent: sent, skipped: skipped, queued: queued };
}
function broadcastEnd(token) { var w = adminOnly_(token), s = sh_(w.ss, 'Broadcast', BC_HEAD); objs_(s, BC_HEAD).forEach(function (b) { if (b.ACTIVE === 'YES') { s.getRange(b._row, 6).setValue('NO'); s.getRange(b._row, 8).setValue(stamp_()); } }); log_(w.ss, 'BROADCAST', w.u.name, 'Broadcast ended'); return { ok: true }; }
function broadcastList(token) { var w = adminOnly_(token); return objs_(sh_(w.ss, 'Broadcast', BC_HEAD), BC_HEAD).reverse().slice(0, 10).map(function (b) { return { id: 'B' + b.ID, on: tsx_(b.TIMESTAMP), title: b.TITLE, body: b.BODY, active: b.ACTIVE === 'YES', emailed: Number(b.EMAILED) || 0 }; }); }
// A 1x1 image in the email calls this when the email is opened. Gmail often blocks images, so this only says "maybe opened".
function pixel_(k) { try { var p = Utilities.newBlob(Utilities.base64DecodeWebSafe(String(k))).getDataAsString().split('|'), ss = ss_(), s = sh_(ss, 'Mail Opens', ['ID', 'SN', 'ON']), sn = String(p[1] || '').toUpperCase(); if (p[0] && sn && !vals_(s).some(function (r) { return String(r[0]) === p[0] && String(r[1]).toUpperCase() === sn; })) s.appendRow([p[0], sn, stamp_()]); } catch (e) {} return ContentService.createTextOutput(''); }

// ---- task messages and photo proof ----
var TC_HEAD = ['ID', 'TASK ID', 'TIMESTAMP', 'SN', 'NAME', 'ROLE', 'TEXT', 'FILE ID', 'FILE NAME'];
function taskAccess_(u, r, ss) { var sn = String(u.sn).toUpperCase(); if (!!u.staff || String(r['OFFICER SN']).toUpperCase() === sn || String(r['ASSIGNED BY SN']).toUpperCase() === sn) return true;
  return !!(ss && r['TEAM ID'] && teamRows_(ss, r['TEAM ID']).some(function (x) { return String(x['OFFICER SN']).toUpperCase() === sn; })); }
function teamRows_(ss, teamId) { return teamId ? objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD).filter(function (x) { return x['TEAM ID'] === teamId; }) : []; }
function taskRow_(ss, id) { return objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; }
function taskThread(token, id) {
  var w = who_(token), u = w.u, r = taskRow_(w.ss, id); if (!r) return { ok: false, msg: 'Task not found.' }; if (!taskAccess_(u, r, w.ss)) throw new Error('Not allowed.');
  var tk = r['TEAM ID'] || id, L = objs_(sh_(w.ss, 'Task Comments', TC_HEAD), TC_HEAD).filter(function (c) { return c['TASK ID'] === tk; }).map(function (c) { return { id: c.ID, on: tsx_(c.TIMESTAMP), name: c.NAME, role: c.ROLE, mine: String(c.SN).toUpperCase() === String(u.sn).toUpperCase(), text: c.TEXT, file: c['FILE ID'], fname: c['FILE NAME'] }; });
  return { ok: true, list: L, locked: r.STATUS === 'VERIFIED' };
}
var TASK_FILE_TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', heic: 'image/heic', pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', txt: 'text/plain', csv: 'text/csv' }, TASK_FILE_MAX = 4000000, TASK_FILES_MAX = 15;
function taskPost(token, id, text, fileB64, fileName) {   // a message, with a photo or a file (PDF, Word, Excel, PowerPoint, text): the file is saved in the Google Drive folder "PNC ROTC Portal > Task Files"
  var w = who_(token), u = w.u, ss = w.ss, r = taskRow_(ss, id); if (!r) return { ok: false, msg: 'Task not found.' }; if (!taskAccess_(u, r, ss)) throw new Error('Not allowed.');
  lockCheck_(); var tk = r['TEAM ID'] || id; text = String(text || '').trim(); if (text.length > 500) return { ok: false, msg: 'The message is too long (500 characters).' }; if (!text && !fileB64) return { ok: false, msg: 'Type a message or attach a photo / file.' };
  var fid = '', fname = '';
  if (fileB64) {
    fname = String(fileName || 'file').replace(/[^\w.\- ]/g, '').slice(0, 60) || 'file'; var ext = (/\.([A-Za-z0-9]+)$/.exec(fname) || [])[1]; ext = String(ext || '').toLowerCase();
    if (!TASK_FILE_TYPES[ext]) return { ok: false, msg: 'This file type is not allowed. Use a photo, PDF, Word, Excel, PowerPoint, TXT or CSV file.' };
    fileB64 = String(fileB64).replace(/^data:[^;]*;base64,/, ''); if (fileB64.length > TASK_FILE_MAX * 1.4) return { ok: false, msg: 'The file is too big (' + Math.round(TASK_FILE_MAX / 1000000) + ' MB at most).' };
    var n = objs_(sh_(ss, 'Task Comments', TC_HEAD), TC_HEAD).filter(function (c) { return c['TASK ID'] === tk && c['FILE ID']; }).length; if (n >= TASK_FILES_MAX) return { ok: false, msg: 'A task can have at most ' + TASK_FILES_MAX + ' files.' };
    var bytes = Utilities.base64Decode(fileB64); if (bytes.length > TASK_FILE_MAX) return { ok: false, msg: 'The file is too big (' + Math.round(TASK_FILE_MAX / 1000000) + ' MB at most).' };
    var tfo = driveSub_(TASK_FOLDER, 'PNC ROTC Task Proof'), pn = (String(u.name) + ' (' + String(u.sn).toUpperCase() + ')').replace(/[\\\/:*?"<>|]/g, '-').slice(0, 80), pit = tfo.getFoldersByName(pn);   // one subfolder for each officer / staff who uploads
    fid = (pit.hasNext() ? pit.next() : tfo.createFolder(pn)).createFile(Utilities.newBlob(bytes, TASK_FILE_TYPES[ext], r.ID + '-' + stamp_().replace(/[: ]/g, '') + '-' + fname)).getId();
  }
  sh_(ss, 'Task Comments', TC_HEAD).appendRow([uid_(), tk, stamp_(), String(u.sn).toUpperCase(), u.name, u.staff ? 'Training Staff / Admin' : 'Cadet Officer', text, fid, fname]);
  var meSn = String(u.sn).toUpperCase(), others = {}; if (String(r['ASSIGNED BY SN']).toUpperCase() !== meSn) others[r['ASSIGNED BY SN']] = 1; (r['TEAM ID'] ? teamRows_(ss, r['TEAM ID']) : [r]).forEach(function (x) { if (String(x['OFFICER SN']).toUpperCase() !== meSn) others[x['OFFICER SN']] = 1; }); Object.keys(others).forEach(function (other) { if (other) notify_(ss, other, 'TASK', 'New message on a task', u.name + ': ' + (text || (fid ? 'sent a file' : '')) + ' (' + r.TITLE + ')', 'tasks' + tref_(r.TITLE)); });
  log_(ss, 'TASK', u.name, 'Message' + (fid ? ' with file' : '') + ' on task: ' + r.TITLE); return { ok: true };
}
function taskFile(token, fileId) {   // download any file of a task message (the Drive folder is private: the portal hands the file over only to those who can see the task)
  var w = who_(token), u = w.u, c = objs_(sh_(w.ss, 'Task Comments', TC_HEAD), TC_HEAD).filter(function (x) { return x['FILE ID'] === fileId; })[0]; if (!c) throw new Error('Not found.');
  var r = taskRow_(w.ss, c['TASK ID']) || teamRows_(w.ss, c['TASK ID'])[0]; if (!r || !taskAccess_(u, r, w.ss)) throw new Error('Not allowed.');
  var b = DriveApp.getFileById(fileId).getBlob(); return { ok: true, name: String(c['FILE NAME'] || 'file'), mime: b.getContentType(), data: Utilities.base64Encode(b.getBytes()) };
}
function taskPhoto(token, fileId) {
  var w = who_(token), u = w.u, c = objs_(sh_(w.ss, 'Task Comments', TC_HEAD), TC_HEAD).filter(function (x) { return x['FILE ID'] === fileId; })[0]; if (!c) throw new Error('Not found.');
  var r = taskRow_(w.ss, c['TASK ID']) || teamRows_(w.ss, c['TASK ID'])[0]; if (!r || !taskAccess_(u, r, w.ss)) throw new Error('Not allowed.');
  return { ok: true, data: 'data:image/jpeg;base64,' + Utilities.base64Encode(DriveApp.getFileById(fileId).getBlob().getBytes()) };
}
// ---- calendar feed (.ics): TD dates, evaluation opening, tasks due, makeup dates. Add the link in Google Calendar > Other calendars > From URL. ----
function calSig_(sn) { var p = PropertiesService.getScriptProperties(), sec = p.getProperty('CAL_SECRET'); if (!sec) { sec = Utilities.getUuid(); p.setProperty('CAL_SECRET', sec); } return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sec + '|' + String(sn).toUpperCase(), Utilities.Charset.UTF_8)).slice(0, 14); }
function calLink(token) { var w = who_(token), sn = String(w.u.sn).toUpperCase(), url = ''; try { url = apiUrl_(); } catch (e) {} return { ok: true, url: url ? url + (url.indexOf('?') < 0 ? '?' : '&') + 'cal=' + encodeURIComponent(sn + '.' + calSig_(sn)) : '' }; }
function icsEsc_(t) { return String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
function calFeed_(k) {
  var p = String(k || '').split('.'), sn = String(p[0] || '').toUpperCase(), out = ContentService.createTextOutput('');
  try {
    if (!sn || p[1] !== calSig_(sn)) return ContentService.createTextOutput('Invalid calendar link.');
    var ss = ss_(), ev = [], add = function (id, d, title, desc) { if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return; var n = new Date(d + 'T00:00:00Z'); n.setUTCDate(n.getUTCDate() + 1); ev.push(['BEGIN:VEVENT', 'UID:' + id + '@pncrotcu', 'DTSTAMP:' + Utilities.formatDate(new Date(), 'UTC', "yyyyMMdd'T'HHmmss'Z'"), 'DTSTART;VALUE=DATE:' + d.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + n.toISOString().slice(0, 10).replace(/-/g, ''), 'SUMMARY:' + icsEsc_(title), 'DESCRIPTION:' + icsEsc_(desc || ''), 'END:VEVENT'].join('\r\n')); };
    var tds = tds_(ss); if (tdB_(ss)) add('td1b', tdB_(ss), 'ROTC Training Day 1 (second date)', UNIT); tds.forEach(function (d, i) { add('td' + (i + 1), d, 'ROTC Training Day ' + (i + 1), UNIT); }); if (tds[13]) add('eval14', tds[13], 'Evaluation of the Training Staff opens (TD 14)', UNIT);
    objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD).forEach(function (r) { if (r.STATUS === 'VERIFIED' || r.STATUS === 'CANCELLED') return; if (String(r['OFFICER SN']).toUpperCase() === sn || String(r['ASSIGNED BY SN']).toUpperCase() === sn) add('task' + r.ID, String(r['DUE DATE']).slice(0, 10), 'Task due: ' + r.TITLE, String(r['OFFICER NAME']) + ' | ' + String(r.DETAILS || '')); });
    return ContentService.createTextOutput(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PNCROTCU//Portal//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:' + icsEsc_(UNIT), 'X-WR-TIMEZONE:Asia/Manila'].concat(ev).concat(['END:VCALENDAR']).join('\r\n')).setMimeType(ContentService.MimeType.ICAL);
  } catch (e) { return out; }
}

// ---- term lock: after the final grades nobody can change attendance, merits / demerits or scores until the Admin unlocks it ----
function lockState_(ss) {
  var cc = CacheService.getScriptCache(), hit = cc.get('LOCKST'); if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var o = { locked: false, on: '', by: '', reason: '' }; vals_(sh_(ss, 'Data Lock', ['KEY', 'VALUE'])).forEach(function (r) { var k = String(r[0]); if (k === 'LOCKED') o.locked = String(r[1]).toUpperCase() === 'YES'; if (k === 'ON') o.on = tsx_(r[1]); if (k === 'BY') o.by = String(r[1]); if (k === 'REASON') o.reason = String(r[1]); });
  try { cc.put('LOCKST', JSON.stringify(o), 600); } catch (e2) {} return o;
}
function lockCheck_() { var st = lockState_(ss_()); if (st.locked) throw new Error('The records are LOCKED since ' + st.on.slice(0, 10) + (st.reason ? ' (' + st.reason + ')' : '') + '. Nobody can change attendance, merits, demerits or scores. Only the Admin can unlock them.'); }
var LOCK_SHEETS = ['ATTENDANCE', 'Officer Attendance', 'Staff Attendance', 'APTITUDE LOG', 'QUIZ-EXAM LOG', 'Time In-Out'];
function termLock(token, lock, reason) {
  var w = adminTacOnly_(token), ss = w.ss, s = sh_(ss, 'Data Lock', ['KEY', 'VALUE']); lock = !!lock; reason = String(reason || '').trim().slice(0, 100);
  if (lock && !reason) return { ok: false, msg: 'Type the reason (example: Final grades released).' };
  var rows = [['LOCKED', lock ? 'YES' : 'NO'], ['ON', stamp_()], ['BY', byTag_(w.u)], ['REASON', lock ? reason : '']], v = vals_(s);
  rows.forEach(function (kv) { var f = false; v.forEach(function (r, i) { if (r[0] === kv[0]) { s.getRange(i + 2, 2).setValue(kv[1]); f = true; } }); if (!f) s.appendRow(kv); });
  try { CacheService.getScriptCache().remove('LOCKST'); } catch (e) {}
  try { LOCK_SHEETS.forEach(function (n) { var sh = ss.getSheetByName(n); if (!sh) return; sh.getProtections(SpreadsheetApp.ProtectionType.SHEET).forEach(function (p) { if (/ROTCU? LOCK$/.test(String(p.getDescription()))) p.remove(); }); if (lock) { var p = sh.protect().setDescription('PNC ROTC LOCK'); try { p.removeEditors(p.getEditors()); } catch (e1) {} try { if (p.canDomainEdit()) p.setDomainEdit(false); } catch (e2) {} } }); } catch (e3) {}
  log_(ss, 'LOCK', w.u.name, lock ? 'Records LOCKED: ' + reason : 'Records UNLOCKED'); return { ok: true };
}
function lockInfo(token) { var w = who_(token); return lockState_(w.ss); }

// ---- grade release: a term's grades stay hidden from the cadets until an Admin presses Release (Overview > Release grades). Then the cadets are emailed (once each, by the hourly notice job). ----
function relState_(ss) {
  var cc = CacheService.getScriptCache(), hit = cc.get('RELST'); if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var o = { on: [false, false, false], by: ['', '', ''] }; vals_(sh_(ss, 'Data Lock', ['KEY', 'VALUE'])).forEach(function (r) { var m = String(r[0]).match(/^RELEASED (PRELIM|MIDTERM|FINAL)( BY)?$/); if (!m) return; var t = ['PRELIM', 'MIDTERM', 'FINAL'].indexOf(m[1]); if (m[2]) o.by[t] = String(r[1] || ''); else o.on[t] = String(r[1]).toUpperCase() === 'YES'; });
  try { cc.put('RELST', JSON.stringify(o), 600); } catch (e2) {} return o;
}
function releaseInfo(token) { var w = need_(token); if (!w.u.admin) return { ok: false, msg: 'Admin only.' }; var o = relState_(w.ss); return { ok: true, terms: TERMS, on: o.on, by: o.by }; }
function releaseGrades(token, term, on) {
  var w = need_(token); if (!w.u.admin) return { ok: false, msg: 'Only the Admins can release grades.' };
  var t = TERMS.indexOf(String(term)); if (t < 0) return { ok: false, msg: 'Choose Prelim, Midterm or Final.' }; on = !!on;
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var s = sh_(w.ss, 'Data Lock', ['KEY', 'VALUE']), K = 'RELEASED ' + TERMS[t].toUpperCase(), rows = [[K, on ? 'YES' : 'NO'], [K + ' BY', (on ? 'Released ' : 'Hidden ') + stamp_() + ' by ' + byTag_(w.u)]], v = vals_(s);
    rows.forEach(function (kv) { var f = false; v.forEach(function (r, i) { if (r[0] === kv[0]) { s.getRange(i + 2, 2).setValue(kv[1]); f = true; } }); if (!f) s.appendRow(kv); });
    try { CacheService.getScriptCache().remove('RELST'); } catch (e) {}
    log_(w.ss, 'GRADES', w.u.name, (on ? 'Released ' : 'Hid again ') + TERMS[t] + ' grades');
    try { updateGrades_(w.ss); } catch (e1) {}
  } finally { lock.releaseLock(); }
  return { ok: true, msg: on ? TERMS[t] + ' grades are now open to the cadets. Each cadet gets one email (sent by the hourly job, spread over the daily email limit).' : TERMS[t] + ' grades are hidden from the cadets again.' };
}

// ---- Makeup TD: handled by the Training Staff (with the Admin and Tactical Officer) and the Cadet Officers. The cadet does NOT see it.
// A Cadet Officer (or the Training Staff) records a makeup for an absent cadet; the Training Staff approves a date and an activity and marks it done (the TD becomes Present).
// Everybody concerned is told: all the Training Team, and the Cadet Officers of that cadet's company. The cadet gets no message.
var MK_HEAD = ['ID', 'CREATED', 'SN', 'NAME', 'UNIT', 'TD', 'REASON', 'STATUS', 'DECIDED BY', 'DECIDED ON', 'MAKEUP DATE', 'ACTIVITY', 'DONE BY', 'DONE ON', 'REMARKS'];
var MK_LATE = 'LATE ENROLLEE MAKEUP'; function mkLate_(r) { return String(r.REASON || '').indexOf(MK_LATE) === 0; }
var MK_MAX = 2, MK_DAYS = 14; // at most 2 makeups for each cadet, recorded within 14 days after the missed TD
function mkOut_(r) { return { id: r.ID, on: tsx_(r.CREATED), sn: r.SN, name: r.NAME, unit: r.UNIT, td: Number(r.TD), reason: r.REASON, status: r.STATUS, by: r['DECIDED BY'], date: String(r['MAKEUP DATE'] || '').slice(0, 10), activity: r.ACTIVITY, remarks: r.REMARKS }; }
function mkWho_(token) { var w = who_(token), u = w.u; if (!(u.staff || (u.role === 'OFFICER' && u.approved))) throw new Error('Training Staff and Cadet Officers only.'); return w; }
// tell the Training Staff and the Cadet Officers of the cadet's company (never the cadet)
function mkTell_(ss, p, title, text) {
  notify_(ss, 'STAFF', 'MAKEUP', title, text, 'mk');
  officers_(ss).forEach(function (o) { if (String(o.COMPANY || '').toUpperCase() === String(p.COMPANY || '').toUpperCase() || o.CLS === '1ST') notify_(ss, String(o['STUDENT NUMBER']).toUpperCase(), 'MAKEUP', title, text, 'mk'); });
}
function makeupAbsent(token) {
  var w = mkWho_(token), ss = w.ss, c = ctx_(ss), td = today_(), all = objs_(sh_(ss, 'Makeup', MK_HEAD), MK_HEAD), inScope = scope_(w, {}, false), out = [];
  cadets_(ss, true).filter(inScope).forEach(function (p) {
    var sn = String(p['STUDENT NUMBER']).toUpperCase(), a = c.att[sn] || [], mine = all.filter(function (r) { return String(r.SN).toUpperCase() === sn && r.STATUS !== 'REJECTED' && !mkLate_(r); });
    a.forEach(function (x, i) { if (x !== 'A' || !c.tds[i]) return; var d = c.tds[i], days = Math.floor((new Date(td + 'T00:00:00Z') - new Date(d + 'T00:00:00Z')) / 86400000), m = mine.filter(function (r) { return Number(r.TD) === i + 1; })[0];
      if (!m && days <= MK_DAYS && mine.length < MK_MAX) out.push({ sn: p['STUDENT NUMBER'], name: p.NAME, unit: p.COMPANY + ' / ' + p.PLATOON, td: i + 1, date: d, days: days }); });
  });
  return { list: out.sort(function (a, b) { return b.date < a.date ? -1 : b.date > a.date ? 1 : a.name < b.name ? -1 : 1; }).slice(0, 300), max: MK_MAX, days: MK_DAYS, locked: lockState_(ss).locked };
}
// v57: simple makeup. The list shows the cadets who have 2 absences or more (WARN_AT). Pick the absent TD and press the button: the TD becomes M at once.
function makeupEligible(token, sc) {
  var w = mkWho_(token), ss = w.ss, c = ctx_(ss), all = objs_(sh_(ss, 'Makeup', MK_HEAD), MK_HEAD), inScope = scope_(w, sc || {}, true), out = [];
  cadets_(ss, true).filter(inScope).forEach(function (p) {
    var sn = String(p['STUDENT NUMBER']).toUpperCase(), a = c.att[sn] || [], ab = 0, tds = [], done = all.filter(function (r) { return String(r.SN).toUpperCase() === sn && r.STATUS === 'DONE' && !mkLate_(r); }).length;
    a.forEach(function (x, i) { if (x !== 'A' || !c.tds[i]) return; ab++; tds.push({ td: i + 1, date: c.tds[i] }); });
    if (ab >= WARN_AT && done < MK_MAX) out.push({ sn: p['STUDENT NUMBER'], name: p.NAME, unit: p.COMPANY + ' / ' + p.PLATOON, abs: ab, done: done, tds: tds });
  });
  return { list: out.sort(function (a, b) { return b.abs - a.abs || (a.name < b.name ? -1 : 1); }).slice(0, 300), max: MK_MAX, warn: WARN_AT, locked: lockState_(ss).locked };
}
function makeupMark(token, sn, td, note) {
  var w = mkWho_(token), u = w.u, ss = w.ss; lockCheck_(); td = Number(td); sn = String(sn || '').toUpperCase(); note = String(note || '').trim().slice(0, 200);
  var p = person_(ss, sn); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Choose a cadet.' }; if (!scope_(w, {}, false)(p)) return { ok: false, msg: 'That cadet is not in your company.' };
  var m;
  {
    var e = makeupEligible(token).list.filter(function (x) { return String(x.sn).toUpperCase() === sn; })[0];
    if (!e) return { ok: false, msg: 'This cadet is not on the makeup list (needs ' + WARN_AT + ' absences or more, and at most ' + MK_MAX + ' makeups).' };
    if (!e.tds.some(function (x) { return x.td === td; })) return { ok: false, msg: 'The cadet was not absent on that TD.' };
    m = markAttendance(token, sn, td, {}, 'M'); if (!m.ok) return m;
    sh_(ss, 'Makeup', MK_HEAD).appendRow([uid_(), stamp_(), sn, p.NAME, (p.COMPANY || '') + ' / ' + (p.PLATOON || ''), td, note || 'Makeup TD', 'DONE', byTag_(u), stamp_(), '', note, byTag_(u), stamp_(), '']);
  }
  mkTell_(ss, p, 'Makeup TD ' + td, byTag_(u) + ' marked the makeup of ' + p.NAME + ' for TD ' + td + ' as done. It now shows M.'); log_(ss, 'MAKEUP', u.name, 'Makeup done: TD ' + td + ' of ' + p.NAME); return { ok: true };
}
// Undo a makeup marked by mistake: the TD goes back to ABSENT and the makeup record is removed.
function makeupUndo(token, sn, td) {
  var w = mkWho_(token), u = w.u, ss = w.ss; lockCheck_(); td = Number(td); sn = String(sn || '').toUpperCase();
  var p = person_(ss, sn); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' }; if (!scope_(w, {}, false)(p)) return { ok: false, msg: 'That cadet is not in your company.' };
  var s = sh_(ss, 'Makeup', MK_HEAD), rows = objs_(s, MK_HEAD).filter(function (r) { return String(r.SN).toUpperCase() === sn && Number(r.TD) === td && r.STATUS === 'DONE'; });
  if (!rows.length) return { ok: false, msg: 'No done makeup found for TD ' + td + '.' };
  var late = rows.some(mkLate_), m = markAttendance(token, sn, td, {}, late ? '' : 'A'); if (!m.ok) return m;
  rows.sort(function (a, b) { return b._row - a._row; }).forEach(function (r) { delRow_(s, r._row); });
  log_(ss, 'MAKEUP', u.name, 'Makeup undone: TD ' + td + ' of ' + p.NAME + (late ? ' is TO MAKE UP again (late enrollee)' : ' is ABSENT again')); return { ok: true };
}
// ---- Late enrollees (VIE, Dec 21): a cadet who became official after some TDs were held must make up those TDs.
// They are never absences. A made-up TD shows M and counts in the attendance grade, with NO -6, and it is NOT counted in the limit of MK_MAX makeups.
function lateMakeupList(token, sc) {
  var w = mkWho_(token), ss = w.ss, c = ctx_(ss), inScope = scope_(w, sc || {}, true), out = [], cand = [];
  cadets_(ss, true).filter(inScope).forEach(function (p) {
    var sn = String(p['STUDENT NUMBER']).toUpperCase(), o = c.off[p['STUDENT NUMBER']] || c.off[sn]; if (!o || p['DROP TYPE']) return;
    var a = c.att[p['STUDENT NUMBER']] || c.att[sn] || [], tds = [], mk = 0, pre = 0, lt = !!c.late[sn];
    for (var i = 0; i < 15; i++) { if (!c.tds[i] || c.tds[i] >= o || c.tds[i] >= c.today) continue; pre++; var x = a[i] || ''; if (x === 'M') mk++; else if (x !== 'P' && x !== 'L') tds.push({ td: i + 1, date: c.tds[i] }); }
    var row = { sn: p['STUDENT NUMBER'], name: p.NAME, unit: p.COMPANY + ' / ' + p.PLATOON, official: o, pre: pre, left: tds.length, done: mk, tds: tds };
    if (lt) out.push(row); else if (pre && tds.length) cand.push(row);
  });
  var byN = function (a, b) { return b.left - a.left || (a.name < b.name ? -1 : 1); };
  return { list: out.sort(byN).slice(0, 300), cand: cand.sort(byN).slice(0, 300), canTag: !!w.u.staff, locked: lockState_(ss).locked };
}
// Tag / untag a cadet as a late enrollee: Training Staff and Admins only (VIE, Dec 21: manual, never automatic).
function lateTag(token, sn, on) {
  var w = mkWho_(token), u = w.u, ss = w.ss; lockCheck_(); if (!u.staff) return { ok: false, msg: 'Only the Training Staff and the Admins can tag a late enrollee.' };
  sn = String(sn || '').toUpperCase(); var p = person_(ss, sn); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Cadet not found.' };
  var s = sh_(ss, 'Late Enrollees', LATE_HEAD), rows = objs_(s, LATE_HEAD).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === sn; });
  if (on) { if (rows.length) return { ok: true }; s.appendRow([p['STUDENT NUMBER'], p.NAME, byTag_(u), stamp_()]); log_(ss, 'MAKEUP', u.name, 'Tagged as late enrollee: ' + p.NAME); return { ok: true }; }
  var done = objs_(sh_(ss, 'Makeup', MK_HEAD), MK_HEAD).some(function (r) { return String(r.SN).toUpperCase() === sn && r.STATUS === 'DONE' && mkLate_(r); });
  if (done) return { ok: false, msg: 'Undo the late enrollee makeups of this cadet first (Makeups done list).' };
  rows.sort(function (a, b) { return b._row - a._row; }).forEach(function (r) { delRow_(s, r._row); }); log_(ss, 'MAKEUP', u.name, 'Late enrollee tag removed: ' + p.NAME); return { ok: true };
}
function lateMakeupMark(token, sn, td, note) {
  var w = mkWho_(token), u = w.u, ss = w.ss; lockCheck_(); td = Number(td); sn = String(sn || '').toUpperCase(); note = String(note || '').trim().slice(0, 200);
  var p = person_(ss, sn); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Choose a cadet.' }; if (!scope_(w, {}, false)(p)) return { ok: false, msg: 'That cadet is not in your company.' };
  var e = lateMakeupList(token).list.filter(function (x) { return String(x.sn).toUpperCase() === sn; })[0];
  if (!e || !e.tds.some(function (x) { return x.td === td; })) return { ok: false, msg: 'TD ' + td + ' is not a TD this cadet has to make up (the cadet is not tagged as a late enrollee, the TD was not held before the cadet became official, or it is already made up).' };
  var m = markAttendance(token, sn, td, {}, 'M'); if (!m.ok) return m;
  sh_(ss, 'Makeup', MK_HEAD).appendRow([uid_(), stamp_(), p['STUDENT NUMBER'], p.NAME, (p.COMPANY || '') + ' / ' + (p.PLATOON || ''), td, MK_LATE + (note ? ': ' + note : ''), 'DONE', byTag_(u), stamp_(), '', note, byTag_(u), stamp_(), 'Late enrollee (official on ' + e.official + ')']);
  mkTell_(ss, p, 'Makeup TD ' + td, byTag_(u) + ' marked the late enrollee makeup of ' + nmFmt_(p.NAME) + ' for TD ' + td + ' as done. It now shows M.'); log_(ss, 'MAKEUP', u.name, 'Late enrollee makeup done: TD ' + td + ' of ' + p.NAME); return { ok: true };
}
function makeupCreate(token, sn, td, reason) {
  var w = mkWho_(token), u = w.u, ss = w.ss; lockCheck_(); td = Number(td); reason = String(reason || '').trim(); sn = String(sn || '').toUpperCase();
  if (reason.length < 5 || reason.length > 300) return { ok: false, msg: 'Write the reason (5 to 300 characters).' };
  var p = person_(ss, sn); if (!p._row || p.ROLE !== 'CADET') return { ok: false, msg: 'Choose a cadet.' }; if (!scope_(w, {}, false)(p)) return { ok: false, msg: 'That cadet is not in your company.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var a = makeupAbsent(token).list.filter(function (x) { return String(x.sn).toUpperCase() === sn && x.td === td; })[0];
    if (!a) { var dup = objs_(sh_(ss, 'Makeup', MK_HEAD), MK_HEAD).some(function (r) { return String(r.SN).toUpperCase() === sn && Number(r.TD) === td && r.STATUS !== 'REJECTED'; }); return dup ? { ok: false, dup: true, msg: 'Already submitted: a makeup for TD ' + td + ' of this cadet is already recorded.' } : { ok: false, msg: 'This cadet was not absent on that TD, it is more than ' + MK_DAYS + ' days ago, or the cadet already has ' + MK_MAX + ' makeups.' }; }
    sh_(ss, 'Makeup', MK_HEAD).appendRow([uid_(), stamp_(), sn, p.NAME, (p.COMPANY || '') + ' / ' + (p.PLATOON || ''), td, reason, 'REQUESTED', '', '', '', '', '', '', '']);
  } finally { lock.releaseLock(); }
  mkTell_(ss, p, 'Makeup TD', byTag_(u) + ' recorded a makeup for ' + p.NAME + ' (TD ' + td + '). The Training Staff sets the date and activity.'); log_(ss, 'MAKEUP', u.name, 'Recorded makeup for TD ' + td + ' of ' + p.NAME); return { ok: true };
}
function makeupList(token, sc) {
  var w = mkWho_(token), u = w.u, inScope = scope_(w, sc || {}, true), ss = w.ss, pm = {}; cadets_(ss, false, true).forEach(function (p) { pm[String(p['STUDENT NUMBER']).toUpperCase()] = p; });
  return objs_(sh_(ss, 'Makeup', MK_HEAD), MK_HEAD).filter(function (r) { var p = pm[String(r.SN).toUpperCase()]; return !p || inScope(p); }).reverse().slice(0, 200).map(mkOut_);
}
function makeupDecide(token, id, action, date, activity, remarks) {
  var w = staffOnly_(token), ss = w.ss, s = sh_(ss, 'Makeup', MK_HEAD), r = objs_(s, MK_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Request not found.' };
  var set = function (h, v) { s.getRange(r._row, MK_HEAD.indexOf(h) + 1).setValue(v); }, by = byTag_(w.u); activity = String(activity || '').trim().slice(0, 200); remarks = String(remarks || '').trim().slice(0, 200);
  if (action === 'APPROVE') { if (r.STATUS !== 'REQUESTED') return { ok: false, msg: 'This request was already decided.' }; if (!dOk_(date)) return { ok: false, msg: 'Choose the makeup date.' }; if (activity.length < 3) return { ok: false, msg: 'Write what the cadet will do.' }; set('STATUS', 'APPROVED'); set('DECIDED BY', by); set('DECIDED ON', stamp_()); set('MAKEUP DATE', date); set('ACTIVITY', activity); set('REMARKS', remarks); }
  else if (action === 'REJECT') { if (r.STATUS !== 'REQUESTED') return { ok: false, msg: 'This request was already decided.' }; set('STATUS', 'REJECTED'); set('DECIDED BY', by); set('DECIDED ON', stamp_()); set('REMARKS', remarks); }
  else if (action === 'DONE') { if (r.STATUS !== 'APPROVED') return { ok: false, msg: 'Approve the request first.' }; lockCheck_(); var m = markAttendance(token, r.SN, Number(r.TD), {}, 'M'); if (!m.ok) return m; set('STATUS', 'DONE'); set('DONE BY', by); set('DONE ON', stamp_()); set('REMARKS', remarks || r.REMARKS); }
  else return { ok: false, msg: 'Unknown action.' };
  var txt = action === 'APPROVE' ? 'Makeup of ' + r.NAME + ' for TD ' + r.TD + ' approved: ' + date + '. ' + activity : action === 'REJECT' ? 'Makeup of ' + r.NAME + ' for TD ' + r.TD + ' was not approved.' + (remarks ? ' ' + remarks : '') : 'Makeup of ' + r.NAME + ' for TD ' + r.TD + ' is done. The TD now shows M (makeup): it counts in the attendance grade, and the aptitude deduction of an absence stays.';
  var p = person_(ss, String(r.SN).toUpperCase()); mkTell_(ss, p, 'Makeup TD ' + r.TD, txt); log_(ss, 'MAKEUP', w.u.name, action + ': TD ' + r.TD + ' of ' + r.NAME); return { ok: true };
}
// ---- report pack (the numbers for the PDF the Admin / Training Staff press once) ----
function reportPack(token) {
  var w = need_(token), ss = w.ss; if (!w.u.staff) throw new Error('Training Team only.'); var ov = unitOverview(token), c = ctx_(ss), f = formSet_(ss), gr = [], dr = [];
  cadets_(ss, false, true).forEach(function (r) {
    var g = calc_(c, r['STUDENT NUMBER']), dt = r['DROP TYPE'] || (g.dropped ? 'UNOFFICIALLY DROPPED' : ''), unit = (r.COMPANY || '-') + ' / ' + (r.PLATOON || '-');
    if (r.STATUS === 'ACTIVE' || r['OFFICIAL ON']) gr.push([String(r['STUDENT NUMBER']), r.NAME, unit, g.abs, g.terms[0].done ? g.terms[0].grade : '-', g.terms[1].done ? g.terms[1].grade : '-', g.terms[2].done ? g.terms[2].grade : '-', g.finalReady ? g.finalGrade : '-', dt ? 'DROPPED' : g.remark]);
    if (dt) dr.push([String(r['STUDENT NUMBER']), r.NAME, unit, g.abs, dt]);
  });
  return { unit: UNIT, school: f.SCHOOL, sy: f.SCHOOL_YEAR, sem: f.SEMESTER, on: stamp_(), by: w.u.name, perTd: ov.perTd.filter(function (t) { return t.held; }), live: ov.live, initial: ov.initial, final: ov.final, grades: gr, drops: dr };
}

// ---------- v14b: new-item highlights (tab seen), one grouped view per cadet in Help & Inquiries ----------
var TS_HEAD = ['SN', 'TAB', 'SEEN'];
function tabSeenGet_(ss, sn) { var m = {}; vals_(sh_(ss, 'Tab Seen', TS_HEAD)).forEach(function (r) { if (String(r[0]).toUpperCase() === sn) m[r[1]] = tsx_(r[2]); }); return m; }
function tabSeen(token, tab) { // remembers when this person last opened a tab; returns the previous time so the screen can mark what is new
  var w = who_(token), sn = String(w.u.sn).toUpperCase(), s = sh_(w.ss, 'Tab Seen', TS_HEAD), v = vals_(s), prev = '', row = 0; tab = String(tab || '').slice(0, 10);
  for (var i = 0; i < v.length; i++) if (String(v[i][0]).toUpperCase() === sn && v[i][1] === tab) { row = i + 2; prev = tsx_(v[i][2]); break; }
  var now = stamp_(); if (row) s.getRange(row, 3).setValue(now); else s.appendRow([sn, tab, now]);
  try { CacheService.getScriptCache().remove('BDG|' + sn); } catch (e) {} return { ok: true, prev: prev };
}
function helpBadge_(ss, u, sn, seen) { // own inquiries with a new reply + the number of cadets waiting for an answer
  var m = inqMsgs_(ss), own = 0, wait = {}; seen = seen || '';
  objs_(sh_(ss, 'Inquiries', INQ_HEAD), INQ_HEAD).forEach(function (r) {
    var rsn = String(r['STUDENT NUMBER']).toUpperCase(), ms = m[r.ID] || [], last = ms[ms.length - 1];
    if (rsn === sn) { if (last && String(last.sn).toUpperCase() !== sn && tsx_(last.on) > seen) own++; return; }
    if ((r.STATUS === 'OPEN' || (r.STATUS === 'FORWARDED' && u.admin)) && inqCanHandle_(u, r)) wait[rsn] = 1;
  });
  return own + Object.keys(wait).length;
}
function voiceBadge_(ss, w, u, sn, seen) {
  seen = seen || ''; var V = objs_(sh_(ss, 'Voice', VOICE_HEAD), VOICE_HEAD);
  if (u.role === 'CADET') return V.filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === sn && ((r.STATUS !== 'PENDING' && tsx_(r['REVIEWED ON']) > seen) || (r.REPLY && tsx_(r['REPLY ON']) > seen)); }).length;
  if (!(u.staff || u.role === 'OFFICER')) return 0; var f = voiceScope_(w);
  return V.filter(function (r) { return r.STATUS === 'PENDING' && f(r); }).length;
}
// One card per cadet: all of that cadet's inquiries together (oldest first). One reply answers every open message of the cadet.
// Current Battalion / Company / Platoon of every cadet and Cadet Officer (AER + PERSONNEL), by username.
function unitNow_(ss) {
  var o = {}, I = function (h) { return ci_(AH, h) - 1; };
  [ss.getSheetByName('AER'), pers_(ss)].forEach(function (s) { if (s) vals_(s).forEach(function (r) { var k = userKey_(r[I('STUDENT NUMBER')]); if (k && !o[k]) o[k] = [r[I('BATTALION')], r[I('COMPANY')], r[I('PLATOON')]]; }); });
  return o;
}
// Inquiries with the cadet's CURRENT unit (a cadet moved from BRAVO to ALPHA shows ALPHA in Help & Updates, also on messages sent before the move).
function inqRowsNow_(ss) {
  var U = unitNow_(ss); return objs_(sh_(ss, 'Inquiries', INQ_HEAD), INQ_HEAD).map(function (r) { var x = U[userKey_(r['STUDENT NUMBER'])]; if (x && x[1]) { r.BATTALION = x[0]; r.COMPANY = x[1]; r.PLATOON = x[2]; } return r; });
}
// Hourly: write the current unit into the Inquiries tab too (only the cells that changed).
function inqUnitSync_(ss) {
  var s = ss.getSheetByName('Inquiries'); if (!s || s.getLastRow() < 2) return 0;
  var U = unitNow_(ss), c0 = ci_(INQ_HEAD, 'BATTALION'), rg = s.getRange(2, c0, s.getLastRow() - 1, 3), v = rg.getValues(), sn = s.getRange(2, ci_(INQ_HEAD, 'STUDENT NUMBER'), v.length, 1).getValues(), n = 0;
  v.forEach(function (r, i) { var x = U[userKey_(sn[i][0])]; if (x && x[1] && (String(r[0]) !== String(x[0]) || String(r[1]) !== String(x[1]) || String(r[2]) !== String(x[2]))) { v[i] = [x[0], x[1], x[2]]; n++; } });
  if (n) rg.setValues(v); return n;
}
function listInquiryGroups(token) {
  var w = need_(token), u = w.u, m = inqMsgs_(w.ss), G = {}, L = [];
  inqRowsNow_(w.ss).filter(function (r) { return inqCanView_(u, r); }).forEach(function (r) {
    var sn = String(r['STUDENT NUMBER']).toUpperCase(), q = inqOut_(r, m), g = G[sn];
    if (!g) { g = G[sn] = { canReply: inqCanHandle_(u, r), sn: r['STUDENT NUMBER'], name: r.NAME, unit: r.COMPANY + ' / ' + r.PLATOON, fromRole: q.fromRole, items: [], open: 0, forwarded: 0, last: '', lastCadet: '' }; L.push(g); }
    g.items.push(q); if (r.STATUS === 'OPEN') g.open++; if (r.STATUS === 'FORWARDED') g.forwarded++;
    q.msgs.forEach(function (x) { var t = tsx_(x.on); if (t > g.last) g.last = t; if (String(x.sn).toUpperCase() === sn && t > g.lastCadet) g.lastCadet = t; });
  });
  L.forEach(function (g) { g.waiting = !g.canReply ? 0 : u.admin ? g.open + g.forwarded : g.open; });
  L.sort(function (a, b) { if ((a.waiting > 0) !== (b.waiting > 0)) return a.waiting > 0 ? -1 : 1; return a.last < b.last ? 1 : a.last > b.last ? -1 : 0; });
  return L.slice(0, 150);
}
function inqRows_(w, sn, statuses) { var u = w.u; sn = String(sn || '').toUpperCase();
  return objs_(sh_(w.ss, 'Inquiries', INQ_HEAD), INQ_HEAD).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === sn && statuses.indexOf(r.STATUS) >= 0 && inqCanHandle_(u, r); }); }
function replyCadet(token, sn, text) {
  var w = need_(token), u = w.u; text = String(text || '').trim(); if (!text) return { ok: false, msg: 'Type a reply.' }; if (text.length > 1500) return { ok: false, msg: 'Reply is too long.' };
  var R = inqRows_(w, sn, u.admin ? ['OPEN', 'FORWARDED'] : ['OPEN']); if (!R.length) return { ok: false, msg: 'Nothing is waiting for a reply from this cadet.' };
  var main = R[R.length - 1]; // the newest one carries the reply, the others point to it
  R.forEach(function (r) { addMsg_(w.ss, r.ID, u, r === main ? text : '(Answered together with your other messages. See the reply under "' + main.SUBJECT + '".)'); setInq_(w.ss, r, 'ANSWERED', ''); });
  var p = person_(w.ss, String(sn)); notify_(w.ss, main['STUDENT NUMBER'], 'INQUIRY', 'Reply to your inquiry', text, main['FROM ROLE'] === 'OFFICER' ? 'cn' : 'hi');
  try { if (p.EMAIL) mailOrQueue_({ to: p.EMAIL, name: UNIT, subject: UNIT + ': Reply to your inquiries from ' + u.name, htmlBody: mailShell_(p.NAME, '<p>About your ' + (R.length > 1 ? R.length + ' messages' : 'inquiry') + ' (' + R.map(function (r) { return '<b>' + esc_(r.SUBJECT) + '</b>'; }).join(', ') + '):</p><blockquote>' + esc_(text).replace(/\n/g, '<br>') + '</blockquote><p>Log in to the portal (Help &amp; Inquiries) to see the whole conversation or reply.</p>') }); } catch (e) {}
  log_(w.ss, 'INQUIRY', u.name, 'Replied to ' + main.NAME + ' (' + R.length + ' message' + (R.length > 1 ? 's' : '') + ')'); return { ok: true, count: R.length };
}
function forwardCadet(token, sn, note) {
  var w = need_(token), u = w.u; if (u.admin) return { ok: false, msg: 'You are the Admin: please reply directly.' };
  var R = inqRows_(w, sn, ['OPEN']); if (!R.length) return { ok: false, msg: 'Nothing to forward.' }; var s = sh_(w.ss, 'Inquiries', INQ_HEAD); fixHead_(s, INQ_HEAD);
  R.forEach(function (r) { addMsg_(w.ss, r.ID, u, '(Forwarded to the Admin) ' + String(note || 'Needs the Admin\'s decision.').slice(0, 500)); setInq_(w.ss, r, 'FORWARDED', 'ADMIN'); s.getRange(r._row, ci_(INQ_HEAD, 'ENDORSED BY'), 1, 3).setValues([[byTag_(u), u.role === 'STAFF' ? 'Training Staff' : 'Cadet Officer', stamp_()]]); });
  log_(w.ss, 'INQUIRY', u.name, 'Forwarded to Admin: ' + R[0].NAME + ' (' + R.length + ')'); return { ok: true, count: R.length };
}
function closeCadet(token, sn) {
  var w = need_(token), R = inqRows_(w, sn, ['OPEN', 'ANSWERED', 'FORWARDED']); if (!R.length) return { ok: false, msg: 'Nothing to close.' };
  R.forEach(function (r) { setInq_(w.ss, r, 'CLOSED', ''); }); return { ok: true, count: R.length };
}

// Announcements published for a Cadet Officer (his / her company), with the Seen / Noted flags and reactions
function annInbox(token) {
  var w = who_(token), u = w.u; if (u.role !== 'OFFICER' && u.role !== 'STAFF') return []; var rd = annIdsRead_(w.ss, String(u.sn).toUpperCase());
  var suM = suMap_(w.ss, String(u.sn).toUpperCase()), ntM = annNtMap_(w.ss, u.sn);
  return annVisible_(w.ss, u).reverse().slice(0, 15).map(function (a) { var o = annOut_(a); o.read = !!rd[a.ID]; o.su = suOut_(suM[a.ID]); return annNtAdd_(o, ntM); });
}

// ---------- who handles a cadet (Battalion Commander, Company Commander, Training Staff NCO, Platoon Leader) and the Battalion Commander's view ----------
function isBnCo_(u) { if (!u || u.role !== 'OFFICER' || !u.approved) return false; var p = String(u.POSITION || '').toUpperCase(); return /BATTALION\s+COMMANDER/.test(p) && !/CORPS/.test(p); }
function chain_(ss, batt, company, platoon, officerView) {
  // Order of the "who to report to" list: Training Staff NCO, Battalion Commander, Company Commander, Platoon Leader. A 2nd Class Cadet Officer reports only to the Training Staff NCO and the Battalion Commander (officerView).
  var L = [], add = function (role, name, contact, extra) { L.push({ role: role, name: name, contact: String(contact || ''), extra: extra || '' }); }, up = function (x) { return String(x || '').toUpperCase().trim(); };
  objs_(ss.getSheetByName('Accounts'), ACC).forEach(function (a) { if (a.ROLE !== 'STAFF' || String(a.APPROVED).toUpperCase() !== 'YES') return; var p = person_(ss, String(a.USERNAME).toUpperCase()); if (p && p.COMPANY && company && up(p.COMPANY) === up(company)) add('Training Staff NCO', a.NAME, p['CONTACT NR'], company + ' Company'); });
  officers_(ss).forEach(function (o) { var p = up(o.POSITION); if (/BATTALION\s+COMMANDER/.test(p) && !/CORPS/.test(p) && batt && up(o.BATTALION) === up(batt)) add('Battalion Commander', o.NAME, o['CONTACT NR'], batt + ' Battalion'); });
  if (!officerView) officers_(ss).forEach(function (o) { var p = up(o.POSITION); if (/COMPANY\s+COMMANDER/.test(p) && company && up(o.COMPANY) === up(company)) add('Company Commander', o.NAME, o['CONTACT NR'], company + ' Company'); });
  if (!officerView && company && platoon) cadets_(ss, false).forEach(function (r) { if (!isCocc_(r) || !r['COCC LEADS']) return; var x = String(r['COCC LEADS']).split('/'); if (up(x[0]) === up(company) && up(x[1]) === up(platoon)) add('Platoon Leader', r.NAME, r['CONTACT NR'], company + ' / ' + platoon); });
  return L;
}
function myChain(token) { var w = who_(token), u = w.u; if (u.role === 'CADET' && isCocc_(u)) { var ld = String(u['COCC LEADS'] || '').split('/').map(function (x) { return x.trim().toUpperCase(); }); if (!COMP2B_) { COMP2B_ = {}; Object.keys(UNITS).forEach(function (b2) { UNITS[b2].forEach(function (c2) { COMP2B_[c2] = b2; }); }); } if (ld[0] && COMP2B_[ld[0]]) return chain_(w.ss, COMP2B_[ld[0]], ld[0], ''); } if (u.role === 'CADET') return chain_(w.ss, u.BATTALION, u.COMPANY, u.PLATOON); if (u.role === 'OFFICER') { var o = officers_(w.ss).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === String(u.sn).toUpperCase(); })[0] || {}; return chain_(w.ss, o.BATTALION || u.BATTALION, o.COMPANY || u.COMPANY, '', true); } return []; }
// The whole status of one battalion (1ST or 2ND): counts, attendance, who handles each company, warned cadets. View only.
function battalionView(token, batt) {
  var w = need_(token), u = w.u, ss = w.ss; if (!isBnCo_(u) && !u.staff) throw new Error('Battalion Commander and the Training Team only.');
  var mine = officers_(ss).filter(function (r) { return String(r['STUDENT NUMBER']).toUpperCase() === String(u.sn).toUpperCase(); })[0] || {};
  batt = isBnCo_(u) ? (mine.BATTALION || u.BATTALION) : String(batt || '').toUpperCase(); if (!UNITS[batt]) return { ok: false, msg: 'Choose a battalion.', battalions: Object.keys(UNITS).filter(function (b) { return b !== 'COCC'; }) };
  var c = ctx_(ss), all = cadets_(ss, false).filter(function (r) { return r.BATTALION === batt; }), perTd = [], i;
  for (i = 0; i < 15; i++) perTd.push({ td: i + 1, date: c.tds[i], present: 0, absent: 0, pct: null });
  var comps = {}; UNITS[batt].forEach(function (co) { comps[co] = { company: co, active: 0, M: 0, F: 0, pending: 0, dropped: 0, nr: 0, present: 0, absent: 0, warned: 0, chain: chain_(ss, batt, co, '') }; });
  var warned = [], dropped = 0, nrN = 0;
  all.forEach(function (r) {
    var k = comps[r.COMPANY]; if (!k) return; var g = calc_(c, String(r['STUDENT NUMBER']));
    if (r['DROP TYPE'] === 'NOT RETURNING') { k.nr++; nrN++; return; } if (r['DROP TYPE'] || g.dropped) { k.dropped++; dropped++; return; } if (r.STATUS !== 'ACTIVE') { k.pending++; return; }
    k.active++; if (gk_(r.GENDER) === 'F') k.F++; else k.M++;
    var a = c.att[String(r['STUDENT NUMBER'])] || []; a.forEach(function (x, j) { if (x === 'P' || x === 'L' || x === 'M') { perTd[j].present++; k.present++; } else if (x === 'A') { perTd[j].absent++; k.absent++; } });
    if (g.abs >= WARN_AT) { k.warned++; warned.push({ sn: r['STUDENT NUMBER'], name: r.NAME, unit: r.COMPANY + ' / ' + r.PLATOON, abs: g.abs }); }
  });
  perTd.forEach(function (t) { t.pct = t.present + t.absent ? r2_(t.present / (t.present + t.absent) * 100) : null; t.held = t.present + t.absent > 0; });
  var offs = officers_(ss).filter(function (r) { return r.BATTALION === batt; }), tasks = objs_(sh_(ss, 'Tasks', TASK_HEAD), TASK_HEAD), td = today_(), ov = {}; offs.forEach(function (o) { ov[String(o['STUDENT NUMBER']).toUpperCase()] = o; });
  var officersOut = offs.map(function (o) { var sn = String(o['STUDENT NUMBER']).toUpperCase(), mine2 = tasks.filter(function (t) { return String(t['OFFICER SN']).toUpperCase() === sn && t.STATUS !== 'CANCELLED'; }); return { sn: sn, name: o.NAME, position: o.POSITION || '', unit: o.COMPANY, tasks: mine2.length, verified: mine2.filter(function (t) { return t.STATUS === 'VERIFIED'; }).length, overdue: mine2.filter(function (t) { return t.STATUS !== 'VERIFIED' && t.STATUS !== 'SUBMITTED' && String(t['DUE DATE']).slice(0, 10) < td; }).length }; });
  var rows = Object.keys(comps).map(function (k) { var x = comps[k]; x.pct = x.present + x.absent ? r2_(x.present / (x.present + x.absent) * 100) : null; return x; });
  return { ok: true, batt: batt, tdNow: currentTd_(c.tds), totals: { active: rows.reduce(function (a, x) { return a + x.active; }, 0), M: rows.reduce(function (a, x) { return a + x.M; }, 0), F: rows.reduce(function (a, x) { return a + x.F; }, 0), pending: rows.reduce(function (a, x) { return a + x.pending; }, 0), dropped: dropped, nr: nrN, warned: warned.length, officers: offs.length }, perTd: perTd.filter(function (t) { return t.held; }), companies: rows, officers: officersOut, warned: warned.sort(function (a, b) { return b.abs - a.abs; }).slice(0, 60), battalions: u.staff ? Object.keys(UNITS).filter(function (b) { return b !== 'COCC'; }) : [] };
}

// ---------- Cadets Profile (print-ready report for the Admin / Training Staff enrollment report) ----------
var PROFILE_FILE_NO = 'PNCROTCU1';
// Header lines of the printed report (logos: 403rd CDC on the left, PNC ROTC Unit on the right). Edit here if the address or office changes.
var PROFILE_HEAD = ['DEPARTMENT OF MILITARY SCIENCE AND TACTICS', 'PAMANTASAN NG CABUYAO ROTC UNIT', '403rd (LAG) COMMUNITY DEFENSE CENTER, 4RCDG, RESCOM, PA', 'City of Cabuyao, Laguna'];
// Signature block at the bottom of the Cadets Profile: [name, rank, position]. Edit here when the signatories change.
var PROFILE_PREPARED = ['Elmerose Faith L Dulla', 'PFC (Inf) PA', 'Admin NCO'], PROFILE_CERTIFIED = ['', '', 'Commandant'];
function nameTC_(v) {   // C/Maj REID, JAMES D -> Reid, James D (no rank in the profile)
  return String(v || '').replace(/^\s*C\/\S+\s+/i, '').toLowerCase().replace(/(^|[\s\-\/(])([a-zñ])/g, function (x, p, c) { return p + c.toUpperCase(); }).replace(/\b(Ii|Iii|Iv)\b/g, function (x) { return x.toUpperCase(); });
}
function phone0_(v) { var d = String(v || '').replace(/\D/g, ''); return d.length === 10 && d.charAt(0) === '9' ? '0' + d : d; }
function profDob_(v) { var s = dobNorm_(v); if (!s) return String(v || ''); var p = s.split('-'), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return p[2] + '-' + M[+p[1] - 1] + '-' + p[0].slice(2); }
function semNo_() { var m = String(SEM_LABEL).match(/(\d)(st|nd|rd|th)\s+Semester/i); return m ? m[1] : '1'; }   // 1 or 2
// Level: cadets are MS 1 in the 1st semester and MS 2 in the 2nd; Cadet Officers: 1st Class = MS 4x, 2nd Class = MS 3x (x = semester). The semester is read from SEM_LABEL (Ex. '1st Semester, SY 2026-2027'); with no semester in it, 1st semester is used.
function dobShort_(v) { var s = dobNorm_(v); if (!s) return String(v || ''); var p = s.split('-'), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return (+p[2]) + '-' + M[+p[1] - 1] + '-' + p[0].slice(2); }
// kind: 'profile' (Cadets Profile), 'ben' (List of Beneficiaries), 'roster' (Roster of Cadets). Same layout, different title and columns.
// all = true also lists registered cadets who are not ACTIVE yet. Cadet Officers are listed once approved.
// "Showing" choice as text for the printed title, Ex. 'ALPHA COMPANY - 2ND PLATOON'
function scTxt_(sc) { sc = sc || {}; return [sc.company ? sc.company + (sc.company === 'HQ' || sc.company === 'COCC' ? '' : ' COMPANY') : '', sc.platoon ? sc.platoon + (/^\d/.test(sc.platoon) ? ' PLATOON' : '') : ''].filter(String).join(' - '); }
// List of Names: the cadets of each platoon (one platoon per page, fitted to one A4 page), for formations and checking. Same unit format and signatures as the other reports.
function namesList_(w, all, sc, inSc, picked) {
  var order = [], G = {}, list = cadets_(w.ss, !all).filter(inSc).filter(function (r) { return r.COMPANY; });
  Object.keys(UNITS).forEach(function (b) { UNITS[b].forEach(function (co) { order.push(b + '|' + co); }); });
  list.forEach(function (r) { var k = r.BATTALION + '|' + r.COMPANY + '|' + r.PLATOON; (G[k] = G[k] || []).push(r); });
  var rank = function (k) { var p = k.split('|'), i = order.indexOf(p[0] + '|' + p[1]); return (i < 0 ? 999 : i) * 1000 + (parseInt(p[2], 10) || 500); };
  var keys = Object.keys(G).sort(function (a, b) { return rank(a) - rank(b) || (a < b ? -1 : 1); }), sem = String(SEM_LABEL).match(/(\d)(st|nd|rd|th)\s+Semester.*?(?:20)?(\d{2})\s*-\s*(?:20)?(\d{2})\b/i);
  var nm = function (r) { var mi = String(r.MI || '').replace(/[^A-Za-zÑñ]/g, '').slice(0, 1).toUpperCase(); return (r.LN && r.GN) ? String(r.LN).toUpperCase() + ', ' + nameTC_(r.GN) + (mi ? ' ' + mi + '.' : '') : String(r.NAME || ''); };
  return { ok: true, kind: 'names', title: 'LIST OF NAMES', cols: ['NR', 'NAME', 'STUDENT NR', 'CRSE', 'REMARKS'], w: [6, 44, 16, 12, 22], left: [1], gbold: true, total: list.length, scope: scTxt_(sc), byCompany: true, fit: true,
    fileNo: PROFILE_FILE_NO, head: PROFILE_HEAD, prepared: PROFILE_PREPARED, certified: PROFILE_CERTIFIED, unit: String(UNIT_FULL).toUpperCase(), date: Utilities.formatDate(new Date(), TZ, 'd MMMM yyyy'),
    sem: sem ? '(' + sem[1] + sem[2] + ' Semester SY 20' + sem[3] + '-20' + sem[4] + ')' : '(' + SEM_LABEL + ')',
    groups: keys.map(function (k) { var p = k.split('|'), co = p[1], pl = p[2]; return { title: (co === 'COCC' ? 'COCC' : p[0] + ' BN - ' + co + (co === 'HQ' ? '' : ' COMPANY') + ' - ' + pl + (/^\d/.test(pl) ? ' PLATOON' : '')) + ' (' + G[k].length + ')', company: k,
      rows: G[k].sort(function (a, b) { return nm(a) < nm(b) ? -1 : 1; }).map(function (r) { return [nm(r), String(r['STUDENT NUMBER']), String(r.COURSE || ''), '']; }) }; }) };
}
function cadetsProfile(token, all, kind, sc) {
  var w = need_(token); if (!printOk_(w.u)) throw new Error('Admin, Admin NCO, Corps Adjutant, Corps Personnel and S1 only.');
  kind = kind === 'ben' || kind === 'roster' || kind === 'names' ? kind : 'profile';
  sc = sc || {}; var picked = !!(sc.batt || sc.company || sc.platoon), inSc = function (r) { return (!sc.batt || r.BATTALION === sc.batt) && (!sc.company || r.COMPANY === sc.company) && (!sc.platoon || r.PLATOON === sc.platoon); };   // the Showing company / platoon dropdowns
  if (kind === 'names') return namesList_(w, all, sc, inSc, picked);
  var T = {
    profile: { title: 'CADETS PROFILE', dash: '-', bold: true, cols: ['NR', 'NAME', 'CRSE', 'DOB', 'BT', 'RELIGION', 'HGHT', 'PRVNCE'], w: [4.9, 29.8, 10.1, 12.8, 5.5, 17.4, 7.9, 11.5], left: [1, 5],
      row: function (r) { return [nameTC_(r.NAME), String(r.COURSE || ''), profDob_(r.DOB), String(r['B TYPE'] || ''), nameTC_(r.RELIGION), String(r.HEIGHT || ''), nameTC_(r.PROVINCE)]; } },
    ben: { title: 'LIST OF BENEFICIARIES', dash: '-', bold: true, cols: ['NR', 'NAME', 'COURSE', 'BENEFICIARY', 'DOB', 'ADDRESS'], w: [5, 26, 11, 22, 12, 24], left: [1, 3],
      row: function (r) { var mi = String(r.MI || '').replace(/[^A-Za-zÑñ]/g, '').slice(0, 1).toUpperCase(), nm = (r.LN && r.GN) ? nameTC_(r.LN) + ', ' + nameTC_(r.GN) + (mi ? ' ' + mi : '') : nameTC_(r['FULL NAME'] || r.NAME); return [nm, String(r.COURSE || ''), nameTC_(r.BENEFICIARIES), profDob_(r.DOB), nameTC_(r['HOME ADDRESS'])]; } },
    roster: { title: 'ROSTER OF CADETS', dash: ' \u2013 ', bold: false, cols: ['NR', 'LAST NAME', 'GIVEN NAME', 'MI', 'CRSE', 'DOB', 'CONTACT NR', 'HOME ADDRESS'], w: [4.5, 16, 16, 4.5, 10, 12, 17, 20], left: [1, 2, 7],
      row: function (r) { return [nameTC_(r.LN), nameTC_(r.GN), String(r.MI || '').replace(/\./g, '').toUpperCase(), String(r.COURSE || ''), dobShort_(r.DOB), phone0_(r['CONTACT NR']), nameTC_(r['HOME ADDRESS'])]; } }
  }[kind];
  var sn = semNo_(), G = {}, list = [];
  if (!picked) officers_(w.ss).forEach(function (r) { if (r.CLS === '1ST' || r.CLS === '2ND') list.push({ r: r, lv: 'MS ' + (r.CLS === '1ST' ? '4' : '3') + sn }); });   // Cadet Officers only in the whole-corps report
  cadets_(w.ss, !all).filter(inSc).forEach(function (r) { list.push({ r: r, lv: 'MS ' + sn }); });
  list.forEach(function (x) { var k = x.lv + '|' + (x.r.GENDER === 'FEMALE' ? 'FEMALE' : 'MALE'); (G[k] = G[k] || []).push(x.r); });
  var keys = Object.keys(G).sort(function (a, b) { var x = parseInt(a.replace(/\D/g, ''), 10) || 0, y = parseInt(b.replace(/\D/g, ''), 10) || 0; return (y - x) || (a < b ? 1 : -1); });
  var sem = String(SEM_LABEL).match(/(\d)(st|nd|rd|th)\s+Semester.*?(?:20)?(\d{2})\s*-\s*(?:20)?(\d{2})\b/i);
  return { ok: true, kind: kind, title: T.title, cols: T.cols, w: T.w, left: T.left, gbold: T.bold, total: list.length, scope: scTxt_(sc), fileNo: PROFILE_FILE_NO, head: PROFILE_HEAD, prepared: PROFILE_PREPARED, certified: PROFILE_CERTIFIED, unit: String(UNIT_FULL).toUpperCase(), date: Utilities.formatDate(new Date(), TZ, 'd MMMM yyyy'),
    sem: '(' + SEM_LABEL + ')',
    groups: keys.map(function (k) { var p = k.split('|'); return { title: p[0] + T.dash + p[1], rows: G[k].sort(function (a, b) { return String(a.NAME) < String(b.NAME) ? -1 : 1; }).map(T.row) }; }) };
}
function onOpen() {
  SpreadsheetApp.getUi().createMenu(UNIT).addItem('Set up / repair tabs', 'setup').addItem('Test email / authorize', 'testEmail').addItem('Fix platoons (1ST male / 2ND female) and fill the 1st Battalion', 'fixUnitsNow').addItem('Back up the sheet now', 'backupNowMenu').addItem('Create / update Admin accounts (Admins tab)', 'syncAdminsNow').addItem('Approve Training Staff / officer...', 'approveFromMenu').addItem('SLOTS report (vacancies per company / platoon)', 'slotsNow').addItem('Free places of cadets who did not register', 'releaseNotEnrolledNow').addItem('Auto-assign cadets without a unit', 'autoAssignNow').addItem('Fix over-limit platoons and update active cadets', 'rebalanceUnits').addToUi();
  try { autoUnits_(ss_(), true); } catch (eAu) {} // the menu is ready first; then the units are fixed by themselves
}
// Running average of all the evaluations of one person (overall and per item). The officer never sees who evaluated.
function evRun_(L) {
  if (!L || !L.length) return null; var n = L.length, per = EVAL_CRIT.map(function (c, i) { return r2_(L.reduce(function (a, e) { return a + (Number(e.ratings[i]) || 0); }, 0) / n); });
  return { n: n, avg: r2_(L.reduce(function (a, e) { return a + e.avg; }, 0) / n), per: per };
}

// When the unit of an ACTIVE cadet is changed (Battalion / Company / Platoon / Squad), by hand in the sheet or in the portal, the cadet gets an email by itself.
// The tab 'Unit Seen' remembers the last unit that was told to each cadet. A cadet seen for the first time is only remembered (no email).
function unitChangeMail_(ss) {
  var U = ['SN', 'BATTALION', 'COMPANY', 'PLATOON', 'SQUAD', 'SEEN ON'], s = sh_(ss, 'Unit Seen', U), seen = {}, rows = vals_(s), add = [], sent = 0, quota = 0; try { quota = MailApp.getRemainingDailyQuota(); } catch (e) {}
  rows.forEach(function (r, i) { seen[String(r[0]).toUpperCase()] = { row: i + 2, k: [r[1], r[2], r[3]].join('|') }; });
  var url = ''; try { url = portalUrl_(); } catch (e2) {}
  cadets_(ss, true).forEach(function (r) {
    var sn = String(r['STUDENT NUMBER']).toUpperCase(), k = [r.BATTALION, r.COMPANY, r.PLATOON].map(function (x) { return String(x || ''); }).join('|'), p = seen[sn], line = [sn, r.BATTALION || '', r.COMPANY || '', r.PLATOON || '', r.SQUAD || '', stamp_()];
    if (!p) { add.push(line); return; } if (p.k === k) return;
    var umo = r.EMAIL ? { to: r.EMAIL, name: UNIT, subject: UNIT + ': Your unit assignment was updated', htmlBody: mailShell_(r.NAME, '<p>Your unit assignment was <b>updated</b>. Your current assignment is:</p><table cellpadding="4"><tr><td>Battalion</td><td><b>' + esc_(r.BATTALION || '-') + '</b></td></tr><tr><td>Company</td><td><b>' + esc_(r.COMPANY || '-') + '</b></td></tr><tr><td>Platoon</td><td><b>' + esc_(r.PLATOON || '-') + '</b></td></tr><tr><td>Squad</td><td><b>' + esc_(r.SQUAD || '-') + '</b></td></tr></table><p>Please report to your new unit at the next Training Day.</p>' + (url ? '<p><a href="' + url + '">Open the portal</a></p>' : '')) } : null;
    if (umo && (!quota || sent < quota - 20)) { try { sendMail_(umo); sent++; log_(ss, 'UNIT', 'SYSTEM', r.NAME + ' (' + sn + ') unit changed to ' + (r.COMPANY || '-') + ' / ' + (r.PLATOON || '-') + ' / ' + (r.SQUAD || '-') + '; email sent'); } catch (e3) { return; } }
    else if (umo) queueMail_(umo, 'Gmail daily limit reached');   // over the limit: sent by the hourly job
    notify_(ss, sn, 'UNIT', 'Your unit assignment was updated', (r.COMPANY || '-') + ' / ' + (r.PLATOON || '-'), ''); s.getRange(p.row, 1, 1, 6).setValues([line]);
  });
  if (add.length) s.getRange(s.getLastRow() + 1, 1, add.length, 6).setValues(add);
  return sent;
}

// ---------- safety net: google.script.run returns NULL when a result holds a Date. Sheets turns "2026-11-16 10:05" into a Date, so every list that carries sheet values is cleaned here. ----------
function jsonSafe_(x) { if (x === undefined || x === null) return x; return JSON.parse(JSON.stringify(x, function (k, v) { var raw = this[k]; return raw instanceof Date ? tsx_(raw) : v; })); }
// Error Log tab (the Admin can read it in the sheet or in Admin > Error log): the REAL reason behind "Something went wrong", and every call slower than SLOW_MS (to find what makes the portal slow).
var ERRN_ = 0, SLOW_MS = 10000, ERR_HEAD = ['TIMESTAMP', 'FUNCTION', 'USER', 'TYPE', 'MESSAGE', 'MS', 'DETAIL'];
function errLog_(fn, type, msg, ms, detail) {
  if (ERRN_ >= 3) return; ERRN_++;   // at most 3 lines per request: the log can never slow the portal down
  try { var s = sh_(ss_(), 'Error Log', ERR_HEAD); s.appendRow([stamp_(), fn, ACTOR_ || '', type, String(msg).slice(0, 300), ms || '', String(detail || '').slice(0, 400)]); if (s.getLastRow() > 1500) delRows_(s, 2, 500); } catch (e) {}
}
function errKind_(e) {   // only real problems are logged: program bugs and system limits. Normal refusals ("Admin only.", "Records are LOCKED") are not errors.
  var m = String(e && e.message || e), n = String(e && e.name || ''); if (/^SESSION:/.test(m)) return '';
  if (/TypeError|ReferenceError|RangeError|SyntaxError/.test(n) || /is not a function|is not defined|Cannot read propert|Cannot set propert/.test(m)) return 'BUG';
  if (/Could not obtain lock|Lock timeout|Service invoked too many|Exception:|timed out|Quota|Service unavailable|too many simultaneous/i.test(m)) return 'SYSTEM';
  return '';
}
function safeWrap_(f) {
  if (f._safe) return f; var nm = f.name || '';
  var g = function () {
    var t0 = Date.now();
    try { var r = jsonSafe_(f.apply(this, arguments)), ms = Date.now() - t0; if (ms > SLOW_MS) errLog_(nm, 'SLOW', 'took ' + ms + ' ms', ms, ''); return r; }
    catch (e) { var k = errKind_(e); if (k) errLog_(nm, k, String(e && e.message || e), Date.now() - t0, String(e && e.stack || '').split('\n').slice(0, 4).join(' | ')); throw e; }
  };
  g._safe = 1; return g;
}
function pollAll(token, fresh) { var w = who_(token); return { b: badgesOf_(w, fresh), n: notesOf_(w) }; }
function perfReport(token) {   // which calls were slow (over SLOW_MS) or hit a system limit: from the Error Log
  var w = need_(token); if (!w.u.approver) throw new Error('Admin only.');
  var s = sh_(w.ss, 'Error Log', ERR_HEAD), last = s.getLastRow(), from = Math.max(2, last - 999), v = last < 2 ? [] : s.getRange(from, 1, last - from + 1, 7).getValues(), G = {};
  v.forEach(function (r) { var t = String(r[3]); if (t !== 'SLOW' && t !== 'SYSTEM') return; var k = String(r[1]) + '|' + t, g = G[k] = G[k] || { fn: String(r[1]), type: t, n: 0, sum: 0, max: 0, last: '' }; g.n++; var ms = Number(r[5]) || 0; g.sum += ms; if (ms > g.max) g.max = ms; g.last = tsx_(r[0]); });
  return { slowMs: SLOW_MS, rows: Object.keys(G).map(function (k) { var g = G[k]; return { fn: g.fn, type: g.type, n: g.n, avg: g.n ? Math.round(g.sum / g.n) : 0, max: g.max, last: g.last }; }).sort(function (a, b) { return b.n * (b.avg || 1) - a.n * (a.avg || 1); }).slice(0, 25) };
}
listInquiryGroups = safeWrap_(listInquiryGroups); listInquiries = safeWrap_(listInquiries); myInquiries = safeWrap_(myInquiries); listVoice = safeWrap_(listVoice); myVoice = safeWrap_(myVoice);
taskList = safeWrap_(taskList); makeupEligible = safeWrap_(makeupEligible); lateMakeupList = safeWrap_(lateMakeupList); taskMates = safeWrap_(taskMates); makeupMark = safeWrap_(makeupMark); lateMakeupMark = safeWrap_(lateMakeupMark); lateTag = safeWrap_(lateTag); myCoccPeer = safeWrap_(myCoccPeer); myStaffEval = safeWrap_(myStaffEval); taskHome = safeWrap_(taskHome); taskTeam = safeWrap_(taskTeam); cocEvalResults = safeWrap_(cocEvalResults); gradeBoard = safeWrap_(gradeBoard); tdLive = safeWrap_(tdLive); taskThread = safeWrap_(taskThread); makeupList = safeWrap_(makeupList); makeupAbsent = safeWrap_(makeupAbsent); battalionView = safeWrap_(battalionView);
unitOverview = safeWrap_(readOnce_(unitOverview));
pollAll = safeWrap_(pollAll);
perfReport = safeWrap_(perfReport); staffDashboard = readOnce_(staffDashboard); enrollSummary = readOnce_(enrollSummary); unitDashboard = safeWrap_(unitDashboard); annReaders = safeWrap_(annReaders); broadcastList = safeWrap_(broadcastList); specEvents = safeWrap_(specEvents); myChain = safeWrap_(myChain); reportPack = safeWrap_(reportPack); annInbox = safeWrap_(annInbox); notes = safeWrap_(notes);
// Speed: these screens only READ, so each big sheet is read from Google once per request (see readOnce_).
annReaders = readOnce_(annReaders); aptList = readOnce_(aptList); broadcastList = readOnce_(broadcastList); encodeList = readOnce_(encodeList); evalList = readOnce_(evalList); evalSubjects = readOnce_(evalSubjects); getContent = readOnce_(getContent); listAnnouncements = readOnce_(listAnnouncements); listApprovals = readOnce_(listApprovals); listContent = readOnce_(listContent); listInquiryGroups = readOnce_(listInquiryGroups); listVoice = readOnce_(listVoice); makeupList = readOnce_(makeupList); mpCandidates = readOnce_(mpCandidates); myCoccPeer = readOnce_(myCoccPeer); myInquiries = readOnce_(myInquiries); myStaffEval = readOnce_(myStaffEval); myVoice = readOnce_(myVoice); notes = readOnce_(notes); officerReport = readOnce_(officerReport); officerSheet = readOnce_(officerSheet); overview = readOnce_(overview); plAttInit = readOnce_(plAttInit); shoutWall = readOnce_(shoutWall); squadList = readOnce_(squadList); surveyResults = readOnce_(surveyResults); taskGivers = readOnce_(taskGivers); taskList = readOnce_(taskList); taskOfficers = readOnce_(taskOfficers); taskThread = readOnce_(taskThread); tdSheet = readOnce_(tdSheet); tickInit = readOnce_(tickInit); unitDashboard = readOnce_(unitDashboard);
// Every function the portal calls is cleaned the same way, so a date in any sheet can never make a page show an empty result or an error (Announcements, Activity Log, lists...).
activityLog = safeWrap_(activityLog); addAptitude = safeWrap_(addAptitude); adminCadets = safeWrap_(readOnce_(adminCadets)); slotRearrange = safeWrap_(slotRearrange); deleteUser = safeWrap_(deleteUser); roster = readOnce_(roster); staffInit = readOnce_(staffInit); myStatus = readOnce_(myStatus); cadetsProfile = safeWrap_(cadetsProfile); printAccess = safeWrap_(printAccess); adminSaveCadet = safeWrap_(adminSaveCadet); annInbox = safeWrap_(annInbox); annRead = safeWrap_(annRead); annNoted = safeWrap_(annNoted); annReact = safeWrap_(annReact); leaderboard = safeWrap_(readOnce_(leaderboard)); cadetBadges = safeWrap_(readOnce_(cadetBadges)); annReaders = safeWrap_(annReaders); aptList = safeWrap_(aptList); assignMP = safeWrap_(assignMP); attExport = safeWrap_(attExport); attImport = safeWrap_(attImport);
backupNow = safeWrap_(backupNow); badges = safeWrap_(badges); battalionView = safeWrap_(battalionView); broadcastEnd = safeWrap_(broadcastEnd); broadcastList = safeWrap_(broadcastList); broadcastSend = safeWrap_(broadcastSend); cadetFollowUp = safeWrap_(cadetFollowUp); cadetLookup = safeWrap_(cadetLookup); calLink = safeWrap_(calLink); changePassword = safeWrap_(changePassword);
closeCadet = safeWrap_(closeCadet);
cmdSave = safeWrap_(cmdSave);
ascSave = safeWrap_(ascSave); cmdSave = safeWrap_(cmdSave); cocEvalInit = safeWrap_(cocEvalInit); cocEvalResults = safeWrap_(cocEvalResults); cocEvalSave = safeWrap_(cocEvalSave); confirmHardCopy = safeWrap_(confirmHardCopy); countSnap = safeWrap_(countSnap); deleteContent = safeWrap_(deleteContent); encodeList = safeWrap_(encodeList); enrollSummary = safeWrap_(enrollSummary);
evalList = safeWrap_(evalList); evalSave = safeWrap_(evalSave); evalSubjects = safeWrap_(evalSubjects); finalizeTd = safeWrap_(finalizeTd); forgotPassword = safeWrap_(forgotPassword); formFile = safeWrap_(formFile); formSetupGet = safeWrap_(formSetupGet); formSetupSave = safeWrap_(formSetupSave); forwardCadet = safeWrap_(forwardCadet); getContent = safeWrap_(getContent);
getPhotos = safeWrap_(getPhotos); getProfile = safeWrap_(getProfile); getRegInfo = safeWrap_(getRegInfo); gradeBoard = safeWrap_(gradeBoard); listAnnouncements = safeWrap_(listAnnouncements); listApprovals = safeWrap_(listApprovals); listContent = safeWrap_(listContent); listHardCopy = safeWrap_(listHardCopy); listInquiryGroups = safeWrap_(listInquiryGroups); listVoice = safeWrap_(listVoice);
lockInfo = safeWrap_(lockInfo); login = safeWrap_(login); logout = safeWrap_(logout); makeupEligible = safeWrap_(makeupEligible); lateMakeupList = safeWrap_(lateMakeupList); makeupList = safeWrap_(makeupList); makeupMark = safeWrap_(makeupMark); lateMakeupMark = safeWrap_(lateMakeupMark); lateTag = safeWrap_(lateTag); markAttendance = safeWrap_(markAttendance); mpCandidates = safeWrap_(mpCandidates); myCoccPeer = safeWrap_(myCoccPeer); myEvals = safeWrap_(myEvals); myInquiries = safeWrap_(myInquiries);
myStaffEval = safeWrap_(myStaffEval); myStatus = safeWrap_(myStatus); myVoice = safeWrap_(myVoice); notes = safeWrap_(notes); notesSeen = safeWrap_(notesSeen); officerList = safeWrap_(officerList); officerMark = safeWrap_(officerMark); officerReport = safeWrap_(officerReport); officerSheet = safeWrap_(officerSheet); officerTickSave = safeWrap_(officerTickSave); overview = safeWrap_(overview);
plAttInit = safeWrap_(plAttInit); plAttSave = safeWrap_(plAttSave); platoonLeaderSet = safeWrap_(platoonLeaderSet); platoonView = safeWrap_(platoonView); postAnnouncement = safeWrap_(postAnnouncement); removeAptitude = safeWrap_(removeAptitude); reopenHardCopy = safeWrap_(reopenHardCopy);
repClose = safeWrap_(repClose);
taskFile = safeWrap_(taskFile); repApprove = safeWrap_(repApprove);  repFixMissed = safeWrap_(repFixMissed);
repLog = safeWrap_(repLog); repMissed = safeWrap_(repMissed); repReview = safeWrap_(repReview); repToday = safeWrap_(repToday); repVoid = safeWrap_(repVoid); replyCadet = safeWrap_(replyCadet); reportPack = safeWrap_(reportPack); resetCheck = safeWrap_(resetCheck); resetPassword = safeWrap_(resetPassword); resetWithCode = safeWrap_(resetWithCode); resetWithToken = safeWrap_(resetWithToken);
reviewAnnouncement = safeWrap_(reviewAnnouncement); reviewVoice = safeWrap_(reviewVoice); roster = safeWrap_(roster); saveContent = safeWrap_(saveContent); savePhoto = safeWrap_(savePhoto); saveScores = safeWrap_(saveScores); setApproval = safeWrap_(setApproval); setClass = safeWrap_(setClass); setDesignation = safeWrap_(setDesignation); setOfficerUnit1 = safeWrap_(setOfficerUnit1);
setOfficerUnit2 = safeWrap_(setOfficerUnit2); setRepSetup = safeWrap_(setRepSetup); setStaffUnit = safeWrap_(setStaffUnit); setTdSchedule = safeWrap_(setTdSchedule); settingsGet = safeWrap_(settingsGet); shoutWall = safeWrap_(shoutWall); specEvents = safeWrap_(specEvents); specSave = safeWrap_(specSave); squadAssign = safeWrap_(squadAssign); squadAuto = safeWrap_(squadAuto);
squadList = safeWrap_(squadList); squadLock = safeWrap_(squadLock); squadMail = safeWrap_(squadMail); squadView = safeWrap_(squadView); staffDashboard = safeWrap_(staffDashboard); staffInit = safeWrap_(staffInit); submitAck = safeWrap_(submitAck); submitInquiry = safeWrap_(submitInquiry); submitRegistration = safeWrap_(submitRegistration); submitVoice = safeWrap_(submitVoice);
surveyResults = safeWrap_(surveyResults); surveySave = safeWrap_(surveySave); tabSeen = safeWrap_(tabSeen); taskDelegate = safeWrap_(taskDelegate); taskDelete = safeWrap_(taskDelete); taskGivers = safeWrap_(taskGivers); taskList = safeWrap_(taskList); taskMates = safeWrap_(taskMates); taskOfficers = safeWrap_(taskOfficers); taskPhoto = safeWrap_(taskPhoto); taskPost = safeWrap_(taskPost);
taskProgress = safeWrap_(taskProgress); taskSave = safeWrap_(taskSave); taskSelf = safeWrap_(taskSelf); taskSetStatus = safeWrap_(taskSetStatus); taskSiblings = safeWrap_(taskSiblings); taskTeam = safeWrap_(taskTeam); taskThread = safeWrap_(taskThread); tdLive = safeWrap_(tdLive); tdSheet = safeWrap_(tdSheet); termLock = safeWrap_(termLock); tickInit = safeWrap_(tickInit);
tickSave = safeWrap_(tickSave); tsEvalInit = safeWrap_(tsEvalInit); tsEvalResults = safeWrap_(tsEvalResults); tsEvalSave = safeWrap_(tsEvalSave);
errorLog = safeWrap_(errorLog);
existingRecord = safeWrap_(existingRecord);
cadetRecord = safeWrap_(cadetRecord);
staffMonList = safeWrap_(staffMonList);
staffProfile = safeWrap_(staffProfile);
calendarInfo = safeWrap_(calendarInfo);
holidayAdd = safeWrap_(holidayAdd);
holidayDel = safeWrap_(holidayDel); tsEvalSetup = safeWrap_(tsEvalSetup); unitDashboard = safeWrap_(unitDashboard); unitOverview = safeWrap_(unitOverview);


// ---- SPEED TEST: open the Apps Script editor, choose "speedTest" in the function list, press Run, then open "Execution log". Nothing is changed in the sheet. ----
function errorLog(token) {
  var w = need_(token); if (!w.u.approver) throw new Error('Admin only.');
  var s = sh_(w.ss, 'Error Log', ERR_HEAD), last = s.getLastRow(), from = Math.max(2, last - 199), v = last < 2 ? [] : s.getRange(from, 1, last - from + 1, 7).getValues();
  return v.reverse().map(function (r) { return { on: tsx_(r[0]), fn: r[1], by: r[2], type: r[3], msg: r[4], ms: r[5], detail: r[6] }; });
}
listInquiryGroups = safeWrap_(listInquiryGroups); listInquiries = safeWrap_(listInquiries); myInquiries = safeWrap_(myInquiries); listVoice = safeWrap_(listVoice); myVoice = safeWrap_(myVoice);
taskList = safeWrap_(taskList); makeupEligible = safeWrap_(makeupEligible); lateMakeupList = safeWrap_(lateMakeupList); taskMates = safeWrap_(taskMates); makeupMark = safeWrap_(makeupMark); lateMakeupMark = safeWrap_(lateMakeupMark); lateTag = safeWrap_(lateTag); myCoccPeer = safeWrap_(myCoccPeer); myStaffEval = safeWrap_(myStaffEval); taskHome = safeWrap_(taskHome); taskTeam = safeWrap_(taskTeam); cocEvalResults = safeWrap_(cocEvalResults); gradeBoard = safeWrap_(gradeBoard); tdLive = safeWrap_(tdLive); taskThread = safeWrap_(taskThread); makeupList = safeWrap_(makeupList); makeupAbsent = safeWrap_(makeupAbsent); battalionView = safeWrap_(battalionView);
unitOverview = safeWrap_(readOnce_(unitOverview)); staffDashboard = readOnce_(staffDashboard); enrollSummary = readOnce_(enrollSummary); unitDashboard = safeWrap_(unitDashboard); annReaders = safeWrap_(annReaders); broadcastList = safeWrap_(broadcastList); specEvents = safeWrap_(specEvents); myChain = safeWrap_(myChain); reportPack = safeWrap_(reportPack); annInbox = safeWrap_(annInbox); notes = safeWrap_(notes);
// Speed: these screens only READ, so each big sheet is read from Google once per request (see readOnce_).
annReaders = readOnce_(annReaders); aptList = readOnce_(aptList); broadcastList = readOnce_(broadcastList); encodeList = readOnce_(encodeList); evalList = readOnce_(evalList); evalSubjects = readOnce_(evalSubjects); getContent = readOnce_(getContent); listAnnouncements = safeWrap_(readOnce_(listAnnouncements)); listApprovals = readOnce_(listApprovals); listContent = readOnce_(listContent); listInquiryGroups = readOnce_(listInquiryGroups); listVoice = readOnce_(listVoice); makeupList = readOnce_(makeupList); mpCandidates = readOnce_(mpCandidates); myCoccPeer = readOnce_(myCoccPeer); myInquiries = readOnce_(myInquiries); myStaffEval = readOnce_(myStaffEval); myVoice = readOnce_(myVoice); notes = readOnce_(notes); officerReport = readOnce_(officerReport); officerSheet = readOnce_(officerSheet); overview = safeWrap_(readOnce_(overview)); plAttInit = readOnce_(plAttInit); shoutWall = readOnce_(shoutWall); squadList = readOnce_(squadList); surveyResults = readOnce_(surveyResults); taskGivers = readOnce_(taskGivers); taskList = readOnce_(taskList); taskOfficers = readOnce_(taskOfficers); taskThread = readOnce_(taskThread); tdSheet = readOnce_(tdSheet); tickInit = readOnce_(tickInit); unitDashboard = readOnce_(unitDashboard);


// ---- SPEED TEST: open the Apps Script editor, choose "speedTest" in the function list, press Run, then open "Execution log". Nothing is changed in the sheet. ----
function speedTest() {
  if (!throttle_('SPEED', 5 * 60000)) return 'Please wait 5 minutes before running the speed test again.';
  var ss = ss_(), out = [], t0 = Date.now();
  var T = function (label, fn) { var a = Date.now(); try { fn(); } catch (e) { out.push(label + ': ERROR ' + e.message); return; } out.push(label + ': ' + (Date.now() - a) + ' ms'); };
  T('open spreadsheet (ss_)', function () { ss_(); });
  T('read AER', function () { vals_(ss.getSheetByName('AER')); });
  T('read PERSONNEL', function () { vals_(pers_(ss)); });
  T('read Accounts', function () { vals_(ss.getSheetByName('Accounts')); });
  T('read ATTENDANCE', function () { vals_(ss.getSheetByName('ATTENDANCE')); });
  T('read Activity Log', function () { vals_(sh_(ss, 'Activity Log', ['TIMESTAMP', 'TYPE', 'BY', 'DETAIL'])); });
  T('cadets_', function () { cadets_(ss, false); });
  T('officers_', function () { officers_(ss); });
  T('ctx_', function () { ctx_(ss); });
  T('cntLive_', function () { cntLive_(ss); });
  T('evalCounts_', function () { evalCounts_(ss); });
  T('tseSetup_ (can write once)', function () { tseSetup_(ss); });
  T('backupInfo_', function () { backupInfo_(); });
  RC_ = {}; T('FULL overview logic with one-time read (RC_ on)', function () { cadets_(ss, true); officers_(ss); ctx_(ss); cntLive_(ss); evalCounts_(ss); }); RC_ = null;
  T('number of sheets: ' + ss.getSheets().length, function () {});
  out.push('TOTAL: ' + (Date.now() - t0) + ' ms');
  Logger.log(out.join('\n')); return out.join('\n');
}


// PDF version of the same two forms: the blank PDF + where each blank is on the page (k = data, p = page, x / y = position in points, w = room, s = font size, m = u/c/p).
var FORM_PDF = {"form":{"pdf":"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","f":[{"k":"sn","p":0,"x":97.25,"w":55.04,"y":759.65,"s":11.0,"m":"c"},{"k":"date","p":0,"x":271.55,"w":55.04,"y":759.65,"s":11.0,"m":"c"},{"k":"ln","p":0,"x":68.5,"w":140.67,"y":747.0,"s":11.0,"m":"c"},{"k":"gn","p":0,"x":209.2,"w":128.44,"y":747.0,"s":11.0,"m":"c"},{"k":"mn","p":0,"x":337.65,"w":82.6,"y":747.0,"s":11.0,"m":"c"},{"k":"tel","p":0,"x":191.35,"w":348.61,"y":658.45,"s":11.0,"m":"u"},{"k":"email","p":0,"x":149.75,"w":385.31,"y":645.8,"s":11.0,"m":"u"},{"k":"course","p":0,"x":74.6,"w":146.78,"y":633.15,"s":11.0,"m":"u"},{"k":"school","p":0,"x":264.2,"w":91.74,"y":633.15,"s":11.0,"m":"u"},{"k":"rel","p":0,"x":401.8,"w":134.55,"y":633.15,"s":11.0,"m":"u"},{"k":"dob","p":0,"x":103.35,"w":122.32,"y":620.5,"s":11.0,"m":"u"},{"k":"gender","p":0,"x":447.7,"w":91.74,"y":620.5,"s":11.0,"m":"u"},{"k":"ht","p":0,"x":74.0,"w":61.16,"y":607.85,"s":11.0,"m":"u"},{"k":"bt","p":0,"x":439.15,"w":97.86,"y":607.85,"s":11.0,"m":"u"},{"k":"mun","p":0,"x":157.7,"w":379.19,"y":569.9,"s":11.0,"m":"u"},{"k":"prov","p":0,"x":121.0,"w":415.89,"y":557.25,"s":11.0,"m":"u"},{"k":"tel2","p":0,"x":194.4,"w":342.5,"y":544.6,"s":11.0,"m":"u"},{"k":"en","p":0,"x":71.55,"w":214.06,"y":494.0,"s":11.0,"m":"u"},{"k":"et","p":0,"x":348.65,"w":189.6,"y":481.35,"s":11.0,"m":"u"},{"k":"cname","p":0,"x":194.45,"w":144.56,"y":78.45,"s":10.0,"m":"c"},{"k":"college","p":0,"x":379.65,"w":100.08,"y":78.45,"s":10.0,"m":"c"}]},"record":{"pdf":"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","f":[{"k":"sn","p":0,"x":108.6,"w":182.5,"y":741.54,"s":10.0,"m":"p"},{"k":"dob","p":0,"x":382.9,"w":107.5,"y":741.54,"s":10.0,"m":"p"},{"k":"ln","p":0,"x":108.6,"w":182.5,"y":728.89,"s":10.0,"m":"p"},{"k":"gn","p":0,"x":108.6,"w":182.5,"y":714.94,"s":10.0,"m":"p"},{"k":"bt","p":0,"x":382.9,"w":107.5,"y":728.89,"s":10.0,"m":"p"},{"k":"tel","p":0,"x":382.9,"w":107.5,"y":714.94,"s":10.0,"m":"p"},{"k":"mn","p":0,"x":108.6,"w":182.5,"y":701.24,"s":10.0,"m":"p"},{"k":"gender","p":0,"x":108.6,"w":182.5,"y":688.09,"s":10.0,"m":"p"},{"k":"guard","p":0,"x":382.9,"w":107.5,"y":688.09,"s":10.0,"m":"p"},{"k":"addr","p":0,"x":108.6,"w":182.5,"y":674.79,"s":10.0,"m":"p"},{"k":"gtel","p":0,"x":382.9,"w":107.5,"y":674.79,"s":10.0,"m":"p"},{"k":"batt","p":0,"x":77.45,"w":26.0,"y":660.64,"s":10.0,"m":"p"},{"k":"co","p":0,"x":163.8,"w":125.0,"y":660.64,"s":10.0,"m":"p"},{"k":"plt","p":0,"x":352.2,"w":95.0,"y":660.64,"s":10.0,"m":"p"},{"k":"sn","p":0,"x":108.6,"w":182.5,"y":334.94,"s":10.0,"m":"p"},{"k":"dob","p":0,"x":382.9,"w":107.5,"y":334.94,"s":10.0,"m":"p"},{"k":"ln","p":0,"x":108.6,"w":182.5,"y":322.29,"s":10.0,"m":"p"},{"k":"gn","p":0,"x":108.6,"w":182.5,"y":307.99,"s":10.0,"m":"p"},{"k":"bt","p":0,"x":382.9,"w":107.5,"y":322.29,"s":10.0,"m":"p"},{"k":"tel","p":0,"x":382.9,"w":107.5,"y":307.99,"s":10.0,"m":"p"},{"k":"mn","p":0,"x":108.6,"w":182.5,"y":294.79,"s":10.0,"m":"p"},{"k":"gender","p":0,"x":108.6,"w":182.5,"y":281.49,"s":10.0,"m":"p"},{"k":"guard","p":0,"x":382.9,"w":107.5,"y":281.49,"s":10.0,"m":"p"},{"k":"addr","p":0,"x":108.6,"w":182.5,"y":267.69,"s":10.0,"m":"p"},{"k":"gtel","p":0,"x":382.9,"w":107.5,"y":267.69,"s":10.0,"m":"p"},{"k":"batt","p":0,"x":77.45,"w":26.0,"y":253.99,"s":10.0,"m":"p"},{"k":"co","p":0,"x":163.8,"w":125.0,"y":253.99,"s":10.0,"m":"p"},{"k":"plt","p":0,"x":352.2,"w":95.0,"y":253.99,"s":10.0,"m":"p"}]}}; 
repToday = readOnce_(repToday); // read-only: the Weekday Reports sheet is read once per request

// ---------- Other Google Sheets for the heavy data (Admin) ----------
function auxIdOf_(x) { var m = /\/d\/([a-zA-Z0-9_-]{20,})/.exec(String(x || '')); return m ? m[1] : String(x || '').trim(); }
function auxMove_(from, to, name) {
  var a = from.getSheetByName(name); if (!a) return 0; var lc = Math.max(a.getLastColumn(), 1), b = to.getSheetByName(name);
  if (!b) { b = to.insertSheet(name); b.getRange(1, 1, 1, lc).setValues(a.getRange(1, 1, 1, lc).getValues()).setFontWeight('bold').setBackground('#3b5a2a').setFontColor('#ffffff'); b.setFrozenRows(1); }
  if (a.getLastRow() < 2) return 0; var n = a.getLastRow() - 1, v = a.getRange(2, 1, n, lc).getValues(), at = b.getLastRow() + 1;
  b.getRange(at, 1, n, lc).setNumberFormat('@').setValues(v); delRows_(a, 2, n); return n;
}
// "Set up / repair tabs" also sets up and repairs the OTHER Google Sheets (the ones set in Settings): every tab that belongs there is created with its header row, missing columns are added, the cells are text, and the empty default "Sheet1" is removed. Nothing to do by hand.
function auxSetup_(ss) {
  var H = { 'Activity Log': ['TIMESTAMP', 'TYPE', 'BY', 'DETAIL'], 'Scan Log': ['TIMESTAMP', 'TD', 'STUDENT NUMBER', 'NAME', 'RESULT', 'BY'], 'Messages': MSG_HEAD, 'Inquiries': INQ_HEAD, 'Voice': VOICE_HEAD, 'Announcements': ANN_HEAD, 'Tasks': TASK_HEAD, 'Evaluations': EVAL_HEAD, 'Weekday Reports': REP_HEAD, 'Lectures': LEC_HEAD, 'Lecture Attendance': LECA_HEAD }, P = PropertiesService.getScriptProperties(), done = [];
  Object.keys(AUX_GROUPS).forEach(function (g) {
    var id = P.getProperty('AUX_' + g); if (!id) return; var ax; try { ax = SpreadsheetApp.openById(id); } catch (e) { log_(ss, 'SETTINGS', 'setup', AUX_GROUPS[g].label + ': the other Google Sheet cannot be opened. Open it with the portal account or share it as Editor.'); return; }
    AUXC_[g] = ax;
    AUX_GROUPS[g].sheets.forEach(function (nm) { var hd = H[nm]; if (!hd) return; var sh = sh_(ss, nm, hd); fixHead_(sh, hd); try { sh.getRange(1, 1, sh.getMaxRows(), hd.length).setNumberFormat('@'); sh.setFrozenRows(1); } catch (e2) {} });
    var d = ax.getSheetByName('Sheet1'); if (d && ax.getSheets().length > 1 && d.getLastRow() === 0) ax.deleteSheet(d); done.push(ax.getName());
  });
  return done;
}
// An earlier version kept the Activity Log and the Messages in ONE second Sheet: turn that into the new setup.
function auxUpgrade_(ss) {
  var P = PropertiesService.getScriptProperties(), id = P.getProperty('AUX_SS'); if (!id) return; var to; try { to = SpreadsheetApp.openById(id); } catch (e) { return; }
  ['LOGS', 'MSG'].forEach(function (g) { AUX_GROUPS[g].sheets.forEach(function (n) { try { auxMove_(ss, to, n); } catch (e) {} }); P.setProperty('AUX_' + g, id); }); P.deleteProperty('AUX_SS'); AUXC_ = {};
}
function auxStatus(token) {
  var w = need_(token); if (!adminOff_(w.u)) return { ok: false, msg: 'Only the Admin Officer can open the other Google Sheets.' }; auxUpgrade_(w.ss); var P = PropertiesService.getScriptProperties();
  return { ok: true, groups: Object.keys(AUX_GROUPS).map(function (g) { var id = P.getProperty('AUX_' + g) || '', name = ''; if (id) { try { name = SpreadsheetApp.openById(id).getName(); } catch (e) { name = '(cannot be opened)'; } } return { g: g, label: AUX_GROUPS[g].label, on: !!id, name: name, url: id ? 'https://docs.google.com/spreadsheets/d/' + id : '' }; }) };
}
function auxSet(token, g, link) {
  var w = need_(token); if (!adminOff_(w.u)) return { ok: false, msg: 'Only the Admin Officer can open the other Google Sheets.' }; if (!AUX_GROUPS[g]) return { ok: false, msg: 'Choose what to move.' }; auxUpgrade_(w.ss);
  var id = auxIdOf_(link); if (!id) return { ok: false, msg: 'Paste the link of the new Google Sheet.' };
  if (id === w.ss.getId()) return { ok: false, msg: 'That is the main Sheet. Create a NEW, empty Google Sheet and paste its link.' };
  var to; try { to = SpreadsheetApp.openById(id); } catch (e) { return { ok: false, msg: 'The portal cannot open that Sheet. Open it with the same Google account that owns the portal, or share it with that account as Editor.' }; }
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var n = 0; AUX_GROUPS[g].sheets.forEach(function (nm) { var cur = auxFor_(nm) || w.ss; if (cur.getId() !== to.getId()) n += auxMove_(cur, to, nm); else auxMove_(w.ss, to, nm); });
    PropertiesService.getScriptProperties().setProperty('AUX_' + g, id); AUXC_[g] = to; log_(w.ss, 'SETTINGS', w.u.name, AUX_GROUPS[g].label + ' now saved in another Google Sheet (' + to.getName() + ')');
    return { ok: true, n: n, name: to.getName() };
  } finally { lock.releaseLock(); }
}
function auxOff(token, g) {
  var w = need_(token); if (!adminOff_(w.u)) return { ok: false, msg: 'Only the Admin Officer can open the other Google Sheets.' }; if (!AUX_GROUPS[g]) return { ok: false, msg: 'Choose what to move.' }; var id = PropertiesService.getScriptProperties().getProperty('AUX_' + g); if (!id) return { ok: true, n: 0 };
  var from; try { from = SpreadsheetApp.openById(id); } catch (e) { return { ok: false, msg: 'That Sheet cannot be opened, so the records cannot be moved back.' }; }
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try { var n = 0; AUX_GROUPS[g].sheets.forEach(function (nm) { n += auxMove_(from, w.ss, nm); }); PropertiesService.getScriptProperties().deleteProperty('AUX_' + g); AUXC_[g] = null; log_(w.ss, 'SETTINGS', w.u.name, AUX_GROUPS[g].label + ' moved back to the main Sheet'); return { ok: true, n: n }; } finally { lock.releaseLock(); }
}

// ---------- Knowledge tracker: lecture schedule + who is eligible to teach a topic ----------
var LEC_HEAD = ['ID', 'TOPIC', 'DATE', 'TIME', 'VENUE', 'LECTURER', 'AUDIENCE', 'DETAILS', 'CREATED BY', 'CREATED BY SN', 'STATUS']; // STATUS: SCHEDULED / DONE / CANCELLED. AUDIENCE: ALL / OFFICERS / COCC
var LECA_HEAD = ['LECTURE ID', 'STUDENT NUMBER', 'NAME', 'UNIT', 'TOPIC', 'STATUS', 'BY', 'TIMESTAMP'];
function knWho_(token) {
  var w = who_(token), u = w.u; var can = !!(u.staff || (u.role === 'OFFICER' && u.approved)), view = can || (u.role === 'CADET' && isCocc_(u) && u.approved !== false);
  if (!view) throw new Error('The Knowledge Tracker is for the Training Team, Cadet Officers and COCC cadets.'); w.can = can; return w;
}
function knRoster_(ss, aud) { return taskPeople_(ss, false).filter(function (p) { var co = p.ROLE === 'CADET'; return aud === 'ALL' || (aud === 'OFFICERS' && !co) || (aud === 'COCC' && co); }); }
function knTopic_(t) { return String(t || '').trim().toLowerCase().replace(/\s+/g, ' '); }
function lecOut_(r, att, me) { var n = 0, mine = ''; att.forEach(function (a) { if (a[0] === r.ID && a[5] === 'P') { n++; if (String(a[1]).toUpperCase() === me) mine = 'P'; } }); return { id: r.ID, topic: r.TOPIC, date: String(r.DATE), time: String(r.TIME), venue: r.VENUE, lecturer: r.LECTURER, aud: r.AUDIENCE || 'ALL', details: r.DETAILS, by: r['CREATED BY'], bySn: r['CREATED BY SN'], status: r.STATUS || 'SCHEDULED', present: n, mine: mine }; }
function lectureList(token) {
  var w = knWho_(token), ss = w.ss, att = vals_(sh_(ss, 'Lecture Attendance', LECA_HEAD)), me = String(w.u.sn).toUpperCase();
  var L = objs_(sh_(ss, 'Lectures', LEC_HEAD), LEC_HEAD).map(function (r) { return lecOut_(r, att, me); }).sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  // possible lecturers: Admin Officer, Tactical Officer, Training Staff and Cadet Officers
  var lecs = tseStaff_(ss).map(function (x) { return { name: x.NAME, pos: x._pos }; }).concat(officers_(ss).map(function (o) { return { name: o.NAME, pos: 'Cadet Officer' }; }));
  return { ok: true, can: w.can, admin: !!w.u.admin, me: me, list: L, lecturers: lecs };
}
function lectureSave(token, id, topic, date, time, venue, lecturer, aud, details) {
  var w = knWho_(token); if (!w.can) return { ok: false, msg: 'Training Staff, the Admin and Cadet Officers only.' }; lockCheck_();
  topic = String(topic || '').trim(); date = String(date || '').trim(); time = String(time || '').trim().slice(0, 20); venue = String(venue || '').trim().slice(0, 60); lecturer = String(lecturer || '').trim().slice(0, 60); details = String(details || '').trim().slice(0, 500); aud = ['ALL', 'OFFICERS', 'COCC'].indexOf(aud) >= 0 ? aud : 'ALL';
  if (topic.length < 3 || topic.length > 80) return { ok: false, msg: 'Type the lecture topic (3 to 80 characters).' }; if (!dOk_(date)) return { ok: false, msg: 'Choose the date of the lecture.' };
  var s = sh_(w.ss, 'Lectures', LEC_HEAD); s.getRange('A:K').setNumberFormat('@'); var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (id) { var r = objs_(s, LEC_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Lecture not found.' }; if (!w.u.admin && String(r['CREATED BY SN']).toUpperCase() !== String(w.u.sn).toUpperCase()) return { ok: false, msg: 'Only the one who scheduled it (or the Admin) can edit it.' };
      s.getRange(r._row, 2, 1, 7).setValues([[topic, date, time, venue, lecturer, aud, details]]); log_(w.ss, 'KNOWLEDGE', w.u.name, 'Lecture edited: ' + topic); return { ok: true }; }
    if (objs_(s, LEC_HEAD).some(function (x) { return knTopic_(x.TOPIC) === knTopic_(topic) && String(x.DATE) === date && x.STATUS !== 'CANCELLED'; })) return { ok: false, msg: 'This lecture is already scheduled on that date.' };
    s.appendRow([uid_(), topic, date, time, venue, lecturer, aud, details, w.u.name, String(w.u.sn).toUpperCase(), 'SCHEDULED']); log_(w.ss, 'KNOWLEDGE', w.u.name, 'Lecture scheduled: ' + topic + ' on ' + date); return { ok: true };
  } finally { lock.releaseLock(); }
}
function lectureStatus(token, id, status) {
  var w = knWho_(token); if (!w.can) return { ok: false, msg: 'Not allowed.' }; if (['SCHEDULED', 'DONE', 'CANCELLED'].indexOf(status) < 0) return { ok: false, msg: 'Choose a status.' };
  var s = sh_(w.ss, 'Lectures', LEC_HEAD), r = objs_(s, LEC_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Lecture not found.' };
  s.getRange(r._row, ci_(LEC_HEAD, 'STATUS')).setValue(status); log_(w.ss, 'KNOWLEDGE', w.u.name, 'Lecture ' + status.toLowerCase() + ': ' + r.TOPIC); return { ok: true };
}
function lectureDelete(token, id) {
  var w = knWho_(token); if (!w.can) return { ok: false, msg: 'Not allowed.' }; var s = sh_(w.ss, 'Lectures', LEC_HEAD), r = objs_(s, LEC_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Lecture not found.' };
  if (!w.u.admin && String(r['CREATED BY SN']).toUpperCase() !== String(w.u.sn).toUpperCase()) return { ok: false, msg: 'Only the one who scheduled it (or the Admin) can delete it.' };
  var a = sh_(w.ss, 'Lecture Attendance', LECA_HEAD), v = vals_(a); for (var i = v.length - 1; i >= 0; i--) if (v[i][0] === id) delRow_(a, i + 2);
  delRow_(s, r._row); log_(w.ss, 'KNOWLEDGE', w.u.name, 'Lecture deleted: ' + r.TOPIC); return { ok: true };
}
function lectureSheet(token, id) {
  var w = knWho_(token); if (!w.can) return { ok: false, msg: 'Not allowed.' }; var r = objs_(sh_(w.ss, 'Lectures', LEC_HEAD), LEC_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Lecture not found.' };
  var m = {}; vals_(sh_(w.ss, 'Lecture Attendance', LECA_HEAD)).forEach(function (a) { if (a[0] === id) m[String(a[1]).toUpperCase()] = a[5]; });
  return { ok: true, topic: r.TOPIC, list: knRoster_(w.ss, r.AUDIENCE || 'ALL').map(function (p) { var sn = String(p['STUDENT NUMBER']).toUpperCase(); return { sn: sn, name: p.NAME, unit: (p.ROLE === 'CADET' ? 'COCC ' : '') + (p.COMPANY || '') + (p.PLATOON && p.PLATOON !== 'COCC' ? ' / ' + p.PLATOON : ''), code: String(m[sn] || '') }; }) };
}
// sns: ID numbers (typed, scanned or ticked). status 'P' = attended, '' = remove.
function lectureMark(token, id, sns, status) {
  var w = knWho_(token); if (!w.can) return { ok: false, msg: 'Not allowed.' }; lockCheck_(); status = status === '' ? '' : 'P';
  var r = objs_(sh_(w.ss, 'Lectures', LEC_HEAD), LEC_HEAD).filter(function (x) { return String(x.ID) === String(id); })[0]; if (!r) return { ok: false, msg: 'Lecture not found.' }; if (r.STATUS === 'CANCELLED') return { ok: false, msg: 'This lecture is cancelled.' };
  var roster = {}; knRoster_(w.ss, r.AUDIENCE || 'ALL').forEach(function (p) { roster[normSn_(p['STUDENT NUMBER'])] = p; });
  var s = sh_(w.ss, 'Lecture Attendance', LECA_HEAD), lock = LockService.getScriptLock(), done = 0, skip = []; lock.waitLock(30000);
  try {
    s.getRange('A:H').setNumberFormat('@'); var v = vals_(s), idx = {}; v.forEach(function (a, i) { if (a[0] === id) idx[normSn_(a[1])] = i + 2; });
    (sns || []).forEach(function (raw) { var sn = snFrom_(raw); var p = sn && roster[normSn_(sn)]; if (!p) { skip.push(String(raw) + ' is not in the audience of this lecture.'); return; }
      var key = normSn_(sn), row = idx[key];
      if (status === '') { if (row) { delRow_(s, row); Object.keys(idx).forEach(function (k) { if (idx[k] > row) idx[k]--; }); delete idx[key]; done++; } return; }
      if (row) { skip.push(p.NAME + ' is already recorded.'); return; }
      s.appendRow([id, String(p['STUDENT NUMBER']).toUpperCase(), p.NAME, (p.COMPANY || ''), r.TOPIC, 'P', w.u.name, stamp_()]); idx[key] = s.getLastRow(); done++; });
    log_(w.ss, 'KNOWLEDGE', w.u.name, (status === '' ? 'Removed ' : 'Attended ') + done + ' on lecture: ' + r.TOPIC);
  } finally { lock.releaseLock(); }
  return { ok: true, saved: done, skipped: skip };
}
// Who is eligible to teach what: anybody who attended a lecture of that topic.
function knowledgeTracker(token) {
  var w = knWho_(token), ss = w.ss, me = String(w.u.sn).toUpperCase(), lec = objs_(sh_(ss, 'Lectures', LEC_HEAD), LEC_HEAD).filter(function (r) { return r.STATUS !== 'CANCELLED'; }), att = vals_(sh_(ss, 'Lecture Attendance', LECA_HEAD)).filter(function (a) { return a[5] === 'P'; });
  var alive = {}; lec.forEach(function (r) { alive[r.ID] = r; }); var topics = [], tk = {}; lec.forEach(function (r) { var k = knTopic_(r.TOPIC); if (!tk[k]) { tk[k] = r.TOPIC; topics.push(r.TOPIC); } });
  topics.sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; });
  var P = {}; att.forEach(function (a) { var r = alive[a[0]]; if (!r) return; var sn = String(a[1]).toUpperCase(); var p = P[sn] = P[sn] || { sn: sn, name: a[2], unit: a[3], has: {}, on: {} }; var k = knTopic_(r.TOPIC); p.has[k] = 1; if (!p.on[k] || String(r.DATE) > p.on[k]) p.on[k] = String(r.DATE); });
  var all = knRoster_(ss, 'ALL'), rows = all.map(function (p) { var sn = String(p['STUDENT NUMBER']).toUpperCase(), x = P[sn] || { has: {}, on: {} }; return { sn: sn, name: p.NAME, unit: (p.ROLE === 'CADET' ? 'COCC ' : '') + (p.COMPANY || ''), pos: p.POSITION || (p.ROLE === 'CADET' ? 'COCC' : 'Cadet Officer'), cocc: p.ROLE === 'CADET', topics: topics.filter(function (t) { return x.has[knTopic_(t)]; }), on: x.on }; });
  var mine = rows.filter(function (r) { return r.sn === me; })[0] || { topics: [], on: {} };
  if (!w.can) rows = rows.filter(function (r) { return r.sn === me; });
  return { ok: true, can: w.can, topics: topics, rows: rows, mine: mine.topics, upcoming: lec.filter(function (r) { return r.STATUS === 'SCHEDULED' && String(r.DATE) >= today_(); }).sort(function (a, b) { return String(a.DATE) < String(b.DATE) ? -1 : 1; }).slice(0, 5).map(function (r) { return { topic: r.TOPIC, date: String(r.DATE), time: String(r.TIME), venue: r.VENUE }; }) };
}
