// All interface text: [Arabic, English]. A test refuses a missing translation.
export const STRINGS = {
    today: ["اليوم", "Today"], tasks: ["المهام", "Tasks"], sessions: ["الجلسات", "Sessions"], notes: ["الملاحظات", "Notes"],
    habits: ["العادات", "Habits"], reports: ["التقارير", "Reports"], settings: ["الإعدادات", "Settings"],
    add: ["إضافة", "Add"], edit: ["تعديل", "Edit"], remove: ["حذف", "Delete"], save: ["حفظ", "Save"], cancel: ["إلغاء", "Cancel"],
    actions: ["إجراءات", "Actions"], more: ["خيارات إضافية", "More options"], empty: ["لا يوجد شيء هنا بعد", "Nothing here yet"],
    confirmRemove: ["سيتم الحذف نهائياً. متابعة؟", "This will be permanently deleted. Continue?"],
    saved: ["تم الحفظ", "Saved"], failed: ["تعذر تنفيذ العملية", "Something went wrong"], invalid: ["تحقق من الحقل", "Check this field"],
    busy: ["توجد جلسة جارية. أنهها أولاً.", "A session is already active. Finish it first."],
    title: ["العنوان", "Title"], category: ["التصنيف", "Category"], note: ["ملاحظة", "Note"], date: ["التاريخ", "Date"], time: ["الوقت", "Time"],
    minutes: ["المدة بالدقائق", "Minutes"], min: ["{n} د", "{n} min"], search: ["بحث", "Search"], all: ["الكل", "All"],
    cat_work: ["عمل", "Work"], cat_study: ["دراسة", "Study"], cat_personal: ["شخصي", "Personal"], cat_health: ["صحة", "Health"], cat_other: ["أخرى", "Other"],
    optional: ["اختياري", "optional"], noDate: ["بلا موعد", "No date"], tomorrow: ["غداً", "Tomorrow"],
    task: ["مهمة", "Task"], plannedDate: ["موعدها", "Planned for"], subtasks: ["مهام فرعية (سطر لكل واحدة)", "Subtasks (one per line)"],
    done: ["تم", "Done"], open: ["مفتوحة", "Open"], markDone: ["تمّت", "Mark done"], reopen: ["إعادة فتح", "Reopen"],
    startSession: ["ابدأ جلسة", "Start session"], twoMinutes: ["ابدأ دقيقتين", "Start 2 minutes"], overdue: ["متأخرة", "Overdue"],
    freeSession: ["جلسة حرة", "Free session"], planSession: ["جدولة جلسة", "Schedule session"], template: ["قالب", "Template"],
    templates: ["القوالب", "Templates"], planned: ["مجدولة", "Scheduled"], running: ["جارية", "Running"], paused: ["متوقفة مؤقتاً", "Paused"],
    history: ["السجل", "History"], start: ["ابدأ", "Start"], pause: ["إيقاف مؤقت", "Pause"], resume: ["متابعة", "Resume"],
    finish: ["إنهاء", "Finish"], finishTask: ["إنهاء وإتمام المهمة", "Finish and complete task"], timeUp: ["انتهت مدة الجلسة", "Session time is up"],
    noteItem: ["ملاحظة", "Note"], kind: ["النوع", "Kind"], idea: ["فكرة", "Idea"], reference: ["مرجع", "Reference"], later: ["لاحقاً", "Later"],
    body: ["النص", "Text"], remindDate: ["ارجع إليها في", "Come back on"], pin: ["تثبيت", "Pin"], unpin: ["إلغاء التثبيت", "Unpin"],
    toTask: ["حوّلها إلى مهمة", "Make it a task"],
    habit: ["عادة", "Habit"], days: ["الأيام (بلا اختيار = كل يوم)", "Days (none = every day)"], target: ["المرات في اليوم", "Times per day"],
    cue: ["متى وأين؟", "When and where?"], twoMinute: ["نسخة الدقيقتين", "Two-minute version"], active: ["مفعّلة", "Active"],
    inactive: ["موقوفة", "Paused"], didIt: ["سجّل مرة", "Log once"], undo: ["تراجع", "Undo one"], streak: ["{n} يوم متتالٍ", "{n}-day streak"],
    pauseHabit: ["إيقاف العادة", "Pause habit"], resumeHabit: ["تفعيل العادة", "Resume habit"],
    d0: ["أحد", "Sun"], d1: ["اثنين", "Mon"], d2: ["ثلاثاء", "Tue"], d3: ["أربعاء", "Wed"], d4: ["خميس", "Thu"], d5: ["جمعة", "Fri"], d6: ["سبت", "Sat"],
    focusMinutes: ["دقائق التركيز", "Focus minutes"], sessionCount: ["الجلسات", "Sessions"], tasksDone: ["مهام منجزة", "Tasks done"],
    habitRate: ["التزام العادات", "Habit rate"], last7: ["آخر 7 أيام", "Last 7 days"], last30: ["آخر 30 يوماً", "Last 30 days"],
    perDay: ["الدقائق يومياً", "Minutes per day"], byCategory: ["حسب التصنيف", "By category"],
    todayTasks: ["مهام اليوم", "Today's tasks"], todayHabits: ["عادات اليوم", "Today's habits"], comeBack: ["للرجوع إليها", "To revisit"],
    todaySessions: ["جلسات مجدولة", "Scheduled sessions"],
    csv: ["تصدير CSV", "Export CSV"], demo: ["إضافة بيانات تجريبية", "Add demo data"],
    confirmDemo: ["ستُضاف بيانات عشوائية إلى بياناتك الحالية. متابعة؟", "Random records will be added next to your data. Continue?"],
    autoChoose: ["اختيار ملف للنسخ التلقائي", "Choose auto-backup file"], autoUnlock: ["السماح بالكتابة في الملف", "Allow writing to the file"],
    autoStop: ["إيقاف النسخ التلقائي", "Stop auto-backup"],
    auto_off: ["النسخ التلقائي متوقف", "Auto-backup is off"], auto_on: ["النسخ التلقائي إلى ملف يعمل", "Auto-backup to file is on"],
    auto_locked: ["النسخ التلقائي ينتظر إذنك من قائمة إدارة البيانات", "Auto-backup needs your permission (Manage data)"],
    auto_error: ["تعذرت الكتابة في ملف النسخ", "Could not write the backup file"],
    auto_unsupported: ["هذا المتصفح لا يدعم النسخ التلقائي؛ نزّل نسخة يدوياً", "This browser has no auto-backup; download one manually"],
    install: ["تثبيت التطبيق", "Install the app"],
    installHint: ["من قائمة المتصفح اختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية» (يتطلب HTTPS).", "Use your browser menu: Install or Add to Home Screen (needs HTTPS)."],
    updated: ["وصلت نسخة جديدة؛ أعد تحميل الصفحة", "New version ready; reload the page"],
    help: ["الدليل", "Guide"], guide: ["دليل المستخدم والإرشادات", "User guide"], faq: ["أسئلة وأجوبة", "Questions and answers"],
    readMore: ["اقرأ المزيد", "Read more"], questionMark: ["؟", "?"],
    shortSession: ["جلسة", "Session"], shortFree: ["حرة", "Free"], shortPlan: ["جدولة", "Plan"],
    general: ["عام", "General"], language: ["اللغة", "Language"], theme: ["المظهر", "Theme"], auto: ["تلقائي", "Auto"], light: ["فاتح", "Light"], dark: ["داكن", "Dark"],
    data: ["بياناتك", "Your data"], dataHint: ["محفوظة في هذا المتصفح فقط وغير مشفرة. خذ نسخة بانتظام.", "Stored only in this browser, unencrypted. Back up regularly."],
    backup: ["تنزيل نسخة احتياطية", "Download backup"], restore: ["استعادة نسخة", "Restore backup"], wipe: ["مسح كل البيانات", "Erase all data"],
    manageData: ["إدارة البيانات", "Manage data"], noBackup: ["لا توجد نسخة بعد", "No backup yet"], lastBackup: ["آخر نسخة: {n}", "Last backup: {n}"],
    confirmRestore: ["ستُستبدل كل البيانات الحالية. متابعة؟", "All current data will be replaced. Continue?"],
    confirmWipe: ["سيتم مسح كل البيانات نهائياً. متابعة؟", "All data will be erased. Continue?"], restored: ["تمت الاستعادة", "Restored"]
};

