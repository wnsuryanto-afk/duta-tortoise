/**
 * cek-ronda.mjs — ronda kandang lengkap, dan aplikasi yang usang
 * memperbaiki dirinya sendiri.
 *
 * ── Dua hal yang dijaga ─────────────────────────────────────────────
 *
 * 1. SETIAP KANDANG BERISI KURA PUNYA UBINNYA.
 *
 *    Ubin "Kunjungan Kandang" adalah satu-satunya jalur pencatatan pakan
 *    dan kebersihan. Kandang yang tidak punya ubin bukan sekadar hilang
 *    dari layar — kura di dalamnya tidak punya jalur kerja sama sekali.
 *
 *    Itu sudah terjadi dua kali. Pertama saat N1-N3 digabung jadi N: 28
 *    kura hilang dari ronda karena daftarnya ditulis mati di kode. Lalu
 *    empat kandang Bonsai berisi 36 kura, yang memang tidak pernah ada
 *    di daftar itu.
 *
 *    Jawabannya `ronda_harian` di data. Penjaga ini memastikan jalur
 *    data itu benar-benar yang dipakai, bukan diam-diam jatuh ke daftar
 *    mati — karena kalau jatuh, Bonsai hilang lagi tanpa satu pun error.
 *
 * 2. APLIKASI USANG MEMPERBAIKI DIRINYA, TAPI TIDAK DI TENGAH KERJA.
 *
 *    01-10-2026 sebuah HP masih menampilkan daftar kandang dari sebelum
 *    27-09-2026 — LIMA HARI. Selama itu keempat Bonsai tidak punya ubin.
 *    Kodenya benar, datanya benar; bundel di HP-nya yang tertinggal.
 *
 *    Bilah "ada versi baru" sudah ada sejak 30-09, dan ia benar. Tapi
 *    bilah hanya bisa jalan di bundel yang SUDAH memuatnya — HP itu
 *    lebih tua daripada bilahnya sendiri. Dan bilah yang sopan dan
 *    menunggu ternyata tidak cukup untuk hal yang merusak daftar kerja
 *    sehari penuh.
 *
 *    Jadi sekarang aplikasi memuat ulang sendiri — HANYA pada detik
 *    pertama sesudah dibuka, hanya bila belum ada yang disentuh, dan
 *    hanya sekali per sesi. Ketiga syarat itu diuji di sini.
 *
 * Jalankan:  node scripts/cek-ronda.mjs
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, readFileSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { kupasKomentar } from "./lib/kupasKomentar.mjs";

const AKAR = process.cwd();
const dir = mkdtempSync(join(tmpdir(), "cek-ronda-"));
const bundel = (masuk, keluar) =>
  execFileSync("npx", ["esbuild", masuk, "--bundle", "--format=cjs", "--platform=node",
    "--outfile=" + join(dir, keluar), "--log-level=error",
    "--alias:@=" + join(AKAR, "src")], { cwd: AKAR });

bundel("src/lib/kandang.js", "kandang.cjs");
bundel("src/lib/versiAplikasi.js", "versi.cjs");
bundel("src/lib/jadwalPerawatan.js", "jadwal.cjs");
bundel("src/lib/daftarBelanja.js", "belanja.cjs");
bundel("src/lib/resepRacikan.js", "resep.cjs");
bundel("src/lib/stokMenipis.js", "stok.cjs");
bundel("src/lib/cariInduk.js", "cari.cjs");
bundel("src/lib/trayTelur.js", "tray.cjs");
bundel("src/lib/inkubator.js", "inkubator.cjs");
bundel("src/lib/hitungMundur.js", "mundur.cjs");
bundel("src/lib/peringkatIndukan.js", "peringkat.cjs");
bundel("src/lib/rekapTahunan.js", "tahunan.cjs");
bundel("src/lib/tanggalMasukAkal.js", "tanggal.cjs");
bundel("src/lib/hasilInkubasi.js", "hasil.cjs");
bundel("src/lib/hppKura.js", "hpp.cjs");
bundel("src/lib/usulPoinInisiatif.js", "usulpoin.cjs");
bundel("src/lib/kunciSetelan.js", "kunci.cjs");
bundel("src/lib/miripTugas.js", "mirip.cjs");
bundel("src/lib/kunciTugas.js", "kuncitugas.cjs");
bundel("src/lib/poinBarisChecklist.js", "poinchecklist.cjs");
bundel("base44/shared/bayarSurut.ts", "bayarsurut.cjs");
bundel("src/lib/anakanKura.js", "anakan.cjs");
bundel("src/lib/laporan.js", "laporan.cjs");
bundel("src/lib/siklusBertelur.js", "siklus.cjs");
bundel("src/lib/targetTahunan.js", "target.cjs");
bundel("src/lib/jendelaSurut.js", "jendelasurut.cjs");
bundel("src/lib/diagnosaInduk.js", "diagnosa.cjs");
bundel("src/lib/diseaseClusterUtils.js", "kluster.cjs");
bundel("src/lib/kelompokInisiatif.js", "kelompok.cjs");
bundel("src/lib/hargaSupplier.js", "harga.cjs");
bundel("src/lib/pasarSupplier.js", "pasar.cjs");
bundel("src/lib/bersihkanKura.js", "bersihkura.cjs");
bundel("src/lib/incompleteChecks.js", "lengkap.cjs");
bundel("src/lib/pitaUkuran.js", "pita.cjs");
bundel("src/lib/hargaEstimasi.js", "hargaest.cjs");
bundel("src/lib/hargaBarang.js", "hargabrg.cjs");
bundel("src/lib/namaMirip.js", "namamirip.cjs");
bundel("src/lib/clutchKembar.js", "clutchkembar.cjs");
bundel("src/lib/modalKerja.js", "modal.cjs");
bundel("src/lib/hargaBeliKura.js", "hargabeli.cjs");
bundel("src/lib/barisTelur.js", "baristelur.cjs");
bundel("src/lib/safeDate.js", "safedate.cjs");
bundel("base44/shared/otomatis.ts", "otomatis.cjs");
bundel("src/lib/muatHalaman.js", "muathalaman.cjs");
bundel("base44/shared/stok.ts", "stokserver.cjs");
bundel("src/lib/peringkatIndukan.js", "peringkatinduk.cjs");
bundel("src/lib/produksiBetina.js", "produksibetina.cjs");
bundel("src/lib/hasilInkubasi.js", "hasilink.cjs");
bundel("src/lib/jedaTugas.js", "jeda.cjs");
const K = await import("file://" + join(dir, "kandang.cjs")).then((m) => m.default || m);
const HPP = await import("file://" + join(dir, "hpp.cjs")).then((m) => m.default || m);
const UP = await import("file://" + join(dir, "usulpoin.cjs")).then((m) => m.default || m);
const KS = await import("file://" + join(dir, "kunci.cjs")).then((m) => m.default || m);
const MT = await import("file://" + join(dir, "mirip.cjs")).then((m) => m.default || m);
const KT = await import("file://" + join(dir, "kuncitugas.cjs")).then((m) => m.default || m);
const PK = await import("file://" + join(dir, "poinchecklist.cjs")).then((m) => m.default || m);
const BS = await import("file://" + join(dir, "bayarsurut.cjs")).then((m) => m.default || m);
const AN = await import("file://" + join(dir, "anakan.cjs")).then((m) => m.default || m);
const LP = await import("file://" + join(dir, "laporan.cjs")).then((m) => m.default || m);
const SB = await import("file://" + join(dir, "siklus.cjs")).then((m) => m.default || m);
const JS = await import("file://" + join(dir, "jendelasurut.cjs")).then((m) => m.default || m);
const DI = await import("file://" + join(dir, "diagnosa.cjs")).then((m) => m.default || m);
const V = await import("file://" + join(dir, "versi.cjs")).then((m) => m.default || m);
const J = await import("file://" + join(dir, "jadwal.cjs")).then((m) => m.default || m);
const B = await import("file://" + join(dir, "belanja.cjs")).then((m) => m.default || m);
const R = await import("file://" + join(dir, "resep.cjs")).then((m) => m.default || m);
const S = await import("file://" + join(dir, "stok.cjs")).then((m) => m.default || m);
const C = await import("file://" + join(dir, "cari.cjs")).then((m) => m.default || m);
const T = await import("file://" + join(dir, "tray.cjs")).then((m) => m.default || m);
const I = await import("file://" + join(dir, "inkubator.cjs")).then((m) => m.default || m);
const M = await import("file://" + join(dir, "mundur.cjs")).then((m) => m.default || m);
const P = await import("file://" + join(dir, "peringkat.cjs")).then((m) => m.default || m);
const Y = await import("file://" + join(dir, "tahunan.cjs")).then((m) => m.default || m);
const TGL = await import("file://" + join(dir, "tanggal.cjs")).then((m) => m.default || m);
const H = await import("file://" + join(dir, "hasil.cjs")).then((m) => m.default || m);

const temuan = [];

/* ── 1. Ronda kandang ──────────────────────────────────────────────── */

/*
 * Bentuk data disalin dari Enclosure yang sungguhan (1 Okt 2026) supaya
 * yang diuji bukan kasus karangan yang kebetulan lolos.
 */
const e = (name, current_count, ronda_harian) =>
  ({ name, current_count, ronda_harian, is_active: true, is_archived: false });

const NYATA = [
  e("W1", 4, true), e("W2", 4, true), e("W3", 4, true), e("W4", 4, true), e("W5", 5, true),
  e("E1", 15, true), e("E2", 4, true), e("E3", 4, true), e("E4", 4, true), e("E5", 4, true),
  e("N", 28, true), e("L1", 0, true), e("L2", 4, true),
  e("Bonsai 1", 10, true), e("Bonsai 2", 10, true), e("Bonsai 3", 8, true), e("Bonsai 4", 8, true),
  e("Baby 1", 16, false), e("Baby 2", 0, false), e("Baby 3", 0, false),
];

const ronda = K.kandangWajib(NYATA);

// Setiap kandang bertanda ronda DAN berisi kura wajib punya ubin.
for (const k of NYATA) {
  const harusIkut = k.ronda_harian === true && Number(k.current_count) > 0;
  const ikut = ronda.includes(k.name);
  if (harusIkut && !ikut) {
    temuan.push(`"${k.name}" berisi ${k.current_count} kura dan bertanda ronda, tetapi tidak punya ubin — kura di dalamnya tidak punya jalur kerja`);
  }
  if (!harusIkut && ikut && Number(k.current_count) === 0) {
    temuan.push(`"${k.name}" kosong tetapi tetap dituntut — kepatuhan tidak akan pernah bisa 100%`);
  }
}

// Jalur data HARUS yang dipakai. Kalau diam-diam jatuh ke daftar mati,
// Bonsai hilang lagi — dan itu persis cacat yang penjaga ini jaga.
for (const b of ["Bonsai 1", "Bonsai 2", "Bonsai 3", "Bonsai 4"]) {
  if (!ronda.includes(b)) {
    temuan.push(`${b} tidak ada di ronda — jalur \`ronda_harian\` tidak dipakai, dan daftar mati KANDANG_LIST tidak memuat Bonsai`);
  }
}
if (K.KANDANG_LIST.some((k) => /^N[123]$/.test(k))) {
  temuan.push("KANDANG_LIST masih memuat N1/N2/N3 — ketiganya sudah digabung jadi N pada 27-09-2026");
}

/* ── 2. Muat ulang otomatis: tiga syarat ───────────────────────────── */

const syarat = [
  ["baru dibuka, belum disentuh → muat ulang", { tersentuh: false, umurMs: 1000, sudahPernah: false }, true],
  ["sudah disentuh → jangan", { tersentuh: true, umurMs: 1000, sudahPernah: false }, false],
  ["lewat jeda aman → jangan", { tersentuh: false, umurMs: V.JEDA_AMAN_MS + 1, sudahPernah: false }, false],
  ["tepat di batas → jangan", { tersentuh: false, umurMs: V.JEDA_AMAN_MS, sudahPernah: false }, false],
  ["sudah pernah di sesi ini → jangan", { tersentuh: false, umurMs: 1000, sudahPernah: true }, false],
];
for (const [nama, masuk, harap] of syarat) {
  if (V.bolehMuatUlangOtomatis(masuk) !== harap) {
    temuan.push(`bolehMuatUlangOtomatis: "${nama}" menjawab ${!harap}`);
  }
}

/* ── 3. Jadwal yang berjalan lebih sering daripada tertulis ────────── */

/*
 * Sebuah jadwal berjudul "Vitamin E IPI Selang-Seling (2 Hari Sekali)",
 * seluruh takarannya dihitung untuk empat kali pemberian seminggu,
 * punya `frequency: "harian"` — tampil tujuh kali, dua kali lipat.
 *
 * Cacatnya sudah tertulis lengkap di catatan jadwal itu sendiri sejak
 * 30-08-2026 ("perbaiki frekuensinya lebih dulu bila kelak dihidupkan
 * lagi tanpa racikan") dan tetap lolos sebulan — karena peringatan itu
 * sebuah KOMENTAR, sementara yang menghidupkannya kembali adalah KODE.
 *
 * Yang diuji di sini: pembacanya menangkap yang benar-benar tak cocok,
 * DAN tidak menuduh jadwal yang memang harian. Tuduhan palsu pada
 * kalsium atau folat akan membuat peringatannya ikut diabaikan.
 */
const jadwalUji = [
  ["Vitamin E asli — judul 2 hari, kolom harian", {
    is_active: true, frequency: "harian",
    title: "Vitamin E IPI Selang-Seling (2 Hari Sekali)",
    sop_task_title: "Berikan Vitamin E (J:3 tab / B:2 tab) — setiap 2 hari",
    notes: "SELANG-SELING - berikan setiap 2 hari sekali, bukan setiap hari.",
  }, 2],
  ["Asam folat — memang harian", {
    is_active: true, frequency: "harian",
    title: "Folavit (Asam Folat) Harian (Betina)",
    notes: "Dosis: setara 1 tablet Folavit 400 mcg per ekor per hari.",
  }, null],
  ["Kalsium — memang harian", {
    is_active: true, frequency: "harian",
    title: "Kalsium Harian",
    notes: "Dosis: Jantan 10 gram/ekor/hari | Betina 15 gram/ekor/hari.",
  }, null],
  ["sudah dimatikan — bukan urusan lagi", {
    is_active: false, frequency: "harian", title: "Vitamin E (2 Hari Sekali)",
  }, null],
  ["kolomnya sudah dibetulkan", {
    is_active: true, frequency: "dua_harian", frequency_interval_days: 2,
    title: "Vitamin E (2 Hari Sekali)",
  }, null],
  ["ditulis dengan huruf", {
    is_active: true, frequency: "harian", title: "Suplemen setiap dua hari sekali",
  }, 2],
];
for (const [nama, j, harap] of jadwalUji) {
  const h = J.iramaTakCocok(j);
  const dapat = h ? h.tertulisHari : null;
  if (dapat !== harap) {
    temuan.push(`iramaTakCocok: "${nama}" menjawab ${dapat}, seharusnya ${harap}`);
  }
}

/* ── 4. Barang yang diracik sendiri tidak ditawarkan untuk dibeli ──── */

/*
 * VIT-REP00 "RACIKAN Vitamin Reproduksi Betina" DIRACIK, bukan dipesan.
 * Stoknya nol dan batas minimumnya 6.500 g, jadi penilai
 * stok menandainya gawat dan tombol beranda memasukkannya ke daftar
 * belanja seperti barang biasa.
 *
 * Itu sudah pernah ketahuan: 31-08-2026 barisnya dibatalkan dengan
 * keterangan yang menjelaskan persis duduk perkaranya. Tiga minggu
 * kemudian, 20-09-2026, barisnya masuk lagi — karena keterangan itu
 * menunggu dibaca, sementara yang memasukkannya kembali adalah tombol.
 *
 * Yang diuji di sini dua arah sekaligus. Barang jadi harus dikecualikan,
 * DAN bahan-bahannya harus TETAP ditawarkan: ketiga bahan pemblokir Duta
 * Repro memang perlu dibeli, dan mengecualikan mereka ikut-ikutan akan
 * membuat racikannya tidak pernah bisa dibuat lagi.
 */
const RESEP_UJI = [
  { name: "DUTA REPRO", output_item_id: "6a50c9c9d70aed0d5b585621" },
  { name: "DUTA FEMALE PLUS", output_item_id: "6a95ec40671f08cfb8de68f0" },
  { name: "DUTA HERBAL BOOST", output_item_id: "6a95ec40671f08cfb8de68f1" },
  { name: "DUTA DAILY BOOST", output_item_id: "6a95ec40671f08cfb8de68ef" },
];
const idRacikan = B.idBarangRacikan(RESEP_UJI);

const belanjaUji = [
  ["VIT-REP00 racikan jadi", "6a50c9c9d70aed0d5b585621", true],
  ["VIT-REP01 Vitamin E (bahan)", "6a50c9c9d70aed0d5b585615", false],
  ["VIT-REP02 Vitamin D3 (bahan)", "6a50c9c9d70aed0d5b585616", false],
  ["VIT-REP04 Fermipan (bahan)", "6a50c9c9d70aed0d5b585618", false],
  ["kapsul Female Plus (jadi)", "6a95ec40671f08cfb8de68f0", true],
  ["Burnazin (obat biasa)", "6a23a4f796f1eb73e8d6a424", false],
];
for (const [nama, id, harap] of belanjaUji) {
  if (B.diracikSendiri({ id }, idRacikan) !== harap) {
    temuan.push(`diracikSendiri: "${nama}" menjawab ${!harap}, seharusnya ${harap}`);
  }
}
if (B.diracikSendiri({ id: "apa-saja" }, B.idBarangRacikan([])) !== false) {
  temuan.push("diracikSendiri: tanpa resep sama sekali, masih menuduh ada yang diracik");
}

/* ── 5. Resep racikan: dosis per ekor, dan bahan mikro ─────────────── */

/*
 * Duta Repro v7 FINAL memakai Vitamin D3 4,6 g dalam batch 28.000 g —
 * 0,0164%. Angka itu menentukan 164 IU per ekor per hari, dan resepnya
 * sendiri menuliskan batasnya.
 *
 * Mengetik 46 g alih-alih 4,6 melipatgandakan dosisnya SEPULUH KALI dan
 * hanya menggeser jumlah adonan 0,148% — di bawah ambang kewajaran mana
 * pun. Jadi pemeriksaan "jumlahnya cocok atau tidak" TIDAK menangkapnya,
 * justru KARENA bahannya mikro.
 *
 * Yang diuji di sini: angka per dosis yang dihitung harus cocok dengan
 * tabel resmi v7, DAN salah ketik sepuluh kali lipat harus terlihat di
 * angka itu meski jumlahnya masih dianggap seimbang.
 */
const V7 = {
  yield_kg: 28,
  ingredients: [
    { item_name: "Tepung hijauan — VIT-REP20", quantity_kg: 18.3254 },
    { item_name: "Kalsium karbonat — VIT-REP07", quantity_kg: 9.52 },
    { item_name: "Vitamin E asetat 50% — VIT-REP01", quantity_kg: 0.15 },
    { item_name: "Vitamin D3 — VIT-REP02", quantity_kg: 0.0046 },
  ],
};
const DOSIS_V7 = 10;
const hasilV7 = R.periksaResep(V7, DOSIS_V7);
const dekat = (a, b, toleransi) => Math.abs(a - b) <= toleransi;

// Angka resmi dari dokumen "Duta Repro — review resep awal & formulasi
// final" (5 Okt 2026), bagian 4.
const RESMI = [
  ["Tepung hijauan", 65.45, 6.54],
  ["Kalsium karbonat", 34.00, 3.40],
  ["Vitamin E asetat 50%", 0.536, 0.05],
  ["Vitamin D3", 0.0164, 0.00164],
];
if (!hasilV7) {
  temuan.push("periksaResep: tidak bisa membaca resep v7");
} else {
  if (!hasilV7.seimbang) temuan.push(`periksaResep: v7 dianggap tidak seimbang (selisih ${hasilV7.selisihPersen.toFixed(3)}%)`);
  RESMI.forEach(([nama, persen, perDosis], i) => {
    const b = hasilV7.bahan[i];
    if (!dekat(b.persen, persen, 0.01)) {
      temuan.push(`periksaResep: "${nama}" ${b.persen.toFixed(4)}%, dokumen v7 menulis ${persen}%`);
    }
    if (!dekat(b.perDosisGram, perDosis, 0.005)) {
      temuan.push(`periksaResep: "${nama}" ${b.perDosisGram.toFixed(5)} g per dosis, dokumen v7 menulis ${perDosis} g`);
    }
  });
  const d3 = hasilV7.bahan[3];
  if (!d3.mikro) temuan.push("periksaResep: Vitamin D3 tidak ditandai bahan mikro — pengenceran bertingkat jadi tidak diingatkan");
  if (hasilV7.bahan[0].mikro) temuan.push("periksaResep: pembawa utama salah ditandai bahan mikro");

  // Kandungan per ekor per hari, angka yang dibandingkan dengan rentang
  // rujukan. Kalsium karbonat 40,04% kalsium menurut massa molekulnya.
  const caMg = hasilV7.bahan[1].perDosisGram * 1000 * 0.4004;
  if (!dekat(caMg, 1360, 15)) temuan.push(`periksaResep: kalsium ${Math.round(caMg)} mg/ekor/hari, dokumen v7 menulis 1.360 mg`);
  const d3IU = hasilV7.bahan[3].perDosisGram * 100000;
  if (!dekat(d3IU, 164, 2)) temuan.push(`periksaResep: vitamin D3 ${d3IU.toFixed(1)} IU/ekor/hari, dokumen v7 menulis 164 IU`);
  const eMg = hasilV7.bahan[2].perDosisGram * 1000 * 0.5;
  if (!dekat(eMg, 26.8, 0.5)) temuan.push(`periksaResep: vitamin E aktif ${eMg.toFixed(1)} mg/ekor/hari, dokumen v7 menulis 26,8 mg`);
}

/*
 * Minimum stok tiap bahan harus menutupi SATU BATCH.
 *
 * "Stok di atas minimum" dibaca orang sebagai "aman, bisa jalan". Untuk bahan
 * racikan itu hanya benar kalau minimumnya sendiri setidaknya sebesar satu
 * batch. Pada 5 Okt 2026 tidak: resep pindah ke v7 (batch 28 kg) sementara
 * minimumnya tertinggal di ukuran v5 — tepung hijauan 12.000 g untuk kebutuhan
 * 18.325 g, kalsium 5.500 g untuk kebutuhan 9.520 g. Peringatannya menyala
 * terlambat, dan terlambat untuk bahan yang harus dibeli dulu berarti betina
 * berhenti menerima racikannya.
 */
const BARANG_V7 = [
  { id: "i-hijauan", sku: "VIT-REP20", name: "Tepung hijauan", minimum_stock: 18400 },
  { id: "i-kalsium", sku: "VIT-REP07", name: "Kalsium karbonat", minimum_stock: 9600 },
  { id: "i-vite", sku: "VIT-REP01", name: "Vitamin E", minimum_stock: 160 },
  { id: "i-vitd", sku: "VIT-REP02", name: "Vitamin D3", minimum_stock: 10 },
];
const RESEP_V7_BERBARANG = {
  yield_kg: 28,
  ingredients: [
    { item_id: "i-hijauan", item_name: "Tepung hijauan", quantity_kg: 18.3254 },
    { item_id: "i-kalsium", item_name: "Kalsium karbonat", quantity_kg: 9.52 },
    { item_id: "i-vite", item_name: "Vitamin E", quantity_kg: 0.15 },
    { item_id: "i-vitd", item_name: "Vitamin D3", quantity_kg: 0.0046 },
  ],
};
const kurangCukup = R.minimumTidakCukupSebatch(RESEP_V7_BERBARANG, BARANG_V7);
if (kurangCukup.length > 0) {
  for (const k of kurangCukup) {
    temuan.push(`minimumTidakCukupSebatch: ${k.sku} minimum ${k.minimumGram} g < satu batch ${k.butuhGram} g`);
  }
}
// Dan ia harus BISA merah: minimum ukuran v5 pada resep v7.
const BARANG_V5 = BARANG_V7.map((b) =>
  b.sku === "VIT-REP20" ? { ...b, minimum_stock: 12000 }
  : b.sku === "VIT-REP07" ? { ...b, minimum_stock: 5500 } : b);
const kurangV5 = R.minimumTidakCukupSebatch(RESEP_V7_BERBARANG, BARANG_V5);
if (kurangV5.length !== 2) {
  temuan.push(`minimumTidakCukupSebatch: minimum ukuran v5 seharusnya memberi 2 temuan, memberi ${kurangV5.length}`);
}
// Bahan yang tidak ada di gudang dilewati, bukan dianggap kurang.
if (R.minimumTidakCukupSebatch(RESEP_V7_BERBARANG, []).length !== 0) {
  temuan.push("minimumTidakCukupSebatch: bahan tanpa barang gudang seharusnya dilewati");
}

/* ── Usulan poin Inisiatif dari AI: keluarannya tidak pernah dipercaya ──
 *
 * Poin Inisiatif berakhir menjadi UANG lewat bonus poin bulanan. Model bahasa
 * akan dengan senang hati menjawab 12 ketika pilihannya hanya 0/5/10/15,
 * menjawab "sepuluh", menjawab 10000, atau menjawab null — dan `Number(null)`
 * adalah 0, yang biasanya ADA di daftar pilihan. Tanpa pemeriksaan tipe,
 * jawaban kosong terbaca sebagai "mengusulkan 0 dengan sah".
 *
 * Yang dijaga: apa pun yang dijawab model, yang keluar selalu salah satu
 * pilihan yang benar-benar diizinkan peternakan, DAN layar diberi tahu kalau
 * angkanya terpaksa dibetulkan.
 */
const OPSI_UJI = [0, 5, 10, 15];
const usulUji = [
  ["angka sah 10", { poin: 10, alasan: "ok" }, 10, false],
  ["angka sah 0", { poin: 0, alasan: "ok" }, 0, false],
  ["di luar daftar 12", { poin: 12, alasan: "ok" }, 10, true],
  ["jauh di atas", { poin: 10000, alasan: "ok" }, 15, true],
  ["teks", { poin: "sepuluh", alasan: "ok" }, 0, true],
  ["null", { poin: null, alasan: "ok" }, 0, true],
  ["string kosong", { poin: "", alasan: "ok" }, 0, true],
  ["negatif", { poin: -5, alasan: "ok" }, 0, true],
  ["hasil kosong", null, 0, true],
];
for (const [nama, hasil, poinHarap, betulHarap] of usulUji) {
  const r = UP.bacaUsul(hasil, OPSI_UJI);
  if (r.poin !== poinHarap) temuan.push(`bacaUsul: ${nama} -> poin ${r.poin}, seharusnya ${poinHarap}`);
  if (r.dibetulkan !== betulHarap) temuan.push(`bacaUsul: ${nama} -> dibetulkan ${r.dibetulkan}, seharusnya ${betulHarap}`);
  if (!OPSI_UJI.includes(r.poin)) temuan.push(`bacaUsul: ${nama} -> ${r.poin} bukan salah satu pilihan yang sah`);
}
// Tanpa alasan = keyakinan turun ke rendah, apa pun yang diakui model.
const tanpaAlasan = UP.bacaUsul({ poin: 5, alasan: "", keyakinan: "tinggi" }, OPSI_UJI);
if (tanpaAlasan.keyakinan !== "rendah") {
  temuan.push(`bacaUsul: usulan tanpa alasan seharusnya berkeyakinan rendah, terbaca ${tanpaAlasan.keyakinan}`);
}
// Prompt harus MENYEBUT pilihan yang sah — kalau tidak, model menebak sendiri.
const prompt = UP.promptUsulPoin({ judul: "Nambal kolam azola", opsi: OPSI_UJI, maks: 30, terpakai: 10 });
for (const harus of ["0, 5, 10, 15", "Nambal kolam azola", "sisa kuota", "Sisa kuota"]) {
  if (!prompt.toLowerCase().includes(harus.toLowerCase())) {
    temuan.push(`promptUsulPoin: tidak menyebut "${harus}"`);
  }
}
// Bila pekerjaannya sudah ada di checklist, model HARUS diberi tahu — kalau
// tidak, ia mengusulkan poin penuh untuk pekerjaan yang poinnya sudah ada di
// tempat lain, dan penilai menyetujuinya tanpa tahu.
const promptMirip = UP.promptUsulPoin({
  judul: "Siram tanaman", opsi: OPSI_UJI, maks: 30, terpakai: 0,
  tugasChecklist: { judul: "Siram tanaman", poin: 5, frekuensi: "harian" },
});
for (const harus of ["checklist", "harian", "5 poin", "TERKECIL"]) {
  if (!promptMirip.includes(harus)) temuan.push(`promptUsulPoin (mirip checklist): tidak menyebut "${harus}"`);
}
if (prompt.includes("TERKECIL")) {
  temuan.push("promptUsulPoin: menyuruh poin TERKECIL padahal tidak ada tugas checklist yang mirip");
}

/* ── Inisiatif yang sebenarnya sudah ada di checklist ────────────────────
 *
 * "Siram tanaman" adalah tugas SOP HARIAN bernilai 5 poin, dan ada 8 catatan
 * Inisiatif berjudul persis itu — masing-masing bernilai NOL, karena Inisiatif
 * masuk dengan poin_earned 0. Bukan dibayar dua kali: dibayar nol kali.
 *
 * Judul-judul di bawah ini SELURUHNYA dari data nyata 6 Okt 2026, termasuk
 * empat yang versi pertama pencocok ini SALAH anggap mirip. Keempatnya ada di
 * sini justru supaya tidak kembali: pencocok yang memperingatkan kiper tentang
 * pekerjaan yang sebenarnya berbeda akan diabaikan, termasuk ketika ia benar.
 */
const SOP_UJI = [
  { title: "Siram tanaman", points: 5, frequency: "harian" },
  { title: "Pembersihan kandang (all kandang)", points: 8, frequency: "mingguan" },
  { title: "Kebersihan jalan area kandang (2 bulan sekali, bulan ganjil)", points: 15, frequency: "bulanan" },
  { title: "Bersihkan rumput di pagar (1 bulan sekali)", points: 15, frequency: "bulanan" },
  { title: "Potong bunga sepatu & rumput liar + tambahan (Minggu)", points: 15, frequency: "mingguan" },
  { title: "Pupuk pohon buah (1 bulan sekali)", points: 10, frequency: "bulanan" },
  { title: "Cari kaktus untuk pakan kura (Minggu)", points: 15, frequency: "mingguan" },
  { title: "Cuci rumput / sayuran rempesan (pagi)", points: 10, frequency: "mingguan" },
  { title: "Pemberian pakan kura (siang)", points: 10, frequency: "mingguan" },
  { title: "Perawatan tanaman detail (pangkas & rapikan)", points: 10, frequency: "mingguan" },
  { title: "Kebersihan lingkungan & jalan (sapu area, Senin-Sabtu)", points: 5, frequency: "mingguan" },
  { title: "Perawatan kolam azolla (cek air, buang kotoran)", points: 5, frequency: "mingguan" },
];

// [judul Inisiatif nyata, judul tugas yang harus cocok atau null]
const miripUji = [
  ["Siram tanaman", "Siram tanaman"],
  ["Bersihkan kandang pagi", "Pembersihan kandang (all kandang)"],
  ["Bersihkan kandang bonsai", "Pembersihan kandang (all kandang)"],
  // Empat kecocokan SALAH dari versi pertama:
  ["Bersihkan tempat cuci rumput", null],
  ["Pangkas pohon buah juwet", null],
  ["Cabut rumput liar", null],
  ["Nyabuti rumput liar", null],
  // Pekerjaan harian yang memang TIDAK ada di checklist mana pun:
  ["Cari rumput", null],
  ["Pakan adabra", null],
  ["Kasik pakan adabra", null],
  ["Bersihkan tempat tamu", null],
  ["Siram odot", null],
  ["Nambal kolam azola", null],
  ["Rapikan tanaman angrek", null],
  ["Bersihkan aquarium dan kasibo", null],
  ["Nambal tempat minum yg bocor w1w2 e5", null],
  // Judul kosong tidak boleh cocok dengan apa pun.
  ["", null],
  ["   ", null],
];

for (const [judul, harap] of miripUji) {
  const cocok = MT.tugasMirip(judul, SOP_UJI);
  const dapat = cocok ? cocok.judul : null;
  if (dapat !== harap) {
    temuan.push(`tugasMirip("${judul}") -> ${dapat === null ? "tidak cocok" : `"${dapat}"`}, seharusnya ${harap === null ? "tidak cocok" : `"${harap}"`}`);
  }
  if (cocok && !(cocok.skor >= MT.AMBANG_MIRIP)) {
    temuan.push(`tugasMirip("${judul}") -> skor ${cocok.skor} di bawah ambang ${MT.AMBANG_MIRIP}`);
  }
}

/*
  Empat tugas baru, dan enam cara kiper menuliskannya.

  Sejak 7 Oktober 2026 keempat pekerjaan yang paling sering dicatat sebagai
  Inisiatif punya barisnya sendiri di checklist. Kedua kiper belum tentu
  langsung memakai barisnya: pada hari pertama keduanya masih mencatat
  "Cari rumput" dan "Pakan adabra" lewat tombol Inisiatif seperti biasa.

  Yang menjaga pemilik dari membayarnya dua kali adalah peringatan di layar
  penilaian — "mirip tugas checklist X, 5 poin". Kalau pencocoknya meleset,
  peringatannya tidak muncul, dan pekerjaan yang sudah punya barisnya dibayar
  sekali lagi tanpa ada yang tahu. Judul-judul di sebelah kiri seluruhnya
  tulisan kiper yang nyata.

  Tandanya halus: "Pakan adabra" hanya cocok dengan "Pakan adabra (Aldabra) -
  pagi" karena bagian dalam tanda kurung dan kata waktunya memang dibuang
  pencocoknya. Kalau pembuangan itu hilang, skornya jatuh ke 0,5 — di bawah
  ambang — dan peringatannya diam.
*/
const SOP_BARU = [
  { title: "Cari rumput untuk pakan", points: 5, frequency: "mingguan" },
  { title: "Pakan adabra (Aldabra) - pagi", points: 5, frequency: "harian" },
  { title: "Bersihkan tempat cuci rumput", points: 5, frequency: "mingguan" },
  { title: "Bersihkan tempat tamu", points: 5, frequency: "mingguan" },
];

const miripBaruUji = [
  ["Cari rumput", "Cari rumput untuk pakan"],
  ["Cari pakan", "Cari rumput untuk pakan"],
  ["Pakan adabra", "Pakan adabra (Aldabra) - pagi"],
  ["Kasik pakan adabra", "Pakan adabra (Aldabra) - pagi"],
  ["Bersihkan tempat cuci rumput", "Bersihkan tempat cuci rumput"],
  ["Bersihkan tempat tamu", "Bersihkan tempat tamu"],
  // Pekerjaan lain yang tetap tidak boleh ikut tertuduh:
  ["Siram tanaman", null],
  ["Bersihkan kandang bonsai", null],
  ["Nambal kolam azola", null],
];

for (const [judul, harap] of miripBaruUji) {
  const cocok = MT.tugasMirip(judul, SOP_BARU);
  const dapat = cocok ? cocok.judul : null;
  if (dapat !== harap) {
    temuan.push(`tugasMirip baru ("${judul}") -> ${dapat === null ? "tidak cocok" : `"${dapat}"`}, seharusnya ${harap === null ? "tidak cocok" : `"${harap}"`}`);
  }
}

// Pesannya harus MENYEBUT tugas penggantinya dan poinnya — peringatan tanpa
// jalan keluar hanya membuat orang bingung di tempat yang sama.
const pesanCocok = MT.pesanMirip(MT.tugasMirip("Siram tanaman", SOP_UJI));
for (const harus of ["Siram tanaman", "5 poin", "checklist"]) {
  if (!pesanCocok.includes(harus)) temuan.push(`pesanMirip: tidak menyebut "${harus}"`);
}
if (MT.pesanMirip(null) !== "") temuan.push("pesanMirip(null) seharusnya kosong");

// Daftar tugas kosong atau tak bernama tidak boleh melempar.
try {
  MT.tugasMirip("Siram tanaman", []);
  MT.tugasMirip("Siram tanaman", null);
  MT.tugasMirip("Siram tanaman", [{}, { title: "" }, null]);
} catch (e) {
  temuan.push(`tugasMirip: melempar pada daftar tugas kosong (${e?.message || e})`);
}

/* ── Poin Inisiatif yang dinilai harus mengenai baris yang benar ─────────
 *
 * `terapkanPoin` tidak diuji di sini karena ia butuh base44; yang diuji adalah
 * kunci pencocokannya, yang menentukan baris mana yang kena. Barisnya salah =
 * poin dituliskan ke pekerjaan lain, atau tidak dituliskan sama sekali.
 *
 * Kolom `notes` dipakai dua arti sekaligus: nama kandang untuk tugas
 * berkandang, dan penanda jenis untuk yang tidak. Penanda jenis Inisiatif
 * sendiri sudah berubah sekali — dari "Tugas Tambahan" menjadi "Inisiatif" —
 * dan bila penanda ikut dihitung sebagai kandang, satu pekerjaan yang sama
 * terbaca sebagai dua baris berbeda.
 */
