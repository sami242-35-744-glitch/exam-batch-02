<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Golden Batch Exam - 02 (Medical & Varsity Prep)</title>
  <style>
    :root {
      --primary: #4f46e5;
      --primary-hover: #4338ca;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --text: #1e293b;
      --border: #e2e8f0;
      --correct: #10b981;
      --wrong: #ef4444;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 20px;
    }

    .container {
      max-width: 900px;
      margin: 0 auto;
    }

    header {
      text-align: center;
      margin-bottom: 25px;
      padding: 20px;
      background: var(--card-bg);
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
    }

    h1 {
      color: var(--primary);
      font-size: 1.8rem;
      margin-bottom: 5px;
    }

    /* Input & Start Screen */
    .start-screen {
      background: var(--card-bg);
      padding: 30px;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
    }

    input[type="text"] {
      width: 80%;
      max-width: 400px;
      padding: 12px;
      margin: 15px 0;
      border: 2px solid var(--border);
      border-radius: 8px;
      font-size: 1rem;
      outline: none;
    }

    input[type="text"]:focus {
      border-color: var(--primary);
    }

    .btn {
      background: var(--primary);
      color: white;
      border: none;
      padding: 12px 28px;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s;
    }

    .btn:hover {
      background: var(--primary-hover);
    }

    /* Filter Controls */
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 20px;
      justify-content: center;
    }

    .filter-btn {
      background: #e2e8f0;
      color: #334155;
      border: none;
      padding: 8px 14px;
      border-radius: 20px;
      font-size: 0.9rem;
      cursor: pointer;
      font-weight: 500;
    }

    .filter-btn.active {
      background: var(--primary);
      color: white;
    }

    /* Question Cards */
    .question-card {
      background: var(--card-bg);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 18px;
      border: 1px solid var(--border);
      box-shadow: 0 2px 4px rgba(0,0,0,0.02);
    }

    .badge-container {
      display: flex;
      gap: 8px;
      margin-bottom: 10px;
      font-size: 0.8rem;
    }

    .badge {
      padding: 3px 8px;
      border-radius: 4px;
      font-weight: bold;
    }

    .badge-sub { background: #e0e7ff; color: #4338ca; }
    .badge-theory { background: #f1f5f9; color: #475569; }
    .badge-math { background: #ffedd5; color: #c2410c; }

    .option-item {
      display: flex;
      align-items: center;
      padding: 10px 14px;
      margin-top: 8px;
      background: #f8fafc;
      border: 1px solid var(--border);
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.15s;
    }

    .option-item:hover {
      background: #f1f5f9;
    }

    .option-item input {
      margin-right: 12px;
      accent-color: var(--primary);
    }

    .explanation-box {
      margin-top: 15px;
      padding: 14px;
      background: #f8fafc;
      border-left: 4px solid var(--primary);
      border-radius: 6px;
      font-size: 0.95rem;
    }

    #result-container {
      display: none;
      margin-bottom: 25px;
    }
  </style>
</head>
<body>

<div class="container">
  <header>
    <h1>১ সেপ্টেম্বর - গোল্ডেন ব্যাচ এক্সাম : ২</h1>
    <p>পদার্থ + রসায়ন + জীববিজ্ঞান + ইংরেজি ও সাধারণ জ্ঞান</p>
  </header>

  <!-- Start Screen -->
  <div id="start-screen" class="start-screen">
    <h2>পরীক্ষার্থীর নাম লিখে পরীক্ষা শুরু করুন</h2>
    <input type="text" id="student-name" placeholder="আপনার পূর্ণ নাম লিখুন...">
    <p id="name-error" style="color: red; display: none; margin-bottom: 10px;">অনুগ্রহ করে আপনার নাম লিখুন!</p>
    <br>
    <button class="btn" onclick="startExam()">পরীক্ষা শুরু করুন</button>
  </div>

  <!-- Main Quiz Area -->
  <div id="quiz-interface" style="display: none;">
    <div id="result-container"></div>

    <!-- Filter Buttons -->
    <div class="filter-bar">
      <button class="filter-btn active" onclick="filterQuestions('ALL', 'ALL', this)">সব প্রশ্ন</button>
      <button class="filter-btn" onclick="filterQuestions('Biology', 'ALL', this)">জীববিজ্ঞান</button>
      <button class="filter-btn" onclick="filterQuestions('Physics', 'ALL', this)">পদার্থবিজ্ঞান</button>
      <button class="filter-btn" onclick="filterQuestions('Chemistry', 'ALL', this)">রসায়ন</button>
      <button class="filter-btn" onclick="filterQuestions('English/GK', 'ALL', this)">English & GK</button>
      <button class="filter-btn" onclick="filterQuestions('ALL', 'Math', this)">🧮 গাণিতিক (Math)</button>
      <button class="filter-btn" onclick="filterQuestions('ALL', 'Theory', this)">📖 তথ্যভিত্তিক (Theory)</button>
    </div>

    <div style="margin-bottom: 15px; text-align: right; font-weight: 600;">
      পরীক্ষার্থী: <span id="display-student-name" style="color: var(--primary);"></span>
    </div>

    <div id="quiz-container"></div>

    <div style="text-align: center; margin: 30px 0;">
      <button class="btn" onclick="submitExam()" style="padding: 15px 40px; font-size: 1.1rem;">উত্তরপত্র জমা দিন (Submit Exam)</button>
    </div>
  </div>
</div>

<script>
// =================== DATASETS ===================
const questionsData = [
  // --- BIOLOGY (গাজী আজমল ও ড. আবুল হাসান - ২০২৬) ---
  ["লালারসে কোন শর্করা পরিপাককারী এনজাইম থাকে?", ["টায়ালিন ও মলটেজ", "পেপসিন ও ট্রিপসিন", "লাইপেজ", "অ্যামাইলেজ ও রেনিন"], 0, "Easy", "পরিপাক ও শোষণ", "লালারসে টায়ালিন ও মলটেজ নামক শর্করা পরিপাককারী এনজাইম থাকে।", "গাজী আজমল স্যার (২০২৬)", null, "Theory", "Biology"],
  ["পাকস্থলীর কোন কোষ থেকে হাইড্রোক্লোরিক এসিড (HCl) নিঃসৃত হয়?", ["প্যারাইটাল কোষ", "চিফ কোষ", "মিউকাস কোষ", "জি কোষ"], 0, "Easy", "পরিপাক ও শোষণ", "প্যারাইটাল বা অক্সিনটিক কোষ থেকে HCl নিঃসৃত হয়।", "গাজী আজমল স্যার", null, "Theory", "Biology"],
  ["পিত্তরসে কোন এনজাইম থাকে?", ["কোনো এনজাইম থাকে না", "লাইপেজ", "ট্রিপসিন", "অ্যামাইলেজ"], 0, "Easy", "পরিপাক ও শোষণ", "পিত্তরসে কোনো এনজাইম থাকে না; এতে পিত্তলবণ থাকে।", "গাজী আজমল স্যার", null, "Theory", "Biology"],
  ["কোষের 'শক্তিঘর' বা Power House বলা হয় কোনটিকে?", ["মাইটোকন্ড্রিয়া", "রাইবোজোম", "লাইসোজোম", "গলগি বডি"], 0, "Easy", "কোষ ও এর গঠন", "মাইটোকন্ড্রিয়াতে ATP তৈরি হয় বলে একে Power House বলে।", "ড. আবুল হাসান স্যার (২০২৬)", null, "Theory", "Biology"],
  ["প্রোটিন ফ্যাক্টরি (Protein Factory) বলা হয় কোন অঙ্গাণুকে?", ["রাইবোজোম", "লাইসোজোম", "নিউক্লিয়াস", "সেলুলোজ"], 0, "Easy", "কোষ ও এর গঠন", "রাইবোজোমে প্রোটিন সংশ্লেষিত হয়।", "ড. আবুল হাসান স্যার", null, "Theory", "Biology"],

  // --- PHYSICS MATH & THEORY (ড. শাহজাহান তপন ও ইসহাক স্যার - ২০২৬) ---
  ["একটি পরিবাহী গোলকের ব্যাসার্ধ 0.09 m হলে বায়ুতে এর ধারকত্ব (Capacitance) কত?", ["10⁻¹¹ F (10 pF)", "1 F", "9 × 10⁹ F", "8.854 × 10⁻¹² F"], 0, "Medium", "স্থির তড়িৎ", "C = 4πε₀ r = r / k = 0.09 / (9 × 10⁹) = 1 × 10⁻¹¹ F।", "ইসহাক স্যার (২০২৬)", "C = r / (9 × 10⁹)", "Math", "Physics"],
  ["2 μF এবং 3 μF ধারকত্বের দুটি ধারক শ্রেণীবদ্ধভাবে যুক্ত করলে তুল্য ধারকত্ব কত?", ["1.2 μF", "5 μF", "6 μF", "0.83 μF"], 0, "Medium", "স্থির তড়িৎ", "Cs = (C1 × C2) / (C1 + C2) = (2 × 3) / (2 + 3) = 6/5 = 1.2 μF।", "ইসহাক স্যার", "Cs = (C1 × C2) / (C1 + C2)", "Math", "Physics"],
  ["পরিবর্তী প্রবাহের শীর্ষ মান I₀ = 10 A হলে এর বর্গমূলীয় গড় বর্গ মান (Irms) কত?", ["7.07 A", "14.14 A", "5 A", "10 A"], 0, "Medium", "পরিবর্তী প্রবাহ", "Irms = I₀ / √2 = 10 / 1.414 = 7.07 A।", "ড. শাহজাহান তপন স্যার", "Irms = 0.707 × I₀", "Math", "Physics"],
  ["একটি 0.1 H স্বাবেশ গুণাঙ্কের কুণ্ডলীতে 0.1 sec এ প্রবাহ 5A থেকে 0A হলে আবিষ্ট e.m.f কত?", ["5 V", "0.5 V", "50 V", "1 V"], 0, "Hard", "তড়িৎচৌম্বক আবেশ", "e = L × (dI/dt) = 0.1 × (5 / 0.1) = 5 V।", "ড. শাহজাহান তপন স্যার", "e = L × (ΔI / Δt)", "Math", "Physics"],
  ["লেঞ্জের সূত্র (Lenz's Law) কিসের নিত্যতা সূত্র প্রকাশ করে?", ["শক্তির নিত্যতা", "ভরবেগের নিত্যতা", "আধানের নিত্যতা", "কৌণিক ভরবেগ"], 0, "Easy", "তড়িৎচৌম্বক আবেশ", "আবিষ্ট প্রবাহের দিক সৃষ্টির কারণকে বাধা দেয়, যা শক্তির সংরক্ষণশীলতা মেনে চলে।", "ড. শাহজাহান তপন স্যার", null, "Theory", "Physics"],

  // --- CHEMISTRY MATH & THEORY (হাজারী-নাগ স্যার - ২০২৬) ---
  ["ভিনেগারে ইথানয়িক এসিডের ঘনমাত্রা কত শতাংশ?", ["৬ - ১০%", "৪ - ৮%", "১০ - ১৫%", "২ - ৫%"], 0, "Easy", "কর্মমুখী রসায়ন", "ইথানয়িক এসিডের ৬-১০% জলীয় দ্রবণকে ভিনেগার বলে।", "হাজারী-নাগ স্যার (২০২৬)", null, "Theory", "Chemistry"],
  ["100 mL 0.1 M HCl দ্রবণ তৈরিতে কত গ্রাম HCl লাগবে? (Molar mass = 36.5)", ["0.365 g", "3.65 g", "36.5 g", "0.0365 g"], 0, "Medium", "কর্মমুখী রসায়ন", "w = (S × M × V) / 1000 = (0.1 × 36.5 × 100) / 1000 = 0.365 g।", "হাজারী-নাগ স্যার", "w = (SMV)/1000", "Math", "Chemistry"],
  ["নিচের কোনটি কৃত্রিম প্রিজারভেটিভস (Sodium benzoate) এর সর্বোচ্চ অনুমোদিত সীমা?", ["0.1%", "1.0%", "5.0%", "0.01%"], 0, "Hard", "কর্মমুখী রসায়ন", "সোডিয়াম বেঞ্জোয়েট সর্বোচ্চ ০.১% বা 1000 ppm মাত্রায় নিরাপদ।", "হাজারী-নাগ স্যার", null, "Theory", "Chemistry"],
  ["দুধের মূল প্রোটিনের নাম কী?", ["কেসিন (Casein)", "আলবুমিন", "গ্লোবুলিন", "কেরাটিন"], 0, "Easy", "কর্মমুখী রসায়ন", "দুধে প্রায় ৮০% কেসিন নামক প্রোটিন থাকে।", "হাজারী-নাগ স্যার", null, "Theory", "Chemistry"],

  // --- ENGLISH & GK ---
  ["He has no hanker ___ wealth.", ["after", "for", "to", "in"], 0, "Easy", "English", "Hanker after/for means to have a strong desire.", "Advanced Learner's", null, "Theory", "English/GK"],
  ["Hard work is key ___ success.", ["to", "for", "of", "in"], 0, "Easy", "English", "Key to success (সাফল্যের চাবিকাঠি)।", "Advanced Learner's", null, "Theory", "English/GK"],
  ["১৯৫২ সালের ভাষা আন্দোলনের সময় পূর্ব বাংলার মুখ্যমন্ত্রী কে ছিলেন?", ["নুরুল আমীন", "খাজা নাজিমুদ্দিন", "মৌলভি এ কে ফজলুল হক", "শহীদ সোহরাওয়ার্দী"], 0, "Easy", "GK", "পূর্ব বাংলার মুখ্যমন্ত্রী ছিলেন নুরুল আমীন।", "MP3 GK", null, "Theory", "English/GK"],
  ["ঐতিহাসিক ৬ দফা দাবি কোথায় আনুষ্ঠানিকভাবে উপস্থাপন করা হয়?", ["লাহোরে", "ঢাকা", "করাচি", "চট্টগ্রাম"], 0, "Easy", "GK", "১৯৬৬ সালের ফেব্রুয়ারিতে লাহোরে বিরোধী দলের সম্মেলনে ৬ দফা পেশ করা হয়।", "MP3 GK", null, "Theory", "English/GK"]
];

// Reference Writers DB
const multiWriterDB = {
  "Biology": [{ writer: "গাজী আজমল", info: "মূল পাঠ্যবই" }, { writer: "ড. আবুল হাসান", info: "উদ্ভিদবিজ্ঞান সংকলন" }],
  "Physics": [{ writer: "ড. শাহজাহান তপন", info: "থিওরি রেফারেন্স" }, { writer: "প্রফেসর মো: ইসহাক", info: "গাণিতিক সূত্রাবলি" }],
  "Chemistry": [{ writer: "হাজারী-নাগ", info: "মূল টেক্সটবুক ২০২৬" }],
  "English/GK": [{ writer: "MP3 / Advanced Grammar", info: "মানসম্মত জব ও ভর্তি সহায়িকা" }]
};

// =================== STATE MANAGEMENT ===================
const questionBank = [];
const userAnswers = {};
let studentName = "";
let currentFilter = { subject: "ALL", qType: "ALL" };

// Build Question Structure
questionsData.forEach((q, index) => {
  questionBank.push({
    id: index + 1,
    question: q[0],
    options: q[1],
    correct: q[2],
    difficulty: q[3],
    topic: q[4],
    explanation: q[5],
    writerRef: q[6],
    shortcut: q[7],
    qType: q[8],
    subject: q[9],
    multiWriters: multiWriterDB[q[9]] || []
  });
});

// =================== INTERFACE & LOGIC ===================
function startExam() {
  const input = document.getElementById("student-name");
  const error = document.getElementById("name-error");
  if (!input.value.trim()) {
    error.style.display = "block";
    return;
  }
  error.style.display = "none";
  studentName = input.value.trim();
  
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("quiz-interface").style.display = "block";
  document.getElementById("display-student-name").innerText = studentName;
  
  renderQuestions();
}

function selectOption(qId, optIdx) {
  userAnswers[qId] = optIdx;
}

function filterQuestions(subject, qType, btn) {
  currentFilter.subject = subject;
  currentFilter.qType = qType;
  
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderQuestions();
}

function getFilteredList() {
  return questionBank.filter(q => {
    const matchSub = currentFilter.subject === "ALL" || q.subject === currentFilter.subject;
    const matchType = currentFilter.qType === "ALL" || q.qType === currentFilter.qType;
    return matchSub && matchType;
  });
}

function renderQuestions() {
  const container = document.getElementById("quiz-container");
  const list = getFilteredList();

  if (list.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:30px; color:#64748b;">কোনো প্রশ্ন পাওয়া যায়নি!</div>`;
    return;
  }

  container.innerHTML = list.map((q, idx) => `
    <div class="question-card">
      <div class="badge-container">
        <span class="badge badge-sub">${q.subject}</span>
        <span class="badge ${q.qType === 'Math' ? 'badge-math' : 'badge-theory'}">${q.qType === 'Math' ? '🧮 Math' : '📖 Theory'}</span>
        <span style="color:#64748b; margin-left:auto;">${q.topic} | ${q.difficulty}</span>
      </div>
      <h3 style="font-size: 1.05rem; margin-bottom: 10px;">${idx + 1}. ${q.question}</h3>
      <div>
        ${q.options.map((opt, oIdx) => `
          <label class="option-item">
            <input type="radio" name="q_${q.id}" value="${oIdx}" ${userAnswers[q.id] === oIdx ? 'checked' : ''} onchange="selectOption(${q.id}, ${oIdx})">
            ${opt}
          </label>
        `).join('')}
      </div>
      <div id="exp-${q.id}" class="explanation-box" style="display:none;"></div>
    </div>
  `).join('');
}

function submitExam() {
  let score = 0, correct = 0, wrong = 0, skipped = 0;
  const list = getFilteredList();

  list.forEach(q => {
    const selected = userAnswers[q.id];
    const expBox = document.getElementById(`exp-${q.id}`);

    if (selected === undefined) {
      skipped++;
    } else if (selected === q.correct) {
      score += 1;
      correct++;
    } else {
      score -= 0.25;
      wrong++;
    }

    if (expBox) {
      expBox.style.display = "block";
      const isCorrect = selected === q.correct;
      const statusText = selected === undefined ? "উত্তর দেওয়া হয়নি" : (isCorrect ? "সঠিক উত্তর!" : "ভুল উত্তর!");
      const statusColor = selected === undefined ? "#64748b" : (isCorrect ? "#10b981" : "#ef4444");

      const writersHtml = q.multiWriters.length > 0 ? `
        <div style="margin-top: 8px; font-size: 0.85rem; color: #475569;">
          <strong>রেফারেন্স লেখক:</strong> ${q.multiWriters.map(w => `${w.writer} (${w.info})`).join(', ')}
        </div>
      ` : '';

      expBox.innerHTML = `
        <strong style="color:${statusColor};">${statusText}</strong><br>
        <div><strong>সঠিক উত্তর:</strong> ${q.options[q.correct]}</div>
        <div><strong>ব্যাখ্যা:</strong> ${q.explanation}</div>
        ${q.shortcut ? `<div style="color:#d97706; font-size:0.9rem;"><strong>শর্টকাট:</strong> ${q.shortcut}</div>` : ''}
        ${writersHtml}
      `;
    }
  });

  const total = list.length;
  const finalScore = score > 0 ? score.toFixed(2) : "0.00";
  const percentage = total > 0 ? ((correct / total) * 100).toFixed(1) : 0;

  document.getElementById("result-container").style.display = "block";
  document.getElementById("result-container").innerHTML = `
    <div style="padding: 20px; background: #ecfdf5; border: 2px solid #10b981; border-radius: 12px; text-align: center;">
      <h2 style="color: #065f46;">পরীক্ষার ফলাফল</h2>
      <p>পরীক্ষার্থী: <strong>${studentName}</strong></p>
      <h3 style="margin: 10px 0;">স্কোর: ${finalScore} / ${total} (${percentage}%)</h3>
      <p style="font-size: 0.9rem; color: #475569;">সঠিক: ${correct}টি | ভুল: ${wrong}টি | স্কিপড: ${skipped}টি (নেগেটিভ মার্কিং: ০.২৫)</p>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

</body>
</html>