// Guide topics. Each text is [Arabic, English]; "tip" is the short text behind the "?".
export const TOPICS = [
    {
        id: "start", icon: "◉", title: ["البداية وصفحة اليوم", "Getting started and Today"],
        tip: ["اليوم يجمع الجلسة الجارية ومهام وعادات اليوم وما حان الرجوع إليه.", "Today gathers the active session, today's tasks and habits, and what to revisit."],
        steps: [
            ["اختر الزر حسب ما تريد: جلسة أو مهمة أو ملاحظة.", "Pick the button for what you want: session, task or note."],
            ["الحقول الأساسية ظاهرة، والباقي في «خيارات إضافية».", "Essential fields show; the rest is under More options."],
            ["إجراءات كل عنصر في قائمة «⋯».", "Each item's actions are in its ⋯ menu."]
        ]
    },
    {
        id: "tasks", icon: "✓", title: ["المهام وقاعدة الدقيقتين", "Tasks and the two-minute start"],
        tip: ["ابدأ دقيقتين فقط: البداية أصعب خطوة.", "Start with just two minutes: beginning is the hardest step."],
        steps: [
            ["المهمة الجديدة موعدها اليوم ما لم تغيّره.", "A new task is for today unless you change it."],
            ["أضف المهام الفرعية من «خيارات إضافية»، سطراً لكل واحدة.", "Add subtasks under More options, one per line."],
            ["من «⋯» ابدأ جلسة، أو دقيقتين، أو جدولها.", "From ⋯ start a session, two minutes, or schedule it."]
        ]
    },
    {
        id: "sessions", icon: "◷", title: ["الجلسات والقوالب", "Sessions and templates"],
        tip: ["حرة تبدأ فوراً، أو مجدولة لوقت لاحق، أو من قالب. جلسة نشطة واحدة.", "Free starts now, scheduled waits, templates reuse. One active session at a time."],
        steps: [
            ["الوقت المتوقف لا يُحسب.", "Paused time is not counted."],
            ["احفظ ما تكرره كقالب وابدأه بضغطة.", "Save what you repeat as a template and start it in one press."],
            ["تبقى الشاشة مضاءة أثناء الجلسة إن دعم المتصفح ذلك، ويظهر تنبيه داخل التطبيق عند انتهاء المدة.", "The screen stays on during a session where supported, and an in-app notice appears when time is up."]
        ]
    },
    {
        id: "notes", icon: "✎", title: ["الملاحظات: العقل الثاني", "Notes: your second brain"],
        tip: ["اكتب الآن ورتّب لاحقاً: فكرة أو مرجع أو «لاحقاً».", "Capture now, sort later: idea, reference or later."],
        steps: [
            ["العنوان يؤخذ من أول سطر.", "The title comes from the first line."],
            ["حدد تاريخ رجوع لتظهر في صفحة اليوم.", "Set a come-back date to see it on Today."],
            ["حوّل الملاحظة إلى مهمة من «⋯».", "Turn a note into a task from ⋯."]
        ]
    },
    {
        id: "habits", icon: "↻", title: ["العادات الصغيرة", "Small habits"],
        tip: ["اجعلها صغيرة وواضحة: متى وأين، ونسخة تستغرق دقيقتين.", "Keep it small and clear: when, where, and a two-minute version."],
        steps: [
            ["اضغط العداد لتسجيل مرة، و«تراجع» من «⋯».", "Press the counter to log once; undo from ⋯."],
            ["بلا اختيار أيام تعني كل يوم.", "No days selected means every day."],
            ["السلسلة تعدّ الأيام المطلوبة المتتالية فقط.", "The streak counts consecutive scheduled days only."]
        ]
    },
    {
        id: "reports", icon: "▥", title: ["التقارير", "Reports"],
        tip: ["دقائق التركيز والمهام المنجزة والتزام العادات خلال 7 أو 30 يوماً.", "Focus minutes, finished tasks and habit rate over 7 or 30 days."],
        steps: []
    },
    {
        id: "data", icon: "⛁", title: ["بياناتك والنسخ الاحتياطي", "Your data and backups"],
        tip: ["البيانات في هذا المتصفح فقط وغير مشفرة. خذ نسخة بانتظام.", "Data lives only in this browser, unencrypted. Back up regularly."],
        steps: [
            ["نزّل نسخة JSON من الإعدادات، واستعدها عند الحاجة.", "Download a JSON backup in Settings and restore when needed."],
            ["في Chrome وEdge اختر ملفاً للنسخ التلقائي.", "In Chrome and Edge, pick a file for auto-backup."],
            ["CSV للجداول، وليس للاستعادة.", "CSV is for spreadsheets, not for restoring."]
        ]
    },
    {
        id: "install", icon: "⤓", title: ["التثبيت والعمل دون إنترنت", "Install and offline use"],
        tip: ["بعد أول فتح عبر HTTPS أو localhost يعمل التطبيق دون إنترنت.", "After the first visit over HTTPS or localhost, the app works offline."],
        steps: [
            ["ثبّته من الإعدادات أو من قائمة المتصفح.", "Install from Settings or the browser menu."],
            ["عند وصول نسخة جديدة أعد تحميل الصفحة.", "When a new version arrives, reload the page."]
        ]
    }
];

export const FAQ = [
    [["هل تُرسل بياناتي إلى خادم؟", "Is my data sent to a server?"], ["لا. لا حساب ولا تتبع ولا طلبات خارجية.", "No. No account, no tracking, no external requests."]],
    [["هل تنتقل البيانات بين أجهزتي؟", "Does data sync between devices?"], ["ليس تلقائياً. انقلها بملف النسخة الاحتياطية، والاستعادة تستبدل البيانات الحالية.", "Not automatically. Move it with a backup file; restoring replaces current data."]],
    [["اختفت بياناتي، لماذا؟", "My data disappeared. Why?"], ["ربما مُسحت بيانات المتصفح أو فتحت متصفحاً أو عنواناً مختلفاً.", "Browser data may have been cleared, or you opened another browser or address."]],
    [["لماذا لا أستطيع بدء جلسة ثانية؟", "Why can't I start a second session?"], ["جلسة نشطة واحدة للتركيز. أنهِ الحالية أولاً.", "One active session keeps focus. Finish the current one first."]],
    [["هل يصلني تنبيه والتطبيق مغلق؟", "Do I get alerts when the app is closed?"], ["لا. التنبيه يظهر داخل التطبيق المفتوح فقط.", "No. Notices appear only while the app is open."]]
];
