/**
 * cek-label.mjs — label kotak telur benar-benar DIGAMBAR, lalu diperiksa.
 *
 * ── Kenapa penjaga ini ada ─────────────────────────────────────────────────
 *
 * Label dicetak ke kertas lalu ditempel ke kotak di dalam inkubator. Begitu
 * keluar dari printer, tidak ada layar yang bisa mengoreksinya: salah ukuran
 * berarti telur tidak kelihatan, dan keterangan yang hilang berarti kiper
 * membuka kotaknya untuk mencari tahu. Dua hal yang dikeluhkan 5 Okt 2026 —
 * labelnya terlalu besar dan perkiraan menetasnya terlalu kecil — keduanya
 * tidak akan pernah ketahuan dari kode yang cuma dibaca.
 *
 * Jadi penjaga ini MENJALANKAN penggambarnya dengan data clutch sungguhan,
 * lalu memeriksa hasilnya: tingginya pas, tulisan terbesar adalah perkiraan
 * menetas, nomor tray tercetak, dan keterangan yang sengaja dibuang tidak
 * kembali diam-diam.
 *
 * ── Penggambar yang sempat tidak dilihat penjaga ini ───────────────────────
 *
 * Keluhan "labelnya terlalu besar" datang LAGI 10 Okt 2026, dengan foto label
 * yang masih 98 × 58 mm. Penjaga ini hijau sepanjang waktu itu — karena ia
 * hanya memeriksa penggambar BARU (`labelRingkas.js`), sementara tombol yang
 * ditekan kiper tiap kali mencatat clutch memakai yang LAMA
 * (`src/lib/labelUtils.js`). Penjaga yang ditulis untuk sebuah keluhan, lalu
 * tidak bisa melihat keluhan itu terulang, adalah penjaga yang hijau palsu.
 *
 * Bagian 10 di bawah menutup itu: ia menjalankan unduhan yang sesungguhnya —
 * html2canvas, PNG, pHYs — lalu MENGUKUR berkas yang keluar dalam milimeter.
 */
import { execFileSync } from "child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { cariChromium, pesanChromiumHilang } from "./lib/chromium.mjs";
import { fileURLToPath } from "url";
import { kupasKomentar } from "./lib/kupasKomentar.mjs";
import { dirname, resolve } from "path";

const akar = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tmp = mkdtempSync(join(tmpdir(), "cek-label-"));
const keluar = join(tmp, "labelRingkas.cjs");
execFileSync("npx", [
  "esbuild", "src/components/breeding/labelRingkas.js",
  "--bundle", "--format=cjs", "--platform=node", `--alias:@=${akar}/src`,
  `--outfile=${keluar}`,
], { cwd: akar, stdio: "pipe" });

const { labelRingkasHTML, tinggiJalur, PALET_WARNA, PALET_TERMAL } = await import(`file://${keluar}`).then((m) => m.default || m);

let gagal = 0;
const salah = (pesan) => { console.log(`  ✗ ${pesan}`); gagal++; };

// Clutch sungguhan dari data peternakan, 5 Okt 2026.
const CLUTCH = [
  { nama: "A36×A31 (tray kosong)", urut: 1, b: { male_name: "A36", female_name: "A31", egg_count: 22, egg_laying_date: "2026-10-01", estimated_hatch_start: "2026-12-20", estimated_hatch_end: "2027-01-14", tray_number: null, candling_day_30_done: false } },
  { nama: "A40×C23 (tray 3)",      urut: 12, b: { male_name: "A40", female_name: "C23", egg_count: 28, egg_laying_date: "2026-10-02", estimated_hatch_start: "2026-12-21", estimated_hatch_end: "2027-01-15", tray_number: 3, candling_day_30_done: false } },
  { nama: "A40×C23 (candling telat)", urut: 2, b: { male_name: "A40", female_name: "C23", egg_count: 22, egg_laying_date: "2026-08-12", estimated_hatch_start: "2026-10-31", estimated_hatch_end: "2026-11-25", tray_number: 8, candling_day_30_done: false } },
  { nama: "A37×C22 (dua tray)",    b: { male_name: "A37", female_name: "C22", egg_count: 17, egg_laying_date: "2026-09-14", estimated_hatch_start: "2026-12-03", estimated_hatch_end: "2026-12-28", tray_numbers: [8, 9], candling_day_30_done: true } },
  { nama: "tanpa tanggal apa pun", b: { male_name: "A43", female_name: "B108", egg_count: 13 } },
];

// 50×30 mm @ 300 DPI (warna) dan @ 203 DPI (termal), serta 40×30 mm.
const UKURAN = [
  { nama: "50×30 warna",  wPx: 591, hPx: 354, palet: PALET_WARNA },
  { nama: "40×30 warna",  wPx: 472, hPx: 354, palet: PALET_WARNA },
  { nama: "50×30 termal", wPx: 399, hPx: 240, palet: PALET_TERMAL },
];

const QR = "data:image/png;base64,iVBORw0KGgo=";

// ── 1. Tinggi ketiga jalur dijumlahkan PERSIS setinggi label ───────────────
console.log("Tinggi jalur:");
for (const u of UKURAN) {
  const t = tinggiJalur(u.hPx);
  const jumlah = t.kepala + t.badan + t.candling;
  if (jumlah !== u.hPx) salah(`${u.nama}: ${t.kepala}+${t.badan}+${t.candling} = ${jumlah}, bukan ${u.hPx}`);
  if (t.badan <= 0) salah(`${u.nama}: badan label ${t.badan}px — kepala dan candling menelan seluruh label`);
}
console.log(`  ${UKURAN.length} ukuran, tidak ada piksel menganggur.`);

// ── 3. Nomor tray tercetak, dan yang KOSONG ditandai ───────────────────────
console.log("Nomor tray:");
const u0 = UKURAN[0];
const htmlKosong = labelRingkasHTML(CLUTCH[0].b, u0, QR, PALET_WARNA);
if (!/>BAKI</.test(htmlKosong)) salah("label tanpa tray: tulisan BAKI tidak ada");
if (!/>\?</.test(htmlKosong)) salah("label tanpa tray: tidak menulis '?' — kekosongannya tidak terlihat");
if (!htmlKosong.includes(PALET_WARNA.trayKosongBg)) salah("label tanpa tray: tidak memakai latar mencolok");

const html3 = labelRingkasHTML(CLUTCH[1].b, u0, QR, PALET_WARNA);
if (!/>3</.test(html3)) salah("tray_number 3 tidak tercetak");

const htmlDua = labelRingkasHTML(CLUTCH[3].b, u0, QR, PALET_WARNA);
if (!htmlDua.includes("8 · 9")) salah("tray_numbers [8,9] tidak tercetak keduanya");
console.log("  tray tercetak; yang kosong ditandai '?' berlatar mencolok; dua tray ditulis dua-duanya.");

// ── 4. Keterangan yang sengaja dibuang tidak boleh kembali ─────────────────
// Daftar ini adalah keputusan 5 Okt 2026, dan alasan tiap barisnya tertulis di
// components/breeding/labelRingkas.js. Menambah kembali salah satunya berarti
// memutuskan ulang — bukan sesuatu yang boleh terjadi tanpa disadari.
const DIBUANG = [
  "Probolinggo", "Centrochelys", "Captive-bred", "dutatortoise",
  "KODE KOPLING", "Kelembapan", "Infertil", "Pindai", "Inkubator",
];
console.log("Keterangan yang dibuang:");
let kembali = 0;
for (const u of UKURAN) {
  for (const c of CLUTCH) {
    const html = labelRingkasHTML(c.b, u, QR, u.palet);
    for (const kata of DIBUANG) {
      if (html.includes(kata)) { salah(`${u.nama} / ${c.nama}: "${kata}" kembali muncul di label`); kembali++; }
    }
  }
}
if (kembali === 0) console.log(`  ${DIBUANG.length} keterangan tetap tidak ada di ${UKURAN.length * CLUTCH.length} label.`);

