/* ==========================================
   GROWUP! APPLICATION LOGIC (app.js)
   ========================================== */

// --- Global Data & Mock API ---
const defaultHabits = [
    { id: 1, text: "ตื่นนอน 06:00 น. แล้วตื่นเต้นกับเช้าวันใหม่ 🌅", completed: false },
    { id: 2, text: "ดื่มน้ำเปล่าแก้วใหญ่ทันทีหลังตื่นนอน 💧", completed: false },
    { id: 3, text: "ออกกำลังกายขยับร่างกายเบาๆ 15 นาที 🧘", completed: false },
    { id: 4, text: "อ่านหนังสือหรือบทความพัฒนาตัวเอง 5 หน้า 📖", completed: false }
];

const successStories = [
    {
        id: "jobs",
        name: "Steve Jobs",
        tagline: "ผู้ร่วมก่อตั้ง Apple • บิดาแห่งนวัตกรรมและการโฟกัสระดับสุดยอด",
        tag: "ความโฟกัสระดับสุดยอด",
        emoji: "👨‍💻",
        habits: [
            "มองกระจกแล้วถามตัวเองทุกเช้าว่า: 'ถ้าวันนี้เป็นวันสุดท้ายของชีวิต ฉันยังอยากทำสิ่งที่กำลังจะทำวันนี้อยู่ไหม?'",
            "ใส่เสื้อคอเต่าสีดำ กางเกงยีนส์แบบเดิมทุกวัน เพื่อลดเวลาตัดสินใจในเรื่องไม่สำคัญ (Decision Fatigue)",
            "เลือกโฟกัสแค่โปรเจกต์สำคัญอันดับ 1 เท่านั้น และกล้าปฏิเสธข้อเสนอดีๆ อีกเป็นร้อยเรื่อง"
        ],
        bio: "สตีฟ จอบส์ ใช้หลักการคิดแบบดั้งเดิม ผสานกับปรัชญามินิมอลและความงามของงานศิลป์ เขาเชื่อว่าความเรียบง่ายนั้นยากกว่าความซับซ้อน เพราะคุณต้องทำงานหนักเพื่อทำความคิดของคุณให้บริสุทธิ์และจัดระเบียบมันอย่างชัดเจน"
    },
    {
        id: "curie",
        name: "Marie Curie",
        tagline: "นักเคมีฟิสิกส์หญิงรางวัลโนเบลคู่ • สัญลักษณ์ของ Grit & Passion",
        tag: "ความมุ่งมั่นไม่ยอมแพ้",
        emoji: "🧪",
        habits: [
            "จดบันทึกการเรียนรู้และการทดลองอย่างถี่ถ้วน ละเอียดอ่อน ทุกก้าวเดิน",
            "ไม่ย่อท้อต่ออุปสรรคสภาพแวดล้อมที่ขาดแคลนและแล็บแคบๆ ผุพัง",
            "อุทิศชีวิตเพื่อผลลัพธ์การวิจัยต่อสู้เพื่อมนุษยชาติมากกว่าเงินทองส่วนตัว"
        ],
        bio: "มารี กูรี ตรากตรำทำงานวิจัยท่ามกลางการแบ่งแยกทางเพศในยุคนั้น เธอและสามีคัดแยกแร่ด้วยมือเป็นเวลาหลายปีจนค้นพบเรเดียม ความเพียรพยายามอันยาวนานนี้เป็นตัวแทนของพลังสมาธิและความรักในสิ่งที่ทำอย่างแท้จริง"
    },
    {
        id: "gates",
        name: "Bill Gates",
        tagline: "ผู้ตั้ง Microsoft • นักอ่านและนักคิดกลยุทธ์ผู้ยิ่งใหญ่",
        tag: "การเรียนรู้ตลอดชีวิต",
        emoji: "👓",
        habits: [
            "อ่านหนังสืออย่างสม่ำเสมอสัปดาห์ละ 1 เล่ม ไม่ว่าตารางงานจะแน่นเพียงใด",
            "จัดสัปดาห์แห่งการคิด (Think Week) ปีละ 2 ครั้งเพื่อตัดขาดจากภายนอกและอ่านหนังสือคิดทบทวน",
            "จดโน้ตโต้ตอบ แสดงความคิดเห็นที่ขอบกระดาษในขณะอ่านเพื่อให้สมองตกตะกอน"
        ],
        bio: "บิล เกตส์ เชื่อว่าความรู้คือขุมพลังที่ไร้ขีดจำกัด การอ่านหนังสือหลากหลายหมวดหมู่ช่วยให้เห็นภาพรวมของโลกและเชื่อมโยงความคิดสร้างสรรค์เข้าด้วยกันอย่างสร้างสรรค์เพื่อแก้ปัญหาระดับโลก"
    },
    {
        id: "winfrey",
        name: "Oprah Winfrey",
        tagline: "พิธีกรและผู้มีอิทธิพลระดับโลก • ต้นแบบของจิตสำนึกและการรู้คุณ",
        tag: "ความกตัญญูและสมาธิ",
        emoji: "👑",
        habits: [
            "จดบันทึกความรู้สึกขอบคุณ (Gratitude Journal) 5 สิ่งในทุกๆ เย็น",
            "ฝึกสมาธิ (Meditation) วันละ 20 นาทีตอนเช้าและตอนเย็นเพื่อความสงบทางจิตใจ",
            "ตื่นนอนโดยใช้จิตสำนึกปลุกตัวเอง ค่อยๆ สัมผัสความรู้สึกก่อนลุกจากเตียง"
        ],
        bio: "โอปราห์เปลี่ยนอดีตที่เต็มไปด้วยบาดแผลและความยากจนสู่มหาเศรษฐีผ่านทัศนคติเชิงบวกและการมีวินัยต่อความคิด เธอเน้นย้ำว่า การขอบคุณสิ่งที่มีอยู่จะยิ่งทำให้เรามีสิ่งดีๆ เข้ามาในชีวิตเพิ่มขึ้น"
    }
];