const tugasUji = [
  // Satu hari nyata: tugas SOP "Siram tanaman" DAN Inisiatif berjudul sama.
  { task_title: "Siram tanaman", notes: "Tugas Harian", points: 5 },
  { task_title: "Siram tanaman", notes: "Inisiatif", points: 0 },
  { task_title: "Kebersihan W1", notes: "W1", points: 23 },
  { task_title: "Cari rumput", notes: "Tugas Tambahan", points: 0 },
];
const barisUji = [
  // [judul, kandang/penanda, indeks baris yang harus ketemu]
  ["Kebersihan W1", "W1", 2],
  ["Kebersihan W1", "W2", -1],                 // kandang beda = tugas beda
  ["Siram tanaman", "Tugas Harian", 0],        // tugas SOP-nya
  ["Siram tanaman", "", 0],                    // penanda jenis = kandang kosong
  ["Siram tanaman", "Suplemen", 0],
  // INI yang paling penting: Inisiatif berjudul sama dengan tugas SOP harus
  // mengenai BARISNYA SENDIRI. Bila penanda "Inisiatif" ikut dinormalkan
  // menjadi kosong, poin Inisiatif akan dituliskan ke baris tugas SOP —
  // menimpa 5 poin yang sudah sah di sana.
  ["Siram tanaman", "Inisiatif", 1],
  ["siram tanaman", "inisiatif", 1],
  ["  Siram tanaman  ", "Inisiatif", 1],
  ["Cari rumput", "Tugas Tambahan", 3],
  ["Cari rumput", "Inisiatif", -1],            // penanda lama vs baru = baris beda
  ["Cari rumput", "W1", -1],
  ["Siram odot", "Inisiatif", -1],
  ["", "", -1],
];
for (const [judul, kandang, harap] of barisUji) {
  const dapat = KT.cariTugas(tugasUji, judul, kandang);
  if (dapat !== harap) {
    temuan.push(`cariTugas("${judul}", "${kandang}") -> ${dapat}, seharusnya ${harap}`);
  }
}
// Penanda "Inisiatif" TIDAK boleh dinormalkan menjadi kandang kosong: kalau ia
// kosong, kunci Inisiatif "Siram tanaman" sama dengan kunci tugas SOP "Siram
// tanaman", dan poin Inisiatif menimpa poin tugas SOP.
if (KT.normalKandang("Inisiatif") === "") {
  temuan.push('normalKandang: penanda "Inisiatif" dikosongkan — kunci Inisiatif jadi sama dengan kunci tugas SOP berjudul sama');
}
if (KT.normalKandang("Tugas Harian") !== "" || KT.normalKandang("Suplemen") !== "") {
  temuan.push("normalKandang: penanda tugas harian/suplemen seharusnya menjadi kandang kosong");
}
if (KT.normalKandang("W1") !== "w1") {
  temuan.push("normalKandang: nama kandang sungguhan tidak boleh dikosongkan");
}

/* ── Poin yang disetujui untuk satu judul di satu hari dijumlahkan ───────
 *
 * Kiper bisa mencatat judul yang sama dua kali sehari — "Cari rumput" pagi dan
 * sore. Di checklist keduanya mengenai SATU baris, karena `onMaintenanceDone`
 * menyatukan baris berjudul sama. Jadi yang dituliskan ke baris itu harus
 * JUMLAH poin yang disetujui untuk judul itu hari itu; menuliskan poin satu
 * catatan saja berarti penilaian kedua menimpa yang pertama.
 */
const logUji = [
  { is_extra: true, item_label: "Cari rumput", done_by_email: "a@x.id", period_key: "2026-10-06", approval_status: "approved", poin_earned: 5 },
  { is_extra: true, item_label: "cari rumput ", done_by_email: "a@x.id", period_key: "2026-10-06", approval_status: "approved", poin_earned: 10 },
  // Nilai yang BELUM disetujui tidak boleh ikut, meski angkanya sudah terisi:
  // yang menentukan status persetujuannya, bukan ada tidaknya angka.
  { id: "menunggu", is_extra: true, item_label: "Cari rumput", done_by_email: "a@x.id", period_key: "2026-10-06", approval_status: "pending", poin_earned: 7 },
  { is_extra: true, item_label: "Cari rumput", done_by_email: "a@x.id", period_key: "2026-10-06", approval_status: "rejected", poin_earned: 5 },
  { is_extra: true, item_label: "Cari rumput", done_by_email: "b@x.id", period_key: "2026-10-06", approval_status: "approved", poin_earned: 15 },
  { is_extra: true, item_label: "Cari rumput", done_by_email: "a@x.id", period_key: "2026-10-05", approval_status: "approved", poin_earned: 15 },
  { is_extra: true, item_label: "Cari rumput", done_by_email: "a@x.id", period_key: "2026-10-06", approval_status: "approved", poin_earned: 5, is_test_data: true },
  { is_extra: false, item_label: "Cari rumput", done_by_email: "a@x.id", period_key: "2026-10-06", approval_status: "approved", poin_earned: 99 },
];
const jumlahUji = [
  // [judul, email, tanggal, tambahan {id,poin}, jumlah yang diharapkan]
  ["Cari rumput", "a@x.id", "2026-10-06", null, 15],      // 5 + 10, bukan yang pending/orang lain/hari lain/uji
  ["Siram tanaman", "a@x.id", "2026-10-06", null, 0],
  ["Cari rumput", "a@x.id", "2026-10-07", null, 0],
];
for (const [judul, email, tanggal, , harap] of jumlahUji) {
  const dapat = PK.poinJudulHari(logUji, { judul, email, tanggal });
  if (dapat !== harap) {
    temuan.push(`poinJudulHari("${judul}", ${tanggal}) -> ${dapat}, seharusnya ${harap}`);
  }
}
// Catatan yang SEDANG dinilai harus ikut dihitung dengan angka barunya, bukan
// dengan angka lamanya yang masih nol di dalam daftar.
const denganBaru = PK.poinJudulHari(logUji, {
  judul: "Cari rumput", email: "a@x.id", tanggal: "2026-10-06",
  tambahan: { log: { id: "menunggu" }, poin: 10 },
});
if (denganBaru !== 25) {
  temuan.push(`poinJudulHari dengan catatan yang sedang dinilai -> ${denganBaru}, seharusnya 25`);
}

/* ── terapkanPoin: barisnya berubah, DAN totalnya ikut berubah ───────────
 *
 * `total_points_claimed` adalah angka yang dilihat pemilik di layar Approval
 * Poin dan yang ia setujui. Kalau barisnya diubah tetapi totalnya dihitung dari
 * daftar yang LAMA, yang disetujui bukan yang tertulis — dan tidak ada yang
 * memberi tahu, karena keduanya tampak wajar.
 */
const terap1 = PK.terapkanPoin(tugasUji, { judul: "Siram tanaman", kandang: "Inisiatif", poin: 10 });
if (!terap1.ketemu || !terap1.berubah) temuan.push("terapkanPoin: baris Inisiatif tidak ditemukan atau tidak berubah");
if (terap1.tugas[1]?.points !== 10) temuan.push(`terapkanPoin: baris Inisiatif bernilai ${terap1.tugas[1]?.points}, seharusnya 10`);
if (terap1.tugas[0]?.points !== 5) temuan.push("terapkanPoin: baris tugas SOP berjudul sama ikut berubah");
if (terap1.totalBaru !== PK.totalPoinTugas(terap1.tugas)) {
  temuan.push(`terapkanPoin: totalBaru ${terap1.totalBaru} tidak sama dengan jumlah barisnya ${PK.totalPoinTugas(terap1.tugas)}`);
}
if (terap1.totalBaru !== 38) temuan.push(`terapkanPoin: totalBaru ${terap1.totalBaru}, seharusnya 38 (5+10+23+0)`);
if (tugasUji[1].points !== 0) temuan.push("terapkanPoin: daftar aslinya ikut diubah (harus salinan)");

const terap2 = PK.terapkanPoin(tugasUji, { judul: "Siram tanaman", kandang: "Inisiatif", poin: 0 });
if (terap2.berubah) temuan.push("terapkanPoin: nilai yang sama seharusnya tidak dianggap berubah");

const terap3 = PK.terapkanPoin(tugasUji, { judul: "Tidak ada ini", kandang: "Inisiatif", poin: 10 });
if (terap3.ketemu || terap3.berubah) temuan.push("terapkanPoin: baris yang tidak ada seharusnya ketemu=false");

const terap4 = PK.terapkanPoin(tugasUji, { judul: "Siram tanaman", kandang: "Inisiatif", poin: -5 });
if (terap4.tugas[1]?.points !== 0) temuan.push("terapkanPoin: poin negatif seharusnya menjadi 0");

// Pesan status: yang penting hari yang sudah disetujui DIKATAKAN, bukan didiamkan.
const pesanSudah = PK.pesanStatus({ status: PK.STATUS.SUDAH_DISETUJUI, tanggal: "2026-10-03" });
for (const harus of ["sudah disetujui", "2026-10-03"]) {
  if (!pesanSudah.includes(harus)) temuan.push(`pesanStatus(sudah-disetujui): tidak menyebut "${harus}"`);
}
if (PK.pesanStatus({ status: PK.STATUS.TERSIMPAN }) !== "") {
  temuan.push("pesanStatus(tersimpan) seharusnya kosong — tidak ada yang perlu dikatakan");
}

/* ── Anakan: satu aturan, dan umurnya yang menentukan ────────────────────
 *
 * Sampai 7 Okt 2026 "apakah kura ini anakan" dijawab tiga cara di tiga
 * berkas, dan yang ketiga menjawab NOL untuk seluruh data — ia menyaring
 * `status: "baby"`, status yang sudah dimigrasikan keluar. Nol itu dipakai
 * untuk menyembunyikan tugas "Jemur matahari pagi — SEMUA BABY", jadi lima
 * belas tukik berumur tiga bulan tidak punya tugas menjemur di layar kiper.
 *
 * Bentuk-bentuk kura di bawah ini seluruhnya ada di data peternakan: tukik
 * 8 Juli 2026 (EggGrid), bentuk lama HatchDialog, indukan 2010 tanpa
 * age_category, dan tukik yang sudah terjual.
 */
const HARI_UJI = new Date("2026-10-07T00:00:00Z");
const anakanUji = [
  // [nama kasus, kura, apakah anakan]
  ["tukik EggGrid 8 Juli 2026", { status: "aktif", age_category: "baby", birth_date: "2026-07-08" }, true],
  ["tukik bentuk lama HatchDialog", { status: "baby", birth_date: "2026-07-08" }, true],
  ["tukik tanpa tanggal lahir, kolomnya baby", { status: "aktif", age_category: "baby" }, true],
  ["tukik yang sudah terjual", { status: "terjual", age_category: "baby", birth_date: "2026-07-08" }, false],
  ["tukik yang mati", { status: "mati", age_category: "baby", birth_date: "2026-07-08" }, false],
  ["tukik yang diarsipkan", { status: "aktif", age_category: "baby", birth_date: "2026-07-08", is_archived: true }, false],
  // Umurnya yang menentukan, bukan kolomnya: kolom age_category tidak pernah
  // dihitung ulang sejak ditulis saat menetas.
  ["kura 2 tahun yang kolomnya masih baby", { status: "aktif", age_category: "baby", birth_date: "2024-07-08" }, false],
  ["indukan 2010 tanpa age_category", { status: "aktif", birth_date: "2010-01-01" }, false],
  ["kura 2021 (remaja)", { status: "aktif", birth_date: "2021-01-01" }, false],
  ["kura sakit yang masih tukik", { status: "sakit", birth_date: "2026-07-08" }, true],
  ["tanpa data apa pun", { status: "aktif" }, false],
  ["null", null, false],
];
for (const [nama, kura, harap] of anakanUji) {
  const dapat = AN.anakan(kura, HARI_UJI);
  if (dapat !== harap) temuan.push(`anakan [${nama}] -> ${dapat}, seharusnya ${harap}`);
}

// Komposisi: bentuk nyata peternakan pada 7 Okt 2026 (135 di kebun).
const kebunUji = [
  ...Array(112).fill(null).map(() => ({ status: "aktif", birth_date: "2010-01-01" })),
  ...Array(8).fill(null).map(() => ({ status: "aktif", birth_date: "2021-01-01" })),
  ...Array(15).fill(null).map(() => ({ status: "aktif", age_category: "baby", birth_date: "2026-07-08" })),
  ...Array(43).fill(null).map(() => ({ status: "terjual", birth_date: "2010-01-01" })),
  { status: "aktif" },   // tanpa tanggal lahir dan tanpa kolom umur
];
const ringkas = AN.ringkasUmur(kebunUji, HARI_UJI);
const ringkasHarap = { total: 136, anakan: 15, remaja: 8, dewasa: 112, takDiketahui: 1 };
for (const [kunci, nilai] of Object.entries(ringkasHarap)) {
  if (ringkas[kunci] !== nilai) temuan.push(`ringkasUmur.${kunci} -> ${ringkas[kunci]}, seharusnya ${nilai}`);
}
if (ringkas.anakan + ringkas.remaja + ringkas.dewasa + ringkas.takDiketahui !== ringkas.total) {
  temuan.push("ringkasUmur: bagian-bagiannya tidak berjumlah sama dengan totalnya");
}
// Yang sudah terjual tidak boleh ikut: 43 di daftar, nol di hitungan.
if (ringkas.total !== 136) temuan.push(`ringkasUmur: total ${ringkas.total} memuat kura yang sudah keluar`);

const kalimat = AN.kalimatKomposisi(ringkas);
for (const harus of ["112 dewasa", "8 remaja", "15 anakan"]) {
  if (!kalimat.includes(harus)) temuan.push(`kalimatKomposisi: tidak menyebut "${harus}" (${kalimat})`);
}
// Bagian yang nol dibuang — baris ubinnya sempit.
const tanpaRemaja = AN.kalimatKomposisi({ total: 3, dewasa: 3, remaja: 0, anakan: 0, takDiketahui: 0 });
if (tanpaRemaja.includes("0 ")) temuan.push(`kalimatKomposisi: bagian nol ikut ditulis (${tanpaRemaja})`);
if (AN.kalimatKomposisi({ total: 0 }) !== "") temuan.push("kalimatKomposisi: peternakan kosong seharusnya tanpa kalimat");

// Tetapan pembuatan tukik: dipakai KEDUA pintu penetasan, jadi bentuknya harus
// yang baru — status "baby" membuat tukik tidak terbaca sebagai kura aktif.
if (AN.TANDA_ANAKAN.status !== "aktif" || AN.TANDA_ANAKAN.age_category !== "baby") {
  temuan.push(`TANDA_ANAKAN salah bentuk: ${JSON.stringify(AN.TANDA_ANAKAN)}`);
}
if (!AN.anakan({ ...AN.TANDA_ANAKAN, birth_date: "2026-10-01" }, HARI_UJI)) {
  temuan.push("TANDA_ANAKAN: tukik yang baru dibuat dengan tetapan ini tidak terbaca sebagai anakan");
}

/* ── Pembayaran surut Inisiatif: hitungan UANG, sekali jalan ─────────────
 *
 * Fungsi bayarInisiatifSurut dijalankan SEKALI untuk 210 catatan dua orang.
 * Sekali jalan berarti tidak ada kesempatan kedua untuk memperhatikan bahwa
 * angkanya keliru: slip sudah dicetak, orang sudah dibayar, dan yang tersisa
 * hanya menelusuri ke belakang. Jadi keputusannya diuji di sini lebih dulu,
 * dengan bentuk-bentuk hari yang benar-benar ada di data peternakan ini.
 */
const barisSOP = (judul, poin, penanda) => ({ task_title: judul, notes: penanda || "Tugas Harian", points: poin });
const logInisiatif = (id, judul, jam) => ({ id, item_label: judul, enclosure_name: "Inisiatif", done_at: jam });

const hariUji = [
  {
    nama: "hari biasa: dua Inisiatif, keduanya dibayar penuh",
    masuk: {
      logs: [logInisiatif("a", "Cari rumput", "08:00"), logInisiatif("b", "Pakan adabra", "09:00")],
      baris: [barisSOP("Cari rumput", 0, "Inisiatif"), barisSOP("Pakan adabra", 0, "Inisiatif"), barisSOP("Kebersihan W1", 23, "W1")],
    },
    poin: [5, 5], sebab: ["dibayar", "dibayar"], totalBaru: 10 + 23, selisih: 10,
  },
  {
    nama: "judul yang sama sudah berpoin di baris tugas SOP → nol",
    masuk: {
      logs: [logInisiatif("a", "Siram tanaman", "16:00")],
      baris: [barisSOP("Siram tanaman", 5, "Tugas Harian"), barisSOP("Siram tanaman", 0, "Inisiatif")],
    },
    poin: [0], sebab: ["sudah-dibayar"], totalBaru: 5, selisih: 0,
  },
  {
    nama: "judul sama TAPI baris SOP-nya belum berpoin → tetap dibayar",
    masuk: {
      logs: [logInisiatif("a", "Siram tanaman", "16:00")],
      baris: [barisSOP("Siram tanaman", 0, "Tugas Harian"), barisSOP("Siram tanaman", 0, "Inisiatif")],
    },
    poin: [5], sebab: ["dibayar"], totalBaru: 5, selisih: 5,
  },
  {
    nama: "satu judul dicatat dua kali sehari → barisnya dapat JUMLAHNYA",
    masuk: {
      logs: [logInisiatif("a", "Cari rumput", "08:00"), logInisiatif("b", "Cari rumput", "15:00")],
      baris: [barisSOP("Cari rumput", 0, "Inisiatif")],
    },
    poin: [5, 5], sebab: ["dibayar", "dibayar"], totalBaru: 10, selisih: 10,
  },
  {
    nama: "enam Inisiatif sehari: 30 poin, tepat di batas",
    masuk: {
      logs: ["a", "b", "c", "d", "e", "f"].map((id, i) => logInisiatif(id, `Kerja ${id}`, `0${i}:00`)),
      baris: ["a", "b", "c", "d", "e", "f"].map((id) => barisSOP(`Kerja ${id}`, 0, "Inisiatif")),
    },
    poin: [5, 5, 5, 5, 5, 5], sebab: Array(6).fill("dibayar"), totalBaru: 30, selisih: 30,
  },
  {
    nama: "tujuh Inisiatif sehari: yang ketujuh kehabisan kuota",
    masuk: {
      logs: ["a", "b", "c", "d", "e", "f", "g"].map((id, i) => logInisiatif(id, `Kerja ${id}`, `0${i}:00`)),
      baris: ["a", "b", "c", "d", "e", "f", "g"].map((id) => barisSOP(`Kerja ${id}`, 0, "Inisiatif")),
    },
    poin: [5, 5, 5, 5, 5, 5, 0], sebab: [...Array(6).fill("dibayar"), "kuota-habis"], totalBaru: 30, selisih: 30,
  },
  {
    nama: "kuota sudah terpakai 28 poin → yang berikutnya terpotong jadi 2",
    masuk: {
      logs: [logInisiatif("a", "Cari rumput", "08:00"), logInisiatif("b", "Pakan adabra", "09:00")],
      baris: [barisSOP("Cari rumput", 0, "Inisiatif"), barisSOP("Pakan adabra", 0, "Inisiatif")],
      terpakai: 28,
    },
    poin: [2, 0], sebab: ["kuota-terpotong", "kuota-habis"], totalBaru: 2, selisih: 2,
  },
  {
    nama: "barisnya tidak ada di checklist → poin diputuskan, baris dilaporkan hilang",
    masuk: { logs: [logInisiatif("a", "Cari rumput", "08:00")], baris: [barisSOP("Kebersihan W1", 23, "W1")] },
    poin: [5], sebab: ["dibayar"], totalBaru: 23, selisih: 0, tanpaBaris: 1,
  },
  {
    nama: "checklist kosong",
    masuk: { logs: [logInisiatif("a", "Cari rumput", "08:00")], baris: [] },
    poin: [5], sebab: ["dibayar"], totalBaru: 0, selisih: 0, tanpaBaris: 1,
  },
  {
    nama: "tidak ada catatan: tidak ada yang berubah",
    masuk: { logs: [], baris: [barisSOP("Kebersihan W1", 23, "W1")] },
    poin: [], sebab: [], totalBaru: 23, selisih: 0,
  },
];

for (const kasus of hariUji) {
  /*
    Potret daftar barisnya diambil SEBELUM fungsi apa pun dipanggil.

    Versi pertama pemeriksaan ini mengambilnya SESUDAH pasangKeBaris dipanggil
    sekali, lalu memanggilnya lagi dan membandingkan. Kalau pemanggilan pertama
    sudah merusak daftarnya, potretnya memuat kerusakan itu dan pemanggilan
    kedua tidak mengubah apa-apa lagi — hijau. Diuji-merah dengan menghapus
    `.slice()` dan penjaganya memang tetap hijau; pemeriksaan yang mengukur
    sesudah kerusakan tidak mengukur apa pun.
  */
  const aslinya = JSON.stringify(kasus.masuk.baris || []);
  const { keputusan, perJudul } = BS.rencanaHari({ maks: 30, poinSatuan: 5, ...kasus.masuk });
  const poin = keputusan.map((k) => k.poin);
  const sebab = keputusan.map((k) => k.sebab);
  if (JSON.stringify(poin) !== JSON.stringify(kasus.poin)) {
    temuan.push(`bayarSurut [${kasus.nama}]: poin ${JSON.stringify(poin)}, seharusnya ${JSON.stringify(kasus.poin)}`);
  }
  if (JSON.stringify(sebab) !== JSON.stringify(kasus.sebab)) {
    temuan.push(`bayarSurut [${kasus.nama}]: sebab ${JSON.stringify(sebab)}, seharusnya ${JSON.stringify(kasus.sebab)}`);
  }
  const hasil = BS.pasangKeBaris(kasus.masuk.baris || [], perJudul);
  if (hasil.total !== kasus.totalBaru) {
    temuan.push(`bayarSurut [${kasus.nama}]: total baru ${hasil.total}, seharusnya ${kasus.totalBaru}`);
  }
  if (hasil.selisih !== kasus.selisih) {
    temuan.push(`bayarSurut [${kasus.nama}]: selisih ${hasil.selisih}, seharusnya ${kasus.selisih}`);
  }
  if ((kasus.tanpaBaris || 0) !== hasil.tanpaBaris) {
    temuan.push(`bayarSurut [${kasus.nama}]: baris hilang ${hasil.tanpaBaris}, seharusnya ${kasus.tanpaBaris || 0}`);
  }
  // Daftar baris aslinya tidak boleh ikut berubah: fungsi ini dipanggil saat
  // laporan kering disusun, SEBELUM ada keputusan menulis apa pun.
  if (JSON.stringify(kasus.masuk.baris || []) !== aslinya) {
    temuan.push(`bayarSurut [${kasus.nama}]: daftar baris aslinya ikut diubah`);
  }
  // Jumlah poin yang diberikan tidak boleh melewati batas harian.
  const diberikan = poin.reduce((j, p) => j + p, 0);
  if (diberikan + (kasus.masuk.terpakai || 0) > 30) {
    temuan.push(`bayarSurut [${kasus.nama}]: total ${diberikan + (kasus.masuk.terpakai || 0)} poin melewati batas 30`);
  }
}

/* ── Siklus bertelur: perkiraan yang harus mengaku tebakan ──────────────
 *
 * Pemilik menyebut polanya lebih dulu: "yang sudah bertelur cenderung
 * bertelur lagi bulan berikutnya, tapi tidak selalu". Data kebun ini
 * mendukungnya — lima jarak antar-clutch yang terukur, semuanya 23–30
 * hari, median 28.
 *
 * LIMA. Itu pengamatan, bukan statistik, dan seluruh layar hitung mundur
 * berdiri di atasnya. Maka yang diuji di sini bukan hanya angkanya, tetapi
 * juga KEJUJURANNYA: betina yang baru sekali bertelur tidak punya jarak
 * sendiri, dan layarnya harus mengatakan angkanya pinjaman dari kebun.
 * Perkiraan yang menyamarkan dari mana angkanya datang membuat orang
 * menyiapkan sarang untuk tanggal yang tidak pernah dijanjikan siapa pun.
 *
 * Tanggal di bawah ini seluruhnya catatan nyata kebun ini per 9 Okt 2026.
 */
const siklusUji = [
  {
    nama: "C23 — tiga clutch, punya jarak sendiri",
    tanggal: ["2026-08-12", "2026-09-09", "2026-10-02"],
    status: "menunggu", jarak: 26, sumber: "sendiri", keyakinan: "kuat",
  },
  {
    nama: "A31 — dua clutch, jaraknya baru sekali terukur",
    tanggal: ["2026-09-04", "2026-10-01"],
    status: "menunggu", jarak: 27, sumber: "sendiri-sekali", keyakinan: "sedang",
  },
  {
    nama: "C22 — sekali bertelur, meminjam median kebun",
    tanggal: ["2026-09-14"],
    status: "jendela", jarak: 28, sumber: "kebun", keyakinan: "lemah",
  },
  {
    nama: "A47 — di dalam jendela, sudah lewat perkiraan 5 hari",
    tanggal: ["2026-09-06"],
    status: "jendela", jarak: 28, sumber: "kebun", keyakinan: "lemah",
  },
  {
    nama: "C24 — indukan terbukti yang BERHENTI (184 hari)",
    tanggal: ["2026-03-09", "2026-04-08"],
    status: "berhenti", jarak: 30, sumber: "sendiri-sekali", keyakinan: "sedang",
  },
  {
    nama: "C14 — berhenti 207 hari, jaraknya pinjaman",
    tanggal: ["2026-03-16"],
    status: "berhenti", jarak: 28, sumber: "kebun", keyakinan: "lemah",
  },
  {
    nama: "tepat di tepi jendela (7 hari lagi) masih jendela",
    tanggal: ["2026-09-18"], status: "jendela", jarak: 28, sumber: "kebun", keyakinan: "lemah",
  },
  {
    nama: "delapan hari lagi sudah menunggu, bukan jendela",
    tanggal: ["2026-09-19"], status: "menunggu", jarak: 28, sumber: "kebun", keyakinan: "lemah",
  },
  {
    nama: "lewat 8 hari: telat, belum berhenti",
    tanggal: ["2026-09-03"], status: "telat", jarak: 28, sumber: "kebun", keyakinan: "lemah",
  },
  {
    nama: "belum pernah bertelur",
    tanggal: [], status: "belum-pernah", jarak: null, sumber: null, keyakinan: null,
  },
  {
    nama: "tanggal ganda dan tidak urut tetap dihitung sekali",
    tanggal: ["2026-10-02", "2026-08-12", "2026-09-09", "2026-10-02"],
    status: "menunggu", jarak: 26, sumber: "sendiri", keyakinan: "kuat",
  },
];

const HARI_INDUK = "2026-10-09";
for (const u of siklusUji) {
  const s = SB.siklusBetina(u.tanggal, { hariIni: HARI_INDUK, jarakKebun: 28 });
  if (s.status !== u.status) temuan.push(`siklusBetina [${u.nama}]: status ${s.status}, seharusnya ${u.status}`);
  if (s.jarakDipakai !== u.jarak) temuan.push(`siklusBetina [${u.nama}]: jarak ${s.jarakDipakai}, seharusnya ${u.jarak}`);
  if (s.sumberJarak !== u.sumber) temuan.push(`siklusBetina [${u.nama}]: sumber ${s.sumberJarak}, seharusnya ${u.sumber}`);
  if (s.keyakinan !== u.keyakinan) temuan.push(`siklusBetina [${u.nama}]: keyakinan ${s.keyakinan}, seharusnya ${u.keyakinan}`);
  /*
    Kejujuran sumbernya, diuji terpisah dari status: betina yang jaraknya
    DIPINJAM tidak boleh menyebutnya milik sendiri. Ini pemeriksaan yang
    paling mudah lolos tanpa sadar, karena angka perkiraannya tetap benar.
  */
  if (u.tanggal.length <= 1 && s.sumberJarak && s.sumberJarak.startsWith("sendiri")) {
    temuan.push(`siklusBetina [${u.nama}]: mengaku jarak sendiri padahal baru ${u.tanggal.length} clutch`);
  }
  if (s.perkiraan && (s.jendelaAwal >= s.perkiraan || s.jendelaAkhir <= s.perkiraan)) {
    temuan.push(`siklusBetina [${u.nama}]: jendela ${s.jendelaAwal}..${s.jendelaAkhir} tidak mengurung perkiraan ${s.perkiraan}`);
  }
}

/*
  Median kebun dihitung PER BETINA lebih dulu.

  Kalau seluruh tanggal dicampur jadi satu lalu diselisihkan, jarak antara
  clutch C23 dan clutch A46 akan terhitung sebagai sebuah siklus — padahal
  itu dua ekor berbeda. Pada data kebun ini campuran itu menghasilkan belasan
  jarak pendek palsu (beberapa nol dan satu hari), dan mediannya jatuh dari
  28 ke sekitar 2. Perkiraannya lalu menyuruh kiper menyiapkan sarang
  setiap dua hari.
*/
const brUji = [
  ["C6", "2026-10-09"], ["A46", "2026-10-04"], ["C23", "2026-10-02"], ["A31", "2026-10-01"],
  ["B108", "2026-09-30"], ["A48", "2026-09-26"], ["C22", "2026-09-14"], ["C23", "2026-09-09"],
  ["A47", "2026-09-06"], ["A31", "2026-09-04"], ["A46", "2026-09-04"], ["C23", "2026-08-12"],
  ["C24", "2026-04-08"], ["C14", "2026-03-16"], ["C24", "2026-03-09"],
].map(([f, d]) => ({ female_id: f, female_name: f, egg_laying_date: d }));

const kebunUjiInd = SB.jarakKebun(brUji);
if (JSON.stringify(kebunUjiInd.jarak) !== JSON.stringify([23, 27, 28, 30, 30])) {
  temuan.push(`jarakKebun: ${JSON.stringify(kebunUjiInd.jarak)}, seharusnya [23,27,28,30,30] — jarak dihitung antar betina yang berbeda?`);
}
if (kebunUjiInd.median !== 28) temuan.push(`jarakKebun: median ${kebunUjiInd.median}, seharusnya 28`);

// Urutan tampil: yang perlu disiapkan dulu, yang berhenti tidak menyelinap ke atas.
const urutUji = SB.urutkanSiklus([
  { nama: "berhenti", siklus: SB.siklusBetina(["2026-03-16"], { hariIni: HARI_INDUK, jarakKebun: 28 }) },
  { nama: "menunggu", siklus: SB.siklusBetina(["2026-09-25"], { hariIni: HARI_INDUK, jarakKebun: 28 }) },
  { nama: "jendela", siklus: SB.siklusBetina(["2026-09-14"], { hariIni: HARI_INDUK, jarakKebun: 28 }) },
]).map((r) => r.nama);
if (JSON.stringify(urutUji) !== JSON.stringify(["jendela", "menunggu", "berhenti"])) {
  temuan.push(`urutkanSiklus: ${JSON.stringify(urutUji)}, seharusnya ["jendela","menunggu","berhenti"]`);
}

/* ── Diagnosa indukan: rekam kandang, dan siapa yang dipertahankan ───────
 *
 * Satu pemindahan jantan menyentuh belasan betina; satu betina hanya
 * dirinya. Jadi keputusan "jantan mana yang dipertahankan di kandang
 * berisi banyak jantan" adalah keputusan paling berdampak di layar ini.
 *
 * Versi pertama memilihnya dengan `Set` berisi "pernah punya clutch" lalu
 * umur sebagai pemutus. Di kandang N — tujuh jantan — A35 (4 clutch dari 3
 * betina) dan A43 (1 clutch) sama-sama "pernah", jadi umur yang memutuskan,
 * dan usulannya memindahkan A35 KELUAR: jantan paling produktif kedua di
 * kebun ini. Jumlah clutch bukti yang jauh lebih kuat daripada umur.
 */
const barisKandangUji = [
  // N: 14 betina, 3 produktif, 7 jantan
  ...Array.from({ length: 14 }, (_, i) => ({
    id: `N${i}`, nama: `N${i}`, kandang: "N", umur: 10, clutch: i < 3 ? 1 : 0, purchaseDate: "2024-12-26",
    ayah: { jumlah: 7, kandidat: ["A43", "A35", "B10", "A34", "B1", "A49", "B45"], muda: [], hanyaMuda: false },
  })),
  // Bonsai 1: 9 betina, 0 produktif, 3 jantan
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `BS${i}`, nama: `BS${i}`, kandang: "Bonsai 1", umur: 16, clutch: 0, purchaseDate: "2024-12-26",
    ayah: { jumlah: 3, kandidat: ["B6", "A23", "B9"], muda: [], hanyaMuda: false },
  })),
  // E1: 6 betina, jantannya ada tapi belum cukup umur
  ...Array.from({ length: 6 }, (_, i) => ({
    id: `E1${i}`, nama: `E1${i}`, kandang: "E1", umur: 6.5, clutch: 0, purchaseDate: null,
    ayah: { jumlah: 0, kandidat: [], muda: ["Yuwono"], hanyaMuda: true },
  })),
  // W3: 3 betina, 3 produktif, 1 jantan — kandang yang berhasil
  ...Array.from({ length: 3 }, (_, i) => ({
    id: `W3${i}`, nama: `W3${i}`, kandang: "W3", umur: 16, clutch: 2, purchaseDate: "2025-05-07",
    ayah: { jumlah: 1, kandidat: ["A36"], ayah: "A36", muda: [], hanyaMuda: false },
  })),
  // Satu betina sendirian: TIDAK boleh dipakai menilai kandangnya
  {
    id: "S1", nama: "S1", kandang: "Sendirian", umur: 16, clutch: 0, purchaseDate: "2024-12-26",
    ayah: { jumlah: 1, kandidat: ["X1"], ayah: "X1", muda: [], hanyaMuda: false },
  },
];

const rekamUji = DI.rekamKandang(barisKandangUji);
const cekKandang = [
  ["N", { betina: 14, produktif: 3, nolProduksi: false, bisaDinilai: true }],
  ["Bonsai 1", { betina: 9, produktif: 0, nolProduksi: true, bisaDinilai: true }],
  ["E1", { betina: 6, produktif: 0, nolProduksi: true, bisaDinilai: true }],
  ["W3", { betina: 3, produktif: 3, nolProduksi: false, bisaDinilai: true }],
  // Satu ekor bukan bukti tentang kandangnya.
  ["Sendirian", { betina: 1, produktif: 0, nolProduksi: false, bisaDinilai: false }],
];
for (const [nama, harap] of cekKandang) {
  const k = rekamUji.get(nama) || {};
  for (const [kolom, nilai] of Object.entries(harap)) {
    if (k[kolom] !== nilai) temuan.push(`rekamKandang [${nama}].${kolom}: ${k[kolom]}, seharusnya ${nilai}`);
  }
}

const usulUjiInd = DI.usulanJantan(rekamUji, {
  clutchJantan: new Map([["A35", 4], ["A43", 1], ["A36", 5]]),
  umurJantan: new Map([["A43", 8.4], ["A35", 16.8], ["B10", 16.8], ["B6", 16.8], ["A23", 18.8], ["B9", 16.8]]),
});
/*
  Fixture ini sengaja membuat UMUR dan JUMLAH CLUTCH berbeda pendapat.

  Versi pertama uji ini memakai umur kandang N yang sebenarnya — A35 paling
  tua DAN paling banyak clutch-nya — sehingga kedua aturan menunjuk ekor yang
  sama. Diuji-merah dengan menghapus perbandingan jumlah clutch, dan
  penjaganya tetap hijau: fixture yang membiarkan dua aturan berbeda memberi
  jawaban sama tidak menguji satu pun di antaranya.
*/
const usulBedaInd = DI.usulanJantan(
  DI.rekamKandang([
    { id: "x1", nama: "x1", kandang: "X", umur: 16, clutch: 0, purchaseDate: "2024-01-01",
      ayah: { jumlah: 2, kandidat: ["Tua", "Muda"], muda: [], hanyaMuda: false } },
    { id: "x2", nama: "x2", kandang: "X", umur: 16, clutch: 0, purchaseDate: "2024-01-01",
      ayah: { jumlah: 2, kandidat: ["Tua", "Muda"], muda: [], hanyaMuda: false } },
    { id: "x3", nama: "x3", kandang: "X", umur: 16, clutch: 0, purchaseDate: "2024-01-01",
      ayah: { jumlah: 2, kandidat: ["Tua", "Muda"], muda: [], hanyaMuda: false } },
  ]),
  { clutchJantan: new Map([["Muda", 4], ["Tua", 0]]), umurJantan: new Map([["Tua", 20], ["Muda", 7]]) },
);
const pertahankanBeda = usulBedaInd.berlebih.find((b) => b.kandang === "X")?.pertahankan;
if (pertahankanBeda !== "Muda") {
  temuan.push(
    `usulanJantan [umur vs clutch]: mempertahankan ${pertahankanBeda}, seharusnya "Muda" — ` +
    `4 clutch tercatat mengalahkan umur 20 tahun tanpa satu pun clutch`,
  );
}

const nUsul = usulUjiInd.berlebih.find((b) => b.kandang === "N");
if (nUsul?.pertahankan !== "A35") {
  temuan.push(`usulanJantan [N]: mempertahankan ${nUsul?.pertahankan}, seharusnya A35 — jantan dengan clutch terbanyak`);
}
if (nUsul && nUsul.pindahkan.includes("A35")) {
  temuan.push("usulanJantan [N]: mengusulkan memindahkan A35, jantan paling produktif di kandang itu");
}
const e1Usul = usulUjiInd.kurang.find((k) => k.kandang === "E1");
if (!e1Usul) temuan.push("usulanJantan: E1 tidak terdaftar sebagai kandang tanpa jantan dewasa");
if (e1Usul && e1Usul.alasan !== "jantannya belum cukup umur") {
  temuan.push(`usulanJantan [E1]: alasan "${e1Usul.alasan}" — jantannya ADA, hanya belum cukup umur; dua keadaan itu menuntut tindakan berbeda`);
}
if (usulUjiInd.berlebih.some((b) => b.kandang === "W3")) {
  temuan.push("usulanJantan: W3 berisi satu jantan dan 3/3 betinanya bertelur — tidak boleh ikut diusulkan diubah");
}
// 6+2 jantan berlebih, 1 kandang kurang -> 7 tidak punya tujuan.
if (usulUjiInd.tanpaTujuan !== 7) {
  temuan.push(`usulanJantan: tanpaTujuan ${usulUjiInd.tanpaTujuan}, seharusnya 7 — angka inilah yang mengakui usulannya tidak bisa dijalankan sampai habis`);
}

// Batas "baru datang" dihitung dari kebun ini sendiri, bukan dari buku.
const adaptasiUji = DI.bulanAdaptasiTercepat(
  [{ id: "f1", purchase_date: "2025-05-07" }, { id: "f2", purchase_date: "2024-12-26" }],
  [{ female_id: "f1", egg_laying_date: "2026-03-09" }, { female_id: "f2", egg_laying_date: "2026-09-30" }],
);
if (adaptasiUji !== 10) temuan.push(`bulanAdaptasiTercepat: ${adaptasiUji}, seharusnya 10 bulan`);