// ── 4b. Label FORMULIR CLUTCH: klaim yang tidak didukung data ─────────────
//
// Bagian 4 di atas menjaga labelRingkas. Tetapi tombol yang benar-benar
// ditekan kiper tiap mencatat clutch menggambar dari src/lib/labelUtils.js,
// dan berkas itu tidak pernah ikut dijaga — ia masih mencetak tiga hal yang
// keliru sampai 12 Okt 2026:
//
//   "Sulcata geochelone sulcata"  bukan nama sah dalam aturan mana pun:
//                                 genusnya huruf kecil, urutannya terbalik,
//                                 dan "sulcata" ditulis dua kali. Yang benar
//                                 Centrochelys sulcata.
//   "F2 · Captive-bred"           dipatok di kode untuk SEMUA clutch, padahal
//                                 entitas Tortoise tidak punya kolom generasi
//                                 sama sekali — jadi tidak ada data yang bisa
//                                 membenarkan atau menyalahkannya. labelRingkas
//                                 bahkan menyebut F1. Sulcata masuk CITES
//                                 Appendix II; klaim asal-usul yang tidak
//                                 didukung apa pun lebih berisiko daripada
//                                 tidak ada klaim. Dihapus atas keputusan
//                                 pemilik, 12 Okt 2026.
//   "dutatortoises.com"           tidak muncul di mana pun lagi di repo ini;
//                                 alamat yang benar-benar dipakai aplikasi
//                                 adalah dutatortoise.base44.app dan surelnya
//                                 dutatortoise@gmail.com — keduanya tunggal.
//                                 Dihapus; QR-nya sudah membawa alamat yang
//                                 benar.
//
// Komentar dikupas dulu: alasan di atas menyebut kata-kata itu, dan penjaga
// yang membaca komentarnya sendiri akan menuduh berkas yang sudah benar.
const sumberLU = kupasKomentar(readFileSync(join(akar, "src/lib/labelUtils.js"), "utf8"));
const TERLARANG_LU = ["geochelone", "Captive-bred", "dutatortoises.com"];
console.log("Label formulir clutch — klaim:");
let klaimSalah = 0;
for (const kata of TERLARANG_LU) {
  if (sumberLU.includes(kata)) { salah(`labelUtils.js masih mencetak "${kata}"`); klaimSalah++; }
}
if (!sumberLU.includes("Centrochelys sulcata")) {
  salah('labelUtils.js tidak lagi mencetak nama spesies "Centrochelys sulcata"');
  klaimSalah++;
}
if (klaimSalah === 0) {
  console.log("  nama spesiesnya Centrochelys sulcata; tidak ada klaim generasi maupun domain.");
}