const articles = [
    {
        id: "atomic-habits",
        title: "พลังแห่งการทำสิ่งเล็กๆ วันละ 1% (Atomic Habits Summary)",
        category: "Mindset",
        readTime: 4,
        text: `หากคุณพัฒนาตัวเองขึ้นเพียงวันละ 1% ทุกๆ วันเป็นเวลาหนึ่งปี คุณจะกลายเป็นคนที่ดีขึ้นกว่าเดิมถึง 37 เท่าในตอนสิ้นปี! ในทางตรงกันข้าม หากคุณแย่ลงวันละ 1% คุณจะลดลงจนเกือบเหลือศูนย์... 
        <br><br>
        คีย์เวิร์ดสำคัญคือ <b>'ความสม่ำเสมอ' (Consistency)</b> การกระทำเล็กๆ ที่ดูเหมือนไม่มีผลอะไรในวันนี้ เช่น การอ่านหนังสือวันละ 2 หน้า หรือการวิดพื้น 5 ครั้ง เมื่อสะสมผ่านเวลาจะเกิดแรงเหวี่ยงอันมหาศาล (Compound Effect) 
        <br><br>
        เจมส์ เคลียร์ ผู้เขียนได้ระบุ <b>กฎ 4 ข้อของการสร้างนิสัยที่ดี</b> ไว้ดังนี้:
        <br>
        1. <b>ทำให้เห็นชัดเจน (Make it obvious):</b> วางแผนและวางสิ่งที่จะกระตุ้นนิสัยให้อยู่ในจุดที่มองเห็นง่าย
        <br>
        2. <b>ทำให้น่าดึงดูดใจ (Make it attractive):</b> ผูกนิสัยใหม่เข้ากับสิ่งที่ชอบทำ
        <br>
        3. <b>ทำให้ง่าย (Make it easy):</b> ลดความยุ่งยาก เริ่มจากก้าวเล็กๆ ที่สุด
        <br>
        4. <b>ทำให้พึงพอใจทันที (Make it satisfying):</b> ให้รางวัลตัวเองเล็กน้อยทันทีเมื่อทำสำเร็จ`
    },
    {
        id: "sleep-hacks",
        title: "ทำไม 'การนอนหลับ' จึงเป็นเทคนิคพัฒนาตัวเองที่ดีที่สุด",
        category: "Health",
        readTime: 5,
        text: `หลายคนคิดว่าการนอนน้อยลงเพื่อไปทำงานคือวิถีของคนขยัน แต่ความจริงแล้ว การนอนหลับที่ไม่มีคุณภาพคือตัวทำลายประสิทธิภาพการทำงานที่ร้ายแรงที่สุดและทำให้สมองตื้อ
        <br><br>
        ในขณะที่คุณนอนหลับ สมองจะทำงานด้วยการเคลียร์ของเสียตกค้าง จัดระเบียบความจำระยะยาว และซ่อมแซมเซลล์ที่สึกหรอ การนอนหลับ 7-8 ชั่วโมงอย่างมีคุณภาพช่วยเพิ่มความคิดสร้างสรรค์ การตัดสินใจที่เฉียบคม และการควบคุมอารมณ์ที่ดีขึ้น
        <br><br>
        <b>เคล็ดลับการนอนหลับให้ได้คุณภาพสูง:</b>
        <br>
        • งดแสงสีฟ้าจากโทรศัพท์มือถือและหน้าจอก่อนเข้านอนอย่างน้อย 1 ชั่วโมง
        <br>
        • รักษาอุณหภูมิห้องนอนให้เย็นพอดีและมืดสนิท
        <br>
        • เข้านอนและตื่นนอนในเวลาใกล้เคียงกันทุกๆ วันเพื่อปรับวงจรร่างกาย (Circadian Rhythm)`
    },
    {
        id: "pomodoro-tech",
        title: "วิธีฟื้นฟูพลังสมองและเพิ่มความจำด้วยเทคนิค Pomodoro",
        category: "Productivity",
        readTime: 3,
        text: `เทคนิค Pomodoro คือเครื่องมือบริหารเวลาขั้นพื้นฐานแต่ทรงพลัง พัฒนาโดย Francesco Cirillo โดยแบ่งเวลาการทำงานออกเป็นช่วงๆ เพื่อลดความเหนื่อยล้าของสมองและสร้างความมีสมาธิ
        <br><br>
        <b>ขั้นตอนง่ายๆ ในการเริ่มทำ Pomodoro:</b>
        <br>
        1. <b>เลือกงานที่ต้องทำ:</b> จดจ่อเฉพาะงานชิ้นเดียว
        <br>
        2. <b>ตั้งเวลา 25 นาที:</b> ทำงานอย่างเต็มที่โดยไม่มีการวอกแวกใดๆ (เรียกช่วงเวลานี้ว่า 1 Pomodoro)
        <br>
        3. <b>พักสั้นๆ 5 นาที:</b> ยืนขึ้น ยืดเส้นยืดสาย ดื่มน้ำ หรือมองไปไกลๆ ห้ามเปิดสมาร์ทโฟนอ่านข้อมูลเครียดๆ
        <br>
        4. <b>ทำซ้ำจนครบ 4 รอบ:</b> จากนั้นค่อยทำการพักยาว 15-30 นาทีเพื่อชาร์จสมองอีกครั้ง`
    }
];

