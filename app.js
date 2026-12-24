const APP_VERSION='1.1.22'; // bump on every change to the artifact; the same version is tagged in the GitHub repo
{
'use strict';
/* ================= i18n ================= */
const T={
en:{s_load:'Load',s_run:'Recognize',s_review:'Review',s_export:'Export',
load_h:'Turn a PDF book into an EPUB',load_p:'Scanned or digital, Hebrew or mixed. Pages are read here in your browser with Tesseract: nothing is uploaded and it costs nothing. Only words you choose to send go to Claude.',
drop_big:'Drop a PDF here, or click to choose',drop_small:'Your progress is saved in this browser, so you can stop and come back.',
saved_books:'Saved books',resume:'Open',del:'Delete',pages_h:'Pages',pages_hint:'Click a page to skip it (blank pages, copyright, ads). ⤢ opens it large. Blue tag: has a text layer. Beige: scanned.',
niqqud:'Niqqud in the book',n_none:'No niqqud',n_none_d:'Plain text.',n_partial:'Partial niqqud',n_partial_d:'Some words are vocalized: names, quotations, hard words.',n_full:'Full niqqud',n_full_d:'Every word is vocalized (children\u2019s books, poetry, sacred texts).',drop_niq:'Remove niqqud in the EPUB',
cmode:'How Claude helps',c_mix:'Combined (recommended)',c_all:'Full reading (expensive)',c_all_d:'Claude reads every scanned line, around one request per page. Most accurate.',
c_mix_none:'Tesseract reads everything; Claude only sees unsure words. Cheapest.',c_mix_partial:'Tesseract reads everything; Claude sees unsure words and the words that carry niqqud. Repeated names are fixed once.',c_mix_full:'Not available with full niqqud.',c_mix_drop:'Tesseract reads plain letters; Claude only sees unsure words.',
c_forced:'With full niqqud almost every word is vocalized, so Claude reads every line. To save, tick \u201cRemove niqqud\u201d.',m_none:'No niqqud',m_none_d:'Tesseract, plus Claude only for unsure words. Cheapest.',m_mixed:'Some words have niqqud (names, quotes)',m_mixed_d:'Claude checks only the words that carry niqqud, plus unsure words. Repeated names are fixed once.',niq_n:'{n} with niqqud',t_li:'List item',cover_own:'Use my own image\u2026',cover_use_pg:'Use a page instead',cover_set:'Cover image set.',cover_bad:'That image can\u2019t be used. Try a JPEG or PNG.',autoup:'Read soft or small text at higher resolution when it helps (tested on sample pages)',cal_start:'Testing reading resolution on {n} sample pages\u2026',cal_up:'Higher resolution helps this book ({a} \u2192 {b} unsure words on the samples): reading at 2800 px.',cal_keep:'Higher resolution doesn\u2019t help this book ({a} vs {b} unsure words on the samples): reading at 2000 px.',t_join:'Part of previous paragraph',join_none:'There\u2019s no paragraph before it to join (it follows a chapter title).',t_bq:'Indented quote',t_vs:'Verse (keeps line breaks)',t_sb:'Scene break',t_ct:'Centered',t_spk:'Speaker',ml_tip:'Enter adds a line break; twice leaves an empty line between stanzas',t_say:'Text',t_dir:'Stage direction',play:'Play (speaker, text and stage directions)',layout:'Keep layout features (lists, quotes, poems, scene breaks)',next_lay:'Next layout change',no_lay:'No detected layout changes.',lay_h:'Layout',lay_hint:'Detected automatically, marked with a dotted outline in Review. Untick a type to turn it off for the whole book.',fig_n:'{n} picture(s)',t_fig:'Picture',figs:'Extract pictures and place them in the book',m_drop:'Has niqqud, drop it',m_drop_d:'Plain letters only. Near-zero cost.',m_keep:'Has niqqud, keep it',m_keep_d:'Claude reads every scanned line. Costly but exact.',
use_text:'Use the PDF’s own text when it has one',use_eng:'The book has English passages (turn on only if needed: it can misread Hebrew with niqqud)',clean:'Straighten and clean up scans before reading (OpenCV)',dewarp:'Flatten curved pages (photos of open books)',skew_n:'straightened {n}°',warp_n:'flattened',thr:'Mark words below this confidence:',budget:'Limit Claude requests for this book',cap_hint:'0 = no limit',resume_claude:'Resume',p_paused:'Claude paused',
 p_limit:'Your Claude usage limit was reached ({when}). {n} unsure words are waiting. When your usage resets, click Resume: it picks up where it stopped, even after closing the app.',p_busy:'Claude was busy ({when}). {n} unsure words are waiting. Click Resume to try again.',p_cap:'This book reached its limit of {cap} Claude requests. Raise or clear the limit on the Load screen to continue.',
 req_n:'{n} requests',req_1:'1 request',req_of:'of {n}',no_cap:'no limit',tok_used:'{n} requests to Claude so far',tier:'Claude model',tier_def:'Balanced (better reading)',tier_q:'Fast (cheaper on limits)',start:'Start recognition',
run_h:'Recognizing pages',pause:'Pause',resume_run:'Resume',go_review:'Open review',st_done:'pages done',st_text:'from text layer',st_ocr:'recognized by Tesseract',st_unsure:'unsure words',st_eta:'time left',loading_engine:'Loading the recognition engine…',
page:'Page',next_unsure:'Next unsure',zoom:'Zoom',accept_pg:'Accept page',claude_pg:'Read page with Claude',as_img:'Keep page as image',as_text:'Use page as text',skip_pg:'Skip page',unskip_pg:'Include page',rerun_pg:'Re-run Tesseract',
queue_h:'Claude queue',send_batch:'Send next batch · 1 request',send_all:'Fix all unsure · about {n} requests',send_all1:'Fix all unsure · 1 request',stop:'Stop',no_claude:'Claude isn’t available in this view. You can still fix words by hand.',
budget_h:'Claude usage',estimated:'estimated',of:'of',tokens:'tokens',
b_pages:'{a} of {b} pages done',b_batches:'{n} Claude requests sent',b_learned:'{n} learned fixes reused',b_left:'{n} unsure words left',b_est:'About {n} more requests to finish',
t_h1:'Chapter title',t_h2:'Heading',t_p:'Paragraph',t_fn:'Footnote',t_hf:'Header/footer',t_x:'Remove',
q_empty:'No unsure words. Nice.',fit_full:'Full size',cl_n:'{n} to check by hand',ap_h:'For your approval ({n})',fr_undo_x:'Undo “{q}” → “{r}” ({n})',fr_undone_part:'Undone in {n} places; {m} had been changed since and were left as they are',fr_forms:'Words found:',fr_form_tip:'Search only this word',ask_ok:'OK',ask_cancel:'Cancel',all_claude:'Read the whole book with Claude',all_claude_tip:'Claude reads every page in full, page after page. Words it is unsure of come to your approval list.',all_claude_ok:'Claude will read {n} pages, one request each. Go ahead?',all_claude_prog:'Claude is reading the book: {d} of {n} pages',all_claude_done:'Claude read {n} pages',all_claude_none:'Claude has already read every page',par_down:'Claude said it’s busy: going on with {n} at once',par_ok:'(worked: {n})',q_par:'({n} at once)',par_l:'Requests at once',par_tip:'How many requests to Claude run side by side. More is faster; if Claude reports it is busy, lower it.',sb_add:'+ scene break',sb_add_tip:'Insert a scene break here (or press Alt+Enter inside a paragraph to split it with a scene break)',tzoom:'Text size',rep_pg:'Replace page…',rep_undo:'↺ Back to the original page',rep_tag:'Replaced: {f}',rep_which:'That PDF has {n} pages. Which one should replace this page?',rep_bad:'That file isn’t an image or a PDF the browser can open.',rep_wait:'Reading the new page…',rep_done:'Page replaced and read again.',rep_undone:'Back to the original page.',rep_tip:'Use another scan or photo of this page (an image or a PDF). It is read again from scratch.',q_wait:'Claude didn’t answer; trying again in {s} s',cont_note:'↪ Continues the paragraph from the previous page',cont_in:'↪ Continues the paragraph above (it did not end)',cont_back_in:'↪ Join to the paragraph above',cont_new:'Start a new paragraph',cont_back:'↪ Join to the previous page’s paragraph',fr_h:'Find and replace in the whole book',fr_q:'Find',fr_r:'Replace with',fr_whole:'Whole words only',fr_tip:'Typed without niqqud: finds these letters with any niqqud. With niqqud: exact match only',fr_n:'{n} matches on {p} pages',fr_none:'No matches',fr_go:'Replace all',fr_undo:'Undo',fr_done:'Replaced {n}',fr_undone:'Replacement undone',fr_more:'…and {n} more',fr_pg:'p. {n}',sb_hf:'(left out of the book: it follows a removed running header)',split_tip:'Enter splits the paragraph at the cursor; Alt+Enter splits it with a scene break between',q_redo:'{n} indented quotes from the earlier, looser rule were turned back into paragraphs',ap_forms:'{n} forms — untick any to leave out',ap_auto:'Auto-approve words Claude read the same way in 3+ places',ap_auto_n:'{n} approved automatically (same reading in 3+ places)',zoom_q:'Claude is taking a closer look…',ap_hint:'Words Claude wasn\u2019t sure about or couldn\u2019t read. Its suggestion is filled in: press Enter or ✓ to approve, or type the right word first.',ap_all:'Approve all suggestions',ap_more:'and {n} more…',ap_groups:'{n} different words',hf_h:'Running headers and footers to confirm ({n})',hf_hint:'Lines at the top or bottom of pages that look like page headers. Remove the real headers; keep lines that belong to the text (they join their paragraph).',hf_drop:'Remove',hf_keep:'Keep in text',hf_def_drop:'removed unless you keep it',hf_def_keep:'kept unless you remove it',ap_thr:'Approve Claude\u2019s suggestions at',ap_thr_done:'{n} suggestions approved.',warn_hf:'{n} header/footer lines are waiting for your decision in Review.',sheet_h:'Book style sheet ({n})',sheet_mine:'your fix',sheet_claude:'name set by Claude',sheet_empty:'Words you fix are added here and sent to Claude with every request where they appear.',nq_clear:'Remove niqqud',ap_recheck:'Re-check with Claude',ap_requeued:'{n} words are back in the Claude queue.',ap_none:'(no suggestion)',warn_cl:'{n} words are waiting for your approval in Review. They\u2019ll be exported as they are now.',cl_tip:'Claude couldn\u2019t read this one',dismiss:'Dismiss (keep as is)',enlarge:'⤢ Enlarge',thumb_size:'Size',fit_h:'Fit page',fit_w:'Fit width',close:'Close',accept:'Accept',ask_one:'Ask Claude',conf:'confidence',
export_h:'Export EPUB',title:'Title',author:'Author',embed_font:'Embed a Hebrew font (Frank Ruhl Libre)',book_lang:'Book language',chapters:'Chapters',chap_hint:'Untick to merge into the previous chapter',cover_pg:'Cover page',build:'Build and download EPUB',
building:'Building…',built:'EPUB ready: {c} chapters, {p} pages, {f} footnotes.',saved:'Saved to your downloads.',declined:'Download cancelled.',dl_unavail:'Downloads aren’t available in this view.',
warn_pending:'{n} pages aren’t recognized yet and will be left out.',warn_unsure:'{n} unsure words are still marked. They’ll be exported as recognized.',
over_budget:'This would go over the book budget. Raise it on the Load screen or fix words by hand.',rate:'Claude is busy or your usage limit was reached. Try again in a little while.',claude_err:'Claude couldn’t answer this time. Try again.',
no_heading:'Pages {a}–{b}',front:'Opening',not_pdf:'That file isn’t a PDF.',del_q:'Delete this book and its progress?',yes:'Delete',no:'Cancel',
p_text:'text layer',p_scan:'scanned',p_claude:'read by Claude',p_img:'kept as image',p_skip:'skipped',p_todo:'not recognized yet',unsure_n:'{n} unsure',fixed_n:'{n} fixed',
rerun_done:'Page recognized again.',pg_claude_done:'Claude rewrote this page.',ocr_fail:'This page couldn’t be read: {e}',engine_fail:'The recognition engine didn’t load: {e}'},
he:{s_load:'טעינה',s_run:'זיהוי',s_review:'הגהה',s_export:'ייצוא',
load_h:'הופכים ספר PDF לספר EPUB',load_p:'סרוק או דיגיטלי, בעברית או מעורב. הדפים נקראים כאן בדפדפן בעזרת Tesseract: שום דבר לא נשלח החוצה וזה לא עולה כלום. רק מילים שתבחרו לשלוח מגיעות ל-Claude.',
drop_big:'גררו לכאן קובץ PDF, או לחצו לבחירה',drop_small:'ההתקדמות נשמרת בדפדפן הזה, אפשר לעצור ולחזור.',
saved_books:'ספרים שמורים',resume:'פתיחה',del:'מחיקה',pages_h:'דפים',pages_hint:'לחצו על דף כדי לדלג עליו (דפים ריקים, זכויות יוצרים, פרסומות). ⤢ פותח אותו בגדול. תווית כחולה: יש שכבת טקסט. בז׳: סרוק.',
niqqud:'ניקוד בספר',n_none:'בלי ניקוד',n_none_d:'טקסט רגיל.',n_partial:'ניקוד חלקי',n_partial_d:'רק חלק מהמילים מנוקדות: שמות, ציטוטים, מילים קשות.',n_full:'ניקוד מלא',n_full_d:'כל מילה מנוקדת (ספרי ילדים, שירה, טקסטים קדושים).',drop_niq:'להסיר את הניקוד ב-EPUB',
cmode:'איך Claude עוזר',c_mix:'משולב (מומלץ)',c_all:'קריאה מלאה (יקר)',c_all_d:'Claude קורא כל שורה סרוקה, בערך בקשה אחת לדף. הכי מדויק.',
c_mix_none:'Tesseract קורא הכול; Claude רואה רק מילים מסופקות. הכי זול.',c_mix_partial:'Tesseract קורא הכול; Claude רואה מילים מסופקות ומילים מנוקדות. שם שחוזר מתוקן פעם אחת.',c_mix_full:'לא זמין בניקוד מלא.',c_mix_drop:'Tesseract קורא אותיות בלבד; Claude רואה רק מילים מסופקות.',
c_forced:'בניקוד מלא כמעט כל מילה מנוקדת, ולכן Claude קורא כל שורה. כדי לחסוך, סמנו "להסיר את הניקוד".',m_none:'בלי ניקוד',m_none_d:'Tesseract, ו-Claude רק למילים מסופקות. הכי זול.',m_mixed:'ניקוד חלקי (שמות, ציטוטים)',m_mixed_d:'Claude בודק רק מילים מנוקדות, ועוד מילים מסופקות. שם שחוזר מתוקן פעם אחת.',niq_n:'{n} מנוקדות',t_li:'פריט ברשימה',cover_own:'תמונה משלי\u2026',cover_use_pg:'להשתמש בדף במקום',cover_set:'תמונת העטיפה נקבעה.',cover_bad:'אי אפשר להשתמש בתמונה הזו. נסו JPEG או PNG.',autoup:'לקרוא טקסט רך או קטן ברזולוציה גבוהה כשזה עוזר (נבדק על דפי דוגמה)',cal_start:'בודק רזולוציית קריאה על {n} דפי דוגמה\u2026',cal_up:'רזולוציה גבוהה עוזרת בספר הזה ({a} \u2190 {b} מילים מסופקות בדוגמאות): קורא ב-2800 פיקסלים.',cal_keep:'רזולוציה גבוהה לא עוזרת בספר הזה ({a} מול {b} מילים מסופקות בדוגמאות): קורא ב-2000 פיקסלים.',t_join:'חלק מהפסקה הקודמת',join_none:'אין פסקה קודמת לחבר אליה (הבלוק בא אחרי כותרת פרק).',t_bq:'ציטוט מוזח',t_vs:'שירה (שומר שבירת שורות)',t_sb:'מעבר סצנה',t_ct:'ממורכז',t_spk:'דובר',ml_tip:'Enter מוסיף שבירת שורה; פעמיים – שורה ריקה בין בתים',t_say:'טקסט',t_dir:'הוראת במה',play:'מחזה (דובר, טקסט והוראות במה)',layout:'לשמור על מבנה (רשימות, ציטוטים, שירים, מעברי סצנה)',next_lay:'שינוי המבנה הבא',no_lay:'לא זוהו שינויי מבנה.',lay_h:'מבנה',lay_hint:'זוהה אוטומטית ומסומן במסגרת מנוקדת בהגהה. בטלו סימון של סוג כדי לכבות אותו בכל הספר.',fig_n:'{n} תמונות',t_fig:'תמונה',figs:'לחלץ תמונות ולשבץ אותן בספר',m_drop:'יש ניקוד, להשמיט',m_drop_d:'אותיות בלבד. כמעט בלי עלות.',m_keep:'יש ניקוד, לשמור',m_keep_d:'Claude קורא כל שורה סרוקה. יקר אבל מדויק.',
use_text:'להשתמש בטקסט של ה-PDF כשיש',use_eng:'יש בספר קטעים באנגלית (רק אם צריך: זה עלול לשבש עברית מנוקדת)',clean:'ליישר ולנקות סריקות לפני הקריאה (OpenCV)',dewarp:'לשטח דפים מעוקלים (צילומים של ספר פתוח)',skew_n:'יושר {n}°',warp_n:'שוטח',thr:'לסמן מילים מתחת לרמת ביטחון:',budget:'הגבלת מספר הבקשות ל-Claude בספר הזה',cap_hint:'0 = בלי הגבלה',resume_claude:'המשך',p_paused:'Claude מושהה',
 p_limit:'הגעתם למגבלת השימוש ב-Claude ({when}). {n} מילים מסופקות ממתינות. כשהשימוש מתחדש, לחצו "המשך": זה ממשיך מאיפה שעצר, גם אחרי סגירת האפליקציה.',p_busy:'Claude היה עמוס ({when}). {n} מילים מסופקות ממתינות. לחצו "המשך" כדי לנסות שוב.',p_cap:'הספר הגיע למגבלה של {cap} בקשות ל-Claude. אפשר להגדיל או לבטל אותה במסך הטעינה.',
 req_n:'{n} בקשות',req_1:'בקשה אחת',req_of:'מתוך {n}',no_cap:'בלי הגבלה',tok_used:'{n} בקשות ל-Claude עד עכשיו',tier:'מודל Claude',tier_def:'מאוזן (קריאה טובה יותר)',tier_q:'מהיר (חוסך במכסה)',start:'התחלת זיהוי',
run_h:'מזהים דפים',pause:'השהיה',resume_run:'המשך',go_review:'מעבר להגהה',st_done:'דפים הושלמו',st_text:'משכבת הטקסט',st_ocr:'זוהו ב-Tesseract',st_unsure:'מילים מסופקות',st_eta:'זמן שנותר',loading_engine:'טוען את מנוע הזיהוי…',
page:'דף',next_unsure:'המסופק הבא',zoom:'זום',accept_pg:'אישור הדף',claude_pg:'קריאת הדף ב-Claude',as_img:'להשאיר כתמונה',as_text:'להחזיר לטקסט',skip_pg:'דילוג על הדף',unskip_pg:'להחזיר את הדף',rerun_pg:'זיהוי מחדש',
queue_h:'תור ל-Claude',send_batch:'שליחת המנה הבאה · בקשה אחת',send_all:'תיקון כל המסופקים · כ-{n} בקשות',send_all1:'תיקון כל המסופקים · בקשה אחת',stop:'עצירה',no_claude:'Claude לא זמין בתצוגה הזו. עדיין אפשר לתקן ידנית.',
budget_h:'שימוש ב-Claude',estimated:'הערכה',of:'מתוך',tokens:'טוקנים',
b_pages:'{a} מתוך {b} דפים הושלמו',b_batches:'{n} בקשות נשלחו ל-Claude',b_learned:'{n} תיקונים נלמדו ושומשו שוב',b_left:'נותרו {n} מילים מסופקות',b_est:'עוד כ-{n} בקשות לסיום',
t_h1:'כותרת פרק',t_h2:'כותרת משנה',t_p:'פסקה',t_fn:'הערת שוליים',t_hf:'כותרת רצה',t_x:'הסרה',
q_empty:'אין מילים מסופקות. יופי.',fit_full:'גודל מלא',cl_n:'{n} לבדיקה ידנית',ap_h:'לאישור שלך ({n})',fr_undo_x:'לבטל “{q}” ← “{r}” ({n})',fr_undone_part:'בוטל ב-{n} מקומות; {m} שונו מאז ונשארו כמו שהם',fr_forms:'המילים שנמצאו:',fr_form_tip:'לחפש רק את המילה הזו',ask_ok:'אישור',ask_cancel:'ביטול',all_claude:'קריאת כל הספר ב-Claude',all_claude_tip:'Claude קורא כל דף במלואו, דף אחרי דף. מילים שהוא לא בטוח בהן מגיעות לרשימת האישור שלך.',all_claude_ok:'Claude יקרא {n} דפים, בקשה אחת לכל דף. להמשיך?',all_claude_prog:'Claude קורא את הספר: {d} מתוך {n} דפים',all_claude_done:'Claude קרא {n} דפים',all_claude_none:'Claude כבר קרא את כל הדפים',par_down:'Claude עמוס: ממשיכים עם {n} במקביל',par_ok:'(עבד: {n})',q_par:'({n} במקביל)',par_l:'בקשות במקביל',par_tip:'כמה בקשות ל-Claude נשלחות בו-זמנית. יותר = מהיר יותר; אם Claude מדווח שהוא עמוס, כדאי להוריד.',sb_add:'+ מעבר סצנה',sb_add_tip:'הוספת מעבר סצנה כאן (או Alt+Enter בתוך פסקה, כדי לפצל אותה עם מעבר סצנה באמצע)',tzoom:'גודל טקסט',rep_pg:'החלפת הדף…',rep_undo:'↺ חזרה לדף המקורי',rep_tag:'דף מוחלף: {f}',rep_which:'ב-PDF הזה יש {n} עמודים. איזה מהם יחליף את הדף?',rep_bad:'הקובץ הזה אינו תמונה או PDF שהדפדפן יכול לפתוח.',rep_wait:'קורא את הדף החדש…',rep_done:'הדף הוחלף וזוהה מחדש.',rep_undone:'חזרנו לדף המקורי.',rep_tip:'סריקה או צילום אחר של הדף הזה (תמונה או PDF). הדף ייקרא מחדש מההתחלה.',q_wait:'Claude לא ענה. ניסיון נוסף בעוד {s} שניות',cont_note:'↪ ממשיך את הפסקה מהעמוד הקודם',cont_in:'↪ ממשיך את הפסקה שמעליו (היא לא הסתיימה)',cont_back_in:'↪ לחבר לפסקה שמעליו',cont_new:'להתחיל פסקה חדשה',cont_back:'↪ לחבר לפסקה מהעמוד הקודם',fr_h:'חיפוש והחלפה בכל הספר',fr_q:'לחפש',fr_r:'להחליף ב',fr_whole:'מילים שלמות בלבד',fr_tip:'בלי ניקוד בחיפוש: נמצאות כל הצורות של האותיות, עם כל ניקוד. עם ניקוד: רק התאמה מדויקת',fr_n:'{n} מופעים ב-{p} עמודים',fr_none:'לא נמצא',fr_go:'להחליף הכול',fr_undo:'לבטל',fr_done:'הוחלפו {n}',fr_undone:'ההחלפה בוטלה',fr_more:'…ועוד {n}',fr_pg:'עמ׳ {n}',sb_hf:'(לא ייכנס לספר: מגיע מיד אחרי כותרת רצה שהוסרה)',split_tip:'Enter מפצל את הפסקה במקום הסמן; Alt+Enter מפצל ומוסיף מעבר סצנה ביניהן',q_redo:'{n} ציטוטים מוזחים שזוהו בכלל הקודם, המקל יותר, הוחזרו להיות פסקאות',ap_forms:'{n} צורות. אפשר לבטל סימון כדי להחריג',ap_auto:'לאשר אוטומטית מילים ש-Claude קרא באותו אופן ב-3 מקומות או יותר',ap_auto_n:'{n} אושרו אוטומטית (אותה קריאה ב-3 מקומות או יותר)',zoom_q:'Claude מסתכל מקרוב…',ap_hint:'מילים ש-Claude לא היה בטוח בהן או לא הצליח לקרוא. ההצעה שלו כבר כתובה: Enter או ✓ לאישור, או הקלידו קודם את המילה הנכונה.',ap_all:'לאשר את כל ההצעות',ap_more:'ועוד {n}…',ap_groups:'{n} מילים שונות',hf_h:'כותרות רצות לאישור ({n})',hf_hint:'שורות בראש הדף או בתחתיתו שנראות ככותרות רצות. הסירו את הכותרות האמיתיות; השאירו שורות ששייכות לטקסט (הן יצטרפו לפסקה).',hf_drop:'להסיר',hf_keep:'להשאיר בטקסט',hf_def_drop:'תוסר אם לא תשאירו',hf_def_keep:'תישאר אם לא תסירו',ap_thr:'לאשר הצעות של Claude בוודאות',ap_thr_done:'{n} הצעות אושרו.',warn_hf:'{n} שורות של כותרות רצות ממתינות להחלטה שלך בהגהה.',sheet_h:'דף הסגנון של הספר ({n})',sheet_mine:'תיקון שלך',sheet_claude:'שם ש-Claude קבע',sheet_empty:'מילים שתתקנו יתווספו לכאן ויישלחו ל-Claude בכל בקשה שבה הן מופיעות.',nq_clear:'להסיר ניקוד',ap_recheck:'לבדוק שוב ב-Claude',ap_requeued:'{n} מילים חזרו לתור של Claude.',ap_none:'(אין הצעה)',warn_cl:'{n} מילים ממתינות לאישור שלך בהגהה. הן ייוצאו כפי שהן עכשיו.',cl_tip:'Claude לא הצליח לקרוא את זה',dismiss:'להשאיר כמו שזה',enlarge:'⤢ הגדלה',thumb_size:'גודל',fit_h:'דף שלם',fit_w:'לרוחב',close:'סגירה',accept:'אישור',ask_one:'לשאול את Claude',conf:'ביטחון',
export_h:'ייצוא ל-EPUB',title:'שם הספר',author:'מחבר/ת',embed_font:'להטמיע גופן עברי (פרנק רוהל ליברה)',book_lang:'שפת הספר',chapters:'פרקים',chap_hint:'בטלו סימון כדי לאחד עם הפרק הקודם',cover_pg:'דף עטיפה',build:'בנייה והורדה של EPUB',
building:'בונה…',built:'ה-EPUB מוכן: {c} פרקים, {p} דפים, {f} הערות שוליים.',saved:'נשמר בהורדות.',declined:'ההורדה בוטלה.',dl_unavail:'הורדות לא זמינות בתצוגה הזו.',
warn_pending:'{n} דפים עוד לא זוהו ולא ייכללו.',warn_unsure:'{n} מילים עדיין מסומנות כמסופקות. הן ייוצאו כפי שזוהו.',
over_budget:'זה יחרוג מתקציב הספר. אפשר להגדיל אותו במסך הטעינה, או לתקן ידנית.',rate:'Claude עמוס או שהגעתם למגבלת השימוש. נסו שוב בעוד זמן מה.',claude_err:'Claude לא הצליח לענות הפעם. נסו שוב.',
no_heading:'עמודים {a}–{b}',front:'פתיחה',not_pdf:'הקובץ הזה אינו PDF.',del_q:'למחוק את הספר ואת ההתקדמות שלו?',yes:'מחיקה',no:'ביטול',
p_text:'שכבת טקסט',p_scan:'סרוק',p_claude:'נקרא ב-Claude',p_img:'נשמר כתמונה',p_skip:'דולג',p_todo:'עוד לא זוהה',unsure_n:'{n} מסופקות',fixed_n:'{n} תוקנו',
rerun_done:'הדף זוהה מחדש.',pg_claude_done:'Claude כתב מחדש את הדף.',ocr_fail:'לא הצלחנו לקרוא את הדף: {e}',engine_fail:'מנוע הזיהוי לא נטען: {e}'}};
let LANG='he';try{LANG=localStorage.getItem('p2e_lang')||'he'}catch(e){}
const t=(k,v)=>{let s=(T[LANG]&&T[LANG][k])||T.en[k]||k;if(v)for(const a in v)s=s.split('{'+a+'}').join(v[a]);return s};
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==='he'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=t(el.dataset.t)});document.querySelectorAll('[data-tp]').forEach(el=>{el.placeholder=t(el.dataset.tp)});document.querySelectorAll('[data-tt]').forEach(el=>{el.title=t(el.dataset.tt)});
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===LANG));
  $('prev').textContent=LANG==='he'?'→':'←';$('next').textContent=LANG==='he'?'←':'→';$('lbprev').textContent=$('prev').textContent;$('lbnext').textContent=$('next').textContent;
  if(view)render()}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{LANG=b.dataset.lang;try{localStorage.setItem('p2e_lang',LANG)}catch(e){}applyLang()});

/* ================= utils ================= */
const $=id=>document.getElementById(id);
const fmt=n=>Math.round(n).toLocaleString(LANG==='he'?'he-IL':'en-US');
let toastT;function toast(m){const e=$('toast');e.textContent=m;e.classList.remove('hide');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.add('hide'),4200)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HEB=/[֐-׿יִ-ﭏ]/, HEBL=/[א-ת]/, LAT=/[A-Za-z]/;
const NIQ=/[֑-ׇֽֿׁׂׅׄ]/g;
const NIQ1=new RegExp(NIQ.source);
const BIDI_MARKS=/[‎‏‪-‮⁦-⁩]/g;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function confirmBox(msg){return new Promise(res=>{const d=document.createElement('div');d.className='pop';d.style.cssText='inset:0;margin:auto;height:max-content';
  const p=document.createElement('p');p.textContent=msg;const y=document.createElement('button');y.className='pri';y.textContent=t('yes');const n=document.createElement('button');n.textContent=t('no');n.style.marginInlineStart='8px';
  d.append(p,y,n);document.body.append(d);y.onclick=()=>{d.remove();res(true)};n.onclick=()=>{d.remove();res(false)}})}

/* IndexedDB */
let DB;
function idb(){if(DB)return Promise.resolve(DB);return new Promise((res,rej)=>{const r=indexedDB.open('pdf2epub',1);
  r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('books',{keyPath:'id'});d.createObjectStore('pdfs');d.createObjectStore('pages',{keyPath:['bookId','idx']});d.createObjectStore('imgs')};
  r.onsuccess=()=>res(DB=r.result);r.onerror=()=>rej(r.error)})}
async function tx(store,mode,fn){const d=await idb();return new Promise((res,rej)=>{const x=d.transaction(store,mode);const s=x.objectStore(store);let out;const r=fn(s);if(r&&'onsuccess'in r)r.onsuccess=()=>{out=r.result};x.oncomplete=()=>res(out);x.onerror=()=>rej(x.error);x.onabort=()=>rej(x.error)})}
const dbPut=(st,v,k)=>tx(st,'readwrite',s=>s.put(v,k));
const dbGet=(st,k)=>tx(st,'readonly',s=>s.get(k));
const dbAll=(st,q)=>tx(st,'readonly',s=>s.getAll(q));
const dbDel=(st,k)=>tx(st,'readwrite',s=>s.delete(k));

/* ================= state ================= */
let view='load', book=null, pdf=null, pages=[], cur=0, running=false, pauseReq=false;
let memOK=true;
const PDFJS=window.pdfjsLib;PDFJS.GlobalWorkerOptions.workerSrc=new URL('lib/pdf.worker.min.js',location.href).href;
function niqCfg(b){b=b||book;if(b&&!b.niq){const m=b.mode||'none';b.niq=m==='mixed'?'partial':(m==='keep'||m==='drop')?'full':'none';b.dropNiq=m==='drop';b.claudeAll=m==='keep'}return b}
const niqOut=()=>{niqCfg();return book.dropNiq?'drop':book.niq}; // none | partial | full | drop
const readAll=()=>{niqCfg();return !!book.claudeAll||(book.niq==='full'&&!book.dropNiq)}; // Claude reads every scanned line
function saveBook(){book.updatedAt=Date.now();return dbPut('books',book).catch(()=>{})}
function savePage(p){let c;try{c=JSON.parse(JSON.stringify(p,(k,v)=>k[0]==='_'?undefined:v))}catch(e){console.error('save',e);return Promise.resolve()}return dbPut('pages',c).catch(e=>console.error('save page',e))}