// ── 5. Yang HARUS ada, ada ────────────────────────────────────────────────
console.log("Isi wajib:");
for (const u of UKURAN) {
  for (const c of CLUTCH) {
    const html = labelRingkasHTML(c.b, u, QR, u.palet);
    for (const [apa, pola] of [
      ["QR", /<img src="data:image/],
      ["PERKIRAAN MENETAS", /PERKIRAAN MENETAS/],
      ["TEROPONG H\\+30", /TEROPONG H\+30/],
      ["jumlah butir", /butir/],
      ["nama jantan", new RegExp(c.b.male_name)],
      ["nama betina", new RegExp(c.b.female_name)],
      ["kotak centang candling", /border:2px solid [^;]+;background:#fff/],
    ]) {
      if (!pola.test(html)) salah(`${u.nama} / ${c.nama}: ${apa} tidak ada`);
    }
  }
}
/*
  LENCANA URUT TIDAK BOLEH KEMBALI — 23 Nov 2026.

  Dipasang 14 Nov, dibuang 23 Nov atas pengamatan pemiliknya: "jika sudah
  menetas, otomatis nomornya akan terus bergerak". Nomor yang tercetak di
  kertas kehilangan jangkarnya begitu clutch pertama menetas — tidak ada lagi
  kotak bernomor 1 di rak itu. Alasan lengkapnya di labelRingkas.js.

  Penjaga ini ada supaya ia tidak kembali diam-diam lewat perubahan lain:
  yang menggantikannya, tanggal perkiraan menetas, sudah dijaga di bagian
  "Tulisan terbesar" di bawah.
*/
for (const u of UKURAN) {
  for (const c of CLUTCH) {
    const html = labelRingkasHTML(c.b, u, QR, u.palet);
    if (/>URUT</.test(html)) {
      salah(`${u.nama} / ${c.nama}: lencana URUT kembali — nomor urut tercetak basi begitu clutch pertama menetas`);
    }
  }
}

console.log(`  7 bagian wajib ada di ${UKURAN.length * CLUTCH.length} label.`);

// ── 6. Clutch tanpa tanggal tidak boleh mencetak "Invalid Date" ───────────
const htmlKosongTgl = labelRingkasHTML(CLUTCH[4].b, u0, QR, PALET_WARNA);
if (/Invalid Date|NaN/.test(htmlKosongTgl)) salah("clutch tanpa tanggal mencetak Invalid Date/NaN");
else console.log("Clutch tanpa tanggal: dicetak '—', bukan Invalid Date.");

// ── 7. Lembar A4: angkanya satu, dan lembarnya tidak melewati kertas ──────
//
// "Berapa label per lembar" dulu ada dua kali — dihitung di penggambar, dan
// DITULIS TETAP "2 kolom × 5 baris = 10" di keterangan bawah tombolnya. Yang
// tertulis tidak ikut berubah saat ukurannya diganti. Sekarang satu fungsi,
// dan penjaga ini memegang angkanya.
const keluarLembar = join(tmp, "lembarLabel.cjs");
execFileSync("npx", [
  "esbuild", "src/lib/lembarLabel.js", "--bundle", "--format=cjs",
  "--platform=node", `--alias:@=${akar}/src`, `--outfile=${keluarLembar}`,
], { cwd: akar, stdio: "pipe" });
const L = await import(`file://${keluarLembar}`).then((m) => m.default || m);

console.log("Lembar A4:");
for (const [id, muat] of [["50x30", 36], ["40x30", 45], ["100x50", 10]]) {
  const def = L.cariUkuranTelur(id);
  const r = L.rencanaLembarA4(def);
  if (r.muat !== muat) salah(`${id}: ${r.kolom}×${r.baris} = ${r.muat} per lembar, bukan ${muat}`);
}
// Daerah cetak harus MENYISAKAN tepi di dalam A4 yang sebenarnya.
//
// Memeriksa `kolom × lebar <= daerah cetak` tidak ada gunanya: kolom memang
// dihitung sebagai floor(daerah / lebar), jadi pertidaksamaannya benar menurut
// definisi dan penjaganya tidak akan pernah bisa merah. Yang BISA salah adalah
// daerah cetaknya sendiri disetel seluas kertas — printer inkjet rumahan tidak
// mencetak sampai tepi, dan baris terluarnya terpotong.
const A4_PENUH = { w: 210, h: 297 };
if (L.A4_PAKAI_MM.w >= A4_PENUH.w || L.A4_PAKAI_MM.h >= A4_PENUH.h) {
  salah(`daerah cetak ${L.A4_PAKAI_MM.w}×${L.A4_PAKAI_MM.h} mm tidak menyisakan tepi di dalam A4 ${A4_PENUH.w}×${A4_PENUH.h} mm — baris terluar akan terpotong printer`);
}

// Ukuran bawaan harus yang muat di kotak telur, bukan yang menutupinya.
if (L.UKURAN_TELUR_BAWAAN !== "50x30") salah(`ukuran bawaan ${L.UKURAN_TELUR_BAWAAN}, bukan 50x30`);
if (L.cariUkuranTelur("tidak-ada").id !== L.UKURAN_TELUR_BAWAAN) salah("id tak dikenal tidak jatuh ke ukuran bawaan");
console.log(`  3 ukuran: 36 / 45 / 10 per lembar, tidak ada yang melewati ${L.A4_PAKAI_MM.w}×${L.A4_PAKAI_MM.h} mm.`);

// ── 8. Kanvas lembar A4 harus muat di batas Safari iPad ───────────────────
//
// html2canvas dulu memakai scale 2 untuk SEMUANYA. Pada lembar A4 300 DPI
// (2480×3508) hasilnya 4960×7016 ≈ 35 megapiksel, dan Safari di iPad memotong
// kanvas di sekitar 16 megapiksel — lembarnya keluar KOSONG di perangkat yang
// dipakai memesannya. Penjaga ini membaca scale yang benar-benar dioper.
const BATAS_MP_IPAD = 16.7;
const sumber = readFileSync(join(akar, "src/components/breeding/EggLabelGenerator.jsx"), "utf8");
const cocokScale = sumber.match(/return htmlToPng\(html, wA4, hA4(?:, (\d+))?\)/);
if (!cocokScale) {
  salah("pemanggilan htmlToPng untuk lembar A4 tidak ditemukan — penjaga ini tidak bisa melihat apa pun");
} else {
  const skala = cocokScale[1] ? Number(cocokScale[1]) : 2;
  const mp = (Math.round((210 * 300) / 25.4) * skala * Math.round((297 * 300) / 25.4) * skala) / 1e6;
  if (mp > BATAS_MP_IPAD) {
    salah(`lembar A4 digambar ${mp.toFixed(1)} megapiksel (scale ${skala}) — di atas batas Safari iPad ${BATAS_MP_IPAD} MP, lembarnya keluar kosong`);
  } else {
    console.log(`Kanvas lembar A4: ${mp.toFixed(1)} MP (scale ${skala}), di bawah batas Safari iPad ${BATAS_MP_IPAD} MP.`);
  }
}

// ── 9. Tidak ada baris yang terpotong di BAWAH ───────────────────────────
//
// Ini cacat yang paling mahal di label, dan paling sulit dilihat dari kode.
//
// Tiap baris memakai `white-space:nowrap; overflow:hidden` supaya nama panjang
// berakhir "…" alih-alih mendorong lencana BAKI keluar label. Tapi
// `overflow:hidden` memotong ke SEGALA arah: kalau kotak barisnya
// (font-size × line-height) lebih pendek daripada huruf yang digambar, bagian
// bawah hurufnya ikut hilang. Pada 5 Okt 2026 itu membuat "23 Des 2026" keluar
// terpotong separuh di iPad — dan tidak terlihat sama sekali di layar
// pengembang, karena tinggi huruf berbeda per perangkat.
//
// Jadi penjaga ini MENGGAMBAR labelnya di Chromium dan mengukur kotak tinta
// tiap baris terhadap kotak pemotongnya — pada beberapa tumpukan huruf, karena
// itulah yang berbeda antar perangkat. Mengukur, bukan membaca angka di kode.
const CHROMIUM = cariChromium();
console.log("Baris terpotong:");
if (!CHROMIUM) {
  // Penjaga yang diam saat tidak bisa melihat adalah penjaga yang hijau palsu.
  console.log(`  ✗ Chromium tidak ada — pemeriksaan pemotongan TIDAK dijalankan. ${pesanChromiumHilang()}`);
  gagal++;
} else {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ executablePath: CHROMIUM });
  const page = await browser.newPage();
  await page.setContent("<html><body style='margin:0'></body></html>");

  const keluarWarna = join(tmp, "colorEggLabel.cjs");
  execFileSync("npx", [
    "esbuild", "src/components/breeding/colorEggLabel.js", "--bundle", "--format=cjs",
    "--platform=node", `--alias:@=${akar}/src`, `--outfile=${keluarWarna}`,
  ], { cwd: akar, stdio: "pipe" });
  const CE = await import(`file://${keluarWarna}`).then((m) => m.default || m);

  // Tumpukan huruf yang tinggi hurufnya berbeda-beda. Arial dipatok di label,
  // tetapi perangkat yang tidak punya Arial akan memakai gantinya — dan
  // gantinya itulah yang dulu memotong.
  const FONT = ["Arial, Helvetica, sans-serif", "'DejaVu Sans', sans-serif", "'Liberation Serif', serif", "monospace"];
  // Nama inkubator yang benar-benar tercatat di kebun ini, apa adanya.
  const NAMA_INKUBATOR = ["Inkubator 1", "Inkubator Besar", "Showcase 2pintu", "Inkubator  kecil "];

  /*
    TIDAK ADA YANG KELUAR DARI TEPI LABEL — 23 Nov 2026.

    Bagian 9 di bawah mengukur pemotongan ke BAWAH. Tidak ada yang pernah
    mengukur ke SAMPING, dan di situlah cacat ini bersembunyi enam hari:

      diukur 23 Nov 2026, label 40 × 30 mm, keempat tumpukan huruf —
      kotak centang teropong berakhir 5px DI LUAR tepi kanan label.

    Sebabnya keterangan inkubator yang ditambahkan ke pita bawah pada 17 Nov
    mendorongnya keluar, dan blok kiri pita itu tidak boleh menyempit. Yang
    tercetak: kotak centang terpotong printer — justru kotak yang harus
    dicoret pulpen tiap kali telur diteropong.

    Yang diperiksa: SETIAP elemen harus berada di dalam persegi labelnya.
    Ini bukan pemeriksaan "scrollWidth > clientWidth" — tulisan yang sengaja
    dipotong "…" memang melebihi kotaknya dan itu benar. Yang salah adalah
    elemen yang MELEWATI tepi label.
  */
  {
    let diperiksa = 0;
    for (const u of UKURAN) {
      for (const c of CLUTCH) {
        /*
          SEMUA nama inkubator yang dipakai kebun ini dicoba, bukan satu saja.

          Uji merah penjaga ini lolos palsu DUA KALI. Pertama karena clutch
          ujinya tidak punya nama inkubator sama sekali. Kedua — yang lebih
          menipu — karena dipakai nama TERPANJANG, dan nama panjang justru
          AMAN: keterangan lemari itu kotak `flex`, jadi semakin lebar ia
          semakin banyak menyerap penyempitan. Yang mendorong kotak centang
          keluar justru nama PENDEK, yang tidak punya apa-apa untuk
          direlakan. Diukur pada berkas yang sama: "Inkubator Besar" keluar
          5px, "Inkubator  kecil " tetap di dalam.
        */
        for (const namaLemari of NAMA_INKUBATOR) {
        const html = labelRingkasHTML(
          { ...c.b, incubator_name: namaLemari },
          u, QR, u.palet, "C23-3", { temp_setting: 30.5, humidity_setting: 80 },
        );
        for (const font of FONT) {
          const keluar = await page.evaluate(({ html, font }) => {
            const w = document.createElement("div");
            w.style.cssText = `position:fixed;left:0;top:0;font-family:${font}`;
            w.innerHTML = html;
            document.body.appendChild(w);
            const akar = w.firstElementChild;
            const kotak = akar.getBoundingClientRect();
            const hasil = [];
            for (const el of akar.querySelectorAll("*")) {
              const r = el.getBoundingClientRect();
              if (r.width === 0 && r.height === 0) continue;
              if (r.right > kotak.right + 0.5) {
                hasil.push({ teks: (el.textContent || "").trim().slice(0, 22) || "(kotak)", lewat: +(r.right - kotak.right).toFixed(1) });
              }
            }
            w.remove();
            return hasil;
          }, { html, font });
          diperiksa++;
          for (const k of keluar) {
            salah(`${u.nama} / ${c.nama} / ${font.split(",")[0]} / "${namaLemari.trim()}": "${k.teks}" keluar ${k.lewat}px dari tepi kanan label — tercetak terpotong`);
          }
        }
        }
      }
    }
    console.log(`  ${diperiksa} gabungan diperiksa: tidak ada yang keluar dari tepi label.`);
  }


  // Safari di iPad membesarkan sendiri ukuran huruf di blok yang lebar
  // (`text-size-adjust`). Karena `line-height` dinyatakan tanpa satuan, kotak
  // barisnya ikut membesar — dan jalur yang tingginya dipatok tidak. Itu yang
  // memotong "24 butir · bertelur …" dan "3 Nov 2026" pada 5 Okt 2026, dan
  // tidak terlihat sama sekali di sini karena Chromium tidak melakukannya.
  //
  // Jadi pembesarannya ditiru: tiap `font-size:Npx` dikalikan, lalu labelnya
  // diukur lagi. Label yang benar harus tetap utuh saat hurufnya membesar
  // 25% — bukan hanya saat semuanya persis seperti yang dihitung.
  // Sampai ×1,25, bukan lebih — dan alasannya perlu ditulis supaya tidak
  // terbaca sebagai angka yang dipilih supaya hijau.
  //
  // Pada ×1,5 label 50×30 memang meluap: tinggi 30 mm tidak bisa memuat judul
  // 44px yang dibesarkan jadi 66px, apa pun tata letaknya. Menuntut ×1,5
  // berarti menuntut label yang isinya sedikit — padahal yang diminta justru
  // perkiraan menetas yang BESAR.
  //
  // Yang menutup sumbernya adalah `text-size-adjust:100%` di akar label, jadi
  // pembesaran itu seharusnya tidak terjadi sama sekali. ×1,25 di sini adalah
  // marginnya: kalau suatu saat ada perangkat yang tetap membesarkan sedikit,
  // labelnya masih utuh. Properti itu menanggung sisanya, dan karena ia
  // menanggung sesuatu, ia tidak boleh dihapus tanpa mengganti penjaga ini.
  const PEMBESARAN = [1, 1.25];
  const besarkan = (html, k) => (k === 1 ? html : html.replace(/font-size:(\d+(?:\.\d+)?)px/g, (_, n) => `font-size:${(Number(n) * k).toFixed(1)}px`));
  // Tanggal yang HARUS jadi tulisan terbesar, ditulis sama persis seperti
  // labelnya menulisnya.
  /*
    CLUTCH[1] = A40×C23, bertelur 2 Okt 2026, jendela 21 Des 2026 – 15 Jan 2027.

    Tanpa tahun. Sejak 14 Nov 2026 tanggal buka dan tanggal tutup berbagi SATU
    baris, dan tahun hanya ditulis di ujung yang membutuhkannya — di sini ujung
    tutupnya, karena jendelanya menyeberang tahun: "21 Des s/d 15 Jan 2027".
    Menulisnya di kedua ujung membuat barisnya terpotong mendatar jadi "…"
    pada 40 × 30 mm, dan clutch yang menyeberang tahun banyak di kebun ini.

    Yang diperiksa di bawah tetap sama: tanggal BUKA jendela harus jadi tulisan
    terbesar di label. Itu sebabnya keduanya tetap dua elemen terpisah dalam
    satu baris, bukan satu elemen berisi keduanya — kalau digabung, tidak ada
    lagi elemen yang isinya persis tanggal itu untuk diukur.
  */
  const tglMenetas = "21 Des";
  // Label formulir clutch ikut diukur pemotongannya, tetapi TIDAK dituntut
  // menjadikan perkiraan menetas tulisan terbesarnya: tata letaknya memang
  // berpusat pada kode induknya, dan itu keputusan terpisah dari ukuran.
  const keluarLU = join(tmp, "labelUtils.cjs");
  execFileSync("npx", [
    "esbuild", "src/lib/labelUtils.js", "--bundle", "--format=cjs",
    "--platform=node", `--alias:@=${akar}/src`, `--outfile=${keluarLU}`,
  ], { cwd: akar, stdio: "pipe" });
  const LU = await import(`file://${keluarLU}`).then((m) => m.default || m);
  const bFormulir = {
    maleCode: "A40", femaleCode: "C23", maleEnclosure: "W3",
    femaleEnclosure: "Showcase 2pintu", tglBertelur: "2026-10-02",
    eggCount: 28, inkubatorName: "Inkubator 1",
  };

  /*
    Tanggal yang dituntut jadi tulisan terbesar BERBEDA per tata letak, dan
    itu memang disengaja.

    Label ringkas 50 × 30 dan 40 × 30 berbagi satu baris untuk tanggal buka
    dan tanggal tutup, jadi tahunnya ditulis sekali di ujung yang
    membutuhkannya: "21 Des s/d 15 Jan 2027". Label penuh 100 × 50 punya
    ruang berlimpah dan tetap mencetak tanggalnya utuh.

    Menyamakan keduanya berarti memaksa label yang lapang ikut memendekkan
    tanggalnya hanya supaya penjaganya lebih mudah ditulis.
  */
  const HALAMAN = [
    ["50×30 ringkas", labelRingkasHTML(CLUTCH[1].b, UKURAN[0], QR, PALET_WARNA), tglMenetas],
    ["40×30 ringkas", labelRingkasHTML(CLUTCH[1].b, UKURAN[1], QR, PALET_WARNA), tglMenetas],
    ["50×30 termal", labelRingkasHTML(CLUTCH[1].b, UKURAN[2], QR, PALET_TERMAL), tglMenetas],
    ["100×50 penuh", await CE.renderColorLabelHTML(CLUTCH[1].b, { w: 100, h: 50, full: true }), "21 Des 2026"],
    ["formulir clutch", LU.buildLabelHTML({ ...bFormulir, kode: LU.generateKodeLabel("A40", "C23", "2026-10-02"), qrDataUrl: QR }), null],
  ];

  let diukur = 0, diukurMenetas = 0, terbesarOK = 0;
  for (const [nama, htmlAsli, tglWajib] of HALAMAN) {
   for (const k of PEMBESARAN) {
    const html = besarkan(htmlAsli, k);
    for (const font of FONT) {
      const buruk = await page.evaluate(({ html, font, tglMenetas }) => {
        const c = document.createElement("div");
        c.style.cssText = `position:fixed;left:0;top:0;font-family:${font}`;
        c.innerHTML = html;
        document.body.appendChild(c);
        const hasil = [];
        // Isi tiap kotak harus muat di kotaknya. Ini tanda luapan yang paling
        // langsung — tidak bergantung pada leluhur mana yang memotong, dan
        // tidak bisa lolos karena selisihnya kebetulan kecil.
        for (const el of c.querySelectorAll("*")) {
          if (el.scrollHeight > el.clientHeight + 1 && el.clientHeight > 0) {
            hasil.push({ teks: (el.textContent || "").trim().slice(0, 24) || "(kotak)",
              fs: getComputedStyle(el).fontSize,
              lewat: el.scrollHeight - el.clientHeight, sebab: "isinya tidak muat di kotaknya" });
          }
        }
        for (const el of c.querySelectorAll("*")) {
          if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const gaya = getComputedStyle(el);
          const kotak = el.getBoundingClientRect();
          const r = document.createRange();
          r.selectNodeContents(el);
          const tinta = r.getBoundingClientRect();
          const teks = el.textContent.trim().slice(0, 24);
          const memotong = (g) => g.overflow !== "visible" || g.overflowY !== "visible";
          if (memotong(gaya) && tinta.bottom > kotak.bottom + 0.5) {
            hasil.push({ teks, fs: gaya.fontSize, lewat: +(tinta.bottom - kotak.bottom).toFixed(1), sebab: "kotak barisnya sendiri" });
            continue;
          }
          for (let a = el.parentElement; a && a !== c; a = a.parentElement) {
            const g2 = getComputedStyle(a);
            if (!memotong(g2)) continue;
            const k2 = a.getBoundingClientRect();
            if (tinta.bottom > k2.bottom + 0.5 || tinta.top < k2.top - 0.5) {
              hasil.push({ teks, fs: gaya.fontSize, lewat: +Math.max(tinta.bottom - k2.bottom, k2.top - tinta.top).toFixed(1), sebab: "jalur induknya" });
              break;
            }
          }
        }
        // Perkiraan menetas harus jadi tulisan TERBESAR di label — itu
        // permintaan pemiliknya, dan ia gampang hilang diam-diam saat ada yang
        // membesarkan nama induk atau tanggal candling. Diukur dari huruf yang
        // benar-benar dipakai, bukan dari untaian gaya di kode: pemeriksaan
        // versi lama mengenali bloknya lewat "line-height:1.05" dan berhenti
        // menemukan apa pun begitu gayanya ditata ulang.
        let maks = 0, besarMenetas = 0;
        for (const el of c.querySelectorAll("*")) {
          if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const fsEl = parseFloat(getComputedStyle(el).fontSize);
          if (fsEl > maks) maks = fsEl;
          if (el.textContent.trim() === tglMenetas) besarMenetas = Math.max(besarMenetas, fsEl);
        }
        document.body.removeChild(c);
        return { hasil, maks, besarMenetas };
      }, { html, font, tglMenetas: tglWajib || "" });
      diukur++;
      for (const b of buruk.hasil) {
        salah(`${nama} / ${font.split(",")[0]} / huruf ×${k}: "${b.teks}" ${b.fs} terpotong ${b.lewat}px oleh ${b.sebab}`);
      }
      if (!tglWajib) continue;
      diukurMenetas++;
      if (!buruk.besarMenetas) {
        salah(`${nama} / ${font.split(",")[0]} / huruf ×${k}: tanggal menetas "${tglWajib}" tidak ketemu di label`);
      } else if (buruk.besarMenetas < buruk.maks) {
        salah(`${nama} / ${font.split(",")[0]} / huruf ×${k}: perkiraan menetas ${buruk.besarMenetas}px, padahal ada tulisan ${buruk.maks}px`);
      } else {
        terbesarOK++;
      }
    }
   }
  }
  console.log(`  ${diukur} gabungan ukuran × tumpukan huruf × pembesaran diukur, tidak ada yang terpotong.`);
  console.log(`Tulisan terbesar:\n  perkiraan menetas yang terbesar pada ${terbesarOK} dari ${diukurMenetas} gabungan.`);

  // ── 9b. Tidak ada gaya yang DIBUANG diam-diam oleh parser ───────────────
  //
  // Label 100 × 50 mm sempat tercetak dengan huruf serif bawaan browser,
  // bukan Arial. Sebabnya satu titik koma yang hilang:
  //
  //   font-family:Arial, Helvetica, sans-serif-webkit-text-size-adjust:100%
  //
  // Nilainya jadi memuat tanda titik dua, parser CSS menilainya tidak sah,
  // dan SELURUH deklarasi `font-family` dibuang tanpa suara. Tidak ada
  // pemeriksaan lain yang bisa melihat itu: labelnya tetap tergambar, tetap
  // utuh, tetap lulus pengukuran tinggi — hanya hurufnya yang bukan huruf
  // yang dipilih. Dan di label yang sudah keluar dari printer, huruf yang
  // berbeda berarti lebar teks yang berbeda dari yang dihitung di sini.
  //
  // Jadi tiap deklarasi di atribut `style` dicocokkan dengan apa yang
  // sungguh-sungguh tersimpan. Properti yang memang tidak dikenal browsernya
  // dilewati — itu bukan salah tulis, dan `CSS.supports(prop, "inherit")`
  // memisahkan keduanya: nama properti yang salah tulis juga tidak dikenal,
  // tetapi yang dicari di sini adalah NILAI tidak sah pada properti yang
  // dikenal, yang justru lolos semua pemeriksaan lain.
  console.log("Gaya yang dibuang parser:");
  let deklarasi = 0, dibuang = 0;
  for (const [nama, html] of HALAMAN) {
    const buang = await page.evaluate((html) => {
      const c = document.createElement("div");
      c.innerHTML = html;
      const hasil = [];
      let n = 0;
      for (const el of c.querySelectorAll("*")) {
        const atribut = el.getAttribute("style");
        if (!atribut) continue;
        // Nilai di label ini tidak pernah memuat titik koma (gradien dan
        // url() tidak dipakai dengan koma bertitik), jadi memecah di ";"
        // sudah cukup. Kalau suatu saat dipakai, pemecahan ini perlu diganti.
        for (const bagian of atribut.split(";")) {
          const potong = bagian.indexOf(":");
          if (potong < 0) continue;
          const prop = bagian.slice(0, potong).trim();
          if (!prop) continue;
          n += 1;
          if (!CSS.supports(prop, "inherit")) continue;   // propertinya tidak dikenal browser ini
          if (el.style.getPropertyValue(prop) === "") {
            hasil.push({ prop, nilai: bagian.slice(potong + 1).trim().slice(0, 48),
              teks: (el.textContent || "").trim().slice(0, 20) });
          }
        }
      }
      return { hasil, n };
    }, html);
    deklarasi += buang.n;
    for (const b of buang.hasil) {
      salah(`${nama}: deklarasi "${b.prop}: ${b.nilai}" dibuang parser CSS — nilainya tidak sah (dekat "${b.teks}")`);
      dibuang += 1;
    }
  }
  // Laporan yang gagal tidak boleh terbaca seperti laporan yang lulus.
  console.log(dibuang
    ? `  ${dibuang} dari ${deklarasi} deklarasi gaya TIDAK terpasang.`
    : `  ${deklarasi} deklarasi gaya di ${HALAMAN.length} label, semuanya benar-benar terpasang.`);

  // ── 10. Label formulir clutch: diunduh sungguhan, lalu diukur dalam mm ──
  //
  // Diukur dari BERKAS yang keluar, bukan dari angka di kode. Ukuran cetak
  // sebuah PNG adalah dua hal sekaligus — jumlah piksel DAN pernyataan
  // `pHYs` — dan membaca salah satunya saja tidak memberi tahu apa pun
  // tentang apa yang keluar dari printer. Itulah sebabnya label ini bisa
  // dikeluhkan dua kali: tidak ada yang pernah mengukur hasilnya.
  //
  // Batasnya satu tingkat di bawah yang dikeluhkan (98 × 58 mm), dan di atas
  // ukuran yang benar-benar disetel. Jadi angka ini BISA merah: menaikkan
  // LEBAR_CETAK_MM kembali ke 98 — atau menghapus penyisipan pHYs sehingga
  // ukurannya kembali ditentukan aplikasi pencetak — membuat bagian ini gagal.
  //
  // Lebarnya DISETEL (LEBAR_CETAK_MM); tingginya tidak — ia mengikuti tata
  // letaknya. Jadi batas tinggi di sini diberi ruang 3 mm di atas 49 mm yang
  // sekarang: perbaikan sebaris seperti `line-height` emoji menambah 2 mm dan
  // tidak boleh membuat penjaga ini merah tanpa sebab, sementara penambahan
  // isi yang sesungguhnya — satu baris keterangan ≈ 4 mm — tetap tertangkap.
  const BATAS_MM = { w: 80, h: 52 };

  const keluarDpi = join(tmp, "dpiPng.cjs");
  const keluarLUBrowser = join(tmp, "labelUtils.browser.js");
  execFileSync("npx", ["esbuild", "src/lib/dpiPng.js", "--bundle", "--format=cjs",
    "--platform=node", `--alias:@=${akar}/src`, `--outfile=${keluarDpi}`], { cwd: akar, stdio: "pipe" });
  execFileSync("npx", ["esbuild", "src/lib/labelUtils.js", "--bundle", "--format=iife",
    "--global-name=LUB", "--platform=browser", `--alias:@=${akar}/src`,
    `--outfile=${keluarLUBrowser}`], { cwd: akar, stdio: "pipe" });
  const DP = await import(`file://${keluarDpi}`).then((m) => m.default || m);

  const halamanLU = await browser.newPage();
  await halamanLU.setContent("<html><body style='margin:0'></body></html>");
  await halamanLU.addScriptTag({ path: keluarLUBrowser });
  const unduh = await halamanLU.evaluate(async (b) => {
    const jejak = [];
    const klikAsli = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () { jejak.push({ href: this.href, nama: this.download }); };
    let hasil, gagalTanpaTanggal, gagalDiTengah;
    const blobAsli = HTMLCanvasElement.prototype.toBlob;
    try {
      hasil = await window.LUB.downloadLabel(b);
      // Tombol yang gagal harus MENGATAKAN gagal. Sebelumnya kesalahannya
      // hanya masuk console, dan yang menekannya tidak dapat kabar apa pun.
      //
      // DUA jalur kegagalan, dan keduanya perlu diuji sendiri: isian yang
      // belum lengkap keluar lewat `return` di awal, sedangkan yang meledak
      // di tengah jalan keluar lewat `catch`. Memeriksa yang pertama saja
      // tidak memberi tahu apa pun tentang yang kedua — jalur `catch` sempat
      // bisa dikembalikan jadi `return undefined` tanpa penjaga ini bergerak.
      gagalTanpaTanggal = await window.LUB.downloadLabel({ ...b, tglBertelur: "" });
      HTMLCanvasElement.prototype.toBlob = function (cb) { cb(null); };
      gagalDiTengah = await window.LUB.downloadLabel(b);
    } finally {
      HTMLAnchorElement.prototype.click = klikAsli;
      HTMLCanvasElement.prototype.toBlob = blobAsli;
    }
    if (!jejak.length) return { hasil, gagalTanpaTanggal, gagalDiTengah, bytes: null };
    const buf = await (await fetch(jejak[0].href)).arrayBuffer();
    // Berkasnya harus masih bisa DIBUKA sesudah pHYs disisipkan. Yang
    // ditangkap di sini adalah kerusakan STRUKTUR — panjang potongan yang
    // salah, potongan yang terpotong, urutan yang tidak sah. BUKAN CRC:
    // libpng hanya memperingatkan untuk potongan tambahan yang CRC-nya
    // salah, jadi Chromium tetap membuka berkas seperti itu dengan senang
    // hati. CRC-nya dihitung ulang di sisi Node; lihat bagian 10.
    const bisaDibuka = await new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im.naturalWidth);
      im.onerror = () => res(0);
      im.src = jejak[0].href;
    });
    return { hasil, gagalTanpaTanggal, gagalDiTengah, nama: jejak[0].nama, bisaDibuka, bytes: [...new Uint8Array(buf)] };
  }, bFormulir);
  await browser.close();

  console.log("Label formulir clutch:");
  if (!unduh.bytes) {
    salah(`unduhan tidak menghasilkan berkas apa pun: ${unduh.hasil?.pesan || "tanpa sebab"}`);
  } else {
    const png = Uint8Array.from(unduh.bytes);
    const u32 = (i) => ((png[i] << 24) | (png[i + 1] << 16) | (png[i + 2] << 8) | png[i + 3]) >>> 0;
    const lebarPx = u32(16), tinggiPx = u32(20);   // IHDR
    const fisik = DP.bacaDpiPng(png);
    if (!unduh.bisaDibuka) {
      salah("PNG tidak bisa dibuka lagi sesudah pHYs disisipkan — strukturnya rusak");
    }
    // CRC-nya DIHITUNG ULANG, karena `bisaDibuka` di atas tidak bisa
    // melihatnya: libpng hanya memperingatkan — tidak menolak — potongan
    // tambahan yang CRC-nya salah, jadi Chromium tetap membuka berkasnya.
    // Pembaca lain berhak menolaknya, dan label yang tidak bisa dibuka di
    // komputer yang dipakai mencetak adalah kegagalan yang lebih buruk
    // daripada ukuran yang salah.
    {
      let i = 8, potongan = 0, pHYsAda = false;
      while (i + 12 <= png.length) {
        const panjang = u32(i);
        const tipe = String.fromCharCode(png[i + 4], png[i + 5], png[i + 6], png[i + 7]);
        if (i + 12 + panjang > png.length) { salah(`potongan ${tipe} melewati akhir berkas`); break; }
        const seharusnya = DP.crc32(png.subarray(i + 4, i + 8 + panjang));
        if (u32(i + 8 + panjang) !== seharusnya) salah(`CRC potongan ${tipe} salah — berkasnya tidak sah`);
        if (tipe === "pHYs") { pHYsAda = true; potongan += 1; }
        if (tipe === "IEND") break;
        i += 12 + panjang;
      }
      if (!pHYsAda) salah("tidak ada potongan pHYs di berkasnya");
      if (potongan > 1) salah(`${potongan} potongan pHYs — berkas yang punya dua jadi tidak sah, dan pembaca berbeda memilih yang berbeda`);
      else if (pHYsAda) console.log("  CRC seluruh potongan benar, dan pHYs-nya tepat satu.");

      // Distempel DUA KALI dengan sengaja. Yang dijaga di sini adalah
      // penggantian pHYs lama, dan itu tidak bisa dilihat dari berkas yang
      // baru distempel sekali — ia terlihat sama baik yang lama dibuang
      // maupun tidak. Jalur ini nyata: label yang sudah pernah distempel
      // lewat sini lagi (ukurannya diubah, atau berkasnya diolah ulang).
      const dua = DP.setelDpiPng(DP.setelDpiPng(png, 300), 203);
      let j = 8, n = 0, dpiAkhir = null;
      while (j + 12 <= dua.length) {
        const L = ((dua[j] << 24) | (dua[j + 1] << 16) | (dua[j + 2] << 8) | dua[j + 3]) >>> 0;
        const t = String.fromCharCode(dua[j + 4], dua[j + 5], dua[j + 6], dua[j + 7]);
        if (t === "pHYs") n += 1;
        if (t === "IEND") break;
        j += 12 + L;
      }
      dpiAkhir = DP.bacaDpiPng(dua)?.x ?? null;
      if (n !== 1) salah(`distempel dua kali menghasilkan ${n} potongan pHYs, bukan 1 — pHYs lama tidak diganti`);
      else if (dpiAkhir !== 203) salah(`distempel ulang ke 203 DPI, tetapi yang terbaca ${dpiAkhir} DPI — yang dibaca adalah stempel yang lama`);
      else console.log("  distempel ulang: pHYs lama diganti, bukan ditumpuk.");
    }
    if (!fisik) {
      salah(`PNG ${lebarPx}×${tinggiPx} tidak menyatakan ukuran cetaknya (pHYs) — yang keluar dari printer ditentukan aplikasi pencetaknya, bukan oleh aplikasi ini`);
    } else if (!fisik.satuanMeter) {
      salah("pHYs tertulis tanpa satuan meter — angkanya jadi perbandingan belaka, bukan ukuran");
    } else {
      const mmW = (lebarPx / fisik.x) * 25.4;
      const mmH = (tinggiPx / fisik.y) * 25.4;
      let lewat = 0;
      if (mmW > BATAS_MM.w + 1) { salah(`cetak ${mmW.toFixed(0)} mm lebar, di atas batas ${BATAS_MM.w} mm — label sebesar itu menutupi telurnya`); lewat++; }
      if (mmH > BATAS_MM.h + 1) { salah(`cetak ${mmH.toFixed(0)} mm tinggi, di atas batas ${BATAS_MM.h} mm`); lewat++; }
      if (Math.abs(mmW - LU.LEBAR_CETAK_MM) > 1) {
        salah(`LEBAR_CETAK_MM menjanjikan ${LU.LEBAR_CETAK_MM} mm, tetapi berkasnya keluar ${mmW.toFixed(1)} mm`);
      }
      if (unduh.hasil?.lebarMm !== Math.round(LU.LEBAR_CETAK_MM)) {
        salah(`yang dilaporkan ke tombolnya ${unduh.hasil?.lebarMm} mm, bukan ${Math.round(LU.LEBAR_CETAK_MM)} mm`);
      }
      console.log(lewat
        ? `  terukur ${lebarPx}×${tinggiPx} px @ ${fisik.x} DPI = ${mmW.toFixed(0)} × ${mmH.toFixed(0)} mm — DI ATAS batas ${BATAS_MM.w} × ${BATAS_MM.h} mm.`
        : `  ${lebarPx}×${tinggiPx} px @ ${fisik.x} DPI = ${mmW.toFixed(0)} × ${mmH.toFixed(0)} mm, di bawah batas ${BATAS_MM.w} × ${BATAS_MM.h} mm.`);
    }
    for (const [jalur, r] of [["isian belum lengkap", unduh.gagalTanpaTanggal], ["gagal di tengah jalan", unduh.gagalDiTengah]]) {
      if (r?.ok !== false || !r?.pesan) {
        salah(`${jalur}: unduhan tidak mengembalikan kegagalan berikut sebabnya — tombolnya akan diam saja`);
      } else {
        console.log(`  ${jalur}: unduhan mengatakan gagal ("${r.pesan}"), bukan diam.`);
      }
    }
  }
}