const audiobooks = [
    {
        id: 0,
        title: "Atomic Habits",
        author: "James Clear",
        duration: "01:30",
        durationSeconds: 90,
        lang: "th-TH",
        summaryText: "อโตมิก แฮบิตส์ คือพลังของนิสัยเล็กๆ ที่เปลี่ยนชีวิตได้มหาศาล เขียนโดย เจมส์ เคลียร์ ใจความสำคัญคือ การเปลี่ยนแปลงชีวิตไม่จำเป็นต้องอาศัยการก้าวครั้งใหญ่อย่างบ้าคลั่ง แต่ให้ทำทีละนิดเพียงหนึ่งเปอร์เซ็นต์ทุกวัน การปรับปรุงนิสัยเล็กๆ จะช่วยสะสมพลังจนกลายเป็นผลลัพธ์มหาศาลในอนาคต เช่นเดียวกับพลังดอกเบี้ยทบต้น จงเน้นที่การจัดระบบชีวิตไม่ใช่แค่การมุ่งมั่นเป้าหมายอย่างเดียว"
    },
    {
        id: 1,
        title: "The 5 AM Club",
        author: "Robin Sharma",
        duration: "01:15",
        durationSeconds: 75,
        lang: "th-TH",
        summaryText: "เดอะ ไฟว์ เอ เอ็ม คลับ เขียนโดย โรบิน ชาร์มา เสนอสูตรการตื่นนอนเวลาตีห้าเพื่อมาปฏิวัติชีวิต โดยแบ่งเวลาเป็นสูตร ยี่สิบ ยี่สิบ ยี่สิบ คือ ยี่สิบนาทีแรกเพื่อขยับเคลื่อนไหวร่างกายเรียกเหงื่อ ยี่สิบนาทีถัดมาเพื่อทบทวนตัวเองเขียนบันทึกความรู้สึก และยี่สิบนาทีสุดท้ายเพื่อเรียนรู้ทักษะใหม่ๆ เวลาหนึ่งชั่วโมงทองคำยามเช้านี้จะสร้างความแตกต่างของประสิทธิภาพสมองและจิตวิญญาณตลอดทั้งวันของคุณ"
    },
    {
        id: 2,
        title: "Deep Work",
        author: "Cal Newport",
        duration: "01:20",
        durationSeconds: 80,
        lang: "th-TH",
        summaryText: "ดีป เวิร์ก ทำงานอย่างมีสมาธิขั้นสูงเพื่อผลลัพธ์ที่ยอดเยี่ยม เขียนโดย แคล นิวพอร์ต กล่าวถึงทักษะที่มีค่าที่สุดในเศรษฐกิจยุคใหม่ นั่นคือความสามารถในการจดจ่อกับการทำงานที่ซับซ้อนโดยปราศจากสิ่งรบกวน วิธีสร้างคือตัดช่องทางโซเชียลมีเดีย กำหนดตารางเวลาทำงานลึก และฝึกปฏิเสธงานรอง เพื่อให้สมองของคุณทำงานได้เต็มขีดความสามารถที่แท้จริง"
    }
];