/* routing */
document.querySelectorAll('#steps button').forEach(b=>b.onclick=()=>go(b.dataset.v));
function go(v){if(v!=='load'&&!book){toast(t('drop_big'));return}view=v;
  for(const s of['load','run','review','export'])$('v-'+s).classList.toggle('hide',s!==v);
  document.querySelectorAll('#steps button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));render();window.scrollTo(0,0)}
function render(){$('bookname').textContent=book?book.name:'';
  if(view==='load')renderLoad();else if(view==='run')renderRun();else if(view==='review')renderReview();else renderExport()}

/* ================= LOAD ================= */
const drop=$('drop');
['dragenter','dragover'].forEach(e=>drop.addEventListener(e,ev=>{ev.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(e=>drop.addEventListener(e,ev=>{ev.preventDefault();drop.classList.remove('over')}));
drop.addEventListener('drop',ev=>{const f=ev.dataTransfer.files[0];if(f)openFile(f)});
$('file').onchange=e=>{const f=e.target.files[0];if(f)openFile(f);e.target.value=''};
$('thr').oninput=()=>{$('thrv').textContent=$('thr').value+'%';if(book){book.thr=+$('thr').value;saveBook()}};
for(const id of['usetext','useeng','budget','tier','clean','dewarp','figs','layout','autoup','play'])$(id).onchange=()=>{if(!book)return;book.play=$('play').checked;book.autoUp=$('autoup').checked;book.figs=$('figs').checked;book.layout=$('layout').checked;book.clean=$('clean').checked;book.dewarp=$('dewarp').checked;book.useText=$('usetext').checked;book.eng=$('useeng').checked;book.cap=Math.max(0,Math.round(+$('budget').value||0));if(book.paused&&book.paused.why==='cap')delete book.paused;book.tier=$('tier').value;saveBook()};
const readNiqUI=()=>{if(!book)return;book.niq=document.querySelector('input[name=niq]:checked').value;book.dropNiq=$('dropniq').checked;saveBook();syncNiqUI()};
$('niqsel').onchange=readNiqUI;$('dropniq').onchange=readNiqUI;
$('csel').onchange=()=>{if(!book)return;const cm=document.querySelector('input[name=cm]:checked');book.claudeAll=!!cm&&cm.value==='all';saveBook();syncNiqUI()};
function syncNiqUI(){niqCfg();const forced=book.niq==='full'&&!book.dropNiq;const mix=document.querySelector('input[name=cm][value=mix]');mix.disabled=forced;mix.closest('label').style.opacity=forced?.45:1;
  document.querySelector(`input[name=cm][value=${forced||book.claudeAll?'all':'mix'}]`).checked=true;
  $('c_mix_d').textContent=t(book.dropNiq?'c_mix_drop':'c_mix_'+book.niq);$('cnote').textContent=forced?t('c_forced'):''}

async function renderLoad(){
  const all=(await dbAll('books').catch(()=>[]))||[];all.sort((a,b)=>b.updatedAt-a.updatedAt);
  $('libwrap').classList.toggle('hide',!all.length);const lib=$('lib');lib.textContent='';
  for(const b of all){const r=document.createElement('div');r.className='row';
    const nm=document.createElement('span');nm.className='nm';nm.textContent=b.title||b.name;nm.dir='auto';
    const info=document.createElement('span');info.className='sm mute';info.textContent=t('b_pages',{a:fmt(b.doneCount||0),b:fmt(b.pageCount)});
    const o=document.createElement('button');o.textContent=t('resume');o.onclick=()=>openSaved(b.id);
    const d=document.createElement('button');d.textContent=t('del');d.onclick=async()=>{if(!await confirmBox(t('del_q')))return;await deleteBook(b.id);if(book&&book.id===b.id){book=null;pdf=null;pages=[];$('setup').classList.add('hide')}renderLoad()};
    r.append(nm,info);if(b.paused&&b.paused.why!=='cap'){const c=document.createElement('span');c.className='chip red';c.textContent=t('p_paused');r.append(c)}r.append(o,d);lib.append(r)}
  if(book){$('setup').classList.remove('hide');syncSetup()}}
function syncSetup(){$('play').checked=!!book.play;$('parok').textContent=book.parOK?t('par_ok',{n:book.parOK}):'';$('par').value=String(Math.max(1,Math.min(8,+book.par||2)));$('thr').value=book.thr;$('thrv').textContent=book.thr+'%';$('usetext').checked=book.useText;$('clean').checked=book.clean!==false;$('figs').checked=book.figs!==false;$('layout').checked=book.layout!==false;$('autoup').checked=book.autoUp!==false;$('dewarp').checked=book.dewarp!==false;$('useeng').checked=book.eng;$('budget').value=book.cap||0;$('tier').value=book.tier;
  niqCfg();const r=document.querySelector(`input[name=niq][value=${book.niq}]`);if(r)r.checked=true;$('dropniq').checked=!!book.dropNiq;syncNiqUI();
  const done=pages.filter(p=>p.status==='done').length;$('start').textContent=done?t('resume_run'):t('start');
  $('pgsum').textContent=`${fmt(book.pageCount)} · ${fmt(pages.filter(p=>p.skip).length)} ✕`}
async function deleteBook(id){const b=await dbGet('books',id);if(!b)return;await dbDel('books',id);await dbDel('pdfs',id);
  for(let i=0;i<b.pageCount;i++){await dbDel('pages',[id,i]).catch(()=>{});await dbDel('imgs',id+':'+i).catch(()=>{});await dbDel('imgs',id+':src:'+i).catch(()=>{})}await dbDel('imgs',id+':cover').catch(()=>{})}

async function openFile(f){
  if(!/pdf$/i.test(f.type)&&!/\.pdf$/i.test(f.name)){toast(t('not_pdf'));return}
  const id=(f.name+'|'+f.size).replace(/[^\w֐-׿.|-]/g,'_');
  const ex=await dbGet('books',id).catch(()=>null);
  if(ex){return openSaved(id,f)}
  const buf=await f.arrayBuffer();
  try{pdf=await PDFJS.getDocument({data:buf.slice(0)}).promise}catch(e){toast(t('not_pdf'));return}
  book={id,name:f.name,title:f.name.replace(/\.pdf$/i,''),author:'',pageCount:pdf.numPages,mode:'none',niq:'none',dropNiq:false,claudeAll:false,useText:true,clean:true,eng:false,thr:70,cap:0,tier:'default',
    used:0,batches:0,learned:{},learnedHits:0,coverPage:0,chapEdits:{},lang:'he',embedFont:true,doneCount:0,createdAt:Date.now(),updatedAt:Date.now()};
  try{const meta=await pdf.getMetadata();if(meta&&meta.info){if(meta.info.Title&&HEB.test(meta.info.Title)||meta.info.Title&&meta.info.Title.length>2)book.title=meta.info.Title;if(meta.info.Author)book.author=meta.info.Author}}catch(e){}
  pages=[];for(let i=0;i<pdf.numPages;i++)pages.push({bookId:id,idx:i,status:'todo',skip:false,hasText:null,blocks:[]});
  try{await dbPut('pdfs',new Blob([buf],{type:'application/pdf'}),id)}catch(e){memOK=false}
  await saveBook();for(const p of pages)await savePage(p);
  setupThumbs();go('load')}
async function openSaved(id,file){
  book=await dbGet('books',id);let blob=await dbGet('pdfs',id).catch(()=>null);
  if(!blob&&file)blob=file;
  if(blob){try{pdf=await PDFJS.getDocument({data:await blob.arrayBuffer()}).promise}catch(e){pdf=null}}else pdf=null;
  const got=(await dbAll('pages',IDBKeyRange.bound([id,0],[id,Infinity])).catch(()=>[]))||[];const byI=new Map(got.map(p=>[p.idx,p]));
  pages=[];for(let i=0;i<book.pageCount;i++)pages.push(byI.get(i)||{bookId:id,idx:i,status:'todo',skip:false,blocks:[]});
  for(const p of pages)if(p.status==='done'&&p.figs&&p.figs.length&&!p.blocks.some(b=>b.k==='fig')){placeFigs(p);await savePage(p)} // pages read before this fix lost their pictures
  rebuildFreq();hfRepeat._n=-1;await redoQuotes();setupThumbs();const done=pages.some(p=>p.status==='done');go(done?'review':'load')}
async function redoQuotes(){if(!book||book.qRule>=2)return;let n=0; // quotes found by the older, looser rule: keep only those the stricter rule still finds; the ones you set yourself stay
  for(const p of pages){if(p.status!=='done'||!p.lines||!p.blocks.some(b=>b.k==='bq'&&b.auto&&!b.user))continue;
    try{const L=p.lines.map(l=>Object.assign({},l,{words:(l.words||[]).map(w=>Object.assign({},w))}));structure(L,p.w,p.h,{layout:true,figs:p.figs});
      const keep=new Set(L.filter(l=>l.lk==='bq').map(l=>Math.round(l.b[1])));let ch=false;
      for(const b of p.blocks)if(b.k==='bq'&&b.auto&&!b.user&&b.y!=null&&!keep.has(Math.round(b.y))){b.k='p';b.auto=false;b.wasBq=true;n++;ch=true}
      if(ch)await savePage(p)}catch(e){}}
  book.qRule=2;await saveBook();if(n)setTimeout(()=>toast(t('q_redo',{n:fmt(n)})),800)}

let thumbObs;
function setupThumbs(){const box=$('thumbs');box.textContent='';if(thumbObs)thumbObs.disconnect();
  thumbObs=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){thumbObs.unobserve(e.target);drawThumb(e.target)}},{root:box,rootMargin:'200px'});
  pages.forEach(p=>{const d=document.createElement('div');d.className='th'+(p.skip?' skip':'');d.dataset.i=p.idx;
    const no=document.createElement('span');no.className='no';no.textContent=p.idx+1;d.append(no);
    const mg=document.createElement('button');mg.className='mag';mg.textContent='⤢';mg.title=t('enlarge');mg.setAttribute('aria-label',t('enlarge')+' '+(p.idx+1));mg.onclick=e=>{e.stopPropagation();lbOpenPdf(p.idx)};d.append(mg);
    d.onclick=()=>{p.skip=!p.skip;d.classList.toggle('skip',p.skip);savePage(p);syncSetup()};box.append(d);thumbObs.observe(d)});
  detectText()}
async function drawThumb(el){if(!pdf)return;const p=pages[+el.dataset.i];if(p.rep){try{const {c}=await renderPage(p.idx,Math.max(180,(+$('tsize').value||180)));el.prepend(c);tagThumb(el)}catch(e){}return}try{const pg=await pdf.getPage(p.idx+1);const vp=pg.getViewport({scale:1});const s=Math.max(180,(+$('tsize').value||92)*1.45*(window.devicePixelRatio||1))/vp.height;const v2=pg.getViewport({scale:s});
  const c=document.createElement('canvas');c.width=v2.width;c.height=v2.height;await pg.render({canvasContext:c.getContext('2d'),viewport:v2}).promise;el.prepend(c);tagThumb(el,p)}catch(e){}}
function tagThumb(el,p){if(p.hasText==null)return;let g=el.querySelector('.tag');if(!g){g=document.createElement('span');el.append(g)}g.className='tag'+(p.hasText?'':' scan');g.textContent=p.hasText?t('p_text'):t('p_scan')}
async function detectText(){if(!pdf)return;const myPdf=pdf;for(const p of pages){if(myPdf!==pdf)return;if(p.hasText!=null)continue;
  try{const pg=await pdf.getPage(p.idx+1);const tc=await pg.getTextContent();p.hasText=usableText(tc.items.map(i=>i.str).join(''))}catch(e){p.hasText=false}
  const el=document.querySelector(`.th[data-i="${p.idx}"]`);if(el)tagThumb(el,p)}}
function usableText(s){const ns=s.replace(/\s/g,'');if(ns.length<30)return false;const letters=(ns.match(/[א-תA-Za-z]/g)||[]).length;const bad=(ns.match(/[\uFFFD-]/g)||[]).length;return letters/ns.length>0.55&&bad/ns.length<0.05}
$('start').onclick=()=>{go('run');startRun()};
try{const v=localStorage.getItem('p2e_tsize');if(v)$('tsize').value=v}catch(e){}
const applyTsize=()=>{$('thumbs').style.setProperty('--tw',$('tsize').value+'px')};applyTsize();
let tsT;$('tsize').oninput=()=>{applyTsize();try{localStorage.setItem('p2e_tsize',$('tsize').value)}catch(e){}clearTimeout(tsT);tsT=setTimeout(()=>{
  document.querySelectorAll('.th canvas').forEach(c=>{if(c.height<(+$('tsize').value)*1.4){const el=c.parentElement;c.remove();drawThumb(el)}})},350)};

/* ================= ENGINE ================= */
let sched=null, schedLangs='', cvWarned=false;
async function getScheduler(){const langs=book.eng?'heb+eng':'heb';if(sched&&schedLangs===langs)return sched;
  if(sched){await sched.terminate();sched=null}
  log(t('loading_engine'));
  const base=new URL('lib/',location.href).href;
  const data={};for(const l of langs.split('+')){const r=await fetch(base+'lang/'+l+'.traineddata.b64.txt');if(!r.ok)throw new Error('lang '+l+' '+r.status);const bin=atob((await r.text()).trim());const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);data[l]=u}
  const n=Math.max(1,Math.min(3,Math.floor((navigator.hardwareConcurrency||2)/2)));
  const s=Tesseract.createScheduler();
  for(let i=0;i<n;i++){const w=await Tesseract.createWorker(langs.split('+').map(c=>({code:c,data:data[c].slice()})),1,{workerPath:base+'worker.min.js',corePath:base+'core/',workerBlobURL:false,cacheMethod:'none',gzip:true});
    await w.setParameters({preserve_interword_spaces:'1'});s.addWorker(w)}
  sched=s;schedLangs=langs;return s}
const OCR_W=2000, STORE_W=1500;
// a page you replaced is drawn from the image you gave instead of the PDF
const repCache=new Map();
async function repBlob(idx){const k=book.id+':src:'+idx;if(repCache.has(k))return repCache.get(k);const b=await dbGet('imgs',k).catch(()=>null);if(b)repCache.set(k,b);return b}
async function renderPage(idx,width){const P=pages[idx];if(P&&P.rep){const b=await repBlob(idx);if(b){const bm=await createImageBitmap(b);const sc=Math.min(5,width/bm.width);
    const c=document.createElement('canvas');c.width=Math.round(bm.width*sc);c.height=Math.round(bm.height*sc);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(bm,0,0,c.width,c.height);bm.close&&bm.close();
    return{c,pg:null,vp:{width:c.width,height:c.height,scale:sc}}}}
  const pg=await pdf.getPage(idx+1);const v1=pg.getViewport({scale:1});const sc=Math.min(5,width/v1.width);const vp=pg.getViewport({scale:sc});
  const c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:g,viewport:vp}).promise;return{c,pg,vp}}
function enhance(c){const g=c.getContext('2d');const im=g.getImageData(0,0,c.width,c.height);const d=im.data;const hist=new Uint32Array(256);
  for(let i=0;i<d.length;i+=4){const y=(d[i]*299+d[i+1]*587+d[i+2]*114)/1000|0;d[i]=y;hist[y]++}
  const tot=d.length/4;let a=0,lo=0,hi=255;for(let i=0;i<256;i++){a+=hist[i];if(a>tot*.01){lo=i;break}}a=0;for(let i=255;i>=0;i--){a+=hist[i];if(a>tot*.02){hi=i;break}}
  if(hi<=lo+20){g.putImageData(im,0,0);return}
  const k=255/(hi-lo);for(let i=0;i<d.length;i+=4){let y=(d[i]-lo)*k;y=y<0?0:y>255?255:y;d[i]=d[i+1]=d[i+2]=y}g.putImageData(im,0,0)}
function scaled(c,w){const s=w/c.width;if(s>=1)return c;const o=document.createElement('canvas');o.width=w;o.height=Math.round(c.height*s);o.getContext('2d').drawImage(c,0,0,o.width,o.height);return o}
const toBlob=(c,q=.82)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));

/* ---------- scan cleanup (OpenCV): deskew + even lighting + contrast ---------- */
let cvP=null;
function loadCV(){if(cvP)return cvP;cvP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='lib/opencv.js';sc.async=true;
  sc.onload=async()=>{const t0=Date.now();while(!(window.cv&&window.cv.Mat&&window.cv.warpAffine)){if(Date.now()-t0>60000){rej(new Error('OpenCV timeout'));return}await sleep(50)}res({cv:window.cv})};
  sc.onerror=()=>rej(new Error('OpenCV failed to load'));document.head.append(sc)});return cvP}
function skewAngle(cv,gray){ // projection-profile search on a small binarized copy
  const sm=new cv.Mat(),bin=new cv.Mat(),rot=new cv.Mat(),prof=new cv.Mat();
  try{const sc=Math.min(1,900/gray.cols);cv.resize(gray,sm,new cv.Size(Math.round(gray.cols*sc),Math.round(gray.rows*sc)),0,0,cv.INTER_AREA);
    cv.adaptiveThreshold(sm,bin,255,cv.ADAPTIVE_THRESH_MEAN_C,cv.THRESH_BINARY_INV,31,15);
    const ink=cv.countNonZero(bin)/(bin.rows*bin.cols);if(ink<0.005||ink>0.5)return 0; // blank or photo page
    const c=new cv.Point(bin.cols/2,bin.rows/2);
    const score=a=>{const M=cv.getRotationMatrix2D(c,a,1);cv.warpAffine(bin,rot,M,new cv.Size(bin.cols,bin.rows),cv.INTER_NEAREST,cv.BORDER_CONSTANT,new cv.Scalar(0));M.delete();
      cv.reduce(rot,prof,1,cv.REDUCE_SUM,cv.CV_32F);const d=prof.data32F;let sc2=0;for(let i=1;i<d.length;i++){const x=d[i]-d[i-1];sc2+=x*x}return sc2};
    let best=0,bs=score(0);for(let a=-10;a<=10;a+=.5){if(!a)continue;const v=score(a);if(v>bs){bs=v;best=a}}
    let fine=best;for(let a=best-.5;a<=best+.5;a+=.05){const v=score(a);if(v>bs){bs=v;fine=a}}
    return Math.abs(fine)<.08?0:Math.round(fine*100)/100}
  finally{sm.delete();bin.delete();rot.delete();prof.delete()}}
function polyfit(xs,ys,deg){const n=deg+1;const A=Array.from({length:n},()=>new Float64Array(n+1));
  for(let i=0;i<xs.length;i++){const p=[1];for(let k=1;k<n;k++)p.push(p[k-1]*xs[i]);for(let r=0;r<n;r++){for(let c=0;c<n;c++)A[r][c]+=p[r]*p[c];A[r][n]+=p[r]*ys[i]}}
  for(let r=0;r<n;r++)A[r][r]+=1e-6;
  for(let c=0;c<n;c++){let piv=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[piv][c]))piv=r;[A[c],A[piv]]=[A[piv],A[c]];const d=A[c][c]||1e-12;for(let k=c;k<=n;k++)A[c][k]/=d;
    for(let r=0;r<n;r++)if(r!==c){const f=A[r][c];for(let k=c;k<=n;k++)A[r][k]-=f*A[c][k]}}
  const co=A.map(r=>r[n]);return x=>{let v=0,p=1;for(const c of co){v+=c*p;p*=x}return v}}
function dewarpField(cv,gray){ // returns {dy:Float32Array(gw*gh),gw,gh,max} on an analysis grid, or null when the page is flat
  const AW=1200;const f=Math.min(1,AW/gray.cols);const W=Math.round(gray.cols*f),H=Math.round(gray.rows*f);
  const sm=new cv.Mat(),bin=new cv.Mat(),dil=new cv.Mat(),cs=new cv.MatVector(),hi=new cv.Mat();
  try{cv.resize(gray,sm,new cv.Size(W,H),0,0,cv.INTER_AREA);cv.adaptiveThreshold(sm,bin,255,cv.ADAPTIVE_THRESH_MEAN_C,cv.THRESH_BINARY_INV,31,15);
    const k=cv.getStructuringElement(cv.MORPH_RECT,new cv.Size(Math.round(W/45),1));cv.dilate(bin,dil,k);k.delete();
    cv.findContours(dil,cs,hi,cv.RETR_EXTERNAL,cv.CHAIN_APPROX_SIMPLE);
    const rects=[];for(let i=0;i<cs.size();i++){const r=cv.boundingRect(cs.get(i));if(r.width>W*.3&&r.height>4)rects.push({i,r})}
    if(rects.length<5)return null;const mh=median(rects.map(o=>o.r.height));
    const lines=[];
    for(const {i,r} of rects){if(r.height>mh*1.7)continue;const m=cv.Mat.zeros(r.height,r.width,cv.CV_8U);
      cv.drawContours(m,cs,i,new cv.Scalar(255),-1,cv.LINE_8,hi,0,new cv.Point(-r.x,-r.y));
      const xs=[],ys=[];const step=Math.max(4,Math.round(W/150));
      for(let x=2;x<r.width-2;x+=step){let top=-1,bot=-1;for(let y=0;y<r.height;y++){if(m.data[y*r.width+x]){if(top<0)top=y;bot=y}}if(top>=0&&bot-top>mh*.35){xs.push((r.x+x)/W*2-1);ys.push(r.y+(top+bot)/2)}}
      m.delete();if(xs.length<12)continue;
      const fn=polyfit(xs,ys,3);const x0=xs[0],x1=xs[xs.length-1];let mean=0;const N=24;for(let j=0;j<=N;j++)mean+=fn(x0+(x1-x0)*j/N);mean/=N+1;
      let dev=0;for(let j=0;j<=20;j++)dev=Math.max(dev,Math.abs(fn(x0+(x1-x0)*j/20)-mean));
      if(mean<H*.03||mean>H*.97)continue;lines.push({fn,x0,x1,y0:mean,dev})}
    if(lines.length<5)return null;
    const p70=pct(lines.map(L=>L.dev),.7);if(p70<Math.max(3,mh*.15))return null; // page is flat enough
    for(let q=lines.length-1;q>=0;q--)if(lines[q].dev>p70*2.5)lines.splice(q,1);
    if(lines.length<5)return null;lines.sort((a,b)=>a.y0-b.y0);
    const gw=48,gh=64;const dy=new Float32Array(gw*gh);let mx=0;
    for(let gx=0;gx<gw;gx++){const xn=gx/(gw-1)*2-1;
      const ds=lines.map(L=>{const xc=Math.max(L.x0,Math.min(L.x1,xn));return{y:L.y0,d:L.fn(xc)-L.y0}});
      for(let gy=0;gy<gh;gy++){const y=gy/(gh-1)*H;let d;
        if(y<=ds[0].y)d=ds[0].d;else if(y>=ds[ds.length-1].y)d=ds[ds.length-1].d;else{let j=1;while(ds[j].y<y)j++;const a=ds[j-1],b=ds[j];const t2=(y-a.y)/(b.y-a.y);d=a.d+(b.d-a.d)*t2}
        dy[gy*gw+gx]=d/f;mx=Math.max(mx,Math.abs(d))}}
    // smooth over neighbouring lines to damp single-line errors
    const sm2=new Float32Array(dy.length);for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){let a=0,n=0;for(let yy=Math.max(0,gy-2);yy<=Math.min(gh-1,gy+2);yy++)for(let xx=Math.max(0,gx-1);xx<=Math.min(gw-1,gx+1);xx++){a+=dy[yy*gw+xx];n++}sm2[gy*gw+gx]=a/n}
    return {dy:sm2,gw,gh,max:mx/f}}
  finally{sm.delete();bin.delete();dil.delete();cs.delete();hi.delete()}}
function applyDewarp(cv,src,field,fill){const {dy,gw,gh}=field;const small=cv.matFromArray(gh,gw,cv.CV_32F,Array.from(dy));const big=new cv.Mat();
  cv.resize(small,big,new cv.Size(src.cols,src.rows),0,0,cv.INTER_CUBIC);small.delete();
  const mx=new cv.Mat(src.rows,src.cols,cv.CV_32F),my=new cv.Mat(src.rows,src.cols,cv.CV_32F);const X=mx.data32F,Y=my.data32F,B=big.data32F;const C=src.cols;
  for(let y=0;y<src.rows;y++){const o=y*C;for(let x=0;x<C;x++){X[o+x]=x;Y[o+x]=y+B[o+x]}}
  const out=new cv.Mat();cv.remap(src,out,mx,my,cv.INTER_LINEAR,cv.BORDER_CONSTANT,fill);big.delete();mx.delete();my.delete();return out}
function marginField(cv,gray){ // straighten the text block's left and right edges (perspective / bowed margins)
  const AW=1200;const f=Math.min(1,AW/gray.cols);const W=Math.round(gray.cols*f),H=Math.round(gray.rows*f);
  const sm=new cv.Mat(),bin=new cv.Mat(),dil=new cv.Mat(),cs=new cv.MatVector(),hi=new cv.Mat();
  try{cv.resize(gray,sm,new cv.Size(W,H),0,0,cv.INTER_AREA);cv.adaptiveThreshold(sm,bin,255,cv.ADAPTIVE_THRESH_MEAN_C,cv.THRESH_BINARY_INV,31,15);
    const k=cv.getStructuringElement(cv.MORPH_RECT,new cv.Size(Math.round(W/60),1));cv.dilate(bin,dil,k);k.delete();
    cv.findContours(dil,cs,hi,cv.RETR_EXTERNAL,cv.CHAIN_APPROX_SIMPLE);
    let rs=[];for(let i=0;i<cs.size();i++){const r=cv.boundingRect(cs.get(i));if(r.width>W*.35&&r.height>4)rs.push(r)}
    if(rs.length<8)return null;const mh=median(rs.map(r=>r.height));rs=rs.filter(r=>r.height<mh*1.8&&r.y>H*.04&&r.y+r.height<H*.96);
    if(rs.length<8)return null;
    const yn=y=>y/H*2-1;
    // one-sided robust fit: 'lo' edge may only be pushed inward (to larger x) by short/indented lines, 'hi' edge only to smaller x
    const fitEdge=(pts,side)=>{let P=pts.slice();let fn=null;const tol=mh*.6;
      for(let it=0;it<4;it++){if(P.length<6)return null;fn=polyfit(P.map(p=>yn(p[0])),P.map(p=>p[1]),2);
        const keep=P.filter(p=>{const d=p[1]-fn(yn(p[0]));return side==='lo'?d<tol:d>-tol});if(keep.length===P.length)break;P=keep}
      return P.length>=6?{fn,n:P.length}:null};
    const L=fitEdge(rs.map(r=>[r.y+r.height/2,r.x]),'lo'),R=fitEdge(rs.map(r=>[r.y+r.height/2,r.x+r.width]),'hi');
    if(!L||!R)return null;
    const y0=Math.min(...rs.map(r=>r.y)),y1=Math.max(...rs.map(r=>r.y+r.height));
    const xs=[];for(let j=0;j<=20;j++){const y=y0+(y1-y0)*j/20;xs.push([L.fn(yn(y)),R.fn(yn(y))])}
    const XL=median(xs.map(a=>a[0])),XR=median(xs.map(a=>a[1]));
    const dev=Math.max(...xs.map(a=>Math.max(Math.abs(a[0]-XL),Math.abs(a[1]-XR))));
    if(dev<Math.max(4,mh*.3))return null;
    if(xs.some(a=>a[1]-a[0]<(XR-XL)*.7||a[1]-a[0]>(XR-XL)*1.4))return null; // implausible: leave the page alone
    const clampY=y=>Math.max(y0,Math.min(y1,y));
    return{xl:y=>L.fn(yn(clampY(y*f)))/f,xr:y=>R.fn(yn(clampY(y*f)))/f,XL:XL/f,XR:XR/f,max:dev/f}}
  finally{sm.delete();bin.delete();dil.delete();cs.delete();hi.delete()}}
function applyMargins(cv,src,m,fill){const mx=new cv.Mat(src.rows,src.cols,cv.CV_32F),my=new cv.Mat(src.rows,src.cols,cv.CV_32F);const X=mx.data32F,Y=my.data32F,C=src.cols;const tw=m.XR-m.XL;
  for(let y=0;y<src.rows;y++){const a=m.xl(y),b=m.xr(y),s=(b-a)/tw,o=y*C;for(let x=0;x<C;x++){X[o+x]=a+(x-m.XL)*s;Y[o+x]=y}}
  const out=new cv.Mat();cv.remap(src,out,mx,my,cv.INTER_LINEAR,cv.BORDER_CONSTANT,fill);mx.delete();my.delete();return out}
/* ---------- niqqud detector: finds words that carry vowel marks in the image ---------- */
async function markNiqqud(ocrC,lines,k){const {cv}=await loadCV();const src=cv.imread(ocrC),g=new cv.Mat(),bin=new cv.Mat(),lab=new cv.Mat(),st=new cv.Mat(),cen=new cv.Mat();let n=0;
  try{cv.cvtColor(src,g,cv.COLOR_RGBA2GRAY);cv.threshold(g,bin,0,255,cv.THRESH_BINARY_INV+cv.THRESH_OTSU);
    const nc=cv.connectedComponentsWithStats(bin,lab,st,cen,8,cv.CV_32S);const S=st.data32S;const comps=[];
    for(let i=1;i<nc;i++){const o=i*5;comps.push([S[o],S[o+1],S[o+2],S[o+3],S[o+4]])} // x,y,w,h,area
    const W=bin.cols,B=bin.data;
    for(const l of lines){if(!HEB.test(l.t))continue;const x0=Math.max(0,Math.round(l.b[0]/k)),x1=Math.min(W-1,Math.round(l.b[2]/k)),y0=Math.max(0,Math.round(l.b[1]/k)),y1=Math.min(bin.rows-1,Math.round(l.b[3]/k));
      if(y1-y0<6||x1-x0<10)continue;const rows=[];let mx=0;for(let y=y0;y<=y1;y++){let c=0;const o=y*W;for(let x=x0;x<=x1;x++)if(B[o+x])c++;rows.push(c);if(c>mx)mx=c}
      // x-height band = longest run of dense rows
      let bt=-1,bb=-1,cs=-1;for(let i=0;i<=rows.length;i++){const d=i<rows.length&&rows[i]>mx*.4;if(d&&cs<0)cs=i;if(!d&&cs>=0){if(i-1-cs>bb-bt){bt=cs;bb=i-1}cs=-1}}
      if(bt<0)continue;const top=y0+bt,base=y0+bb,xh=Math.max(6,base-top);
      const marks=[];
      for(const [cx,cy,cw,ch,ca] of comps){if(cx+cw<x0||cx>x1)continue;if(cy>base+xh*.9||cy+ch<top-xh*.7)continue;
        const big=Math.max(cw,ch);if(big>xh*.55||ch>xh*.32||ca<3)continue;
        if(cy>=base-xh*.08&&cy+ch<=base+xh*.85)marks.push(cx+cw/2);                       // below the letters: patah, kamatz, hirik, segol, tsere, shva, kubutz
        else if(cy+ch<=top+xh*.06&&big<xh*.22&&Math.max(cw,ch)/Math.max(1,Math.min(cw,ch))<1.7)marks.push(cx+cw/2)} // holam-like dot above
      for(const w of l.words){if(!w.b)continue;const a=w.b[0]/k,b2=w.b[2]/k;if(NIQ1.test(w.t)){w.nq=true;n++;continue}if(marks.some(x=>x>=a-1&&x<=b2+1)&&HEBL.test(w.t)){w.nq=true;n++}}}
  }finally{src.delete();g.delete();bin.delete();lab.delete();st.delete();cen.delete()}
  return n}