/*
  Antrean: betina yang BARU datang tidak boleh naik ke atas hanya karena
  kandangnya nol. Menagih betina tiga bulan sesudah tiba adalah cara
  tercepat membuat seluruh daftarnya diabaikan.
*/
const antreanUji = DI.antreanPerbaikan(
  [
    { id: "lama", nama: "lama", kandang: "Bonsai 1", umur: 16, clutch: 0, purchaseDate: "2019-01-01",
      ayah: { jumlah: 3, kandidat: ["B6", "A23", "B9"], muda: [], hanyaMuda: false } },
    // Betina ketiga: tanpa dia, Bonsai 1 belum cukup untuk DINILAI sebagai
    // kandang (batasnya 3 ekor), jadi "jantan berdesakan" tidak pernah
    // berlaku dan separuh bobot prioritas tidak ikut teruji.
    { id: "lama2", nama: "lama2", kandang: "Bonsai 1", umur: 16, clutch: 0, purchaseDate: "2024-12-26",
      ayah: { jumlah: 3, kandidat: ["B6", "A23", "B9"], muda: [], hanyaMuda: false } },
    { id: "baru", nama: "baru", kandang: "Bonsai 1", umur: 16, clutch: 0, purchaseDate: "2026-08-01",
      ayah: { jumlah: 3, kandidat: ["B6", "A23", "B9"], muda: [], hanyaMuda: false } },
    { id: "tanpaJantan", nama: "tanpaJantan", kandang: "E1", umur: 16, clutch: 0, purchaseDate: "2025-01-01",
      ayah: { jumlah: 0, kandidat: [], muda: [], hanyaMuda: false } },
    { id: "sudah", nama: "sudah", kandang: "W3", umur: 16, clutch: 2, purchaseDate: "2019-01-01",
      ayah: { jumlah: 1, kandidat: ["A36"], ayah: "A36", muda: [], hanyaMuda: false } },
  ],
  { bulanAdaptasi: 10, hariIni: HARI_INDUK },
);
const urutAntrean = antreanUji.map((r) => r.nama);
if (JSON.stringify(urutAntrean) !== JSON.stringify(["tanpaJantan", "lama", "lama2", "baru"])) {
  temuan.push(`antreanPerbaikan: urutan ${JSON.stringify(urutAntrean)}, seharusnya ["tanpaJantan","lama","lama2","baru"]`);
}
if (antreanUji.some((r) => r.nama === "sudah")) {
  temuan.push("antreanPerbaikan: betina yang SUDAH bertelur ikut masuk antrean perbaikan");
}
const diagBaru = antreanUji.find((r) => r.nama === "baru")?.diagnosa;
const diagLama = antreanUji.find((r) => r.nama === "lama")?.diagnosa;
if (!diagBaru?.usulan.some((u) => u.kode === "baru-datang")) {
  temuan.push("antreanPerbaikan: betina yang baru 2 bulan datang tidak ditandai baru-datang");
}
/*
  Bobotnya diperiksa sebagai ANGKA, bukan lewat urutan daftar.

  Versi pertama hanya membandingkan urutan "lama" dan "baru". Keduanya di
  kandang yang sama, jadi "lama" menang karena lamanya saja (393 lawan 302) —
  dan uji itu tetap hijau ketika keringanan untuk yang baru datang dihapus
  seluruhnya. Urutan yang kebetulan benar bukan bukti bobotnya bekerja.
*/
if (diagLama?.prioritas !== 393) {
  temuan.push(`diagnosaBetina [lama]: prioritas ${diagLama?.prioritas}, seharusnya 393 (berdesakan 300 + 93 bulan)`);
}
if (diagBaru?.prioritas !== -98) {
  temuan.push(
    `diagnosaBetina [baru]: prioritas ${diagBaru?.prioritas}, seharusnya -98 (berdesakan 300 + 2 bulan - 400 keringanan baru datang). ` +
    `Tanpa keringanan itu, betina yang baru dua bulan tiba ikut ditagih bersama yang sudah tujuh tahun di sini.`,
  );
}
// Kemungkinan "bertelur tanpa tercatat" tidak boleh hilang dari satu pun baris.
for (const r of antreanUji) {
  if (!r.diagnosa.usulan.some((u) => u.kode === "mungkin-tidak-tercatat")) {
    temuan.push(`antreanPerbaikan [${r.nama}]: kemungkinan "bertelur tanpa tercatat" hilang dari diagnosanya`);
  }
}

/* ── Satu centang, dua catatan, satu kenyataan ──────────────────────────
 *
 * 5 Oktober 2026, 19.30. Pemilik mencentang "Kalibrasi sendok takar Duta
 * Repro" di layar kiper. Dua catatan lahir dari satu centang:
 *
 *   MaintenanceLog   is_test_data: true,  excluded_from_reports: true   ✓
 *   DailyChecklist   is_test_data: false, excluded_from_reports: false  ✗
 *
 * Yang kedua dibuat onMaintenanceDone DARI yang pertama, lalu membuang
 * tandanya. Dan yang tanpa tanda itulah yang dipakai: KPI, slip gaji,
 * hitungan milestone, dan antrean Approval Poin — tempat ia tidak bisa
 * dikeluarkan oleh siapa pun, karena checklist milik sendiri harus disetujui
 * orang lain dan pemiliknya satu-satunya orang yang membuka layar itu.
 *
 * Empat pintu menjawab pertanyaan yang sama dengan empat cara berbeda; yang
 * diuji di sini jawaban bersamanya. Bahwa setiap pintu benar-benar memakainya
 * dijaga cek-tataletak — fungsi yang benar tetapi tidak dipanggil sama saja
 * akibatnya dengan fungsi yang keliru.
 */
const tandaUjiKasus = [
  { nama: "catatan sumber data uji → turunannya ikut", sumber: { is_test_data: true }, harap: { is_test_data: true, excluded_from_reports: false } },
  { nama: "sumber dikecualikan manual → turunannya ikut", sumber: { excluded_from_reports: true }, harap: { is_test_data: false, excluded_from_reports: true } },
  { nama: "sumber bertanda keduanya", sumber: { is_test_data: true, excluded_from_reports: true }, harap: { is_test_data: true, excluded_from_reports: true } },
  { nama: "sumber sungguhan", sumber: { is_test_data: false, excluded_from_reports: false }, harap: { is_test_data: false, excluded_from_reports: false } },
  { nama: "sumber tanpa kolom sama sekali", sumber: {}, harap: { is_test_data: false, excluded_from_reports: false } },
  { nama: "sumber kosong", sumber: null, harap: { is_test_data: false, excluded_from_reports: false } },
  // Kolomnya berisi string "true"/"false", bukan boolean — sama seperti alasan
  // masukLaporan memakai `!== true` dan bukan `!nilai`.
  { nama: 'kolomnya string "false"', sumber: { is_test_data: "false" }, harap: { is_test_data: false, excluded_from_reports: false } },
];
for (const kasus of tandaUjiKasus) {
  const dapat = LP.tandaLaporan(kasus.sumber);
  if (JSON.stringify(dapat) !== JSON.stringify(kasus.harap)) {
    temuan.push(`tandaLaporan [${kasus.nama}]: ${JSON.stringify(dapat)}, seharusnya ${JSON.stringify(kasus.harap)}`);
  }
}

/*
  Checklist BARU: dua sebab terpisah, dan keduanya harus berlaku sendiri-sendiri.

  Sampai 9 Oktober 2026 GuidedHariIni hanya memeriksa Mode Uji dan
  claimIncidentalTask tidak memeriksa apa pun — jadi checklist pemilik yang
  lahir lewat pintu-pintu itu keluar tanpa tanda meski Mode Uji mati. Dua kasus
  pertama di bawah ini persis itu.
*/
const checklistBaruKasus = [
  { nama: "pemilik, Mode Uji MATI", masuk: { email: "wnsuryanto@gmail.com", modeUji: false }, harap: true },
  { nama: "pemilik, huruf besar dan spasi", masuk: { email: "  WNSuryanto@Gmail.com " }, harap: true },
  { nama: "kiper, Mode Uji HIDUP", masuk: { email: "ssholehuddin15@gmail.com", modeUji: true }, harap: true },
  { nama: "kiper, Mode Uji mati", masuk: { email: "ssholehuddin15@gmail.com", modeUji: false }, harap: false },
  { nama: "kepala feeder biasa", masuk: { email: "angsolo98@gmail.com" }, harap: false },
  { nama: "pemilik LAIN tidak ikut aturan akun", masuk: { email: "dverdinand@gmail.com" }, harap: false },
  { nama: "tanpa email", masuk: {}, harap: false },
  { nama: "tanpa argumen", masuk: undefined, harap: false },
];
for (const kasus of checklistBaruKasus) {
  const dapat = LP.tandaChecklistBaru(kasus.masuk);
  const bertanda = dapat.is_test_data === true && dapat.excluded_from_reports === true;
  if (bertanda !== kasus.harap) {
    temuan.push(
      `tandaChecklistBaru [${kasus.nama}]: ${bertanda ? "ditandai data uji" : "tanpa tanda"}, ` +
      `seharusnya ${kasus.harap ? "ditandai data uji" : "tanpa tanda"}`,
    );
  }
  // Separuh tanda lebih berbahaya daripada tanpa tanda: layar yang memeriksa
  // penanda yang lain akan tetap menghitungnya sebagai pekerjaan sungguhan.
  if (dapat.is_test_data !== dapat.excluded_from_reports) {
    temuan.push(`tandaChecklistBaru [${kasus.nama}]: hanya separuh penanda dipasang — ${JSON.stringify(dapat)}`);
  }
}

// Checklist yang bertanda tidak boleh lolos ke laporan, dan yang bersih harus lolos.
for (const kasus of checklistBaruKasus) {
  const checklist = { date: "2026-10-05", ...LP.tandaChecklistBaru(kasus.masuk) };
  if (LP.masukLaporan(checklist) === kasus.harap) {
    temuan.push(
      `tandaChecklistBaru [${kasus.nama}]: hasil tandanya ${kasus.harap ? "masih" : "tidak"} lolos masukLaporan — ` +
      `tanda dan saringan tidak sepakat.`,
    );
  }
}

/* ── Jendela pembayaran surut: siapa yang ikut dibayar ───────────────────
 *
 * Keputusan "berapa" diuji di atas. Yang diuji di sini keputusan "siapa", yang
 * sama menentukannya — dan yang paling mudah salah justru di UJUNG ATASNYA.
 *
 * Versi pertama fungsinya tidak punya ujung atas: ia membayar rata 5 poin
 * setiap catatan Inisiatif yang masih "pending" pada saat tombolnya ditekan.
 * Pemilik menyetujui 210 catatan, yaitu yang ada di dalam jendela 28 Juli –
 * 6 Oktober; "yang masih pending" sama dengan 210 hanya pada hari pertama.
 * Sehari kemudian ia sudah 212, dan dua yang baru itu justru pekerjaan yang
 * sejak 7 Oktober punya baris SOP sendiri — dibayar sekali lewat barisnya,
 * sekali lewat catatan Inisiatifnya. Uji dobel-bayar di `rencanaHari` tidak
 * menangkapnya: "Cari rumput" bukan "Cari rumput untuk pakan".
 */
const logSurut = (id, hari, lain) => ({
  id, is_extra: true, period_key: hari, done_by_email: "kiper@contoh.id",
  item_label: "Cari rumput", approval_status: "pending", ...(lain || {}),
});

const jendelaUji = [
  { nama: "di dalam jendela", log: logSurut("a", "2026-08-15"), ikut: true },
  { nama: "hari pertama jendela", log: logSurut("b", "2026-07-28"), ikut: true },
  { nama: "hari terakhir jendela", log: logSurut("c", "2026-10-06"), ikut: true },
  { nama: "sehari sebelum cacatnya", log: logSurut("d", "2026-07-27"), ikut: false },
  { nama: "HARI INI, sesudah layar penilaian berfungsi", log: logSurut("e", "2026-10-07"), ikut: false },
  { nama: "besok", log: logSurut("f", "2026-10-08"), ikut: false },
  { nama: "belum punya approval_status", log: logSurut("g", "2026-09-01", { approval_status: null }), ikut: true },
  { nama: "sudah disetujui", log: logSurut("h", "2026-09-01", { approval_status: "approved" }), ikut: false },
  { nama: "sudah ditolak", log: logSurut("i", "2026-09-01", { approval_status: "rejected" }), ikut: false },
  { nama: "data uji", log: logSurut("j", "2026-09-01", { is_test_data: true }), ikut: false },
  { nama: "dikecualikan dari laporan", log: logSurut("k", "2026-09-01", { excluded_from_reports: true }), ikut: false },
  { nama: "tanpa email pelaku", log: logSurut("l", "2026-09-01", { done_by_email: "" }), ikut: false },
  { nama: "tanpa tanggal", log: logSurut("m", "", {}), ikut: false },
  { nama: "bukan Inisiatif (tugas SOP biasa)", log: logSurut("n", "2026-09-01", { is_extra: false }), ikut: false },
];

const lolos = new Set(BS.saringSasaran(jendelaUji.map((u) => u.log)).map((l) => l.id));
for (const uji of jendelaUji) {
  const ikut = lolos.has(uji.log.id);
  if (ikut !== uji.ikut) {
    temuan.push(
      `saringSasaran [${uji.nama}]: ${ikut ? "ikut dibayar" : "tidak ikut"}, seharusnya ${uji.ikut ? "ikut" : "tidak ikut"}`,
    );
  }
}

/*
  Jendela di LAYAR harus sama persis dengan jendela di FUNGSI.

  Angkanya memang ditulis dua kali — Deno tidak bisa mengimpor src/ — tetapi
  di sini keduanya benar-benar dibandingkan, bukan dipercaya lewat komentar.
  Kalau yang satu digeser dan yang lain tidak, kartu di Pemeliharaan Sistem
  akan menghitung catatan yang berbeda dari yang dibayar fungsinya: ia
  menyatakan pekerjaannya selesai padahal masih ada yang tertinggal, atau
  terus menawarkan pekerjaan yang sudah tidak ada.
*/
if (JSON.stringify(JS.JENDELA_SURUT) !== JSON.stringify(BS.JENDELA)) {
  temuan.push(
    `JENDELA_SURUT di layar ${JSON.stringify(JS.JENDELA_SURUT)} tidak sama dengan JENDELA di fungsi ${JSON.stringify(BS.JENDELA)}`,
  );
}

// Jendelanya sendiri: kalau ujung atasnya hilang, yang di atas ikut terbawa.
if (BS.JENDELA.dari !== "2026-07-28" || BS.JENDELA.sampai !== "2026-10-06") {
  temuan.push(`JENDELA pembayaran surut berubah: ${BS.JENDELA.dari} s/d ${BS.JENDELA.sampai}`);
}
if (!BS.JENDELA.sampai) {
  temuan.push("JENDELA tanpa ujung atas: tombol bayar surut akan membayar rata catatan yang sekarang dinilai pemilik sendiri");
}

/* ── Satu baris setelan, tujuh kunci cache, satu penyegaran ─────────────
 *
 * `segarkanSetelan` harus menyentuh SETIAP kunci, bukan sebagian. Yang diuji
 * di sini perilakunya, bukan bentuknya: penjaga cek-kunci memastikan semua
 * penulis memanggilnya, dan uji ini memastikan yang dipanggil itu benar-benar
 * menyegarkan ketujuhnya. Tanpa uji ini, fungsi yang tubuhnya kosong akan
 * lolos pemeriksaan bentuk dengan mulus.
 */
const dicatat = [];
KS.segarkanSetelan({ invalidateQueries: ({ queryKey }) => dicatat.push(queryKey[0]) });
for (const kunci of KS.KUNCI_SETELAN) {
  if (!dicatat.includes(kunci)) temuan.push(`segarkanSetelan: kunci "${kunci}" tidak disegarkan`);
}
if (dicatat.length !== KS.KUNCI_SETELAN.length) {
  temuan.push(`segarkanSetelan: ${dicatat.length} penyegaran untuk ${KS.KUNCI_SETELAN.length} kunci`);
}
if (!KS.KUNCI_SETELAN.includes(KS.KUNCI_UTAMA)) {
  temuan.push(`segarkanSetelan: KUNCI_UTAMA "${KS.KUNCI_UTAMA}" tidak ada di KUNCI_SETELAN — hook utama tidak akan ikut disegarkan`);
}
// Dipanggil tanpa QueryClient (misal dari fungsi latar) tidak boleh melempar:
// penyimpanannya sudah berhasil, dan penyegaran yang gagal bukan alasan
// menggagalkannya.
try {
  KS.segarkanSetelan(undefined);
  KS.segarkanSetelan({});
} catch (e) {
  temuan.push(`segarkanSetelan: melempar saat dipanggil tanpa QueryClient (${e?.message || e})`);
}
const setelanUji = KS.KUNCI_SETELAN;

/* ── Ongkos kirim: hanya yang ditanggung PENJUAL yang masuk HPP ──────────
 *
 * Sebelum 6 Okt 2026 ongkir selalu ditambahkan ke HPP, jadi setiap penjualan
 * dihitung seolah peternakan yang membayar kurirnya. Padahal sering pembeli
 * yang menanggung — entah membayar kurir langsung, entah menggantinya ke
 * peternakan — dan pada kedua cara itu pengaruhnya ke laba NOL.
 *
 * Yang diuji di sini termasuk bawaannya: penjualan lama tidak punya kolom
 * `ongkir_ditanggung`, dan angkanya tidak boleh berubah surut.
 */
const ongkirUji = [
  ["ditanggung penjual", 50000, "penjual", 50000],
  ["ditanggung pembeli", 50000, "pembeli", 0],
  ["kolom kosong (penjualan lama)", 50000, undefined, 50000],
  ["nilai teks", "50000", "penjual", 50000],
  ["nilai kosong", "", "pembeli", 0],
  ["nilai tak masuk akal", "abc", "penjual", 0],
];
for (const [nama, nilai, ditanggung, harap] of ongkirUji) {
  const nyata = ditanggung === undefined
    ? HPP.ongkirUntukHpp(nilai)
    : HPP.ongkirUntukHpp(nilai, ditanggung);
  if (nyata !== harap) {
    temuan.push(`ongkirUntukHpp: ${nama} -> ${nyata}, seharusnya ${harap}`);
  }
}

// Dan lewat penghitung HPP yang sesungguhnya: totalnya harus ikut berubah.
const kuraUji = { id: "k1", purchase_price: 400000, acquisition_date: "2026-01-01" };
const hppPenjual = HPP.hitungHppKura({ kura: kuraUji, tarifPerBulan: 0, ongkir: 50000, ongkirDitanggung: "penjual", tanggalJual: "2026-01-01" });
const hppPembeli = HPP.hitungHppKura({ kura: kuraUji, tarifPerBulan: 0, ongkir: 50000, ongkirDitanggung: "pembeli", tanggalJual: "2026-01-01" });
if (hppPenjual.total - hppPembeli.total !== 50000) {
  temuan.push(`hitungHppKura: selisih penjual vs pembeli ${hppPenjual.total - hppPembeli.total}, seharusnya 50000`);
}
// Nilai aslinya tetap dilaporkan supaya layar bisa menulis "dibayar pembeli".
if (hppPembeli.ongkirNilai !== 50000 || hppPembeli.ongkir !== 0) {
  temuan.push(`hitungHppKura: ongkir ditanggung pembeli seharusnya ongkirNilai 50000 & ongkir 0, terbaca ${hppPembeli.ongkirNilai} & ${hppPembeli.ongkir}`);
}
// Tanpa kolomnya sama sekali = perilaku lama.
const hppLama = HPP.hitungHppKura({ kura: kuraUji, tarifPerBulan: 0, ongkir: 50000, tanggalJual: "2026-01-01" });
if (hppLama.total !== hppPenjual.total) {
  temuan.push(`hitungHppKura: penjualan tanpa kolom ongkir_ditanggung berubah angkanya (${hppLama.total} vs ${hppPenjual.total})`);
}

// Salah ketik sepuluh kali lipat pada D3: 4,6 g diketik 46 g.
//
// Jumlah adonannya hanya bergeser 0,148% — di bawah ambang kewajaran, jadi
// pemeriksaan keseimbangan tetap menganggapnya wajar. Yang harus berteriak
// adalah angka per dosisnya.
const SALAH = { ...V7, ingredients: V7.ingredients.map((b) =>
  b.item_name.includes("D3") ? { ...b, quantity_kg: 0.046 } : b) };
const hasilSalah = R.periksaResep(SALAH, DOSIS_V7);
if (!hasilSalah.seimbang) {
  temuan.push("periksaResep: salah ketik D3 10x ternyata tertangkap pemeriksaan keseimbangan — ujinya jadi tidak membuktikan apa pun");
}
const d3Salah = hasilSalah.bahan[3].perDosisGram * 1000;
if (!(d3Salah > 16 && d3Salah < 17)) {
  temuan.push(`periksaResep: salah ketik D3 10x seharusnya terlihat sebagai ~16,4 mg per dosis, terbaca ${d3Salah.toFixed(2)} mg`);
}

/* ── 6. Golongan stok: yang diracik tidak pernah "perlu dibeli" ────── */

/*
 * Empat tempat membaca "di bawah minimum", dan sampai 02-10-2026 hanya SATU
 * yang tahu bahwa barang hasil resep tidak bisa dibeli: kartu Keputusan Hari
 * Ini. Tiga sisanya — peringatan gawat di beranda, pemeriksaan stok harian di
 * server, dan daftar belanja otomatis — menyebut RACIKAN Duta Repro sebagai
 * barang yang perlu DIBELI. Pemiliknya sudah membatalkan baris belanjanya dua
 * kali dengan keterangan yang menjelaskan hal itu.
 *
 * Aturannya sekarang hidup di golonganStok(), yang dipakai ketiga-tiganya.
 *
 * Yang diuji di sini tiga hal, dan yang ketiga yang paling penting:
 *   1. barang jadi masuk `perluDiracik`, dan TIDAK ikut `habis`;
 *   2. BAHANNYA tetap masuk `habis` — kalau bahan ikut dikecualikan,
 *      racikannya tidak akan pernah bisa dibuat lagi;
 *   3. tanpa daftar resep, barang jadi itu JATUH KEMBALI ke `habis` — bukti
 *      bahwa yang memindahkannya adalah data resep, bukan pencocokan nama.
 */
const RACIKAN_JADI = "6a50c9c9d70aed0d5b585621";
const stokUji = [
  { id: RACIKAN_JADI, name: "RACIKAN Duta Repro v7", current_stock: 0, minimum_stock: 6500, is_mandatory: true },
  { id: "6a50c9c9d70aed0d5b585615", name: "Vitamin E 50% (bahan)", current_stock: 0, minimum_stock: 160, is_mandatory: true },
  { id: "menipis-1", name: "Barang menipis", current_stock: 5, minimum_stock: 10, is_mandatory: true },
  { id: "tanpa-min", name: "Wajib tanpa minimum", current_stock: 0, minimum_stock: 0, is_mandatory: true },
];
const nama = (d) => d.map((i) => i.name).sort().join(" | ");

const g1 = S.golonganStok(stokUji, idRacikan);
if (nama(g1.perluDiracik) !== "RACIKAN Duta Repro v7") {
  temuan.push(`golonganStok: perluDiracik seharusnya hanya barang jadi, terbaca "${nama(g1.perluDiracik)}"`);
}
if (nama(g1.habis) !== "Vitamin E 50% (bahan)") {
  temuan.push(`golonganStok: habis seharusnya hanya BAHANnya, terbaca "${nama(g1.habis)}"`);
}
if (nama(g1.menipis) !== "Barang menipis") {
  temuan.push(`golonganStok: menipis berubah, terbaca "${nama(g1.menipis)}"`);
}
if (nama(g1.wajibTanpaMinimum) !== "Wajib tanpa minimum") {
  temuan.push(`golonganStok: wajibTanpaMinimum berubah, terbaca "${nama(g1.wajibTanpaMinimum)}"`);
}

// Tanpa resep: barang jadi harus kembali dianggap perlu dibeli.
const g0 = S.golonganStok(stokUji, null);
if (g0.perluDiracik.length !== 0) {
  temuan.push("golonganStok: tanpa daftar resep, masih ada yang dianggap diracik");
}
if (!g0.habis.some((i) => i.id === RACIKAN_JADI)) {
  temuan.push("golonganStok: tanpa daftar resep, barang jadi hilang dari habis — artinya yang memindahkannya bukan data resep");
}

/* ── 7. Pencarian induk: riwayat bertelur tiap kura ────────────────── */

/*
 * Nama kura di kebun ini tidak rapi, dan itu bukan kesalahan yang bisa
 * diperbaiki sekali lalu dilupakan — ia datang dari impor awal dan dari
 * orang yang mengetik di ponsel. Dua contoh nyata dari data:
 *
 *   "RD besar "   berspasi ekor
 *   "8 BESAR"     huruf besar semua
 *
 * Kalau pencarian membandingkan apa adanya, mengetik "rd besar" tidak akan
 * menemukan kuranya sendiri, dan orang akan menyimpulkan kura itu belum
 * pernah bertelur — kesimpulan yang persis terbalik.
 */
const BREED_UJI = [
  { female_name: "A31", male_name: "A36", status: "bertelur", egg_laying_date: "2026-10-01", egg_count: 22 },
  { female_name: "A31", male_name: "A36", status: "bertelur", egg_laying_date: "2026-09-04", egg_count: 23, hatched_count: 0 },
  { female_name: "C24", male_name: "A36", status: "selesai",  egg_laying_date: "2026-04-08", egg_count: 24, hatched_count: 22 },
  { female_name: "RD besar ", male_name: "A35", status: "bertelur", egg_laying_date: "2026-08-01", egg_count: 10 },
  { female_name: "8 BESAR", male_name: "A35", status: "bertelur", egg_laying_date: "2026-07-01", egg_count: 11 },
  // Catatan baru yang tanggalnya belum diisi — penjebak "terakhir bertelur".
  { female_name: "A31", male_name: "A36", status: "bertelur", egg_count: 0 },
];

const cariUji = [
  ["A31", 3, "induk betina"],
  ["a31", 3, "huruf kecil"],
  ["A36", 4, "nama PEJANTAN juga dikenali"],
  ["rd besar", 1, "nama berspasi ekor"],
  ["8  besar", 1, "spasi ganda yang diketik orang"],
  ["Z99", 0, "tidak ada"],
  ["", 6, "kata kosong TIDAK menyaring"],
  ["   ", 6, "spasi saja TIDAK menyaring"],
];
for (const [kata, harap, kenapa] of cariUji) {
  const dapat = C.saringBreeding(BREED_UJI, kata).length;
  if (dapat !== harap) {
    temuan.push(`saringBreeding("${kata}"): dapat ${dapat}, seharusnya ${harap} — ${kenapa}`);
  }
}

/* ── Mencari per BULAN ─────────────────────────────────────────────── */

/*
 * Angka harapannya diambil dari BREED_UJI di atas, yang bentuknya meniru
 * data sungguhan: dua clutch A31 di bulan berbeda, satu catatan TANPA
 * tanggal, dan dua nama berantakan yang sebenarnya satu kura ("RD besar "
 * dan "8 BESAR" adalah dua kura berbeda, tapi ejaannya tidak rapi).
 */
const bulanUji = [
  ["2026-10", 1, 1, "Oktober: satu clutch A31"],
  ["2026-09", 1, 1, "September: satu clutch A31"],
  ["2026-04", 1, 1, "April: C24 yang sudah selesai TETAP terhitung"],
  ["2026-01", 0, 0, "bulan tanpa catatan"],
  ["", 6, 0, "bulan kosong TIDAK menyaring"],
];
for (const [kunci, harapClutch, harapInduk, kenapa] of bulanUji) {
  const clutch = C.saringBulan(BREED_UJI, kunci);
  if (clutch.length !== harapClutch) {
    temuan.push(`saringBulan("${kunci}"): dapat ${clutch.length} clutch, seharusnya ${harapClutch} — ${kenapa}`);
  }
  if (kunci) {
    const induk = C.kelompokkanPerInduk(clutch).length;
    if (induk !== harapInduk) {
      temuan.push(`saringBulan("${kunci}") -> kelompokkanPerInduk: dapat ${induk} induk, seharusnya ${harapInduk} — ${kenapa}`);
    }
  }
}

/*
 * Catatan tanpa `egg_laying_date` tidak boleh masuk bulan mana pun. Kalau ia
 * ikut terhitung, "September" akan menyebut satu induk yang tidak pernah
 * bertelur di September.
 */
const semuaBulan = C.daftarBulanBertelur(BREED_UJI);
const jumlahDiBulan = semuaBulan.reduce((t, b) => t + b.clutch, 0);
if (jumlahDiBulan !== BREED_UJI.filter((b) => b.egg_laying_date).length) {
  temuan.push(`daftarBulanBertelur: ${jumlahDiBulan} clutch terbagi ke bulan, seharusnya ${BREED_UJI.filter((b) => b.egg_laying_date).length} (catatan tanpa tanggal tidak punya bulan)`);
}
if (semuaBulan[0]?.kunci !== "2026-10") {
  temuan.push(`daftarBulanBertelur: bulan pertama "${semuaBulan[0]?.kunci}", seharusnya "2026-10" — terbaru dulu`);
}
if (semuaBulan.some((b) => b.clutch === 0)) {
  temuan.push("daftarBulanBertelur: ada bulan kosong di daftar pilihan — hanya bulan yang punya catatan yang boleh muncul");
}

/*
 * Bulan dipotong dari TEKS tanggalnya, bukan lewat new Date(). Tanggal 1
 * adalah pembuktinya: `new Date("2026-10-01")` di zona waktu barat Greenwich
 * jatuh ke 30 September.
 */
const kunciUji = [
  ["2026-10-01", "2026-10", "tanggal 1 — penjebak zona waktu"],
  ["2026-12-31", "2026-12", "tanggal terakhir tahun"],
  ["2026-09-04T00:00:00", "2026-09", "tanggal berjam"],
  ["", null, "kosong"],
  [null, null, "null"],
  ["bukan tanggal", null, "teks sembarang"],
];
for (const [nilai, harap, kenapa] of kunciUji) {
  const dapat = C.kunciBulan(nilai);
  if (dapat !== harap) {
    temuan.push(`kunciBulan(${JSON.stringify(nilai)}): dapat ${JSON.stringify(dapat)}, seharusnya ${JSON.stringify(harap)} — ${kenapa}`);
  }
}
if (C.labelBulan("2026-09") !== "September 2026") {
  temuan.push(`labelBulan("2026-09"): dapat "${C.labelBulan("2026-09")}", seharusnya "September 2026"`);
}

/* ── Hitung mundur menetas ─────────────────────────────────────────── */

/*
 * Clutch C23 12 Agt 2026 yang sungguhan: mulai 31 Okt, akhir 25 Nov. Hari
 * acuannya dipatok supaya jawabannya tidak berubah tiap penjaga dijalankan.
 */
const CLUTCH_MUNDUR = { status: "bertelur", estimated_hatch_start: "2026-10-31", estimated_hatch_end: "2026-11-25" };
const mundurUji = [
  [CLUTCH_MUNDUR, "2026-10-04", "menuju", 27, "masih jauh"],
  [CLUTCH_MUNDUR, "2026-10-24", "menuju", 7, "tujuh hari — batas merah"],
  [CLUTCH_MUNDUR, "2026-10-30", "menuju", 1, "besok"],
  [CLUTCH_MUNDUR, "2026-10-31", "masa", 25, "hari pertama jendela menetas"],
  [CLUTCH_MUNDUR, "2026-11-25", "masa", 0, "hari terakhir jendela — masih di DALAM"],
  [CLUTCH_MUNDUR, "2026-11-26", "lewat", 1, "sehari lewat"],
  [{ ...CLUTCH_MUNDUR, status: "selesai" }, "2026-11-26", "selesai", null, "sudah difinalisasi"],
  [{ ...CLUTCH_MUNDUR, status: "menetas" }, "2026-11-26", "menetas", null, "sudah menetas"],
  [{ ...CLUTCH_MUNDUR, status: "gagal" }, "2026-11-26", "gagal", null, "gagal"],
  // Cadangan `estimated_hatch_date` dipakai sebagai tanggal AKHIR.
  [{ status: "bertelur", estimated_hatch_start: "2026-10-31", estimated_hatch_date: "2026-11-25" }, "2026-11-10", "masa", 15, "akhir diambil dari estimated_hatch_date"],
];
for (const [clutch, hari, harapJenis, harapHari, kenapa] of mundurUji) {
  // Sengaja memakai jam SORE: inilah saat selisih UTC-vs-lokal mulai
  // menggeser jawaban kalau tanggalnya tidak diturunkan ke "hari" dulu.
  const m = M.hitungMundur(clutch, new Date(`${hari}T17:30:00`));
  if (!m) {
    temuan.push(`hitungMundur pada ${hari}: tidak menjawab apa-apa — ${kenapa}`);
    continue;
  }
  if (m.jenis !== harapJenis || m.hari !== harapHari) {
    temuan.push(`hitungMundur pada ${hari}: dapat ${m.jenis}/${m.hari}, seharusnya ${harapJenis}/${harapHari} — ${kenapa}`);
  }
}
// Tanpa satu pun tanggal perkiraan, TIDAK boleh menjawab angka.
if (M.hitungMundur({ status: "bertelur" }) !== null) {
  temuan.push("hitungMundur tanpa tanggal perkiraan: menjawab angka — seharusnya diam");
}
if (M.hitungMundur(null) !== null) {
  temuan.push("hitungMundur(null): menjawab angka — seharusnya diam");
}

// Dikelompokkan per INDUK BETINA, terbanyak di atas.
const kel = C.kelompokkanPerInduk(C.saringBreeding(BREED_UJI, "A36"));
if (kel.length !== 2 || kel[0].nama !== "A31" || kel[0].clutch.length !== 3) {
  temuan.push(`kelompokkanPerInduk: mencari pejantan A36 seharusnya memberi 2 induk dengan A31 (3 clutch) di atas, dapat ${JSON.stringify(kel.map((k) => [k.nama, k.clutch.length]))}`);
}
// Nama yang ditampilkan harus nama asli, bukan versi yang sudah dirapikan.
const kelRd = C.kelompokkanPerInduk(C.saringBreeding(BREED_UJI, "rd besar"));
if (kelRd[0]?.nama !== "RD besar") {
  temuan.push(`kelompokkanPerInduk: nama tampil seharusnya "RD besar", dapat "${kelRd[0]?.nama}"`);
}

/*
 * Clutch tanpa tanggal tidak boleh ikut menentukan "terakhir bertelur".
 * Kalau ikut, `new Date(undefined)` atau string kosong akan menjadikan
 * terakhir bertelur melompat ke 1970 dan "hari lalu" menjadi puluhan ribu.
 */
const akhirA31 = C.terakhirBertelur(
  BREED_UJI.filter((b) => b.female_name === "A31"),
  new Date("2026-10-02"),
);
if (akhirA31.tanggal !== "2026-10-01" || akhirA31.hariLalu !== 1) {
  temuan.push(`terakhirBertelur: seharusnya 2026-10-01 / 1 hari lalu, dapat ${akhirA31.tanggal} / ${akhirA31.hariLalu}`);
}
if (C.terakhirBertelur([]).tanggal !== null) {
  temuan.push("terakhirBertelur: daftar kosong seharusnya memberi null");
}

/* ── 8. Resep nonaktif tidak boleh bisa diracik ────────────────────── */

/*
 * Arsip "DUTA REPRO v4" sengaja disimpan di aplikasi supaya angka resep lama
 * tidak hilang. Namanya berbunyi JANGAN DIRACIK — tetapi nama menunggu
 * dibaca, sedangkan tombol dijalankan. Menekan "Buat Pelet" pada arsip itu
 * memotong 7 kg kalsium, 3,15 kg tepung kedelai, maltodextrin, dextrose dan
 * Fermipan, lalu menghasilkan batch yang sudah ditinggalkan v5.
 *
 * Perhatikan kasus `undefined`: resep yang dibuat sebelum kolom is_active ada
 * tidak punya nilainya. Memakai `=== true` akan mematikan tombol meracik pada
 * resep yang sah. Itu kesalahan yang arahnya berlawanan dan sama buruknya —
 * racikan yang memang perlu dibuat jadi tidak bisa dibuat.
 */
const racikUji = [
  [{ name: "DUTA REPRO v5", is_active: true }, true, "resep aktif"],
  [{ name: "ARSIP v4", is_active: false }, false, "arsip nonaktif"],
  [{ name: "DUTA FEMALE PLUS", is_active: false }, false, "resep lama yang dimatikan"],
  [{ name: "resep lama tanpa kolom" }, true, "is_active undefined — tetap boleh"],
  [null, false, "tanpa resep sama sekali"],
];
for (const [resep, harap, kenapa] of racikUji) {
  if (R.bolehDiracik(resep) !== harap) {
    temuan.push(`bolehDiracik(${kenapa}): menjawab ${!harap}, seharusnya ${harap}`);
  }
}
/*
 * Dan TOMBOLNYA sendiri yang harus dijaga, bukan sekadar berkasnya.
 *
 * Pemeriksaan pertama di sini cuma mencari kata "bolehDiracik(r)" di mana pun
 * dalam berkas. Itu lolos walaupun gerbang tombolnya sudah dilepas, karena
 * lencana "nonaktif" di kartu yang sama juga memakai kata itu. Diuji dengan
 * melepas gerbangnya: penjaganya tetap hijau. Jadi yang dicocokkan sekarang
 * adalah gerbang tombol Buat Pelet itu sendiri.
 */
const layarResep = readFileSync("src/components/stok/StokResepTab.jsx", "utf8");
if (!layarResep.includes("canEdit && bolehDiracik(r)")) {
  temuan.push("Tombol Buat Pelet di StokResepTab tidak lagi dijaga bolehDiracik() — resep nonaktif bisa diracik dan memotong stok");
}

/* ── 9. Tray telur: satu clutch boleh memakai lebih dari satu ──────── */

/*
 * Kolom `tray_number` menyimpan SATU angka. Pada data 2 Okt 2026 ada clutch
 * 28 butir, 25 butir, dan dua clutch 23 butir — tidak muat di satu tray.
 *
 * Yang paling mudah salah di sini bukan penguraiannya, melainkan URUTAN
 * SUMBERNYA: kalau `tray_number` dibaca lebih dulu, clutch yang baru diisi
 * dua tray akan terbaca satu tray saja selama kolom lamanya masih terisi —
 * dan kolom lamanya MEMANG masih diisi, dengan tray pertama, supaya layar
 * lama tidak kosong. Jadi salah urutan di sini tidak akan terlihat sebagai
 * error; ia hanya diam-diam menghilangkan tray kedua.
 */