// ── 11. Lembar A4 memuat label yang DIPILIH, bukan semua yang aktif ───────
//
// 10 Okt 2026 pemiliknya mengirim foto lembar A4: dua belas label, lalu dua
// pertiga halaman kotak kosong bergaris potong. Ia memilih satu clutch; yang
// keluar seluruh clutch aktif.
//
// Sebabnya satu baris di dalam komponen React:
//
//   const daftar = allActiveBreedings.length ? allActiveBreedings : breedings;
//
// Halaman clutch selalu mengoper allActiveBreedings, jadi cabang pertamanya
// selalu menang. Tidak ada penjaga yang bisa melihatnya: ia terkunci di dalam
// berkas yang menarik Radix, dan satu-satunya hal yang pernah diperiksa
// tentang lembar A4 adalah jumlah megapikselnya — bukan berapa label yang
// benar-benar mendarat di kertas.
//
// Keputusannya sekarang di lib/lembarLabel.js dan murni, jadi dihitung di sini.
console.log("Lembar A4 — isi yang dipilih:");
const CLUTCH12 = Array.from({ length: 12 }, (_, i) => ({
  id: `c${i}`, male_name: `A${30 + i}`, female_name: `B${i}`, egg_count: 20 + i,
  egg_laying_date: "2026-10-02", estimated_hatch_start: "2026-12-21",
  estimated_hatch_end: "2027-01-15", tray_number: i + 1,
}));
const def50 = L.cariUkuranTelur("50x30");