/* ---------- pictures: whatever large ink is left once the real text lines are blanked out ---------- */
const realText=l=>l.words.filter(w=>w.c>=60&&/\p{L}{2,}/u.test(w.t)).length>=2||(l.words.length===1&&l.words[0].c>=85&&/\p{L}{2,}/u.test(l.words[0].t));
function figGrower(D,W,H,lines,s){const TM=new Uint8Array(W*H);for(const l of lines||[]){if(!realText(l))continue;const pad=l.h*.3;for(let y=Math.max(0,Math.floor((l.b[1]-pad)*s));y<Math.min(H,Math.ceil((l.b[3]+pad)*s));y++)TM.fill(1,y*W+Math.max(0,Math.floor((l.b[0]-pad)*s)),y*W+Math.min(W,Math.ceil((l.b[2]+pad)*s)))}
  const hist=new Uint32Array(256);for(let i=0;i<D.length;i++)hist[D[i]]++;let acc=0,paper=255;for(let v=255;v>=0;v--){acc+=hist[v];if(acc>D.length*.35){paper=v;break}}const faint=paper-14;
    const inkRow=(y,x0,x1)=>{if(y<0||y>=H)return false;let n=0;for(let x=x0;x<x1;x++){const i=y*W+x;if(!TM[i]&&D[i]<faint)n++}return n>Math.max(2,(x1-x0)*.012)};
    const inkCol=(x,y0,y1)=>{if(x<0||x>=W)return false;let n=0;for(let y=y0;y<y1;y++){const i=y*W+x;if(!TM[i]&&D[i]<faint)n++}return n>Math.max(2,(y1-y0)*.012)};
    return r=>{let x0=r.x,y0=r.y,x1=r.x+r.width,y1=r.y+r.height;const mx=Math.round(r.width*.35),my=Math.round(r.height*.35);const ox0=x0,oy0=y0,ox1=x1,oy1=y1;let ch=true;
      while(ch){ch=false;for(const d of [1,2,3]){if(y0-d>=Math.max(0,oy0-my)&&inkRow(y0-d,x0,x1)){y0-=d;ch=true;break}}
        for(const d of [1,2,3]){if(y1+d<=Math.min(H-1,oy1+my)&&inkRow(y1+d-1,x0,x1)){y1+=d;ch=true;break}}
        for(const d of [1,2,3]){if(x0-d>=Math.max(0,ox0-mx)&&inkCol(x0-d,y0,y1)){x0-=d;ch=true;break}}
        for(const d of [1,2,3]){if(x1+d<=Math.min(W-1,ox1+mx)&&inkCol(x1+d-1,y0,y1)){x1+=d;ch=true;break}}}
      return {x:x0,y:y0,width:x1-x0,height:y1-y0}}}
async function growFig(p,bm,b){const f=Math.min(1,1000/bm.width);const W=Math.round(bm.width*f),H=Math.round(bm.height*f);const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(bm,0,0,W,H);
  const d=g.getImageData(0,0,W,H).data,D=new Uint8Array(W*H);for(let i=0;i<W*H;i++)D[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)|0;
  const r=figGrower(D,W,H,p.lines,f)({x:Math.round(b[0]*f),y:Math.round(b[1]*f),width:Math.round((b[2]-b[0])*f),height:Math.round((b[3]-b[1])*f)});const pd=W*.015;
  return [Math.max(0,r.x-pd)/f,Math.max(0,r.y-pd)/f,Math.min(W,r.x+r.width+pd)/f,Math.min(H,r.y+r.height+pd)/f]}
async function findFigures(canvas,lines,k){const {cv}=await loadCV();const src=cv.imread(canvas),g=new cv.Mat(),sm=new cv.Mat(),bin=new cv.Mat(),cl=new cv.Mat(),cs=new cv.MatVector(),hi=new cv.Mat();
  try{cv.cvtColor(src,g,cv.COLOR_RGBA2GRAY);const f=Math.min(1,1000/g.cols);const W=Math.round(g.cols*f),H=Math.round(g.rows*f);
    cv.resize(g,sm,new cv.Size(W,H),0,0,cv.INTER_AREA);cv.adaptiveThreshold(sm,bin,255,cv.ADAPTIVE_THRESH_MEAN_C,cv.THRESH_BINARY_INV,25,12);
    // also count flat dark/grey areas (photos) that adaptive thresholding leaves hollow
    {const d=sm.data,b=bin.data;for(let i=0;i<d.length;i++)if(d[i]<150)b[i]=255}
    const s=f/k;
    for(const l of lines){if(!realText(l))continue;const pad=l.h*.3;cv.rectangle(bin,new cv.Point(Math.max(0,(l.b[0]-pad)*s),Math.max(0,(l.b[1]-pad)*s)),new cv.Point(Math.min(W-1,(l.b[2]+pad)*s),Math.min(H-1,(l.b[3]+pad)*s)),new cv.Scalar(0),-1)}
    const ks=Math.max(5,Math.round(W*.02));const kk=cv.getStructuringElement(cv.MORPH_RECT,new cv.Size(ks,ks));cv.morphologyEx(bin,cl,cv.MORPH_CLOSE,kk);kk.delete();
    cv.findContours(cl,cs,hi,cv.RETR_EXTERNAL,cv.CHAIN_APPROX_SIMPLE);const out=[];
    // shaded drawings fade out into the paper: grow each box while the next rows/columns still hold faint ink that isn't text
    const grow=figGrower(sm.data,W,H,lines,s);
    
    for(let i=0;i<cs.size();i++){const r=cv.boundingRect(cs.get(i));const a=r.width*r.height/(W*H);
      if(a<.02||r.width<W*.08||r.height<H*.04)continue;if(r.width/r.height>8||r.height/r.width>8)continue;
      const edgeX=r.x<W*.03||r.x+r.width>W*.97,edgeY=r.y<H*.03||r.y+r.height>H*.97;if((edgeX&&r.width<W*.15)||(edgeY&&r.height<H*.08))continue; // scan edges and shadows
      if(a>.85)continue;const roi=bin.roi(r);const ink=cv.countNonZero(roi)/(r.width*r.height);roi.delete();if(ink<.04)continue;
      const g2=grow(r);const pd=W*.015;out.push({g:1,b:[Math.max(0,g2.x-pd)/s,Math.max(0,g2.y-pd)/s,Math.min(W,g2.x+g2.width+pd)/s,Math.min(H,g2.y+g2.height+pd)/s]})}
    // merge overlapping boxes
    for(let i=0;i<out.length;i++)for(let j=out.length-1;j>i;j--){const A=out[i].b,B=out[j].b;if(A[0]<B[2]&&B[0]<A[2]&&A[1]<B[3]&&B[1]<A[3]){out[i].b=[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[2],B[2]),Math.max(A[3],B[3])];out.splice(j,1)}}
    return out}
  finally{src.delete();g.delete();sm.delete();bin.delete();cl.delete();cs.delete();hi.delete()}}
function placeFigs(p){if(!p.figs||!p.figs.length)return;for(const F of p.figs){const blk={k:'fig',toks:[],b:F.b,y:F.b[1],grown:F.g};let at=p.blocks.length;
    for(let i=0;i<p.blocks.length;i++){const B=p.blocks[i];if(B.k==='hf'&&i===0)continue;if(B.y!=null&&B.y>F.b[1]&&!(B.k==='hf'&&B.y<p.h*.1)){at=i;break}}
    // keep footnotes at the bottom
    while(at>0&&p.blocks[at-1]&&p.blocks[at-1].k==='fn'&&F.b[1]<p.blocks[at-1].y)at--;
    p.blocks.splice(at,0,blk)}}
async function letterSize(canvas){ // median height of letter-like blobs on a page, in pixels of this canvas
  const {cv}=await loadCV();const src=cv.imread(canvas),g=new cv.Mat(),bin=new cv.Mat(),lab=new cv.Mat(),st=new cv.Mat(),cen=new cv.Mat();
  try{cv.cvtColor(src,g,cv.COLOR_RGBA2GRAY);cv.adaptiveThreshold(g,bin,255,cv.ADAPTIVE_THRESH_MEAN_C,cv.THRESH_BINARY_INV,41,15);
    const n=cv.connectedComponentsWithStats(bin,lab,st,cen,8,cv.CV_32S);const S=st.data32S;const hs=[];const W=bin.cols;
    for(let i=1;i<n;i++){const o=i*5,w=S[o+2],h=S[o+3],a=S[o+4];if(h<6||h>W*.08||w>h*3||w<2||a<h*w*.12)continue;hs.push(h)}
    if(hs.length<200)return 0;const hist=new Array(260).fill(0);for(const h of hs)if(h<258){hist[h]++;hist[h+1]+=.5;hist[h-1]+=.5}let best=0;for(let h=8;h<258;h++)if(hist[h]>hist[best])best=h;return best}
  finally{src.delete();g.delete();bin.delete();lab.delete();st.delete();cen.delete()}}
async function cleanScan(canvas){const {cv}=await loadCV();const src=cv.imread(canvas);const gray=new cv.Mat();const out={angle:0};
  const mats=[src,gray];const mk=()=>{const m=new cv.Mat();mats.push(m);return m};
  try{cv.cvtColor(src,gray,cv.COLOR_RGBA2GRAY);
    const ang=skewAngle(cv,gray);out.angle=ang;
    let col=src,g=gray;
    if(ang){const M=cv.getRotationMatrix2D(new cv.Point(src.cols/2,src.rows/2),ang,1);const c2=mk(),g2=mk();const sz=new cv.Size(src.cols,src.rows);
      cv.warpAffine(src,c2,M,sz,cv.INTER_CUBIC,cv.BORDER_CONSTANT,new cv.Scalar(255,255,255,255));cv.warpAffine(gray,g2,M,sz,cv.INTER_CUBIC,cv.BORDER_CONSTANT,new cv.Scalar(255));M.delete();col=c2;g=g2}
    if(book.dewarp!==false){const fld=dewarpField(cv,g);if(fld){const c3=applyDewarp(cv,col,fld,new cv.Scalar(255,255,255,255)),g3=applyDewarp(cv,g,fld,new cv.Scalar(255));mats.push(c3,g3);col=c3;g=g3;out.warp=Math.round(fld.max)}
      const mf=marginField(cv,g);if(mf){const c4=applyMargins(cv,col,mf,new cv.Scalar(255,255,255,255)),g4=applyMargins(cv,g,mf,new cv.Scalar(255));mats.push(c4,g4);col=c4;g=g4;out.warp=Math.max(out.warp||0,Math.round(mf.max));out.cols=Math.round(mf.max)}}
    // already-clean scans (black text on white, like 1-bit 600 dpi) skip the lighting fix: it can only hurt them
    let mid=0;{const d=g.data;const step=Math.max(1,Math.floor(d.length/400000));let n=0;for(let q=0;q<d.length;q+=step){n++;if(d[q]>40&&d[q]<215)mid++}mid/=n}
    out.mid=mid;out.cleanSrc=mid<0.03;let norm=g;
    if(!out.cleanSrc){
    // even out lighting: estimate the paper background with a large closing on a small copy, then divide it out
    const sm=mk(),bg=mk(),bgBig=mk();norm=mk();const f=Math.min(1,600/g.cols);
    cv.resize(g,sm,new cv.Size(Math.round(g.cols*f),Math.round(g.rows*f)),0,0,cv.INTER_AREA);
    const k=cv.getStructuringElement(cv.MORPH_RECT,new cv.Size(15,15));cv.morphologyEx(sm,bg,cv.MORPH_CLOSE,k);k.delete();cv.GaussianBlur(bg,bg,new cv.Size(0,0),4);
    cv.resize(bg,bgBig,new cv.Size(g.cols,g.rows),0,0,cv.INTER_LINEAR);cv.divide(g,bgBig,norm,255);
    cv.medianBlur(norm,norm,3);
    }
    if(window.__exp&&window.__exp.sharpen){const bl=mk(),sh=mk();cv.GaussianBlur(norm,bl,new cv.Size(0,0),window.__exp.sigma||1.2);cv.addWeighted(norm,1+window.__exp.sharpen,bl,-window.__exp.sharpen,0,sh);norm=sh}
    const colC=document.createElement('canvas');cv.imshow(colC,col);const grayC=document.createElement('canvas');cv.imshow(grayC,norm);
    enhance(grayC); // final contrast stretch
    out.color=colC;out.gray=grayC;return out}
  finally{for(const m of mats)m.delete()}}

/* text layer -> lines (with bidi repair) */
function clusters(s){return s.match(/\P{M}\p{M}*/gu)||[]}
function isLTRch(ch){return /[A-Za-z0-9À-ɏ]/.test(ch)}
function visualToLogical(s){ // reverse whole string by grapheme, then re-reverse LTR runs
  const cl=clusters(s).reverse();const out=[];let i=0;
  while(i<cl.length){if(isLTRch(cl[i][0])){let j=i;let last=i;while(j<cl.length&&(isLTRch(cl[j][0])||/[\s.,:\/\-'%]/.test(cl[j][0]))){if(isLTRch(cl[j][0]))last=j;j++}
      const run=cl.slice(i,last+1).reverse();out.push(...run);i=last+1}else{out.push(mirror(cl[i]));i++}}
  return out.join('')}
const MIR={'(':')',')':'(','[':']',']':'[','{':'}','}':'{','<':'>','>':'<','«':'»','»':'«'};
const mirror=c=>MIR[c]||c;
function finalScore(s){let sc=0;for(const w of s.split(/[\s\-־.,;:!?"״'׳()\[\]]+/)){if(w.length<2||!HEBL.test(w))continue;
  if(/[ךםןףץ]$/.test(w))sc+=1;if(/[ךםןףץ](?=.)/.test(w))sc-=1;if(/[כמנפצ]$/.test(w))sc-=.6;if(/^[כמנפצ]/.test(w))sc+=.2}return sc}
function splitEdges(it){if(HEB.test(it.s))return[it];const m=it.s.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u);if(!m||!m[2]||(!m[1]&&!m[3]))return[it];
  const n=it.s.length||1,wd=it.x1-it.x0,out=[];let x=it.x0;for(const part of[m[1],m[2],m[3]]){if(!part)continue;const w=wd*part.length/n;out.push(Object.assign({},it,{s:part,x0:x,x1:x+w,e:part!==m[2]}));x+=w}return out}
async function textLayerLines(pg,vp,mode){
  const tc=await pg.getTextContent();const items=[];
  for(const it of tc.items){if(!it.str||!it.str.trim())continue;const tr=PDFJS.Util.transform(vp.transform,it.transform);const fs=Math.hypot(tr[2],tr[3]);const x=tr[4],y=tr[5];const w=it.width*vp.scale;
    items.push({s:it.str.replace(BIDI_MARKS,''),x0:x,x1:x+w,y,fs})}
  if(!items.length)return[];
  // decide page-level orientation of RTL strings
  const heb=items.filter(i=>HEB.test(i.s));const sA=finalScore(heb.map(i=>i.s).join(' '));const sB=finalScore(heb.map(i=>visualToLogical(i.s)).join(' '));
  const flip=sB>sA+1;
  items.sort((a,b)=>a.y-b.y);const lines=[];
  for(const it of items){const L=lines.find(l=>Math.abs(l.y-it.y)<Math.max(l.fs,it.fs)*.45);if(L){L.items.push(it);L.fs=Math.max(L.fs,it.fs)}else lines.push({y:it.y,fs:it.fs,items:[it]})}
  const out=[];
  for(const L of lines){const rtl=L.items.some(i=>HEB.test(i.s));
    let vis=[...L.items].sort((a,b)=>a.x0-b.x0).map(it=>Object.assign({},it,{s:(rtl&&flip&&HEB.test(it.s))?visualToLogical(it.s):it.s}));
    if(rtl)vis=vis.flatMap(splitEdges);
    {const v2=[];for(let i=0;i<vis.length;i++){const it=vis[i];if(i){const pv=vis[i-1];const gap=it.x0-pv.x1;if(gap>L.fs*.18&&!/\s$/.test(pv.s)&&!/^\s/.test(it.s))v2.push({s:' ',x0:pv.x1,x1:it.x0,y:it.y,fs:it.fs})}v2.push(it)}vis=v2}
    let seq=vis;
    if(rtl){const rev=[...vis].reverse();seq=[];const isL=it=>/[A-Za-z0-9\u00C0-\u024F]/.test(it.s)&&!HEB.test(it.s);const isN=it=>!HEB.test(it.s)&&!isL(it);let i=0;
      while(i<rev.length){if(isL(rev[i])){let j=i,last=i;while(j<rev.length&&(isL(rev[j])||isN(rev[j]))){if(isL(rev[j]))last=j;j++}seq.push(...rev.slice(i,last+1).reverse());i=last+1}
        else{const it=rev[i];if(isN(it))it.s=clusters(it.s).reverse().map(mirror).join('');seq.push(it);i++}}}
    let s='';let prev=null;
    for(const it of seq)s+=it.s;
    s=s.replace(/\s+/g,' ').trim();if(mode==='drop')s=s.replace(NIQ,'');if(!s)continue;
    const x0=Math.min(...L.items.map(i=>i.x0)),x1=Math.max(...L.items.map(i=>i.x1));
    out.push({t:s,b:[x0,L.y-L.fs*.85,x1,L.y+L.fs*.2],h:L.fs*1.05,words:s.split(' ').map(w=>({t:w,c:100}))})}
  return out}

/* tesseract result -> lines */
function ocrLines(data,k){const out=[];let bi=0;
  for(const b of data.blocks||[]){bi++;for(const p of b.paragraphs)for(const l of p.lines){
    const words=l.words.map(w=>({t:w.text.replace(BIDI_MARKS,'').trim(),c:Math.round(w.confidence),b:[w.bbox.x0*k,w.bbox.y0*k,w.bbox.x1*k,w.bbox.y1*k]})).filter(w=>w.t);
    if(!words.length)continue;const gw2=words.filter(w=>(w.t.match(/[\p{L}\p{N}]/gu)||[]).length>=2);const g=Math.min(...(gw2.length?gw2:words).map(w=>w.b[3]-w.b[1]));out.push({t:words.map(w=>w.t).join(' '),b:[l.bbox.x0*k,l.bbox.y0*k,l.bbox.x1*k,l.bbox.y1*k],h:((l.rowAttributes&&l.rowAttributes.row_height)||(l.bbox.y1-l.bbox.y0))*k,g,blk:bi,words})}}
  return out}

/* ================= STRUCTURE ================= */
const median=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y);return s[s.length>>1]};
const pct=(a,q)=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(q*s.length))]};

// Plays: the speaker's name stands at the margin, the speech is set in under it, and stage directions further in.
// Measured per page from the speakers it finds (a short line with a line set in under it).
function playMark(lines,W,bh,rightM,leftM){const L=lines.filter(l=>!['hf','fn'].includes(l.k));if(L.length<3||L.filter(l=>HEB.test(l.t)).length<L.length/2)return false; // set for right-to-left pages
  const RE=l=>{const ws=l.words.filter(w=>/\p{L}/u.test(w.t));return ws.length?Math.max(...ws.map(w=>w.b[2])):l.b[2]};
  const nW=l=>l.words.filter(w=>/\p{L}/u.test(w.t)).length;
  for(const l of L){const ws=l.words.filter(w=>/\p{L}/u.test(w.t));l._R=RE(l);l._L=ws.length?Math.min(...ws.map(w=>w.b[0])):l.b[0];l._T=ws.length?median(ws.map(w=>w.b[1])):l.b[1];l._B=ws.length?median(ws.map(w=>w.b[3])):l.b[3]} /* specks don't move a line's edges */
  // centered lines (act and scene titles) stay headings; anything else the size rule called a heading is speech set large
  for(const l of L){if(l.k==='h1'||l.k==='h2'){const ri=rightM-l._R,li=l._L-leftM;if(!(Math.abs(ri-li)<bh*2.5&&ri>bh*1.5))l.k=null}}
  const B=L.filter(l=>!l.k||l.k==='p');
  const RX=Math.max(rightM,pct(B.map(l=>l._R),.95)); /* the outer edge, where speakers' names stand */
  const cen=l=>{const ri=RX-l._R,li=l._L-leftM;return ri>bh*2&&li>bh*2&&Math.abs(ri-li)<bh*2.5&&l.t.replace(/[^\p{L}]/gu,'').length>=3};
  for(const l of B){l.ctc=false;if(!cen(l))continue;if(l.h>=bh*.95&&nW(l)<=4){l.k='h2';l.pk=null}else l.ctc=true} /* centered: a scene title when short and full size, else maybe a centered paragraph */
  for(let i=0;i<B.length;i++){const l=B[i],pv=B[i-1];if(l.ctc&&pv&&pv.k!=='h2'&&!pv.ctc&&(l._T-pv._B<bh*.6||(l._T-pv._B<bh*1.2&&Math.abs(l._R-pv._R)<bh*.5)))l.ctc=false} /* a short line set tight under a full one ends that paragraph */
  for(let ch=true;ch;){ch=false;for(let i=0;i<B.length;i++){const l=B[i];if(l.k!=='h2')continue;const nb=[B[i-1],B[i+1]].filter(n=>n&&n.ctc&&Math.abs(n===B[i-1]?l._T-n._B:n._T-l._B)<bh*.9);if(nb.length){l.k='p';l.ctc=true;ch=true}}} /* a short line inside a centered paragraph belongs to it */
  const BB=B.filter(l=>l.k!=='h2');if(BB.length<3)return false;
  const Rs=pct(BB.filter(l=>nW(l)>=1).map(l=>l._R),.9); // the speakers' names stand furthest out
  const fullW=pct(BB.map(l=>l._R-l._L),.95),wide=l=>l._R-l._L>fullW*.85;
  const cand=[];for(let i=0;i<BB.length-1;i++){const a=BB[i],n=BB[i+1];const d=(a._R-n._R)/bh;if(!a.ctc&&Math.abs(a._R-Rs)<bh*.5&&nW(a)>=1&&nW(a)<=6&&a._L>leftM+(W-leftM)*.25&&d>=.55&&d<=3&&n._T-a._B<bh*2){const pv=BB[i-1];if(pv&&a._T-pv._B<bh*.6&&wide(pv))continue; /* the short last line of a full-width paragraph */cand.push({l:a,d})}}
  if(!cand.length)return false;const S=Math.max(.6,median(cand.map(c=>c.d)));
  const dd=BB.filter(l=>!l.ctc).map(l=>(Rs-l._R)/bh/S).filter(v=>v>=1.3&&v<3),DC=dd.length?median(dd):1.6; /* where directions start */
  const onCol=l=>{const v=(Rs-l._R)/bh/S;return Math.abs(v)<.2||Math.abs(v-1)<.25||Math.abs(v-DC)<.3}; /* starts where a name, a speech or a direction starts */
  let state=BB[0]&&((Rs-BB[0]._R)/bh)>=S*.5&&((Rs-BB[0]._R)/bh)<S*1.55?'speech':'none',prev=null;const cs=new Set(cand.map(c=>c.l));
  for(const l of BB){const d=(Rs-l._R)/bh;l.lk=null;
    if(l.ctc&&!onCol(l)){l.pk='ct';prev=l;continue}
    if(cs.has(l)){l.pk='spk';state='speech'}
    else if(d>=S*1.3)l.pk='dir';
    else if(prev&&prev.pk==='dir'&&l._T-prev._B<bh*.6&&!cs.has(prev))l.pk='dir'; /* a direction running on, or its paragraph indent */
    else if(d<S*.5)l.pk='dir'; // a full-width direction (the scene's opening text)
    else l.pk=state==='speech'||(prev&&prev.pk==='say')?'say':'dir';
    if(l.pk==='say')state='speech';prev=l}
  return true}
function structure(lines,W,H,opt){opt=opt||{};
  lines=lines.filter(l=>l.t&&l.t.trim());if(!lines.length)return{blocks:[],cont:false};
  // column ordering (two-column pages)
  const units=[];const byBlk=new Map();
  for(const l of lines){const key=l.blk?('b'+l.blk):('l'+units.length+Math.random());if(!byBlk.has(key)){const u={lines:[],b:[...l.b]};byBlk.set(key,u);units.push(u)}const u=byBlk.get(key);u.lines.push(l);u.b=[Math.min(u.b[0],l.b[0]),Math.min(u.b[1],l.b[1]),Math.max(u.b[2],l.b[2]),Math.max(u.b[3],l.b[3])]}
  const colOf=u=>u.b[2]<W*.55?'L':u.b[0]>W*.45?'R':'F';
  const nL=units.filter(u=>colOf(u)==='L').length,nR=units.filter(u=>colOf(u)==='R').length;
  const rtl=lines.filter(l=>HEB.test(l.t)).length>=lines.length/2;
  let ordered;
  if(nL>=3&&nR>=3){units.sort((a,b)=>a.b[1]-b.b[1]);ordered=[];let band=[];
    const flush=()=>{const f=band.filter(u=>colOf(u)===(rtl?'R':'L')),s=band.filter(u=>colOf(u)!==(rtl?'R':'L'));ordered.push(...f,...s);band=[]};
    for(const u of units){if(colOf(u)==='F'){flush();ordered.push(u)}else band.push(u)}flush();
    lines=ordered.flatMap(u=>u.lines)}
  else if(!lines[0].blk)lines.sort((a,b)=>a.b[1]-b.b[1]);
  const bodyLines=lines.filter(l=>l.t.length>=20);const BL=bodyLines.length?bodyLines:lines;const bh=median(BL.map(l=>l.h))||20;const bg=median(BL.map(l=>l.g||l.h))||bh;
  const rightM=pct(bodyLines.map(l=>l.b[2]),.85)||W, leftM=pct(bodyLines.map(l=>l.b[0]),.15)||0;
  // local margins: photos at an angle make the text block a trapezoid, so compare each line with its neighbours
  const bodyIdx=lines.map((l,i)=>l.t.length>=20?i:-1).filter(i=>i>=0);
  const localM=i=>{let R=-1,L=1e9,n=0;for(const j of bodyIdx){if(Math.abs(j-i)<=4){R=Math.max(R,lines[j].b[2]);L=Math.min(L,lines[j].b[0]);n++}}return n>=3?{R,L}:{R:rightM,L:leftM}};
  // classify lines
  const byY=[...lines].sort((a,b)=>a.b[1]-b.b[1]);const gaps=[];for(let i=1;i<byY.length;i++){const g=byY[i].b[1]-byY[i-1].b[3];if(g>-bh&&g<bh*2)gaps.push(g)}const ng=gaps.length?median(gaps):bh*.4;
  const gapTo=l=>{const i=byY.indexOf(l);const top=l.b[3]<H*.5;const nb=top?byY[i+1]:byY[i-1];return nb?(top?nb.b[1]-l.b[3]:l.b[1]-nb.b[3]):Infinity};
  const real=byY.filter(l=>/[\p{L}\d]/u.test(l.t)),edge=new Set([real[0],real[real.length-1]]); /* the first and last lines with text, past any specks */
  const hasNum=l=>l.words.some(w=>/^[\p{P}]*\d{1,4}[\p{P}]*$/u.test(w.t));
  for(const l of lines){const w=l.b[2]-l.b[0];const cx=(l.b[0]+l.b[2])/2;
    l.k='p';
    if((l.b[3]<H*.075||l.b[1]>H*.93)&&w<W*.55&&l.words.length<=8&&(numish(l.t)||gapTo(l)>ng+bh*.6))l.k='hf';
    else if(edge.has(l)&&(l.b[3]<H*.16||l.b[1]>H*.84)&&w<W*.6&&l.words.length<=10&&((numish(l.t)&&/\d/.test(l.t))||(hasNum(l)&&gapTo(l)>ng+bh*.3)))l.k='hf'; /* page number, or a header carrying one, in a wide margin */
    else if(!/[\p{L}\d]/u.test(l.t)&&l.words.length<=2&&w<bh*2)l.k='hf'; /* a lone speck read as a dot */
    else if((l.g||l.h)>bg*1.6&&l.h>bh*1.12)l.k='h1';else if((l.g||l.h)>bg*1.28&&l.h>bh*1.1)l.k='h2';
    else if(w<W*.6&&Math.abs(cx-W/2)<W*.08&&/^(פרק|חלק|שער|מבוא|הקדמה|אחרית|Chapter|Part|Prologue|Epilogue|Introduction)(?=\s|$|[:.])/i.test(l.t))l.k='h1'}
  // footnotes: contiguous small lines at the bottom
  for(let i=lines.length-1;i>=0;i--){const l=lines[i];if(l.k==='hf')continue;if(l.k==='p'&&l.h<bh*.84&&l.b[1]>H*.45)l.k='fn';else break}
  // ---- layout: quotes, verse, centered lines, scene breaks (only when asked and the page reads well)
  const P=lines.filter(l=>l.k==='p');let pitch=bh*1.4;
  if(opt.layout&&P.length>=6){
    {const d=[];for(let i=1;i<P.length;i++){const v=P[i].b[1]-P[i-1].b[1];if(v>0&&v<bh*4)d.push(v)}if(d.length>=3)pitch=median(d)}
    const yn=y=>y/H*2-1;
    const fit=(pts,side)=>{const xs2=pts.map(p=>p[1]);const cut=side==='lo'?pct(xs2,.12)+bh*.8:pct(xs2,.88)-bh*.8;let Q=pts.filter(p=>side==='lo'?p[1]<=cut:p[1]>=cut),fn=null;const tol=bh*.6;for(let it=0;it<8;it++){if(Q.length<4)break;fn=polyfit(Q.map(p=>yn(p[0])),Q.map(p=>p[1]),1);
      const keep=Q.filter(p=>{const dd=p[1]-fn(yn(p[0]));return side==='lo'?dd<tol:dd>-tol});if(keep.length===Q.length||keep.length<4)break;Q=keep}
      if(fn&&Q.length>=4)return fn;const c=side==='lo'?pct(xs2,.1):pct(xs2,.9);return ()=>c};
    const PL=P.filter(l=>l.t.length>=8);
    const Rf=fit(PL.map(l=>[(l.b[1]+l.b[3])/2,l.b[2]]),'hi'),Lf=fit(PL.map(l=>[(l.b[1]+l.b[3])/2,l.b[0]]),'lo');
    if(Rf&&Lf){
      for(const l of P){const yc=(l.b[1]+l.b[3])/2,R=Rf(yn(yc)),L=Lf(yn(yc)),Wt=Math.max(1,R-L);const lr=HEB.test(l.t)||!LAT.test(l.t);
        l.wt=Wt;l.s=lr?R-l.b[2]:l.b[0]-L;l.e=lr?l.b[0]-L:R-l.b[2];const w=l.b[2]-l.b[0],cx=(l.b[0]+l.b[2])/2;
        l.orn=/^[\s*·•~⁂✱✳❖◆◇]+$/.test(l.t)&&l.t.replace(/\s/g,'').length<=12;
        l.qc=l.s>bh*1.2&&l.e>bh*1.2;
        l.cc=w<Wt*.6&&Math.abs(cx-(L+R)/2)<Wt*.06&&l.s>bh*2&&l.e>bh*2;
        l.vc=w<Wt*.78&&l.s<bh*.6&&!/^[–—-]/.test(l.t);
        if(/^(\d{1,3}[.)]|[\u05D0-\u05EA][.)'׳]|[•·▪●■◦○*])\s/.test(l.t)&&!l.orn){l.qc=l.vc=l.cc=false;l.lm=true} // list items: left to the list rule
        l.qcn=l.qc&&!l.cc}
      const ind=(()=>{const v=P.filter(l=>l.s>bh*.5&&l.s<bh*3&&l.e<bh*.8).map(l=>l.s);return v.length>=2?median(v):bh*1.2})(); // this page's normal paragraph indent
      if(opt.debug||window.__layDbg)(window.__layAll=window.__layAll||[]).push({bh,pitch,lines:P.map(l=>[+(l.s/bh).toFixed(1),+(l.e/bh).toFixed(1),+((l.b[2]-l.b[0])/l.wt).toFixed(2),l.qc?1:0])});
      const runs=(key,min,fn)=>{let i=0;while(i<P.length){if(!P[i][key]||P[i].lk){i++;continue}let j=i;while(j+1<P.length&&P[j+1][key]&&!P[j+1].lk&&P[j+1].b[1]-P[j].b[1]<pitch*1.9)j++;if(j-i+1>=min)fn(P.slice(i,j+1));i=j+1}};
      P.forEach(l=>{if(l.cc&&l.t.replace(/\s/g,'').length<=8&&l.words.length>=2&&!l.words.some(w=>/[\u05D0-\u05EA]{3,}|[A-Za-z]{3,}/.test(w.t)))l.orn=true}); // an ornament Tesseract misread as junk
      runs('orn',1,r=>r.forEach(l=>l.lk='sb'));
      runs('cc',3,r=>r.forEach(l=>l.lk='vs')); // centered poem
      runs('qcn',2,r=>{const allC=false;const qs=Math.min(...r.map(l=>l.s)),qe=Math.min(...r.map(l=>l.e));
        const justified=r.filter(l=>l.e<qe+bh*.6).length>=r.length/2&&r.some(l=>(l.b[2]-l.b[0])>l.wt*.5);
        // an inset, ragged run of short lines that all start at the same inset is verse (a poem set in from the margin)
        const sameStart=Math.max(...r.map(l=>l.s))-qs<bh*.6;const ragged=r.length>=3&&sameStart&&r.every(l=>(l.b[2]-l.b[0])<l.wt*.8)&&!r.some(l=>/^[–—-]/.test(l.t));
        if(allC&&r.length>=3||(!justified&&ragged)){r.forEach(l=>l.lk='vs');return}
        if(!justified)return; // a quote block is justified to its own inner margin; dialogue one-liners are not
        // stricter: most lines must sit in an inner box, set in on BOTH sides by about the same amount and further in than a normal paragraph indent.
        // Short indented dialogue lines (inset at the start, ragged at the end) are the usual false alarm.
        const box=r.filter(l=>l.s>Math.max(bh*1.5,ind+bh*.8)&&l.e>bh*1.2&&l.e<l.s+bh*1.5&&l.e<qe+bh*.6);
        const pl=P[P.indexOf(r[0])-1],gapBefore=!!pl&&r[0].b[1]-pl.b[3]>bh*.9;
        if(box.length<Math.max(1,Math.ceil((r.length-1)*.6))||(r.length<3&&box.length<2&&!gapBefore))return; // a two-line quote needs both lines boxed, or space before it
        r.forEach(l=>{l.lk='bq';l.qs=qs;l.qe=qe})});
      runs('vc',3,r=>r.forEach(l=>l.lk='vs'));
      P.forEach(l=>{if(l.cc&&!l.lk)l.lk='ct'});
      for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i];const ov=Math.min(a.b[2],b.b[2])-Math.max(a.b[0],b.b[0]);if(ov<=0)continue;
        const gap=b.b[1]-a.b[1];if(gap>pitch*2.3&&!(opt.figs||[]).some(F=>F.b[1]<b.b[1]&&F.b[3]>a.b[3])&&a.lk!=='sb'&&b.lk!=='sb')b.sbBefore=true}}}
  // build blocks
  const blocks=[];let cur=null;let prev=null;let cont=false;let firstBody=true;
  const near=(a,b)=>Math.abs(a-b)<bh*.8;
  const isPlay=opt.play&&playMark(lines,W,bh,rightM,leftM);
  for(const l of lines){const toks=l.words.map(w=>Object.assign({},w));
    if(isPlay&&l.pk&&!['hf','fn','h1','h2'].includes(l.k)){
      if(l.pk==='spk'){cur={k:'spk',toks,y:l.b[1],auto:true};blocks.push(cur)}
      else if(l.pk==='ct'){if(cur&&cur.k==='ct'&&prev&&prev.pk==='ct'&&l.b[1]-prev.b[3]<bh*.9)joinToks(cur.toks,toks);else{cur={k:'ct',toks,y:l.b[1],auto:true};blocks.push(cur)}}
      else if(l.pk==='say'){if(cur&&cur.k==='say'&&prev&&prev.pk==='say'&&l.b[1]-prev.b[3]<bh*.9){const full=prev._L<leftM+bh*2.2;if(full)joinToks(cur.toks,toks);else{if(!cur.lb)cur.lb=[0];cur.lb.push(cur.toks.length);cur.toks.push(...toks)}}
        else if(cur&&cur.k==='say'&&prev&&prev.pk==='say'&&l.b[1]-prev.b[3]<bh*2.4&&!(prev._L<leftM+bh*2.2)&&!(l._L<leftM+bh*2.2)){if(!cur.lb)cur.lb=[0];cur.lb.push(cur.toks.length);(cur.gap=cur.gap||[]).push(cur.toks.length);cur.toks.push(...toks)} /* a song goes on after an empty line: a new stanza */
        else{cur={k:'say',toks,y:l.b[1],auto:true};blocks.push(cur)}}
      else{if(cur&&cur.k==='dir'&&prev&&prev.pk==='dir'&&l.b[1]-prev.b[3]<bh*.7&&!(l._R<prev._R-bh*.8))joinToks(cur.toks,toks);else{cur={k:'dir',toks,y:l.b[1],auto:true};blocks.push(cur)}}
      prev=l;firstBody=false;continue}
    if(l.k==='hf'){blocks.push({k:'hf',toks,y:l.b[1]});cur=null;prev=l;continue}
    if(l.k==='h1'||l.k==='h2'){if(cur&&cur.k===l.k&&prev&&prev.k===l.k){cur.toks.push(...toks)}else{cur={k:l.k,toks,y:l.b[1]};blocks.push(cur)}prev=l;firstBody=false;continue}
    if(l.k==='fn'){const mk=/^(\d{1,3}|\*{1,3})[.)]?(\s|$)/.test(l.t);if(cur&&cur.k==='fn'&&!mk)joinToks(cur.toks,toks);else{cur={k:'fn',toks,y:l.b[1]};blocks.push(cur)}prev=l;continue}
    if(l.sbBefore){blocks.push({k:'sb',toks:[],y:l.b[1]-1,auto:true});cur=null}
    if(l.lk==='sb'){blocks.push({k:'sb',toks:[],y:l.b[1],auto:true});cur=null;prev=l;firstBody=false;continue}
    if(l.lk==='ct'){cur={k:'ct',toks,y:l.b[1],auto:true};blocks.push(cur);cur=null;prev=l;firstBody=false;continue}
    if(l.lk==='vs'){if(cur&&cur.k==='vs'&&prev&&prev.lk==='vs'&&l.b[1]-prev.b[1]<pitch*1.4){cur.lb.push(cur.toks.length);cur.toks.push(...toks)}else{cur={k:'vs',toks,lb:[0],y:l.b[1],auto:true};blocks.push(cur)}prev=l;firstBody=false;continue}
    if(l.lk==='bq'){const np=!cur||cur.k!=='bq'||!prev||prev.lk!=='bq'||l.b[1]-prev.b[3]>bh*.95||l.s>l.qs+bh*.9||prev.e>prev.qe+bh*2.2;
      if(np){cur={k:'bq',toks,y:l.b[1],auto:true};blocks.push(cur)}else joinToks(cur.toks,toks);prev=l;firstBody=false;continue}
    const lrtl=HEB.test(l.t)||!LAT.test(l.t);
    const LM=localM(lines.indexOf(l));const indent=lrtl?(l.b[2]<LM.R-bh*.9):(l.b[0]>LM.L+bh*.9);
    let newPara=!cur||cur.k!=='p'||!prev||prev.k!=='p';
    if(!newPara){const gap=l.b[1]-prev.b[3];const PM=localM(lines.indexOf(prev));const prevShort=lrtl?(prev.b[0]>PM.L+bh*2.2):(prev.b[2]<PM.R-bh*2.2);
      if(gap>bh*.95||indent||prevShort)newPara=true}
    if(newPara){cur={k:'p',toks,y:l.b[1]};blocks.push(cur);if(firstBody){cont=!indent&&blocks.filter(b=>b.k!=='hf').length===1;firstBody=false}}else joinToks(cur.toks,toks);
    prev=l}
  if(opt.layout)markLists(blocks);
  return{blocks,cont}}