const morningTips = [
    {
        num: "กฎข้อที่ 1",
        title: "กฎ 5 วินาที (5-Second Rule)",
        desc: "เมื่อลืมตาตื่นและรู้สึกไม่อยากลุก ให้นับถอยหลัง 5-4-3-2-1 แล้วลุกทันที! วิธีนี้จะช่วยบล็อกการลังเลของสมองก่อนที่ความเกียจคร้านหรือข้ออ้างจะเริ่มทำงาน"
    },
    {
        num: "กฎข้อที่ 2",
        title: "หน้าต่างยามเช้า (Get Sunlight)",
        desc: "การเปิดม่านและรับแสงแดดยามเช้าประมาณ 5-10 นาที จะช่วยส่งสัญญาณให้สมองหยุดหลั่งฮอร์โมนเมลาโทนิน (ที่ทำให้ง่วง) และเพิ่มความกระปรี้กระเปร่าตามธรรมชาติ"
    },
    {
        num: "กฎข้อที่ 3",
        title: "เติมน้ำให้ร่างกาย (Rehydrate First)",
        desc: "การดื่มน้ำเปล่าแก้วใหญ่ทันทีหลังตื่นนอนจะช่วยปลุกอวัยวะภายใน เติมความชุ่มชื้นให้สมองที่ขาดน้ำมาตลอดทั้งคืน และช่วยกระตุ้นการขับถ่ายให้เป็นระบบ"
    },
    {
        num: "กฎข้อที่ 4",
        title: "งดหน้าจอ 30 นาที (No Screens)",
        desc: "การเช็กข่าวหรือแชททันทีหลังตื่นนอนทำให้สมองข้ามขั้นตอนการเปลี่ยนคลื่นสมอง ทำให้อารมณ์ถูกชักจูงจากภายนอกและสร้างความเครียดตั้งแต่เริ่มต้นวันใหม่"
    }
];

// --- App State Variables ---
let habitsList = [];
let activeBookIndex = 0;
let isAudiobookPlaying = false;
let audioPlayTimer = null;
let currentAudioElapsed = 0;
let currentMorningTipIndex = 0;
let speechInstance = null;
let ttsEnabled = true;
let userStreak = 0;

// --- DOM Elements ---
const streakEl = document.getElementById("streak-count");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const kpiScoreEl = document.getElementById("kpi-score");
const kpiFillEl = document.getElementById("kpi-progress-fill");
const kpiEmojiEl = document.getElementById("kpi-progress-emoji");
const kpiStatusTextEl = document.getElementById("kpi-status-text");
const habitListEl = document.getElementById("habit-list");
const addHabitForm = document.getElementById("add-habit-form");
const newHabitInput = document.getElementById("new-habit-input");

// Audiobook
const activeTitleEl = document.getElementById("active-book-title");
const activeAuthorEl = document.getElementById("active-book-author");
const playerTimeEl = document.getElementById("player-time");
const playerDurationEl = document.getElementById("player-duration");
const audioProgressFill = document.getElementById("audio-progress-fill");
const audioProgressContainer = document.getElementById("audio-progress-container");
const playBookBtn = document.getElementById("play-book-btn");
const prevBookBtn = document.getElementById("prev-book-btn");
const nextBookBtn = document.getElementById("next-book-btn");
const speechSpeedSelect = document.getElementById("speech-speed");
const ttsVoiceToggleBtn = document.getElementById("tts-voice-toggle");
const playlistContainer = document.getElementById("playlist-container");
const tapeGraphic = document.getElementById("tape-graphic");
const reelLeft = document.getElementById("reel-left");
const reelRight = document.getElementById("reel-right");

// Morning tip carousel
const tipCardEl = document.getElementById("tip-card");
const tipNumEl = document.getElementById("tip-num");
const tipTitleEl = document.getElementById("tip-title");
const tipDescEl = document.getElementById("tip-desc");
const carouselDots = document.querySelectorAll(".carousel-dots .dot");
const morningChecks = document.querySelectorAll(".morning-check-input");

// Stories & Articles
const storiesContainer = document.getElementById("stories-container");
const articlesContainer = document.getElementById("articles-container");

// Modals
const articleModal = document.getElementById("article-modal");
const articleModalCloseBtn = document.getElementById("close-modal-btn");
const articleModalTitle = document.getElementById("modal-title");
const articleModalCategory = document.getElementById("modal-category");
const articleModalReadTime = document.getElementById("modal-read-time");
const articleModalBody = document.getElementById("modal-body-text");
const modalOverlay = document.getElementById("modal-overlay");

const storyModal = document.getElementById("story-modal");
const storyModalCloseBtn = document.getElementById("close-story-modal-btn");
const storyModalName = document.getElementById("story-modal-name");
const storyModalTagline = document.getElementById("story-modal-tagline");
const storyModalHabits = document.getElementById("story-modal-habits");
const storyModalBio = document.getElementById("story-modal-bio");
const storyModalAvatar = document.getElementById("story-modal-avatar");
const storyModalOverlay = document.getElementById("story-modal-overlay");