const trayUji = [
  [{ tray_numbers: [2, 1], tray_number: 2 }, [1, 2], "tray_numbers menang atas tray_number, dan diurutkan"],
  [{ tray_number: 3 }, [3], "catatan lama: jatuh ke tray_number"],
  [{ tray_numbers: [], tray_number: 4 }, [4], "tray_numbers kosong: jatuh ke tray_number"],
  [{ tray_numbers: [5, 5, 5] }, [5], "kembar dibuang"],
  [{ tray_numbers: [1, 0, -2, null] }, [1], "nol, minus, dan kosong dibuang"],
  [{}, [], "tanpa tray sama sekali"],
  [null, [], "tanpa catatan sama sekali"],
];
for (const [b, harap, kenapa] of trayUji) {
  const dapat = T.daftarTray(b);
  if (JSON.stringify(dapat) !== JSON.stringify(harap)) {
    temuan.push(`daftarTray (${kenapa}): dapat ${JSON.stringify(dapat)}, seharusnya ${JSON.stringify(harap)}`);
  }
}

// Ketikan orang di lapangan — pemisah apa pun yang ada di kepalanya.
for (const [teks, harap] of [
  ["1, 2", [1, 2]], ["1,2", [1, 2]], ["1 2", [1, 2]], ["1;2", [1, 2]],
  ["Tray 1 dan 2", [1, 2]], ["2, 1", [1, 2]], ["", []], ["   ", []], ["abc", []],
]) {
  const dapat = T.uraikanTray(teks);
  if (JSON.stringify(dapat) !== JSON.stringify(harap)) {
    temuan.push(`uraikanTray("${teks}"): dapat ${JSON.stringify(dapat)}, seharusnya ${JSON.stringify(harap)}`);
  }
}

if (T.teksTray({ tray_numbers: [1, 2] }) !== "Baki 1, 2") temuan.push("teksTray: dua tray salah tulis");
if (T.teksTray({}) !== "") temuan.push("teksTray: tanpa tray seharusnya kosong");

/*
 * Bentrok tray. Tray adalah satu-satunya hal yang membedakan telur induk A
 * dari induk B setelah keduanya masuk inkubator yang sama; dua clutch di satu
 * tray berarti saat menetas tidak ada lagi cara tahu anak itu anak siapa.
 */
const clutchUji = [
  { id: "a", female_name: "A31", tray_numbers: [1, 2] },
  { id: "b", female_name: "C23", tray_numbers: [2, 3] },
  { id: "c", female_name: "A47", tray_numbers: [4] },
];
const bentrok = T.trayBentrok(clutchUji);
if (bentrok.length !== 1 || bentrok[0].tray !== 2 || bentrok[0].clutch.length !== 2) {
  temuan.push(`trayBentrok: seharusnya hanya tray 2 yang bentrok antara 2 clutch, dapat ${JSON.stringify(bentrok.map((x) => [x.tray, x.clutch.length]))}`);
}
// Saat mengedit clutch itu sendiri, traynya sendiri tidak boleh dihitung bentrok.
if (T.trayTerpakai(clutchUji, { kecuali: "a" }).has(1)) {
  temuan.push("trayTerpakai: clutch yang sedang diedit masih dihitung memakai traynya sendiri");
}

// Keadaan NYATA 2 Okt 2026 — 208 telur, hanya 41 yang induknya pasti.
const CLUTCH_NYATA = [
  { id: "1", female_name: "C23", egg_count: 22, status: "bertelur" },
  { id: "2", female_name: "A31", egg_count: 23, status: "bertelur" },
  { id: "3", female_name: "A46", egg_count: 22, status: "bertelur" },
  { id: "4", female_name: "A47", egg_count: 25, status: "bertelur" },
  { id: "5", female_name: "C23", egg_count: 23, status: "bertelur", tray_number: 8 },
  { id: "6", female_name: "C22", egg_count: 17, status: "bertelur", tray_number: 8 },
  { id: "7", female_name: "A48", egg_count: 13, status: "bertelur", tray_number: 7 },
  { id: "8", female_name: "B108", egg_count: 13, status: "bertelur" },
  { id: "9", female_name: "A31", egg_count: 22, status: "bertelur", tray_numbers: [] },
  { id: "10", female_name: "C23", egg_count: 28, status: "bertelur", tray_number: 3 },
  // Clutch yang SUDAH SELESAI tidak boleh ikut diperingatkan lagi.
  { id: "x", female_name: "C24", egg_count: 24, status: "selesai" },
];
const tanpa = T.clutchTanpaTray(CLUTCH_NYATA);
if (tanpa.length !== 6) {
  temuan.push(`clutchTanpaTray: dapat ${tanpa.length} clutch, seharusnya 6 (clutch selesai tidak ikut)`);
}
if (tanpa.reduce((s, b) => s + b.egg_count, 0) !== 127) {
  temuan.push(`clutchTanpaTray: jumlah butirnya ${tanpa.reduce((s, b) => s + b.egg_count, 0)}, seharusnya 127`);
}
if (tanpa.some((b) => b.status === "selesai")) {
  temuan.push("clutchTanpaTray: clutch yang sudah selesai ikut diperingatkan");
}
const bAktif = T.bentrokTrayAktif(CLUTCH_NYATA);
if (bAktif.length !== 1 || bAktif[0].tray !== 8) {
  temuan.push(`bentrokTrayAktif: seharusnya hanya tray 8, dapat ${JSON.stringify(bAktif.map((x) => x.tray))}`);
}
// Semua beres -> kedua daftar harus kosong, supaya kartunya diam.
const beres = [{ id: "a", status: "bertelur", tray_numbers: [1] }, { id: "b", status: "bertelur", tray_numbers: [2] }];
if (T.clutchTanpaTray(beres).length !== 0 || T.bentrokTrayAktif(beres).length !== 0) {
  temuan.push("tray: keadaan yang sudah beres masih memunculkan peringatan");
}

/*
  BAKI DIBANDINGKAN PER INKUBATOR — 23 Nov 2026.

  Keadaan NYATA hari itu: Inkubator 1 memakai baki 3, 7, 8, 9, 32 dan
  Showcase 2pintu memakai baki 5, 6, 8, 9, 10, 11, 12. Baki 8 dan 9 ada di
  DUA lemari sekaligus — baki fisiknya berbeda, nomornya kebetulan sama
  karena tiap lemari dinomori dari satu.

  Pemeriksaan satu-kebun menuduh keduanya bentrok. Peringatan palsu lebih
  berbahaya daripada tidak ada peringatan: begitu orang terbiasa melihat
  "Baki 9 sudah dipakai" pada pengisian yang benar, peringatan yang ASLI —
  dua clutch di satu baki di lemari yang SAMA — ikut diabaikan. Itu
  bentrokan yang menghapus silsilah.
*/
const DUA_LEMARI = [
  { id: "i1-c23", female_name: "C23", incubator_name: "Inkubator 1", tray_numbers: [9], status: "bertelur" },
  { id: "sc-b31", female_name: "B31", incubator_name: "Showcase 2pintu", tray_numbers: [9], status: "bertelur" },
  { id: "i1-c22", female_name: "C22", incubator_name: "Inkubator 1", tray_number: 8, status: "bertelur" },
  { id: "sc-b82", female_name: "B82", incubator_name: "Showcase 2pintu", tray_numbers: [8], status: "bertelur" },
  // Baki 11 HANYA ada di Showcase. Tanpa baris ini, uji merah di bawah lolos
  // palsu: kalau saringan lemarinya dibuang, baki 9 dan 8 tetap "terpakai"
  // di Inkubator 1 karena lemari itu memang memakai keduanya.
  { id: "sc-c23", female_name: "C23", incubator_name: "Showcase 2pintu", tray_numbers: [11], status: "bertelur" },
];
if (T.trayBentrok(DUA_LEMARI).length !== 0) {
  temuan.push(`trayBentrok: baki bernomor sama di lemari BERBEDA dituduh bentrok (${JSON.stringify(T.trayBentrok(DUA_LEMARI).map((x) => [x.inkubator, x.tray]))})`);
}
if (T.bentrokTrayAktif(DUA_LEMARI).length !== 0) {
  temuan.push("bentrokTrayAktif: baki bernomor sama di lemari berbeda dituduh bentrok");
}

// Bentrok yang ASLI — satu lemari, satu baki, dua clutch — tetap tertangkap.
const SATU_LEMARI = [
  { id: "a", female_name: "C23", incubator_name: "Inkubator 1", tray_numbers: [9], status: "bertelur" },
  { id: "b", female_name: "C22", incubator_name: "Inkubator 1", tray_number: 9, status: "bertelur" },
];
const bSatu = T.trayBentrok(SATU_LEMARI);
if (bSatu.length !== 1 || bSatu[0].tray !== 9 || bSatu[0].clutch.length !== 2 || bSatu[0].inkubator !== "Inkubator 1") {
  temuan.push(`trayBentrok: bentrok sungguhan di satu lemari tidak tertangkap (${JSON.stringify(bSatu.map((x) => [x.inkubator, x.tray, x.clutch.length]))})`);
}

// Nama lemari dinormalkan: data sungguhan memuat "Inkubator  kecil " dengan
// spasi ganda dan spasi di ujung. Dua tulisan itu lemari yang SAMA.
const EJAAN = [
  { id: "a", incubator_name: "Inkubator  kecil ", tray_numbers: [13], status: "bertelur" },
  { id: "b", incubator_name: "inkubator kecil", tray_numbers: [13], status: "bertelur" },
];
if (T.trayBentrok(EJAAN).length !== 1) {
  temuan.push("trayBentrok: dua ejaan nama lemari yang sama tidak dianggap satu lemari");
}

// incubator_id menang atas nama — nama boleh diganti, idnya tidak.
const LEWAT_ID = [
  { id: "a", incubator_id: "inc1", incubator_name: "Inkubator 1", tray_numbers: [4], status: "bertelur" },
  { id: "b", incubator_id: "inc1", incubator_name: "Inkubator Satu", tray_numbers: [4], status: "bertelur" },
];
if (T.trayBentrok(LEWAT_ID).length !== 1) {
  temuan.push("trayBentrok: dua clutch dengan incubator_id sama tidak dianggap satu lemari");
}

// trayTerpakai hanya melihat lemari yang sedang diisi.
const terpakaiI1 = T.trayTerpakai(DUA_LEMARI, { inkubator: { incubator_name: "Inkubator 1" } });
if (terpakaiI1.has(11)) {
  temuan.push("trayTerpakai: baki milik lemari lain ikut dihitung terpakai");
}
if (!terpakaiI1.has(9) || !terpakaiI1.has(8)) {
  temuan.push("trayTerpakai: baki yang benar-benar terpakai di lemari itu tidak terbaca");
}
// Yang ditunjuk untuk baki 9 harus clutch Inkubator 1, bukan yang di Showcase.
if (terpakaiI1.get(9)?.id !== "i1-c23") {
  temuan.push(`trayTerpakai: baki 9 ditunjuk ke clutch lemari lain (${terpakaiI1.get(9)?.id})`);
}
const terpakaiSC = T.trayTerpakai(DUA_LEMARI, {
  kecuali: "sc-b31",
  inkubator: { incubator_name: "Showcase 2pintu" },
});
if (terpakaiSC.has(9)) {
  temuan.push("trayTerpakai: clutch yang sedang diedit masih dihitung memakai bakinya sendiri");
}

const trayLemariUji = 9;

/* ── 10. Setelan alarm inkubator: target harus di DALAM pitanya ────── */

/*
 * Setelan nyata kedua inkubator pada 2 Okt 2026: target 31 °C, alarm bawah
 * 31, alarm atas 32. Terlihat benar di layar. Dijalankan satu per satu:
 *
 *   30,8 -> suhu_rendah   (0,2 di bawah target sudah alarm)
 *   31,9 -> normal        (0,9 di atas target masih diam)
 *
 * Toleransinya −0,0 ke bawah dan +1,0 ke atas. Salah dua arah sekaligus:
 * alarm palsu yang membuat alarmnya berhenti dipercaya, DAN diam saat suhu
 * benar-benar naik. Dua pembacaan yang pernah ada keduanya tepat 31,0 —
 * persis di tepi itu, dan tidak ada yang menyadarinya.
 */
const INC_NYATA = { temp_setting: 31, temp_min_alarm: 31, temp_max_alarm: 32,
                humidity_setting: 80, humidity_min_alarm: 70, humidity_max_alarm: 90 };
const mAmbang = I.periksaAmbang(INC_NYATA);
if (!mAmbang.some((m) => m.jenis === "target_di_tepi_bawah")) {
  temuan.push("periksaAmbang: setelan nyata (target 31, alarm bawah 31) tidak terdeteksi bermasalah");
}
if (mAmbang.length !== 1) {
  temuan.push(`periksaAmbang: setelan nyata seharusnya memberi TEPAT 1 masalah (suhu saja; kelembapan 80 di antara 70-90 sudah benar), dapat ${mAmbang.length}`);
}

const ambangUji = [
  [{ temp_setting: 31, temp_min_alarm: 30.5, temp_max_alarm: 31.5 }, 0, "target di tengah pita — benar"],
  [{ temp_setting: 31, temp_min_alarm: 31, temp_max_alarm: 32 }, 1, "target duduk di tepi bawah"],
  [{ temp_setting: 32, temp_min_alarm: 31, temp_max_alarm: 32 }, 1, "target duduk di tepi atas"],
  [{ temp_setting: 31, temp_min_alarm: 32, temp_max_alarm: 31 }, 3, "pita terbalik — bawah > atas"],
  [{ temp_setting: 31 }, 0, "tanpa ambang sama sekali: diam, bukan menuduh"],
  [{}, 0, "record kosong"],
  [null, 0, "tanpa inkubator"],
];
for (const [inc, harap, kenapa] of ambangUji) {
  const dapat = I.periksaAmbang(inc).length;
  if (dapat !== harap) {
    temuan.push(`periksaAmbang (${kenapa}): dapat ${dapat} masalah, seharusnya ${harap}`);
  }
}

/*
 * Isi inkubator dihitung dari CLUTCH-nya, bukan dari kolom current_eggs.
 * Kolom itu hanya berubah saat ada yang menekan sinkron: pada 2 Okt 2026 ia
 * berbunyi 72 sementara clutch yang menunjuk inkubator itu berisi 208 butir —
 * angka Juni yang sudah empat bulan tidak benar.
 */
const incNyata = { id: "inc1", name: "Inkubator  kecil ", capacity_eggs: 192, current_eggs: 72 };
const isi = I.isiInkubator(incNyata, CLUTCH_NYATA.map((b) => ({ ...b, incubator_id: "inc1" })));
if (isi.telur !== 208) {
  temuan.push(`isiInkubator: menghitung ${isi.telur} butir dari clutch, seharusnya 208 — clutch yang sudah SELESAI tidak boleh ikut mengisi inkubator`);
}
if (isi.tercatat !== 72 || !isi.melencengDariCatatan) {
  temuan.push("isiInkubator: selisih terhadap current_eggs tidak terdeteksi");
}

/*
 * Satu aturan alarm untuk semua layar.
 *
 * Sampai 02-10-2026 beranda KIPER memakai ambang `28..33` yang ditulis mati —
 * paling longgar dari tiga penilaian yang ada — sementara komentarnya sendiri
 * berbunyi "29-31". Orang yang membaca alat ukurnya tiap hari justru yang
 * paling kecil kemungkinannya diberi tahu.
 */
const INC30 = { temp_setting: 30, temp_min_alarm: 29, temp_max_alarm: 31,
                humidity_setting: 80, humidity_min_alarm: 70, humidity_max_alarm: 90 };
const alarmUji = [
  [30, 80, "normal", "tepat target"],
  [29, 80, "normal", "tepat di batas bawah — belum alarm"],
  [31, 80, "normal", "tepat di batas atas — belum alarm"],
  [28.9, 80, "suhu_rendah", "di bawah batas"],
  [31.1, 80, "suhu_tinggi", "di atas batas"],
  [32.5, 80, "suhu_tinggi", "angka yang DULU berwarna hijau di beranda kiper"],
  [30, 69, "humidity_rendah", "kelembapan di bawah batas"],
  [30, 91, "humidity_tinggi", "kelembapan di atas batas"],
];
for (const [t, h, harap, kenapa] of alarmUji) {
  const dapat = I.jenisAlarm(t, h, INC30);
  if (dapat !== harap) {
    temuan.push(`jenisAlarm(${t}, ${h}) [${kenapa}]: dapat "${dapat}", seharusnya "${harap}"`);
  }
}
// Setelan baru pemiliknya harus LOLOS pemeriksaan ambang.
if (I.periksaAmbang(INC30).length !== 0) {
  temuan.push(`periksaAmbang: setelan baru (target 30, pita 29-31) seharusnya bersih, dapat ${JSON.stringify(I.periksaAmbang(INC30))}`);
}
/*
 * Kolom pembacaan. Widget kiper membaca `temperature`/`humidity`; skemanya
 * `temperature_actual`/`humidity_actual`. Selalu undefined, jadi widgetnya
 * tidak pernah bisa menampilkan satu pun pembacaan — tanpa error.
 */
const ap = I.angkaPembacaan({ temperature_actual: 30.5, humidity_actual: 82 });
if (ap.suhu !== 30.5 || ap.kelembapan !== 82) {
  temuan.push(`angkaPembacaan: dapat ${JSON.stringify(ap)}, seharusnya { suhu: 30.5, kelembapan: 82 }`);
}
if (I.angkaPembacaan({ temperature: 30.5 }).suhu !== null) {
  temuan.push("angkaPembacaan: kolom lama `temperature` seharusnya TIDAK dibaca — kolomnya tidak ada di skema");
}

/* ── Target tahunan: kemajuan SELALU dibandingkan dengan waktu ─────────────
 *
 * Bilah kemajuan yang hanya menghitung `capai / target` menyesatkan dengan
 * cara yang halus. Omzet 2026 ada di 21% pada 11 Oktober; seperlima bilah
 * terbaca seperti "baru mulai", padahal 78% tahunnya sudah lewat.
 *
 * Yang diuji di sini karena itu bukan persentasenya saja, melainkan
 * perbandingannya dengan waktu — dan hitungan "perlu berapa per hari", yang
 * merupakan satu-satunya angka di panel itu yang bisa dikerjakan orang.
 */
const TGT = await import(`file://${join(dir, "target.cjs")}`).then((m) => m.default || m);
const GOAL = { year: 2026, egg_production_target: 500, revenue_target: 300000000 };
const hari = (t) => new Date(`${t}T00:00:00Z`);

const targetUji = [
  // [nama, telur, omzet, tanggal, harap]
  ["angka nyata 11 Okt 2026", 343, 61821248, "2026-10-11",
    { persenWaktu: 78, sisaHari: 81, telurPersen: 69, telurStatus: "waspada", omzetPersen: 21, omzetStatus: "tertinggal" }],
  // Tepat di laju: separuh target pada separuh tahun = aman, bukan "baru separuh".
  ["tepat di laju", 250, 150000000, "2026-07-02",
    { persenWaktu: 50, telurPersen: 50, telurStatus: "aman", omzetPersen: 50, omzetStatus: "aman" }],
  // Awal tahun: nol pada 1 Januari belum tertinggal apa pun.
  ["hari pertama", 0, 0, "2026-01-01",
    { persenWaktu: 0, telurStatus: "aman", omzetStatus: "aman" }],
  // Hari terakhir: waktunya 100%, jadi yang belum selesai memang tertinggal.
  ["hari terakhir", 500, 0, "2026-12-31",
    { persenWaktu: 100, sisaHari: 0, telurStatus: "aman", omzetStatus: "tertinggal" }],
];

for (const [nama, telur, omzet, tgl, harap] of targetUji) {
  const k = TGT.kemajuanTarget({ goal: GOAL, telur, omzet, hariIni: hari(tgl) });
  if (!k) { temuan.push(`target ${nama}: tidak menghasilkan apa-apa`); continue; }
  for (const [kunci, nilai] of Object.entries(harap)) {
    const dapat =
      kunci === "persenWaktu" ? k.persenWaktu :
      kunci === "sisaHari" ? k.sisaHari :
      kunci === "telurPersen" ? k.telur.persen :
      kunci === "telurStatus" ? k.telur.status :
      kunci === "omzetPersen" ? k.omzet.persen : k.omzet.status;
    if (dapat !== nilai) temuan.push(`target ${nama}: ${kunci} = ${dapat}, bukan ${nilai}`);
  }
}

/*
  ── HARGA SUPPLIER: kalimat dari screenshot jadi angka per kilogram ────────

  Harga lead masuk sebagai kalimat yang ditulis penjual, bukan angka. Yang
  diuji di sini keempat bentuk yang BENAR-BENAR ada di tujuh lead pertama
  (17 Okt 2026), ditambah dua jebakan:

  · "nego" dan "Obral" tidak boleh terbaca sebagai NOL. Kalau terbaca nol,
    penjual yang tidak menyebut harga akan selalu menang sebagai termurah —
    peringkat yang tegas dan salah.
  · Satuan yang tidak bisa ditimbang ("ikat") tidak boleh ditebak beratnya.
*/
const HS = await import(`file://${join(dir, "harga.cjs")}`).then((m) => m.default || m);
const hargaUji = [
  // [teks, harga terendah per kg yang diharapkan, berapa penawaran terbaca]
  ["10.000/3kg, 8.000/3kg, 6.000/3kg, 5.000/2kg", 2000, 4],
  ["4rb per kg", 4000, 1],
  ["15k/kg", 15000, 1],
  ["1,5jt/kg", 1500000, 1],
  ["nego", null, 1],
  ["Obral", null, 1],
  ["", null, 0],
  ["5.000/ikat", null, 1],
  ["10.000/ons", 100000, 1],
];
for (const [teks, harap, jml] of hargaUji) {
  const dapat = HS.hargaTerendahPerKg(teks);
  if (dapat !== harap) temuan.push(`harga supplier ${JSON.stringify(teks)}: terendah ${dapat}, seharusnya ${harap}`);
  const n = HS.bacaHarga(teks).length;
  if (n !== jml) temuan.push(`harga supplier ${JSON.stringify(teks)}: ${n} penawaran terbaca, seharusnya ${jml}`);
}
/* Titik SELALU pemisah ribuan: "10.000" sepuluh ribu, bukan sepuluh. */
if (HS.bacaAngka("10.000") !== 10000) temuan.push(`harga supplier: "10.000" terbaca ${HS.bacaAngka("10.000")}, seharusnya 10000`);
if (HS.bacaAngka("1,5") !== 1.5) temuan.push(`harga supplier: "1,5" terbaca ${HS.bacaAngka("1,5")}, seharusnya 1.5`);
/* Yang tidak bisa dibanding tetap DILAPORKAN, bukan dibuang diam-diam. */
const nego = HS.bacaHarga("nego")[0];
if (nego.bisaDibanding !== false || !nego.sebab) temuan.push("harga supplier: 'nego' tidak menyebutkan sebab tidak bisa dibanding");

const barangUji = [
  ["Sayur (tomat, jagung manis, terong, gondes)", 4],
  ["sayur (kyuri, zucchini, kabocca, kentang, dll)", 4],   // "dll" dibuang
  // "A atau B" = satu barang dua nama, bukan dua barang.
  ["Waluh atau labu kuning", 1],
  ["tomat dan terong", 2],
  ["Semangka", 1],
  ["", 0],
];
for (const [teks, harap] of barangUji) {
  const n = HS.bacaBarang(teks).length;
  if (n !== harap) temuan.push(`barang supplier ${JSON.stringify(teks)}: ${n} nama, seharusnya ${harap}`);
}

/*
  ── NAMA MIRIP: salah ketik yang melahirkan stok tandingan ─────────────────

  18 Okt 2026, stok pakan punya dua baris rumput: "Rumput" 658,97 kg dan
  "Reumput" 30 kg. Keduanya dicatat Angsolo pada hari yang sama, berselang
  detik — ia mengetik nama pakan di Pakan Harian, tidak ada yang cocok
  persis, dan formulir itu membuat baris FeedStock baru tanpa bertanya.

  Yang dijaga di sini adalah hal yang SUDAH membuat saya salah sekali:
  kemiripan() di miripTugas.js terlihat seperti alat yang tepat dan ternyata
  kebalikannya. Diuji terhadap pasangan yang sebenarnya:

      kemiripan("Reumput", "Rumput")  = 0,00   typo-nya LOLOS
      kemiripan("Melon", "Melon BS")  = 1,00   barang SAH diblokir

  Ia membandingkan KATA, bukan huruf. Jadi kedua kasus itu diuji di sini
  secara tegas — supaya tidak ada yang "menyederhanakan" berkas ini dengan
  memanggil kemiripan() dan memblokir pencatatan pakan harian yang benar.
*/
const NM = await import(`file://${join(dir, "namamirip.cjs")}`).then((m) => m.default || m);
const CK = await import(`file://${join(dir, "clutchkembar.cjs")}`).then((m) => m.default || m);

/* Keempat belas nama pakan yang BENAR-BENAR ada, 18 Okt 2026. */
const PAKAN_NYATA = [
  "Reumput", "Melon", "Melon BS", "Rumput", "Pakan Lainnya", "Labu ",
  "Pelet Reptil", "Hay / Jerami Kering", "Kaktus / Opuntia", "Wortel",
  "Labu Siam", "Daun Pepaya", "Rumput Gajah / Sudan", "Mentimun",
];

const namaMiripUji = [
  // [nama yang diketik, kembaran yang diharapkan atau null, keterangan]
  ["Reumput", "Rumput", "typo nyata yang sudah terjadi"],
  ["Wortle", "Wortel", "huruf tertukar"],
  ["Mentimum", "Mentimun", "huruf terakhir salah"],
  ["Melon BT", "Melon BS", "satu huruf pada mutu"],
  // Yang TIDAK boleh dituduh:
  ["Melon BS", null, "nama yang memang sudah ada persis"],
  ["Kangkung", null, "pakan baru yang sah"],
  ["Rumput Odot", null, "perincian dari Rumput, bukan typo"],
  ["Melon BS Grade A", null, "perincian lebih jauh"],
  ["Sawi Hijau", null, "pakan baru yang sah"],
  /*
    Dua kasus yang DITEMUKAN lewat uji merah, bukan dipikirkan di muka.

    Tanpa keduanya, melepas pengecualian perincian dan melonggarkan ambang
    jarak sampai 4 sama-sama tidak menjatuhkan satu uji pun:

    · "Rumput A" — penjaga panjang (selisih > 2) sudah menangkap semua
      perincian panjang seperti "Melon BS" dan "Rumput Odot", jadi
      perincianDari() hanya benar-benar menentukan pada akhiran PENDEK.
      Di situlah ia harus diuji, bukan pada pasangan yang lolos duluan.
    · "Melati" — berjarak 3 huruf dari "Melon" dengan panjang hampir sama.
      Pada ambang 2 ia lolos (benar: bunga, bukan salah ketik melon); pada
      ambang 4 ia dituduh. Satu-satunya kasus di daftar ini yang memisahkan
      kedua ambang itu.
  */
  ["Rumput A", null, "akhiran mutu pendek, bukan salah ketik"],
  ["Melati", null, "jarak 3 dari Melon — terlalu jauh untuk salah ketik"],
];
for (const [ketik, harap, ket] of namaMiripUji) {
  const dapat = NM.namaKembar(ketik, PAKAN_NYATA);
  if (dapat !== harap) {
    temuan.push(`nama mirip ${JSON.stringify(ketik)} (${ket}): dapat ${JSON.stringify(dapat)}, seharusnya ${JSON.stringify(harap)}`);
  }
}

/* Tidak satu pun dari 14 nama nyata boleh menuduh yang lain, KECUALI
   pasangan Reumput/Rumput yang memang kembar. */
{
  const tuduhan = [];
  for (const n of PAKAN_NYATA) {
    const k = NM.namaKembar(n, PAKAN_NYATA.filter((x) => x !== n));
    if (k) tuduhan.push(`${n}~${k}`);
  }
  if (tuduhan.length !== 2) {
    temuan.push(`nama mirip: ${tuduhan.length} tuduhan di antara nama nyata (${tuduhan.join(", ")}), seharusnya 2 (Reumput/Rumput dua arah)`);
  }
}

/* Jarak hurufnya sendiri, supaya kesalahan di sini terbaca langsung. */
if (NM.jarakHuruf("Reumput", "Rumput") !== 1) temuan.push(`nama mirip: jarak Reumput-Rumput ${NM.jarakHuruf("Reumput", "Rumput")}, seharusnya 1`);
if (NM.jarakHuruf("abc", "abc") !== 0) temuan.push("nama mirip: jarak nama identik bukan 0");
/* Perincian dikenali dari batas KATA, bukan potongan huruf. */
if (!NM.perincianDari("Melon", "Melon BS")) temuan.push("nama mirip: 'Melon BS' tidak dikenali sebagai perincian 'Melon'");
if (NM.perincianDari("Rum", "Rumput")) temuan.push("nama mirip: potongan kata 'Rum' dianggap perincian 'Rumput'");

/*
  ── Clutch kembar: satu pasangan, satu tanggal, satu catatan ───────────

  8 Nov 2026 pemiliknya melihat clutch yang sama tercatat dua kali di
  Rencana Kawin. Benar: penjaga mencatat pagi, pemiliknya mencatat clutch
  yang sama beberapa jam kemudian, dan tidak ada satu pun layar yang
  memberi tahu catatannya sudah ada. 35 telur terhitung dua kali.

  Data di bawah ini SUNGGUHAN — keempat baris pertamanya apa adanya dari
  kebun ini, termasuk jam dan siapa yang mencatat.
*/
let clutchKembarUji = 0;
{
  const NYATA_KEMBAR = [
    { id: "a1", male_id: "A27i", female_id: "C9i", male_name: "A27", female_name: "C9",
      egg_count: 14, egg_laying_date: "2026-11-08", created_date: "2026-11-08T12:55:16", created_by: "wnsuryanto@gmail.com" },
    { id: "a2", male_id: "A27i", female_id: "C9i", male_name: "A27", female_name: "C9",
      egg_count: 14, egg_laying_date: "2026-11-08", created_date: "2026-11-08T08:43:09", created_by: "hanifakbar1110@gmail.com" },
    { id: "b1", male_id: "A40i", female_id: "C23i", male_name: "A40", female_name: "C23",
      egg_count: 21, egg_laying_date: "2026-11-01", created_date: "2026-11-01T09:37:43", created_by: "wnsuryanto@gmail.com" },
    { id: "b2", male_id: "A40i", female_id: "C23i", male_name: "A40", female_name: "C23",
      egg_count: 21, egg_laying_date: "2026-11-01", created_date: "2026-11-01T08:53:42", created_by: "hanifakbar1110@gmail.com" },
    { id: "c1", male_id: "A43i", female_id: "B108i", male_name: "A43", female_name: "B108",
      egg_count: 15, egg_laying_date: "2026-10-23", created_date: "2026-10-23T09:33:40" },
    { id: "c2", male_id: "A43i", female_id: "B108i", male_name: "A43", female_name: "B108",
      egg_count: 13, egg_laying_date: "2026-09-30", created_date: "2026-09-30T07:47:40" },
  ];

  const uji = [
    ["pasangan + tanggal sama -> ketemu yang sudah ada",
     { male_id: "A27i", female_id: "C9i", egg_laying_date: "2026-11-08" }, "", "a1"],
    ["pasangan sama, tanggal beda -> bukan kembaran",
     { male_id: "A43i", female_id: "B108i", egg_laying_date: "2026-10-23" }, "c1", null],
    ["induk yang sama bertelur di bulan lain -> bukan kembaran",
     { male_id: "A43i", female_id: "B108i", egg_laying_date: "2026-11-20" }, "", null],
    ["betina beda, tanggal sama -> bukan kembaran",
     { male_id: "A27i", female_id: "B108i", egg_laying_date: "2026-11-08" }, "", null],
    ["yang sedang disunting bukan kembarannya sendiri",
     { male_id: "A40i", female_id: "C23i", egg_laying_date: "2026-11-01" }, "b1", "b2"],
    ["tanpa tanggal bertelur -> tidak menuduh apa pun",
     { male_id: "A27i", female_id: "C9i", egg_laying_date: "" }, "", null],
    ["induk belum terdaftar, dicocokkan dengan namanya",
     { male_name: "A27", female_name: "C9", egg_laying_date: "2026-11-08" }, "", null],
    ["tanggal bertanda waktu tetap dibaca harinya",
     { male_id: "A27i", female_id: "C9i", egg_laying_date: "2026-11-08T05:00:00Z" }, "", "a1"],
  ];
  for (const [ket, calon, abaikan, harap] of uji) {
    const dapat = CK.clutchKembar(calon, NYATA_KEMBAR, abaikan);
    const dapatId = dapat ? dapat.id : null;
    if (dapatId !== harap) {
      temuan.push(`clutch kembar (${ket}): dapat ${JSON.stringify(dapatId)}, seharusnya ${JSON.stringify(harap)}`);
    }
  }

  /* Yang sudah terlanjur kembar harus bisa didaftar, supaya bisa dibereskan. */
  const kelompok = CK.kelompokClutchKembar(NYATA_KEMBAR);
  if (kelompok.length !== 2) {
    temuan.push(`kelompok clutch kembar: dapat ${kelompok.length}, seharusnya 2`);
  }
  if (kelompok[0]?.[0]?.id !== "a1" || kelompok[1]?.[0]?.id !== "b1") {
    temuan.push(`kelompok clutch kembar: urutannya bukan terbaru dulu (${kelompok.map((g) => g[0]?.id).join(", ")})`);
  }
  if (CK.kelompokClutchKembar().length !== 0) temuan.push("kelompok clutch kembar: daftar kosong tidak menghasilkan 0");
  if (CK.clutchKembar() !== null) temuan.push("clutch kembar: tanpa argumen tidak menghasilkan null");
  clutchKembarUji = uji.length;
}

/*
  ── Baris pakan: penjaga dan pencarinya harus SATU ──────────────────────

  PakanHarianForm dulu menanyakan dua hal dengan kunci yang berbeda:
  penjaganya melihat NAMA saja, pencarinya NAMA DAN SATUAN. Nama yang sudah
  ada dengan satuan baru lolos penjaga, lalu gagal ditemukan pencarinya, lalu
  melahirkan baris kedua tanpa sepatah pun peringatan. Hanya ada dua satuan
  di formulir itu, jadi celahnya berjarak dua klik — dan per 8 Nov 2026 daftar
  pakan memang sudah memuat dua baris "Pakan Lainnya" (410 kg + 71,97
  keranjang).

  Sekarang satu panggilan memutuskan keduanya: yang mengizinkan juga yang
  memulangkan barisnya. Yang diuji di sini adalah bahwa keduanya tetap satu.
*/
let barisPakanUji = 0;
{
  const PAKAN_BARIS = [
    { name: "Pakan Campur",  unit: "kg", current_stock: 30 },
    { name: "Pakan Lainnya", unit: "kg", current_stock: 410 },
    { name: "Melon",         unit: "kg", current_stock: 65 },
    { name: "Melon BS",      unit: "kg", current_stock: 400 },
    { name: "Rumput",        unit: "kg", current_stock: 1348.97 },
    { name: "Pakan Lainnya", unit: "keranjang", current_stock: 71.97 },
    { name: "Mentimun",      unit: "kg", current_stock: 0 },
  ];
  const pilih = (nama, satuan) => NM.pilihBarisPakan({ nama, satuan, daftar: PAKAN_BARIS });

  const uji = [
    // [nama, satuan, boleh, stok baris yang dipakai (null = baris baru), keterangan]
    ["Rumput", "kg", true, 1348.97, "nama+satuan cocok → pakai baris itu"],
    ["Rumput", "keranjang", false, null, "CELAHNYA: nama ada, satuan belum punya baris"],
    ["Melon BS", "keranjang", false, null, "hanya ada dalam kg"],
    ["Pakan Lainnya", "keranjang", true, 71.97, "satuan ini SUDAH punya baris → dipakai kembali"],
    ["Pakan Lainnya", "kg", true, 410, "baris kg-nya yang dipakai, bukan yang keranjang"],
    ["Reumput", "kg", false, null, "salah ketik tetap tertangkap"],
    ["Melon BS", "kg", true, 400, "perincian yang sah, bukan typo"],
    ["Kangkung", "kg", true, null, "pakan baru yang sah → baris baru"],
  ];
  for (const [nama, satuan, boleh, stok, ket] of uji) {
    const d = pilih(nama, satuan);
    const stokDapat = d.cocok ? (Number(d.cocok.current_stock) || 0) : null;
    if (d.boleh !== boleh || stokDapat !== stok) {
      temuan.push(
        `baris pakan ${JSON.stringify(nama)}/${satuan} (${ket}): ` +
        `boleh=${d.boleh} stok=${JSON.stringify(stokDapat)}, ` +
        `seharusnya boleh=${boleh} stok=${JSON.stringify(stok)}`,
      );
    }
  }

  /* Penolakan harus MENYEBUT isi yang sudah ada — "sudah ada" saja tidak
     cukup untuk memutuskan ganti satuan atau ganti nama. */
  const tolak = pilih("Rumput", "keranjang");
  if (!tolak.sebab.includes("1348.97")) {
    temuan.push(`baris pakan: penolakan satuan tidak menyebut isi yang sudah ada — "${tolak.sebab}"`);
  }
  if (tolak.bentrok?.unit !== "kg") {
    temuan.push("baris pakan: baris yang bentrok tidak dipulangkan");
  }

  /* Yang sudah terpecah harus bisa didaftar, supaya bisa digabung orangnya. */
  const pecah = NM.pakanTerpecahSatuan(PAKAN_BARIS);
  if (pecah.length !== 1 || pecah[0][0].name !== "Pakan Lainnya") {
    temuan.push(`baris pakan terpecah: dapat ${JSON.stringify(pecah.map((g) => g[0]?.name))}, seharusnya ["Pakan Lainnya"]`);
  }
  if (NM.pakanTerpecahSatuan().length !== 0) temuan.push("baris pakan terpecah: daftar kosong tidak menghasilkan 0");
  if (NM.pilihBarisPakan({}).boleh !== true) temuan.push("baris pakan: panggilan tanpa argumen tidak boleh menolak");
  barisPakanUji = uji.length;
}