const HEBN='אבגדהוזחטיכלמנסעפצקרשת';
function listMark(b){const f=b.toks[0]&&b.toks[0].t;if(!f)return null;let m=f.match(/^(\d{1,3})[.)]$/);if(m)return{kind:'n',v:+m[1]};m=f.match(/^(\d{1,2})$/);if(m&&b.toks.length>1)return{kind:'n',v:+m[1],loose:true};
  m=f.match(/^([א-ת])[.)'׳]$/);if(m)return{kind:'h',v:HEBN.indexOf(m[1])+1};if(/^[•·▪●■◦○*]$/.test(f))return{kind:'b',v:0};return null}
function markLists(blocks){let i=0;while(i<blocks.length){const a=blocks[i];const ma=a.k==='p'&&listMark(a);if(!ma){i++;continue}let j=i,last=ma;
    while(j+1<blocks.length){const b=blocks[j+1];if(b.k!=='p')break;const mb=listMark(b);if(!mb||mb.kind!==last.kind||(mb.kind!=='b'&&mb.v!==last.v+1))break;last=mb;j++}
    const strict=blocks.slice(i,j+1).filter(b=>!listMark(b).loose).length;if(j>i&&strict>=2)for(let q=i;q<=j;q++){blocks[q].k='li';blocks[q].auto=true}i=j+1}}
function joinToks(a,b){if(!b.length)return;const last=a[a.length-1];if(last&&/[A-Za-z]-$/.test(last.t)&&b[0]&&/^[a-z]/.test(b[0].t)){last.t=last.t.slice(0,-1)+b[0].t;last.c=Math.min(last.c,b[0].c);a.push(...b.slice(1))}else if(last&&/־$/.test(last.t)&&b[0]){last.t+=b[0].t;a.push(...b.slice(1))}else a.push(...b)}

/* flagging */
const splitW=t2=>{const m=t2.match(/^([^\p{L}]*)(.*?)([^\p{L}\p{M}]*)$/u)||['',t2,'',''];return{pre:m[1],core:m[2],post:m[3]}};
const skel=c=>c.replace(NIQ,'').replace(/[\u05F3\u05F4'"]/g,'');
function niqLookup(w){if(!book.learnedNq)return null;const {pre,core,post}=splitW(w.t);const v=book.learnedNq[skel(core)];return v?pre+v+post:null}
const FINAL={'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'};
function flagPage(p){const thr=book.thr;let n=0;
  for(const b of p.blocks){if(b.k==='hf')continue;b.toks=b.toks.filter(w=>!(w.c<15&&!w.f&&[...w.t].length<=1&&!/\d/.test(w.t)));for(const w of b.toks){if(w.f==='fx'||w.f==='ok'||w.f==='ed'||w.ln)continue;
    // learned
    if(book.learned[w.t]&&w.c<95){w.o=w.o||w.t;w.t=book.learned[w.t];w.f='au';book.learnedHits=(book.learnedHits||0)+1;continue}
    // final-letter auto fix
    const m=w.t.match(/^(.*[א-ת])([כמנפצ])([.,;:!?)\]»”]*)$/);
    if(m&&m[1].length>=1&&HEBL.test(m[1])&&!/['׳"״]/.test(w.t)){w.o=w.o||w.t;w.t=m[1]+FINAL[m[2]]+m[3];w.f='au'}
    if(niqOut()==='partial'&&!readAll()&&w.nq&&w.f!=='au'){const v=niqLookup(w);if(v){w.o=w.o||w.t;w.t=v;w.f='au';book.learnedHits=(book.learnedHits||0)+1;continue}w.f='q';n++;continue}
    const weird=HEBL.test(w.t)&&(LAT.test(w.t)||/\d[\u05D0-\u05EA]|[\u05D0-\u05EA]\d/.test(w.t));
    const low=w.c<thr&&/[\p{L}\p{N}]/u.test(w.t);
    if(weird||low){if(!weird&&(freq.get(w.t)||0)>=3){w.f='ok';continue}w.f='q';n++}else if(w.f==='q')delete w.f}}
  return n}
let freq=new Map();
function rebuildFreq(){freq=new Map();for(const p of pages)for(const b of p.blocks||[])for(const w of b.toks)if(w.c>=88&&!w.f)freq.set(w.t,(freq.get(w.t)||0)+1)}
function lineMode(p,lines){ // keep-niqqud mode: whole lines become queue items
  for(const b of p.blocks)if(b.k!=='hf'){const nt=[];for(const w of b.toks)nt.push(w);b.toks=nt}
  // regroup tokens per line: we rebuild blocks from lines with ln tokens
  const st=structure(lines.map(l=>Object.assign({},l,{words:[{t:l.t,c:0,b:l.b,ln:true,f:'q'}]})),p.w,p.h,{figs:p.figs,play:!!book.play});p.blocks=st.blocks;p.cont=st.cont;placeFigs(p)} // pictures go back in: rebuilding the blocks used to drop them

/* ================= RUN ================= */
const runStats={t0:0,n0:0};
function log(m){const e=$('log');const s=document.createElement('div');s.textContent=m;e.prepend(s);while(e.childNodes.length>60)e.lastChild.remove()}
$('pause').onclick=()=>{if(running){pauseReq=true;$('pause').textContent=t('resume_run')}else{startRun()}};
$('toreview').onclick=()=>go('review');
function renderRun(){const done=pages.filter(p=>p.status==='done'||p.skip).length;const tot=pages.length;$('bar').style.width=(done/tot*100)+'%';
  $('pause').textContent=running&&!pauseReq?t('pause'):t('resume_run');
  const nT=pages.filter(p=>p.src==='text').length,nO=pages.filter(p=>p.src==='ocr').length;const unsure=countQ();
  let eta='–';if(running&&runStats.t0){const rate=(Date.now()-runStats.t0)/Math.max(1,(done-runStats.n0));const left=tot-done;if(done>runStats.n0){const m=Math.round(rate*left/60000);eta=m<1?'<1 min':m+' min'}}
  const st=$('stats');st.textContent='';
  for(const [v,l] of [[`${fmt(done)} / ${fmt(tot)}`,'st_done'],[fmt(nT),'st_text'],[fmt(nO),'st_ocr'],[fmt(unsure),'st_unsure'],[eta,'st_eta']]){const d=document.createElement('div');d.className='stat';const b=document.createElement('b');b.textContent=v;const s=document.createElement('span');s.textContent=t(l);d.append(b,s);st.append(d)}
  $('runtxt').textContent=t('b_pages',{a:fmt(done),b:fmt(tot)})}
/* decide the reading resolution for this book by trying both on sample pages from the middle of the book, after full cleanup */
async function calibrate(s){const cand=pages.filter(p=>!p.skip&&!(book.useText&&p.hasText));if(cand.length<2){book.ocrW=OCR_W;return}
  const picks=[...new Set([.25,.4,.5,.6,.75].map(f=>cand[Math.min(cand.length-1,Math.floor(cand.length*f))]))];
  log(t('cal_start',{n:picks.length}));const low={};
  for(const W of[OCR_W,2800]){let n=0;await Promise.all(picks.map(async p=>{const {c}=await renderPage(p.idx,W);let o=c;
      if(book.clean!==false){try{const r=await cleanScan(c);o=r.gray}catch(e){enhance(c)}}else enhance(c);
      const r=await s.addJob('recognize',o,{},{blocks:true,text:false});for(const b of r.data.blocks||[])for(const pa of b.paragraphs)for(const l of pa.lines)for(const w of l.words)if(w.confidence<book.thr&&/\p{L}/u.test(w.text))n++}));low[W]=n}
  const up=low[2800]<=low[OCR_W]*.92&&low[OCR_W]-low[2800]>=3;book.ocrW=up?2800:OCR_W;book.ocrCal={a:low[OCR_W],b:low[2800],pages:picks.map(p=>p.idx+1)};await saveBook();
  log(t(up?'cal_up':'cal_keep',{a:low[OCR_W],b:low[2800]}))}
async function startRun(){if(running)return;if(!pdf){toast(t('not_pdf'));return}running=true;pauseReq=false;runStats.t0=Date.now();runStats.n0=pages.filter(p=>p.status==='done'||p.skip).length;renderRun();
  let s=null;const todo=pages.filter(p=>p.status!=='done'&&!p.skip);
  const needOCR=todo.some(p=>!(book.useText&&p.hasText!==false));
  try{if(needOCR||todo.length)s=await getScheduler()}catch(e){log(t('engine_fail',{e:e.message||e}));running=false;renderRun();return}
  if(s&&needOCR&&book.autoUp!==false&&book.ocrW==null){try{await calibrate(s)}catch(e){book.ocrW=OCR_W;log('calibration: '+(e.message||e))}}
  const inflight=new Set();const maxIn=Math.max(2,(s&&s.getNumWorkers?s.getNumWorkers():1)+1);
  for(const p of todo){if(pauseReq)break;while(inflight.size>=maxIn)await Promise.race(inflight);
    const pr=processPage(p,s).catch(e=>{p.status='error';log(t('ocr_fail',{e:e.message||e}))}).finally(()=>{inflight.delete(pr);if(view==='run')renderRun()});inflight.add(pr)}
  await Promise.all(inflight);running=false;pauseReq=false;book.doneCount=pages.filter(p=>p.status==='done').length;await saveBook();if(view==='run')renderRun()}

/* Words the OCR skipped: ink inside a text line that no word box covers (often the first word at the right margin).
   Each gap gets a quick OCR of its own; whatever it reads goes into the line, flagged so Claude or you check it. */
async function recoverMissed(cv,lines,k,s){if(!lines.length)return 0;const W=cv.width,H=cv.height,f=.5,w=Math.round(W*f),h=Math.round(H*f);
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(cv,0,0,w,h);const d=g.getImageData(0,0,w,h).data;
  const hist=new Uint32Array(256),G=new Uint8Array(w*h);for(let i=0;i<w*h;i++){const v=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)|0;G[i]=v;hist[v]++}
  let acc=0,paper=255;for(let v=255;v>=0;v--){acc+=hist[v];if(acc>w*h*.4){paper=v;break}}const thr=Math.min(150,paper-70);
  const body=lines.filter(l=>realText(l)&&l.words.length>=4);if(body.length<3)return 0;
  const s2=f/k;const Lc=pct(body.map(l=>l.b[0]),.1)*s2,Rc=pct(body.map(l=>l.b[2]),.9)*s2;let n=0;const found=[];
  for(const l of lines){if(!l.words.length)continue;const hh=(l.b[3]-l.b[1])*s2;if(hh<6)continue;const y0=Math.round(l.b[1]*s2+hh*.3),y1=Math.round(l.b[3]*s2-hh*.3);if(y1<=y0)continue;
    const xa=Math.max(0,Math.round(Lc-hh*.3)),xb=Math.min(w-1,Math.round(Rc+hh*.3));const cov=new Uint8Array(w);
    for(const x of l.words){const a=Math.max(0,Math.floor(x.b[0]*s2-hh*.2)),z=Math.min(w,Math.ceil(x.b[2]*s2+hh*.2));cov.fill(1,a,z)}
    const ink=new Uint16Array(w);for(let x=xa;x<=xb;x++){if(cov[x])continue;let m=0;for(let y=y0;y<y1;y++)if(G[y*w+x]<thr)m++;ink[x]=m}
    let x=xa;while(x<=xb){if(ink[x]<2){x++;continue}let a=x,z=x,gap=0;while(x<=xb&&gap<hh*.4){if(ink[x]>=2){z=x;gap=0}else gap++;x++}
      const ww=z-a+1;if(ww<hh*.55)continue;let tot=0;for(let q=a;q<=z;q++)tot+=ink[q];if(tot/(ww*(y1-y0))<.07)continue;
      found.push({l,b:[a/s2-hh*.08/s2,l.b[1],(z+1)/s2+hh*.08/s2,l.b[3]]})}}
  for(const m of found.slice(0,24)){let t='?';try{const x0=Math.max(0,Math.floor(m.b[0]/k-4)),y0=Math.max(0,Math.floor(m.b[1]/k-4)),x1=Math.min(W,Math.ceil(m.b[2]/k+4)),y1=Math.min(H,Math.ceil(m.b[3]/k+4));
      const cc=document.createElement('canvas');const pad=Math.round((y1-y0)*.6);cc.width=x1-x0+pad*2;cc.height=y1-y0+pad*2;const gg=cc.getContext('2d');gg.fillStyle='#fff';gg.fillRect(0,0,cc.width,cc.height);gg.drawImage(cv,x0,y0,x1-x0,y1-y0,pad,pad,x1-x0,y1-y0);
      const r=await s.addJob('recognize',cc,{},{text:true,blocks:false});const tx=String(r.data.text||'').replace(BIDI_MARKS,'').replace(/\s+/g,' ').trim();if(/[\p{L}\p{N}]/u.test(tx))t=tx}catch(e){}
    const l=m.l,cx=(m.b[0]+m.b[2])/2,rtl=!/^[\x00-\x7F]*$/.test(l.t);const nw=t.split(' ').filter(Boolean).map(x=>({t:x,c:0,b:[...m.b],miss:true}));
    let i=l.words.findIndex(w=>rtl?(w.b[0]+w.b[2])/2<cx:(w.b[0]+w.b[2])/2>cx);if(i<0)i=l.words.length;l.words.splice(i,0,...nw);l.t=l.words.map(w=>w.t).join(' ');
    l.b=[Math.min(l.b[0],m.b[0]),l.b[1],Math.max(l.b[2],m.b[2]),l.b[3]];n+=nw.length}
  return n}
async function processPage(p,s,force){
  let {c,pg,vp}=await renderPage(p.idx,(window.__exp&&window.__exp.ocrW)||(book.autoUp!==false&&book.ocrW)||OCR_W);const W=c.width,H=c.height;const k=STORE_W/W;
  p.w=Math.round(W*k);p.h=Math.round(H*k);
  let lines=[];let storeC=c;
  if(book.useText&&!force&&pg){lines=await textLayerLines(pg,vp,niqOut());if(!usableText(lines.map(l=>l.t).join('')))lines=[];else{lines.forEach(l=>{l.b=l.b.map(v=>v*k);l.h*=k;l.g=l.h});p.src='text';p.skew=0}}
  let ocrCv=null;
  if(!lines.length){let ocrC=null;p.skew=0;
    if(book.clean!==false){try{const r=await cleanScan(c);storeC=r.color;ocrC=r.gray;p.skew=r.angle;p.warp=r.warp||0}catch(e){if(!cvWarned){cvWarned=true;log(String(e.message||e))}}}
    if(!ocrC){ocrC=c;enhance(c)}
    ocrCv=ocrC;
    const r=await s.addJob('recognize',ocrC,{},{blocks:true,text:false,hocr:false,tsv:false});lines=ocrLines(r.data,k);p.src='ocr';p.niq=0;
    if(window.__exp&&window.__exp.dropFirst)lines.forEach((l,i)=>{if(i%4===1&&l.words.length>4){window.__exp.dropped=(window.__exp.dropped||[]).concat(l.words[0].t);l.words.shift();l.t=l.words.map(w=>w.t).join(' ')}}); // test hook
    try{p.missed=await recoverMissed(ocrC,lines,k,s)}catch(e){log('missed words: '+(e.message||e))}
    if(niqOut()==='partial'&&!readAll()){try{p.niq=await markNiqqud(ocrC,lines,k)}catch(e){log('niqqud: '+(e.message||e))}}if(niqOut()==='drop')lines.forEach(l=>l.words.forEach(w=>w.t=w.t.replace(NIQ,'')))}
  const blob=await toBlob(scaled(storeC,STORE_W));await dbPut('imgs',blob,book.id+':'+p.idx).catch(()=>{});
  imgCache.delete(book.id+':'+p.idx);
  p.figs=[];if(book.figs!==false){try{p.figs=await findFigures(p.src==='ocr'?ocrCv:c,lines,k);if(p.figs.length){const inF=l=>{const cx=(l.b[0]+l.b[2])/2,cy=(l.b[1]+l.b[3])/2;return p.figs.some(F=>cx>F.b[0]&&cx<F.b[2]&&cy>F.b[1]&&cy<F.b[3])};
      lines=lines.filter(l=>!(inF(l)&&(!realText(l)||l.words.reduce((a,w)=>a+w.c,0)/l.words.length<75)))}}catch(e){log('pictures: '+(e.message||e))}}
  const wc=lines.flatMap(l=>l.words.map(w=>w.c));const pq=wc.length?wc.reduce((a,b)=>a+b,0)/wc.length:0;
  p.lines=lines;book.qRule=book.qRule||2;const st=structure(lines,p.w,p.h,{layout:book.layout!==false&&pq>=70,figs:p.figs,play:!!book.play});p.blocks=st.blocks;p.cont=st.cont;placeFigs(p);
  if(readAll()&&p.src==='ocr')lineMode(p,lines);
  for(const b of p.blocks)for(const w of b.toks)if(w.c>=88&&!w.f)freq.set(w.t,(freq.get(w.t)||0)+1);
  flagPage(p);p.status='done';delete p.asImg;await savePage(p);
  if(view==='run'){const u=URL.createObjectURL(blob);const im=$('runimg');const old=im.src;im.src=u;if(old.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(old),2000)}
  log(`${t('page')} ${p.idx+1} · ${p.src==='text'?t('p_text'):t('p_scan')}${p.skew?' · '+t('skew_n',{n:p.skew}):''}${p.warp?' · '+t('warp_n'):''}${p.niq?' · '+t('niq_n',{n:p.niq}):''}${p.figs&&p.figs.length?' · '+t('fig_n',{n:p.figs.length}):''} · ${t('unsure_n',{n:countQPage(p)})}`)}

/* ================= REVIEW ================= */
const countQPage=p=>{let n=0;for(const b of p.blocks||[])if(b.k!=='hf'&&b.k!=='x')for(const w of b.toks)if(w.f==='q')n++;return n};
const countCLPage=p=>{let n=0;for(const b of p.blocks||[])if(b.k!=='hf'&&b.k!=='x')for(const w of b.toks)if(w.f==='cl')n++;return n};
const countCL=()=>pages.reduce((a,p)=>a+(p.skip?0:countCLPage(p)),0);
const countQ=()=>pages.reduce((a,p)=>a+(p.skip?0:countQPage(p)),0);
const imgCache=new Map();
async function pageImg(p){const key=book.id+':'+p.idx;if(imgCache.has(key))return imgCache.get(key);const b=await dbGet('imgs',key).catch(()=>null);if(!b)return null;
  const u=URL.createObjectURL(b);imgCache.set(key,u);if(imgCache.size>12){const f=imgCache.keys().next().value;URL.revokeObjectURL(imgCache.get(f));imgCache.delete(f)}return u}
async function pageCanvas(p){const b=await dbGet('imgs',book.id+':'+p.idx).catch(()=>null);if(!b)return null;const bm=await createImageBitmap(b);return bm}
$('prev').onclick=()=>{cur=Math.max(0,cur-1);renderReview()};$('next').onclick=()=>{cur=Math.min(pages.length-1,cur+1);renderReview()};
$('pgnum').onchange=()=>{cur=Math.max(0,Math.min(pages.length-1,(+$('pgnum').value||1)-1));jumpTop=true;renderReview()}; /* a page picked by number always opens at its top */
// worth a look: anything but a plain paragraph, a running header, a picture or a scene break that is left out anyway; not what you already set yourself
const hfGone=b=>{if(b.k!=='hf')return false;const tx=b.toks.map(w=>w.t).join(' ');return b.hfDec==='drop'||(!b.hfDec&&(numish(tx)||hfDropSet().has(normHF(b))))};
const sbAfterHF=(p,b)=>{if(b.k!=='sb'||b.user)return false;let j=p.blocks.indexOf(b)-1;while(j>=0&&p.blocks[j].k==='x')j--;return !!p.blocks[j]&&hfGone(p.blocks[j])};
const layWorth=(p,b)=>!b.user&&!b.forceJoin&&!['p','hf','x','fig'].includes(b.k)&&!sbAfterHF(p,b);
$('nextlay').onclick=()=>{const has=p=>!p.skip&&p.status==='done'&&p.blocks.some(b=>layWorth(p,b));
  const curEl=document.querySelector('.blk.hotb');let startBi=curEl?+curEl.dataset.bi:-1;
  const here=pages[cur].blocks.findIndex((b,i)=>i>startBi&&layWorth(pages[cur],b));
  const show=bi=>{document.querySelectorAll('.hotb').forEach(e=>e.classList.remove('hotb'));const el=document.querySelector(`.blk[data-bi="${bi}"]`);if(el){el.classList.add('hotb');el.scrollIntoView({block:'center',behavior:'smooth'})}};
  if(here>=0){show(here);return}
  for(let i=1;i<=pages.length;i++){const j=(cur+i)%pages.length;if(has(pages[j])){cur=j;renderReview().then(()=>show(pages[j].blocks.findIndex(b=>layWorth(pages[j],b))));return}}toast(t('no_lay'))};
$('nextq').onclick=()=>{for(let i=1;i<=pages.length;i++){const j=(cur+i)%pages.length;if(!pages[j].skip&&(countQPage(pages[j])||countCLPage(pages[j]))){cur=j;renderReview();return}}toast(t('q_empty'))};
let scanFit='width';try{scanFit=localStorage.getItem('p2e_fit')||'width'}catch(e){}
function applyFit(){const p=pages[cur];const scan=$('scan'),box=scan.parentElement;if(!p)return;
  const cs=getComputedStyle(box);const bw=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),bh=innerHeight*.78-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-2;const ar=(p.h&&p.w)?p.h/p.w:1.414;
  if(scanFit==='page')scan.style.width=Math.max(120,Math.min(bw,bh/ar))+'px';else if(scanFit==='full')scan.style.width=(p.w||1500)+'px';else if(scanFit==='width')scan.style.width='100%';else scan.style.width=$('zoom').value+'%';
  for(const [id,k] of[['fitpage','page'],['fitwidth','width'],['fitfull','full']])$(id).classList.toggle('on',scanFit===k)}
const setFit=f=>{scanFit=f;try{localStorage.setItem('p2e_fit',f)}catch(e){}applyFit()};
$('fitpage').onclick=()=>setFit('page');$('fitwidth').onclick=()=>setFit('width');$('fitfull').onclick=()=>setFit('full');
$('zoom').oninput=()=>{scanFit='custom';applyFit()};
window.addEventListener('resize',()=>{if(view==='review')applyFit()});
document.addEventListener('keydown',e=>{if(view!=='review'||LB.open||e.target.closest('[contenteditable],input,select'))return;if(e.key==='PageDown'||(e.key==='ArrowLeft'&&LANG==='he')||(e.key==='ArrowRight'&&LANG!=='he')){$('next').click()}if(e.key==='PageUp'||(e.key==='ArrowRight'&&LANG==='he')||(e.key==='ArrowLeft'&&LANG!=='he')){$('prev').click()}});
$('acceptpg').onclick=()=>{const p=pages[cur];for(const b of p.blocks)for(const w of b.toks)if(w.f==='q'){w.f='ok';if(w.ln){w.ln=false}}savePage(p);renderReview()};
$('skippg').onclick=()=>{const p=pages[cur];p.skip=!p.skip;savePage(p);renderReview()};
$('asimg').onclick=()=>{const p=pages[cur];p.asImg=!p.asImg;savePage(p);renderReview()};
$('rerun').onclick=async()=>{const p=pages[cur];if(!pdf)return;$('rerun').disabled=true;try{const s=await getScheduler();await processPage(p,s,true);toast(t('rerun_done'))}catch(e){toast(t('ocr_fail',{e:e.message||e}))}$('rerun').disabled=false;renderReview()};
$('claudepg').onclick=()=>claudePage(pages[cur]);

let shownPg=null,jumpTop=false;
async function renderReview(){document.body.classList.toggle('play',!!(book&&book.play));if(!book)return;await hfRepeat();await autoJoin();await nameStars();const p=pages[cur];if(p){$('unreppg').classList.toggle('hide',!p.rep);$('reptag').classList.toggle('hide',!p.rep);$('reptag').textContent=p.rep?t('rep_tag',{f:p.repName||''}):''}$('pgnum').value=cur+1;$('pgof').textContent=`/ ${fmt(pages.length)}`;
  const ch=$('pgchips');ch.textContent='';const addc=(txt,cl)=>{const s=document.createElement('span');s.className='chip '+(cl||'');s.textContent=txt;ch.append(s)};
  if(p.skip)addc(t('p_skip'));else if(p.status!=='done')addc(t('p_todo'));else{addc(p.src==='text'?t('p_text'):p.src==='claude'?t('p_claude'):t('p_scan'));if(p.asImg)addc(t('p_img'));if(p.skew)addc(t('skew_n',{n:p.skew}));if(p.warp)addc(t('warp_n'));if(p.niq)addc(t('niq_n',{n:p.niq}));{const nf=p.blocks.filter(b=>b.k==='fig').length;if(nf)addc(t('fig_n',{n:nf}))}const q=countQPage(p);if(q)addc(t('unsure_n',{n:q}),'red');const cq=countCLPage(p);if(cq)addc(t('cl_n',{n:cq}),'amb');const fx=p.blocks.reduce((a,b)=>a+b.toks.filter(w=>w.f==='fx').length,0);if(fx)addc(t('fixed_n',{n:fx}),'grn')}
  $('skippg').textContent=p.skip?t('unskip_pg'):t('skip_pg');$('asimg').textContent=p.asImg?t('as_text'):t('as_img');
  const scan=$('scan');scan.querySelectorAll('.bx').forEach(e=>e.remove());const u=await pageImg(p);$('scanimg').src=u||'';applyFit();
  const tb=$('textbox');tb.textContent='';
  if(p.status!=='done'){const e=document.createElement('div');e.className='empty';e.textContent=t('p_todo');tb.append(e)}
  else{const gap=at=>{const g=document.createElement('div');g.className='sbgap';const bt=document.createElement('button');bt.type='button';bt.textContent=t('sb_add');bt.title=t('sb_add_tip');
      bt.onclick=()=>{p.blocks.splice(at,0,{k:'sb',toks:[],y:(p.blocks[at]||p.blocks[at-1]||{}).y,user:true});savePage(p);renderReview()};g.append(bt);return g}; // a scene break can go between any two blocks
    p.blocks.forEach((b,bi)=>{if(bi>0&&b.k!=='sb'&&p.blocks[bi-1].k!=='sb')tb.append(gap(bi));tb.append(blockEl(p,b,bi))});
    {const key=book.id+':'+cur;if(shownPg!==key){let sc=tb;while(sc&&sc!==document.body&&!(sc.scrollHeight>sc.clientHeight&&/(auto|scroll)/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;
      const back=!jumpTop&&shownPg&&shownPg.startsWith(book.id+':')&&cur<+shownPg.split(':').pop();jumpTop=false;shownPg=key;if(sc&&sc!==document.body)requestAnimationFrame(()=>{sc.scrollTop=back?sc.scrollHeight:0})}} /* next page opens at its top, the page before at its end: reading runs on across the turn */
    for(const b of p.blocks)if(b.k==='fig'&&b.b&&p.w){const d=document.createElement('div');d.className='bx fig';d.style.cssText=`left:${b.b[0]/p.w*100}%;top:${b.b[1]/p.h*100}%;width:${(b.b[2]-b.b[0])/p.w*100}%;height:${(b.b[3]-b.b[1])/p.h*100}%`;scan.append(d)}
    for(const b of p.blocks)b.toks.forEach(w=>{if((w.f==='q'||w.f==='cl'||w.f==='fx')&&w.b&&p.w){const d=document.createElement('div');d.className='bx'+(w.f==='fx'?' fx':w.f==='cl'?' cl':'');
      d.style.cssText=`left:${w.b[0]/p.w*100}%;top:${w.b[1]/p.h*100}%;width:${(w.b[2]-w.b[0])/p.w*100}%;height:${(w.b[3]-w.b[1])/p.h*100}%`;d.onclick=()=>{const sp=w._el;if(sp){sp.scrollIntoView({block:'center',behavior:'smooth'});hot(w)}};w._bx=d;scan.append(d)}})}
  renderQueue();renderBudget();renderApprove();renderSheet()}
function hot(w){document.querySelectorAll('.hot').forEach(e=>e.classList.remove('hot'));if(w._el)w._el.classList.add('hot');if(w._bx)w._bx.classList.add('hot')}
const LAYK=['li','bq','vs','sb','ct'];
const ML=b=>b.k==='vs'||(b.k==='say'&&b.lb&&b.lb.length>1); // blocks kept line by line: poems, and songs inside a speech
function boldMask(toks){const m=new Array(toks.length).fill(false);let open=-1;
  toks.forEach((w,i)=>{const t=w.t;let st=open<0&&/^\W*\*\*\S/u.test(t)?i:-1;if(open<0&&t.startsWith('**'))st=i;if(st>=0)open=st;if(open>=0&&/\S\*\*\W*$/u.test(t)&&!(i===open&&!/\*\*.*\S\*\*/u.test(t))){for(let j=open;j<=i;j++)m[j]=true;open=-1}});return m}
function parenMask(toks){const m=new Array(toks.length).fill(false);let open=-1;
  toks.forEach((w,i)=>{const t=w.t;if(open<0&&t.includes('(')){open=i}if(open>=0&&t.lastIndexOf(')')>t.lastIndexOf('(')){if(i-open<60)for(let j=open;j<=i;j++)m[j]=true;open=-1}});return m} /* words from an opening bracket to its closing one; an unclosed bracket marks nothing, as in the EPUB */
function blockEl(p,b,bi){if(b.k==='fig'||(b.k==='x'&&b.b&&!b.toks.length))return figEl(p,b);const row=document.createElement('div');const dk=b.forceJoin&&p.blocks.indexOf(b)===p.blocks.findIndex(x=>!['x','fn','hf','fig','sb'].includes(x.k))?(prevKind(p)||b.k):b.k; /* text carried on from the page before looks like what it joins */
  row.className='blk '+dk+(b.forceJoin?' joined':'')+(b.auto&&LAYK.includes(b.k)?' auto':'');row.dataset.bi=bi;
  const sel=document.createElement('select');for(const k of(b.k==='sb'?['sb','x']:book.play||['spk','say','dir'].includes(b.k)?['spk','say','dir','ct','h1','h2','p','join','vs','fn','hf','x']:['h1','h2','p','join','li','bq','vs','ct','fn','hf','x'])){const o=document.createElement('option');o.value=k;o.textContent=t('t_'+k);sel.append(o)}sel.value=b.forceJoin?'join':b.k;
  sel.onchange=()=>{if(sel.value==='join'){joinPrev(p,b);return}delete b.forceJoin;const was=b.k;b.k=sel.value;b.user=true;b.auto=false;if(b.k==='vs'&&!b.lb)b.lb=[0];savePage(p);if(was==='vs'||b.k==='vs'||ML({k:was,lb:b.lb})||ML(b))renderReview();else if(book.play&&b.k!==was){const i=p.blocks.indexOf(b);if(i>=0&&row.isConnected)row.replaceWith(blockEl(p,b,i));nameStars().then(()=>{const j=p.blocks.indexOf(b);const r2=document.querySelector('#textbox .blk[data-bi="'+j+'"]');if(r2&&b.toks.some(w=>w.t.includes('**')))r2.replaceWith(blockEl(p,b,j))})} /* redraw: brackets, names and colors follow the new kind */
    else row.className='blk '+b.k};
  if(b.k==='sb'){const d=document.createElement('div');d.className='tx';d.style.cssText='text-align:center;color:var(--mute);letter-spacing:.5em';d.textContent='* * *';
    if(sbAfterHF(p,b)){d.style.opacity='.45';const n=document.createElement('span');n.className='sm';n.style.letterSpacing='0';n.textContent='  '+t('sb_hf');d.append(n)}
    row.append(sel,d);return row}
  const tx=document.createElement('div');tx.className='tx';tx.contentEditable='true';tx.spellcheck=false;const txt=b.toks.map(w=>w.t).join(' ');tx.dir=HEB.test(txt)?'rtl':'auto';
  const brk=new Set(ML(b)?b.lb.slice(1):[]),gapS=new Set(ML(b)&&b.gap?b.gap:[]); /* gap: lines that open a new stanza, after an empty line */
  const inPar=(dk==='say'||dk==='spk')?parenMask(b.toks):null,inB=b.toks.some(w=>w.t.includes('**'))?boldMask(b.toks):null; /* a direction inside a speech, set as the EPUB sets it */
  b.toks.forEach((w,i)=>{if(i)tx.append(brk.has(i)?(gapS.has(i)?'\n\n':'\n'):' ');const s=document.createElement('span');s.className='w'+(w.f?' '+w.f:'')+(inPar&&inPar[i]?' par':'')+(inB&&inB[i]?' bd':'');s.textContent=w.t;w._el=s;
    if(w.f==='q'||w.f==='cl'||w.f==='fx'||w.f==='au'){s.title=(w.f==='cl'?t('cl_tip')+' · ':'')+(w.o?w.o+' → ':'')+t('conf')+' '+w.c+'%';s.onclick=e=>{if(w.f==='q'||w.f==='cl'){e.preventDefault();openPop(p,w,s)}else hot(w)}}tx.append(s)});
  tx.addEventListener('paste',e=>{e.preventDefault();const s=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,s)});
  const sync=()=>{if(tx.dataset.dead)return;if(ML(b)){const raw=tx.innerText.split('\n').map(x=>x.replace(/\s+/g,' ').trim());const ls=raw.filter(Boolean);const cur2=b.toks.map(w=>w.t).join(' ');
      const flat=ls.join(' ');const lb=[],gap=[];let n=0,blank=false;for(const x of raw){if(!x){blank=true;continue}if(blank&&lb.length)gap.push(n);blank=false;lb.push(n);n+=x.split(' ').length}
      if(flat===cur2&&JSON.stringify(lb)===JSON.stringify(b.lb)&&JSON.stringify(gap)===JSON.stringify(b.gap||[]))return;if(gap.length)b.gap=gap;else delete b.gap;
      const old=b.toks;b.toks=flat.split(' ').map((x,i)=>old[i]&&old[i].t===x?old[i]:{t:x,c:100,f:'ed'});b.lb=lb;savePage(p);renderQueue();boldNow();return}
    const nt=tx.textContent.replace(/\s+/g,' ').trim();if(nt===b.toks.map(w=>w.t).join(' '))return;
    const words=nt?nt.split(' '):[];if(words.length===b.toks.length){words.forEach((x,i)=>{const w=b.toks[i];if(w.t!==x){noteUserFix(w.t,x);if(!w.o)w.o=w.t;w.t=x;w.f='ed';w.c=100}});saveBook()}
    else b.toks=words.map(x=>{const old=b.toks.find(w=>w.t===x);return old?old:{t:x,c:100,f:'ed'}});
    savePage(p);renderQueue();boldNow()};
  function boldNow(){if(!b.toks.some(w=>w.t.includes('**'))&&!tx.querySelector('.w.bd'))return;const i=p.blocks.indexOf(b);if(i<0||!row.isConnected)return;const nr=blockEl(p,b,i);row.replaceWith(nr)} /* show **marked** words bold as soon as they're typed */
  tx.addEventListener('blur',sync);
  if(ML(b)){tx.title=t('ml_tip');tx.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;e.preventDefault();document.execCommand('insertLineBreak')})}
  if(!ML(b)){tx.title=t('split_tip');tx.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.shiftKey||e.isComposing)return;const withSB=e.altKey||e.ctrlKey||e.metaKey;e.preventDefault(); // split the paragraph at the cursor
    const sl=getSelection();if(!sl.rangeCount)return;const r=document.createRange();r.selectNodeContents(tx);r.setEnd(sl.getRangeAt(0).startContainer,sl.getRangeAt(0).startOffset);
    const before=r.toString().replace(/\s+/g,' ').replace(/^ /,'');sync();const n=before?before.trim().split(' ').length:0;if(n<=0||n>=b.toks.length)return;
    tx.dataset.dead='1';const nb={k:['h1','h2','fn','bq','li','ct','say','dir','spk'].includes(b.k)?b.k:'p',toks:b.toks.slice(n),y:b.y,user:true,split:true};b.toks=b.toks.slice(0,n);
    p.blocks.splice(p.blocks.indexOf(b)+1,0,...(withSB?[{k:'sb',toks:[],y:b.y,user:true},nb]:[nb]));savePage(p);renderReview().then(()=>{const el=document.querySelector(`#textbox .blk[data-bi="${p.blocks.indexOf(nb)}"] .tx`);if(el){el.focus();const rg=document.createRange();rg.setStart(el,0);rg.collapse(true);const s2=getSelection();s2.removeAllRanges();s2.addRange(rg)}})})}
  row.append(sel,tx);return row}