// ==========================================
// 1. THEME TOGGLE (LIGHT / DARK)
// ==========================================
function initTheme() {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggleBtn.querySelector("i");
    if (theme === "dark") {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
}


// ==========================================
// 2. MICRO-KPI HABIT TRACKER LOGIC
// ==========================================
function initHabits() {
    // Load streak count
    userStreak = parseInt(localStorage.getItem("growup-streak") || "0", 10);
    streakEl.textContent = userStreak;

    // Load habits list
    const savedHabits = localStorage.getItem("growup-habits");
    if (savedHabits) {
        habitsList = JSON.parse(savedHabits);
    } else {
        habitsList = [...defaultHabits];
        saveHabitsToStorage();
    }
    renderHabits();
}

function saveHabitsToStorage() {
    localStorage.setItem("growup-habits", JSON.stringify(habitsList));
}

function calculateKPI() {
    if (habitsList.length === 0) return 0;
    const completedCount = habitsList.filter(h => h.completed).length;
    return Math.round((completedCount / habitsList.length) * 100);
}

function updateKPIUI() {
    const score = calculateKPI();
    kpiScoreEl.textContent = `KPI: ${score}%`;
    kpiFillEl.style.width = `${score}%`;
    kpiEmojiEl.style.left = `${score}%`;
    
    // Status text & Emoji adjustment
    if (score === 0) {
        kpiEmojiEl.textContent = "🌱";
        kpiStatusTextEl.textContent = "วันนี้ยังไม่ได้เริ่มเลย! มาเริ่มสร้างความสำเร็จทีละนิดกันนะ ✨";
    } else if (score < 40) {
        kpiEmojiEl.textContent = "🌿";
        kpiStatusTextEl.textContent = "ดีมาก! ต้นกล้าความสำเร็จเริ่มแตกใบแล้ว พัฒนาขึ้นเรื่อยๆ นะ 🌱";
    } else if (score < 75) {
        kpiEmojiEl.textContent = "🌳";
        kpiStatusTextEl.textContent = "ยอดเยี่ยม! คุณมาได้ครึ่งทางแล้ว รักษาความสม่ำเสมอนี้ไว้! 💪";
    } else if (score < 100) {
        kpiEmojiEl.textContent = "🌸";
        kpiStatusTextEl.textContent = "อีกแค่นิดเดียวเท่านั้น! ความสมบูรณ์แบบอยู่แค่เอื้อมแล้ว 🌟";
    } else {
        kpiEmojiEl.textContent = "🏆";
        kpiStatusTextEl.textContent = "ยินดีด้วย! คุณบรรลุเป้าหมาย 100% แล้ววันนี้! วันของคุณช่างทรงพลัง 🎉";
        triggerCelebration();
    }
}

function triggerCelebration() {
    // Check if celebration has run today to avoid repeated flashes
    const today = new Date().toDateString();
    const lastCelebrated = localStorage.getItem("growup-last-celebrated");
    
    if (lastCelebrated !== today) {
        localStorage.setItem("growup-last-celebrated", today);
        
        // Fire confetti
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#9ED8BB', '#C5B3E6', '#FFC09F', '#A2D2FF', '#FFADAD']
            });
        }
        
        // Increase streak
        userStreak++;
        localStorage.setItem("growup-streak", userStreak);
        streakEl.textContent = userStreak;
        
        // Bounce the streak badge
        streakEl.parentElement.classList.add("shake-animation");
        setTimeout(() => {
            streakEl.parentElement.classList.remove("shake-animation");
        }, 1000);
    }
}

function renderHabits() {
    habitListEl.innerHTML = "";
    
    if (habitsList.length === 0) {
        habitListEl.innerHTML = `
            <div class="empty-state">
                <p>ไม่มีนิสัยสำหรับวันนี้ ลองเพิ่มนิสัยใหม่ที่ด้านล่างสิ! 👇</p>
            </div>
        `;
        updateKPIUI();
        return;
    }

    habitsList.forEach(habit => {
        const item = document.createElement("div");
        item.className = `habit-item ${habit.completed ? "completed" : ""}`;
        item.dataset.id = habit.id;
        
        item.innerHTML = `
            <div class="habit-main">
                <span class="checkbox-custom"></span>
                <span class="habit-text">${escapeHTML(habit.text)}</span>
            </div>
            <button class="btn-delete-habit" title="ลบนิสัยนี้">
                <i class="far fa-trash-can"></i>
            </button>
        `;
        
        // Toggle habit click
        item.querySelector(".habit-main").addEventListener("click", () => {
            toggleHabit(habit.id);
        });
        
        // Delete habit click
        item.querySelector(".btn-delete-habit").addEventListener("click", (e) => {
            e.stopPropagation();
            deleteHabit(habit.id);
        });
        
        habitListEl.appendChild(item);
    });
    
    updateKPIUI();
}