/*
  ── HARGA BARANG GUDANG: 53 barang berstok tanpa harga beli ────────────────

  18 Okt 2026: 53 dari 87 barang bergudang punya stok tetapi harga belinya
  Rp 0 — 18 di antaranya alat kerja (cangkul, clurit, palu, mesin giling).
  Modal alat di beranda karena itu praktis hanya lampu UVB, dan tidak ada
  satu pun layar yang menyebutkannya.

  Dua hal yang dijaga, dan keduanya pernah salah saya kira:

  · BARANG HABIS dianggap LENGKAP. Ia tidak menyumbang modal apa pun hari
    ini; memintanya diberi harga menambah puluhan baris kerja yang tidak
    mengubah satu angka pun. Harganya ditanyakan saat dibeli lagi.
  · Rp 0 dianggap BELUM DIISI di sini — berbeda dari harga beli KURA, yang
    nol-nya sah (hadiah, warisan, anakan sendiri). Bedanya: kolom harga
    barang bawaannya 0 di skema, jadi nol adalah apa yang tertulis ketika
    tidak ada yang mengisi, bukan pernyataan siapa pun.

  Dan aturannya satu untuk DUA pemakai — layar isian massal dan saringan
  Data Belum Lengkap. Dua salinan yang sedikit berbeda membuat barang
  muncul di satu daftar tetapi tidak di daftar lain, tanpa error apa pun.
*/
const LG = await import(`file://${join(dir, "lengkap.cjs")}`).then((m) => m.default || m);
const HB = await import(`file://${join(dir, "hargabrg.cjs")}`).then((m) => m.default || m);
const cekHargaBarang = LG.INCOMPLETE_CHECKS.warehouseItem.fields.find((f) => f.key === "purchase_price");
if (!cekHargaBarang) temuan.push("harga barang: pemeriksa kelengkapan tidak punya kolom purchase_price");

const brgUji = [
  // [nama, barang, dianggap lengkap?]
  ["alat kerja berstok tanpa harga (18 nyata)", { current_stock: 2, purchase_price: 0 }, false],
  ["harga null, stok ada", { current_stock: 1, purchase_price: null }, false],
  ["kolom harga tidak ada sama sekali", { current_stock: 1 }, false],
  ["berstok dan berharga", { current_stock: 2, purchase_price: 425000 }, true],
  // Barang habis tidak menyumbang modal, jadi tidak ditagih harganya.
  ["habis, tanpa harga", { current_stock: 0, purchase_price: 0 }, true],
  ["habis, berharga", { current_stock: 0, purchase_price: 10000 }, true],
];
for (const [nama, brg, lengkap] of brgUji) {
  const dapat = cekHargaBarang ? !!cekHargaBarang.check(brg) : false;
  if (dapat !== lengkap) {
    temuan.push(`harga barang "${nama}": ${dapat ? "lengkap" : "belum lengkap"}, seharusnya ${lengkap ? "lengkap" : "belum lengkap"}`);
  }
  /* Saringan dan pemeriksa kelengkapan HARUS sepakat — kalau berpisah,
     barang muncul di satu daftar dan hilang dari daftar yang lain. */
  const diDaftarMassal = HB.barangTanpaHarga([brg]).length === 1;
  if (diDaftarMassal === dapat) {
    temuan.push(`harga barang "${nama}": layar isian massal dan Data Belum Lengkap tidak sepakat`);
  }
}

/* Ringkasan kelengkapan dipakai beranda; angkanya harus utuh. */
const ringkasBrg = HB.kelengkapanHargaBarang([
  { current_stock: 2, purchase_price: 425000 },
  { current_stock: 1, purchase_price: 0 },
  { current_stock: 3, purchase_price: null },
  { current_stock: 0, purchase_price: 0 },   // habis: di luar hitungan
]);
if (ringkasBrg.berstok !== 3) temuan.push(`harga barang: ${ringkasBrg.berstok} barang berstok, seharusnya 3 (yang habis tidak ikut)`);
if (ringkasBrg.berharga !== 1) temuan.push(`harga barang: ${ringkasBrg.berharga} berharga, seharusnya 1`);
if (ringkasBrg.kosong !== 2) temuan.push(`harga barang: ${ringkasBrg.kosong} kosong, seharusnya 2`);
if (ringkasBrg.persen !== 33) temuan.push(`harga barang: ${ringkasBrg.persen}% lengkap, seharusnya 33`);

/*
  ── PITA UKURAN & NILAI ASET: perkiraan harga jual kawanan ─────────────────

  Diminta pemiliknya 18 Okt 2026, untuk kolom "estimasi total aset" di
  beranda. Aturan pitanya kata-katanya sendiri: "jika baby rentangnya lebih
  kecil — lima, enam, tujuh, delapan, sembilan, sepuluh juga akan berbeda;
  tapi kalau untuk indukan rentangnya semakin lebar, biasanya per lima senti".

  Jadi dua aturan dalam satu fungsi, dan di situlah yang paling mudah salah:

  · BATAS PITA TERBUKA DI ATAS. Kura 55,0 cm harus masuk pita 55 dan BUKAN
    pita 50–55. Kalau batasnya tertutup di kedua ujung, kura di titik batas
    jatuh ke dua pita sekaligus tergantung urutan pemeriksaan, dan nilainya
    berubah-ubah tanpa sebab yang terlihat.
  · KELOMPOK YANG BELUM BERHARGA BUKAN NOL. Menghitungnya nol membuat nilai
    aset terlihat utuh padahal separuh kawanan tidak dihargai — angka yang
    lebih berbahaya daripada tidak ada angka sama sekali.
*/
const PU = await import(`file://${join(dir, "pita.cjs")}`).then((m) => m.default || m);
const HE = await import(`file://${join(dir, "hargaest.cjs")}`).then((m) => m.default || m);

const pitaUji = [
  // [cm, batas bawah yang diharapkan, label]
  [5.3, 5, "5 cm"],          // anakan: per 1 cm
  [6, 6, "6 cm"],
  [7, 7, "7 cm"],
  [9.9, 9, "9 cm"],
  [10, 10, "10–15 cm"],      // tepat di batas aturan: sudah per 5 cm
  [15, 15, "15–20 cm"],
  [54.9, 50, "50–55 cm"],
  // Titik batas yang menentukan: 55,0 masuk pita 55, BUKAN 50–55.
  [55, 55, "55–60 cm"],
  [76, 75, "75–80 cm"],
];
for (const [cm, min, label] of pitaUji) {
  const p = PU.pitaUkuran(cm);
  if (!p || p.min !== min) temuan.push(`pita ${cm} cm: batas bawah ${p ? p.min : "null"}, seharusnya ${min}`);
  if (p && p.label !== label) temuan.push(`pita ${cm} cm: label "${p.label}", seharusnya "${label}"`);
  if (p && !PU.didalamPita(cm, min)) temuan.push(`pita ${cm} cm: didalamPita menolak pitanya sendiri`);
  if (p && PU.labelPita(min) !== label) temuan.push(`pita ${cm} cm: labelPita("${min}") = "${PU.labelPita(min)}", seharusnya "${label}"`);
}
/* Tanpa ukuran TIDAK boleh jatuh ke pita mana pun. */
for (const kosong of [0, null, undefined, -3, "", "abc"]) {
  if (PU.pitaUkuran(kosong) !== null) temuan.push(`pita ${JSON.stringify(kosong)}: dapat pita, seharusnya null`);
}

/* ── Kunci harga ───────────────────────────────────────────────────────── */
const kura = (o) => ({ status: "aktif", species: "sulcata", morph: "normal", gender: "betina", ...o });
const kB = HE.kunciHarga(kura({ code: "B1", shell_length_cm: 52, asal_genetik: "wc" }));
if (kB !== "sulcata|normal|50|betina|-|wc") temuan.push(`kunci harga: "${kB}", seharusnya "sulcata|normal|50|betina|-|wc"`);
const kP = HE.kunciHarga(kura({ code: "P1", shell_length_cm: 57, is_proven: true, asal_genetik: "cb" }));
if (kP !== "sulcata|normal|55|betina|proven|cb") temuan.push(`kunci harga proven: "${kP}"`);
/* Asal kosong jadi "?", BUKAN cb — kura yang asalnya belum ditentukan tidak
   boleh diam-diam dihargai sebagai captive bred. */
const kQ = HE.kunciHarga(kura({ code: "Q1", shell_length_cm: 52 }));
if (!kQ.endsWith("|?")) temuan.push(`kunci harga tanpa asal: "${kQ}", seharusnya berakhir "|?"`);
/* Tanpa ukuran: tidak punya kunci sama sekali. */
if (HE.kunciHarga(kura({ code: "X" })) !== null) temuan.push("kunci harga tanpa ukuran: seharusnya null");

/* ── Nilai aset ────────────────────────────────────────────────────────── */
const KAWANAN = [
  kura({ code: "A", shell_length_cm: 52, asal_genetik: "wc" }),
  kura({ code: "B", shell_length_cm: 53, asal_genetik: "wc" }),
  kura({ code: "C", shell_length_cm: 57, asal_genetik: "wc" }),   // pita lain, belum berharga
  kura({ code: "D", shell_length_cm: null, asal_genetik: "wc" }), // tanpa ukuran
  kura({ code: "E", shell_length_cm: 52, asal_genetik: "wc", status: "terjual" }),
  kura({ code: "F", shell_length_cm: 52, asal_genetik: "wc", status: "mati" }),
  kura({ code: "G", shell_length_cm: 52, asal_genetik: "wc", is_archived: true }),
];
const HARGA = [{ kunci: "sulcata|normal|50|betina|-|wc", harga_min: 10_000_000, harga_maks: 14_000_000, diperbarui: "2026-10-01" }];
const aset = HE.nilaiAsetKura({ kura: KAWANAN, harga: HARGA });

const asetUji = [
  ["min", aset.min, 20_000_000],
  ["maks", aset.maks, 28_000_000],
  ["ekor ternilai", aset.ekorTernilai, 2],
  ["ekor belum ternilai", aset.ekorBelum, 1],
  ["tanpa ukuran", aset.tanpaUkuran, 1],
  ["total ekor", aset.totalEkor, 4],
  ["persen ternilai", aset.persenTernilai, 50],
];
for (const [nama, dapat, harap] of asetUji) {
  if (dapat !== harap) temuan.push(`nilai aset ${nama}: ${dapat}, seharusnya ${harap}`);
}
/* Terjual, mati, dan diarsipkan BUKAN aset lagi. */
if (aset.totalEkor !== 4) temuan.push(`nilai aset: ${aset.totalEkor} ekor dihitung, seharusnya 4 (terjual/mati/arsip dikeluarkan)`);
/* Baris yang belum berharga disebut, bukan disembunyikan. */
if (aset.barisKosong.length !== 1) temuan.push(`nilai aset: ${aset.barisKosong.length} baris kosong dilaporkan, seharusnya 1`);

/* Hanya harga terendah yang diisi → tertinggi mengikuti, bukan nol. */
const satuHarga = HE.nilaiAsetKura({
  kura: [kura({ code: "A", shell_length_cm: 52, asal_genetik: "wc" })],
  harga: [{ kunci: "sulcata|normal|50|betina|-|wc", harga_min: 9_000_000 }],
});
if (satuHarga.maks !== 9_000_000) temuan.push(`nilai aset: hanya harga_min diisi memberi maks ${satuHarga.maks}, seharusnya ikut 9.000.000`);

/* Nol adalah harga yang SAH dan berbeda dari kosong. */
const nolHarga = HE.nilaiAsetKura({
  kura: [kura({ code: "A", shell_length_cm: 52, asal_genetik: "wc" })],
  harga: [{ kunci: "sulcata|normal|50|betina|-|wc", harga_min: 0, harga_maks: 0 }],
});
if (nolHarga.ekorTernilai !== 1) temuan.push("nilai aset: harga 0 dianggap belum diisi, seharusnya sah");

/* Baris lahir dari kura, diurutkan dari yang paling banyak ekornya. */
const { baris } = HE.barisHarga({ kura: KAWANAN, harga: HARGA });
if (baris.length !== 2) temuan.push(`baris harga: ${baris.length} baris, seharusnya 2`);
if (baris[0].ekor < baris[baris.length - 1].ekor) temuan.push("baris harga: tidak diurutkan dari yang paling banyak ekornya");
if (!baris[0].terisi) temuan.push("baris harga: baris yang sudah berharga tidak ditandai terisi");

/*
  Baris yang kembar HANYA karena asalnya belum ditentukan.

  Ditemukan 18 Okt 2026 dengan menjalankan pustaka ini terhadap kawanan yang
  sebenarnya untuk pertama kali: 36 kura tanpa asal_genetik membentuk 24
  baris sendiri, dan 8 di antaranya berdampingan dengan baris yang isinya
  sama persis kecuali asalnya — "55-60 cm jantan asal? 4 ekor" tepat di
  sebelah "55-60 cm jantan WC 4 ekor". Yang mengisi harga harus memberi
  angka dua kali untuk hal yang sama.

  Yang dijaga: hanya pasangan yang BENAR-BENAR kembar yang dilaporkan.
  Melaporkan semua baris ber-asal kosong akan menyuruh pemiliknya
  mengerjakan 24 baris padahal yang menyatu cuma 8.
*/
const asalUji = [
  { species: "sulcata", morph: "normal", shell_length_cm: 57, gender: "jantan", asal_genetik: "wc", status: "aktif" },
  { species: "sulcata", morph: "normal", shell_length_cm: 58, gender: "jantan", status: "aktif" },            // kembar dgn di atas
  { species: "sulcata", morph: "normal", shell_length_cm: 22, gender: "betina", status: "aktif" },            // tidak ada pasangannya
  { species: "sulcata", morph: "normal", shell_length_cm: 57, gender: "betina", asal_genetik: "cb", status: "aktif" },
];
const barisAsal = HE.barisHarga({ kura: asalUji, harga: [] }).baris;
const kembarAsal = HE.barisKembarAsal(barisAsal);
if (barisAsal.length !== 4) temuan.push(`baris kembar: ${barisAsal.length} baris dibuat, seharusnya 4`);
if (kembarAsal.length !== 1) temuan.push(`baris kembar: ${kembarAsal.length} dilaporkan kembar, seharusnya 1`);
if (kembarAsal[0] && kembarAsal[0].gender !== "jantan") temuan.push("baris kembar: yang dilaporkan bukan pasangan jantan 55-60");
/* Yang SUDAH berasal tidak boleh ikut dilaporkan. */
if (kembarAsal.some((b) => b.asal)) temuan.push("baris kembar: baris yang sudah punya asal ikut dilaporkan");
/* Beda proven bukan kembar — itu memang dua harga yang berbeda. */
const bedaProven = HE.barisKembarAsal(HE.barisHarga({ kura: [
  { species: "sulcata", morph: "normal", shell_length_cm: 57, gender: "jantan", asal_genetik: "wc", is_proven: true, status: "aktif" },
  { species: "sulcata", morph: "normal", shell_length_cm: 58, gender: "jantan", status: "aktif" },
], harga: [] }).baris);
if (bedaProven.length !== 0) temuan.push("baris kembar: beda status proven dianggap kembar");

/* Harga yang sudah lama tidak disentuh ditandai. */
const KINI_HE = new Date("2026-10-18T00:00:00Z");
if (HE.hargaBasi("2026-10-01", KINI_HE)) temuan.push("harga basi: harga 17 hari lalu dianggap basi");
if (!HE.hargaBasi("2026-01-01", KINI_HE)) temuan.push("harga basi: harga 290 hari lalu tidak ditandai basi");
if (HE.hargaBasi("", KINI_HE)) temuan.push("harga basi: tanggal kosong dianggap basi");

/*
  ── SATU TELUR DITANDAI, DUA PULUH EMPAT IKUT DIKIRIM ──────────────────────

  Dilaporkan pemiliknya 22 Okt 2026: "Pada saat telur disimpan, kadang-kadang
  gagal tercatat. Kadang bisa tercatat, tetapi tidak berwarna hitam seperti
  yang seharusnya."

  EggGrid tidak mengirim "ubah telur #7". Ia mengirim SELURUH array
  egg_records, disusun dari daftar yang sedang ada di layar. Jadi tiap
  penandaan satu telur adalah penulisan ulang dua puluh lima baris, dan daftar
  yang dipakai menyusunnya menentukan nasib dua puluh empat telur yang tidak
  sedang disentuh.

  Di halaman rinci clutch daftar itu tidak pernah segar — layarnya membaca
  kunci cache ["breeding-detail", id] sementara EggGrid menyegarkan
  ["breedings"] (lihat kunciBreeding.js). Akibatnya:

      tandai telur #1 gagal → kirim [#1 gagal, #2 belum, …]   tersimpan
      tandai telur #2 gagal → kirim [#1 BELUM, #2 gagal, …]   #1 kembali kosong

  Hanya satu telur yang bisa bertahan, yang terakhir ditandai. Tidak ada
  galat — telur yang sudah ditandai hanya kembali kosong.

  Yang dijaga di sini adalah aturannya sendiri: satu telur berubah, sisanya
  disalin apa adanya, dan penandaan massal tidak menyentuh telur yang sudah
  jadi kura.
*/
const BT = await import(`file://${join(dir, "baristelur.cjs")}`).then((m) => m.default || m);
const HARI_BT = "2026-10-22";

/* Clutch yang belum pernah dicek tidak punya egg_records — barisnya dibuat
   di layar, dan baru benar-benar ada sesudah penyimpanan pertama. */
const awalKosong = BT.barisTelurAwal({ eggCount: 25, eggRecords: [] });
const awalAda = BT.barisTelurAwal({ eggCount: 25, eggRecords: [{ egg_number: 1, status: "fertile" }] });
const awalUji = [
  ["jumlah baris dari eggCount", awalKosong.length, 25],
  ["nomor pertama", awalKosong[0].egg_number, 1],
  ["nomor terakhir", awalKosong[24].egg_number, 25],
  ["status awal", awalKosong[0].status, "belum_dicek"],
  /* Yang SUDAH tersimpan dipakai apa adanya — tidak ditimpa daftar kosong,
     dan tidak ditambal sampai eggCount: menambal akan menciptakan baris baru
     yang menimpa catatan yang mungkin sengaja dihapus. */
  ["baris tersimpan dipakai apa adanya", awalAda.length, 1],
  ["tanpa eggCount", BT.barisTelurAwal({}).length, 0],
];
for (const [nama, dapat, harap] of awalUji) {
  if (dapat !== harap) temuan.push(`baris telur awal ${nama}: ${dapat}, seharusnya ${harap}`);
}

const DUA5 = BT.barisTelurAwal({ eggCount: 25, eggRecords: [] });
/* Telur #1 ditandai gagal, lalu #2 — persis urutan yang membuat #1 hilang. */
const stepA = BT.terapkanStatus(DUA5, { eggNumber: 1, status: "gagal", hariIni: HARI_BT });
const stepB = BT.terapkanStatus(stepA, { eggNumber: 2, status: "gagal", hariIni: HARI_BT });

const telurUji = [
  ["#1 sesudah langkah pertama", stepA[0].status, "gagal"],
  ["#1 MASIH gagal sesudah #2 ditandai", stepB[0].status, "gagal"],
  ["#2 sesudah langkah kedua", stepB[1].status, "gagal"],
  ["#3 tidak ikut berubah", stepB[2].status, "belum_dicek"],
  ["jumlah baris tetap", stepB.length, 25],
  ["tanggal cek terisi", stepA[0].check_date, HARI_BT],
  ["tanggal cek telur lain tetap kosong", stepA[1].check_date, null],
];
for (const [nama, dapat, harap] of telurUji) {
  if (dapat !== harap) temuan.push(`terapkan status ${nama}: ${JSON.stringify(dapat)}, seharusnya ${JSON.stringify(harap)}`);
}
/* Nomor yang tidak ada tidak boleh menambah baris, dan tidak boleh mengubah
   satu pun yang ada. */
const takAda = BT.terapkanStatus(DUA5, { eggNumber: 99, status: "gagal", hariIni: HARI_BT });
if (takAda.length !== 25 || takAda.some((e) => e.status !== "belum_dicek")) {
  temuan.push("terapkan status: nomor telur yang tidak ada ikut mengubah daftarnya");
}

/* hatch_date diisi saat menetas, dan TIDAK dipindahkan saat telur yang sudah
   menetas ditandai ulang — tanggal menetas bukan tanggal penandaan. */
const menetas = BT.terapkanStatus(DUA5, { eggNumber: 5, status: "menetas", hariIni: HARI_BT });
if (menetas[4].hatch_date !== HARI_BT) temuan.push(`terapkan status: menetas tidak mengisi hatch_date (${menetas[4].hatch_date})`);
const ulang = BT.terapkanStatus(menetas, { eggNumber: 5, status: "menetas", hariIni: "2026-11-30" });
if (ulang[4].hatch_date !== HARI_BT) temuan.push(`terapkan status: hatch_date dipindahkan jadi ${ulang[4].hatch_date} saat ditandai ulang`);
/* Status lain tidak mengarang hatch_date. */
const gagalBT = BT.terapkanStatus(DUA5, { eggNumber: 6, status: "gagal", hariIni: HARI_BT });
if (gagalBT[5].hatch_date) temuan.push("terapkan status: telur gagal diberi hatch_date");
/* Catatan yang tidak dikirim tidak menghapus catatan lama. */
const berCatatan = BT.terapkanStatus(
  [{ egg_number: 1, status: "fertile", notes: "retak sedikit" }],
  { eggNumber: 1, status: "gagal", hariIni: HARI_BT },
);
if (berCatatan[0].notes !== "retak sedikit") temuan.push(`terapkan status: catatan lama terhapus jadi ${JSON.stringify(berCatatan[0].notes)}`);

/*
  ── PENANDAAN MASSAL TIDAK MENYENTUH TELUR YANG SUDAH JADI KURA ────────────

  "Semua Infertil" dulu menimpa seluruh baris. Telur yang sudah menetas dan
  sudah punya bayi terdaftar ikut jadi infertil — sambil tetap membawa
  tortoise_id-nya, sehingga ada kura hidup yang menurut catatan berasal dari
  telur yang tidak pernah berkembang. Jalur satu-per-satu sudah meminta
  konfirmasi untuk perubahan itu sejak awal; jalur massal tidak pernah
  bertanya.
*/
const KAWANAN_BT = [
  { egg_number: 1, status: "menetas", tortoise_id: "t1", tortoise_code: "BB-2026001" },
  { egg_number: 2, status: "menetas", tortoise_id: null },   // menetas, belum didaftarkan
  { egg_number: 3, status: "belum_dicek", tortoise_id: null },
  { egg_number: 4, status: "fertile", tortoise_id: null },
];
const massal = BT.terapkanSemua(KAWANAN_BT, { status: "infertil", hariIni: HARI_BT });
const massalUji = [
  ["jumlah dilewati", massal.dilewati, 1],
  ["telur yang sudah jadi kura tidak berubah", massal.hasil[0].status, "menetas"],
  ["kode bayinya tetap", massal.hasil[0].tortoise_code, "BB-2026001"],
  ["menetas tanpa data kura ikut berubah", massal.hasil[1].status, "infertil"],
  ["belum dicek ikut berubah", massal.hasil[2].status, "infertil"],
  ["fertile ikut berubah", massal.hasil[3].status, "infertil"],
  ["jumlah baris tetap", massal.hasil.length, 4],
];
for (const [nama, dapat, harap] of massalUji) {
  if (dapat !== harap) temuan.push(`terapkan semua ${nama}: ${JSON.stringify(dapat)}, seharusnya ${JSON.stringify(harap)}`);
}
/* Tanggal cek telur yang dilewati tidak ikut diubah — ia tidak dicek. */
if (massal.hasil[0].check_date) temuan.push("terapkan semua: telur yang dilewati ikut diberi tanggal cek");

/* Angka ringkas dihitung dari hasil akhir, dengan fungsi yang sama yang
   dipakai layar — supaya yang tersimpan dan yang tampil tidak bisa berbeda. */
const HSL = await import(`file://${join(dir, "hasil.cjs")}`).then((m) => m.default || m);
const ringkasBT = HSL.ringkasDariBarisTelur(stepB);
if (ringkasBT.failed_count !== 2) temuan.push(`baris telur: 2 telur gagal memberi failed_count ${ringkasBT.failed_count}`);

/*
  ── SUSUNAN NILAI: DI MANA UANGNYA, BUKAN DI MANA EKORNYA ──────────────────

  Diminta pemiliknya 18 Okt 2026: "apakah estimasi aset yang ada saat ini
  bisa ditampilkan? Mungkin bisa dibuat lebih detail di dashboard."

  Yang dijaga adalah satu perbedaan yang mudah hilang dalam penyalinan:
  layar isian mengurutkan baris dari JUMLAH EKOR (mengisi dari situ memberi
  cakupan tercepat), sementara beranda mengurutkan dari NILAI (yang
  ditanyakan di sana adalah di mana uangnya). Pada kawanan sebenarnya kedua
  urutan itu benar-benar berlawanan: 130 Sulcata memegang 84,8% nilai,
  sedangkan TIGA Aldabra memegang 14,6% — satu Aldabra setara dua puluh
  Sulcata dewasa. Kalau beranda ikut mengurutkan dari ekor, ketiga Aldabra
  itu jatuh ke dasar daftar dan kartunya kehilangan satu-satunya kabar yang
  dibawanya.
*/
const SUSUN_KURA = [
  ...Array.from({ length: 10 }, (_, i) => kura({ code: "S" + i, shell_length_cm: 52, asal_genetik: "wc" })),
  kura({ code: "AL1", species: "aldabra", shell_length_cm: 76, asal_genetik: "" }),
  /* Belum berharga: tidak boleh ikut, dan tidak boleh dihitung nol. */
  ...Array.from({ length: 3 }, (_, i) => kura({ code: "LP" + i, species: "leopard", shell_length_cm: 36, asal_genetik: "" })),
];
const SUSUN_HARGA = [
  { kunci: "sulcata|normal|50|betina|-|wc", harga_min: 1_000_000, harga_maks: 1_500_000 },
  { kunci: "aldabra|normal|75|betina|-|?", harga_min: 50_000_000 },   // maks kosong: ikut yang min
];
const susunBaris = HE.barisHarga({ kura: SUSUN_KURA, harga: SUSUN_HARGA }).baris;
const komposisi = HE.komposisiNilai(susunBaris);

const susunUji = [
  ["jumlah kelompok spesies", komposisi.length, 2],
  ["spesies teratas", komposisi[0]?.kunci, "aldabra"],
  ["nilai min aldabra", komposisi[0]?.min, 50_000_000],
  ["nilai maks aldabra (maks kosong ikut min)", komposisi[0]?.maks, 50_000_000],
  ["ekor aldabra", komposisi[0]?.ekor, 1],
  ["spesies kedua", komposisi[1]?.kunci, "sulcata"],
  ["nilai min sulcata", komposisi[1]?.min, 10_000_000],
  ["nilai maks sulcata", komposisi[1]?.maks, 15_000_000],
  ["ekor sulcata", komposisi[1]?.ekor, 10],
];
for (const [nama, dapat, harap] of susunUji) {
  if (dapat !== harap) temuan.push(`susunan nilai ${nama}: ${dapat}, seharusnya ${harap}`);
}
/* Porsi dari batas BAWAH, dan totalnya genap 100% — kalau yang belum
   berharga ikut sebagai nol, kedua porsi ini mengecil tanpa ada yang
   mengatakannya. */
if (Math.round(komposisi[0].persen * 10) / 10 !== 83.3) temuan.push(`susunan nilai: porsi aldabra ${komposisi[0].persen}%, seharusnya 83,3%`);
if (Math.round(komposisi.reduce((t, k) => t + k.persen, 0)) !== 100) temuan.push("susunan nilai: porsinya tidak berjumlah 100%");
/* Leopard yang belum berharga tidak muncul sebagai baris 0% — baris itu
   akan terbaca "tidak berharga" padahal yang benar "belum dihargai". */
if (komposisi.some((k) => k.kunci === "leopard")) temuan.push("susunan nilai: kelompok yang belum berharga ikut ditampilkan");

/* Pengelompokan lain memakai fungsi yang SAMA — kalau tidak, pita dan
   spesies akan menghitung porsi dengan dua aturan berbeda. */
const perPita = HE.komposisiNilai(susunBaris, (b) => b.pitaLabel);
if (perPita.length !== 2 || perPita[0].kunci !== "75–80 cm") {
  temuan.push(`susunan per pita: ${perPita.length} kelompok, teratas "${perPita[0]?.kunci}"`);
}

/* Seluruh harga nol: porsinya 0, BUKAN NaN — pembagian nol yang lolos akan
   mencetak "NaN%" di beranda pemilik. */
const nolSemua = HE.komposisiNilai(HE.barisHarga({
  kura: [kura({ code: "N1", shell_length_cm: 52, asal_genetik: "wc" })],
  harga: [{ kunci: "sulcata|normal|50|betina|-|wc", harga_min: 0, harga_maks: 0 }],
}).baris);
if (!Number.isFinite(nolSemua[0]?.persen)) temuan.push(`susunan nilai: harga nol memberi porsi ${nolSemua[0]?.persen}, bukan angka`);

/*
  Baris yang `hargaMaks`-nya KOSONG dipakai pada `hargaMin`.

  barisHarga sudah mengisinya lebih dulu, jadi jalur ini tidak pernah
  tersentuh lewat sana — dan itu justru sebabnya diuji langsung: keduanya
  fungsi yang diekspor, dan yang kedua bisa dipanggil dengan baris dari
  tempat lain. Tanpa uji ini, cadangan `?? hargaMin` di dalamnya adalah kode
  yang tidak pernah dijalankan siapa pun, dan kode semacam itu rusak tanpa
  ada yang tahu.
*/
const barisTanpaMaks = [{ kunci: "x", species: "sulcata", morph: "normal", pitaMin: 50, pitaLabel: "50–55 cm",
  gender: "betina", proven: false, asal: "wc", ekor: 2, terisi: true, hargaMin: 3_000_000, hargaMaks: null }];
const kompTanpaMaks = HE.komposisiNilai(barisTanpaMaks);
if (kompTanpaMaks[0]?.maks !== 6_000_000) {
  temuan.push(`susunan nilai: hargaMaks kosong memberi maks ${kompTanpaMaks[0]?.maks}, seharusnya ikut min (6.000.000)`);
}
const teratasTanpaMaks = HE.kelompokTeratas(barisTanpaMaks, 3);
if (teratasTanpaMaks[0]?.nilaiMaks !== 6_000_000) {
  temuan.push(`kelompok teratas: hargaMaks kosong memberi nilai maks ${teratasTanpaMaks[0]?.nilaiMaks}, seharusnya ikut min`);
}

/* ── Kelompok teratas: diurutkan dari NILAI, bukan dari ekor ───────────── */
const teratas = HE.kelompokTeratas(susunBaris, 5);
const teratasUji = [
  ["jumlah", teratas.length, 2],
  ["teratas spesies", teratas[0]?.species, "aldabra"],
  ["teratas nilai min", teratas[0]?.nilaiMin, 50_000_000],
  ["teratas nilai maks", teratas[0]?.nilaiMaks, 50_000_000],
  ["kedua nilai min", teratas[1]?.nilaiMin, 10_000_000],
  ["kedua nilai maks", teratas[1]?.nilaiMaks, 15_000_000],
];
for (const [nama, dapat, harap] of teratasUji) {
  if (dapat !== harap) temuan.push(`kelompok teratas ${nama}: ${dapat}, seharusnya ${harap}`);
}
/*
  Inilah inti penjaganya: barisHarga mengurutkan dari EKOR dan menaruh
  Sulcata lebih dulu; kelompokTeratas mengurutkan dari NILAI dan menaruh
  Aldabra lebih dulu. Kalau keduanya pernah jadi urutan yang sama, uji ini
  tidak lagi membuktikan apa pun.
*/
if (susunBaris[0].species !== "sulcata") temuan.push("kelompok teratas: barisHarga tidak lagi mengurutkan dari ekor — ujinya kehilangan dasarnya");
if (teratas[0].species === susunBaris[0].species) temuan.push("kelompok teratas: urutannya sama dengan urutan ekor, padahal nilainya berlawanan");
/* Batas dihormati, dan batas 0 berarti kosong — bukan seluruh daftar. */
if (HE.kelompokTeratas(susunBaris, 1).length !== 1) temuan.push("kelompok teratas: batas 1 tidak dihormati");
if (HE.kelompokTeratas(susunBaris, 0).length !== 0) temuan.push("kelompok teratas: batas 0 mengembalikan isi");
/* Yang belum berharga tidak ikut — kelompok tanpa harga bukan kelompok
   bernilai nol. */
if (teratas.some((b) => !b.terisi)) temuan.push("kelompok teratas: kelompok yang belum berharga ikut masuk");

/*
  ── MODAL KERJA, DAN SELISIH YANG TIDAK BOLEH DIHITUNG SEMBARANGAN ────────

  Diminta pemiliknya 18 Okt 2026: "di dashboard saya membutuhkan kolom modal
  kerja dan estimasi total aset".

  Tiga hal yang dijaga di sini, dan ketiganya pernah salah di tempat lain:

  1. KOSONG BUKAN NOL. Kura tanpa harga beli tidak bermodal nol — ia belum
     diketahui, dan kedua keadaan itu menggeser angka modal ke arah yang
     berlawanan. Nol sendiri adalah jawaban yang SAH: hadiah memang bermodal
     nol, dan menolaknya membuat kolomnya tidak pernah bisa selesai diisi.

  2. KURA TIDAK DIHITUNG DUA KALI. Estimasi total aset memakai harga JUAL
     kura; menambahkan modal belinya ke angka yang sama menghitung kawanan
     dua kali. Barang dan kandang justru sebaliknya — keduanya hanya punya
     harga modal, dan itu yang dipakai.

  3. SELISIH HANYA DARI KURA YANG PUNYA DUA ANGKA. Ini yang paling mudah
     keliru dan paling sulit terlihat. Pada hari pustaka ini dijalankan
     terhadap kawanan sebenarnya, seluruh 135 ekor sudah berharga tetapi
     modalnya tercatat untuk 91 — mengurangkan keduanya memberi selisih
     Rp 636–991 juta, yang menghitung nilai empat puluh empat ekor tanpa
     menghitung biayanya. Kesalahan semacam itu tidak pernah terbaca sebagai
     kesalahan; ia terbaca sebagai kabar baik.
*/
const MK = await import(`file://${join(dir, "modal.cjs")}`).then((m) => m.default || m);

const MODAL_KURA = [
  kura({ code: "A", purchase_price: 2_000_000 }),
  kura({ code: "B", purchase_price: 0 }),                              // hadiah: nol itu SAH
  kura({ code: "C", purchase_price: null }),                           // belum diketahui
  kura({ code: "D", purchase_price: "" }),                             // teks kosong = belum diketahui
  kura({ code: "E", purchase_price: 5_000_000, status: "terjual" }),    // bukan aset lagi
];
const MODAL_BARANG = [
  { name: "Cangkul", current_stock: 2, purchase_price: 150_000 },
  { name: "Vitamin", current_stock: 10, purchase_price: 0 },            // berstok, harga belum diisi
  { name: "Selang habis", current_stock: 0, purchase_price: 90_000 },   // tak berstok: bukan modal
];
const modalPenuh = MK.modalKerja({ kura: MODAL_KURA, warehouse: MODAL_BARANG, modalKandang: 25_000_000 });
const bagianDari = (k) => modalPenuh.bagian.find((b) => b.kunci === k) || {};

const modalUji = [
  ["nilai kura", bagianDari("kura").nilai, 2_000_000],
  ["kura berharga", bagianDari("kura").ada, 2],
  ["kura seluruhnya", bagianDari("kura").dari, 4],
  ["nilai barang", bagianDari("barang").nilai, 300_000],
  ["barang berharga", bagianDari("barang").ada, 1],
  ["barang berstok", bagianDari("barang").dari, 2],
  ["nilai kandang", bagianDari("kandang").nilai, 25_000_000],
  ["total", modalPenuh.total, 27_300_000],
  ["kelengkapan ada", modalPenuh.lengkapAda, 4],
  ["kelengkapan dari", modalPenuh.lengkapDari, 7],
  ["persen lengkap", modalPenuh.persenLengkap, 57],
];
for (const [nama, dapat, harap] of modalUji) {
  if (dapat !== harap) temuan.push(`modal kerja ${nama}: ${dapat}, seharusnya ${harap}`);
}
if (modalPenuh.kandangBelumDiisi) temuan.push("modal kerja: kandang berisi 25 juta dibilang belum diisi");

/* Kandang belum diisi: nol rupiah, dan DIKATAKAN belum diisi — bukan
   diam-diam dihitung nol sebagai kebenaran. */
const tanpaKandang = MK.modalKerja({ kura: MODAL_KURA, warehouse: MODAL_BARANG, modalKandang: null });
if (!tanpaKandang.kandangBelumDiisi) temuan.push("modal kerja: kandang kosong tidak dilaporkan belum diisi");
if (tanpaKandang.total !== 2_300_000) temuan.push(`modal kerja tanpa kandang: total ${tanpaKandang.total}, seharusnya 2.300.000`);
/* Nol yang SENGAJA diisi berbeda dari kosong — kandang warisan memang
   bermodal nol, dan layarnya tidak boleh terus menagihnya. */
const kandangNol = MK.modalKerja({ kura: [], warehouse: [], modalKandang: 0 });
if (kandangNol.kandangBelumDiisi) temuan.push("modal kerja: kandang yang sengaja diisi 0 dibilang belum diisi");

/* ── Estimasi total aset ───────────────────────────────────────────────── */
const asetPasar = { min: 100_000_000, maks: 140_000_000, ekorTernilai: 10 };
const totalPenuh = MK.totalAset({ asetKura: asetPasar, modal: modalPenuh });
if (totalPenuh.min !== 125_300_000) temuan.push(`total aset min: ${totalPenuh.min}, seharusnya 125.300.000`);
if (totalPenuh.maks !== 165_300_000) temuan.push(`total aset maks: ${totalPenuh.maks}, seharusnya 165.300.000`);
/* Yang dijaga: modal beli kura TIDAK ikut ditambahkan. Kalau ikut, kawanan
   terhitung dua kali — sekali pada harga jualnya, sekali pada harga belinya. */