function joinPrev(p,b,quiet){const i=p.blocks.indexOf(b);let j=i-1;while(j>=0&&['hf','x','fig','sb'].includes(p.blocks[j].k))j--;
  if(j>=0&&p.blocks[j].k==='h1'){if(!quiet){toast(t('join_none'));renderReview()}return}
  while(j>=0&&!['p','bq','li','ct','vs','fn','h2','say','dir','spk'].includes(p.blocks[j].k))j--; /* a speaker counts: skipping it would join the text to someone else's speech */
  if(j>=0){const prev=p.blocks[j];if(ML(prev))prev.lb.push(prev.toks.length);joinToks(prev.toks,b.toks);p.blocks.splice(i,1)}
  else{if(!['say','dir'].includes(b.k))b.k='p';b.forceJoin=true;b.auto=false} // first text on the page: joined to the previous page's last paragraph when the book is built
  savePage(p);if(!quiet)renderReview()}
function figEl(p,b){const row=document.createElement('div');row.className='blk fig'+(b.k==='x'?' hf':'');
  const sel=document.createElement('select');for(const k of['fig','x']){const o=document.createElement('option');o.value=k;o.textContent=t('t_'+k);sel.append(o)}sel.value=b.k;
  sel.onchange=()=>{b.k=sel.value;savePage(p);row.classList.toggle('hf',b.k==='x')};
  const box=document.createElement('div');box.className='tx';pageCanvas(p).then(bm=>{if(!bm)return;const w=b.b[2]-b.b[0],h=b.b[3]-b.b[1];const sc=Math.min(1,420/w,260/h);const c=document.createElement('canvas');c.width=Math.max(1,w*sc);c.height=Math.max(1,h*sc);
    c.getContext('2d').drawImage(bm,b.b[0],b.b[1],w,h,0,0,c.width,c.height);c.style.cssText='max-width:100%;border-radius:6px;border:1px solid var(--line);background:#fff';box.append(c)});
  row.append(sel,box);return row}
let popEl=null;
async function openPop(p,w,anchor){closePop();hot(w);const d=document.createElement('div');d.className='pop';popEl=d;
  const cv=await cropFor(p,w,320);if(cv)d.append(cv);
  const info=document.createElement('div');info.className='sm mute';info.textContent=`${w.t} · ${t('conf')} ${w.c}%`;info.dir='auto';
  const inp=document.createElement('input');inp.type='text';inp.value=w.t;inp.dir='auto';inp.style.cssText='width:100%;margin:8px 0;font-family:"Frank Ruhl Libre",serif;font-size:20px';
  const ok=document.createElement('button');ok.className='pri';ok.textContent=t('accept');
  const ask=document.createElement('button');ask.textContent=t('ask_one');ask.style.marginInlineStart='8px';
  ok.onclick=()=>{if(w.f==='cl'){const g=clItems().filter(x=>x.w.t===w.t);if(g.length){approveGroup(g,inp.value);closePop();renderReview();return}}const v=inp.value.trim();if(v&&v!==w.t){noteUserFix(w.t,v);w.o=w.o||w.t;w.t=v;w.f='ed';if(!w.ln)book.learned[w.o]=v;saveBook()}else w.f='ok';savePage(p);closePop();renderReview()};
  if(w.f==='cl')ask.classList.add('hide');
  inp.onkeydown=e=>{if(e.key==='Enter')ok.click();if(e.key==='Escape')closePop()};
  ask.onclick=async()=>{closePop();await sendBatch([{p,w}])};
  if(!sampleFn)ask.classList.add('hide');
  d.append(info,inp,ok,ask);document.body.append(d);const r=anchor.getBoundingClientRect();
  d.style.top=Math.min(window.innerHeight-d.offsetHeight-10,r.bottom+8)+'px';d.style.left=Math.max(8,Math.min(window.innerWidth-d.offsetWidth-8,r.left+r.width/2-d.offsetWidth/2))+'px';inp.focus();inp.select()}
function closePop(){if(popEl){popEl.remove();popEl=null}}
document.addEventListener('mousedown',e=>{if(popEl&&!popEl.contains(e.target)&&!e.target.classList.contains('q')&&!e.target.closest('#nqbar'))closePop()});

/* crops */
async function cropFor(p,w,maxW,rowH=40,box=true,fullLine=false){const bm=await pageCanvas(p);if(!bm||!w.b)return null;
  const line=(p.lines||[]).find(l=>l.b[1]<=w.b[3]&&l.b[3]>=w.b[1]&&l.b[0]<=w.b[2]&&l.b[2]>=w.b[0]);
  const lh=w.ln?(w.b[3]-w.b[1]):line?(line.b[3]-line.b[1]):(w.b[3]-w.b[1])*1.4;const pad=w.ln?lh*.2:lh*3.2;
  let x0=Math.max(0,w.b[0]-pad),x1=Math.min(bm.width,w.b[2]+pad);if(fullLine&&line&&!w.ln){x0=Math.max(0,Math.min(line.b[0],w.b[0])-lh*.3);x1=Math.min(bm.width,Math.max(line.b[2],w.b[2])+lh*.3)}const y0=Math.max(0,(line&&!w.ln?Math.min(line.b[1],w.b[1]):w.b[1])-lh*.18),y1=Math.min(bm.height,(line&&!w.ln?Math.max(line.b[3],w.b[3]):w.b[3])+lh*.18);
  const s=rowH/(y1-y0);let cw=(x1-x0)*s;if(cw>maxW){const keep=maxW/s;const cx=(w.b[0]+w.b[2])/2;x0=Math.max(0,cx-keep/2);x1=Math.min(bm.width,x0+keep);cw=(x1-x0)*s}
  const c=document.createElement('canvas');c.width=Math.max(10,Math.round(cw));c.height=rowH;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  g.imageSmoothingQuality='high';g.drawImage(bm,x0,y0,x1-x0,y1-y0,0,0,c.width,c.height);
  if(box&&!w.ln){g.globalCompositeOperation='multiply';g.fillStyle='rgba(255,90,40,.42)';const r=3;g.fillRect((w.b[0]-x0)*s-r,(w.b[1]-y0)*s-r,(w.b[2]-w.b[0])*s+2*r,(w.b[3]-w.b[1])*s+2*r);g.globalCompositeOperation='source-over'}
  return c}


/* ---------- enlarged page view ---------- */
const LB={z:1,x:0,y:0,open:false,mode:'review',idx:0,w:1000,h:1400,url:null};
function lbOpen(){LB.mode='review';LB.open=true;$('lb').classList.remove('hide');$('lbskip').classList.add('hide');lbLoad().then(()=>lbFit('h'))}
function lbOpenPdf(i){if(!pdf)return;LB.mode='pdf';LB.idx=i;LB.open=true;$('lb').classList.remove('hide');$('lbskip').classList.remove('hide');lbLoad().then(()=>lbFit('h'))}
let lbTok=0;
async function lbLoadPdf(){const i=LB.idx,p=pages[i],tok=++lbTok;$('lbpg').textContent=`${t('page')} ${i+1} / ${fmt(pages.length)}`;
  $('lbskip').textContent=p.skip?t('unskip_pg'):t('skip_pg');const pg=$('lbp');pg.querySelectorAll('.bx').forEach(e=>e.remove());pg.style.opacity=p.skip?.45:1;
  const {c}=await renderPage(i,1700);if(tok!==lbTok)return;const b=await toBlob(c,.9);if(tok!==lbTok)return;
  if(LB.url)URL.revokeObjectURL(LB.url);LB.url=URL.createObjectURL(b);$('lbimg').src=LB.url;LB.w=c.width;LB.h=c.height;pg.style.width=c.width+'px';pg.style.height=c.height+'px'}
function lbClose(){LB.open=false;$('lb').classList.add('hide')}
async function lbLoad(){if(LB.mode==='pdf')return lbLoadPdf();$('lbp').style.opacity=1;const p=pages[cur];$('lbpg').textContent=`${t('page')} ${cur+1} / ${fmt(pages.length)}`;
  const u=await pageImg(p);const im=$('lbimg');im.src=u||'';const pg=$('lbp');pg.querySelectorAll('.bx').forEach(e=>e.remove());
  const W=p.w||1000,H=p.h||1400;LB.w=W;LB.h=H;pg.style.width=W+'px';pg.style.height=H+'px';
  for(const b of p.blocks||[])for(const w of b.toks)if((w.f==='q'||w.f==='cl'||w.f==='fx')&&w.b){const d=document.createElement('div');d.className='bx'+(w.f==='fx'?' fx':'');
    d.style.cssText=`left:${w.b[0]}px;top:${w.b[1]}px;width:${w.b[2]-w.b[0]}px;height:${w.b[3]-w.b[1]}px`;d.title=w.t;
    d.onclick=e=>{e.stopPropagation();lbClose();if(w._el){w._el.scrollIntoView({block:'center',behavior:'smooth'});hot(w)}};pg.append(d)}}
function lbApply(){$('lbp').style.transform=`translate(${LB.x}px,${LB.y}px) scale(${LB.z})`;$('lbz').textContent=Math.round(LB.z*100)+'%'}
function lbFit(mode){const v=$('lbview').getBoundingClientRect(),W=LB.w,H=LB.h;
  LB.z=mode==='w'?(v.width-40)/W:Math.min((v.height-24)/H,(v.width-40)/W);LB.x=(v.width-W*LB.z)/2;LB.y=mode==='w'?12:(v.height-H*LB.z)/2;lbApply()}
function lbZoom(f,cx,cy){const v=$('lbview').getBoundingClientRect();if(cx==null){cx=v.width/2;cy=v.height/2}const nz=Math.max(.1,Math.min(8,LB.z*f));
  LB.x=cx-(cx-LB.x)*nz/LB.z;LB.y=cy-(cy-LB.y)*nz/LB.z;LB.z=nz;lbApply()}
async function lbGo(d){if(LB.mode==='pdf'){const n=LB.idx+d;if(n<0||n>=pages.length)return;LB.idx=n;await lbLoad();lbFit('h');return}const n=cur+d;if(n<0||n>=pages.length)return;cur=n;await renderReview();await lbLoad();lbFit('h')}
$('bigbtn').onclick=lbOpen;$('scanimg').addEventListener('dblclick',lbOpen);
$('lbclose').onclick=lbClose;$('lbskip').onclick=()=>{const p=pages[LB.idx];p.skip=!p.skip;savePage(p);const el=document.querySelector(`.th[data-i="${p.idx}"]`);if(el)el.classList.toggle('skip',p.skip);syncSetup();$('lbskip').textContent=p.skip?t('unskip_pg'):t('skip_pg');$('lbp').style.opacity=p.skip?.45:1};$('lbin').onclick=()=>lbZoom(1.25);$('lbout').onclick=()=>lbZoom(.8);$('lbfit').onclick=()=>lbFit('h');$('lbfitw').onclick=()=>lbFit('w');
$('lbprev').onclick=()=>lbGo(-1);$('lbnext').onclick=()=>lbGo(1);
{const v=$('lbview');let drag=null;
  v.addEventListener('wheel',e=>{e.preventDefault();const r=v.getBoundingClientRect();if(e.ctrlKey||e.metaKey){lbZoom(Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top)}else{const k=e.deltaMode===1?30:1;LB.x-=(e.shiftKey?e.deltaY:e.deltaX)*k;LB.y-=(e.shiftKey?0:e.deltaY)*k;lbApply()}},{passive:false});
  v.addEventListener('pointerdown',e=>{if(e.target.closest('.bx'))return;drag={x:e.clientX,y:e.clientY,ox:LB.x,oy:LB.y};v.setPointerCapture(e.pointerId);v.classList.add('drag')});
  v.addEventListener('pointermove',e=>{if(!drag)return;LB.x=drag.ox+e.clientX-drag.x;LB.y=drag.oy+e.clientY-drag.y;lbApply()});
  const end=()=>{drag=null;v.classList.remove('drag')};v.addEventListener('pointerup',end);v.addEventListener('pointercancel',end);
  v.addEventListener('dblclick',e=>{const r=v.getBoundingClientRect();lbZoom(LB.z<1.5?2:.5,e.clientX-r.left,e.clientY-r.top)})}
document.addEventListener('keydown',e=>{if(!LB.open)return;const he=document.documentElement.dir==='rtl';
  if(e.key==='Escape')lbClose();else if(e.key==='+'||e.key==='=')lbZoom(1.25);else if(e.key==='-')lbZoom(.8);else if(e.key==='0')lbFit('h');
  else if(e.key==='PageDown'||e.key===(he?'ArrowLeft':'ArrowRight'))lbGo(1);else if(e.key==='PageUp'||e.key===(he?'ArrowRight':'ArrowLeft'))lbGo(-1);else return;e.preventDefault();e.stopPropagation()},true);
window.addEventListener('resize',()=>{if(LB.open)lbFit('h')});

/* ---------- niqqud keyboard for fixing words ---------- */
const NQ=[['ְ','שווא'],['ִ','חיריק'],['ֵ','צירה'],['ֶ','סגול'],['ַ','פתח'],['ָ','קמץ'],['ֹ','חולם'],['ֻ','קובוץ'],['ּ','דגש/שורוק'],
  ['ֱ','חטף סגול'],['ֲ','חטף פתח'],['ֳ','חטף קמץ'],['ׁ','שׁ'],['ׂ','שׂ'],['׳','גרש',1],['״','גרשיים',1],['־','מקף',1]];
let nqTarget=null,nqHideT=null;
{const bar=$('nqbar');for(const [ch,name,plain] of NQ){const b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name);
    b.append(plain?ch:'◌'+ch);const sm=document.createElement('small');sm.textContent=name;b.append(sm);b.dataset.ch=ch;bar.append(b)}
  const clr=document.createElement('button');clr.type='button';clr.className='x';clr.dataset.clear='1';bar.append(clr);
  bar.addEventListener('mousedown',e=>e.preventDefault()); // keep the caret where it is
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!nqTarget)return;const el=nqTarget;
    if(el.tagName==='INPUT'){const a=el.selectionStart??el.value.length,z=el.selectionEnd??a;
      if(b.dataset.clear){const has=a!==z;const v=has?el.value.slice(0,a)+el.value.slice(a,z).replace(NIQ,'')+el.value.slice(z):el.value.replace(NIQ,'');el.value=v;el.setSelectionRange(Math.min(a,v.length),Math.min(a,v.length))}
      else{el.value=el.value.slice(0,a)+b.dataset.ch+el.value.slice(z);el.setSelectionRange(a+1,a+1)}el.dispatchEvent(new Event('input',{bubbles:true}))}
    else{el.focus();if(b.dataset.clear){const sel=getSelection();if(sel&&!sel.isCollapsed)document.execCommand('insertText',false,sel.toString().replace(NIQ,''))}else document.execCommand('insertText',false,b.dataset.ch)}})}
function nqShow(el){clearTimeout(nqHideT);nqTarget=el;const bar=$('nqbar');bar.querySelector('[data-clear]').textContent=t('nq_clear');bar.classList.remove('hide');
  requestAnimationFrame(()=>{const r=el.getBoundingClientRect(),bh2=bar.getBoundingClientRect().height+24;if(r.bottom>innerHeight-bh2&&!el.closest('.pop'))scrollBy({top:r.bottom-(innerHeight-bh2),behavior:'smooth'})})}
document.addEventListener('focusin',e=>{const el=e.target;if(el.matches&&(el.matches('.apr input,.pop input,input.frn')||el.matches('.blk .tx[contenteditable]')))nqShow(el)});
document.addEventListener('focusout',()=>{nqHideT=setTimeout(()=>{if(!document.activeElement||!document.activeElement.matches('.apr input,.pop input,input.frn,.blk .tx[contenteditable]'))$('nqbar').classList.add('hide')},150)});

/* ================= CLAUDE ================= */
let sampleFn=null, imgOK=false, downloadsNS=null, qAbort=null, qBusy=false, qN=0;const inflight=new Set(),ctls=new Set(); // qN: requests out now; inflight: words already sent
(async()=>{try{if(window.claude&&claude.use){const s=await claude.use('sample');if(s){sampleFn=s;try{const lim=await s.limits();imgOK=!!lim.images}catch(e){}}downloadsNS=await claude.use('downloads')}}catch(e){}if(view==='review')renderQueue()})();
const SHEET_W=1000, ROW_H=40, MAX_ITEMS=26, ZOOM_H=120, ZOOM_MAX=8;
function nextBatch(){const all=queueItems().filter(i=>!inflight.has(i.w));const z=all.filter(i=>i.w.zoom);return z.length?z.slice(0,ZOOM_MAX):all.slice(0,MAX_ITEMS)} // doubtful words get a second, enlarged look, a few per image
const qWeight=()=>queueItems().reduce((a,i)=>a+(i.w.zoom?1:2),0);
function queueItems(onlyPage){const out=[];for(const p of pages){if(p.skip||p.status!=='done')continue;if(onlyPage&&p!==onlyPage)continue;for(const b of p.blocks)if(b.k!=='hf'&&b.k!=='x')for(const w of b.toks)if(w.f==='q')out.push({p,w,b})}return out}
function estBatch(items){if(!items.length)return 0;const lines=items.some(i=>i.w.ln);const rows=items.length;const rh=items.every(i=>i.w.zoom)?ZOOM_H:lines?44:ROW_H;const img=SHEET_W*Math.min(1200,rows*(rh+8)+10)/750;const txt=500+items.reduce((a,i)=>a+contextOf(i).length/1.6,0);const out=items.reduce((a,i)=>a+(i.w.ln?i.w.t.length/1.5+12:14),0);return Math.round(img+txt+out)}
function reqAll(){const all=queueItems();const z=all.filter(i=>i.w.zoom).length,n=all.length-z;return Math.ceil(n/MAX_ITEMS)+Math.ceil(z/ZOOM_MAX)} // what you pay for on a subscription is requests, not tokens
function estAll(){const all=queueItems();const z=all.filter(i=>i.w.zoom),it=all.filter(i=>!i.w.zoom);let tot=0;for(let i=0;i<it.length;i+=MAX_ITEMS)tot+=estBatch(it.slice(i,i+MAX_ITEMS));for(let i=0;i<z.length;i+=ZOOM_MAX)tot+=estBatch(z.slice(i,i+ZOOM_MAX));return tot}
function contextOf(it){const {p,w}=it;if(w.ln)return w.t;for(const b of p.blocks){const i=b.toks.indexOf(w);if(i>=0){return b.toks.slice(Math.max(0,i-5),i+6).map(x=>x===w?`⟦${x.t}⟧`:x.t).join(' ')}}return w.t}
async function renderQueue(){const it=queueItems();const ncl=countCL();$('qsum').textContent=t('unsure_n',{n:fmt(it.length)})+(ncl?' · '+t('cl_n',{n:fmt(ncl)}):'');const ql=$('qlist');ql.textContent='';
  if(!it.length){const e=document.createElement('div');e.className='sm mute';e.textContent=t('q_empty');ql.append(e)}
  const batch=nextBatch();const est=estBatch(batch);
  $('sendq').textContent=t('send_batch',{n:fmt(est)});{const r=reqAll();$('sendall').textContent=r===1?t('send_all1'):t('send_all',{n:fmt(r)})}
  const can=!!sampleFn&&imgOK&&it.length>0&&!qBusy;$('sendq').disabled=!can;$('sendall').disabled=!can;$('claudepg').disabled=!sampleFn||!imgOK||qBusy||pages[cur].status!=='done';$('claudeall').disabled=!sampleFn||!imgOK||qBusy||!pages.some(p=>p.status==='done'&&!p.skip&&p.src!=='claude');
  $('noclaude').classList.toggle('hide',!!(sampleFn&&imgOK));
  for(const i of batch.slice(0,12)){const r=document.createElement('div');r.className='qi';const s=document.createElement('span');s.className='book';s.dir='auto';s.textContent=i.w.t;
    const m=document.createElement('span');m.className='mute sm';m.textContent=`${t('page')} ${i.p.idx+1} · ${i.w.c}%`;const sp=document.createElement('span');sp.style.flex='1';
    const x=document.createElement('button');x.textContent='✕';x.title=t('dismiss');x.setAttribute('aria-label',t('dismiss'));x.style.cssText='min-height:30px;padding:0 10px';x.onclick=e=>{e.stopPropagation();i.w.f='ok';savePage(i.p);renderReview()};
    r.append(s,m,sp,x);r.style.cursor='pointer';r.onclick=()=>{cur=i.p.idx;renderReview().then(()=>{if(i.w._el){i.w._el.scrollIntoView({block:'center'});hot(i.w)}})};ql.append(r);
    cropFor(i.p,i.w,200,30).then(c=>{if(c)r.prepend(c)})}}
function refineBoxes(p){let ch=false;const same=(a,b)=>a&&b&&a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2]&&a[3]===b[3];
  for(const blk of p.blocks||[]){const T=blk.toks;let i=0;while(i<T.length){if(!T[i].b){i++;continue}let j=i;while(j+1<T.length&&same(T[j+1].b,T[i].b))j++;
      if(j>i){const g=T.slice(i,j+1),B=g[0].b.slice();const src=(p.lines||[]).find(l=>l.b[1]<=B[3]&&l.b[3]>=B[1]&&l.b[0]<=B[2]&&l.b[2]>=B[0]);
        const sw=src&&src.words&&src.words.filter(w=>w.b);let matched=0;
        if(sw&&sw.length){ // align Claude's words to Tesseract's boxes by letters, in reading order
          const sk=x=>x.replace(NIQ,'').replace(/[^\p{L}\p{N}]/gu,'');const sim=(a,b)=>{a=sk(a);b=sk(b);if(!a||!b)return 0;const m=a.length,n=b.length;const D=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)D[0][j]=j;
            for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return 1-D[m][n]/Math.max(m,n)};
          let ptr=0;for(const w of g){let best=-1,bs=.5;for(let q=ptr;q<Math.min(sw.length,ptr+4);q++){const v=sim(w.t,sw[q].t);if(v>bs){bs=v;best=q}}if(best>=0){w.b=sw[best].b.slice();w._bx2=1;ptr=best+1;matched++}}}
        if(matched===g.length)g.forEach(w=>delete w._bx2);
        else{const un=g.filter(w=>!w._bx2);g.forEach(w=>delete w._bx2);if(matched){/* only the unmatched words fall back to an estimate within the line */}const rtl=g.some(w=>HEB.test(w.t));const tot=g.reduce((a,w)=>a+[...w.t.replace(NIQ,'')].length+1,0);let x=rtl?B[2]:B[0];const W=B[2]-B[0];
          for(const w of g){const ww=W*([...w.t.replace(NIQ,'')].length+1)/tot;if(un.includes(w))w.b=rtl?[x-ww,B[1],x,B[3]]:[x,B[1],x+ww,B[3]];x=rtl?x-ww:x+ww}}ch=true}i=j+1}}
  return ch}