function toggleHabit(id) {
    habitsList = habitsList.map(h => {
        if (h.id === id) {
            return { ...h, completed: !h.completed };
        }
        return h;
    });
    saveHabitsToStorage();
    renderHabits();
}

function deleteHabit(id) {
    habitsList = habitsList.filter(h => h.id !== id);
    saveHabitsToStorage();
    renderHabits();
}

function addHabit(text) {
    const newHabit = {
        id: Date.now(),
        text: text.trim(),
        completed: false
    };
    habitsList.push(newHabit);
    saveHabitsToStorage();
    renderHabits();
}

addHabitForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = newHabitInput.value;
    if (text.trim()) {
        addHabit(text);
        newHabitInput.value = "";
    }
});


// ==========================================
// 3. AUDIOBOOK PLAYER LOGIC (WEB SPEECH API)
// ==========================================
function initAudiobook() {
    // Generate playlist UI
    playlistContainer.innerHTML = "";
    audiobooks.forEach((book, index) => {
        const item = document.createElement("div");
        item.className = `playlist-item ${index === activeBookIndex ? "active" : ""}`;
        item.innerHTML = `
            <span>${book.title} - <small>${book.author}</small></span>
            <span class="playlist-play-icon"><i class="fas ${index === activeBookIndex ? 'fa-volume-high' : 'fa-play'}"></i> (${book.duration})</span>
        `;
        item.addEventListener("click", () => {
            switchBook(index);
        });
        playlistContainer.appendChild(item);
    });

    updatePlayerUI();
}

function updatePlayerUI() {
    const book = audiobooks[activeBookIndex];
    activeTitleEl.textContent = book.title;
    activeAuthorEl.textContent = book.author;
    playerDurationEl.textContent = book.duration;
    
    // Update active playlist item highlight
    const items = playlistContainer.querySelectorAll(".playlist-item");
    items.forEach((item, index) => {
        if (index === activeBookIndex) {
            item.className = "playlist-item active";
            item.querySelector(".playlist-play-icon i").className = "fas fa-volume-high";
        } else {
            item.className = "playlist-item";
            item.querySelector(".playlist-play-icon i").className = "fas fa-play";
        }
    });

    // Reset progress
    resetAudioProgress();
}

function switchBook(index) {
    stopSpeech();
    activeBookIndex = index;
    updatePlayerUI();
    if (isAudiobookPlaying) {
        startSpeech();
    }
}

function resetAudioProgress() {
    currentAudioElapsed = 0;
    audioProgressFill.style.width = "0%";
    playerTimeEl.textContent = "00:00";
    if (audioPlayTimer) {
        clearInterval(audioPlayTimer);
        audioPlayTimer = null;
    }
}

function togglePlayAudiobook() {
    if (isAudiobookPlaying) {
        pauseAudiobook();
    } else {
        playAudiobook();
    }
}

function playAudiobook() {
    isAudiobookPlaying = true;
    playBookBtn.innerHTML = '<i class="fas fa-pause"></i>';
    tapeGraphic.classList.add("playing");
    startSpeech();
    startAudioProgressTimer();
}

function pauseAudiobook() {
    isAudiobookPlaying = false;
    playBookBtn.innerHTML = '<i class="fas fa-play"></i>';
    tapeGraphic.classList.remove("playing");
    pauseSpeech();
    if (audioPlayTimer) {
        clearInterval(audioPlayTimer);
        audioPlayTimer = null;
    }
}

function startAudioProgressTimer() {
    if (audioPlayTimer) clearInterval(audioPlayTimer);
    
    const activeBook = audiobooks[activeBookIndex];
    const totalSec = activeBook.durationSeconds;
    
    audioPlayTimer = setInterval(() => {
        // SpeechSpeed rate modifies progress speed
        const speed = parseFloat(speechSpeedSelect.value) || 1.0;
        currentAudioElapsed += speed; 
        
        if (currentAudioElapsed >= totalSec) {
            currentAudioElapsed = totalSec;
            updateProgressUI(currentAudioElapsed, totalSec);
            pauseAudiobook();
            resetAudioProgress();
            stopSpeech();
            // Automatically switch to next book or stop
        } else {
            updateProgressUI(currentAudioElapsed, totalSec);
        }
    }, 1000);
}

function updateProgressUI(elapsed, total) {
    const progressPercent = (elapsed / total) * 100;
    audioProgressFill.style.width = `${progressPercent}%`;
    playerTimeEl.textContent = formatTime(Math.floor(elapsed));
}