if (totalPenuh.tetap !== 25_300_000) temuan.push(`total aset: bagian tetap ${totalPenuh.tetap}, seharusnya 25.300.000 (modal kura tidak boleh ikut)`);
/* Tanpa satu pun kura ternilai, rentangnya ditandai tidak ada — supaya
   layarnya tidak memamerkan "Rp 25 juta" sebagai nilai peternakan. */
const tanpaRentang = MK.totalAset({ asetKura: { min: 0, maks: 0, ekorTernilai: 0 }, modal: modalPenuh });
if (tanpaRentang.adaRentang) temuan.push("total aset: nol kura ternilai masih dibilang punya rentang");

/* ── Selisih yang sebanding ────────────────────────────────────────────── */
const HARGA_SEB = [{ kunci: "sulcata|normal|50|betina|-|wc", harga_min: 10_000_000, harga_maks: 14_000_000 }];
const SEB_KURA = [
  kura({ code: "A", shell_length_cm: 52, asal_genetik: "wc", purchase_price: 2_000_000 }),   // punya KEDUANYA
  kura({ code: "B", shell_length_cm: 52, asal_genetik: "wc", purchase_price: null }),        // berharga, modalnya tidak tercatat
  kura({ code: "C", shell_length_cm: 57, asal_genetik: "wc", purchase_price: 7_000_000 }),   // bermodal, kelompoknya belum berharga
  kura({ code: "D", shell_length_cm: null, asal_genetik: "wc", purchase_price: 3_500_000 }), // tanpa ukuran: tanpa kelompok
  kura({ code: "E", shell_length_cm: 52, asal_genetik: "wc", purchase_price: 9_000_000, status: "terjual" }),
];
const seb = MK.selisihSebanding({ kura: SEB_KURA, harga: HARGA_SEB });
const sebandingUji = [
  ["ekor", seb.ekor, 1],
  ["modal", seb.modal, 2_000_000],
  ["nilai min", seb.nilaiMin, 10_000_000],
  ["nilai maks", seb.nilaiMaks, 14_000_000],
  ["selisih min", seb.selisihMin, 8_000_000],
  ["selisih maks", seb.selisihMaks, 12_000_000],
];
for (const [nama, dapat, harap] of sebandingUji) {
  if (dapat !== harap) temuan.push(`selisih sebanding ${nama}: ${dapat}, seharusnya ${harap}`);
}
/*
  Dan inilah sebabnya fungsinya ada: hitungan yang naif — seluruh nilai aset
  dikurangi seluruh modal kura — memberi angka LAIN pada data yang sama,
  karena pembilang dan penyebutnya mencakup kura yang berbeda.
*/
const naifNilai = HE.nilaiAsetKura({ kura: SEB_KURA, harga: HARGA_SEB }).min;
const naifModal = MK.modalKerja({ kura: SEB_KURA, warehouse: [], modalKandang: null }).bagian
  .find((b) => b.kunci === "kura").nilai;
if (naifNilai - naifModal === seb.selisihMin) {
  temuan.push("selisih sebanding: hasilnya sama dengan hitungan naif — ujinya tidak membuktikan apa pun, ganti angkanya");
}

/* Harga tertinggi yang tidak diisi mengikuti terendah, bukan jadi nol —
   selisih maks yang lebih kecil dari selisih min adalah angka mustahil. */
const sebSatuHarga = MK.selisihSebanding({
  kura: [kura({ code: "A", shell_length_cm: 52, asal_genetik: "wc", purchase_price: 2_000_000 })],
  harga: [{ kunci: "sulcata|normal|50|betina|-|wc", harga_min: 9_000_000 }],
});
if (sebSatuHarga.selisihMaks !== sebSatuHarga.selisihMin) {
  temuan.push(`selisih sebanding: hanya harga_min diisi memberi selisih maks ${sebSatuHarga.selisihMaks}, seharusnya ikut yang min`);
}
/* Modal nol yang SAH tetap ikut dibandingkan — kalau tidak, kura hadiah
   hilang dari selisih justru karena ia paling menguntungkan. */
const sebNol = MK.selisihSebanding({
  kura: [kura({ code: "H", shell_length_cm: 52, asal_genetik: "wc", purchase_price: 0 })],
  harga: HARGA_SEB,
});
if (sebNol.ekor !== 1 || sebNol.selisihMin !== 10_000_000) {
  temuan.push(`selisih sebanding: kura hadiah (modal 0) dikeluarkan — ${sebNol.ekor} ekor, selisih ${sebNol.selisihMin}`);
}

/*
  ── HARGA BELI: kura yang DIBELI harus punya modalnya ──────────────────────

  Diminta pemiliknya 18 Okt 2026: "kalau kita membeli bukan dari anakan
  sendiri, saat memasukkan data perlu mencantumkan harga beli supaya bisa
  menentukan HPP saat nanti dijual".

  Keadaan saat itu: 47 kura beli tanpa harga beli sama sekali — termasuk
  tiga Sulcata Albino yang baru saja dimasukkan — dan saringan "Data Belum
  Lengkap" menghitungnya NOL, karena kolom itu memang tidak pernah
  diperiksa. Satu-satunya tempat mengisinya adalah SaleWizard, saat menjual:
  berbulan-bulan sesudah pembeliannya, dari ingatan.

  Yang dijaga di sini: aturan "dibeli" di pemeriksa kelengkapan SAMA dengan
  aturan yang dipakai perhitungan HPP (lahirDiFarm). Kalau keduanya berpisah,
  ada kura yang diminta harganya di satu layar tetapi dianggap hasil sendiri
  oleh layar yang menghitung modalnya — dan selisih itu tidak akan terlihat
  sampai ada yang menjual kura tersebut.
*/
const HPPK = await import(`file://${join(dir, "hpp.cjs")}`).then((m) => m.default || m);
const cekHarga = LG.INCOMPLETE_CHECKS.tortoise.fields.find((f) => f.key === "purchase_price");
if (!cekHarga) temuan.push("harga beli: pemeriksa kelengkapan tidak punya kolom purchase_price");

const hargaUjiKura = [
  // [nama, kura, lengkap?]
  ["beli lokal tanpa harga (47 kura nyata)", { source: "beli_lokal", code: "A40", purchase_price: null }, false],
  ["Sulcata Albino yang baru dimasukkan", { source: "beli_lokal", code: "SA01", purchase_price: null }, false],
  ["beli lokal dengan harga", { source: "beli_lokal", code: "A40", purchase_price: 2500000 }, true],
  // Nol adalah jawaban yang SAH: hadiah dan warisan memang bermodal nol.
  // Memeriksanya dengan `!!` akan menandainya belum lengkap selamanya.
  ["hadiah, dicatat nol", { source: "beli_lokal", code: "X1", purchase_price: 0 }, true],
  ["impor dengan harga", { source: "import", code: "B106", purchase_price: 8000000 }, true],
  ["impor tanpa harga", { source: "import", code: "B106", purchase_price: null }, false],
  // Hasil tetasan sendiri: modalnya biaya induk, bukan harga beli.
  ["hasil sendiri", { source: "hasil_sendiri", code: "BB-2026049", purchase_price: null }, true],
  // Kode BB- tetap terbaca hasil sendiri walau source-nya tidak diisi —
  // aturan yang sama dipakai hppKura.
  ["kode BB- tanpa source", { source: "", code: "BB-2026001", purchase_price: null }, true],
  ["teks kosong sama dengan belum diisi", { source: "wc", code: "A45", purchase_price: "" }, false],
];
for (const [nama, kura, lengkap] of hargaUjiKura) {
  const dapat = cekHarga ? !!cekHarga.check(kura) : false;
  if (dapat !== lengkap) {
    temuan.push(`harga beli "${nama}": ${dapat ? "lengkap" : "belum lengkap"}, seharusnya ${lengkap ? "lengkap" : "belum lengkap"}`);
  }
}
/* Aturannya harus BENAR-BENAR fungsi yang sama, bukan salinan yang mirip. */
for (const [nama, kura] of hargaUjiKura.map((x) => [x[0], x[1]])) {
  const kelengkapanBilangDibeli = cekHarga && !cekHarga.check({ ...kura, purchase_price: null });
  const hppBilangDibeli = !HPPK.lahirDiFarm(kura);
  if (kelengkapanBilangDibeli !== hppBilangDibeli) {
    temuan.push(`harga beli "${nama}": kelengkapan dan hitungan HPP tidak sepakat kura ini dibeli atau hasil sendiri`);
  }
}

/*
  ── LAYAR ISIAN MASSAL HARGA BELI ──────────────────────────────────────────

  19 Okt 2026: 44 dari 123 kura yang dibeli belum ada harga belinya, dan
  satu-satunya tempat mengisinya adalah dialog kura satu per satu. Angka itu
  juga yang menahan hitungan lain — selisih nilai aset terhadap modal di
  beranda hanya bisa dihitung dari 91 ekor yang punya kedua angkanya.

  Yang dijaga di sini adalah SATU hal di atas segalanya: daftar "belum ada
  harga belinya" di layar isian harus sama persis dengan daftar yang ditandai
  pemeriksa kelengkapan. Dua daftar yang berbeda sedikit menghasilkan keadaan
  yang paling membingungkan dari semuanya — layar isian berkata selesai
  sementara Data Belum Lengkap masih menandai, atau sebaliknya — dan tidak
  ada yang bisa tahu mana yang benar tanpa membuka kodenya.
*/
const HBK = await import(`file://${join(dir, "hargabeli.cjs")}`).then((m) => m.default || m);

const hbUji = [
  // [nama, kura, "sudah ada harganya"?]
  ["harga tercatat", { purchase_price: 8_000_000 }, true],
  // Nol SAH: hadiah dan warisan memang bermodal nol.
  ["hadiah dicatat nol", { purchase_price: 0 }, true],
  ["belum diisi", { purchase_price: null }, false],
  ["tidak ada kolomnya", {}, false],
  ["teks kosong", { purchase_price: "" }, false],
  // Teks angka dari formulir tetap terbaca; teks bukan angka tidak.
  ["teks angka dari formulir", { purchase_price: "8000000" }, true],
  ["teks bukan angka", { purchase_price: "entah" }, false],
];
for (const [nama, k, ada] of hbUji) {
  if (HBK.adaHargaBeli(k) !== ada) {
    temuan.push(`ada harga beli "${nama}": ${HBK.adaHargaBeli(k)}, seharusnya ${ada}`);
  }
}

const HB_KAWANAN = [
  { id: "1", code: "A40", status: "aktif", source: "beli_lokal", purchase_price: null },
  { id: "2", code: "A41", status: "aktif", source: "tidak_diketahui", purchase_price: null },
  { id: "3", code: "B6",  status: "aktif", source: "wc", purchase_price: null },
  { id: "4", code: "B1",  status: "aktif", source: "wc", purchase_price: 8_000_000 },
  { id: "5", code: "X1",  status: "aktif", source: "beli_lokal", purchase_price: 0 },      // hadiah: lengkap
  /* Hasil tetasan sendiri: modalnya biaya induk, tidak ditagih di sini. */
  { id: "6", code: "BB-2026049", status: "aktif", source: "", purchase_price: null },
  { id: "7", code: "F99", status: "aktif", source: "hasil_sendiri", purchase_price: null },
  /* Sudah keluar dari peternakan: bukan urusan layar ini lagi. */
  { id: "8", code: "B18", status: "terjual", source: "wc", purchase_price: null },
  { id: "9", code: "B119", status: "mati", source: "wc", purchase_price: null },
  { id: "10", code: "Z1", status: "aktif", source: "wc", purchase_price: null, is_archived: true },
];
const hbKosong = HBK.kuraTanpaHargaBeli(HB_KAWANAN);
const hbLengkap = HBK.kelengkapanHargaBeli(HB_KAWANAN);

/* Lima ekor dibeli: A40, A41, B6, B1, dan X1. X1 yang bermodal NOL ikut
   dihitung dibeli — itu justru pokoknya: hadiah tetap seekor kura yang
   diperoleh, dan nolnya adalah jawaban, bukan kekosongan. Dua di antaranya
   sudah berharga (B1 delapan juta, X1 nol), jadi 2/5 = 40%. */
const hbKawananUji = [
  ["kura dibeli", HBK.kuraDibeli(HB_KAWANAN).length, 5],
  ["belum ada harganya", hbKosong.length, 3],
  ["kelengkapan ada", hbLengkap.ada, 2],
  ["kelengkapan kosong", hbLengkap.kosong, 3],
  ["kelengkapan dari", hbLengkap.dari, 5],
  ["persen", hbLengkap.persen, 40],
];
for (const [nama, dapat, harap] of hbKawananUji) {
  if (dapat !== harap) temuan.push(`harga beli massal ${nama}: ${dapat}, seharusnya ${harap}`);
}
/* Anakan sendiri tidak boleh ikut ditagih — baik lewat source maupun lewat
   kode BB-, dua jalur yang dipakai lahirDiFarm. */
for (const kode of ["BB-2026049", "F99"]) {
  if (hbKosong.some((k) => k.code === kode)) temuan.push(`harga beli massal: ${kode} (hasil sendiri) ikut ditagih harga beli`);
}
/* Yang sudah keluar peternakan juga tidak. */
for (const kode of ["B18", "B119", "Z1"]) {
  if (hbKosong.some((k) => k.code === kode)) temuan.push(`harga beli massal: ${kode} sudah keluar peternakan tetapi ikut ditagih`);
}
/* Kawanan kosong: 100%, BUKAN 0% — bilah nol pada pekerjaan yang tidak ada
   akan menagih selamanya tanpa satu baris pun untuk diisi. */
if (HBK.kelengkapanHargaBeli([]).persen !== 100) {
  temuan.push(`harga beli massal: kawanan kosong memberi ${HBK.kelengkapanHargaBeli([]).persen}%, seharusnya 100%`);
}

/* Dikelompokkan per sumber, terbanyak lebih dulu, dan sumber kosong jatuh ke
   "tidak dicatat" alih-alih membentuk rombongan tanpa nama. */
const hbGrup = HBK.perSumberHargaBeli([
  ...HB_KAWANAN,
  { id: "11", code: "A42", status: "aktif", source: "beli_lokal", purchase_price: null },
  { id: "12", code: "A43", status: "aktif", source: "", purchase_price: null },
]);
if (hbGrup[0]?.sumber !== "beli_lokal" || hbGrup[0]?.isi.length !== 2) {
  temuan.push(`harga beli massal: rombongan teratas "${hbGrup[0]?.sumber}" ${hbGrup[0]?.isi.length} ekor, seharusnya beli_lokal 2 ekor`);
}
if (!hbGrup.some((g) => g.sumber === "tidak_diketahui" && g.isi.some((k) => k.code === "A43"))) {
  temuan.push("harga beli massal: sumber kosong tidak jatuh ke \"tidak_diketahui\"");
}
if (hbGrup.reduce((t, g) => t + g.isi.length, 0) !== 5) {
  temuan.push(`harga beli massal: ${hbGrup.reduce((t, g) => t + g.isi.length, 0)} ekor terkelompok, seharusnya 5`);
}

/*
  Dan inilah penjaga yang sebenarnya penting: daftar layar isian SAMA PERSIS
  dengan yang ditandai Data Belum Lengkap. Diperiksa ekor demi ekor, bukan
  dengan membandingkan jumlahnya — dua daftar berukuran sama yang isinya
  berbeda adalah kegagalan yang paling sulit terlihat.
*/
for (const k of HBK.kuraDibeli(HB_KAWANAN)) {
  const layarMenagih = hbKosong.some((x) => x.id === k.id);
  const kelengkapanMenandai = cekHarga ? !cekHarga.check(k) : false;
  if (layarMenagih !== kelengkapanMenandai) {
    temuan.push(`harga beli massal "${k.code}": layar isian ${layarMenagih ? "menagih" : "tidak menagih"}, Data Belum Lengkap ${kelengkapanMenandai ? "menandai" : "tidak menandai"}`);
  }
}

/*
  ── "HASIL SENDIRI" TIDAK BOLEH DISIMPAN TANPA TANGGAL MENETAS ─────────────

  Pemiliknya (19 Okt 2026) memilih menentukan per ekor: sebagian dari 44 kura
  itu dibeli, sebagian hasil tetasan sendiri. Jawaban kedua mengubah `source`
  menjadi hasil_sendiri — dan di situlah jebakannya.

  `bulanDiFarm` memilih tanggal mulainya DARI source yang sama:

      lahirDiFarm(kura) ? kura.birth_date : (kura.purchase_date || kura.created_date)

  Kura yang ditandai hasil sendiri tetapi birth_date-nya kosong mendapat nol
  bulan di peternakan, dan HPP-nya kehilangan SELURUH biaya pemeliharaan.
  Angkanya tidak error, tidak kosong, dan tidak ditandai apa pun — ia hanya
  terlalu kecil, ke arah yang membuat margin penjualan terlihat lebih baik.

  Ketiga belas kura yang sumbernya "tidak diketahui" justru yang birth_date-nya
  juga kosong, jadi ini bukan kemungkinan teoretis — itu keadaan awal mereka.
*/
const hariIniHB = new Date("2026-10-19T00:00:00Z");
const kuraSendiri = { id: "s", code: "F27", source: "tidak_diketahui", purchase_price: null };

const niatUji = [
  // [nama, isian, siap?, jenis]
  ["harga diisi", { jenis: "harga", harga: "8000000" }, true, "harga"],
  ["harga nol", { jenis: "harga", harga: "0" }, true, "harga"],
  ["harga kosong", { jenis: "harga", harga: "" }, false, "harga"],
  ["harga bukan angka", { jenis: "harga", harga: "delapan juta" }, false, "harga"],
  ["harga minus", { jenis: "harga", harga: "-5000" }, false, "harga"],
  ["jenis tidak disebut sama dengan harga", { harga: "7000000" }, true, "harga"],
  // Jawaban kedua: TANPA tanggal tidak siap, apa pun isinya.
  ["hasil sendiri tanpa tanggal", { jenis: "sendiri", lahir: "" }, false, "sendiri"],
  ["hasil sendiri tanggal separuh", { jenis: "sendiri", lahir: "2024-05" }, false, "sendiri"],
  ["hasil sendiri tanggal tak masuk akal", { jenis: "sendiri", lahir: "2024-13-40" }, false, "sendiri"],
  ["hasil sendiri bertanggal", { jenis: "sendiri", lahir: "2024-05-12" }, true, "sendiri"],
  // Tanggal di MASA DEPAN: bulanDiFarm negatif, dan HPP ikut bertanda minus.
  ["hasil sendiri tanggal besok", { jenis: "sendiri", lahir: "2026-10-20" }, false, "sendiri"],
  ["hasil sendiri hari ini", { jenis: "sendiri", lahir: "2026-10-19" }, true, "sendiri"],
  // Harga yang sudah diketik TIDAK membuat baris hasil sendiri jadi siap.
  ["hasil sendiri, harga tersisa dari sebelumnya", { jenis: "sendiri", harga: "8000000", lahir: "" }, false, "sendiri"],
];
for (const [nama, isi, siap, jenis] of niatUji) {
  const n = HBK.muatanIsian(isi, kuraSendiri, hariIniHB);
  if (n.siap !== siap) temuan.push(`isian harga beli "${nama}": siap=${n.siap}, seharusnya ${siap}`);
  if (n.jenis !== jenis) temuan.push(`isian harga beli "${nama}": jenis="${n.jenis}", seharusnya "${jenis}"`);
  if (!n.siap && n.muatan !== null) temuan.push(`isian harga beli "${nama}": belum siap tetapi membawa muatan`);
  if (!n.siap && !n.sebab) temuan.push(`isian harga beli "${nama}": belum siap tanpa menyebut sebabnya`);
}

/* Muatannya tepat: harga mengirim purchase_price saja, hasil sendiri mengirim
   source + birth_date — dan TIDAK mengirim purchase_price nol, yang akan
   terbaca "gratis" alih-alih "modalnya biaya induk". */
const mHarga = HBK.muatanIsian({ jenis: "harga", harga: "8000000" }, kuraSendiri, hariIniHB).muatan;
if (mHarga.purchase_price !== 8_000_000) temuan.push(`isian harga beli: muatan harga ${JSON.stringify(mHarga)}`);
if ("source" in mHarga || "birth_date" in mHarga) temuan.push("isian harga beli: jawaban harga ikut mengubah source/birth_date");

const mSendiri = HBK.muatanIsian({ jenis: "sendiri", lahir: "2024-05-12" }, kuraSendiri, hariIniHB).muatan;
if (mSendiri.source !== "hasil_sendiri") temuan.push(`isian harga beli: muatan hasil sendiri source="${mSendiri.source}"`);
if (mSendiri.birth_date !== "2024-05-12") temuan.push(`isian harga beli: muatan hasil sendiri birth_date="${mSendiri.birth_date}"`);
if ("purchase_price" in mSendiri) temuan.push("isian harga beli: hasil sendiri ikut menulis purchase_price — nol akan terbaca \"gratis\"");

/* Asal genetik diisi CB hanya bila MASIH KOSONG. Hasil tetasan sendiri memang
   captive bred, dan aturan yang sama sudah dipakai mengklasifikasi 99 kura —
   tetapi keputusan yang sudah diambil pemiliknya tidak ditimpa. */
if (mSendiri.asal_genetik !== "cb") temuan.push("isian harga beli: asal genetik kosong tidak ikut diisi cb");
const mSudahWC = HBK.muatanIsian({ jenis: "sendiri", lahir: "2024-05-12" },
  { ...kuraSendiri, asal_genetik: "wc" }, hariIniHB).muatan;
if ("asal_genetik" in mSudahWC) temuan.push("isian harga beli: asal genetik yang sudah ditentukan ikut ditimpa");

/*
  Dan penutupnya: baris yang ditandai hasil sendiri HARUS berhenti ditagih
  oleh pemeriksa kelengkapan sesudah muatannya diterapkan. Diperiksa dengan
  menerapkan muatannya ke kuranya, bukan dengan percaya pada niatnya —
  muatan yang benar menurut layar tetapi tidak cukup bagi pemeriksa akan
  membuat baris itu kembali muncul besok, dan tidak ada yang tahu kenapa.
*/
const kuraSesudah = { ...kuraSendiri, ...mSendiri };
if (cekHarga && !cekHarga.check(kuraSesudah)) {
  temuan.push("isian harga beli: sesudah ditandai hasil sendiri, Data Belum Lengkap MASIH menagih harga belinya");
}
if (HPPK.bulanDiFarm(kuraSesudah, hariIniHB) <= 0) {
  temuan.push(`isian harga beli: sesudah ditandai hasil sendiri, umur di peternakan ${HPPK.bulanDiFarm(kuraSesudah, hariIniHB)} bulan — HPP kehilangan biaya pemeliharaannya`);
}

/*
  ── KURA BARU: teks kosong tidak boleh masuk kolom angka ───────────────────

  18 Okt 2026 pemiliknya tidak bisa memasukkan Sulcata Albino yang baru
  dibeli: tombol Simpan berputar terus, tanpa pesan. Tidak satu pun kura
  tercatat lewat formulir itu sejak 14 Juli.

  Sebabnya satu baris di keadaan awal formulir — `proven_year: ""` — yang
  ikut terkirim ke kolom bertipe ANGKA selama kura itu bukan proven breeder.
  Server menolak seluruh permintaan dengan 422, dan penolakannya tidak
  pernah ditangkap, jadi `setSaving(false)` tidak pernah tercapai.

  Dibuktikan dengan mengirim muatan formulir apa adanya ke API: dengan
  `proven_year: ""` ditolak 422, tanpa baris itu tersimpan.

  Yang dijaga di sini: setiap kolom angka dan tanggal di skema Tortoise
  mengubah teks kosong jadi `null` — `null`, bukan dibuang, supaya
  MENGOSONGKAN tanggal yang sudah terisi tetap benar-benar mengosongkannya.
*/
const BK = await import(`file://${join(dir, "bersihkura.cjs")}`).then((m) => m.default || m);

/* Muatan persis seperti yang dikirim formulir untuk kura baru. */
const kuraBaru = BK.bersihkanKura({
  name: "Albino 1", code: "ALB-1", gender: "", morph: "albino",
  species: "sulcata", source: "beli_lokal",
  is_proven: false, proven_year: "", birth_date: "", purchase_date: "",
  status: "aktif", enclosure: "W1", notes: "",
});
const bersihUji = [
  ["proven_year", null],
  ["birth_date", null],
  ["purchase_date", null],
  // Teks kosong bukan nilai enum yang dikenali siapa pun; anakan dari
  // EggGrid selalu "belum_diketahui", dan kura dari formulir kini sama.
  ["gender", "belum_diketahui"],
  // Yang bukan kolom angka/tanggal tidak boleh ikut berubah.
  ["notes", ""],
  ["morph", "albino"],
  ["enclosure", "W1"],
  ["is_proven", false],
];
for (const [kolom, harap] of bersihUji) {
  if (kuraBaru[kolom] !== harap) {
    temuan.push(`bersihkan kura: ${kolom} = ${JSON.stringify(kuraBaru[kolom])}, seharusnya ${JSON.stringify(harap)}`);
  }
}

/* Angka yang DITULIS tetap jadi angka, bukan teks. */
const kuraProven = BK.bersihkanKura({ proven_year: "2024", weight_grams: "3500", shell_length_cm: "28,5" });
if (kuraProven.proven_year !== 2024) temuan.push(`bersihkan kura: proven_year "2024" jadi ${JSON.stringify(kuraProven.proven_year)}, seharusnya angka 2024`);
if (kuraProven.weight_grams !== 3500) temuan.push(`bersihkan kura: weight_grams "3500" jadi ${JSON.stringify(kuraProven.weight_grams)}, seharusnya angka 3500`);
/* "28,5" bukan angka yang bisa dibaca Number() — jadi null, BUKAN NaN.
   NaN ditolak server dengan pesan yang sama membingungkannya. */
if (kuraProven.shell_length_cm !== null) temuan.push(`bersihkan kura: "28,5" jadi ${String(kuraProven.shell_length_cm)}, seharusnya null (bukan NaN)`);

/* Nol dan tanggal yang sah TIDAK boleh ikut dikosongkan. */
const kuraNol = BK.bersihkanKura({ weight_grams: 0, purchase_price: "0", birth_date: "2020-01-01" });
if (kuraNol.weight_grams !== 0) temuan.push(`bersihkan kura: berat 0 jadi ${JSON.stringify(kuraNol.weight_grams)}, seharusnya tetap 0`);
if (kuraNol.purchase_price !== 0) temuan.push(`bersihkan kura: harga "0" jadi ${JSON.stringify(kuraNol.purchase_price)}, seharusnya angka 0`);
if (kuraNol.birth_date !== "2020-01-01") temuan.push(`bersihkan kura: tanggal sah ikut dikosongkan`);

/* Kolom yang tidak dikirim TIDAK ditambahkan. */
const kuraSedikit = BK.bersihkanKura({ name: "X" });
if ("proven_year" in kuraSedikit || "gender" in kuraSedikit) {
  temuan.push("bersihkan kura: kolom yang tidak dikirim malah ditambahkan");
}

/* Spasi saja sama dengan kosong. */
if (BK.bersihkanKura({ proven_year: "   " }).proven_year !== null) {
  temuan.push("bersihkan kura: proven_year berisi spasi tidak dijadikan null");
}

/* Setiap kolom di daftar memang ada di skema Tortoise — salah ketik di
   daftarnya berarti kolom yang sebenarnya tetap lolos sebagai teks kosong. */
{
  const skema = JSON.parse(kupasKomentar(readFileSync(join(AKAR, "base44/entities/Tortoise.jsonc"), "utf8")));
  for (const k of BK.KOLOM_ANGKA) {
    if (skema.properties?.[k]?.type !== "number") temuan.push(`bersihkan kura: KOLOM_ANGKA "${k}" bukan number di skema Tortoise`);
  }
  for (const k of BK.KOLOM_TANGGAL) {
    if (skema.properties?.[k]?.format !== "date") temuan.push(`bersihkan kura: KOLOM_TANGGAL "${k}" bukan tanggal di skema Tortoise`);
  }
  /* Dan sebaliknya: kolom angka/tanggal BARU di skema harus ikut didaftar,
     kalau tidak cacat yang sama kembali lewat kolom yang lain. */
  for (const [k, v] of Object.entries(skema.properties || {})) {
    if (v?.type === "number" && !BK.KOLOM_ANGKA.includes(k)) temuan.push(`bersihkan kura: kolom angka "${k}" ada di skema tapi tidak didaftar`);
    if (v?.format === "date" && !BK.KOLOM_TANGGAL.includes(k)) temuan.push(`bersihkan kura: kolom tanggal "${k}" ada di skema tapi tidak didaftar`);
  }
}

/*
  ── KEANDALAN SUPPLIER: peringkat dari pengiriman yang BENAR-BENAR tercatat ─

  Sampai 18 Okt 2026 tidak ada satu pun barang masuk yang menunjuk balik ke
  entitas Supplier — kolomnya teks bebas dan nol baris terisi. Layar Harga
  karena itu mengatakan terus terang bahwa yang diurutkannya HARGA, bukan
  keandalan. `supplier_id` di StockMovement menutup jarak itu.

  Yang dijaga di sini adalah hal-hal yang membuat peringkat semacam ini
  berbohong dengan rapi:

  · Supplier yang BELUM pernah mengirim harus tetap muncul. Menyaringnya
    membuat daftar terbaca seperti semua supplier pernah datang — padahal
    yang paling perlu dilihat pemiliknya justru yang didaftarkan lalu
    menghilang.
  · Satu pengiriman tidak membuktikan irama apa pun. Menyebut supplier
    "tidak tepat janji" karena baru sekali datang adalah tuduhan yang tidak
    dimiliki datanya — jawabannya harus `null`, bukan `false`.
  · Barang keluar, data uji, dan baris yang dikecualikan dari laporan tidak
    boleh terhitung sebagai pengiriman.
*/
const PS = await import(`file://${join(dir, "pasar.cjs")}`).then((m) => m.default || m);
const KINI_PS = new Date("2026-10-18T00:00:00Z");
const sup = (id, nama, rutin, irama) => ({ id, name: nama, hp_whatsapp: "0812", rutin_kirim: rutin, irama_kirim: irama });
const gerak = (supplier_id, date, lain = {}) => ({ type: "masuk", supplier_id, date, total_value: 100, ...lain });

const SUP_UJI = [
  sup("s1", "Mingguan Tepat", true, "mingguan"),
  sup("s2", "Mingguan Molor", true, "mingguan"),
  sup("s3", "Baru Sekali", true, "mingguan"),
  sup("s4", "Tanpa Janji", false, ""),
  sup("s5", "Belum Pernah", true, "harian"),
];
const GERAK_UJI = [
  // s1: tiap 7 hari persis → rata-rata 7, janji 7 → tepat.
  gerak("s1", "2026-10-01"), gerak("s1", "2026-10-08"), gerak("s1", "2026-10-15"),
  // s2: tiap 20 hari, janji 7 → di luar toleransi 1,5×.
  gerak("s2", "2026-08-29"), gerak("s2", "2026-09-18"), gerak("s2", "2026-10-08"),
  // s3: sekali saja — tidak cukup untuk menilai irama.
  gerak("s3", "2026-10-10"),
  // s4: dua kali, tanpa janji → tidak ada yang bisa dibandingkan.
  gerak("s4", "2026-10-01"), gerak("s4", "2026-10-05"),
  // Yang TIDAK boleh terhitung:
  { type: "keluar", supplier_id: "s5", date: "2026-10-17", total_value: 100 },
  gerak("s5", "2026-10-17", { is_test_data: true }),
  gerak("s5", "2026-10-16", { excluded_from_reports: true }),
  gerak("", "2026-10-17"),
  gerak("s99", "2026-10-17"),
  // Dua baris pada TANGGAL yang sama = satu pengiriman: satu kedatangan
  // sering berisi beberapa jenis barang, dan menghitungnya dua kali membuat
  // supplier terlihat dua kali lebih sering datang daripada kenyataannya.
  gerak("s1", "2026-10-15", { total_value: 50 }),
];
const andal = PS.keandalanSupplier({ movements: GERAK_UJI, suppliers: SUP_UJI, hariIni: KINI_PS });
const cari = (id) => andal.find((a) => a.id === id);

const andalUji = [
  // [id, pengiriman, rataJeda, tepatJanji, hariSejakTerakhir]
  ["s1", 3, 7, true, 3],
  ["s2", 3, 20, false, 10],
  ["s3", 1, null, null, 8],
  ["s4", 2, 4, null, 13],
  ["s5", 0, null, null, null],
];
for (const [id, kirim, jeda, janji, sejak] of andalUji) {
  const a = cari(id);
  if (!a) { temuan.push(`keandalan supplier: ${id} tidak ada di hasil`); continue; }
  if (a.pengiriman !== kirim) temuan.push(`keandalan ${a.nama}: ${a.pengiriman} pengiriman, seharusnya ${kirim}`);
  if (a.rataJeda !== jeda) temuan.push(`keandalan ${a.nama}: rata-rata jeda ${a.rataJeda}, seharusnya ${jeda}`);
  if (a.tepatJanji !== janji) temuan.push(`keandalan ${a.nama}: tepatJanji ${a.tepatJanji}, seharusnya ${janji}`);
  if (a.hariSejakTerakhir !== sejak) temuan.push(`keandalan ${a.nama}: ${a.hariSejakTerakhir} hari sejak terakhir, seharusnya ${sejak}`);
}
/* Semua supplier terdaftar ikut, termasuk yang nol pengiriman. */
if (andal.length !== SUP_UJI.length) temuan.push(`keandalan supplier: ${andal.length} baris, seharusnya ${SUP_UJI.length} (yang belum pernah kirim ikut)`);
/* Nilai yang dijumlahkan hanya dari baris yang sah: 100+100+100+50. */
if (cari("s1")?.nilai !== 350) temuan.push(`keandalan s1: nilai ${cari("s1")?.nilai}, seharusnya 350`);
/* Baris yang ditolak tidak menyumbang nilai sepeser pun. */
if (cari("s5")?.nilai !== 0) temuan.push(`keandalan s5: nilai ${cari("s5")?.nilai}, seharusnya 0 — barang keluar/data uji ikut terhitung`);
/* Yang paling sering kirim di atas; yang belum pernah di bawah. */
if (andal[0].pengiriman < andal[andal.length - 1].pengiriman) temuan.push("keandalan supplier: urutannya tidak dari yang paling sering kirim");
if (andal[andal.length - 1].id !== "s5") temuan.push(`keandalan supplier: baris terakhir ${andal[andal.length - 1].id}, seharusnya s5 (belum pernah kirim)`);
/* Tanpa data sama sekali: daftar kosong, bukan error. */
if (PS.keandalanSupplier().length !== 0) temuan.push("keandalan supplier: tanpa argumen tidak mengembalikan daftar kosong");

/*
  ── INISIATIF DIKELOMPOKKAN: satu keputusan untuk banyak catatan ───────────

  Antrean 12 Okt 2026 berisi 303 catatan tetapi hanya 79 judul, dari dua
  orang, sepanjang 94 hari. Yang diuji di sini dua hal yang paling mudah
  salah:

  1. Pengelompokannya menyatukan pekerjaan yang sama ditulis beda ("Pakan
     adabra" / "Kasik pakan adabra" — 62 catatan) tanpa menyatukan pekerjaan
     yang berbeda.

  2. Kuota harian menumpuk SAMBIL BERJALAN. Batasnya berlaku per orang per
     tanggal; menghitung tiap catatan terhadap potret kuota yang sama membuat
     dua catatan sehari masing-masing melihat kuota penuh lalu bersama-sama
     melewatinya. Pada data sungguhan ini bukan kasus teori: 4 kelompok
     teratas @15 poin meminta 3.075 dan hanya 2.670 yang boleh keluar.
*/
const KI = await import(`file://${join(dir, "kelompok.cjs")}`).then((m) => m.default || m);
const SET_INI = { poin_tambahan_maks_harian: 30, poin_tambahan_opsi: [0, 5, 10, 15] };
const log = (id, judul, tgl, email = "a@x") => ({
  id, item_label: judul, period_key: tgl, done_by_email: email, done_by: email,
  is_extra: true, approval_status: "pending",
});

const kelUji = KI.kelompokkanInisiatif([
  log("1", "Pakan adabra", "2026-10-01"),
  log("2", "Kasik pakan adabra", "2026-10-02"),
  log("3", "Cari rumput", "2026-10-03"),
]);
if (kelUji.length !== 2) temuan.push(`kelompok inisiatif: ${kelUji.length} kelompok, seharusnya 2`);
const kPakan = kelUji.find((k) => k.judul.some((j) => j.includes("adabra")));
if (!kPakan || kPakan.jumlah !== 2) temuan.push("kelompok inisiatif: 'Pakan adabra' dan 'Kasik pakan adabra' tidak disatukan");
if (kPakan && kPakan.judul.length !== 2) temuan.push("kelompok inisiatif: judul anggotanya tidak dibawa keluar semua");

/*
  Pekerjaan yang NYARIS tertukar harus tetap terpisah.

  Pasangan ini bukan karangan: lib/miripTugas.js mencatatnya sebagai salah
  satu dari empat kecocokan salah yang membuat ambangnya dinaikkan ke 0,6 —
  "Bersihkan tempat cuci rumput" (30 catatan) sempat tercocokkan dengan
  "Bersihkan rumput di pagar". Tanpa kasus ini, melonggarkan ambang sampai
  0,2 pun tidak menjatuhkan satu uji pun: "Cari rumput" dan "Pakan adabra"
  memang tidak punya satu kata pun yang sama, jadi ia bukan penjaga ambang.
  Ditemukan lewat uji merah, 12 Okt 2026.
*/
const kelDekat = KI.kelompokkanInisiatif([
  log("x", "Bersihkan tempat cuci rumput", "2026-10-01"),
  log("y", "Bersihkan rumput di pagar", "2026-10-02"),
]);
if (kelDekat.length !== 2) {
  temuan.push(`kelompok inisiatif: "cuci rumput" dan "rumput di pagar" disatukan — ambang kemiripannya terlalu longgar`);
}

/* Dua catatan sehari, 15 poin, batas 30 → keduanya penuh. */
const satuHari = KI.kelompokkanInisiatif([log("a", "Cari rumput", "2026-10-01"), log("b", "Cari rumput", "2026-10-01")]);
const r2 = KI.rencanaPemberian({ kelompok: satuHari, pilihan: { [satuHari[0].kunci]: 15 }, logsLain: [], settings: SET_INI });
if (r2.totalDiberikan !== 30) temuan.push(`kelompok inisiatif: 2 catatan sehari @15 memberi ${r2.totalDiberikan}, seharusnya 30`);