function styleSheet(text,max=40){ // the settled spellings that matter for this text: your own fixes first, then vocalized names Claude settled
  const hay=' '+skel((text||'').replace(BIDI_MARKS,''))+' ';const out=[];const seen=new Set();
  const add=(to,from,mine)=>{const k=skel(to);if(seen.has(to)||k.length<2||!hay.includes(k)&&!(from&&hay.includes(skel(from))))return;seen.add(to);out.push(mine&&from&&skel(from)!==k?`${to} (not ${from})`:to)};
  const uf=Object.entries(book.userFix||{}).sort((a,b)=>b[1].n-a[1].n||b[1].at-a[1].at);for(const [to,e] of uf){if(out.length>=max)break;add(to,e.from,true)}
  for(const to of new Set(Object.values(book.learnedNq||{}))){if(out.length>=max)break;add(to,'',false)}
  if(!out.length)return'';
  return `\nSettled spellings in this book, decided by the person proofreading it. When a row contains one of these words (also with prefixes such as ו ה ב ל מ ש כ), write it exactly in this form, niqqud included:\n${out.join('\n')}\n`}
function hfItems(){const out=[];for(const p of pages){if(p.skip||p.status!=='done')continue;for(const b of p.blocks)if(b.k==='hf'&&!b.hfDec&&!numish(b.toks.map(w=>w.t).join(' ')))out.push({p,b})}return out}
function keepHF(p,b){b.hfDec='keep';const top=b.y!=null&&b.y<p.h*.5;b.k='p';b.auto=false;
  if(top){b.forceJoin=true;savePage(p)}else joinPrev(p,b,true)} // bottom line joins the paragraph above; a top line joins the previous page's last paragraph
function renderHF(){const items=hfItems();const box=$('aphf');box.textContent='';if(!items.length)return 0;const drop=hfDropSet();
  const G=new Map();for(const it of items){const k=normHF(it.b);if(!G.has(k))G.set(k,[]);G.get(k).push(it)}
  const h=document.createElement('h3');h.style.cssText='margin:6px 0 4px;font-size:16px';h.textContent=t('hf_h',{n:fmt(items.length)});box.append(h);
  const hint=document.createElement('p');hint.className='sm mute';hint.style.margin='0 0 8px';hint.textContent=t('hf_hint');box.append(hint);
  for(const g of [...G.values()].sort((a,b)=>b.length-a.length).slice(0,40)){const it=g[0];const r=document.createElement('div');r.className='apr hfr';
    const mid=document.createElement('div');const tx=document.createElement('div');tx.className='book';tx.dir='auto';tx.style.fontSize='17px';tx.textContent=it.b.toks.map(w=>w.t).join(' ');
    const willDrop=drop.has(normHF(it.b));const o=document.createElement('div');o.className='o';o.textContent=(g.length>1?`×${g.length} · `:'')+`${t('page')} ${[...new Set(g.map(x=>x.p.idx+1))].slice(0,6).join(', ')} · `+t(willDrop?'hf_def_drop':'hf_def_keep');mid.append(tx,o);
    const rm=document.createElement('button');rm.textContent=t('hf_drop');rm.onclick=()=>{for(const x of g){x.b.hfDec='drop';savePage(x.p)}renderReview()};
    const kp=document.createElement('button');kp.textContent=t('hf_keep');kp.onclick=()=>{for(const x of g)keepHF(x.p,x.b);renderReview()};
    r.append(mid,rm,kp);box.append(r);
    const bb=it.b.toks.filter(w=>w.b);if(bb.length){const B=[Math.min(...bb.map(w=>w.b[0])),Math.min(...bb.map(w=>w.b[1])),Math.max(...bb.map(w=>w.b[2])),Math.max(...bb.map(w=>w.b[3]))];
      cropFor(it.p,{b:B,t:''},3000,40,false,true).then(c=>{if(c)r.prepend(c);else r.prepend(document.createElement('span'))})}else r.prepend(document.createElement('span'))}
  return items.length}
const PFX='ובכלמשה';
function stemSet(){const S=new Set();for(const p of pages){if(p.status!=='done')continue;for(const b of p.blocks)for(const w of b.toks){const c=skel(splitW(w.t).core);if(c)S.add(c)}}return S}
function stemOf(t,S){const {pre,core,post}=splitW(t);const u=core.match(/\p{L}\p{M}*|[^\p{L}\p{M}]+[\p{M}]*/gu)||[];let k=0; // strip up to 3 prefix letters, only when what remains (3+ letters) also stands alone in the book
  for(let i=1;i<=3&&i<u.length;i++){if(!PFX.includes(u[i-1][0]))break;const rest=skel(u.slice(i).join(''));if([...rest].length>=3&&S.has(rest))k=i}
  const stem=u.slice(k).join('');return {pre,post,pfx:u.slice(0,k).join(''),stem,key:stem.replace(/^(\p{L})ּ/u,'$1')}} // a prefix may add a dagesh to the first letter
function autoConsistent(S){if(book.autoCons===false)return 0;const items=clItems().filter(i=>i.w.sg&&!(i.w.cc!=null&&i.w.cc<50));if(!items.length)return 0;
  const want=new Map();for(const it of items){const s=stemOf(it.w.t,S);if([...skel(s.stem)].length<3)continue;it.k=s.key;want.set(s.key,0)}if(!want.size)return 0;
  const sk=new Set([...want.keys()].map(skel));
  for(const p of pages){if(p.status!=='done')continue;for(const b of p.blocks){if(b.k==='hf'||b.k==='x')continue;for(const w of b.toks){if(w.f==='q'||(w.f==='cl'&&!w.sg))continue;const c=skel(splitW(w.t).core);let hit=false;for(let i=0;i<=3&&!hit;i++)if(sk.has([...c].slice(i).join('')))hit=true;if(!hit)continue;const k=stemOf(w.t,S).key;if(want.has(k))want.set(k,want.get(k)+1)}}}
  let n=0;for(const it of items)if(it.k&&want.get(it.k)>=3){approve(it,it.w.t,true);n++}if(n){book.autoConsN=(book.autoConsN||0)+n;saveBook()}return n}
function clItems(){const out=[];for(const p of pages){if(p.skip||p.status!=='done')continue;for(const b of p.blocks)if(b.k!=='hf'&&b.k!=='x')for(const w of b.toks)if(w.f==='cl')out.push({p,w})}return out}
function noteUserFix(from,to){from=(from||'').trim();to=(to||'').trim();if(!to||from===to||/\s/.test(to))return;const c=splitW(to).core;if(!c||skel(c).length<2)return;
  book.userFix=book.userFix||{};const e=book.userFix[c]||{n:0};e.from=splitW(from).core||e.from;e.n++;e.at=Date.now();book.userFix[c]=e}
function approve(it,v,noNote){const w=it.w;v=(v||'').replace(/\s+/g,' ').trim();book.apWords=book.apWords||{};book.apWords[w.t]=v||w.t; // remember the decision for this exact word (niqqud included)
  if(v&&v!==w.t){if(!noNote)noteUserFix(w.t,v);w.o=w.o||w.t;w.t=v;w.f='ed';if(!w.sg&&w.o&&!/\s/.test(w.o))book.learned[w.o]=v}else w.f='ok';delete w.sg;savePage(it.p)}
function approveGroup(g,v){const vv=(v||'').replace(/\s+/g,' ').trim();const r=g[0];if(!r)return;if(vv&&vv!==r.w.t)noteUserFix(r.w.t,vv);
  if(!vv||vv===r.w.t||!g.some(i=>i.st&&i.w.t!==r.w.t)){for(const it of g)approve(it,(!vv||vv===r.w.t)?it.w.t:vv,true);saveBook();return}
  const nv=splitW(vv);const rp=r.st.pfx;const sameP=nv.core.startsWith(rp);const ns=sameP?nv.core.slice(rp.length):null; // the stem you typed goes to every form, each keeping its own prefix and punctuation
  for(const it of g){if(it.w.t===r.w.t)approve(it,vv,true);else if(ns!=null)approve(it,it.st.pre+it.st.pfx+ns+it.st.post,true)}saveBook()}
function decided(w){const v=book.apWords&&book.apWords[w.t];if(v==null)return false;if(v!==w.t){w.o=w.o||w.t;w.t=v;w.f='ed'}else w.f='ok';delete w.sg;return true}
function levSim(a,b){if(a===b)return 1;const m=a.length,n=b.length;if(!m||!n)return 0;let pr=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(pr[j]+1,c[j-1]+1,pr[j-1]+(a[i-1]===b[j-1]?0:1));pr=c}return 1-pr[n]/Math.max(m,n)}
// Running headers: the top (or bottom) line that repeats, letter for letter give or take OCR noise, on 3+ pages is a header even when
// it sits close to the text. It is taken out of whatever paragraph it was joined to and goes to your approval list.
async function hfRepeat(){const done=pages.filter(p=>p.status==='done'&&!p.skip&&p.lines&&p.lines.length);if(hfRepeat._n===done.length)return 0;hfRepeat._n=done.length;
  const C=[];const keyOf=l=>l.t.replace(NIQ,'').replace(/[^\p{L}]/gu,'');
  for(const p of done){const L=[...p.lines].sort((a,b)=>a.b[1]-b.b[1]).filter(l=>keyOf(l).length>=3); // specks, page numbers and edge noise above the header don't count
    for(const [l,pos] of [[L[0],'t'],[L[L.length-1],'b']]){if(!l||l.words.length>10)continue;if(pos==='t'?l.b[1]>p.h*.3:l.b[3]<p.h*.7)continue;
      C.push({p,l,pos,key:keyOf(l)})}}
  const cl=[];for(const c of C){let g=cl.find(g=>g.pos===c.pos&&levSim(g.key,c.key)>=.7);if(!g){g={pos:c.pos,key:c.key,m:[]};cl.push(g)}g.m.push(c)}
  let n=0;const tp=new Set();
  for(const g of cl){if(new Set(g.m.map(c=>c.p)).size<3)continue;
    for(const {p,l} of g.m){const y0=l.b[1]-2,y1=l.b[3]+2;
      for(const b of p.blocks){if(b.k==='x'||b.k==='fig'||b.user||!b.toks.length)continue; // specks read as letters above a header (or below a footer) are dropped
        const out=b.toks.every(w=>w.b&&(g.pos==='t'?(w.b[1]+w.b[3])/2<y0:(w.b[1]+w.b[3])/2>y1));if(out&&b.toks.map(w=>w.t).join('').replace(/[^\p{L}]/gu,'').length<3&&!numish(b.toks.map(w=>w.t).join(' '))){b.k='x';b.auto=true;b.noise=true;tp.add(p)}}
      for(let bi=0;bi<p.blocks.length;bi++){const b=p.blocks[bi];if(b.k==='fig'||b.hfDec||b.user||!b.toks.length)continue;
        const inL=w=>w.b&&(w.b[1]+w.b[3])/2>y0&&(w.b[1]+w.b[3])/2<y1;const take=b.toks.filter(inL);if(!take.length)continue;
        if(b.k==='hf'){if(b.hfKey!==g.key){b.hfKey=g.key;tp.add(p)}break}
        if(take.length===b.toks.length){b.wasK=b.k;b.k='hf';b.auto=true;b.hfKey=g.key}
        else{b.toks=b.toks.filter(w=>!inL(w));const nb={k:'hf',toks:take,y:l.b[1],auto:true,hfKey:g.key,cut:true};p.blocks.splice(g.pos==='t'?bi:bi+1,0,nb)}
        n++;tp.add(p);break}}}
  for(const p of tp)await savePage(p);return n}
function renderApprove(){for(const p of pages)if(p.status==='done'&&p.blocks.some(b=>b.toks.some(w=>w.f==='cl'))&&refineBoxes(p))savePage(p);const S=stemSet();autoConsistent(S);const items=clItems();
  const nhf=renderHF();const card=$('apcard');card.classList.toggle('hide',!items.length&&!nhf);$('apwords').classList.toggle('hide',!items.length);if(!items.length){$('aph').textContent='';$('apall').classList.add('hide');$('aprecheck').classList.add('hide');return}
  const G=new Map();for(const it of items){it.st=stemOf(it.w.t,S);const k=[...skel(it.st.stem)].length>=3?it.st.key:it.w.t;if(!G.has(k))G.set(k,[]);G.get(k).push(it)} // the same word, niqqud included, with or without prefixes (ו ב כ ל מ ש ה), is decided once
  for(const g of G.values())g.sort((a,b)=>(a.st.pfx?1:0)-(b.st.pfx?1:0)||(a.st.pre+a.st.post).length-(b.st.pre+b.st.post).length||a.p.idx-b.p.idx);
  const groups=[...G.values()].sort((a,b)=>b.length-a.length||a[0].p.idx-b[0].p.idx);
  $('aph').textContent=t('ap_h',{n:fmt(items.length)})+(groups.length<items.length?' · '+t('ap_groups',{n:fmt(groups.length)}):'');$('apautoN').textContent=book.autoConsN?t('ap_auto_n',{n:fmt(book.autoConsN)}):'';$('apauto').checked=book.autoCons!==false;$('apall').classList.toggle('hide',!items.some(i=>i.w.sg));$('apthrw').classList.toggle('hide',!items.some(i=>i.w.cc!=null));$('aprecheck').classList.toggle('hide',!sampleFn||!items.some(i=>i.w.sg&&!i.w.zoom));const L=$('aplist');L.textContent='';
  for(const g of groups.slice(0,40)){const it=g[0];const r=document.createElement('div');r.className='apr';const inp=document.createElement('input');inp.type='text';inp.dir='auto';inp.value=it.w.t;
    const pgs=[...new Set(g.map(x=>x.p.idx+1))];const o=document.createElement('div');o.className='o';o.dir='auto';
    o.textContent=(g.length>1?`×${g.length} · `:'')+`${t('page')} ${pgs.slice(0,6).join(', ')}${pgs.length>6?'…':''}`+(it.w.o&&it.w.o!==it.w.t?` · OCR: ${it.w.o}`:it.w.sg?'':' · '+t('ap_none'))+(it.w.cc!=null?` · Claude ${it.w.cc}%`:'');
    const mid=document.createElement('div');mid.append(inp,o);
    const forms=new Map();for(const x of g){if(!forms.has(x.w.t))forms.set(x.w.t,[]);forms.get(x.w.t).push(x)}const off=new Set();
    const ok=document.createElement('button');ok.className='apok';const okTxt=()=>{const n=g.filter(x=>!off.has(x.w.t)).length;ok.textContent=n>1?`✓ ×${n}`:'✓';ok.disabled=!n};okTxt();ok.setAttribute('aria-label',t('accept'));
    if(forms.size>1){const d=document.createElement('details');d.className='forms';const su=document.createElement('summary');su.className='sm mute';su.textContent=t('ap_forms',{n:fmt(forms.size)});d.append(su);const box=document.createElement('div');box.className='fl';
      for(const [f,xs] of forms){const lb=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.checked=true;cb.onchange=()=>{cb.checked?off.delete(f):off.add(f);okTxt()};const sp=document.createElement('span');sp.className='book';sp.dir='auto';sp.textContent=f;const n=document.createElement('span');n.className='sm mute';n.textContent=xs.length>1?'×'+xs.length:'';lb.append(cb,sp,n);box.append(lb)}
      d.append(box);mid.append(d)}
    const doIt=()=>{const sel=g.filter(x=>!off.has(x.w.t));if(!sel.length)return;if(sel[0]!==g[0]){const rep0=g[0];if(inp.value.trim()===rep0.w.t){approveGroup(sel,sel[0].w.t)}else{const v=inp.value.trim(),nv=splitW(v);if(nv.core.startsWith(rep0.st.pfx)){const ns=nv.core.slice(rep0.st.pfx.length);for(const x of sel)approve(x,x.st.pre+x.st.pfx+ns+x.st.post,true);noteUserFix(rep0.w.t,v);saveBook()}}}else approveGroup(sel,inp.value);renderReview()};
    ok.onclick=doIt;inp.onkeydown=e=>{if(e.key==='Enter')doIt()};
    const go=document.createElement('button');go.textContent=LANG==='he'?'←':'→';go.title=t('page')+' '+(it.p.idx+1);go.onclick=()=>{cur=it.p.idx;renderReview().then(()=>{if(it.w._el){it.w._el.scrollIntoView({block:'center',behavior:'smooth'});hot(it.w)}})};
    r.append(mid,ok,go);L.append(r);cropFor(it.p,it.w,3000,46,true,true).then(c=>{if(c)r.prepend(c);else r.prepend(document.createElement('span'))})}
  if(groups.length>40){const m=document.createElement('div');m.className='sm mute';m.textContent=t('ap_more',{n:fmt(groups.length-40)});L.append(m)}}
$('apauto').onchange=()=>{book.autoCons=$('apauto').checked;saveBook();renderReview()};
$('aprecheck').onclick=()=>{let n=0;for(const it of clItems())if(it.w.sg&&!it.w.zoom){it.w.f='q';it.w.zoom=true;it.w.rechecked=true;delete it.w.sg;delete it.w.tries;n++;savePage(it.p)}toast(t('ap_requeued',{n:fmt(n)}));renderReview()};
$('apthr').onclick=()=>{const th=Math.max(0,Math.min(100,+$('apthrv').value||0));let n=0;for(const it of clItems())if(it.w.sg&&it.w.cc!=null&&it.w.cc>=th){approve(it,it.w.t);n++}saveBook();toast(t('ap_thr_done',{n:fmt(n)}));renderReview()};
$('apall').onclick=()=>{for(const it of clItems())if(it.w.sg)approve(it,it.w.t);saveBook();renderReview()};
function renderSheet(){const box=$('sheet');if(!box)return;const uf=Object.entries(book.userFix||{}).sort((a,b)=>b[1].n-a[1].n);const nq=[...new Set(Object.values(book.learnedNq||{}))];
  $('sheetsum').textContent=t('sheet_h',{n:fmt(uf.length+nq.length)});const L=$('sheetlist');L.textContent='';
  const row=(txt,sub,del)=>{const r=document.createElement('div');r.className='inline';r.style.justifyContent='space-between';const a=document.createElement('span');a.className='book';a.dir='auto';a.style.fontSize='18px';a.textContent=txt;
    const m=document.createElement('span');m.className='sm mute';m.textContent=sub;const x=document.createElement('button');x.textContent='✕';x.title=t('del');x.style.minHeight='30px';x.onclick=()=>{del();saveBook();renderSheet()};r.append(a,m,x);L.append(r)};
  for(const [to,e] of uf.slice(0,200))row(to,(e.from&&e.from!==to?'≠ '+e.from+' · ':'')+t('sheet_mine')+(e.n>1?' ×'+e.n:''),()=>{delete book.userFix[to]});
  for(const to of nq.slice(0,200))row(to,t('sheet_claude'),()=>{for(const k in book.learnedNq)if(book.learnedNq[k]===to)delete book.learnedNq[k]});
  if(!uf.length&&!nq.length){const d=document.createElement('div');d.className='sm mute';d.textContent=t('sheet_empty');L.append(d)}}
function renderBudget(){const n=book.batches||0,cap=book.cap||0;const bu=$('bused');bu.textContent=(n===1?t('req_1'):t('req_n',{n:fmt(n)}))+' ';const sp=document.createElement('span');sp.className='sm mute';sp.style.fontWeight='400';sp.textContent=cap?t('req_of',{n:fmt(cap)}):'· '+t('no_cap');bu.append(sp);
  $('bmeter').parentElement.classList.toggle('hide',!cap);$('bmeter').style.width=Math.min(100,cap?n/cap*100:0)+'%';
  const done=pages.filter(p=>p.status==='done').length;const st=$('bstats');st.textContent='';
  for(const x of[t('b_pages',{a:fmt(done),b:fmt(pages.length)}),t('tok_used',{n:fmt(book.batches||0)}),t('b_learned',{n:fmt(book.learnedHits||0)}),t('b_left',{n:fmt(countQ())}),t('b_est',{n:fmt(reqAll())})]){const d=document.createElement('div');d.textContent=x;st.append(d)}
  renderPause()}
function renderPause(){const P=book&&book.paused;const box=$('qpause');if(!P){box.classList.add('hide');return}box.classList.remove('hide');
  const when=new Date(P.at).toLocaleString(LANG==='he'?'he-IL':'en-US',{weekday:'short',hour:'2-digit',minute:'2-digit'});
  $('qpausetxt').textContent=t(P.why==='limit'?'p_limit':P.why==='cap'?'p_cap':'p_busy',{when,n:fmt(countQ()),cap:fmt(book.cap||0)});
  $('qresume').classList.toggle('hide',P.why==='cap')}
function setPause(why){book.paused={at:Date.now(),why};saveBook();renderPause()}
function clearPause(){if(book.paused&&book.paused.why!=='cap'){delete book.paused;saveBook();renderPause()}}
$('qresume').onclick=()=>{delete book.paused;saveBook();renderPause();$('sendall').click()};
const capHit=()=>book.cap&&(book.batches||0)>=book.cap;
$('sendq').onclick=()=>{sendBatch(nextBatch())};
$('sendall').onclick=async()=>{qAbort=new AbortController();const sig=qAbort.signal;$('stopq').classList.remove('hide');
  // keep going until the queue is empty: words that pages still being read add to it are picked up too; a passing error or a busy moment is waited out
  const nap=ms=>new Promise(r=>{const tm=setTimeout(r,ms);sig.addEventListener('abort',()=>{clearTimeout(tm);r()},{once:true})});
  const wait=async(sec)=>{for(let k=sec;k>0&&!sig.aborted;k--){$('qstatus').textContent=t('q_wait',{s:k});await nap(1000)}$('qstatus').textContent=''};
  const worker=async(k)=>{if(k)await nap(1500*k); // start a moment apart
    let stall=0,errs=0,busy=0;
    while(!sig.aborted){const batch=nextBatch();if(!batch.length){if(qN>0){await nap(1500);if(nextBatch().length)continue}break}
      const snap=()=>batch.map(i=>i.w.f+(i.w.zoom?'z':'')+(i.w.tries||0)+i.w.t).join('|');const before=snap();
      const ok=await sendBatch(batch,sig,true);if(sig.aborted)break;
      if(!ok){if(!sampleFn)break;
        if(book.paused&&book.paused.why==='busy'&&live>1){live--;delete book.paused;renderPause();toast(t('par_down',{n:live}));book.parOK=live;$('parok').textContent=t('par_ok',{n:live});saveBook();break} // too many at once: this one bows out, the rest go on
        if(book.paused){if(book.paused.why==='busy'&&busy<5){busy++;await wait(60*busy);if(sig.aborted)break;delete book.paused;saveBook();renderPause();continue}break} // usage limit or your request cap: stop and wait for you
        if(++errs>=4)break;await wait(10*errs);continue}
      errs=0;busy=0;if(snap()===before){if(++stall>=3)break}else stall=0}};
  const N=Math.max(1,Math.min(8,+book.par||2));let live=N;await Promise.all(Array.from({length:N},(_,k)=>worker(k)));
  $('stopq').classList.add('hide');renderQueue()};
$('stopq').onclick=()=>{if(qAbort)qAbort.abort();if(curCtl)curCtl.abort();for(const c of ctls)c.abort()};
let curCtl=null;
// Hebrew abbreviations carry a gershayim that is often typed as a plain " (צה"ל), which breaks JSON; a long reply can also be cut off.
// Escape quotes that are not JSON's own, and keep every complete row of a cut-off list.
function fixQuotes(t){let o='',ins=false;for(let i=0;i<t.length;i++){const c=t[i];if(c==='\\'&&ins){o+=c+(t[i+1]||'');i++;continue}
    if(c!=='"'){o+=c;continue}
    if(!ins){ins=true;o+=c;continue}
    let k=i+1;while(k<t.length&&/\s/.test(t[k]))k++;const nx=t[k];
    if(nx===undefined||nx===','||nx===':'||nx==='}'||nx===']'){ins=false;o+=c}else o+='\\"'}return o}
// every complete JSON list or object in a reply, in order (Claude sometimes writes one, then words, then a corrected one)
function jsonValues(tx){const out=[];let i=0;while(i<tx.length){const c=tx[i];if(c!=='['&&c!=='{'){i++;continue}
    const t=fixQuotes(tx.slice(i));let depth=0,ins=false,end=-1;for(let k=0;k<t.length;k++){const ch=t[k];if(ins){if(ch==='\\'){k++;continue}if(ch==='"')ins=false;continue}
      if(ch==='"')ins=true;else if(ch==='['||ch==='{')depth++;else if(ch===']'||ch==='}'){depth--;if(depth===0){end=k;break}}}
    if(end<0)break;let v;try{v=JSON.parse(t.slice(0,end+1))}catch(_){i++;continue}out.push(v);
    // move past this value in the original text: count the same number of closing brackets
    let d=0,ins2=false,k2=i;for(;k2<tx.length;k2++){const ch=tx[k2];if(ch==='['||ch==='{')d++;else if(ch===']'||ch==='}'){d--;if(d===0)break}}i=k2+1}
  return out}
function looseJSON(tx){tx=String(tx||'');{const vs=jsonValues(tx).filter(v=>Array.isArray(v)?v.length:v&&typeof v==='object'&&Object.keys(v).length);if(vs.length)return vs[vs.length-1]} /* the last full answer wins */const i=Math.min(...['[','{'].map(a=>{const k=tx.indexOf(a);return k<0?1e9:k}));if(i>=1e9)return undefined;
  const arr=tx[i]==='[';const j=tx.lastIndexOf(arr?']':'}');const tries=[];if(j>i)tries.push(tx.slice(i,j+1));
  if(arr){const k=tx.lastIndexOf('}');if(k>i)tries.push(tx.slice(i,k+1)+']')} // cut off mid-list: keep the complete rows
  for(const s of tries)for(const f of [x=>x,fixQuotes]){try{return JSON.parse(f(s))}catch(_){}}
  if(arr){const k=tx.lastIndexOf('}');if(k>i){let s=tx.slice(i,k+1);for(let n=0;n<40&&s.length;n++){try{return JSON.parse(fixQuotes(s)+']')}catch(_){}const c=s.lastIndexOf('},');if(c<0)break;s=s.slice(0,c+1)}}}
  return undefined}
async function askJSON(prompt,opts){try{return await sampleFn.json(prompt,opts)}catch(e){if(!e||e.code!=='invalid_json')throw e;
    for(const k of ['text','raw','reply','output']){if(e[k]){const v0=looseJSON(e[k]);if(v0!==undefined)return v0}}
    // Claude answered in words instead of JSON: ask again as plain text and pull the JSON out of the reply ourselves
    const r=await sampleFn(prompt+'\n\nReply with the JSON only, no other words. Settle each word before you answer: do not correct yourself after the JSON.',opts);const tx=String((r&&r.text)||'');
    const v=looseJSON(tx);if(v!==undefined)return v;
    const er=new Error('the reply held no JSON value'+(tx?' · '+tx.replace(/\s+/g,' ').slice(0,90):''));er.code='invalid_json';throw er}}
function claudeErr(e){if(!e||e.code==='cancelled')return;console.warn('claude error',e);const det=' ('+String(e.code||e.name||'error')+(e.message?': '+String(e.message).slice(0,140):'')+')';if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed','images_unavailable'].includes(e.code)){sampleFn=null;renderQueue();toast(t('no_claude'));return}
  if(e.code==='rate_limited'){setPause(e.reason==='usage_limit'?'limit':'busy');return}if(e.code==='session_expired'){setPause('busy');toast(t('claude_err')+det);return}toast(t('claude_err')+det)}