function formatTime(sec) {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Web Speech API / TTS Logic
function startSpeech() {
    if (!ttsEnabled) return;
    
    // Stop any ongoing speech first
    window.speechSynthesis.cancel();
    
    const activeBook = audiobooks[activeBookIndex];
    speechInstance = new SpeechSynthesisUtterance(activeBook.summaryText);
    
    // Config language
    speechInstance.lang = activeBook.lang;
    
    // Speed rate
    const speed = parseFloat(speechSpeedSelect.value) || 1.0;
    speechInstance.rate = speed;
    
    // Get available Thai voices if reading Thai
    if (activeBook.lang === "th-TH") {
        const voices = window.speechSynthesis.getVoices();
        const thaiVoice = voices.find(voice => voice.lang.includes("TH") || voice.lang.includes("th"));
        if (thaiVoice) speechInstance.voice = thaiVoice;
    }

    // Handle end event
    speechInstance.onend = () => {
        if (isAudiobookPlaying) {
            // Only handle if still playing (not manually paused)
            resetAudioProgress();
            pauseAudiobook();
        }
    };

    speechInstance.onerror = (e) => {
        console.error("SpeechSynthesis error: ", e);
    };

    window.speechSynthesis.speak(speechInstance);
}

function pauseSpeech() {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
    }
}

function resumeSpeech() {
    if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
    } else {
        startSpeech();
    }
}

function stopSpeech() {
    window.speechSynthesis.cancel();
}

// Event listeners for Audiobook controls
playBookBtn.addEventListener("click", () => {
    // Web speech API sometimes requires interaction to wake up
    if (window.speechSynthesis.paused) {
        isAudiobookPlaying = true;
        playBookBtn.innerHTML = '<i class="fas fa-pause"></i>';
        tapeGraphic.classList.add("playing");
        window.speechSynthesis.resume();
        startAudioProgressTimer();
    } else {
        togglePlayAudiobook();
    }
});

prevBookBtn.addEventListener("click", () => {
    let newIndex = activeBookIndex - 1;
    if (newIndex < 0) newIndex = audiobooks.length - 1;
    switchBook(newIndex);
});

nextBookBtn.addEventListener("click", () => {
    let newIndex = activeBookIndex + 1;
    if (newIndex >= audiobooks.length) newIndex = 0;
    switchBook(newIndex);
});

speechSpeedSelect.addEventListener("change", () => {
    if (isAudiobookPlaying) {
        // Apply rate on the fly by restarting or updating rate
        // Easiest is to stop and start from calculated percentage (but Web Speech API is simple, we will just restart summary)
        startSpeech();
        startAudioProgressTimer();
    }
});

ttsVoiceToggleBtn.addEventListener("click", () => {
    ttsEnabled = !ttsEnabled;
    if (ttsEnabled) {
        ttsVoiceToggleBtn.innerHTML = '<i class="fas fa-volume-high"></i> เสียง: เปิด';
        ttsVoiceToggleBtn.classList.remove("disabled");
        if (isAudiobookPlaying) startSpeech();
    } else {
        ttsVoiceToggleBtn.innerHTML = '<i class="fas fa-volume-mute"></i> เสียง: ปิด';
        ttsVoiceToggleBtn.classList.add("disabled");
        stopSpeech();
    }
});

// Interactive seeking of progress bar
audioProgressContainer.addEventListener("click", (e) => {
    const width = audioProgressContainer.clientWidth;
    const clickX = e.offsetX;
    const activeBook = audiobooks[activeBookIndex];
    const totalSec = activeBook.durationSeconds;
    
    currentAudioElapsed = (clickX / width) * totalSec;
    updateProgressUI(currentAudioElapsed, totalSec);
    
    if (isAudiobookPlaying) {
        // Restart speech (cannot seek speech easily in Web Speech, so we reset position and continue reading)
        startSpeech();
    }
});


// ==========================================
// 4. MORNING TECHNIQUES & CHECKLIST LOGIC
// ==========================================
function initMorningSection() {
    renderMorningTip();
    
    // Setup carousel navigation dots
    carouselDots.forEach(dot => {
        dot.addEventListener("click", (e) => {
            const index = parseInt(e.target.dataset.index, 10);
            showTip(index);
        });
    });

    // Auto rotate tips every 15 seconds
    setInterval(() => {
        let nextIndex = currentMorningTipIndex + 1;
        if (nextIndex >= morningTips.length) nextIndex = 0;
        showTip(nextIndex);
    }, 15000);

    // Morning checklist localStorage saving
    const savedChecks = localStorage.getItem("growup-morning-checklist");
    if (savedChecks) {
        const checkedIndices = JSON.parse(savedChecks);
        morningChecks.forEach((check, index) => {
            check.checked = checkedIndices.includes(index);
        });
    }

    morningChecks.forEach((check, index) => {
        check.addEventListener("change", () => {
            saveMorningChecklist();
            
            // Trigger quick cute bounce animation
            check.parentElement.classList.add("rubber-bounce");
            setTimeout(() => {
                check.parentElement.classList.remove("rubber-bounce");
            }, 600);
        });
    });
}

