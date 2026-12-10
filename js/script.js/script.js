/* =================================
   1. DATA DAN KONFIGURASI
================================= */

// Pilihan kondisi pengguna

const conditions = [
  { id: "senang", name: "Senang", icon: "☀️" },
  { id: "tenang", name: "Tenang", icon: "🍃" },
  { id: "lelah", name: "Lelah", icon: "🌙" },
  { id: "cemas", name: "Cemas", icon: "☁️" },
  { id: "sedih", name: "Sedih", icon: "🌧️" },
  { id: "bingung", name: "Bingung", icon: "🌀" },
  { id: "kecewa", name: "Kecewa", icon: "🍂" },
  { id: "bersemangat", name: "Bersemangat", icon: "🌱" }
];


// Kumpulan afirmasi berdasarkan kondisi

const affirmations = {
  senang: [
    "Tidak apa-apa untuk menikmati hal-hal baik yang hadir hari ini. Izinkan dirimu merayakan kebahagiaan kecil.",
    "Simpan rasa bahagia ini sebagai pengingat bahwa ada banyak hal baik yang layak disyukuri."
  ],

  tenang: [
    "Nikmati ruang tenang yang sedang kamu miliki. Tidak semua hal harus diselesaikan hari ini.",
    "Dalam ketenangan, kamu punya kesempatan untuk mendengarkan apa yang benar-benar kamu butuhkan."
  ],

  lelah: [
    "Kamu tidak harus selalu produktif untuk menjadi berarti. Beristirahat juga bagian dari perjalanan.",
    "Berikan dirimu waktu. Tidak apa-apa jika hari ini kamu hanya mampu berjalan sedikit lebih pelan."
  ],

  cemas: [
    "Kamu tidak harus mengetahui seluruh jawaban sekarang. Cukup hadapi satu hal pada satu waktu.",
    "Tidak semua kemungkinan harus kamu pikirkan sekaligus. Beri dirimu kesempatan untuk hadir di saat ini."
  ],

  sedih: [
    "Apa yang kamu rasakan layak mendapat ruang. Kamu tidak perlu memaksakan diri untuk selalu terlihat baik-baik saja.",
    "Tidak apa-apa jika hari ini terasa berat. Berikan dirimu waktu untuk memahami apa yang sedang dirasakan."
  ],

  bingung: [
    "Tidak semua hal harus langsung menemukan jawabannya. Terkadang memahami pertanyaan adalah bagian dari perjalanan.",
    "Kamu boleh mengambil waktu untuk menentukan arah. Tidak harus semuanya jelas sekarang."
  ],

  kecewa: [
    "Tidak semua hal berjalan sesuai harapan. Namun, satu pengalaman tidak menentukan seluruh perjalananmu.",
    "Berikan ruang untuk memahami kekecewaanmu. Kamu tetap boleh melanjutkan langkah dengan caramu sendiri."
  ],

  bersemangat: [
    "Rawat semangat yang sedang tumbuh. Jalani prosesnya tanpa lupa memberi ruang bagi dirimu sendiri.",
    "Langkah kecil yang dilakukan dengan kesadaran tetap berarti. Nikmati proses yang sedang kamu bangun."
  ]
};


// Afirmasi tambahan berdasarkan tema cerita