async function sendBatch(items,sig,par,retry){if(!sampleFn||!items.length||(qBusy&&!par))return false;const est=estBatch(items);
  if(capHit()){setPause('cap');return false}
  qN++;qBusy=true;for(const i of items)inflight.add(i.w);const myCtl=new AbortController();ctls.add(myCtl);if(sig)sig.addEventListener('abort',()=>myCtl.abort(),{once:true});
  let fin=false;const done=()=>{if(fin)return;fin=true;qN=Math.max(0,qN-1);qBusy=qN>0;for(const i of items)inflight.delete(i.w);ctls.delete(myCtl);if(curCtl===myCtl)curCtl=null;if(!qN)$('qstatus').textContent=''};
  renderQueue();const zoomMode=items.every(i=>i.w.zoom);$('qstatus').textContent=(zoomMode?t('zoom_q'):LANG==='he'?'Claude חושב…':'Claude is thinking…')+(qN>1?' '+t('q_par',{n:qN}):'');
  try{const lineMode=!zoomMode&&items.some(i=>i.w.ln);
    // build sheet
    const rh=zoomMode?ZOOM_H:lineMode?44:ROW_H;const crops=[];for(const it of items){crops.push(await cropFor(it.p,it.w,SHEET_W-60,rh))}const sh=document.createElement('canvas');sh.width=SHEET_W;sh.height=items.length*(rh+8)+8;const g=sh.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,sh.width,sh.height);
    g.font='bold 22px Arial';g.fillStyle='#1d4ed8';
    crops.forEach((c,i)=>{const y=8+i*(rh+8);g.fillText(String(i+1),8,y+rh*.7);if(c)g.drawImage(c,SHEET_W-c.width-8,y);g.strokeStyle='#ddd';g.beginPath();g.moveTo(0,y+rh+4);g.lineTo(SHEET_W,y+rh+4);g.stroke()});
    const blob=await toBlob(sh,.9);
    const ctx=items.map((it,i)=>`${i+1}. ${contextOf(it)}`).join('\n');const sheet=styleSheet(ctx);
    const prompt=lineMode?
`You are transcribing a scanned ${book.eng?'Hebrew book that may contain some English':'Hebrew book'}.
The image has numbered rows (blue number at the left). Each row is one printed line cut from a scanned page.
${({full:'The book is fully vocalized. For each row, write the line exactly as printed, WITH all niqqud (vowel points) and punctuation, in logical reading order.',
partial:'In this book only some words carry niqqud (vowel points), such as names or quotations. For each row, write the line exactly as printed, in logical reading order: copy the niqqud on the words that have it, mark for mark, and write the words that are printed without niqqud without any. Never add vowel points that are not printed.',
none:'The book has no niqqud. For each row, write the line exactly as printed, plain letters and punctuation, in logical reading order.',
drop:'For each row, write the line exactly as printed, in logical reading order, but WITHOUT niqqud: leave out any vowel points, keep every letter and punctuation mark.'})[niqOut()]}
${sheet}Rough OCR of each line (may contain errors and usually lacks niqqud):
${ctx}
Reply with only a JSON array, one object per row: [{"n":1,"text":"...","unsure":[{"w":"...","conf":60}]}]. In "unsure" list (with your confidence 0-100) only the words of your text whose printed letters or marks you could not make out, spelled exactly as in your text; use [] when you could read the whole line (the usual case). Hebrew words often allow several pronunciations or meanings: that is NOT uncertainty, because you are copying printed letters, not interpreting them. A name or foreign word you do not recognize is NOT uncertain when its printed letters are clear: copy it. Doubt only what you cannot see: a letter or mark that is blurred, broken, cut off or covered. Normally well over 98% of words are certain. If a row is unreadable use "text":null.`:
`You are correcting OCR mistakes in a ${book.eng?'Hebrew book that may contain some English':'Hebrew book'}.
${zoomMode?'The image has numbered rows (blue number at the left). Each row shows ONE word from a scanned page, enlarged, highlighted in orange, with a little of its line around it. A first quick reading of these words was uncertain; the word inside ⟦ ⟧ below is that first reading and may be wrong. Look closely at every letter and every vowel mark.':'The image has numbered rows (blue number at the left). Each row is cut from a scanned page; the uncertain word is highlighted in orange.'}
Below, each row's OCR text is given with the uncertain word in ⟦ ⟧. Use both the image and the sentence context.${sheet}
${ctx}
For each row give the exact text of the highlighted word as printed, with attached punctuation${niqOut()==='full'?' and niqqud':niqOut()==='partial'?', and with its niqqud (vowel points) exactly as printed when the word has any; check every vowel mark carefully, and add none if the word is printed without niqqud':', without niqqud'}. If the highlight covers several words, give them separated by spaces. If the OCR was already right, repeat it.
Reply with only a JSON array: [{"n":1,"w":"...","sure":true,"conf":97}]. "conf" is your confidence 0-100 that "w" matches the print exactly. Set "sure":false only when you cannot make out the printed letters or marks; a person will check those few. Give your best reading either way. Hebrew words often allow several pronunciations or meanings: that is NOT uncertainty, because you are copying printed letters, not interpreting them. A name or foreign word you do not recognize is NOT uncertain when its printed letters are clear: copy it. Doubt only what you cannot see: a letter or mark that is blurred, broken, cut off or covered. Normally well over 98% of words are certain. Use "w":null if unreadable.`;
    curCtl=myCtl;
    const res=await askJSON(prompt,{images:[blob],modelTier:book.tier||'default',signal:myCtl.signal});
    book.used=(book.used||0)+est;book.batches=(book.batches||0)+1;clearPause();
    const arr=Array.isArray(res)?res:(res&&Array.isArray(res.items)?res.items:[]);const touched=new Set();
    const answered=new Set(),conv=new Set();
    for(const r of arr){const i=(+r.n)-1;const it=items[i];if(!it)continue;answered.add(it);const v=lineMode?r.text:r.w;if(v==null||typeof v!=='string'||!v.trim())continue;
      const w=it.w;let nv=v.replace(BIDI_MARKS,'').replace(/\s+/g,' ').trim();if(niqOut()==='drop')nv=nv.replace(NIQ,'');
      if(lineMode&&w.ln){ // split Claude's line into words; the words it doubts go to the person
        const dconf=new Map();const doubt=new Set((Array.isArray(r.unsure)?r.unsure:[]).map(x=>{const ww=String(x&&typeof x==='object'?x.w:x).replace(BIDI_MARKS,'').trim();if(x&&typeof x==='object'&&isFinite(+x.conf))dconf.set(ww,+x.conf);return ww}).filter(Boolean));const bare=x=>x.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}\p{M}]+$/gu,'');
        const nt=nv.split(' ').map(x=>{const d=doubt.has(x)||doubt.has(bare(x));const o={t:x,c:100,b:w.b,f:d?'q':'fx',zoom:d||undefined};if(d){const cc=dconf.get(x)??dconf.get(bare(x));if(cc!=null)o.cc=Math.round(cc);decided(o)}return o}); // doubtful words go back for an enlarged look before a person sees them
        const bi=it.b.toks.indexOf(w);if(bi>=0)it.b.toks.splice(bi,1,...nt);refineBoxes(it.p);touched.add(it.p);continue}
      if(isFinite(+r.conf))w.cc=Math.round(+r.conf);const unsure=r.sure===false;
      if(unsure&&!w.zoom){w.o=w.o||w.t;w.t=nv;w.zoom=true;delete w.tries;conv.add(it);decided(w);touched.add(it.p);continue} // first doubt: one more, enlarged look
      if(unsure){w.o=w.o||w.t;w.t=nv;w.f='cl';w.sg=true;decided(w);touched.add(it.p);continue} // Claude's own doubt: suggestion kept, a person decides; nothing is learned
      if(!w.ln&&!w.zoom&&nv!==w.t&&!w.nq)book.learned[w.t]=nv;if(w.nq&&!/\s/.test(nv)){const a=splitW(w.t),b=splitW(nv);if(NIQ1.test(b.core)&&skel(b.core).length>=2){book.learnedNq=book.learnedNq||{};book.learnedNq[skel(b.core)]=b.core;if(skel(a.core).length>=3)book.learnedNq[skel(a.core)]=b.core}}w.o=w.o||w.t;w.t=nv;w.f='fx';w.ln=false;touched.add(it.p)}
    for(const it of items)if(it.w.f==='q'&&!conv.has(it)){if(!answered.has(it)&&!(it.w.tries>=1)){it.w.tries=(it.w.tries||0)+1;touched.add(it.p);continue}it.w.f='cl';decided(it.w);touched.add(it.p)} // skipped rows get one more try; explicit 'unreadable' goes to a person // Claude could not read it: leave it for a person, never resend
    for(const p of touched){for(const q of pages)if(q!==p&&q.status==='done'){/* apply new learning lazily */}await savePage(p)}
    // reuse learned fixes elsewhere right away
    let reused=0;for(const p of pages){if(p.status!=='done')continue;let ch=false;for(const b of p.blocks)for(const w of b.toks){if(w.f!=='q'||w.ln)continue;const v=w.nq?niqLookup(w):book.learned[w.t];if(v){w.o=w.t;w.t=v;w.f='au';reused++;ch=true}}if(ch)await savePage(p)}
    book.learnedHits=(book.learnedHits||0)+reused;await saveBook();done();renderReview();return true}
  catch(e){done();
    const generic=e&&e.code!=='cancelled'&&e.code!=='rate_limited'&&!['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed','images_unavailable','session_expired'].includes(e.code);
    if(generic&&!retry&&!(sig&&sig.aborted)){console.warn('claude error, retrying once',e);await new Promise(r=>setTimeout(r,4000));return await sendBatch(items,sig,true,true)} // a one-off failure: try the same batch once more
    if(e&&e.code==='invalid_json'&&retry){ // still no usable answer: don't stall the queue on this batch. Words get a smaller, enlarged look; those already enlarged go to you
      const tp=new Set();for(const it of items){const w=it.w;if(w.f!=='q')continue;if(w.ln){w.f='cl'}else if(!w.zoom)w.zoom=true;else{w.f='cl';w.sg=w.o!=null&&w.o!==w.t}tp.add(it.p)}
      for(const p of tp)await savePage(p);toast(t('claude_err')+' ('+e.message+')');renderQueue();renderReview();return true}
    claudeErr(e);renderQueue();return false}
  finally{done()}}
async function claudePage(p,sig,par){if(!sampleFn||!imgOK||p.status!=='done'||(qBusy&&!par))return false;
  const bm=await pageCanvas(p);if(!bm)return;let lim={maxCount:1};try{lim=(await sampleFn.limits()).images||lim}catch(e){}
  const parts=lim.maxCount>=2?2:1;const blobs=[];const ov=Math.round(bm.height*.03);
  for(let i=0;i<parts;i++){const y0=Math.max(0,Math.round(bm.height*i/parts)-(i?ov:0)),y1=Math.min(bm.height,Math.round(bm.height*(i+1)/parts)+(i<parts-1?ov:0));const c=document.createElement('canvas');c.width=bm.width;c.height=y1-y0;c.getContext('2d').drawImage(bm,0,y0,bm.width,y1-y0,0,0,c.width,c.height);blobs.push(await toBlob(c,.88))}
  const est=Math.round(parts*1600+700+p.blocks.reduce((a,b)=>a+b.toks.length,0)*6);
  if(capHit()){setPause('cap');return false}
  qN++;qBusy=true;const myCtl=new AbortController();ctls.add(myCtl);if(sig)sig.addEventListener('abort',()=>myCtl.abort(),{once:true});
  let fin=false;const done=()=>{if(fin)return;fin=true;qN=Math.max(0,qN-1);qBusy=qN>0;ctls.delete(myCtl);if(curCtl===myCtl)curCtl=null;if(!qN)$('qstatus').textContent=''};
  renderQueue();if(!par)$('qstatus').textContent=LANG==='he'?'Claude קורא את הדף…':'Claude is reading the page…';
  const sheetP=styleSheet(p.blocks.map(b=>b.toks.map(w=>w.t).join(' ')).join(' '),60);
  const prompt=`Transcribe this scanned book page${parts>1?' (given as '+parts+' images, top to bottom, slightly overlapping: do not repeat the overlap)':''}. The book is in Hebrew${book.eng?', possibly with some English':''}.
Write the text exactly as printed, in logical reading order${niqOut()==='full'?', keeping all niqqud exactly as printed':niqOut()==='partial'?', copying niqqud only on the words where it is printed and adding none elsewhere':niqOut()==='drop'?', without niqqud':''}. For two-column pages read the right column first.
${sheetP}Leave out running headers, running footers and page numbers. Join lines into paragraphs (no line breaks inside a paragraph)${book.play?', except inside a song or poem in a speech: there put \\n between its lines, and \\n\\n where an empty line separates two stanzas':''}.
Reply with only JSON: {"cont":true|false,"blocks":[{"k":${book.play?'"h1"|"h2"|"spk"|"say"|"dir"|"ct"|"fn"':'"h1"|"h2"|"p"|"fn"'},"t":"..."}],"unsure":["..."]}
In "unsure" list only words whose printed letters or marks you could not make out, spelled exactly as in your text; [] if none (the usual case). Hebrew words often allow several pronunciations or meanings: that is NOT uncertainty, because you are copying printed letters, not interpreting them. Doubt only what you cannot see: a letter or mark that is blurred, broken, cut off or covered. Normally well over 98% of words are certain.
k: h1 chapter title, h2 heading, ${book.play?'spk the speaker\'s name line (with any note in brackets after it, e.g. "אלבוס (מבולבל)"), say what that speaker says (each speech its own block; a speech that goes on after a stage direction is a new say block), dir a stage direction (each paragraph its own block), ct a centered line or paragraph that is not a heading,':'p paragraph,'} fn footnote (start it with its marker, e.g. "1. ..."). cont = true if the first paragraph clearly continues a sentence from the previous page.`;
  let ok=false;try{curCtl=myCtl;const r=await askJSON(prompt,{images:blobs,modelTier:book.tier||'default',signal:myCtl.signal});
    book.used=(book.used||0)+est;book.batches=(book.batches||0)+1;clearPause();
    if(r&&Array.isArray(r.blocks)){p.blocks=r.blocks.filter(b=>b&&typeof b.t==='string'&&b.t.trim()).map(b=>{const k=['h1','h2','p','fn'].concat(book.play?['spk','say','dir','ct']:[]).includes(b.k)?b.k:'p';
      const raw=String(b.t).replace(BIDI_MARKS,'').split('\n').map(x=>x.replace(/\s+/g,' ').trim());const toks=[],lb=[],gap=[];let blank=false;
      for(const x of raw){if(!x){blank=true;continue}if(blank&&lb.length)gap.push(toks.length);blank=false;lb.push(toks.length);toks.push(...x.split(' ').map(w=>({t:w,c:100,f:'fx'})))}
      const o={k,toks};if(k==='say'&&lb.length>1){o.lb=lb;if(gap.length)o.gap=gap}return o});p.cont=!!r.cont;p.src='claude';placeFigs(p);{const doubt=new Set((Array.isArray(r.unsure)?r.unsure:[]).map(x=>String(x).trim()));if(doubt.size)for(const b of p.blocks)for(const w of b.toks)if(doubt.has(w.t)||doubt.has(w.t.replace(/[^\p{L}\p{M}]+$/u,''))){w.f='cl';w.sg=true}}await savePage(p);ok=true;if(!par)toast(t('pg_claude_done'))}
    await saveBook()}catch(e){if(!(par&&e&&e.code==='cancelled'))claudeErr(e)}finally{done();if(!par||pages[cur]===p)renderReview()}return ok}
// the whole book, page after page (several at once, as set in "Requests at once"); pages Claude already read are left alone
$('claudeall').onclick=async()=>{if(!book||!sampleFn||!imgOK||qBusy)return;const todo=pages.filter(p=>p.status==='done'&&!p.skip&&!p.asImg&&p.src!=='claude');
  if(!todo.length){toast(t('all_claude_none'));return}if(!await ask(t('all_claude_ok',{n:fmt(todo.length)}),{ok:t('all_claude')}))return;
  qAbort=new AbortController();const sig=qAbort.signal;$('stopq').classList.remove('hide');
  const nap=ms=>new Promise(r=>{const tm=setTimeout(r,ms);sig.addEventListener('abort',()=>{clearTimeout(tm);r()},{once:true})});
  let next=0,doneN=0,live=Math.max(1,Math.min(8,+book.par||2));const show=()=>{$('qstatus').textContent=t('all_claude_prog',{d:fmt(doneN),n:fmt(todo.length)})+(qN>1?' '+t('q_par',{n:qN}):'')};show();
  const worker=async k=>{if(k)await nap(1500*k);let errs=0,busy=0;
    while(!sig.aborted){const i=next++;if(i>=todo.length)break;const p=todo[i];
      let ok=await claudePage(p,sig,true);if(sig.aborted)break;
      if(!ok){if(book.paused&&book.paused.why==='busy'&&live>1){live--;delete book.paused;renderPause();toast(t('par_down',{n:live}));book.parOK=live;saveBook();todo.push(p);break}
        if(book.paused){if(book.paused.why==='busy'&&busy<5){busy++;await nap(60000*busy);delete book.paused;renderPause();todo.push(p);continue}break}
        if(++errs>=4)break;todo.push(p);await nap(10000*errs);continue}
      errs=0;busy=0;doneN++;show();renderQueue()}};
  await Promise.all(Array.from({length:live},(_,k)=>worker(k)));
  await autoJoin(); /* pages came back in any order: link paragraphs across pages once all are in */
  $('stopq').classList.add('hide');$('qstatus').textContent='';renderQueue();renderReview();if(!sig.aborted)toast(t('all_claude_done',{n:fmt(doneN)}))};


/* ---------- find and replace across the book (exact text, niqqud included) ---------- */
const frEsc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function frRe(q,whole){const plain=!NIQ1.test(q); // no niqqud typed: match the letters whatever niqqud they carry; with niqqud: match exactly
  q=q.normalize('NFC');const AP=/['׳’`]/,M='[\\u0591-\\u05C7]*';
  // a geresh can be typed four ways and often carries a stray vowel (ג'ֶ instead of גֶ'): match all of them
  const body=[...q].map(ch=>AP.test(ch)?"['׳’`]"+(plain?M:''):frEsc(ch)+(plain&&/\p{L}/u.test(ch)?M:'')).join('');
  return new RegExp((whole?'(?<![\\p{L}\\p{M}])':'')+body+(whole?'(?![\\p{L}\\p{M}])':''),'gu')}
function frFind(q,whole){const out=[];if(!q)return out;const re=frRe(q,whole);
  for(const p of pages){if(p.status!=='done'||!p.blocks)continue;p.blocks.forEach((b,bi)=>{if(b.k==='fig'||!b.toks.length)return;const tx=b.toks.map(w=>w.t.normalize('NFC')).join(' ');re.lastIndex=0;let m;while((m=re.exec(tx))){out.push({p,bi,at:m.index,len:m[0].length,tx});if(!m[0].length)re.lastIndex++}})}return out}
let frLast=null;
// replacements can be undone later too, even after a reload: the last 15 are kept with the book
const frKey=()=>book.id+':frhist';
async function frHist(){try{const v=await dbGet('imgs',frKey());return v?JSON.parse(v):[]}catch(e){return[]}}
async function frSetHist(h){try{await dbPut('imgs',JSON.stringify(h.slice(-15)),frKey())}catch(e){}}
async function frUndoUI(){const h=book?await frHist():[];const last=h[h.length-1];$('frundo').classList.toggle('hide',!last);if(last)$('frundo').textContent=t('fr_undo_x',{q:last.q,r:last.r,n:fmt(last.n)})}
function frRender(){const q=$('frq').value,whole=$('frw').checked,box=$('frlist');box.textContent='';const hits=frFind(q,whole);
  const np=new Set(hits.map(h=>h.p)).size;$('frcount').textContent=q?(hits.length?t('fr_n',{n:fmt(hits.length),p:fmt(np)}):t('fr_none')):'';$('frgo').disabled=!q||!hits.length;
  for(const h of hits.slice(0,60)){const r=document.createElement('button');r.type='button';r.className='frhit';const L=h.len,a=Math.max(0,h.at-22),z=Math.min(h.tx.length,h.at+L+22);
    const pg=document.createElement('span');pg.className='sm mute';pg.textContent=t('fr_pg',{n:h.p.idx+1})+' ';const s1=document.createElement('span');s1.className='book';s1.dir='rtl';
    s1.append((a?'…':'')+h.tx.slice(a,h.at));const mk=document.createElement('mark');mk.textContent=h.tx.slice(h.at,h.at+L);s1.append(mk,h.tx.slice(h.at+L,z)+(z<h.tx.length?'…':''));
    r.append(pg,s1);r.onclick=()=>{cur=h.p.idx;renderReview()};box.append(r)}
  if(hits.length>60){const m=document.createElement('div');m.className='sm mute';m.textContent=t('fr_more',{n:fmt(hits.length-60)});box.append(m)}
  // the whole words the matches sit in, so you can see (and pick) exactly which words will change
  const forms=new Map();for(const h of hits){let a=h.at,z=h.at+h.len;while(a>0&&!/\s/.test(h.tx[a-1]))a--;while(z<h.tx.length&&!/\s/.test(h.tx[z]))z++;
    const w=h.tx.slice(a,z).replace(/^[^\p{L}\p{M}'׳’]+|[^\p{L}\p{M}'׳’]+$/gu,'');forms.set(w,(forms.get(w)||0)+1)}
  const fb=$('frforms');fb.textContent='';if(forms.size>1){const l=document.createElement('span');l.className='sm mute';l.textContent=t('fr_forms');fb.append(l);
    for(const [w,c] of [...forms].sort((a,b)=>b[1]-a[1]).slice(0,40)){const ch=document.createElement('button');ch.type='button';ch.className='frchip';ch.textContent=w+(c>1?' ×'+c:'');ch.title=t('fr_form_tip');
      ch.onclick=()=>{$('frq').value=w;$('frw').checked=true;frRender()};fb.append(ch)}}}
async function frReplace(){const q=$('frq').value,r=$('frr').value,whole=$('frw').checked;if(!q)return;const re=frRe(q,whole);const undo=[];let n=0;const tp=new Set();
  for(const p of pages){if(p.status!=='done'||!p.blocks)continue;for(const b of p.blocks){if(b.k==='fig'||!b.toks.length)continue;
    const old=b.toks.map(w=>Object.assign({},w));
    if(!/\s/.test(q)&&!/\s/.test(r)){let ch=false;for(const w of b.toks){const wn=w.t.normalize('NFC');re.lastIndex=0;if(!re.test(wn))continue;w.t=wn;re.lastIndex=0;const c=(w.t.match(re)||[]).length;re.lastIndex=0;w.t=w.t.replace(re,r);n+=c;ch=true;if(w.f==='q'||w.f==='cl'){w.f='ed';delete w.sg}else if(!w.f)w.f='ed'}
      b.toks=b.toks.filter(w=>w.t.trim());if(ch){undo.push({p,b,old});tp.add(p)}}
    else{const tx=b.toks.map(w=>w.t.normalize('NFC')).join(' ');re.lastIndex=0;const c=(tx.match(re)||[]).length;if(!c)continue;re.lastIndex=0;const nw=tx.replace(re,r).split(/\s+/).filter(Boolean);
      const pool=[...b.toks];b.toks=nw.map(x=>{const i=pool.findIndex(w=>w.t===x);if(i>=0)return pool.splice(i,1)[0];return {t:x,c:100,f:'ed'}});n+=c;undo.push({p,b,old});tp.add(p)}}}
  for(const p of tp)await savePage(p);if(!/\s/.test(q)&&r&&!/\s/.test(r)&&NIQ1.test(q))noteUserFix(q,r); // Claude learns it for the pages still to come
  if(undo.length){const h=await frHist();h.push({q,r,whole,n,at:Date.now(),items:undo.map(u=>({i:u.p.idx,bi:u.p.blocks.indexOf(u.b),old:u.old.map(w=>{const o={};for(const k in w)if(k[0]!=='_')o[k]=w[k];return o}),now:u.b.toks.map(w=>w.t).join(' ')}))});await frSetHist(h)}
  await frUndoUI();await saveBook();rebuildFreq();toast(t('fr_done',{n:fmt(n)}));renderReview();frRender()}
async function frUndo(){const h=await frHist();const op=h.pop();if(!op)return;const tp=new Set();let back=0,miss=0;
  for(const u of op.items){const p=pages[u.i];if(!p||!p.blocks){miss++;continue}const txt=b=>b.toks.map(w=>w.t).join(' ');
    let b=p.blocks[u.bi];if(!b||txt(b)!==u.now)b=p.blocks.find(x=>txt(x)===u.now); // the block may have moved since
    if(!b){miss++;continue}b.toks=u.old;back++;tp.add(p)}
  for(const p of tp)await savePage(p);await frSetHist(h);await frUndoUI();rebuildFreq();toast(miss?t('fr_undone_part',{n:fmt(back),m:fmt(miss)}):t('fr_undone'));renderReview();frRender()}
{let tm=null;const go=()=>{clearTimeout(tm);tm=setTimeout(frRender,250)};$('frq').addEventListener('input',go);$('frw').onchange=frRender;$('frgo').onclick=frReplace;$('frundo').onclick=frUndo;
  $('frq').addEventListener('keydown',e=>{if(e.key==='Enter')frRender()});$('frbox').addEventListener('toggle',()=>{if($('frbox').open)frUndoUI()});$('frr').addEventListener('keydown',e=>{if(e.key==='Enter'&&!$('frgo').disabled)frReplace()})}



/* questions are asked on the page itself: the artifact frame doesn't allow browser pop-ups */
function ask(msg,opt={}){return new Promise(res=>{const bg=document.createElement('div');bg.className='askbg';const box=document.createElement('div');box.className='askbox';box.setAttribute('role','dialog');
  const m=document.createElement('div');m.textContent=msg;box.append(m);let inp=null;
  if(opt.input!=null){inp=document.createElement('input');inp.type=opt.type||'text';inp.value=opt.input;if(opt.min!=null)inp.min=opt.min;if(opt.max!=null)inp.max=opt.max;box.append(inp)}
  const row=document.createElement('div');row.className='askrow';const ok=document.createElement('button');ok.className='pri';ok.textContent=opt.ok||t('ask_ok');const no=document.createElement('button');no.textContent=t('ask_cancel');row.append(ok,no);box.append(row);bg.append(box);document.body.append(bg);
  const end=v=>{bg.remove();document.removeEventListener('keydown',kd,true);res(v)};const kd=e=>{if(e.key==='Escape'){e.stopPropagation();end(null)}else if(e.key==='Enter'){e.preventDefault();e.stopPropagation();end(inp?inp.value:true)}};
  document.addEventListener('keydown',kd,true);ok.onclick=()=>end(inp?inp.value:true);no.onclick=()=>end(null);bg.onclick=e=>{if(e.target===bg)end(null)};setTimeout(()=>(inp||ok).focus(),0)})}
/* ---------- replace one page with a better scan (an image, or a page of another PDF) ---------- */
async function replacePage(p,file){let blob=null;
  if(/pdf$/i.test(file.type)||/\.pdf$/i.test(file.name)){const d=await PDFJS.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;let n=1;
    if(d.numPages>1){const a=await ask(t('rep_which',{n:d.numPages}),{input:String(Math.min(p.idx+1,d.numPages)),type:'number',min:1,max:d.numPages});if(a==null)return false;n=Math.max(1,Math.min(d.numPages,parseInt(a,10)||1))}
    const pg=await d.getPage(n);const v1=pg.getViewport({scale:1});const vp=pg.getViewport({scale:Math.min(8,3400/v1.width)}); // render big: the page is recognized from this
    const c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:vp}).promise;
    blob=await new Promise(r=>c.toBlob(r,'image/png'));d.destroy&&d.destroy()}
  else{try{const bm=await createImageBitmap(file);bm.close&&bm.close();blob=file}catch(e){toast(t('rep_bad'));return false}}
  if(!blob)return false;await dbPut('imgs',blob,book.id+':src:'+p.idx);repCache.set(book.id+':src:'+p.idx,blob);p.rep=true;p.repName=file.name;delete p.skip;await savePage(p);return true}
async function unreplacePage(p){await dbDel('imgs',book.id+':src:'+p.idx).catch(()=>{});repCache.delete(book.id+':src:'+p.idx);delete p.rep;delete p.repName;await savePage(p)}
$('replacepg').onclick=()=>$('repfile').click();
$('repfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!book)return;const p=pages[cur];$('replacepg').disabled=true;
  try{if(!await replacePage(p,f))return;toast(t('rep_wait'));const s=await getScheduler();await processPage(p,s,true);imgCache.delete(book.id+':'+p.idx);toast(t('rep_done'));renderReview();renderQueue()}
  catch(err){toast(t('ocr_fail',{e:err.message||err}))}finally{$('replacepg').disabled=false}};
$('unreppg').onclick=async()=>{const p=pages[cur];if(!p.rep)return;$('unreppg').disabled=true;try{await unreplacePage(p);const s=await getScheduler();await processPage(p,s,true);imgCache.delete(book.id+':'+p.idx);toast(t('rep_undone'));renderReview();renderQueue()}catch(err){toast(t('ocr_fail',{e:err.message||err}))}finally{$('unreppg').disabled=false}};


$('par').onchange=()=>{if(!book)return;book.par=+$('par').value;saveBook()};
$('ver').textContent='v'+APP_VERSION;$('ver').title='PDF → EPUB '+APP_VERSION;
/* text pane zoom, kept between visits */
{const set=v=>{v=Math.max(60,Math.min(220,+v||100));$('textbox').style.setProperty('--tz',v/100);$('tzoom').value=v;$('tzoomv').textContent=v+'%'};
  let v0=100;try{v0=+localStorage.getItem('p2e_tzoom')||100}catch(e){}set(v0);
  $('tzoom').oninput=()=>{set($('tzoom').value);try{localStorage.setItem('p2e_tzoom',$('tzoom').value)}catch(e){}};
  $('textbox').addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const v=+$('tzoom').value+(e.deltaY<0?10:-10);set(v);try{localStorage.setItem('p2e_tzoom',$('tzoom').value)}catch(_){}},{passive:false})}