/* TIGA catatan sehari → yang ketiga kena batas. Ini yang membedakan rencana
   yang menumpuk dari rencana yang membaca potret kuota yang sama. */
const tigaHari = KI.kelompokkanInisiatif([
  log("a", "Cari rumput", "2026-10-01"), log("b", "Cari rumput", "2026-10-01"), log("c", "Cari rumput", "2026-10-01"),
]);
const r3 = KI.rencanaPemberian({ kelompok: tigaHari, pilihan: { [tigaHari[0].kunci]: 15 }, logsLain: [], settings: SET_INI });
if (r3.totalDiberikan !== 30) temuan.push(`kelompok inisiatif: 3 catatan sehari @15 memberi ${r3.totalDiberikan}, seharusnya 30 (yang ketiga kena batas)`);
if (r3.jumlahTerpotong !== 1) temuan.push(`kelompok inisiatif: ${r3.jumlahTerpotong} baris terpotong, seharusnya 1`);

/* Hari berbeda → masing-masing dapat kuota sendiri. */
const beda = KI.kelompokkanInisiatif([log("a", "Cari rumput", "2026-10-01"), log("b", "Cari rumput", "2026-10-02"), log("c", "Cari rumput", "2026-10-03")]);
const r4 = KI.rencanaPemberian({ kelompok: beda, pilihan: { [beda[0].kunci]: 15 }, logsLain: [], settings: SET_INI });
if (r4.totalDiberikan !== 45) temuan.push(`kelompok inisiatif: 3 hari berbeda @15 memberi ${r4.totalDiberikan}, seharusnya 45`);

/* Orang berbeda pada hari yang sama → kuota masing-masing. */
const duaOrang = KI.kelompokkanInisiatif([
  log("a", "Cari rumput", "2026-10-01", "a@x"), log("b", "Cari rumput", "2026-10-01", "a@x"),
  log("c", "Cari rumput", "2026-10-01", "b@x"), log("d", "Cari rumput", "2026-10-01", "b@x"),
]);
const r5 = KI.rencanaPemberian({ kelompok: duaOrang, pilihan: { [duaOrang[0].kunci]: 15 }, logsLain: [], settings: SET_INI });
if (r5.totalDiberikan !== 60) temuan.push(`kelompok inisiatif: 2 orang × 2 catatan @15 memberi ${r5.totalDiberikan}, seharusnya 60`);

/* Poin yang SUDAH disetujui hari itu ikut memakan kuota. */
const r6 = KI.rencanaPemberian({
  kelompok: satuHari, pilihan: { [satuHari[0].kunci]: 15 },
  logsLain: [{ id: "lama", is_extra: true, approval_status: "approved", done_by_email: "a@x", period_key: "2026-10-01", poin_earned: 20 }],
  settings: SET_INI,
});
if (r6.totalDiberikan !== 10) temuan.push(`kelompok inisiatif: dengan 20 poin terpakai, 2 catatan @15 memberi ${r6.totalDiberikan}, seharusnya 10`);

/* Kelompok tanpa angka TIDAK ikut direncanakan — penilai belum memutuskan. */
const r7 = KI.rencanaPemberian({ kelompok: kelUji, pilihan: {}, logsLain: [], settings: SET_INI });
if (r7.jumlahCatatan !== 0) temuan.push(`kelompok inisiatif: kelompok tanpa pilihan ikut direncanakan (${r7.jumlahCatatan} baris)`);

/* Nol yang DIPILIH tetap direncanakan: "nol poin" adalah keputusan,
   berbeda dari "belum diputuskan". */
const r8 = KI.rencanaPemberian({ kelompok: satuHari, pilihan: { [satuHari[0].kunci]: 0 }, logsLain: [], settings: SET_INI });
if (r8.jumlahCatatan !== 2) temuan.push(`kelompok inisiatif: pilihan 0 poin tidak direncanakan (${r8.jumlahCatatan} baris)`);

/*
  ── KLUSTER PENYAKIT: yang lama berhenti meminta tindakan ──────────────────

  Kartu kluster di beranda berbunyi "Periksa pergantian pakan, cuaca, atau
  kualitas air pada tanggal 22 Jul 2026". Dideteksi tanpa batas waktu sama
  sekali, jadi pada 12 Okt 2026 ia masih meminta sesuatu yang mustahil — dan
  satu-satunya cara menghilangkannya adalah × yang disimpan per peramban.

  Yang diuji di sini: batasnya dihitung dari tanggal TERAKHIR kluster, bukan
  tanggal pertamanya. Kluster yang MULAI 20 hari lalu tetapi kasus terakhirnya
  kemarin masih berjalan, dan menyembunyikannya justru kebalikan dari yang
  dimaksud.
*/
const KL = await import(`file://${join(dir, "kluster.cjs")}`).then((m) => m.default || m);
const KINI = new Date("2026-10-12T00:00:00Z");
const klusterUji = [
  ["kluster Juli yang nyata (82 hari)", { end_date: "2026-07-22" }, false],
  ["tepat di batas 14 hari", { end_date: "2026-09-28" }, true],
  ["sehari lewat batas", { end_date: "2026-09-27" }, false],
  ["kemarin", { end_date: "2026-10-11" }, true],
  // Mulai lama, kasus terakhirnya kemarin: MASIH berjalan.
  ["mulai 20 hari lalu, kasus terakhir kemarin", { start_date: "2026-09-22", end_date: "2026-10-11" }, true],
  // Tanggal di masa depan (salah ketik) tetap tampil: itu justru perlu dilihat.
  ["tanggal besok", { end_date: "2026-10-13" }, true],
  ["tanpa tanggal", {}, false],
];
for (const [nama, k, harap] of klusterUji) {
  const lolos = KL.klusterAktif([k], { hariIni: KINI }).length === 1;
  if (lolos !== harap) {
    temuan.push(`kluster "${nama}": ${lolos ? "tampil" : "disembunyikan"}, seharusnya ${harap ? "tampil" : "disembunyikan"}`);
  }
}
// Ambangnya harus bisa diatur dari pemanggil, bukan dipatok mati.
if (KL.klusterAktif([{ end_date: "2026-07-22" }], { hariIni: KINI, hari: 365 }).length !== 1) {
  temuan.push("kluster: parameter `hari` tidak dipakai");
}
if (KL.HARI_KLUSTER_AKTIF !== 14) {
  temuan.push(`kluster: HARI_KLUSTER_AKTIF = ${KL.HARI_KLUSTER_AKTIF}, bukan 14`);
}

// Tanpa target: NULL, bukan nol. Bilah kosong terbaca "belum tercapai",
// padahal yang benar "belum ditetapkan" — dua keadaan yang berbeda tindakannya.
if (TGT.kemajuanTarget({ goal: null, telur: 10, omzet: 10 }) !== null) {
  temuan.push("target tanpa AnnualGoal: menghasilkan angka, seharusnya null");
}

// Melampaui target tidak dibulatkan jadi "pas".
{
  const k = TGT.kemajuanTarget({ goal: GOAL, telur: 600, omzet: 0, hariIni: hari("2026-10-11") });
  if (k.telur.persenAsli !== 120) temuan.push(`target lampaui: persenAsli ${k.telur.persenAsli}, bukan 120`);
  if (k.telur.persen !== 100) temuan.push(`target lampaui: bilahnya ${k.telur.persen}%, seharusnya dipotong di 100`);
}

// "Perlu per hari" adalah sisa dibagi hari yang BENAR-BENAR tersisa.
{
  const k = TGT.kemajuanTarget({ goal: GOAL, telur: 343, omzet: 0, hariIni: hari("2026-10-11") });
  const benar = (500 - 343) / 81;
  if (Math.abs(k.telur.perluPerHari - benar) > 1e-9) {
    temuan.push(`target perluPerHari: ${k.telur.perluPerHari}, bukan ${benar}`);
  }
  if (TGT.kalimatSasaran(k.telur, " telur") !== "perlu 1,9 telur/hari") {
    temuan.push(`target kalimat: "${TGT.kalimatSasaran(k.telur, " telur")}"`);
  }
}

// Tahun kabisat punya 366 hari — kalau tidak, persenWaktu meleset sepanjang tahun.
if (TGT.hariSetahun(2024) !== 366 || TGT.hariSetahun(2026) !== 365 || TGT.hariSetahun(2100) !== 365) {
  temuan.push("hariSetahun: kabisat salah");
}

/*
  ── Tanggal setempat, bukan tanggal UTC ────────────────────────────────────

  `new Date().toISOString().slice(0, 10)` memberi tanggal UTC. Di Jakarta,
  setiap hari sebelum pukul tujuh pagi, cara itu masih menyebut tanggal
  KEMARIN — dan pekerjaan di peternakan ini dimulai pukul tujuh.

  Diuji di DUA zona waktu, karena satu zona tidak membuktikan apa-apa: di
  Jakarta yang salah adalah dini hari, di zona barat yang salah adalah
  malam. Dijalankan di proses terpisah supaya TZ-nya tidak bocor ke uji lain
  di berkas ini.
*/
let zonaUji = 0;
{
  const KASUS = [
    // zona,             saat (ISO berzona),          tanggal,      bulan,     jam setempat
    ["Asia/Jakarta",     "2026-11-08T06:30:00+07:00", "2026-11-08", "2026-11", "2026-11-08T06:30"],
    ["Asia/Jakarta",     "2026-11-08T23:45:00+07:00", "2026-11-08", "2026-11", "2026-11-08T23:45"],
    ["Asia/Jakarta",     "2026-12-01T05:00:00+07:00", "2026-12-01", "2026-12", "2026-12-01T05:00"],
    ["America/New_York", "2026-11-08T20:15:00-05:00", "2026-11-08", "2026-11", "2026-11-08T20:15"],
  ];
  const naskah = `
    const SD = require(${JSON.stringify(join(dir, "safedate.cjs"))});
    const saat = new Date(process.argv[1]);
    process.stdout.write(JSON.stringify([
      SD.tanggalHariIni(saat),
      SD.bulanHariIni(saat),
      SD.waktuLokalSekarang(saat),
      SD.tanggalLokal(saat),
      SD.tanggalLokal("2026-11-08"),
      SD.tanggalLokal("bukan tanggal"),
    ]));
  `;
  for (const [zona, saat, tanggal, bulan, jam] of KASUS) {
    const keluar = execFileSync(process.execPath, ["-e", naskah, saat], {
      env: { ...process.env, TZ: zona },
      encoding: "utf8",
    });
    const [hariIni, bulanIni, waktu, dariDate, dariTeks, takTerbaca] = JSON.parse(keluar);
    zonaUji++;
    if (hariIni !== tanggal) temuan.push(`tanggalHariIni di ${zona} pada ${saat}: ${hariIni}, seharusnya ${tanggal}`);
    if (bulanIni !== bulan) temuan.push(`bulanHariIni di ${zona} pada ${saat}: ${bulanIni}, seharusnya ${bulan}`);
    if (waktu !== jam) temuan.push(`waktuLokalSekarang di ${zona} pada ${saat}: ${waktu}, seharusnya ${jam}`);
    if (dariDate !== tanggal) temuan.push(`tanggalLokal(Date) di ${zona} pada ${saat}: ${dariDate}, seharusnya ${tanggal}`);
    // Teks yang sudah berbentuk tanggal tidak boleh bergeser di zona mana pun.
    if (dariTeks !== "2026-11-08") temuan.push(`tanggalLokal("2026-11-08") di ${zona}: ${dariTeks}`);
    // Yang tidak terbaca mengembalikan kosong, bukan tanggal hari ini.
    if (takTerbaca !== "") temuan.push(`tanggalLokal("bukan tanggal") di ${zona}: ${JSON.stringify(takTerbaca)}`);
  }
}

/*
  ── Sisi server: WIB dihitung sendiri ──────────────────────────────────────

  Di peramban "hari ini" berarti jam perangkatnya. Di server tidak ada
  perangkat: penjadwal Base44 berjalan di UTC, jadi tanggal WIB harus
  dihitung sendiri — `wibTanggal()` di shared/otomatis.ts.

  Yang diuji adalah tujuh jam yang membedakannya. Diperiksa dengan TZ proses
  dipaksa UTC, karena begitulah server benar-benar berjalan: fungsi ini
  tidak boleh bergantung pada zona waktu mesinnya sama sekali.
*/
let wibUji = 0;
{
  const naskah = `
    const O = require(${JSON.stringify(join(dir, "otomatis.cjs"))});
    const saat = new Date(process.argv[1]).getTime() + O.WIB_OFFSET_MS;
    const d = new Date(saat);
    process.stdout.write(JSON.stringify([
      O.wibTanggal(d), O.wibBulan(d), O.wibJam(d),
      O.tanggalMaju(7, d), O.tanggalMundur(1, d),
    ]));
  `;
  const KASUS = [
    // saat UTC,               tanggal WIB,  bulan WIB, jam WIB, +7 hari,      -1 hari
    ["2026-11-07T23:45:00Z", "2026-11-08", "2026-11", "06:45", "2026-11-15", "2026-11-07"],
    ["2026-11-08T07:00:00Z", "2026-11-08", "2026-11", "14:00", "2026-11-15", "2026-11-07"],
    ["2026-11-30T22:00:00Z", "2026-12-01", "2026-12", "05:00", "2026-12-08", "2026-11-30"],
  ];
  for (const [saat, tanggal, bulan, jam, maju, mundur] of KASUS) {
    const keluar = execFileSync(process.execPath, ["-e", naskah, saat], {
      env: { ...process.env, TZ: "UTC" },
      encoding: "utf8",
    });
    const [t, b, j, m, u] = JSON.parse(keluar);
    wibUji++;
    if (t !== tanggal) temuan.push(`wibTanggal pada ${saat}: ${t}, seharusnya ${tanggal}`);
    if (b !== bulan) temuan.push(`wibBulan pada ${saat}: ${b}, seharusnya ${bulan}`);
    if (j !== jam) temuan.push(`wibJam pada ${saat}: ${j}, seharusnya ${jam}`);
    if (m !== maju) temuan.push(`tanggalMaju(7) pada ${saat}: ${m}, seharusnya ${maju}`);
    if (u !== mundur) temuan.push(`tanggalMundur(1) pada ${saat}: ${u}, seharusnya ${mundur}`);
  }
}

/*
  ── Satu unduhan meleset tidak boleh mengunci halamannya ───────────────────

  Diukur di peramban sungguhan 9 Nov 2026: sesudah sebuah URL modul gagal,
  impor berikutnya ke URL yang SAMA ditolak dari ingatan peramban tanpa
  mengirim satu permintaan pun. Jadi pemulihannya harus memakai URL yang
  dibedakan, atau memuat ulang halaman.

  muatModul sengaja murni: penunda, sessionStorage, pemuat-ulang dan
  pengimpor semuanya disuntikkan, jadi ketiga lapisnya bisa diuji di sini
  tanpa peramban.
*/
let muatUji = 0;
{
  const MH = await import("file://" + join(dir, "muathalaman.cjs")).then((m) => m.default || m);

  const galatUnduh = (url) =>
    new Error(`Failed to fetch dynamically imported module: ${url}`);

  const alat = (opsi = {}) => {
    const catatan = { url: [], muatUlang: 0, nilai: opsi.penanda ?? null };
    return {
      catatan,
      alat: {
        jeda: 0,
        tunggu: async () => {},
        imporUrl: async (u) => {
          catatan.url.push(u);
          if (opsi.urlGagal) throw galatUnduh(u);
          return { default: () => null };
        },
        simpanan: {
          getItem: () => catatan.nilai,
          setItem: (_k, v) => { catatan.nilai = v; },
          removeItem: () => { catatan.nilai = null; },
        },
        muatUlang: () => { catatan.muatUlang++; },
      },
    };
  };

  const lekas = (janji) =>
    Promise.race([janji.then((v) => ["selesai", v]).catch((e) => ["dilempar", e]),
                  new Promise((r) => setTimeout(() => r(["menggantung"]), 150))]);

  // 1. Berhasil sekali jalan: tidak ada percobaan kedua, penanda dibersihkan.
  {
    const { catatan, alat: a } = alat({ penanda: "1" });
    const [hasil] = await lekas(MH.muatModul(async () => ({ default: () => null }), a));
    muatUji++;
    if (hasil !== "selesai") temuan.push(`muatModul: impor yang berhasil malah ${hasil}`);
    if (catatan.url.length) temuan.push("muatModul: impor berhasil tetapi tetap mencoba URL kedua");
    if (catatan.nilai !== null) temuan.push("muatModul: penanda muat ulang tidak dilupakan setelah berhasil");
  }

  // 2. Gagal sekali → diulang dengan URL yang DIBEDAKAN, tanpa muat ulang.
  {
    const { catatan, alat: a } = alat();
    let pertama = true;
    const [hasil] = await lekas(MH.muatModul(async () => {
      if (pertama) { pertama = false; throw galatUnduh("https://a.test/assets/Hub-1.js"); }
      return { default: () => null };
    }, a));
    muatUji++;
    if (hasil !== "selesai") temuan.push(`muatModul: sendatan sesaat tidak pulih (${hasil})`);
    if (catatan.url.length !== 1 || !catatan.url[0].includes("muat=1")) {
      temuan.push(`muatModul: percobaan kedua tidak memakai URL yang dibedakan (${catatan.url.join(",")})`);
    }
    if (catatan.muatUlang !== 0) temuan.push("muatModul: memuat ulang padahal percobaan kedua berhasil");
  }

  // 2b. URL yang sudah punya tanda tanya memakai & bukan ? lagi.
  {
    const { catatan, alat: a } = alat();
    await lekas(MH.muatModul(async () => { throw galatUnduh("https://a.test/Hub.js?v=9"); }, a));
    muatUji++;
    if (!catatan.url[0]?.includes("?v=9&muat=1")) {
      temuan.push(`muatModul: pemisah query salah (${catatan.url[0]})`);
    }
  }

  // 3. Gagal terus, BELUM pernah muat ulang → muat ulang sekali, janji menggantung.
  {
    const { catatan, alat: a } = alat({ urlGagal: true });
    const [hasil] = await lekas(MH.muatModul(async () => { throw galatUnduh("https://a.test/Hub.js"); }, a));
    muatUji++;
    if (catatan.muatUlang !== 1) temuan.push(`muatModul: muat ulang dipanggil ${catatan.muatUlang}x, seharusnya 1`);
    if (catatan.nilai !== "1") temuan.push("muatModul: muat ulang tidak ditandai, bisa berputar");
    if (hasil !== "menggantung") temuan.push(`muatModul: seharusnya menggantung sampai halaman berganti, bukan ${hasil}`);
  }

  // 4. Gagal terus dan SUDAH pernah muat ulang → dilempar ke layar error.
  {
    const { catatan, alat: a } = alat({ urlGagal: true, penanda: "1" });
    const [hasil, nilai] = await lekas(MH.muatModul(async () => { throw galatUnduh("https://a.test/Hub.js"); }, a));
    muatUji++;
    if (hasil !== "dilempar") temuan.push(`muatModul: sesudah muat ulang seharusnya dilempar, bukan ${hasil}`);
    if (catatan.muatUlang !== 0) temuan.push("muatModul: memuat ulang dua kali — itu putaran tanpa akhir");
    if (hasil === "dilempar" && !MH.gagalUnduhModul(nilai)) {
      temuan.push("muatModul: galat yang dilempar bukan galat unduh aslinya");
    }
  }

  // 5. Galat DI DALAM halaman tidak disamarkan sebagai masalah unduhan.
  {
    const { catatan, alat: a } = alat();
    const [hasil] = await lekas(MH.muatModul(async () => { throw new TypeError("x is not a function"); }, a));
    muatUji++;
    if (hasil !== "dilempar") temuan.push(`muatModul: galat di dalam halaman seharusnya langsung dilempar, bukan ${hasil}`);
    if (catatan.muatUlang !== 0 || catatan.url.length) {
      temuan.push("muatModul: galat di dalam halaman ikut dicoba ulang — memuat ulang tidak akan memperbaikinya");
    }
  }

  // 6. Pengenalan galat dan pembacaan URL-nya.
  for (const [pesan, harus] of [
    ["Failed to fetch dynamically imported module: https://a.test/x.js", true],
    ["error loading dynamically imported module: https://a.test/x.js", true],
    ["Loading chunk 42 failed", true],
    ["Importing a module script failed", true],
    ["Cannot read properties of undefined", false],
  ]) {
    muatUji++;
    if (MH.gagalUnduhModul(new Error(pesan)) !== harus) {
      temuan.push(`gagalUnduhModul salah menilai: ${pesan}`);
    }
  }
  if (MH.urlModulGagal(new Error("Failed to fetch dynamically imported module: https://a.test/x.js")) !== "https://a.test/x.js") {
    temuan.push("urlModulGagal tidak membaca URL dari pesan galat");
  }
  if (MH.urlModulGagal(new Error("Loading chunk 42 failed")) !== "") {
    temuan.push("urlModulGagal mengarang URL dari pesan yang tidak memuatnya");
  }
  muatUji += 2;
}

/*
  ── "Sudah lewat" dan "akan kedaluwarsa" tidak boleh benar bersamaan ───────

  9 Nov 2026 satu pesan notifikasi memuat obat yang sama di DUA daftar yang
  saling meniadakan:

      SUDAH LEWAT TANGGAL — jangan dipakai (3):
        Stone Breaker (Pelarut Batu): 2026-11-09
      KEDALUWARSA ≤ 30 HARI (2):
        Stone Breaker (Pelarut Batu): 2026-11-09

  Sebabnya membandingkan DETIK, bukan HARI: `new Date("2026-11-09")` adalah
  tengah malam UTC alias 07:00 WIB, dan `Math.ceil` dari selisih negatif yang
  kecil memberi `-0` — yang di JavaScript lolos saringan `>= 0`.

  Badan kedua fungsinya memang berbeda di frontend dan backend (yang satu
  tengah malam setempat, yang satu menggeser +7 jam sendiri), jadi
  cek-kembar.mjs sengaja tidak menyamakan bentuknya. Yang dijaga di sini
  JANJINYA: jawaban kedua sisi sama, dan kedua daftarnya tidak pernah
  beririsan.
*/
let kedaluwarsaUji = 0;
{
  const SS = await import("file://" + join(dir, "stokserver.cjs")).then((m) => m.default || m);

  // Jam cron yang sebenarnya pada hari kejadian: 00:46 UTC = 07:46 WIB.
  const SAAT = new Date("2026-11-09T00:46:54Z");
  const TANGGAL = [
    ["2024-06-01", "lewat"], ["2025-03-16", "lewat"], ["2026-11-07", "lewat"],
    ["2026-11-08", "lewat"],
    ["2026-11-09", "akan"],   // hari ini — hari TERAKHIR masih boleh dipakai
    ["2026-11-10", "akan"], ["2026-12-01", "akan"], ["2026-12-09", "akan"],
    ["2026-12-10", "aman"],  ["2027-05-01", "aman"],
    ["", "tak diketahui"], [null, "tak diketahui"], ["bukan tanggal", "tak diketahui"],
  ];

  for (const [tgl, harus] of TANGGAL) {
    const item = { expired_date: tgl };
    for (const [sisi, M] of [["frontend", S], ["backend", SS]]) {
      const lewat = M.sudahKadaluarsa(item, SAAT);
      const akan = M.akanKadaluarsa(item, 30, SAAT);
      kedaluwarsaUji++;

      if (lewat && akan) {
        temuan.push(
          `kedaluwarsa ${sisi}: ${tgl} masuk DUA daftar sekaligus — ` +
          `"sudah lewat" dan "akan kedaluwarsa" tidak boleh benar bersamaan`,
        );
      }
      const dapat = lewat ? "lewat" : akan ? "akan" : (tgl ? "aman" : "tak diketahui");
      const diharap = harus === "tak diketahui" ? "aman" : harus;
      const dapatRapi = harus === "tak diketahui" && dapat === "aman" ? "tak diketahui" : dapat;
      if (dapatRapi !== harus && dapat !== diharap) {
        temuan.push(`kedaluwarsa ${sisi}: ${JSON.stringify(tgl)} dinilai "${dapat}", seharusnya "${harus}"`);
      }
    }
    // Kedua sisi harus menjawab sama persis.
    if (S.sudahKadaluarsa(item, SAAT) !== SS.sudahKadaluarsa(item, SAAT) ||
        S.akanKadaluarsa(item, 30, SAAT) !== SS.akanKadaluarsa(item, 30, SAAT)) {
      temuan.push(`kedaluwarsa: frontend dan backend berbeda untuk ${JSON.stringify(tgl)}`);
    }
  }

  /*
    periksaStok memisahkan DUA golongan, bukan satu.

    Sampai 9 Nov 2026 ia hanya mengembalikan "akan kedaluwarsa ≤ 30 hari",
    dan beranda Owner — satu-satunya layar yang benar-benar dibuka
    pemiliknya — memakai itu saja. Jadi golongan yang paling mendesak tidak
    punya baris sama sekali: Kalpanax (1 Juni 2024) dan Salep 88 (16 Maret
    2025) masih di gudang dan tidak pernah disebut, sementara Enrofloxacin
    yang masih 22 hari lagi disebut.

    Barang di bawah ini apa adanya dari gudang kebun ini.
  */
  {
    const GUDANG = [
      { name: "Kalpanax", expired_date: "2024-06-01", current_stock: 1, unit: "pcs" },
      { name: "Salep 88", expired_date: "2025-03-16", current_stock: 1, unit: "pcs" },
      { name: "Stone Breaker (Pelarut Batu)", expired_date: "2026-11-09", current_stock: 15, unit: "botol" },
      { name: "Enrofloxacin 5%", expired_date: "2026-12-01", current_stock: 3, unit: "botol" },
      { name: "Vaseline", expired_date: "", current_stock: 2, unit: "botol" },
    ];
    const p = S.periksaStok(GUDANG, [], SAAT) || {};
    // Bukan `d.map(...)` telanjang: golongan yang HILANG adalah justru cacat
    // yang dicari di sini, dan penjaga yang mati dengan stack trace tidak
    // memberi tahu apa pun tentang golongan mana yang hilang.
    const nama = (d) => (Array.isArray(d) ? d : []).map((i) => i.name).sort();
    kedaluwarsaUji += 4;

    for (const golongan of ["habis", "menipis", "kadaluarsa", "sudahLewat"]) {
      if (!Array.isArray(p[golongan])) {
        temuan.push(`periksaStok tidak mengembalikan golongan "${golongan}" — layar yang memakainya diam tanpa error`);
      }
    }

    const lewatHarus = ["Kalpanax", "Salep 88"];
    const akanHarus = ["Enrofloxacin 5%", "Stone Breaker (Pelarut Batu)"];
    if (String(nama(p.sudahLewat)) !== String(lewatHarus)) {
      temuan.push(`periksaStok.sudahLewat = [${nama(p.sudahLewat)}], seharusnya [${lewatHarus}]`);
    }
    if (String(nama(p.kadaluarsa)) !== String(akanHarus)) {
      temuan.push(`periksaStok.kadaluarsa = [${nama(p.kadaluarsa)}], seharusnya [${akanHarus}]`);
    }
    const lewatArr = Array.isArray(p.sudahLewat) ? p.sudahLewat : [];
    const akanArr = Array.isArray(p.kadaluarsa) ? p.kadaluarsa : [];
    if (lewatArr.some((i) => akanArr.includes(i))) {
      temuan.push("periksaStok: sudahLewat dan kadaluarsa beririsan — satu barang masuk dua golongan");
    }
  }

  /*
    Barang hasil resep tidak boleh muncul sebagai barang yang perlu DIBELI.

    golonganStok() sudah memisahkannya sejak 2 Okt 2026, dan komentarnya
    mencatat bahwa aturan itu baru dipakai di SATU dari empat tempat.
    periksaStok — tetangganya di berkas yang sama — salah satu dari tiga yang
    terlewat, dan justru ia yang dibaca beranda Owner. Pada data 9 Nov 2026
    "RACIKAN Duta Repro v7" (wajib-ada, minimum 6.500 g, stok 0) duduk di
    daftar "Stok habis" sebagai pembelian yang mustahil.

    Barang di bawah ini apa adanya dari gudang kebun ini.
  */
  {
    const RACIKAN_ID = "6a50c9c9d70aed0d5b585621";
    const GUDANG = [
      { id: RACIKAN_ID, name: "RACIKAN Duta Repro v7 (batch jadi)", current_stock: 0, minimum_stock: 6500, is_mandatory: true, unit: "gram" },
      { id: "6abe8fd1d8bd28d81cb070da", name: "Tepung hijauan kering giling", current_stock: 0, minimum_stock: 18400, is_mandatory: true, unit: "gram" },
      { id: "6a255a097b706279fb348600", name: "Hay / Rumput Kering", current_stock: 0, minimum_stock: 3, is_mandatory: false, unit: "kg" },
    ];
    const RESEP = [{ name: "Duta Repro", output_item_id: RACIKAN_ID, is_active: true }];
    const idRacikan = S.idBarangRacikan(RESEP);
    const p = S.periksaStok(GUDANG, [], SAAT, idRacikan);
    const nama = (d) => (Array.isArray(d) ? d : []).map((i) => i.name);
    kedaluwarsaUji += 3;

    if (!Array.isArray(p.perluDiracik)) {
      temuan.push('periksaStok tidak mengembalikan golongan "perluDiracik"');
    }
    if (nama(p.habis).includes("RACIKAN Duta Repro v7 (batch jadi)")) {
      temuan.push("periksaStok: barang racikan masuk daftar BELI — barang itu tidak dijual di mana pun");
    }
    if (!nama(p.perluDiracik).includes("RACIKAN Duta Repro v7 (batch jadi)")) {
      temuan.push("periksaStok: barang racikan yang habis tidak muncul di perluDiracik — tindakan meracik tidak pernah disebut");
    }
    // Bahan-bahannya TETAP perlu dibeli; memisahkan racikan tidak boleh ikut
    // menelan bahannya.
    for (const harus of ["Tepung hijauan kering giling", "Hay / Rumput Kering"]) {
      kedaluwarsaUji++;
      if (!nama(p.habis).includes(harus)) {
        temuan.push(`periksaStok: "${harus}" hilang dari daftar beli — bahan racikan tetap harus dibeli`);
      }
    }
    // Tanpa daftar resep, perilakunya harus persis seperti sebelumnya.
    kedaluwarsaUji++;
    const lama = S.periksaStok(GUDANG, [], SAAT);
    if (!nama(lama.habis).includes("RACIKAN Duta Repro v7 (batch jadi)")) {
      temuan.push("periksaStok tanpa idRacikan berubah perilaku — pemanggil lama tidak boleh ikut berubah diam-diam");
    }
  }

  /*
    Cap waktu server dibaca sebagai UTC, bukan waktu setempat.

    Base44 mengirim created_date TANPA penanda zona —
    "2026-11-13T06:34:29.264000" — dan aturan JavaScript membaca bentuk
    tanggal-DAN-jam tanpa offset sebagai waktu SETEMPAT. Peristiwa pukul
    13:34 WIB jadi terbaca 06:34, tujuh jam lebih awal.

    Yang rusak karenanya: jeda wajib 60 detik antar kandang, yang
    membandingkan cap itu dengan Date.now(). Bukti di data kebun 13 Nov
    2026: Angsolo mencatat E5, E4, E3, E2, E1 pada 13:34–13:36 — lima
    kandang dalam dua menit.
  */
  {
    const SD2 = await import("file://" + join(dir, "safedate.cjs")).then((m) => m.default || m);
    const KASUS = [
      ["2026-11-13T06:34:29.264000", "2026-11-13T06:34:29.264Z", "tanpa Z → dibaca UTC"],
      ["2026-11-13T06:34:29.264Z", "2026-11-13T06:34:29.264Z", "sudah Z → apa adanya"],
      ["2026-11-13T06:34:29+07:00", "2026-11-12T23:34:29.000Z", "ber-offset → dihormati"],
      ["2026-11-13", "2026-11-13T00:00:00.000Z", "tanggal saja → tengah malam UTC"],
    ];
    for (const [masuk, harus, ket] of KASUS) {
      kedaluwarsaUji++;
      const d = SD2.waktuServer(masuk);
      const dapat = d ? d.toISOString() : String(d);
      if (dapat !== harus) temuan.push(`waktuServer(${masuk}): ${dapat}, seharusnya ${harus} — ${ket}`);
    }
    kedaluwarsaUji++;
    if (SD2.waktuServer("bukan tanggal") !== null || SD2.msServer("bukan tanggal") !== 0) {
      temuan.push("waktuServer/msServer: nilai tak terbaca harus null/0, bukan tanggal karangan");
    }
    /*
      Inti cacatnya: selisih yang dipakai jeda diukur dari cap waktu server.
      Diuji sebagai SELISIH, bukan terhadap panjang jedanya — panjang jeda
      boleh berubah kapan saja (60 → 30 pada 13 Nov 2026), dan uji yang
      ikut berubah bersamanya tidak menjaga apa pun.
    */
    kedaluwarsaUji++;
    const capServer = "2026-11-13T06:34:00.000000";            // 13:34 WIB
    const tigaPuluhDetikKemudian = Date.parse("2026-11-13T06:34:30.000Z");
    const selisihDetik = (tigaPuluhDetikKemudian - SD2.msServer(capServer)) / 1000;
    if (selisihDetik !== 30) {
      temuan.push(`cap waktu server: selisihnya terbaca ${selisihDetik} detik, seharusnya 30 — pergeseran zona membuat jeda apa pun tidak pernah menahan`);
    }
  }

  /*
    Jeda antar pencentangan: satu angka, dipakai logika DAN lencananya.

    Angkanya dulu ditulis dua kali untuk satu aturan — `elapsedMs < 60000`
    di logika dan "Jeda 60 dtk" di lencana, ratusan baris terpisah di berkas
    yang sama. Bentuk itu tidak gagal dengan error; ia gagal dengan lencana
    yang menjanjikan satu angka sementara aplikasinya menahan angka lain,
    dan yang membacanya kiper yang sedang berdiri di depan kandang.

    13 Nov 2026 jeda kandang diturunkan 60 → 30 detik atas keputusan
    pemiliknya. Jeda tugas SOP SENGAJA tetap 60.
  */
  {
    const J = await import("file://" + join(dir, "jeda.cjs")).then((m) => m.default || m);
    const SEKARANG = Date.parse("2026-11-13T06:40:00.000Z");
    const detik = (n) => SEKARANG - n * 1000;

    kedaluwarsaUji++;
    if (J.JEDA_KANDANG_DETIK !== 30) {
      temuan.push(`JEDA_KANDANG_DETIK = ${J.JEDA_KANDANG_DETIK}, seharusnya 30`);
    }
    kedaluwarsaUji++;
    if (J.JEDA_TUGAS_DETIK !== 30) {
      temuan.push(`JEDA_TUGAS_DETIK = ${J.JEDA_TUGAS_DETIK}, seharusnya 30`);
    }
    /*
      Keduanya kebetulan bernilai sama hari ini, dan HARUS tetap dua
      tetapan. Satu nama untuk dua aturan berarti suatu hari seseorang
      menurunkan jeda kandang dan diam-diam ikut menurunkan jeda tugas SOP
      yang tidak ditanyakan siapa pun.
    */
    kedaluwarsaUji++;
    if (!("JEDA_KANDANG_DETIK" in J) || !("JEDA_TUGAS_DETIK" in J)) {
      temuan.push("jedaTugas: kedua tetapan harus tetap ada terpisah, meski nilainya sama");
    }

    const KASUS = [
      [0, 30, 0, "belum pernah mencentang → tidak ditahan"],
      [detik(0), 30, 30, "baru saja → tahan penuh"],
      [detik(10), 30, 20, "10 detik lalu → sisa 20"],
      [detik(29), 30, 1, "29 detik lalu → sisa 1"],
      [detik(30), 30, 0, "tepat 30 detik → boleh"],
      [detik(31), 30, 0, "31 detik → boleh"],
      [detik(45), 90, 45, "jeda yang lebih panjang tetap dihitung benar"],
      [SEKARANG + 5000, 30, 0, "cap waktu dari masa depan tidak boleh mengunci kiper"],
    ];
    for (const [terakhir, jeda, harus, ket] of KASUS) {
      kedaluwarsaUji++;
      const dapat = J.sisaJedaDetik(terakhir, SEKARANG, jeda);
      if (dapat !== harus) temuan.push(`sisaJedaDetik: ${ket} → ${dapat}, seharusnya ${harus}`);
    }

    /*
      Lencana dan teks di layar harus TURUN dari angka itu, bukan ditulis
      ulang. Satu angka yang diketik dua kali adalah dua angka.
    */
    for (const rel of ["src/components/guided/GuidedHariIni.jsx", "src/components/sop/TugasHariIni.jsx"]) {
      kedaluwarsaUji++;
      const kode = kupasKomentar(readFileSync(join(AKAR, rel), "utf8"));
      const hardcoded = /Jeda\s+\d+\s*dtk|\b60000\s*\)?\s*\?|elapsedMs\s*[<>]=?\s*\d{4,}/.exec(kode);
      if (hardcoded) {
        temuan.push(`${rel} menulis angka jeda sendiri ("${hardcoded[0].trim()}") — pakai lib/jedaTugas.js`);
      }
    }
  }

  /*
    Sehari penuh di WIB, jam demi jam. Inilah yang dulu bergeser: antara
    tengah malam dan pukul tujuh pagi jawabannya berbeda dari jawaban siang
    hari, untuk tanggal yang sama.
  */
  for (let jam = 0; jam < 24; jam++) {
    const saat = new Date(Date.UTC(2026, 10, 9, (jam + 17) % 24, 30));
    if (jam < 7) saat.setUTCDate(saat.getUTCDate() - 1);
    const hariIni = { expired_date: "2026-11-09" };
    const kemarin = { expired_date: "2026-11-08" };
    kedaluwarsaUji += 2;
    if (SS.sudahKadaluarsa(hariIni, saat)) {
      temuan.push(`kedaluwarsa backend: barang yang kedaluwarsa HARI INI dinyatakan lewat pada ${jam}:30 WIB`);
    }
    if (!SS.sudahKadaluarsa(kemarin, saat)) {
      temuan.push(`kedaluwarsa backend: barang yang kedaluwarsa KEMARIN belum dinyatakan lewat pada ${jam}:30 WIB`);
    }
  }
}