const storyThemes = [
  {
    keywords: [
      "tugas", "kuliah", "sekolah", "kerja",
      "deadline", "belajar", "pekerjaan"
    ],

    affirmation:
      "Kamu boleh berusaha dengan sungguh-sungguh tanpa harus menuntut dirimu menyelesaikan semuanya sekaligus.",

    source: "Tentang proses dan tanggung jawab"
  },

  {
    keywords: [
      "teman", "sahabat", "keluarga", "orang tua",
      "pasangan", "hubungan", "sendiri"
    ],

    affirmation:
      "Hubungan dengan orang lain memang berarti, tetapi jangan sampai kamu kehilangan ruang untuk memahami dirimu sendiri.",

    source: "Tentang hubungan dan diri"
  },

  {
    keywords: [
      "takut", "khawatir", "masa depan", "besok",
      "nanti", "gagal", "ketidakpastian"
    ],

    affirmation:
      "Masa depan memang belum sepenuhnya terlihat. Kamu tetap bisa menjalani hari ini tanpa harus mengendalikan semuanya.",

    source: "Tentang menerima ketidakpastian"
  },

  {
    keywords: [
      "capek", "lelah", "istirahat", "sibuk",
      "banyak", "berat", "terbebani"
    ],

    affirmation:
      "Mengenali batas diri bukan berarti menyerah. Itu adalah bagian dari memahami apa yang kamu butuhkan.",

    source: "Tentang mengenali batas diri"
  },

  {
    keywords: [
      "gagal", "salah", "kesalahan", "menyesal",
      "menyesali", "tidak bisa"
    ],

    affirmation:
      "Pengalaman yang tidak sesuai harapan tetap bisa menjadi ruang untuk belajar dan memahami diri.",

    source: "Tentang proses belajar"
  },

  {
    keywords: [
      "bahagia", "senang", "bersyukur",
      "berhasil", "pencapaian"
    ],

    affirmation:
      "Jangan lupa memberi ruang untuk mengapresiasi hal-hal baik yang sudah kamu lalui.",

    source: "Tentang apresiasi diri"
  }
];


/* =================================
   2. STATE WEBSITE
================================= */

// Halaman yang sedang dibuka

let currentScreen = "opening";

// Riwayat halaman untuk tombol kembali

let screenHistory = [];

// Kondisi yang dipilih pengguna

let selectedConditions = [];

// Timer animasi jendela

let openingTimerOne = null;
let openingTimerTwo = null;


/* =================================
   3. ELEMEN HTML
================================= */

const opening = document.getElementById("opening");

const openButton = document.getElementById("open-window");

const conditionList = document.getElementById("condition-list");

const selectionInfo = document.getElementById("selection-info");

const nextConditionButton = document.getElementById("to-story");

const storyInput = document.getElementById("story-input");

const submitStory = document.getElementById("submit-story");

const skipStory = document.getElementById("skip-story");


/* =================================
   4. NAVIGASI HALAMAN
================================= */

function showScreen(screenId, saveHistory = true) {

  const targetScreen = document.getElementById(screenId);

  if (!targetScreen) return;

  if (saveHistory && currentScreen !== screenId) {
    screenHistory.push(currentScreen);
  }

  // Menyembunyikan seluruh halaman

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  // Menampilkan halaman tujuan

  targetScreen.classList.add("active");

  currentScreen = screenId;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// Tombol kembali

function goBack() {

  if (screenHistory.length === 0) {
    showScreen("home", false);
    return;
  }

  const previousScreen = screenHistory.pop();

  showScreen(previousScreen, false);

}


// Tombol navigasi umum

document.querySelectorAll("[data-go]").forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    const destination = button.dataset.go;

    showScreen(destination);

  });

});


// Tombol kembali ke halaman sebelumnya

document.querySelectorAll("[data-back]").forEach(button => {

  button.addEventListener("click", goBack);

});


/* =================================
   5. OPENING / ANIMASI JENDELA
================================= */

openButton.addEventListener("click", () => {

  // Mencegah tombol ditekan berulang kali

  if (opening.classList.contains("opened")) return;

  clearTimeout(openingTimerOne);
  clearTimeout(openingTimerTwo);

  // Membuka kedua daun jendela

  opening.classList.add("opened");

  openButton.disabled = true;

  // Setelah jendela terbuka, mulai efek masuk

  openingTimerOne = setTimeout(() => {

    opening.classList.add("entering");

  }, 650);


  // Setelah transisi selesai, masuk ke beranda

  openingTimerTwo = setTimeout(() => {

    screenHistory = [];

    showScreen("home", false);

  }, 1750);

});


/* =================================
   6. PILIHAN KONDISI
================================= */

// Menampilkan kartu kondisi

function renderConditions() {

  conditionList.innerHTML = "";

  conditions.forEach(condition => {

    const card = document.createElement("button");

    card.type = "button";

    card.className = "condition-card";

    card.setAttribute("aria-pressed", "false");

    card.innerHTML = `
      <span class="condition-icon">
        ${condition.icon}
      </span>

      <span class="condition-name">
        ${condition.name}
      </span>
    `;

    card.addEventListener("click", () => {

      toggleCondition(condition.id, card);

    });

    conditionList.appendChild(card);

  });

}