// Satu clutch diketuk, dua belas aktif — yang tercetak harus SATU.
const satu = L.kandidatLabel([CLUTCH12[3]], CLUTCH12)
  .filter((b) => L.centangAwal([CLUTCH12[3]]).has(L.kunciClutch(b)));
if (satu.length !== 1) salah(`mengetuk satu clutch menyiapkan ${satu.length} label, bukan 1`);
else if (satu[0].id !== "c3") salah(`yang disiapkan ${satu[0].id}, bukan clutch yang diketuk`);

// Semuanya tetap terdaftar supaya bisa ditambahkan tanpa menutup layar.
const semuaKandidat = L.kandidatLabel([CLUTCH12[3]], CLUTCH12);
if (semuaKandidat.length !== 12) salah(`daftar pilihan berisi ${semuaKandidat.length}, bukan 12 — ada yang terduplikat atau hilang`);
if (L.kunciClutch(semuaKandidat[0]) !== "c3") salah("clutch yang diketuk tidak di urutan pertama daftar");

// "Unduh Label Aktif" mencentang semuanya.
if (L.centangAwal(CLUTCH12).size !== 12) salah(`"Unduh Label Aktif" mencentang ${L.centangAwal(CLUTCH12).size}, bukan 12`);

// Sel di lembarnya SAMA BANYAK dengan yang dicentang — dihitung dari HTML-nya.
const hitungSel = (html) => (html.match(/position:absolute;left:\d+px;top:\d+px;width:\d+px;height:\d+px;overflow:hidden/g) || []).length;
const hitungPotong = (html) => (html.match(/border-(?:left|top):1px dashed/g) || []).length;

