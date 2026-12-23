// Fastest Phone Normalizer, entry dua: satu lintasan byte, tanpa string per baris.
// Gagasan dasarnya sederhana dan sengaja membosankan, karena kebenaran di sini
// ditentukan tujuh langkah yang urutannya tidak boleh ditukar-tukar.
// Langkah pertama soal ekstensi: huruf pertama atau tanda pagar membuka ekor baris.
// Ekor itu hanya sah bila penandanya salah satu dari lima bentuk yang diakui.
// Penanda-penanda itu adalah x, ext, ext. dengan titik, extension, dan pagar.
// Huruf penanda boleh campur besar kecil, jadi perbandingan dilipat ke huruf kecil.
// Sesudah penanda boleh ada spasi atau tab, lalu satu sampai enam digit.
// Sesudah digit ekstensi boleh ada spasi atau tab lagi, lalu baris harus habis.
// Ekor yang bentuknya lain membuat seluruh baris INVALID, tanpa tawar-menawar.
// Ekor yang sah dibuang; digitnya tidak pernah ikut ke jawaban.
// Bagian nomor sebelum ekor hanya boleh berisi digit, satu tanda plus, dan noise.
// Noise yang diakui: spasi, tab, hubung, titik, garis miring, kurung buka, kurung tutup.
// Kurung tidak wajib berpasangan; kurung yatim tetap sekadar noise yang dibuang.
// Karakter lain apa pun di bagian nomor membuat baris itu INVALID.
// Tanda plus kedua juga INVALID, begitu pula plus yang didahului digit mana pun.
// Noise sebelum plus tidak masalah, misalnya kurung buka lalu plus lalu kode negara.
// Baris tanpa digit sama sekali, termasuk baris kosong, jawabannya INVALID.
// Prefix internasional dibaca sesudah digit terkumpul, bukan dari teks mentahnya.
// Karena itu 00 yang terpisah spasi tetap terbaca sebagai prefix 00.
// Bila ada plus, digit sesudahnya langsung kode negara plus bagian nasional.
// Tanpa plus, awalan 00 dibuang dua digit, awalan 011 dibuang tiga digit.
// Tanpa plus dan berawalan nol dengan cara lain, baris itu INVALID.
// Alasannya: nol trunk tanpa nama negara tidak menunjuk negara mana pun.
// Tanpa plus, tepat sepuluh digit berawalan dua sampai sembilan adalah NANP.
// Kasus sepuluh digit itu menang atas tafsir kode negara, walau dua digit
// pertamanya kebetulan kode negara yang ada di tabel, misalnya 47.
// Tanpa plus dan bukan kasus-kasus di atas, digit dibaca kode negara langsung.
// Hanya satu prefix yang diambil; plus lalu 00 berarti kode negara mulai nol.
// Kode negara yang diakui hanya 46 kode pada tabel aturan, tidak lebih.
// Kode lain, termasuk 7, membuat baris INVALID walau nomornya tampak masuk akal.
// Tidak ada kode tabel yang menjadi awalan kode tabel lain, jadi cocoknya tunggal.
// Kode satu digit hanya 1; sisanya dua atau tiga digit, dicari di tabel padat.
// Tabel di bawah mengemas tiap kode menjadi satu bilangan bulat kecil.
// Bit-bit rendahnya adalah topeng panjang nasional yang diizinkan.
// Bit trunk menandai negara yang membuang satu nol sesudah kode negaranya.
// Bit khusus Italia menandai satu-satunya negara yang nol awalnya dipertahankan.
// Spanyol dan negara tanpa trunk tidak membuang nol; nol awalnya lalu INVALID.
// Trunk yang dibuang tepat satu nol, bukan semua nol yang berurutan.
// Dua nol sesudah kode negara berarti satu dibuang dan sisanya memulai nomor
// nasional dengan nol, yang kemudian gagal pemeriksaan awal nomor nasional.
// Panjang nasional harus salah satu panjang tabel, bukan sekadar dalam rentang.
// Nigeria contohnya mengizinkan delapan dan sepuluh, tetapi sembilan dilarang.
// Nomor nasional tidak boleh berawal nol, kecuali di bawah kode 39 Italia.
// Di bawah kode 1, nomor nasional sepuluh digit harus berawal dua sampai sembilan.
// Jawaban sah selalu plus diikuti digit kode negara dan nomor nasionalnya.
// Jawaban tidak sah selalu kata INVALID huruf besar, satu baris penuh.
// Jumlah baris keluaran sama persis dengan jumlah baris masukan.
// Baris kosong di tengah menghasilkan INVALID, bukan dilewati diam-diam.
// Akhir baris CRLF diperlakukan sama dengan LF; CR-nya bukan bagian baris.
// Berkas yang berakhir tepat sesudah LF tidak menghasilkan baris ekstra.
// Berkas kosong menghasilkan keluaran kosong, nol baris untuk nol baris.
// Baris terakhir tanpa LF tetap diproses bila ada isinya.
// Soal kecepatan: seluruh masukan dibaca sekali sebagai Buffer byte mentah.
// Tidak ada pemecahan string, tidak ada ekspresi reguler, tidak ada trim.
// Digit tiap baris ditampung di array byte kecil yang dipakai ulang terus.
// Keluaran ditulis ke Buffer seukuran masukan yang dialokasikan di muka;
// bila baris-baris kosong membuatnya kurang, buffer digandakan seperlunya,
// karena tiap baris kosong satu byte menjadi delapan byte kata INVALID.
// Mesin keadaan ekor berjalan seiring lintasan yang sama, tanpa memindai ulang.
// Cabang pemeriksaan byte diurutkan dari yang paling sering muncul: digit dulu.
// Tabel kode dibangun sekali dari daftar padat 46 bilangan; biayanya sepele.
// Berkas utama TypeScript sengaja satu baris yang mengimpor modul ini, karena
// pengupasan tipe di berkas besar memakan CPU pada setiap kali program mulai.
// Semua logika tinggal di modul JavaScript ini agar mulai program tetap ringan.
// Hanya modul bawaan Node yang dipakai; tidak ada dependensi luar sama sekali.
// Program membaca satu berkas masukan dari direktori masukan yang diberikan
// lingkungan penilaian, dan menulis berkas jawaban sepadannya di direktori
// keluaran; nama berkas jawaban mengganti akhiran masukan menjadi akhiran out.
// Determinisme dijaga: tidak ada acak, tidak ada jam, tidak ada jaringan.
// Digit ditampung sebagai byte mentahnya, bukan nilai nol sampai sembilan,
// supaya penyalinan ke keluaran tidak perlu tambah-kurang empat puluh delapan.
// Perbandingan awal nomor lalu memakai kode byte digit nol dan dua.
// Penyalinan jawaban yang membuang trunk dipecah dua gelung lurus, sehingga
// gelung dalam tidak memeriksa posisi buangan pada setiap digitnya.
// Baris terakhir tanpa LF dikenali dari byte terakhir berkas saja, tanpa
// penghitung byte per baris yang harus dinaikkan pada setiap byte masukan.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