/* ================= EXPORT ================= */
const TERM={test:t=>/[.!?:;…–—-]$/.test(String(t).replace(/["”״'׳)\]»’]+$/,''))}; // a dash closes interrupted speech // a paragraph is closed by . ! ? : ; … even inside closing quotes; ," or a bare word leaves it open
// the previous page's text ends mid-paragraph, so this page's first paragraph carries it on
function prevKind(p){for(let i=p.idx-1;i>=0;i--){const q=pages[i];if(q.skip)continue;if(q.status!=='done'||!q.blocks)return null;
  for(let j=q.blocks.length-1;j>=0;j--){const b=q.blocks[j];if(['x','fn','hf','fig','sb'].includes(b.k)||!b.toks.length)continue;return b.forceJoin&&j===q.blocks.findIndex(x=>!['x','fn','hf','fig','sb'].includes(x.k))?(prevKind(q)||b.k):b.k}}return null} /* the kind a page's first block takes when it carries on the page before */
function prevLast(p){for(let i=p.idx-1;i>=0;i--){const q=pages[i];if(q.skip)continue;if(q.status!=='done'||q.asImg)return null;
    for(let j=q.blocks.length-1;j>=0;j--){const b=q.blocks[j];if(['x','fn','hf','fig'].includes(b.k)||(b.k==='sb'&&!b.user&&sbAfterHF(q,b)))continue;return ['p','say','dir'].includes(b.k)&&b.toks.length&&!ML(b)?b:null}return null}return null} /* a song's last line is no open sentence */
function prevOpen(p){const b=prevLast(p);return !!b&&!TERM.test(b.toks[b.toks.length-1].t)}
// Claude, reading the whole page, also says when its first line carries on from the page before (no indent, sentence goes on)
const contFromPrev=p=>prevOpen(p); // only the end of the previous page decides: indentation proved too eager
// a paragraph that follows an unfinished one on the same page carries it on (a short line or a stray indent split it)
function inOpen(p,b){if(b.k!=='p'||b.forceJoin||b.user||b.noJoin)return false;let j=p.blocks.indexOf(b)-1;while(j>=0&&['x','fn'].includes(p.blocks[j].k))j--;const a=p.blocks[j];
  if(!a||a.k!=='p'||a.toks.length<5)return false; // a line of 4 words or fewer (a signature, a greeting) stands on its own
  return !TERM.test(a.toks[a.toks.length-1].t)}
// carry unfinished paragraphs on: inside a page the pieces are merged into one paragraph (Enter splits it again);
// across pages the first paragraph is set to 'part of the previous paragraph', so you can see where it happened
/* plays: characters' names in stage directions and bracketed notes get ** around them, once per name per block, so they are bold by default and the user can take the stars away */
const NMBARE=t=>t.normalize('NFC').replace(/\p{M}/gu,'').replace(/[׳’`]/g,"'");
async function nameStars(){if(!book||!book.play)return;const cnt=new Map();
  for(const p of pages){if(p.status!=='done'||p.skip||!p.blocks)continue;for(const b of p.blocks){if(b.k!=='spk')continue;const n=NMBARE(b.toks.map(w=>w.t).join(' ').replace(/\*/g,'')).replace(/\(.*$/,'').replace(/[:.,\s]+$/,'').trim();if(!n||n.length>30)continue;
    for(const part of n.split(/\s+ו(?=\S)|\s*,\s*/)){const x=part.trim();if(x.length>=2&&!/^(כולם|כולן|כל|שניהם|שתיהן)$/.test(x))cnt.set(x,(cnt.get(x)||0)+1)}}}
  const names=[...cnt].filter(([,c])=>c>=2).map(([n])=>n.split(' ')).sort((a,b)=>b.length-a.length);if(!names.length)return;
  const LEAD=/^[("“״\[]*/u,TRAIL=/[.,;:!?"״”)\]…–—-]*$/u;
  for(const p of pages){if(p.status!=='done'||p.skip||!p.blocks)continue;let ch=false;
    for(const b of p.blocks){if(!['dir','say','spk'].includes(b.k)||!b.toks.length)continue;const mask=b.k==='dir'?null:parenMask(b.toks);if(mask&&!mask.some(Boolean))continue;
      const seen=new Set(b.nmK||[]);const core=b.toks.map(w=>{const t=NMBARE(w.t);return t.replace(LEAD,'').replace(TRAIL,'')});
      for(let i=0;i<b.toks.length;i++){if(mask&&!mask[i])continue;if(b.toks[i].t.includes('**'))continue;
        for(const nm of names){const key=nm.join(' ');if(seen.has(key)&&!(b._nmNew&&b._nmNew.has(key)))continue;const k=nm.length;if(i+k>b.toks.length)continue;
          let ok=true,pre='';for(let q=0;q<k;q++){let c=core[i+q];if(q===0){const m=c.match(/^([והלשבמכ]{0,2})(.*)$/u);if(c!==nm[0]&&m&&m[2]===nm[0]&&m[1])pre=m[1];c=c.slice(pre.length)}if(c!==nm[q]||(mask&&!mask[i+q])||b.toks[i+q].t.includes('**')){ok=false;break}}
          if(!ok)continue;const ws=b.toks.slice(i,i+k);if(ws.some(w=>w.f==='q'||w.f==='cl')){(b._nmSkip=b._nmSkip||new Set()).add(key);continue} /* unsure: try again once it is fixed */
          const a=ws[0],z=ws[k-1];const lead=(a.t.match(LEAD)||[''])[0];let pos=lead.length;let seenPre=0;while(seenPre<pre.length&&pos<a.t.length){if(/\p{L}/u.test(a.t[pos]))seenPre++;pos++}while(pos<a.t.length&&/\p{M}/u.test(a.t[pos]))pos++;
          a.t=a.t.slice(0,pos)+'**'+a.t.slice(pos);const tr=(z.t.match(TRAIL)||[''])[0];z.t=z.t.slice(0,z.t.length-tr.length)+'**'+tr;ch=true;
          (b._nmNew=b._nmNew||new Set()).add(key);i+=k-1;break}}
      for(const nm of names){const key=nm.join(' ');if(!(b._nmSkip&&b._nmSkip.has(key)))seen.add(key)}delete b._nmSkip;delete b._nmNew;
      const arr=[...seen];if(JSON.stringify(arr)!==JSON.stringify(b.nmK||[])){b.nmK=arr;ch=true}}
    if(ch)await savePage(p)}}
async function autoJoin(){let n=0;for(const p of pages){if(p.status!=='done'||p.skip||!p.blocks)continue;let ch=false;
    for(let i=1;i<p.blocks.length;i++){const b=p.blocks[i];if(!inOpen(p,b))continue;let j=i-1;while(j>=0&&['x','fn'].includes(p.blocks[j].k))j--;const a=p.blocks[j];
      joinToks(a.toks,b.toks);p.blocks.splice(i,1);i--;ch=true;n++}
    const f=firstBody(p);if(f&&f.forceJoin&&f.auto&&!f.user&&!contFromPrev(p)){delete f.forceJoin;delete f.auto;ch=true;n++} /* undo links the looser rule made */
    const pk=(prevLast(p)||{}).k,fit=f&&(f.k===pk||(f.k==='p'&&pk!=='say')||(pk==='p'&&f.k!=='say')); /* speech goes on as speech, a direction as a direction */
    if(f&&['p','say','dir'].includes(f.k)&&fit&&!f.forceJoin&&!f.user&&!f.noJoin&&contFromPrev(p)){f.forceJoin=true;f.auto=true;ch=true;n++}
    if(ch)await savePage(p)}return n}
const firstBody=p=>p.blocks.find(b=>!['x','fig','fn','hf'].includes(b.k)&&!(b.k==='sb'&&sbAfterHF(p,b)));
function hfDropSet(){const cnt=new Map();for(const p of pages)for(const b of p.blocks||[])if(b.k==='hf'){const n=normHF(b);cnt.set(n,(cnt.get(n)||0)+1)}const s=new Set();for(const[k,v]of cnt)if(v>=3)s.add(k);return s}
const normHF=b=>{if(b.hfKey)return b.hfKey;const ws=b.toks.map(w=>w.t.replace(NIQ,'').replace(/[^\p{L}]/gu,'')).filter(x=>x.length>=2);return ws.length?ws.join(' '):b.toks.map(w=>w.t).join(' ').replace(/\d+/g,'#').replace(/\s+/g,' ').trim()};
const numish=s=>/^[\s\p{P}\p{S}\d]+$/u.test(s)||(/\d/.test(s)&&s.replace(/[\s\p{P}\p{S}]/gu,'').length<=4&&/^[\s\p{P}\p{S}\d]*\p{L}?[\s\p{P}\p{S}\d]*$/u.test(s))|| /* a page number with a misread digit, like 2ב *//^[\s\d\-–—.·|•()\[\]#\/\\]+$/.test(s)||/^[\s\-–—]*[א-ת]{1,3}['׳"״]?[\s\-–—]*$/.test(s);
function assemble(){const drop=hfDropSet();const chapters=[];let ch=null;let lastP=null;let afterHF=false;let nNotes=0;let nPages=0;let pend=0;let unsure=0;
  const newCh=(title,key,pg)=>{ch={title,key,page:pg,items:[],act:ch&&ch.act||null,sub:[],head:true};chapters.push(ch);lastP=null}; /* plays: act = the act line over the scene, sub = the scene and place lines under it, gathered while head is on */
  for(const p of pages){if(p.skip)continue;if(p.status!=='done'){pend++;continue}nPages++;
    if(p.asImg){if(!ch)newCh(null,'front',p.idx);ch.items.push({k:'img',page:p.idx});lastP=null;continue}
    const off=book.layoutOff||{};const blocks=p.blocks.map(b=>{let k=b.k,lb=b.lb;if(LAYK.includes(k)&&off[k]){if(k==='sb')k='x';else{k='p';lb=null}}return{k,lb,gap:lb?b.gap:null,b:b.b,y:b.y,forceJoin:b.forceJoin,noJoin:b.noJoin,hfDec:b.hfDec,hfKey:b.hfKey,user:b.user,grown:b.grown,toks:b.toks.map(w=>({t:w.t,f:w.f}))}});
    for(const b of p.blocks)if(b.k!=='hf'&&b.k!=='x')for(const w of b.toks)if(w.f==='q')unsure++;
    // footnotes of this page
    const fns=blocks.filter(b=>b.k==='fn');const body=blocks.filter(b=>b.k!=='fn');
    const pageParas=[];let first=true;
    body.forEach((b,bi)=>{let k=b.k;if(k==='x')return;if(k==='fig'){afterHF=false;if(!ch)newCh(null,'front',p.idx);ch.items.push({k:'fig',page:p.idx,b:b.b,grown:b.grown});return}const text=b.toks.map(w=>w.t).join(' ');if(k==='hf'){if(b.hfDec==='drop'||(!b.hfDec&&(numish(text)||drop.has(normHF(b))))){afterHF=true;return}k='p';if(b.y>p.h*.85&&lastP&&pageParas.includes(lastP)&&!TERM.test(lastP.toks[lastP.toks.length-1].t)){joinToks(lastP.toks,b.toks);return}}
      if(k!=='sb')afterHF=false;
      const plain=text.replace(/\*\*/g,'');
      if(book.play&&k==='h2'&&ch&&!ch.head&&!(book.chapEdits[p.idx+'-'+bi]||{}).merge){newCh(plain,p.idx+'-'+bi,p.idx)} /* a scene that opens without repeating its act */
      if(book.play&&ch&&ch.head&&(k==='h2'||k==='ct')&&ch.sub.length<3)ch.sub.push(plain);
      if(ch&&k!=='h1'&&k!=='h2'&&k!=='ct')ch.head=false;
      if(k==='h1'){const key=p.idx+'-'+bi;const ed=book.chapEdits[key]||{};if(ed.merge&&ch){ch.items.push({k:'h2',toks:b.toks});lastP=null}else{newCh(ed.title||text,key,p.idx);ch.act=(ed.title||plain);ch.items.push({k:'h1',toks:ed.title?ed.title.split(' ').map(x=>({t:x})):b.toks})}first=false;return}
      if(!ch)newCh(null,'front',p.idx);
      if((k==='say'||k==='dir'||(k==='p'&&book.play))&&b.forceJoin&&ch.items.length){const pv=[...ch.items].reverse().find(x=>!x.hf); /* the last block of the page before, whatever its kind; a running header kept as text doesn't count */if(pv&&['say','dir','p','ct','spk','bq','li','vs'].includes(pv.k)){if(pv.lb&&pv.lb.length>1)pv.lb.push(pv.toks.length);joinToks(pv.toks,b.toks);first=false;return}}
      if(k==='p'&&b.forceJoin&&ch.items.length){const pv=[...ch.items].reverse().find(x=>!x.hf&&['p','bq','li','ct','say','dir'].includes(x.k));if(pv){joinToks(pv.toks,b.toks);pageParas.push(pv);first=false;return}}
            if(k==='p'&&first&&!b.noJoin&&!b.user&&lastP&&!TERM.test(lastP.toks[lastP.toks.length-1].t)){joinToks(lastP.toks,b.toks);pageParas.push(lastP);first=false;return}
      if(k==='p'&&!off.li&&ch.items.length){const pv=ch.items[ch.items.length-1];if(pv.k==='li'){const a=listMark(pv),c2=listMark(b);if(a&&c2&&a.kind===c2.kind&&(a.kind==='b'||c2.v===a.v+1))k='li'}}
      if(k==='bq'&&first&&ch.items.length){const pv=ch.items[ch.items.length-1];if(pv.k==='bq'&&!TERM.test(pv.toks[pv.toks.length-1].t)){joinToks(pv.toks,b.toks);pageParas.push(pv);first=false;return}}
      if(k==='sb'&&afterHF&&!b.user){afterHF=false;return} // the gap left by a removed running header is not a scene break
      if(k==='sb'){afterHF=false;ch.items.push({k:'sb',toks:[]});lastP=null;first=false;return}
      const it={k,toks:b.toks,lb:b.lb,gap:b.gap,notes:[],hf:b.k==='hf'};ch.items.push(it);if(k==='p'){lastP=it;pageParas.push(it)}else{lastP=null;if(['li','bq','vs','ct'].includes(k))pageParas.push(it)}first=false});
    // link footnotes
    for(const f of fns){if(!ch)newCh(null,'front',p.idx);const m=(f.toks[0]&&f.toks[0].t.match(/^(\d{1,3}|\*{1,3})[.)]?$/))||(f.toks[0]&&f.toks[0].t.match(/^(\d{1,3}|\*{1,3})[.)]/));
      const id=++nNotes;let linked=false;
      if(m){const mk=m[1];const re=new RegExp('^(.*?[^\\d*])?'+mk.replace(/\*/g,'\\*')+'([.,;:]?)$');
        for(const para of pageParas){for(const w of para.toks){if(w.ref)continue;const mm=w.t.match(re);if(mm&&(mm[1]||w.t===mk)&&w!==para.toks[0]){w.ref=id;w.mk=mk;w.t=(mm[1]||'');w.after=mm[2]||'';linked=true;break}}if(linked){para.notes.push({id,toks:f.toks,mk});break}}}
      if(!linked)ch.items.push({k:'fnp',toks:f.toks})}}
  return{chapters,nNotes,nPages,pend,unsure}}
function renderExport(){if(!book)return;$('etitle').value=book.title||'';$('eauthor').value=book.author||'';$('efont').checked=book.embedFont!==false;$('elang').value=book.lang||'he';
  const firstOK=pages.findIndex(p=>!p.skip);if(!book.coverPage&&book.coverPage!==0)book.coverPage=Math.max(0,firstOK);$('ecover').max=pages.length;$('ecover').value=(book.coverPage||0)+1;
  showCover();
  const A=assemble();const w=$('exwarn');w.textContent='';
  if(A.pend){const d=document.createElement('div');d.className='warn';d.textContent=t('warn_pending',{n:fmt(A.pend)});w.append(d)}
  {const nh=hfItems().length;if(nh){const d=document.createElement('div');d.className='warn';d.style.background='light-dark(#fdf0d5,#3a2e12)';d.style.color='var(--amb)';d.textContent=t('warn_hf',{n:fmt(nh)});w.append(d)}}
  {const n=countCL();if(n){const d=document.createElement('div');d.className='warn';d.style.background='light-dark(#fdf0d5,#3a2e12)';d.style.color='var(--amb)';d.textContent=t('warn_cl',{n:fmt(n)});w.append(d)}}
  if(A.unsure){const d=document.createElement('div');d.className='warn';d.style.background='var(--acc-bg)';d.style.color='var(--acc)';d.textContent=t('warn_unsure',{n:fmt(A.unsure)});w.append(d)}
  const box=$('chaps');box.textContent='';
  // list every detected h1 (including merged ones) so the user can toggle
  /* plays: each act line shows the scene and place lines under it, and a scene that opens without its act gets a row of its own */
  const flat=[];for(const p of pages){if(p.skip||p.status!=='done'||p.asImg)continue;p.blocks.forEach((b,bi)=>{if(b.k!=='x'&&b.k!=='hf'&&b.k!=='fn')flat.push({p,b,bi})})}
  const subOf=i=>{const out=[];for(let j=i+1;j<flat.length&&out.length<3;j++){const k=flat[j].b.k;if(k!=='h2'&&k!=='ct')break;out.push(flat[j].b.toks.map(w=>w.t).join(' ').replace(/\*\*/g,''))}return out.join(' – ')};
  if(book.play)flat.forEach((f,i)=>{if(f.b.k!=='h2')return;const pv=flat[i-1];if(!pv||['h1','h2','ct'].includes(pv.b.k))return;
    const r=document.createElement('div');r.className='chap scene';const lab=document.createElement('span');lab.className='sm';lab.textContent='↳ '+[f.b.toks.map(w=>w.t).join(' ').replace(/\*\*/g,''),subOf(i)].filter(Boolean).join(' – ');const pg=document.createElement('span');pg.className='sm mute';pg.textContent=`${t('page')} ${f.p.idx+1}`;r.append(lab,pg);f.row=r});
  const rowsAt=new Map(flat.map((f,i)=>[f.b,i]));
  for(const p of pages){if(p.skip||p.status!=='done'||p.asImg)continue;p.blocks.forEach((b,bi)=>{if(b.k==='h2'&&book.play){const f=flat[rowsAt.get(b)];if(f&&f.row)box.append(f.row);return}if(b.k!=='h1')return;const key=p.idx+'-'+bi;const ed=book.chapEdits[key]||{};
    const r=document.createElement('div');r.className='chap';const cb=document.createElement('input');cb.type='checkbox';cb.checked=!ed.merge;
    const ti=document.createElement('input');ti.type='text';ti.dir='auto';ti.value=ed.title||b.toks.map(w=>w.t).join(' ');const pg=document.createElement('span');pg.className='sm mute';pg.textContent=`${t('page')} ${p.idx+1}`;
    cb.onchange=()=>{book.chapEdits[key]=Object.assign({},book.chapEdits[key],{merge:!cb.checked});saveBook()};ti.onchange=()=>{book.chapEdits[key]=Object.assign({},book.chapEdits[key],{title:ti.value.trim()});saveBook()};
    r.append(cb,ti,pg);if(book.play){const sub=subOf(rowsAt.get(b));if(sub){const sl=document.createElement('div');sl.className='sm mute chapsub';sl.textContent=sub;r.append(sl)}}box.append(r)})}
  {const cnt={};for(const p of pages){if(p.skip||p.status!=='done')continue;for(const b of p.blocks)if(LAYK.includes(b.k))cnt[b.k]=(cnt[b.k]||0)+1}
    const ls=$('laysum');ls.textContent='';book.layoutOff=book.layoutOff||{};
    for(const k of LAYK){const l=document.createElement('label');l.className='inline';const cb=document.createElement('input');cb.type='checkbox';cb.checked=!book.layoutOff[k];
      cb.onchange=()=>{book.layoutOff[k]=!cb.checked;saveBook()};const sp=document.createElement('span');sp.textContent=`${t('t_'+k)} · ${fmt(cnt[k]||0)}`;l.append(cb,sp);ls.append(l)}}
  if(!box.childNodes.length){const d=document.createElement('p');d.className='sm mute';d.textContent=t('no_heading',{a:1,b:fmt(pages.length)});box.append(d)}}
for(const id of['etitle','eauthor'])$(id).onchange=()=>{book.title=$('etitle').value.trim();book.author=$('eauthor').value.trim();saveBook()};
$('efont').onchange=()=>{book.embedFont=$('efont').checked;saveBook()};$('elang').onchange=()=>{book.lang=$('elang').value;saveBook()};
let coverUrl=null;
async function showCover(){$('ecoverclear').classList.toggle('hide',!book.customCover);$('ecover').disabled=!!book.customCover;
  if(book.customCover){const b=await dbGet('imgs',book.id+':cover').catch(()=>null);if(b){if(coverUrl)URL.revokeObjectURL(coverUrl);coverUrl=URL.createObjectURL(b);$('cover').src=coverUrl;return}book.customCover=false}
  pageImg(pages[book.coverPage||0]).then(u=>{$('cover').src=u||''})}
$('ecover').onchange=()=>{book.coverPage=Math.max(0,Math.min(pages.length-1,(+$('ecover').value||1)-1));saveBook();showCover()};
$('ecoverfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!/^image\/(jpeg|png|webp)$/.test(f.type)){toast(t('cover_bad'));return}
  try{const bm=await createImageBitmap(f);const sc=Math.min(1,1800/Math.max(bm.width,bm.height));const c=document.createElement('canvas');c.width=Math.round(bm.width*sc);c.height=Math.round(bm.height*sc);
    const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(bm,0,0,c.width,c.height);const jb=await toBlob(c,.9); // stored as JPEG, the most widely supported cover format
    await dbPut('imgs',jb,book.id+':cover');book.customCover=true;saveBook();showCover();toast(t('cover_set'))}catch(err){toast(t('cover_bad'))}};
$('ecoverclear').onclick=()=>{book.customCover=false;saveBook();dbDel('imgs',book.id+':cover').catch(()=>{});showCover()};
$('build').onclick=buildEpub;

const X=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// plays: notes in brackets set smaller; characters' names in stage directions in bold
let playNames=[];
function buildPlayNames(chs){const m=new Map();for(const c of chs)for(const it of c.items)if(it.k==='spk'){const n=it.toks.map(w=>w.t).join(' ').replace(/\(.*$/,'').replace(/[:.,\s]+$/,'').trim();if(n&&n.length<=30)for(const part of n.split(/\s+(?:ו|וְ)|\s*,\s*/))m.set(part.trim(),1)}
  playNames=[...m.keys()].filter(n=>n.length>=2&&!/^(כולם|כולן|כל)$/.test(n)).sort((a,b)=>b.length-a.length)}
function playHtml(h,names){return h.split(/(<[^>]+>)/).map(seg=>{if(seg.startsWith('<'))return seg;let x=seg.replace(/\(([^()]{1,300})\)/g,'<span class="paren">($1)</span>');
    if(names&&playNames.length){const esc=n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const re=new RegExp('(^|[\\s"״“(—–-])([והלשבמכ]{0,2})('+playNames.map(n=>X(n)).map(esc).join('|')+')(?=$|[\\s.,;:!?"״”)\'׳—–-])','g');
      x=x.split(/(<[^>]+>)/).map(q=>q.startsWith('<')?q:q.replace(re,'$1$2<b class="ch">$3</b>')).join('')}return x}).join('')}
function inline(toks){return toks.map(w=>{if(w.ref)return X(w.t)+`<a class="nr" epub:type="noteref" id="r${w.ref}" href="#n${w.ref}">${X(w.mk)}</a>`+X(w.after||'');return X(w.t)}).join(' ').replace(/ ([.,;:!?])/g,'$1').replace(/\*\*(?=\S)([^*<>]+?)(?<=\S)\*\*/g,'<b>$1</b>')} /* **text** typed in proofreading comes out bold; note markers sit inside tags and are left alone */
function dirAttr(toks){const s=toks.map(w=>w.t).join(' ');return !HEB.test(s)&&LAT.test(s)?' dir="ltr"':''}
async function buildEpub(){const btn=$('build');btn.disabled=true;$('buildmsg').textContent=t('building');
  try{const A=assemble();let chs=A.chapters.filter(c=>c.items.length);buildPlayNames(chs);
    // split very long head-less books
    if(chs.length===1&&!chs[0].title&&chs[0].items.length>400){const big=chs[0];chs=[];for(let i=0;i<big.items.length;i+=250)chs.push({title:null,key:'s'+i,items:big.items.slice(i,i+250)})}
    const lang=book.lang||'he';const rtl=lang!=='en';const title=book.title||book.name;const uid='urn:uuid:'+(crypto.randomUUID?crypto.randomUUID():Date.now());
    const z=new JSZip();z.file('mimetype','application/epub+zip',{compression:'STORE'});
    z.file('META-INF/container.xml','<?xml version="1.0" encoding="UTF-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
    const man=[],spine=[];const emb=book.embedFont!==false;
    if(emb){for(const[f,n]of[['frl-400.woff','FrankRuhlLibre-Regular.woff'],['frl-700.woff','FrankRuhlLibre-Bold.woff']]){const r=await fetch('fonts/'+f);if(r.ok){z.file('OEBPS/fonts/'+n,await r.arrayBuffer());man.push(`<item id="${n.replace(/\W/g,'')}" href="fonts/${n}" media-type="font/woff"/>`)}}}
    const css=`${emb?`@font-face{font-family:"Frank Ruhl Libre";src:url(fonts/FrankRuhlLibre-Regular.woff)}@font-face{font-family:"Frank Ruhl Libre";font-weight:bold;src:url(fonts/FrankRuhlLibre-Bold.woff)}`:''}
body{${emb?'font-family:"Frank Ruhl Libre",serif;':''}line-height:1.6;margin:0 4%;text-align:justify}
h1{text-align:center;font-size:1.6em;margin:2.5em 0 1.2em;line-height:1.25;page-break-before:always}h2{font-size:1.25em;margin:1.6em 0 .6em;line-height:1.3${book.play?';text-align:center':''}}
p{margin:0;text-indent:1.3em}h1+p,h2+p,.fnp+p,figure+p{text-indent:0}
a.nr{vertical-align:super;font-size:.7em;text-decoration:none;line-height:0}
aside{font-size:.85em;margin:.6em 0;padding-${rtl?'right':'left'}:.8em;border-${rtl?'right':'left'}:2px solid #999}aside p,p.fnp{text-indent:0}p.fnp{font-size:.85em;color:#555;margin:.5em 0}
figure{margin:0;text-align:center;page-break-inside:avoid}\nul.lst{list-style:none;margin:.6em 0;padding:0 ${rtl?'1.2em 0 0':'0 0 1.2em'}}ul.lst li{margin:.25em 0}blockquote{margin:.8em 1.8em}p.spk{text-indent:0;margin:1.1em 0 .1em;font-weight:600;font-size:.9em;page-break-after:avoid;break-after:avoid}p.say{text-indent:0;margin:0 0 .35em;${rtl?'margin-right':'margin-left'}:1.6em}p.sd{text-indent:0;margin:.6em 0;${rtl?'margin-right':'margin-left'}:3.2em;font-size:.88em}span.paren{font-weight:normal;font-size:.85em}p.sd b.ch{font-weight:bold}blockquote p{text-indent:0;margin:0 0 .4em}p.verse{text-indent:0;text-align:${rtl?'right':'left'};margin:.7em 1.4em;page-break-inside:avoid}p.sb{text-align:center;text-indent:0;margin:1.2em 0;letter-spacing:.3em}p.ct{text-align:center;text-indent:0;margin:.5em 0}h1+p,h2+p,p.sb+p,blockquote+p,ul.lst+p,p.verse+p{text-indent:0}figure img{max-width:100%;max-height:95vh}
.cover{text-align:center;margin:0;padding:0}.cover img{max-width:100%;max-height:100vh}`;
    z.file('OEBPS/style.css',css);man.push('<item id="css" href="style.css" media-type="text/css"/>');
    const head=(ti)=>`<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${lang}" lang="${lang}"${rtl?' dir="rtl"':''}>\n<head><meta charset="utf-8"/><title>${X(ti)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>\n`;
    // cover
    const cp=pages[book.coverPage||0];const cblob=(book.customCover&&await dbGet('imgs',book.id+':cover').catch(()=>null))||(cp&&await dbGet('imgs',book.id+':'+cp.idx).catch(()=>null));
    if(cblob){z.file('OEBPS/img/cover.jpg',await cblob.arrayBuffer());man.push('<item id="cover-img" href="img/cover.jpg" media-type="image/jpeg" properties="cover-image"/>');
      z.file('OEBPS/cover.xhtml',head(title)+`<body><section epub:type="cover" class="cover"><img src="img/cover.jpg" alt="${X(title)}"/></section></body></html>`);man.push('<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>');spine.push('<itemref idref="cover" linear="yes"/>')}
    const toc=[];let fnTot=0;const imgDone=new Set();
    for(let ci=0;ci<chs.length;ci++){const c=chs[ci];const fn=`ch${String(ci+1).padStart(3,'0')}.xhtml`;
      let ct=c.title||(ci===0&&!c.title?(T[lang==='en'?'en':'he'].front):t('no_heading',{a:ci+1,b:''}).replace(/–\s*$/,''));
      let html='';let inL=false,inQ=false;
      const closeC=k=>{if(inL&&k!=='li'){html+='</ul>\n';inL=false}if(inQ&&k!=='bq'){html+='</blockquote>\n';inQ=false}};
      const notesHtml=it=>{let h='';for(const n of it.notes||[]){fnTot++;const tx=n.toks.map(w=>w.t);tx[0]=tx[0].replace(/^(\d{1,3}|\*{1,3})[.)]?/,'');h+=`<aside epub:type="footnote" id="n${n.id}"><p><a href="#r${n.id}">${X(n.mk)}</a> ${X(tx.join(' ').trim())}</p></aside>\n`}return h};
      for(const it of c.items){closeC(it.k);
        if(it.k==='li'){if(!inL){html+='<ul class="lst">\n';inL=true}html+=`<li${dirAttr(it.toks)}>${inline(it.toks)}${notesHtml(it)}</li>\n`;continue}
        if(it.k==='bq'){if(!inQ){html+='<blockquote>\n';inQ=true}html+=`<p${dirAttr(it.toks)}>${inline(it.toks)}</p>\n`+notesHtml(it);continue}
        if(it.k==='vs'){const lb=(it.lb&&it.lb.length?it.lb:[0]).concat([it.toks.length]);const segs=[],gp=new Set(it.gap||[]);for(let q=0;q+1<lb.length;q++){const sg=it.toks.slice(lb[q],lb[q+1]);if(sg.length)segs.push((q&&gp.has(lb[q])?'<br/>':'')+inline(sg))} /* an empty line before a new stanza */html+=`<p class="verse"${dirAttr(it.toks)}>${segs.join('<br/>')}</p>\n`+notesHtml(it);continue}
        if(it.k==='spk'){html+=`<p class="spk"${dirAttr(it.toks)}>${playHtml(inline(it.toks),false)}</p>\n`;continue}
        if(it.k==='say'){const lb=(it.lb&&it.lb.length?it.lb:[0]).concat([it.toks.length]);const segs=[],gp=new Set(it.gap||[]);for(let q=0;q+1<lb.length;q++){const sg=it.toks.slice(lb[q],lb[q+1]);if(sg.length)segs.push((q&&gp.has(lb[q])?'<br/>':'')+inline(sg))} /* an empty line before a new stanza */html+=`<p class="say"${dirAttr(it.toks)}>${playHtml(segs.join('<br/>'),false)}</p>\n`+notesHtml(it);continue}
        if(it.k==='dir'){html+=`<p class="sd"${dirAttr(it.toks)}>${playHtml(inline(it.toks),false)}</p>\n`+notesHtml(it);continue}
        if(it.k==='sb'){html+='<p class="sb">* * *</p>\n';continue}
        if(it.k==='ct'){html+=`<p class="ct"${dirAttr(it.toks)}>${inline(it.toks)}</p>\n`+notesHtml(it);continue}
        if(it.k==='fig'){const nm=`img/p${it.page+1}_${Math.round(it.b[1])}.jpg`;if(!imgDone.has(nm)){const bm=await pageCanvas(pages[it.page]);if(bm){if(!it.grown&&!it.manual){try{it.b=await growFig(pages[it.page],bm,it.b)}catch(e){}} /* pictures found before the edges were grown */const w=it.b[2]-it.b[0],h=it.b[3]-it.b[1];const cc=document.createElement('canvas');cc.width=Math.round(w);cc.height=Math.round(h);
          const gx=cc.getContext('2d');gx.fillStyle='#fff';gx.fillRect(0,0,cc.width,cc.height);gx.drawImage(bm,it.b[0],it.b[1],w,h,0,0,cc.width,cc.height);const bl=await toBlob(cc,.9);z.file('OEBPS/'+nm,await bl.arrayBuffer());man.push(`<item id="f${imgDone.size}_${it.page}" href="${nm}" media-type="image/jpeg"/>`);imgDone.add(nm)}}
          {const P=pages[it.page];const tl=(P.lines||[]).filter(l=>l.words.length>=5);const TW=tl.length>=3?median(tl.map(l=>l.b[2]))-median(tl.map(l=>l.b[0])):P.w*.8;const wp=Math.max(15,Math.min(100,Math.round((it.b[2]-it.b[0])/Math.max(1,TW)*100))); // as wide, relative to the text, as in the printed book
          html+=`<figure class="fig"><img src="${nm}" alt="" style="width:${wp}%"/></figure>\n`}continue}
        if(it.k==='img'){const nm=`img/p${it.page+1}.jpg`;if(!imgDone.has(nm)){const b=await dbGet('imgs',book.id+':'+it.page).catch(()=>null);if(b){z.file('OEBPS/'+nm,await b.arrayBuffer());man.push(`<item id="p${it.page+1}" href="${nm}" media-type="image/jpeg"/>`);imgDone.add(nm)}}html+=`<figure><img src="${nm}" alt=""/></figure>\n`;continue}
        if(it.k==='h1'){html+=`<h1 id="t${ci}">${inline(it.toks)}</h1>\n`;continue}
        if(it.k==='h2'){html+=`<h2${dirAttr(it.toks)}>${inline(it.toks)}</h2>\n`;continue}
        if(it.k==='fnp'||it.k==='fn'){html+=`<p class="fnp"${dirAttr(it.toks)}>${inline(it.toks)}</p>\n`;continue}
        html+=`<p${dirAttr(it.toks)}>${inline(it.toks)}</p>\n`+notesHtml(it)}
      closeC('');
      if(!c.items.some(i=>i.k==='h1'))html=`<h1 id="t${ci}" style="display:none">${X(ct)}</h1>\n`+html;
      z.file('OEBPS/'+fn,head(ct)+`<body><section epub:type="chapter">\n${html}</section></body></html>`);
      man.push(`<item id="c${ci+1}" href="${fn}" media-type="application/xhtml+xml"/>`);spine.push(`<itemref idref="c${ci+1}"/>`);toc.push({fn,ct,act:book.play?c.act:null,sub:book.play&&c.sub&&c.sub.length?c.sub.join(' – '):null})}
    /* plays: acts hold their scenes, each scene named by its scene and place lines */
    const nested=book.play&&toc.some(x=>x.sub&&x.act),groups=[];if(nested)for(const x of toc){const g=groups[groups.length-1];if(x.act&&g&&g.act===x.act)g.kids.push(x);else groups.push({act:x.act,fn:x.fn,ct:x.ct,kids:x.act?[x]:[]})}
    const navLi=g=>g.act&&g.kids.length&&g.kids.some(k=>k.sub)?`<li><a href="${g.fn}">${X(g.act)}</a><ol>${g.kids.map(k=>`<li><a href="${k.fn}">${X(k.sub||k.ct)}</a></li>`).join('')}</ol></li>`:`<li><a href="${g.fn}">${X(g.act||g.ct)}</a></li>`;
    let po=0;const order=new Map();for(const x of toc)order.set(x.fn,++po);
    const ncxPt=(lab,fn,kids,id)=>`<navPoint id="${id}" playOrder="${order.get(fn)}"><navLabel><text>${X(lab)}</text></navLabel><content src="${fn}"/>${kids||''}</navPoint>`;
    const ncxPts=nested?groups.map((g,gi)=>g.act&&g.kids.some(k=>k.sub)?ncxPt(g.act,g.fn,g.kids.map((k,ki)=>ncxPt(k.sub||k.ct,k.fn,'',`np${gi+1}_${ki+1}`)).join(''),`np${gi+1}`):ncxPt(g.act||g.ct,g.fn,'',`np${gi+1}`)).join(''):toc.map((x,i)=>ncxPt(x.ct,x.fn,'',`np${i+1}`)).join('');
    const nav=head(title)+`<body><nav epub:type="toc" id="toc"><h1>${lang==='en'?'Contents':'תוכן העניינים'}</h1><ol>\n${nested?groups.map(navLi).join('\n'):toc.map(x=>`<li><a href="${x.fn}">${X(x.ct)}</a></li>`).join('\n')}\n</ol></nav>
<nav epub:type="landmarks" hidden=""><ol>${cblob?'<li><a epub:type="cover" href="cover.xhtml">Cover</a></li>':''}<li><a epub:type="bodymatter" href="${toc[0]?toc[0].fn:'nav.xhtml'}">Start</a></li></ol></nav></body></html>`;
    z.file('OEBPS/nav.xhtml',nav);man.push('<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>');
    const ncx=`<?xml version="1.0" encoding="UTF-8"?>\n<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1" xml:lang="${lang}"><head><meta name="dtb:uid" content="${uid}"/></head><docTitle><text>${X(title)}</text></docTitle><navMap>${ncxPts}</navMap></ncx>`;
    z.file('OEBPS/toc.ncx',ncx);man.push('<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>');
    const mod=new Date().toISOString().replace(/\.\d+Z$/,'Z');
    const opf=`<?xml version="1.0" encoding="UTF-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid" xml:lang="${lang}"${rtl?' dir="rtl"':''}>
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">${uid}</dc:identifier><dc:title>${X(title)}</dc:title>${book.author?`<dc:creator>${X(book.author)}</dc:creator>`:''}<dc:language>${lang}</dc:language><meta property="dcterms:modified">${mod}</meta>${cblob?'<meta name="cover" content="cover-img"/>':''}</metadata>
<manifest>\n${man.join('\n')}\n</manifest>
<spine toc="ncx"${rtl?' page-progression-direction="rtl"':''}>\n${spine.join('\n')}\n</spine></package>`;
    z.file('OEBPS/content.opf',opf);
    const data=await z.generateAsync({type:'blob',mimeType:'application/epub+zip',compression:'DEFLATE'});
    window.__lastEpub=data;
    $('buildmsg').textContent=t('built',{c:fmt(toc.length),p:fmt(A.nPages),f:fmt(fnTot)});
    const fname=(title.replace(/[\\/:*?"<>|#&']+/g,' ').replace(/\s+/g,' ').trim()||'book')+'.epub';
    if(!downloadsNS){if(!window.claude){const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=fname;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);toast(t('saved'));return} /* opened outside Claude: a plain browser download */
      toast(t('dl_unavail'));return}
    try{await downloadsNS.save({filename:fname,data});toast(t('saved'))}catch(e){toast(e&&e.code==='declined'?t('declined'):t('dl_unavail'))}}
  catch(e){$('buildmsg').textContent=String(e&&e.message||e)}finally{btn.disabled=false}}

/* boot */
applyLang();go('load');
window.__p2e={assemble,letterSize,styleSheet,saveBookT:()=>saveBook(),pageCanvas,findFigures,findFigures,markNiqqud,savePageT:savePage,cleanScan,dewarpField,marginField,loadCV,renderPageT:(i,w)=>renderPage(i,w),get book(){return book},get pages(){return pages},structure,textLayerLines,assemble,buildEpub,visualToLogical,finalScore,flagPage};
}