for (const [n, harap] of [[1, 1], [5, 5], [12, 12], [36, 36], [40, 36]]) {
  const isi = Array.from({ length: n }, (_, i) => `<i>label ${i}</i>`);
  const lembar = L.susunLembarA4HTML(isi, def50);
  const sel = hitungSel(lembar.html);
  if (sel !== harap) salah(`${n} label dicentang → ${sel} sel di lembar, bukan ${harap}`);
  if (lembar.dipakai !== harap) salah(`${n} label dicentang → dipakai ${lembar.dipakai}, bukan ${harap}`);
  if (lembar.terbuang !== n - harap) salah(`${n} label dicentang → terbuang ${lembar.terbuang}, bukan ${n - harap}`);
}

// Garis potong tidak boleh memandu pemotongan kotak yang kosong. Inilah dua
// pertiga halaman di foto itu: kisi penuh digambar walau isinya cuma 12.
const lembar1 = L.susunLembarA4HTML(["<i>a</i>"], def50);
if (hitungPotong(lembar1.html) !== 0) salah(`satu label menggambar ${hitungPotong(lembar1.html)} garis potong — seharusnya tidak ada sekat sama sekali`);
const lembar12 = L.susunLembarA4HTML(Array.from({ length: 12 }, () => "<i>a</i>"), def50);
const penuh = L.susunLembarA4HTML(Array.from({ length: 36 }, () => "<i>a</i>"), def50);
if (hitungPotong(lembar12.html) >= hitungPotong(penuh.html)) {
  salah(`12 label menggambar ${hitungPotong(lembar12.html)} garis potong, sama banyak dengan lembar penuh (${hitungPotong(penuh.html)}) — kisinya digambar untuk kotak kosong juga`);
}
// Sekat tegak pada lembar 12 (3 baris penuh dari 9) hanya setinggi 3 baris.
const tinggiSekat = [...lembar12.html.matchAll(/border-left:1px dashed #999;height:(\d+)px/g)].map((m) => Number(m[1]));
const lhPx = L.mmKePx(def50.h);
if (tinggiSekat.some((t) => t > 3 * lhPx)) {
  salah(`sekat tegak setinggi ${Math.max(...tinggiSekat)}px, melewati 3 baris berisi (${3 * lhPx}px)`);
}
console.log("  1 dicentang → 1 label; 12 → 12; 40 → 36 + 4 dikatakan tidak muat.");
console.log(`  garis potong: ${hitungPotong(lembar1.html)} untuk 1 label, ${hitungPotong(lembar12.html)} untuk 12, ${hitungPotong(penuh.html)} untuk lembar penuh.`);

// Komponennya benar-benar MEMAKAI keputusan itu. Fungsi murni yang benar
// tidak ada gunanya kalau layarnya memilih sendiri daftarnya.
//
// Komentarnya DIKUPAS dulu. Berkas itu menjelaskan baris lama dengan
// mengutipnya utuh, dan pemeriksaan yang membaca komentar akan menuduh
// penjelasan sebagai cacat — persis yang terjadi saat bagian ini ditulis.
const sumberGen = kupasKomentar(readFileSync(join(akar, "src/components/breeding/EggLabelGenerator.jsx"), "utf8"));
let salahPakai = 0;
for (const [pola, ada, pesan] of [
  [/allActiveBreedings\s*\.\s*length\s*\?/, false, "EggLabelGenerator masih memilih daftarnya sendiri lewat `allActiveBreedings.length ?` — centangnya diabaikan"],
  [/renderA4SheetPng\(\s*dipilih\s*,/, true, "lembar A4 tidak disusun dari `dipilih` — yang dicentang tidak sampai ke kertas"],
  [/centangAwal\(\s*breedings\s*\)/, true, "centang awal tidak diambil dari `breedings` — clutch yang diketuk tidak menentukan apa pun"],
]) {
  if (pola.test(sumberGen) !== ada) { salah(pesan); salahPakai += 1; }
}
console.log(salahPakai
  ? `  ${salahPakai} dari 3 pemeriksaan pemakaian GAGAL.`
  : "  layarnya memakai keputusan itu, bukan memilih sendiri.");


// ── 12. Lembar tempel urutan menetas ──────────────────────────────────────
//
// Kertas yang ditempel di pintu inkubator (16 Nov 2026). Ia tidak digambar
// peramban di sini — yang diperiksa adalah hitungannya: berapa baris yang
// MUAT, apakah yang tidak muat dikatakan alih-alih dipotong diam-diam, dan
// apakah nama inkubator yang aneh bisa menyuntikkan markup ke lembarnya.
console.log("Lembar tempel urutan:");
{
  const keluarLU2 = join(tmp, "lembarUrutan.cjs");
  execFileSync("npx", [
    "esbuild", "src/lib/lembarUrutan.js", "--bundle", "--format=cjs",
    "--platform=node", `--alias:@=${akar}/src`, `--outfile=${keluarLU2}`,
  ], { cwd: akar, stdio: "pipe" });
  const LT = await import(`file://${keluarLU2}`).then((m) => m.default || m);

  const baris = (n, nama) => ({
    nama,
    baris: Array.from({ length: n }, (_, i) => ({
      urutan: i + 1, id: `${nama}${i}`,
      mulai: "2026-12-01", sampai: "2027-01-05",
      tray: i % 3 === 0 ? [] : [i + 1],
      clutch: { egg_count: 10 + i },
    })),
  });
  const opsi = { tanggalCetak: "16 November 2026", kode: (b) => `A47-${b.urutan}`, tgl: (x) => x };

  const muat1 = LT.barisMuat(1);
  if (!(muat1 > 10 && muat1 < 40)) salah(`barisMuat(1) = ${muat1}, di luar rentang masuk akal`);

  // 18 kotak di 2 inkubator — keadaan kebun saat ini — harus muat seluruhnya.
  const r18 = LT.susunLembarUrutanHTML([baris(9, "Inkubator kecil"), baris(9, "Showcase 2pintu")], opsi);
  if (r18.dicetak !== 18) salah(`18 kotak: tercetak ${r18.dicetak}, bukan 18`);
  if (r18.tidakMuat !== 0) salah(`18 kotak: ${r18.tidakMuat} dikatakan tidak muat, padahal muat`);
  if (!/URUTAN MENETAS/.test(r18.html)) salah("lembar tempel tanpa judul");
  if (!/16 November 2026/.test(r18.html)) salah("lembar tempel tanpa tanggal cetak");
  if (!/BELUM/.test(r18.html)) salah("tray kosong tidak ditandai di lembar tempel");

  // Lebih banyak daripada yang muat: sisanya DIKATAKAN, bukan hilang diam-diam.
  const r60 = LT.susunLembarUrutanHTML([baris(60, "Inkubator besar")], opsi);
  if (r60.dicetak + r60.tidakMuat !== 60) salah(`60 kotak: ${r60.dicetak} + ${r60.tidakMuat} tidak sama dengan 60`);
  if (r60.tidakMuat === 0) salah("60 kotak muat semua di satu A4 — hitungannya tidak mungkin benar");
  if (!/tidak muat di lembar/.test(r60.html)) salah("kotak yang tidak muat tidak dikatakan di lembarnya");

  // Tanpa isi: diam, bukan melempar.
  const kosong = LT.susunLembarUrutanHTML([], opsi);
  if (kosong.dicetak !== 0) salah("lembar tempel tanpa clutch mencetak sesuatu");

  // Nama inkubator dan kode berasal dari data; keduanya tidak boleh jadi markup.
  const jahat = LT.susunLembarUrutanHTML(
    [{ nama: "<script>x</script>", baris: [{ urutan: 1, id: "a", mulai: "2026-01-01", tray: [], clutch: { egg_count: 1 } }] }],
    { ...opsi, kode: () => "<b>bold</b>" },
  );
  if (/<script>/.test(jahat.html)) salah("nama inkubator menyuntikkan <script> ke lembar tempel");
  if (/<b>bold<\/b>/.test(jahat.html)) salah("kode clutch menyuntikkan markup ke lembar tempel");

  console.log(`  ${muat1} baris per lembar; 18 kotak muat; 60 kotak -> ${r60.dicetak} tercetak + ${r60.tidakMuat} dikatakan tidak muat; markup dari data dijinakkan.`);
}

rmSync(tmp, { recursive: true, force: true });

if (gagal) { console.log(`\n${gagal} masalah pada label.`); process.exit(1); }
console.log(`\nLabel ringkas aman (${UKURAN.length} ukuran × ${CLUTCH.length} clutch sungguhan).`);