// Packed rows: code in the high bits, length mask low, trunk and Italy flags.
// Length masks use bit n for an allowed national length of n digits.
const ROWS = [
  20 << 16 | 1792 | 32768, 27 << 16 | 512 | 32768, 30 << 16 | 1024,
  31 << 16 | 512 | 32768, 32 << 16 | 768 | 32768, 33 << 16 | 512 | 32768,
  34 << 16 | 512, 39 << 16 | 4032 | 16384, 40 << 16 | 512 | 32768,
  41 << 16 | 512 | 32768, 44 << 16 | 1536 | 32768, 45 << 16 | 256,
  46 << 16 | 896 | 32768, 47 << 16 | 256, 48 << 16 | 512,
  49 << 16 | 4032 | 32768, 51 << 16 | 768 | 32768, 52 << 16 | 1024,
  55 << 16 | 3072 | 32768, 56 << 16 | 512, 60 << 16 | 1792 | 32768,
  61 << 16 | 512 | 32768, 64 << 16 | 1792 | 32768, 65 << 16 | 256,
  66 << 16 | 768 | 32768, 81 << 16 | 1536 | 32768, 82 << 16 | 1792 | 32768,
  84 << 16 | 1536 | 32768, 86 << 16 | 3072 | 32768, 90 << 16 | 1024 | 32768,
  91 << 16 | 1024 | 32768, 92 << 16 | 1536 | 32768, 94 << 16 | 512 | 32768,
  212 << 16 | 512 | 32768, 234 << 16 | 1280 | 32768, 254 << 16 | 512 | 32768,
  351 << 16 | 512, 353 << 16 | 896 | 32768, 380 << 16 | 512 | 32768,
  420 << 16 | 512, 852 << 16 | 256, 886 << 16 | 768 | 32768,
  966 << 16 | 512 | 32768, 971 << 16 | 768 | 32768, 972 << 16 | 768 | 32768,
];
const T2 = new Int32Array(100);
const T3 = new Int32Array(1000);
for (let i = 0; i < ROWS.length; i++) {
  const r = ROWS[i];
  const code = r >> 16;
  if (code < 100) T2[code] = r & 65535; else T3[code] = r & 65535;
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const b = readFileSync(inDir + "/" + name);
const n = b.length;
let out = Buffer.allocUnsafe(n + 1024);
const d = new Uint8Array(128);
let o = 0;
let dc = 0;        // digits collected on this line
let plus = 0;      // a plus sign was seen in the number part
let bad = 0;       // the line is already known INVALID
let tail = 0;      // extension-tail state, 0 = still in the number part
let extDigits = 0; // digits seen after the extension marker

function invalid() {
  out[o++] = 73; out[o++] = 78; out[o++] = 86; out[o++] = 65;
  out[o++] = 76; out[o++] = 73; out[o++] = 68; out[o++] = 10;
}

function finish() {
  // Grow rarely: many empty lines can outgrow the input-sized buffer.
  if (o + 16 > out.length) {
    const bigger = Buffer.allocUnsafe(out.length * 2 + 1024);
    bigger.set(out.subarray(0, o));
    out = bigger;
  }
  // A tail is good only when it ended in its digits or trailing blanks.
  if (bad || dc === 0 || (tail !== 0 && tail !== 11 && tail !== 12)) {
    invalid();
    return;
  }
  let s = 0;
  if (!plus) {
    if (d[0] === 48) {
      if (dc >= 2 && d[1] === 48) s = 2;
      else if (dc >= 3 && d[1] === 49 && d[2] === 49) s = 3;
      else { invalid(); return; }
    } else if (dc === 10 && d[0] >= 50) {
      out[o++] = 43; out[o++] = 49;
      for (let i = 0; i < 10; i++) out[o++] = d[i];
      out[o++] = 10;
      return;
    }
  }
  const rem = dc - s;
  let info = 0;
  let clen = 0;
  if (rem >= 1 && d[s] === 49) {
    // North American plan: ten national digits starting 2..9.
    if (rem === 11 && d[s + 1] >= 50) {
      out[o++] = 43;
      for (let i = s; i < dc; i++) out[o++] = d[i];
      out[o++] = 10;
    } else invalid();
    return;
  }
  if (rem >= 2) { info = T2[(d[s] - 48) * 10 + d[s + 1] - 48]; clen = 2; }
  if (!info && rem >= 3) { info = T3[(d[s] - 48) * 100 + (d[s + 1] - 48) * 10 + d[s + 2] - 48]; clen = 3; }
  if (!info) { invalid(); return; }
  let ns = s + clen;
  let drop = -1;
  if ((info & 32768) && ns < dc && d[ns] === 48) { drop = ns; ns++; }
  const len = dc - ns;
  if (len > 11 || !((info >> len) & 1) || (d[ns] === 48 && !(info & 16384))) {
    invalid();
    return;
  }
  out[o++] = 43;
  if (drop < 0) {
    for (let i = s; i < dc; i++) out[o++] = d[i];
  } else {
    for (let i = s; i < drop; i++) out[o++] = d[i];
    for (let i = drop + 1; i < dc; i++) out[o++] = d[i];
  }
  out[o++] = 10;
}

for (let i = 0; i < n; i++) {
  const c = b[i];
  if (c === 10) {
    finish();
    dc = 0; plus = 0; bad = 0; tail = 0; extDigits = 0;
    continue;
  }
  if (tail !== 0) {
    if (c === 13) continue;
    // Extension tail state machine; 99 swallows a doomed tail to line end.
    if (tail === 1) tail = (c | 32) === 120 ? 2 : 99;
    else if (tail === 2) tail = (c | 32) === 116 ? 3 : 99;
    else if (tail === 3) {
      if (c === 46) tail = 10;
      else if ((c | 32) === 101) tail = 4;
      else if (c === 32 || c === 9) tail = 10;
      else if (c >= 48 && c <= 57) { tail = 11; extDigits = 1; }
      else tail = 99;
    }
    else if (tail === 4) tail = (c | 32) === 110 ? 5 : 99;
    else if (tail === 5) tail = (c | 32) === 115 ? 6 : 99;
    else if (tail === 6) tail = (c | 32) === 105 ? 7 : 99;
    else if (tail === 7) tail = (c | 32) === 111 ? 8 : 99;
    else if (tail === 8) tail = (c | 32) === 110 ? 10 : 99;
    else if (tail === 10) {
      if (c === 32 || c === 9) { /* blanks before extension digits */ }
      else if (c >= 48 && c <= 57) { tail = 11; extDigits = 1; }
      else tail = 99;
    }
    else if (tail === 11) {
      if (c >= 48 && c <= 57) { if (++extDigits > 6) tail = 99; }
      else if (c === 32 || c === 9) tail = 12;
      else tail = 99;
    }
    else if (tail === 12) {
      if (c !== 32 && c !== 9) tail = 99;
    }
    continue;
  }
  if (c >= 48 && c <= 57) {
    d[dc++] = c; // raw digit byte; a line holds at most 64 chars
  } else if (c === 32 || c === 45 || c === 46 || c === 40 || c === 41 || c === 47 || c === 9) {
    // noise, dropped wherever it stands
  } else if (c === 43) {
    if (plus || dc > 0) bad = 1;
    plus = 1;
  } else if (c === 13) {
    // CR of a CRLF ending, not part of the line
  } else if (c === 35 || c === 120 || c === 88) {
    tail = 10; // # or x marker, blanks and digits follow
  } else if (c === 101 || c === 69) {
    tail = 1; // e begins ext, ext. or extension, or dooms the line
  } else if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) {
    tail = 99; // any other letter starts a tail that is no extension
  } else {
    bad = 1;
  }
}
if (n > 0 && b[n - 1] !== 10) finish();

writeFileSync(outDir + "/" + (name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out"), out.subarray(0, o));