function showTip(index) {
    currentMorningTipIndex = index;
    renderMorningTip();
    
    // Update dots
    carouselDots.forEach((dot, idx) => {
        if (idx === index) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

function renderMorningTip() {
    const tip = morningTips[currentMorningTipIndex];
    
    // Fade animation transition
    tipCardEl.style.opacity = 0;
    setTimeout(() => {
        tipNumEl.textContent = tip.num;
        tipTitleEl.textContent = tip.title;
        tipDescEl.textContent = tip.desc;
        tipCardEl.style.opacity = 1;
    }, 200);
}

function saveMorningChecklist() {
    const checkedIndices = [];
    morningChecks.forEach((check, index) => {
        if (check.checked) checkedIndices.push(index);
    });
    localStorage.setItem("growup-morning-checklist", JSON.stringify(checkedIndices));
}


// ==========================================
// 5. SUCCESS STORIES & PORTRAIT AVATARS
// ==========================================
function initSuccessStories() {
    storiesContainer.innerHTML = "";
    
    successStories.forEach(story => {
        const card = document.createElement("div");
        card.className = "story-card";
        card.dataset.id = story.id;
        
        card.innerHTML = `
            <div class="story-avatar">${story.emoji}</div>
            <div class="story-info">
                <h3 class="story-name">${story.name}</h3>
                <span class="story-habit">${story.tag}</span>
            </div>
        `;
        
        card.addEventListener("click", () => {
            openStoryModal(story);
        });
        
        storiesContainer.appendChild(card);
    });
}

function openStoryModal(story) {
    storyModalName.textContent = story.name;
    storyModalTagline.textContent = story.tagline;
    storyModalBio.innerHTML = story.bio;
    storyModalAvatar.textContent = story.emoji;
    
    // Habits bullets
    storyModalHabits.innerHTML = "";
    story.habits.forEach(habit => {
        const li = document.createElement("li");
        li.textContent = habit;
        storyModalHabits.appendChild(li);
    });
    
    storyModal.classList.add("open");
}

function closeStoryModal() {
    storyModal.classList.remove("open");
}


// ==========================================
// 6. ARTICLES READING LOGIC
// ==========================================
function initArticles() {
    articlesContainer.innerHTML = "";
    
    articles.forEach(article => {
        const card = document.createElement("div");
        card.className = "article-card";
        
        card.innerHTML = `
            <div class="article-main-info">
                <span class="article-tag">${article.category}</span>
                <h3 class="article-title">${article.title}</h3>
                <span class="article-meta"><i class="far fa-clock"></i> อ่านประมาณ ${article.readTime} นาที</span>
            </div>
            <button class="btn-read-article" title="เปิดอ่าน">
                <i class="fas fa-chevron-right"></i>
            </button>
        `;
        
        card.addEventListener("click", () => {
            openArticleModal(article);
        });
        
        articlesContainer.appendChild(card);
    });
}

function openArticleModal(article) {
    articleModalTitle.textContent = article.title;
    articleModalCategory.textContent = article.category;
    articleModalReadTime.textContent = article.readTime;
    articleModalBody.innerHTML = article.text;
    
    // Color categorization
    if (article.category === "Mindset") {
        articleModalCategory.style.backgroundColor = "var(--color-red-light)";
        articleModalCategory.style.color = "var(--color-red-dark)";
    } else if (article.category === "Health") {
        articleModalCategory.style.backgroundColor = "var(--color-green-light)";
        articleModalCategory.style.color = "var(--color-green-dark)";
    } else {
        articleModalCategory.style.backgroundColor = "var(--color-blue-light)";
        articleModalCategory.style.color = "var(--color-blue-dark)";
    }

    articleModal.classList.add("open");
}

function closeArticleModal() {
    articleModal.classList.remove("open");
}


// ==========================================
// 7. UTILS & EVENT LISTENERS
// ==========================================
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Modal closing helpers
articleModalCloseBtn.addEventListener("click", closeArticleModal);
modalOverlay.addEventListener("click", closeArticleModal);

storyModalCloseBtn.addEventListener("click", closeStoryModal);
storyModalOverlay.addEventListener("click", closeStoryModal);

// Close modals via Escape Key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeArticleModal();
        closeStoryModal();
    }
});

// Theme button handler
themeToggleBtn.addEventListener("click", toggleTheme);

// Voice list loading for Chrome/Safari compatibility
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        // trigger reload voices cache
        window.speechSynthesis.getVoices();
    };
}


// ==========================================
// INITIALIZE WEB APP
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initHabits();
    initAudiobook();
    initMorningSection();
    initSuccessStories();
    initArticles();
});