// Memilih atau membatalkan kondisi

function toggleCondition(id, card) {

  const alreadySelected = selectedConditions.includes(id);

  if (alreadySelected) {

    selectedConditions = selectedConditions.filter(
      item => item !== id
    );

    card.classList.remove("selected");

    card.setAttribute("aria-pressed", "false");

  } else {

    // Maksimal tiga kondisi

    if (selectedConditions.length >= 3) {

      selectionInfo.textContent =
        "Kamu hanya bisa memilih maksimal tiga kondisi.";

      return;

    }

    selectedConditions.push(id);

    card.classList.add("selected");

    card.setAttribute("aria-pressed", "true");

  }

  updateSelectionInfo();

}


// Memperbarui informasi pilihan

function updateSelectionInfo() {

  selectionInfo.textContent =
    `${selectedConditions.length} dari 3 kondisi dipilih`;

  nextConditionButton.disabled =
    selectedConditions.length === 0;

}


// Menampilkan kondisi ketika website dibuka

renderConditions();

updateSelectionInfo();


// Lanjut ke halaman cerita

nextConditionButton.addEventListener("click", () => {

  if (selectedConditions.length > 0) {

    showScreen("story");

  }

});


/* =================================
   7. MEMPROSES CERITA PENGGUNA
================================= */

// Tombol lanjut setelah menulis cerita

submitStory.addEventListener("click", () => {

  const story = storyInput.value.trim();

  generateAffirmation(story);

  showScreen("affirmation");

});


// Tombol lewati cerita

skipStory.addEventListener("click", () => {

  generateAffirmation("");

  showScreen("affirmation");

});


/* =================================
   8. MENCARI TEMA CERITA
================================= */

function findStoryTheme(story) {

  const normalizedStory = story.toLowerCase();

  let bestTheme = null;

  let highestScore = 0;

  storyThemes.forEach(theme => {

    let score = 0;

    theme.keywords.forEach(keyword => {

      if (normalizedStory.includes(keyword)) {

        score++;

      }

    });

    if (score > highestScore) {

      highestScore = score;

      bestTheme = theme;

    }

  });

  return bestTheme;

}


/* =================================
   9. MEMBUAT AFIRMASI
================================= */

function generateAffirmation(story) {

  let finalAffirmation = "";

  let finalSource = "";

  // Mencari tema yang sesuai dengan cerita

  const matchedTheme = story
    ? findStoryTheme(story)
    : null;


  // Jika tema cerita ditemukan

  if (matchedTheme) {

    finalAffirmation = matchedTheme.affirmation;

    finalSource = matchedTheme.source;

  } else {

    // Jika tidak ditemukan tema cerita,
    // gunakan afirmasi berdasarkan kondisi.

    const firstCondition = selectedConditions[0] || "tenang";

    const availableAffirmations =
      affirmations[firstCondition];

    const randomIndex = Math.floor(
      Math.random() * availableAffirmations.length
    );

    finalAffirmation =
      availableAffirmations[randomIndex];

    finalSource =
      "Untuk kondisi yang sedang kamu rasakan";

  }


  // Menampilkan hasil afirmasi

  document.getElementById("affirmation-text")
    .textContent = finalAffirmation;

  document.getElementById("affirmation-source")
    .textContent = finalSource;

}


/* =================================
   10. KEMBALI KE HALAMAN AWAL
================================= */

function restartSela() {

  // Menghentikan timer animasi jika masih berjalan

  clearTimeout(openingTimerOne);

  clearTimeout(openingTimerTwo);


  // Mengosongkan data sementara

  selectedConditions = [];

  storyInput.value = "";

  screenHistory = [];


  // Memperbarui tampilan pilihan

  renderConditions();

  updateSelectionInfo();


  // Mengembalikan jendela ke kondisi tertutup

  opening.classList.remove("opened", "entering");

  openButton.disabled = false;


  // Kembali ke halaman pembuka

  showScreen("opening", false);

}


// Tombol kembali dari beranda

document.getElementById("restart-home")
  .addEventListener("click", restartSela);


// Tombol kembali dari halaman afirmasi

document.getElementById("restart-result")
  .addEventListener("click", restartSela);