/*
  ── Telur yang ditemukan, bukan disaksikan ─────────────────────────────────

  11 Nov 2026 pemiliknya menggali tanah dan menemukan telur: sebagian pecah,
  sebagian bisa diselamatkan, dan tidak ada yang melihat betina mana yang
  bertelur. Formulir MEWAJIBKAN nama betina, jadi satu nama tebakan langsung
  menjadi kredit produksi betina itu — di angka yang dipakai memutuskan
  indukan mana yang produktif.

  Yang diuji di sini adalah pembagiannya: telurnya IKUT hitungan kebun,
  induknya TIDAK dinilai.
*/
let indukUji = 0;
{
  const PI = await import("file://" + join(dir, "peringkatinduk.cjs")).then((m) => m.default || m);
  const PB = await import("file://" + join(dir, "produksibetina.cjs")).then((m) => m.default || m);

  const betina = { id: "c23", name: "C23", gender: "betina", status: "aktif" };
  const pasti = {
    id: "k1", male_id: "a40", female_id: "c23", male_name: "A40", female_name: "C23",
    egg_count: 21, hatched_count: 14, egg_laying_date: "2026-08-12", season_year: 2026,
  };
  const ditemukan = {
    id: "k2", male_id: "a40", female_id: "c23", male_name: "A40", female_name: "C23",
    egg_count: 9, hatched_count: 5, egg_laying_date: "2026-11-01", season_year: 2026,
    induk_perkiraan: true, tanggal_perkiraan: true,
  };

  // 1. Ranking Indukan melewatinya sama sekali.
  const hasil = PI.peringkat([pasti, ditemukan], (c) => c.female_name, (c) => ({ maleName: c.male_name, femaleName: c.female_name }));
  indukUji++;
  const telurDinilai = hasil.reduce((t, g) => t + (g.totalEggs || 0), 0);
  if (telurDinilai !== 21) {
    temuan.push(`peringkat(): C23 dinilai dari ${telurDinilai} telur, seharusnya 21 — 9 telur temuan tidak boleh ikut menilai indukan`);
  }
  indukUji++;
  const totalClutchDinilai = hasil.reduce((t, g) => t + (g.totalClutch || 0), 0);
  if (totalClutchDinilai !== 1) {
    temuan.push(`peringkat(): ${totalClutchDinilai} clutch dinilai, seharusnya 1`);
  }

  // 2. Clutch yang induknya SELURUHNYA perkiraan tidak memunculkan kelompok apa pun.
  indukUji++;
  if (PI.peringkat([ditemukan], (c) => c.female_name, (c) => ({ maleName: c.male_name, femaleName: c.female_name })).length !== 0) {
    temuan.push("peringkat(): clutch berinduk perkiraan tetap memunculkan baris peringkat");
  }

  // 3. cocokkanBetina tidak memetakannya ke kura mana pun.
  indukUji++;
  if (PB.cocokkanBetina(pasti, [betina])?.id !== "c23") {
    temuan.push("cocokkanBetina: clutch yang induknya pasti malah tidak cocok — penyaringnya kebablasan");
  }
  indukUji++;
  if (PB.cocokkanBetina(ditemukan, [betina]) !== null) {
    temuan.push("cocokkanBetina: clutch berinduk perkiraan tetap dipetakan ke seekor betina");
  }

  // 4. Hitungan KEBUN tetap memasukkannya — telurnya nyata.
  indukUji++;
  const HI = await import("file://" + join(dir, "hasilink.cjs")).then((m) => m.default || m);
  const kebun = HI.ringkasProduksi([pasti, ditemukan]);
  if (kebun.totalTelur !== 30) {
    temuan.push(`ringkasProduksi(): total telur kebun ${kebun.totalTelur}, seharusnya 30 — telur temuan TETAP produksi kebun`);
  }
  indukUji++;
  if (kebun.totalClutch !== 2) {
    temuan.push(`ringkasProduksi(): ${kebun.totalClutch} clutch kebun, seharusnya 2`);
  }
}

rmSync(dir, { recursive: true, force: true });

/* ── Clutch yang perlu dipantau di beranda ─────────────────────────── */

/*
 * Clutch C23 yang sungguhan (12 Agt 2026): jendela menetas 31 Okt - 25 Nov.
 * Hari acuannya dipatok supaya jawabannya tidak berubah tiap penjaga
 * dijalankan.
 */
const KEBUN_MUNDUR = [
  { female_name: "C23", status: "bertelur", estimated_hatch_start: "2026-10-31", estimated_hatch_end: "2026-11-25" },
  { female_name: "A31", status: "bertelur", estimated_hatch_start: "2026-11-23", estimated_hatch_end: "2026-12-18" },
  { female_name: "A47", status: "bertelur", estimated_hatch_start: "2026-11-25", estimated_hatch_end: "2026-12-20" },
  { female_name: "C24", status: "selesai", estimated_hatch_start: "2026-06-27", estimated_hatch_end: "2026-07-22" },
];
const mendesakUji = [
  ["2026-10-04", 0, 0, 0, "masih jauh — beranda tidak menyebut apa-apa"],
  ["2026-10-27", 0, 0, 1, "C23 empat hari lagi"],
  ["2026-11-05", 0, 1, 0, "C23 sedang di dalam jendela"],
  // 20 Nov: C23 di dalam jendela; A31 (23 Nov) 3 hari lagi dan A47 (25 Nov)
  // 5 hari lagi — KEDUANYA di bawah tujuh hari, jadi dua-duanya "segera".
  ["2026-11-20", 0, 1, 2, "C23 masih menetas, A31 dan A47 di bawah tujuh hari"],
  // 26 Nov: jendela C23 (s/d 25 Nov) sudah lewat; jendela A31 dan A47
  // dua-duanya sudah terbuka.
  ["2026-11-26", 1, 2, 0, "C23 lewat perkiraan, A31 dan A47 sedang menetas"],
];
for (const [hari, lewat, masa, segera, kenapa] of mendesakUji) {
  const m = M.clutchMendesak(KEBUN_MUNDUR, new Date(`${hari}T17:30:00`));
  if (m.lewat.length !== lewat || m.masa.length !== masa || m.segera.length !== segera) {
    temuan.push(
      `clutchMendesak pada ${hari}: lewat ${m.lewat.length}/${lewat}, masa ${m.masa.length}/${masa}, ` +
      `segera ${m.segera.length}/${segera} — ${kenapa}`,
    );
  }
  if (m.total !== lewat + masa + segera) {
    temuan.push(`clutchMendesak pada ${hari}: total ${m.total}, seharusnya ${lewat + masa + segera}`);
  }
}
/*
 * Clutch yang sudah selesai TIDAK boleh ikut — kalau ikut, beranda akan
 * menagih penetasan yang sudah dicatat berbulan-bulan lalu, tiap hari,
 * selamanya.
 */
const adaSelesai = M.clutchMendesak(KEBUN_MUNDUR, new Date("2026-11-26T17:30:00"));
const semuaNama = [...adaSelesai.lewat, ...adaSelesai.masa, ...adaSelesai.segera].map((x) => x.breeding.female_name);
if (semuaNama.includes("C24")) {
  temuan.push("clutchMendesak: clutch berstatus \"selesai\" ikut ditagih — beranda akan menagihnya tiap hari selamanya");
}

/* ── Peringkat indukan ─────────────────────────────────────────────── */

/*
 * Ketigabelas clutch yang sungguhan, 4 Okt 2026. Angka harapannya dihitung
 * tangan dari daftar ini, bukan disalin dari keluaran kodenya sendiri — uji
 * yang menyalin jawabannya hanya memastikan kodenya tidak berubah, bukan
 * memastikan kodenya benar.
 */
const CLUTCH_NYATA_2026 = [
  { female_name: "C23", male_name: "A40", egg_laying_date: "2026-10-02", season_year: 2026, egg_count: 28, hatched_count: null, status: "bertelur" },
  { female_name: "A31", male_name: "A36", egg_laying_date: "2026-10-01", season_year: 2026, egg_count: 22, hatched_count: null, status: "bertelur" },
  { female_name: "B108", male_name: "A43", egg_laying_date: "2026-09-30", season_year: 2026, egg_count: 13, hatched_count: null, status: "bertelur" },
  { female_name: "A48", male_name: "A35", egg_laying_date: "2026-09-26", season_year: 2026, egg_count: 13, hatched_count: null, status: "bertelur" },
  { female_name: "C22", male_name: "A37", egg_laying_date: "2026-09-14", season_year: 2026, egg_count: 17, hatched_count: null, status: "bertelur" },
  { female_name: "C23", male_name: "A40", egg_laying_date: "2026-09-09", season_year: 2026, egg_count: 23, hatched_count: null, status: "bertelur" },
  { female_name: "A47", male_name: "A35", egg_laying_date: "2026-09-06", season_year: 2026, egg_count: 25, hatched_count: null, status: "bertelur" },
  { female_name: "A31", male_name: "A36", egg_laying_date: "2026-09-04", season_year: 2026, egg_count: 23, hatched_count: 0, status: "bertelur" },
  { female_name: "A46", male_name: "A35", egg_laying_date: "2026-09-04", season_year: 2026, egg_count: 22, hatched_count: null, status: "bertelur" },
  { female_name: "C23", male_name: "A40", egg_laying_date: "2026-08-12", season_year: 2026, egg_count: 22, hatched_count: null, status: "bertelur" },
  { female_name: "C24", male_name: "A36", egg_laying_date: "2026-03-09", season_year: 2026, egg_count: 25, hatched_count: 7, status: "selesai" },
  { female_name: "C14", male_name: "A29", egg_laying_date: "2026-03-16", season_year: 2026, egg_count: 23, hatched_count: 20, status: "selesai" },
  { female_name: "C24", male_name: "A36", egg_laying_date: "2026-04-08", season_year: 2026, egg_count: 24, hatched_count: 22, status: "selesai" },
];
const opsiPeringkat = { tahunIni: 2026, jumlahMusim: 1, healthRecords: [] };

/*
 * Tingkat penetasan kebun: 49 menetas dari 72 telur yang SUDAH ada hasilnya
 * (25 + 23 + 24). Bukan dari 280 telur yang pernah tercatat — 208 di
 * antaranya masih dierami hari ini, dan menghitungnya sebagai gagal membuat
 * 68,1% terbaca 17,5%.
 */
const semuaClutch = H.ringkasProduksi(CLUTCH_NYATA_2026);
if (semuaClutch.totalTelur !== 280) temuan.push(`ringkasProduksi.totalTelur: ${semuaClutch.totalTelur}, seharusnya 280`);
if (semuaClutch.telurAdaHasil !== 72) temuan.push(`ringkasProduksi.telurAdaHasil: ${semuaClutch.telurAdaHasil}, seharusnya 72`);
if (semuaClutch.totalMenetas !== 49) temuan.push(`ringkasProduksi.totalMenetas: ${semuaClutch.totalMenetas}, seharusnya 49`);
if (semuaClutch.telurMasihDierami !== 208) temuan.push(`ringkasProduksi.telurMasihDierami: ${semuaClutch.telurMasihDierami}, seharusnya 208`);
if (semuaClutch.hatchRate.toFixed(1) !== "68.1") {
  temuan.push(`hatchRate kebun: ${semuaClutch.hatchRate.toFixed(1)}%, seharusnya 68,1% (49/72 — bukan 49/280 = 17,5%)`);
}
if (H.ringkasTelurDicek(CLUTCH_NYATA_2026).persen.toFixed(1) !== semuaClutch.hatchRate.toFixed(1)) {
  temuan.push("ringkasTelurDicek dan ringkasProduksi menjawab beda untuk data yang sama — dua layar akan menyebut dua angka");
}

/*
 * Tab Induk Betina: tiap betina harus punya "clutch tahun ini" yang BENAR.
 * Dulu ditulis 0 mati di kode, jadi C23 yang bertelur tiga kali tahun ini
 * pun tertulis nol.
 */
const betinaPeringkat = P.peringkat(
  CLUTCH_NYATA_2026,
  (b) => b.female_name,
  (b) => ({ maleName: "—", femaleName: b.female_name }),
  opsiPeringkat,
);
const betinaUji = [
  ["C23", 3, 73, 0],
  ["A31", 2, 45, 0],
  ["C24", 2, 49, 29],
  ["C14", 1, 23, 20],
  ["B108", 1, 13, 0],
];
for (const [nama, clutchTahunIni, telur, menetas] of betinaUji) {
  const baris = betinaPeringkat.find((x) => x.femaleName === nama);
  if (!baris) { temuan.push(`peringkat betina: ${nama} tidak ada di daftar`); continue; }
  if (baris.clutchesThisYear !== clutchTahunIni) {
    temuan.push(`peringkat betina ${nama}: clutch tahun ini ${baris.clutchesThisYear}, seharusnya ${clutchTahunIni} — angka mati 0 pernah dipajang untuk semua betina`);
  }
  if (baris.totalEggs !== telur) temuan.push(`peringkat betina ${nama}: ${baris.totalEggs} telur, seharusnya ${telur}`);
  if (baris.totalHatched !== menetas) temuan.push(`peringkat betina ${nama}: ${baris.totalHatched} menetas, seharusnya ${menetas}`);
}
const c23Baris = betinaPeringkat.find((x) => x.femaleName === "C23");
if (c23Baris && c23Baris.terakhirBertelur !== "2026-10-02") {
  temuan.push(`peringkat betina C23: terakhir bertelur "${c23Baris.terakhirBertelur}", seharusnya "2026-10-02"`);
}
const jantanPeringkat = P.peringkat(CLUTCH_NYATA_2026, (b) => b.male_name, (b) => ({ maleName: b.male_name, femaleName: "—" }), opsiPeringkat);
const a35Baris = jantanPeringkat.find((x) => x.maleName === "A35");
if (!a35Baris || a35Baris.clutchesThisYear !== 3) {
  temuan.push(`peringkat jantan A35: clutch tahun ini ${a35Baris?.clutchesThisYear}, seharusnya 3`);
}
const jumlahBobot = P.BOBOT.hatchRate + P.BOBOT.telur + P.BOBOT.clutch;
if (Math.abs(jumlahBobot - 1) > 1e-9) {
  temuan.push(`BOBOT skor berjumlah ${jumlahBobot}, seharusnya 1`);
}

/* ── Telur per tahun ───────────────────────────────────────────────── */

/*
 * Keempat belas clutch yang sungguhan semuanya 2026 — catatan pertama
 * dibuat 17 Mei 2026, jadi 2025 benar-benar kosong. Rekap harus
 * MEMBEDAKAN "tidak ada catatan" dari "nol telur": yang pertama berarti
 * aplikasinya belum dipakai, yang kedua berarti tidak ada yang bertelur.
 */
const CLUTCH_TAHUNAN = [
  ...CLUTCH_NYATA_2026,
  // Catatan terbaru, 4 Okt 2026: A46 x A35, 24 butir, tray 5.
  { female_name: "A46", male_name: "A35", egg_laying_date: "2026-10-04", season_year: 2026, egg_count: 24, hatched_count: null, status: "bertelur" },
];
const rekap2026 = Y.rekapTahunan(CLUTCH_TAHUNAN, { tahunIni: 2026 });
const tahunanUji = [
  [2026, true, 14, 304, 49],
  [2025, false, 0, 0, 0],
];
for (const [tahun, adaCatatan, clutch, telur, menetas] of tahunanUji) {
  const b = rekap2026.find((x) => x.tahun === tahun);
  if (!b) { temuan.push(`rekapTahunan: tahun ${tahun} tidak muncul — tahun kosong pun harus tetap ada barisnya`); continue; }
  if (b.adaCatatan !== adaCatatan) temuan.push(`rekapTahunan ${tahun}: adaCatatan ${b.adaCatatan}, seharusnya ${adaCatatan}`);
  if (b.clutch !== clutch) temuan.push(`rekapTahunan ${tahun}: ${b.clutch} clutch, seharusnya ${clutch}`);
  if (b.telur !== telur) temuan.push(`rekapTahunan ${tahun}: ${b.telur} telur, seharusnya ${telur}`);
  if (b.menetas !== menetas) temuan.push(`rekapTahunan ${tahun}: ${b.menetas} menetas, seharusnya ${menetas}`);
}
// Sembilan betina berbeda bertelur pada 2026: C23, A31, B108, A48, C22,
// A47, A46, C24, C14 — A46 dan C23 masing-masing lebih dari sekali.
if (rekap2026.find((x) => x.tahun === 2026)?.induk !== 9) {
  temuan.push(`rekapTahunan 2026: ${rekap2026.find((x) => x.tahun === 2026)?.induk} induk, seharusnya 9 (betina yang sama tidak boleh dihitung dua kali)`);
}
// Terbaru dulu.
if (rekap2026[0]?.tahun !== 2026) {
  temuan.push(`rekapTahunan: baris pertama tahun ${rekap2026[0]?.tahun}, seharusnya 2026 — terbaru dulu`);
}
/*
 * Selisih TIDAK boleh dihitung terhadap tahun yang tidak punya catatan.
 * "+304 butir dibanding 2025" bukan pertumbuhan — itu hanya tanda kapan
 * pencatatan dimulai.
 */
if (rekap2026.find((x) => x.tahun === 2026)?.selisihTelur !== null) {
  temuan.push("rekapTahunan 2026: selisih dihitung terhadap 2025 yang tidak punya catatan — itu bukan pertumbuhan, itu awal pencatatan");
}
// Dua tahun yang sama-sama berisi: selisihnya dihitung.
const duaTahun = Y.rekapTahunan([
  { female_name: "C23", egg_laying_date: "2026-10-04", egg_count: 24, status: "bertelur" },
  { female_name: "A31", egg_laying_date: "2025-05-02", egg_count: 31, hatched_count: 18, status: "selesai" },
], { tahunIni: 2026 });
if (duaTahun.find((x) => x.tahun === 2026)?.selisihTelur !== -7) {
  temuan.push(`rekapTahunan selisih 2026 vs 2025: ${duaTahun.find((x) => x.tahun === 2026)?.selisihTelur}, seharusnya -7 (24 - 31)`);
}
// Tahun dipotong dari TEKS: 1 Januari tidak boleh jatuh ke tahun sebelumnya.
const januari = Y.rekapTahunan([{ female_name: "X", egg_laying_date: "2026-01-01", egg_count: 5, status: "bertelur" }], { tahunIni: 2026 });
if (januari.find((x) => x.tahun === 2026)?.telur !== 5) {
  temuan.push("rekapTahunan: clutch 1 Januari tidak terhitung di tahunnya sendiri — penjebak zona waktu");
}
// Tanpa tanggal, `season_year` dipakai sebagai cadangan.
const cadangan = Y.rekapTahunan([{ female_name: "X", season_year: 2026, egg_count: 9, status: "bertelur" }], { tahunIni: 2026 });
if (cadangan.find((x) => x.tahun === 2026)?.telur !== 9) {
  temuan.push("rekapTahunan: clutch tanpa egg_laying_date hilang dari rekap — season_year seharusnya jadi cadangan");
}

/* ── Telur fertil, dan tingkat menetas yang tidak boleh membengkak ── */

/*
 * Telur yang MENETAS jelas fertil. Telur yang mati di dalam cangkang juga
 * fertil — ia terbukti dibuahi saat candling lalu gagal berkembang. Yang
 * berstatus "fertile" di baris telur hanyalah yang masih berjalan.
 *
 * Menghitung fertil sebagai `status === "fertile"` saja mengembalikan NOL
 * untuk clutch yang seluruh telurnya sudah menetas. Bentuk data di bawah
 * disalin dari C14 x A29 (16 Mar 2026): 20 menetas, 2 gagal, 1 infertil —
 * 22 dari 23 telurnya fertil, dan `fertile_count` yang tersimpan memang 22.
 */
const barisTelur = (jumlah, status) => Array.from({ length: jumlah }, (_, i) => ({ egg_number: i + 1, status }));
const C14_BARIS = [
  ...barisTelur(20, "menetas"),
  ...barisTelur(2, "gagal"),
  ...barisTelur(1, "infertil"),
];
const fertilUji = [
  [{ egg_records: C14_BARIS, fertile_count: 22 }, 22, "C14 x A29 — menetas dan gagal ikut fertil"],
  [{ egg_records: barisTelur(24, "menetas"), fertile_count: 24 }, 24, "seluruhnya menetas — bukan nol"],
  [{ egg_records: barisTelur(10, "infertil") }, 0, "seluruhnya infertil"],
  [{ egg_records: barisTelur(6, "fertile") }, 6, "masih berjalan semua"],
  [{ egg_records: [], fertile_count: 14 }, 14, "tanpa baris telur — pakai angka tersimpan"],
  [{ fertile_count: 11 }, 11, "clutch lama tanpa egg_records"],
];
for (const [clutch, harap, kenapa] of fertilUji) {
  const dapat = H.fertilClutch(clutch);
  if (dapat !== harap) temuan.push(`fertilClutch: dapat ${dapat}, seharusnya ${harap} — ${kenapa}`);
}

/*
 * EggGrid menulis `hatched_count` setiap kali satu telur ditandai menetas,
 * TANPA mengubah status clutch-nya. Jadi clutch berstatus "inkubasi" bisa
 * punya tetasan. Pembilang dan penyebut harus datang dari himpunan yang
 * SAMA — kalau tidak, angkanya membengkak dan bisa melewati 100%.
 */
const SEDANG_MENETAS = [
  { egg_count: 23, hatched_count: 20, status: "selesai" },
  { egg_count: 28, hatched_count: 5, status: "inkubasi" },
  { egg_count: 22, hatched_count: 0, status: "bertelur" },
];
const rSedang = H.ringkasProduksi(SEDANG_MENETAS);
if (rSedang.hatchRate > 100) {
  temuan.push(`ringkasProduksi: hatchRate ${rSedang.hatchRate.toFixed(1)}% melewati 100% — pembilang dan penyebut dari himpunan berbeda`);
}
if (rSedang.telurAdaHasil !== 23 || rSedang.totalMenetas !== 20) {
  temuan.push(`ringkasProduksi pada clutch yang sedang menetas: ${rSedang.totalMenetas}/${rSedang.telurAdaHasil}, seharusnya 20/23 — tetasan clutch yang masih dierami tidak boleh masuk pembilang sendirian`);
}

/*
 * Dua salinan daftar status "masih berjalan" harus bernilai SAMA.
 *
 * hasilInkubasi.js menyalinnya dari breedingUtils.js alih-alih mengimpor,
 * karena breedingUtils mengimpor dari hasilInkubasi — saling-impor membuat
 * salah satunya menerima `undefined` saat bundel dimuat. Salinan yang tidak
 * dijaga adalah salinan yang kelak berselisih, dan selisihnya di sini berarti
 * clutch yang sedang menetas kembali dihitung sebagai sudah selesai.
 */
const statusDari = (berkas, nama) => {
  const m = kupasKomentar(readFileSync(join(AKAR, berkas), "utf8"))
    .match(new RegExp(`${nama}\\s*=\\s*\\[([^\\]]*)\\]`));
  return m ? m[1].split(",").map((x) => x.trim().replace(/["']/g, "")).filter(Boolean) : null;
};
const aktifUtils = statusDari("src/lib/breedingUtils.js", "STATUS_CLUTCH_AKTIF");
const aktifHasil = statusDari("src/lib/hasilInkubasi.js", "STATUS_MASIH_BERJALAN");
if (!aktifUtils || !aktifHasil) {
  temuan.push("daftar status clutch aktif tidak ketemu di salah satu berkasnya — penjaganya berhenti menjaga tanpa suara");
} else if (aktifUtils.join("|") !== aktifHasil.join("|")) {
  temuan.push(
    `Status clutch aktif berselisih: breedingUtils = [${aktifUtils}], hasilInkubasi = [${aktifHasil}]. ` +
    `Clutch yang sedang menetas akan dihitung sebagai sudah selesai di salah satunya.`,
  );
}

/*
 * Dan layar yang MELAPORKAN fertilitas harus memakai fungsinya, bukan
 * menghitung ulang. Laporan bulanan sempat melakukannya sendiri dan
 * menyebut fertilitas nol untuk clutch yang seluruh telurnya menetas.
 *
 * EggGrid dan EggHatchChart sengaja di luar daftar: keduanya menampilkan
 * "fertile" sebagai KATEGORI di samping menetas dan gagal, bukan sebagai
 * jumlah seluruh telur fertil.
 */
const LAYAR_LAPOR_FERTIL = [
  "src/components/finance/MonthlyReportExport.jsx",
];
for (const berkas of LAYAR_LAPOR_FERTIL) {
  const isi = kupasKomentar(readFileSync(join(AKAR, berkas), "utf8"));
  if (/status\s*===\s*["']fertile["']/.test(isi)) {
    temuan.push(`${berkas}  menghitung fertil sebagai status === "fertile" saja — telur yang menetas dan yang gagal di dalam cangkang ikut fertil. Pakai fertilClutch() dari lib/hasilInkubasi.js`);
  }
  if (!/fertilClutch\s*\(/.test(isi)) {
    temuan.push(`${berkas}  tidak memakai fertilClutch() — angka fertil di laporan bisa berbeda dari yang tersimpan`);
  }
}

/* ── Tanggal dari pembaca invoice AI ───────────────────────────────── */

/*
 * Pembaca invoice mengembalikan tanggal sebagai TEKS, dan saat tidak
 * menemukannya ia mengembalikan teks `"null"` — bukan nilai null. Penulisnya
 * dulu memakai `inv.tanggal || form.date`, dan teks "null" adalah nilai yang
 * benar menurut `||`, jadi ia lolos utuh.
 *
 * Dua baris FinanceTransaction tersimpan bertanggal "null" pada 4 Okt 2026
 * karena itu, dan halaman Catat Pengeluaran MATI TOTAL: new Date("nullT00:00:00")
 * tidak sah, format() melemparnya, dan seluruh halaman diganti layar
 * "Terjadi Kesalahan: Invalid time value".
 */
const tanggalUji = [
  ["null", "2026-10-04", "teks \"null\" dari pembaca AI — justru yang merusak"],
  ["undefined", "2026-10-04", "teks \"undefined\""],
  [null, "2026-10-04", "nilai null sungguhan"],
  [undefined, "2026-10-04", "tidak diisi"],
  ["", "2026-10-04", "kosong"],
  ["bukan tanggal", "2026-10-04", "teks sembarang"],
  ["2026-13-45", "2026-10-04", "berbentuk benar tetapi bulan/tanggal mustahil"],
  ["2026-09-13", "2026-09-13", "tanggal sah — dipakai apa adanya"],
  ["2026-09-13T08:00:00", "2026-09-13", "tanggal berjam — dipotong, bukan ditolak"],
];
for (const [nilai, harap, kenapa] of tanggalUji) {
  const dapat = TGL.tanggalISOAman(nilai, "2026-10-04");
  if (dapat !== harap) {
    temuan.push(`tanggalISOAman(${JSON.stringify(nilai)}): dapat "${dapat}", seharusnya "${harap}" — ${kenapa}`);
  }
}

/*
 * Dan layar tidak boleh mati karena satu baris data yang rusak.
 * tanggalTampil mengembalikan tanda hubung, bukan melempar.
 */
const pemformat = (d) => `${d.getFullYear()}`;
for (const [nilai, harap] of [["null", "—"], [null, "—"], ["2026-09-13", "2026"]]) {
  let dapat;
  try {
    dapat = TGL.tanggalTampil(nilai, pemformat);
  } catch (e) {
    temuan.push(`tanggalTampil(${JSON.stringify(nilai)}) MELEMPAR: ${e.message} — satu baris rusak tidak boleh mematikan halaman`);
    continue;
  }
  if (dapat !== harap) temuan.push(`tanggalTampil(${JSON.stringify(nilai)}): dapat "${dapat}", seharusnya "${harap}"`);
}
/*
 * Pemformat yang melempar pun tidak boleh lolos ke atas — dan pemeriksaannya
 * sendiri harus MELAPORKAN, bukan ikut melempar. Penjaga yang mati dengan
 * jejak tumpukan alih-alih satu kalimat membuat orang menebak apa yang rusak.
 */
try {
  if (TGL.tanggalTampil("2026-09-13", () => { throw new Error("uji"); }) !== "—") {
    temuan.push("tanggalTampil: lemparan dari pemformatnya tidak ditangkap");
  }
} catch (e) {
  temuan.push(`tanggalTampil meneruskan lemparan pemformatnya (${e.message}) — satu baris rusak akan mematikan halaman`);
}

/*
 * Penulisnya harus memakai penyaring itu. Tanpa pemeriksaan ini, cukup satu
 * orang menulis `inv.tanggal || form.date` lagi dan baris "null" kembali
 * masuk — kali ini tanpa ada yang tahu sampai halamannya mati lagi.
 */
const financeSrc = kupasKomentar(readFileSync(join(AKAR, "src/pages/FinancePage.jsx"), "utf8"));
if (/date:\s*inv\.tanggal\s*\|\|/.test(financeSrc)) {
  temuan.push('src/pages/FinancePage.jsx  menulis `date: inv.tanggal || …` — teks "null" dari pembaca AI lolos lewat ||. Pakai tanggalISOAman().');
}
if (!/tanggalISOAman\s*\(/.test(financeSrc)) {
  temuan.push("src/pages/FinancePage.jsx  tidak memakai tanggalISOAman() — tanggal dari pembaca invoice masuk tanpa diperiksa");
}

/*
  ── PROFIL PEMBELI DICARI DULU, BARU DIBUAT ────────────────────────────────

  Terlihat di data 24 Okt 2026: empat pembeli punya DUA profil, dibuat
  berselang satu detik. "Bapak Aryo" paling jelas — satu penjualan, dua
  profil. Begitu juga Rizki Sekop, Ardy bactiar, dan Mr lee new hope.

  Sebabnya dua penulis untuk satu kejadian. `Sale.create` menyalakan
  otomatisasi `onSaleCreated`, yang juga membuat BuyerProfile bila belum
  ada. Otomatisasi itu MEMERIKSA lebih dulu — tetapi pemeriksaannya berjalan
  sebelum SaleWizard membuat profilnya. Keduanya melihat "belum ada",
  keduanya membuat.

  Nomor HP adalah kunci identitas pembeli di seluruh aplikasi: otomatisasi,
  perhitungan ulang profil, dan pencarian pembeli di SaleWizard semuanya
  mencocokkan lewat `hp_whatsapp`. Dua profil bernomor sama berarti riwayat
  belanja satu orang terbelah dua, dan yang dipakai adalah yang kebetulan
  terambil lebih dulu.

  Jadi siapa pun yang MEMBUAT BuyerProfile harus mencarinya lebih dulu lewat
  nomor itu. Pola yang sama sudah diperbaiki untuk FinanceTransaction di
  SaleWizard beberapa langkah di atasnya, dengan alasan yang sama persis;
  perbaikannya tidak pernah ikut dibawa ke profil pembeli.
*/
let pembuatProfil = 0;
for (const p of berkasSumber(join(AKAR, "src"))) {
  const rel = p.slice(AKAR.length + 1);
  const isi = kupasKomentar(readFileSync(p, "utf8"));
  if (!/BuyerProfile\.create\s*\(/.test(isi)) continue;
  pembuatProfil += 1;
  if (!/BuyerProfile\.filter\s*\(\s*\{\s*hp_whatsapp/.test(isi)) {
    temuan.push(
      `${rel} membuat BuyerProfile tanpa mencarinya dulu lewat hp_whatsapp.\n` +
      `      Otomatisasi onSaleCreated membuat profil untuk penjualan yang sama,\n` +
      `      dan dua pemeriksaan yang berjalan bersamaan sama-sama melihat\n` +
      `      "belum ada". Empat pembeli sudah terlanjur punya profil kembar.`,
    );
  }
}
if (pembuatProfil === 0) {
  temuan.push("penjaga profil pembeli: tidak ada lagi yang membuat BuyerProfile — penjaganya kehilangan dasarnya, periksa apakah masih relevan.");
}

/*
  ── CB/WC TIDAK BOLEH DISIMPULKAN DARI CARA MEMBELI ────────────────────────

  Ditemukan 22 Okt 2026 di tab Silsilah. Lencana asal di situ dibaca dari
  `source` — kolom yang menyebut cara kura DIPEROLEH — dengan dua pemetaan
  yang keduanya keliru, dan keliru ke arah yang berlawanan:

      beli_lokal  →  "🌍 WC"    22 kura di kawanan ini bersumber beli_lokal.
                                Membeli di dalam negeri tidak mengatakan apa
                                pun tentang tangkapan alam.
      import      →  "📦 CB"    Terbalik: saat asal_genetik ditambahkan
                                18 Okt, impor justru diklasifikasi WC.

  Silsilah adalah layar tempat orang memutuskan pasangan kawin, dan CB/WC
  ikut menentukan harga indukan. Sejak 18 Okt jawabannya punya kolomnya
  sendiri — `asal_genetik` — jadi tidak ada lagi alasan menebaknya.

  Yang dilarang di sini hanya tiga nilai `source` yang BENAR-BENAR tidak
  membawa keterangan asal-usul. `hasil_sendiri → CBB` dibiarkan: hasil
  tetasan sendiri memang captive bred menurut definisi.
*/
const SUMBER_BISU = ["beli_lokal", "import", "tidak_diketahui"];
const POLA_KLAIM = /\b(WC|CB|CBB|Wild\s*Caught|Captive\s*Bred)\b/i;

function berkasSumber(dir, keluar = []) {
  for (const nama of readdirSync(dir)) {
    const p = join(dir, nama);
    if (statSync(p).isDirectory()) berkasSumber(p, keluar);
    else if (/\.(js|jsx)$/.test(nama)) keluar.push(p);
  }
  return keluar;
}

let klaimDiperiksa = 0;
for (const p of berkasSumber(join(AKAR, "src"))) {
  const rel = p.slice(AKAR.length + 1);
  const baris = kupasKomentar(readFileSync(p, "utf8")).split("\n");
  baris.forEach((b, i) => {
    for (const sumber of SUMBER_BISU) {
      /*
        Yang diperiksa NILAI yang dipetakan, bukan seluruh barisnya.

        Peta sumber sering ditulis satu baris, dan satu di antaranya memuat
        klaim yang SAH — `hasil_sendiri: "CBB (Captive Bred)"`. Menguji
        seluruh baris membuat ketiga kunci lain di baris yang sama ikut
        tertuduh, padahal nilainya sendiri jujur: "Lokal", "Import", "Tidak
        Diketahui". Penjaga yang menuduh baris yang benar akan dimatikan
        orang, bukan dipatuhi.
      */
      const cocok = b.match(new RegExp(`\\b${sumber}\\s*:\\s*([^,}\\n]*)`));
      if (!cocok) continue;
      klaimDiperiksa += 1;
      if (!POLA_KLAIM.test(cocok[1])) continue;
      temuan.push(
        `${rel}:${i + 1} menyimpulkan asal genetik dari \`source: ${sumber}\`.\n` +
        `      Cara memperoleh kura tidak mengatakan CB atau WC. Sejak 18 Okt 2026\n` +
        `      jawabannya ada di kolom \`asal_genetik\`; pakai itu, dan katakan\n` +
        `      "belum ditentukan" bila kosong.\n` +
        `      ${sumber}: ${cocok[1].trim().slice(0, 80)}`,
      );
    }
  });
}

if (temuan.length) {
  console.error(`${temuan.length} masalah pada ronda kandang.\n\n` + temuan.map((t) => "  " + t).join("\n") + "\n");
  process.exit(1);
}
console.log(
  `Ronda lengkap (${ronda.length} kandang dari ${NYATA.length} tercatat, keempat Bonsai ikut), ` +
  `${syarat.length} syarat muat ulang + ${jadwalUji.length} irama jadwal + ${belanjaUji.length} barang belanja + ` +
  `resep v7 (${RESMI.length} bahan) + ${stokUji.length} golongan stok + ${cariUji.length} pencarian induk + ${bulanUji.length} saringan bulan + ${mundurUji.length} hitung mundur + ${mendesakUji.length} clutch mendesak + ${betinaUji.length} peringkat betina + ${tahunanUji.length} rekap tahunan + ${fertilUji.length} hitungan fertil + ${tanggalUji.length} tanggal tak terpercaya + ${racikUji.length} izin meracik + ${usulUji.length} usul poin AI + ${setelanUji.length} kunci setelan + ${miripUji.length + miripBaruUji.length} judul mirip tugas + ${anakanUji.length} bentuk anakan + ${barisUji.length} kunci baris checklist + ${hariUji.length} bentuk hari pembayaran surut + ${jendelaUji.length} jendela bayar surut + ${tandaUjiKasus.length + checklistBaruKasus.length} penanda data uji + ${siklusUji.length} siklus bertelur + ${cekKandang.length} rekam kandang + ${jumlahUji.length} jumlah poin sejudul + ${ongkirUji.length} penanggung ongkir + ${trayUji.length} tray telur + ${trayLemariUji} baki per inkubator + ${ambangUji.length} ambang + ${alarmUji.length} alarm inkubator + ${targetUji.length} kemajuan target + ${klusterUji.length} umur kluster penyakit + 10 kelompok inisiatif + ${hargaUji.length + barangUji.length} harga supplier + ${andalUji.length} keandalan supplier + ${bersihUji.length} kolom kura dibersihkan + ${hargaUjiKura.length} harga beli kura + ${awalUji.length + telurUji.length + massalUji.length} baris telur + ${hbUji.length + hbKawananUji.length} isian massal harga beli + ${niatUji.length} jawaban baris isian + ${pitaUji.length} pita ukuran + ${asetUji.length} nilai aset + ${brgUji.length} harga barang gudang + ${asalUji.length} baris kembar asal + ${susunUji.length} susunan nilai + ${teratasUji.length} kelompok teratas + ${klaimDiperiksa} pemetaan sumber kura + ${pembuatProfil} pembuat profil pembeli + ${namaMiripUji.length} nama mirip + ${barisPakanUji} baris pakan satu pintu + ${clutchKembarUji} clutch kembar + ${modalUji.length} modal kerja + ${sebandingUji.length} selisih sebanding + ${zonaUji} tanggal setempat lintas zona + ${wibUji} tanggal WIB sisi server + ${muatUji} pemulihan unduhan halaman + ${kedaluwarsaUji} penilaian kedaluwarsa + ${indukUji} telur berinduk perkiraan diuji.`,
);
process.exit(0);
