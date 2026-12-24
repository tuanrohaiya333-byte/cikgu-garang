/* ===== v21.10: BAIKI TERJEMAHAN BAHASA INGGERIS (Tambahan, Advance, Apa Baru, pencapaian, Krismas) ===== */
(() => {
  const put = (o, force) => {
    for (const k in o) if (force || !(k in TRD)) TRD[k] = o[k];
  };
  /* Nama level & lokasi (ganti terjemahan separa seperti "Field Bola", "Hall Cermin") */
  const NAMES = {
    "Padang Bola": "Football Field",
    "Dewan Cermin": "Mirror Hall",
    "Ladang Jagung": "Cornfield",
    "Menara Jam": "Clock Tower",
    "Bilik Kebal Guru": "Teachers' Vault",
    "Lorong Laser": "Laser Corridor",
    "Menara Peperiksaan": "Exam Tower",
    "Kilang Kapur": "Chalk Factory",
    "Penjara Detensi": "Detention Prison",
    "Muzium Malam": "Night Museum",
    "Stor Rahsia 1998": "1998 Secret Storeroom",
    "Makmal Terlarang": "Forbidden Lab",
    "Kubah Trofi": "Trophy Dome",
    "Terowong Bawah Sekolah": "Underground School Tunnel",
    "Istana Rotan": "Cane Palace",
    "Pertarungan Terakhir": "Final Showdown",
    "Pejabat Tertutup": "Closed Office",
    "Terowong Kilat": "Lightning Tunnel",
    "Sarang Lampu": "Lamp Nest",
    "Penjara Cermin": "Mirror Prison",
    "Dewan Bayang": "Shadow Hall",
    "Kota Kunci": "Key Fortress",
    "Pusat Kawalan": "Control Centre",
    "Gerbang Terakhir": "Final Gate",
    "Sofa Salji Melekit": "Sticky Snow Sofa",
    "Bintang Pokok Berkelip Kuat": "Super Blinky Tree Star",
  };
  put(NAMES, true);
  const UP = {};
  for (const k in NAMES) UP[k.toUpperCase()] = NAMES[k].toUpperCase();
  put(UP, true);
  /* Nama NPC / pengawal */
  put(
    {
      "Penjaga Hantu": "Ghost Keeper",
      "Penjaga Kolam": "Pool Keeper",
      "Pengawal Diraja": "Royal Guard",
      "Penyelia Stor": "Storeroom Supervisor",
      "Guru Seni": "Art Teacher",
      "Guru Muzik": "Music Teacher",
      "Pengadil Garang": "Strict Referee",
      "Juruteknik IT": "IT Technician",
      "Penjaga Cermin": "Mirror Keeper",
      "Pak Tani": "Farmer",
      "Tukang Jahit": "Tailor",
      "Penjaga Jam": "Clock Keeper",
      "Pustakawan Garang": "Stern Librarian",
      "Tukang Masak": "Cook",
      "Penolong Makmal": "Lab Assistant",
      "Peniaga Garang": "Stern Vendor",
      "Tukang Kebun": "Gardener",
      "Konduktor Bas": "Bus Conductor",
      "Pegawai Hotel": "Hotel Clerk",
      "Askar Kubu": "Fortress Soldier",
      "Pengawal Kebal": "Vault Guard",
      "Pengawal Laser": "Laser Guard",
      "Penyelia Menara": "Tower Supervisor",
      "Pekerja Kilang": "Factory Worker",
      "Warden Detensi": "Detention Warden",
      "Pengawal Muzium": "Museum Guard",
      "Penjaga Stor": "Storeroom Keeper",
      "Penjaga Makmal": "Lab Keeper",
      "Penjaga Trofi": "Trophy Keeper",
      "Pekerja Terowong": "Tunnel Worker",
      "Pengawal Rotan": "Cane Guard",
      "Pengawal Utama": "Chief Guard",
      "Setiausaha Gelap": "Shadow Secretary",
      "Pengawal Kilat": "Lightning Guard",
      "Penjaga Lampu": "Lamp Keeper",
      "Pengawal Bayang": "Shadow Guard",
      "Penjaga Kunci": "Key Keeper",
      "Operator Kawalan": "Control Operator",
      "Pengawal Gerbang": "Gate Guard",
    },
    true,
  );
  /* Cogan kata / tagline level */
  put(
    {
      "Bunyi apa tu? Cikgu pun menari": "What's that sound? Even Teacher is dancing!",
      "Warna-warni, Cikgu pun berwarna": "Colourful... and Teacher is getting colourful too!",
      "Gol! Eh, Cikgu yang kena": "Goal! Oops, Teacher got hit instead!",
      "Eh, komputer ni hidup sendiri": "Hey, this computer has a mind of its own!",
      "Mana satu Cikgu yang betul?": "Which one is the real Teacher?",
      "Sesat dalam jagung, rasa lazat": "Lost in the corn, but it tastes great!",
      "Pakai apa pun, tetap kena": "Wear whatever you like, you're still getting pranked!",
      "Tik-tok, masa Cikgu dah tiba": "Tick-tock, Teacher's time has come!",
    },
    true,
  );
  /* Papan tanda & jeritan Cikgu */
  put({
    "LATIHAN KORUS 🎶": "CHOIR PRACTICE 🎶",
    "JANGAN BISING!": "NO NOISE!",
    "ALAT MUZIK 🎸": "MUSICAL INSTRUMENTS 🎸",
    "CAT BASAH 🎨": "WET PAINT 🎨",
    "PAMERAN SENI": "ART EXHIBITION",
    "JANGAN SENTUH!": "DON'T TOUCH!",
    "PERLAWANAN AKHIR ⚽": "THE FINAL MATCH ⚽",
    "JANGAN OFFSIDE": "DON'T GO OFFSIDE",
    "PELUIT 📣": "WHISTLE 📣",
    "JANGAN MAIN GAME 🎮": "NO GAMING 🎮",
    "WIFI LEMAH 📶": "WEAK WI-FI 📶",
    "SIMPAN FAIL!": "SAVE YOUR FILES!",
    "LABIRIN CERMIN 🪞": "MIRROR MAZE 🪞",
    "JANGAN LANGGAR": "DON'T BUMP INTO IT",
    "TUNGGU SEBENTAR": "WAIT A MOMENT",
    "JAGUNG MANIS 🌽": "SWEET CORN 🌽",
    "BURUNG HANTU 🦉": "OWL 🦉",
    "ORANG-ORANGAN": "SCARECROW",
    "TIDAK BOLEH TUKAR 👗": "NO EXCHANGES 👗",
    "SAIZ TERHAD": "LIMITED SIZES",
    "CERMIN 🪞": "MIRRORS 🪞",
    "TEPAT PUKUL 12 ⏰": "EXACTLY AT 12 O'CLOCK ⏰",
    "JANGAN LAMBAT": "DON'T BE LATE",
    "LONCENG 🔔": "BELL 🔔",
    "CARI 3 KUNCI": "FIND 3 KEYS",
    "CARI 4 KUNCI": "FIND 4 KEYS",
    "CARI 5 KUNCI": "FIND 5 KEYS",
    "JANGAN KENA LAMPU": "DON'T GET CAUGHT IN THE LIGHT",
    "GITAR SAYA BERCAKAP?!": "MY GUITAR IS TALKING?!",
    "CAT SAYA BERLARI?!": "MY PAINT IS RUNNING AWAY?!",
    "BOLA NI MENGEJAR SAYA?!": "IS THIS BALL CHASING ME?!",
    "SKRIN SAYA BIRU?!": "MY SCREEN TURNED BLUE?!",
    "CERMIN NI MENGEJEK SAYA?!": "IS THIS MIRROR MOCKING ME?!",
    "JAGUNG NI GELAK KAT SAYA?!": "IS THIS CORN LAUGHING AT ME?!",
    "BAJU SAYA MELEKAT?!": "MY CLOTHES ARE STUCK?!",
    "JAM NI BERLARI KE BELAKANG?!": "IS THIS CLOCK RUNNING BACKWARDS?!",
    "MUSTAHIL!! MACAM MANA AWAK LEPAS?!": "IMPOSSIBLE!! HOW DID YOU GET PAST?!",
    "SIAPA LETAK KEJUTAN DALAM BUKU SAYA?!": "WHO PUT A SURPRISE IN MY BOOK?!",
    "SATAY SAYA LARI MANA?!": "WHERE DID MY SATAY RUN OFF TO?!",
    "KENAPA MAKMAL BERBUIH NI?!": "WHY IS THE LAB FOAMING?!",
    "PASU BUNGA SAYA BERCAKAP?!": "MY FLOWERPOT IS TALKING?!",
    "BAS SAYA BUNYI KAMBING?!": "MY BUS SOUNDS LIKE A GOAT?!",
    "TILAM NI BERBUNYI PRETTT!": "THIS MATTRESS GOES PRRRT!",
    "KOTAK TU MELOMPAT!!": "THAT BOX JUMPED!!",
    "SERIBU ITIK SERANG SAYA!": "A THOUSAND DUCKS ARE ATTACKING ME!",
    "MAHKOTA SAYA MELEKAT!!": "MY CROWN IS STUCK!!",
    "KEPALA SAYA PUSINGGG!": "MY HEAD IS SPINNINGGG!",
    "SENYAP! 🤫": "QUIET! 🤫",
    "BUKU LAMBAT = DENDA": "LATE BOOK = FINE",
    "SUDUT BACA ✨": "READING CORNER ✨",
    "BERATUR, JANGAN POTONG!": "QUEUE UP, NO CUTTING!",
    "TEH AIS KAW 🧋": "STRONG ICED TEA 🧋",
    "AWAS LETUPAN 💥": "DANGER: EXPLOSION 💥",
    "PAKAI GOGAL 🥽": "WEAR GOGGLES 🥽",
    "JANGAN HIDU!": "DON'T SNIFF!",
    "JOM BORONG! 🛍️": "LET'S SHOP! 🛍️",
    "SATAY PANAS 🍢": "HOT SATAY 🍢",
    "MURAH MERIAH 🏮": "CHEAP & CHEERFUL 🏮",
    "JANGAN PANDANG BELAKANG 👀": "DON'T LOOK BEHIND YOU 👀",
    "BILIK BERHANTU": "HAUNTED ROOM",
    "AWAS DURI 🌵": "BEWARE OF THORNS 🌵",
    "JALAN PINTAS?": "SHORTCUT?",
    "JANGAN PIJAK BUNGA 🌷": "DON'T STEP ON THE FLOWERS 🌷",
    "BAS KE KAMPUNG 🚌": "BUS TO THE VILLAGE 🚌",
    "TIKET HABIS!": "SOLD OUT!",
    "TUNGGU SINI 🚏": "WAIT HERE 🚏",
    "BILIK VIP ⭐": "VIP ROOM ⭐",
    "JANGAN KACAU 💤": "DO NOT DISTURB 💤",
    "SARAPAN PERCUMA 🍳": "FREE BREAKFAST 🍳",
    "BARANG PECAH BELAH ⚠️": "FRAGILE ITEMS ⚠️",
    "STOK RAHSIA 🤐": "SECRET STOCK 🤐",
    "SUSUN ELOK!": "STACK NEATLY!",
    "DILARANG TERJUN 🚫": "NO JUMPING IN 🚫",
    "ITIK BERTUGAS 🦆": "DUCK ON DUTY 🦆",
    "AIR SEJUK!": "COLD WATER!",
    "TAKHTA DIRAJA 👑": "ROYAL THRONE 👑",
    "HARTA KARUN 💎": "TREASURE 💎",
    "HORMAT CIKGU!": "RESPECT THE TEACHER!",
    "KUBU TERAKHIR 🚩": "LAST FORTRESS 🚩",
    "PUSING LAGI! 🌀": "SPIN AGAIN! 🌀",
    "BOSS DI TENGAH": "BOSS IN THE MIDDLE",
  });
  /* HUD / toast level Advance & papan tanda */
  put(
    {
      "Kunci dijumpai!": "Key found!",
      "Kena lampu pengesan! Cikgu datang!": "Caught by the detector light! Teacher is coming!",
      "Level Tambahan Advance": "Advance Level",
      "LEVEL TAMBAHAN ADVANCE": "ADVANCE LEVEL",
      "Level Tambahan": "Extra Level",
      "LEVEL TAMBAHAN": "EXTRA LEVEL",
      "Pintu Pagar": "Front Gate",
    },
    true,
  );
  /* Apa Baru (v21.9), menu utama */
  put(
    {
      "🆕 Apa Baru? (v21.9)": "🆕 What's New? (v21.9)",
      "🆕 Apa Baru dalam v21.9": "🆕 What's New in v21.9",
      "Apa Baru dalam v21.9": "What's New in v21.9",
      "🔧 Teks bertindih di menu & lencana kekunci atas popup dibaiki.":
        "🔧 Fixed overlapping text in menus and key badges above popups.",
      "🏆 3 pencapaian baru: Habis Sekolah, Pantas Gila & Pengumpul Coins.":
        "🏆 3 new achievements: School's Out, Lightning Rush & Coin Collector.",
      "🎧 Bunyi klik UI baru semasa menekan skrin.": "🎧 New UI click sound when tapping the screen.",
      "✨ Butang lebih berkilat dengan bayang & kilauan.": "✨ Shinier buttons with shadows and a glossy glow.",
      "🔧 Advance: Cikgu Salmah tak lagi tersangkut bila awak guna halimunan dan sorok semasa dia periksa sesuatu. Dia akan putus curiga dan sambung meronda.":
        "🔧 Advance: Teacher Salmah no longer gets stuck when you use invisibility and hide while she is checking something. She will lose suspicion and go back to patrolling.",
      "🔧 Butang Chapter Remix & Cabaran Harian malap bila skrin pop-up dibuka.":
        "🔧 Chapter Remix & Daily Challenge buttons now dim when a pop-up is open.",
      "💻 PC Cikgu (Mode Desktop) kini MATI secara lalai. Hidupkan di ⚙ Setting › Mode Desktop.":
        "💻 Teacher's PC (Desktop Mode) is now OFF by default. Turn it on in ⚙ Settings › Desktop Mode.",
      "🎧 Chapter Remix: Konsert Prank! 5 pentas game rentak dengan lagu remix.":
        "🎧 Chapter Remix: Prank Concert! 5 rhythm-game stages with remixed songs.",
      '🆕 Skrin "Apa Baru?" ini boleh dibuka semula dari menu utama.':
        '🆕 This "What\'s New?" screen can be reopened from the main menu.',
      "🏠 Babak 1 (L1-5) • 🏫 Babak 2 (L6-10) • 🍎 Babak 2.25 Kelas • 🚗 Babak 2.5 Luar • 🌙 Babak 3 Pulang • 🏥 Babak 4 Klinik • 🛒 Babak 5 • 🏃 B6 Sukan • ⛺ B7 Kem":
        "🏠 Chapter 1 (L1-5) • 🏫 Chapter 2 (L6-10) • 🍎 Chapter 2.25 Class • 🚗 Chapter 2.5 Outside • 🌙 Chapter 3 Homeward • 🏥 Chapter 4 Clinic • 🛒 Chapter 5 • 🏃 C6 Sports • ⛺ C7 Camp",
    },
    true,
  );
  put(
    {
      "Cikgu Salmah mahu mengajar sambil mengamuk. Kalau pemadam papan hitam tiba-tiba jadi pembuat buih, kelas ini jadi paling meriah! Awas: Pengawas Sekolah mula meronda!":
        "Teacher Salmah wants to teach while fuming. If the blackboard duster suddenly turns into a foam maker, this class will be the liveliest ever! Beware: the School Prefects have started patrolling!",
      "MELEKATNNN!! 🧊🛋️": "STUCKKKK!! 🧊🛋️",
      "Bintang Berkelip Elektrik": "Electric Blinking Star",
      "BERKELIP TERANGNYA!! ⭐✨": "SO BRIGHT AND BLINKY!! ⭐✨",
      "Kumpul 1000 Coins 🪙": "Collect 1000 Coins 🪙",
      "Kumpul 2500 Coins 🪙": "Collect 2500 Coins 🪙",
    },
    true,
  );
  /* Pencapaian */
  put({
    "Habis Sekolah": "School's Out",
    "Pantas Gila": "Lightning Rush",
    "Pengumpul Coins": "Coin Collector",
    "Tamat level dalam masa bawah 20 saat": "Finish a level in under 20 seconds",
  });
  /* Level Krismas 70 & 71 */
  put(
    {
      "Malam kedua Krismas! Cikgu Salmah suka berehat di Sofa Kegemaran sambil membuka buku cerita. Jom sapu gam buih salji di situ — seleret sejuk dan melekit! Awas jejak kaki dalam salji & ais licin.":
        "Second night of Christmas! Teacher Salmah loves to relax on her Favourite Sofa with a storybook. Let's smear snow-foam glue on it — one cold, sticky streak! Watch out for footprints in the snow and slippery ice.",
      "Ambil Gam Buih Salji di Rak Garaj → sapu pada Sofa Kegemaran di Ruang Tamu → sorok & tengok Cikgu terpacak di sofa → LARI ke Pintu Pagar!":
        "Take the Snow Foam Glue from the Garage Rack → smear it on the Favourite Sofa in the Living Room → hide & watch Teacher get stuck to the sofa → RUN to the Front Gate!",
      "Ambil Gam Buih Salji (Rak Garaj)": "Take the Snow Foam Glue (Garage Rack)",
      "Sapu pada Sofa Kegemaran": "Smear it on the Favourite Sofa",
      "Gam Buih Salji": "Snow Foam Glue",
      "Misi terakhir malam Krismas! Puncak Pokok Krismas Cikgu kurang cerah. Ganti dengan bintang berkelip elektrik yang nyaring dan berkilat seluruh rumah! Pastikan Cikgu tak nampak tangan awak.":
        "Final mission of Christmas night! The top of Teacher's Christmas tree is a bit dull. Replace it with a loud electric blinking star that lights up the whole house! Make sure Teacher doesn't see your hand.",
      "Ambil Bintang Berkelip Elektrik di Stor Hadiah → pasang di puncak Pokok Krismas Utama → sorok & tengok lampu berkelip → LARI ke Pintu Pagar!":
        "Take the Electric Blinking Star from the Gift Store → attach it to the top of the Main Christmas Tree → hide & watch the lights blink → RUN to the Front Gate!",
      "Ambil Bintang Berkelip (Stor Hadiah)": "Take the Blinking Star (Gift Store)",
      "Pasang di puncak Pokok Krismas": "Attach it to the top of the Christmas Tree",
    },
    true,
  );
  /* daftar semula pecahan frasa */
  Object.keys(TRD).forEach((k) => {
    if (/[A-Za-z]/.test(k) && (k.trim().length >= 5 || /\s/.test(k.trim())) && trFrag.indexOf(k) < 0) trFrag.push(k);
  });
  trFrag.sort((a, b) => b.length - a.length);
  trL.clear();
  trC.clear();
  /* corak dinamik (nombor berubah): Awas, kunci, masa */
  const pl = (n, a, b) => n + " " + (+n == 1 ? a : b);
  const RX = [
    [
      /Awas: ([^!]*)!/g,
      (m, l) =>
        "Beware: " +
        l
          .replace(/(\d+) pengawal/g, (x, n) => pl(n, "guard", "guards"))
          .replace(/(\d+) kucing/g, (x, n) => pl(n, "cat", "cats"))
          .replace(/(\d+) murid/g, (x, n) => pl(n, "student", "students")) +
        "!",
    ],
    [/Kunci (\d+)\/(\d+)/g, "Keys $1/$2"],
    [/Kunci (\d+) • (\d+) saat/g, "$1 keys • $2 sec"],
    [/Terkunci! Cari lagi (\d+) kunci/g, (m, n) => "Locked! Find " + pl(n, "more key", "more keys")],
    [/\+(\d+) saat!/g, "+$1 sec!"],
  ];
  const _tr = tr,
    cache = new Map();
  window.__trc = cache;
  tr = function (s) {
    if (LANG !== "en" || typeof s !== "string" || s.length < 2) return _tr(s);
    let c = cache.get(s);
    if (c !== undefined) return c;
    let r = s;
    if (!Object.prototype.hasOwnProperty.call(TRD, s)) for (const [a, b] of RX) r = r.replace(a, b);
    c = _tr(r);
    if (cache.size > 3000) cache.clear();
    cache.set(s, c);
    return c;
  };
  const _sl = setLang;
  setLang = function (l) {
    cache.clear();
    return _sl.apply(this, arguments);
  };
  /* kotak lukisan lama dari frame sebelumnya menyebabkan teks termampat (fitW) */
  const _fb0 = frame;
  frame = function () {
    boxes.length = 0;
    return _fb0.apply(this, arguments);
  };
  const _bf0 = brief;
  brief = function () {
    boxes.length = 0;
    return _bf0.apply(this, arguments);
  };
})();
