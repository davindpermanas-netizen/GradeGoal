import * as readlineSync from "readline-sync";

// Struktur data setiap komponen penilaian
interface KomponenNilai {
  id: string;
  nama: string;
  bobot: number;
  nilai: number | null;
}

// Menyimpan seluruh komponen penilaian
const komponen: KomponenNilai[] = [];

// Menyimpan target nilai akhir
let targetInput = 0;

// Mengelola nomor ID secara otomatis
let nomorId = 1;

// Menghitung total bobot seluruh komponen
function hitungTotalBobot(data: KomponenNilai[]): number {
  let total = 0;
  for (const item of data) {
    total += item.bobot;
  }
  return total;
}

// Menghitung Total Kontribusi Nilai (TKN) dari komponen yang sudah dinilai
function hitungTKN(data: KomponenNilai[]): number {
  let tkn = 0;
  for (const item of data) {
    if (item.nilai !== null) {
      tkn += (item.nilai * item.bobot) / 100;
    }
  }
  return tkn;
}

// Menghitung sisa bobot (total bobot komponen yang belum dinilai)
function hitungSisaBobot(data: KomponenNilai[]): number {
  let sisa = 0;
  for (const item of data) {
    if (item.nilai === null) {
      sisa += item.bobot;
    }
  }
  return sisa;
}

// Menghitung Nilai yang Dibutuhkan (NB) pada komponen yang belum dinilai
function hitungNB(target: number, tkn: number, sisaBobot: number): number {
  return (target - tkn) / (sisaBobot / 100);
}

// Menentukan kategori peluang berdasarkan NB
function tentukanKategori(nb: number): string {
  if (nb <= 50) {
    return "RENDAH";
  } else if (nb <= 75) {
    return "SEDANG";
  } else if (nb <= 100) {
    return "TINGGI";
  }
  return "MUSTAHIL";
}

// Mencari komponen berdasarkan ID (mengembalikan null jika tidak ada)
function cariKomponenById(data: KomponenNilai[], id: string): KomponenNilai | null {
  for (const item of data) {
    if (item.id === id) {
      return item;
    }
  }
  return null;
}

// Meminta target nilai dan memvalidasi input
function inputTarget(): number {
  while (true) {
    const jawaban = readlineSync.question("Masukkan target nilai akhir (0-100): ");
    const target = Number(jawaban);
    if (jawaban !== "" && !isNaN(target) && target >= 0 && target <= 100) {
      return target;
    }
    console.log("Input tidak valid. Masukkan angka 0-100.\n");
  }
}

function tambahKomponen(data: KomponenNilai[]): void {
  // Memeriksa jumlah maksimal komponen
  if (data.length >= 20) {
    console.log("\nJumlah komponen sudah mencapai batas maksimal (20).");
    return;
  }

  console.log("\n========== TAMBAH KOMPONEN PENILAIAN ==========");

  // Meminta nama komponen baru
  let nama = "";
  while (nama === "") {
    nama = readlineSync.question("Nama komponen baru: ");
    if (nama === "") {
      console.log("Nama komponen tidak boleh kosong.");
    }
  }

  // Menampilkan daftar komponen yang tersedia
  console.log("\nDaftar komponen:");
  for (const item of data) {
    console.log(item.id + ". " + item.nama + " (Bobot: " + item.bobot + "%)");
  }

  // Memilih komponen yang bobotnya akan dikurangi
  let komponenDipilih: KomponenNilai | null = null;
  while (komponenDipilih === null) {
    const idDipilih = readlineSync
      .question("\nPilih ID komponen yang bobotnya dikurangi: ")
      .toUpperCase();

    // Mencari komponen berdasarkan ID
    komponenDipilih = cariKomponenById(data, idDipilih);

    if (komponenDipilih === null) {
      console.log("ID tidak ditemukan. Silakan pilih kembali.");
    }
  }

  // Meminta jumlah bobot yang akan dialihkan
  let bobot = 0;
  while (true) {
    const inputBobot = readlineSync.question("Bobot yang dialihkan (%): ");
    const nilaiBobot = Number(inputBobot);
    if (
      inputBobot === "" ||
      isNaN(nilaiBobot) ||
      nilaiBobot <= 0 ||
      nilaiBobot >= komponenDipilih.bobot
    ) {
      console.log(
        "Bobot harus lebih dari 0 dan kurang dari " + komponenDipilih.bobot + "%.",
      );
    } else {
      bobot = nilaiBobot;
      break;
    }
  }

  // Meminta nilai komponen baru
  let nilai: number | null = null;
  while (true) {
    const inputNilai = readlineSync.question(
      "Nilai (0-100, kosongkan jika belum dinilai): ",
    );
    if (inputNilai === "") {
      nilai = null;
      break;
    }
    const nilaiInput = Number(inputNilai);
    if (!isNaN(nilaiInput) && nilaiInput >= 0 && nilaiInput <= 100) {
      nilai = nilaiInput;
      break;
    }
    console.log("Nilai harus berupa angka 0-100 atau dikosongkan.");
  }

  // Mengurangi bobot komponen lama
  komponenDipilih.bobot = komponenDipilih.bobot - bobot;

  // Membuat ID dan data komponen baru secara otomatis
  const dataBaru: KomponenNilai = {
    id: "GG" + nomorId,
    nama: nama,
    bobot: bobot,
    nilai: nilai,
  };

  // Menyimpan komponen baru ke dalam array
  data.push(dataBaru);

  // Menambah nomor ID untuk komponen berikutnya
  nomorId++;

  // Menampilkan informasi komponen yang berhasil ditambahkan
  console.log("\nKomponen berhasil ditambahkan!");
  console.log("ID Komponen : " + dataBaru.id);
  console.log("Nama        : " + dataBaru.nama);
  console.log("Bobot       : " + dataBaru.bobot + "%");
  if (dataBaru.nilai === null) {
    console.log("Nilai       : Belum dinilai");
  } else {
    console.log("Nilai       : " + dataBaru.nilai);
  }
  console.log("Bobot baru " + komponenDipilih.nama + ": " + komponenDipilih.bobot + "%");
  console.log("Total bobot saat ini: " + hitungTotalBobot(data).toFixed(2) + "%");
}

// Menu 2 (Read): menampilkan data komponen dan hasil perhitungan terbaru
function lihatData(data: KomponenNilai[]): void {
  console.log("\n====== DATA KOMPONEN DAN HASIL PERHITUNGAN ======");

  // Menampilkan seluruh data komponen yang tersimpan
  console.log("\nTarget nilai akhir: " + targetInput);
  console.log("-------------------------------------------------");
  console.log("ID".padEnd(7) + "Nama".padEnd(22) + "Bobot".padEnd(10) + "Nilai");
  console.log("-------------------------------------------------");
  for (const item of data) {
    const teksBobot = item.bobot + "%";
    const teksNilai = item.nilai === null ? "Belum dinilai" : String(item.nilai);
    console.log(
      item.id.padEnd(7) + item.nama.padEnd(22) + teksBobot.padEnd(10) + teksNilai,
    );
  }
  console.log("-------------------------------------------------");

  // Menghitung ulang TKN, total bobot, dan sisa bobot berdasarkan data terbaru
  const tkn = hitungTKN(data);
  const totalBobot = hitungTotalBobot(data);
  const sisaBobot = hitungSisaBobot(data);

  // Memeriksa apakah data tersedia dan valid
  const dataTersedia = data.length > 0;
  const bobotValid = Math.abs(totalBobot - 100) < 0.000001;

  if (!dataTersedia || !bobotValid) {
    // Menampilkan keterangan sesuai kondisi
    if (!dataTersedia) {
      console.log("\nData komponen kosong. Tambahkan komponen terlebih dahulu.");
    } else {
      console.log(
        "\nTotal bobot saat ini " +
          totalBobot.toFixed(2) +
          "%, seharusnya 100%. Perhitungan tidak dapat dilakukan.",
      );
    }
  } else {
    let nb: number | null = null;
    let status = "";
    let peluang = "";

    if (sisaBobot > 0) {
      // Masih ada komponen yang belum dinilai: hitung NB
      nb = hitungNB(targetInput, tkn, sisaBobot);

      if (tkn >= targetInput) {
        status = "Target sudah tercapai";
        peluang = "SUKSES";
      } else {
        status = "Target belum tercapai";
        peluang = tentukanKategori(nb);
      }
    } else {
      // Semua komponen sudah dinilai: sisa bobot = 0, NB tidak dihitung
      if (tkn >= targetInput) {
        status = "Target sudah tercapai";
        peluang = "SUKSES";
      } else {
        status = "Target tidak dapat tercapai";
        peluang = "MUSTAHIL";
      }
    }

    // Menampilkan hasil perhitungan terbaru
    console.log("\n========== HASIL PERHITUNGAN ==========");
    console.log("TKN (Total Kontribusi Nilai) : " + tkn.toFixed(2));
    console.log("Sisa bobot                   : " + sisaBobot.toFixed(2) + "%");
    if (nb === null) {
      console.log("NB (Nilai yang Dibutuhkan)   : Tidak dihitung");
    } else {
      console.log("NB (Nilai yang Dibutuhkan)   : " + nb.toFixed(2));
    }
    console.log("Status target                : " + status);
    console.log("Peluang                      : " + peluang);
  }

  // Menunggu pengguna menekan Enter untuk kembali ke menu utama
  readlineSync.question("\nTekan Enter untuk kembali ke menu utama...");
}

// Menu 3 (Update): memperbarui nama, bobot, atau nilai komponen berdasarkan ID
function perbaruiKomponen(data: KomponenNilai[]): void {
  console.log("\n========== PERBARUI KOMPONEN PENILAIAN ==========");

  // Kasus tepi: data masih kosong
  if (data.length === 0) {
    console.log("Data komponen kosong. Tidak ada yang dapat diperbarui.");
    return;
  }

  // Menampilkan daftar komponen yang tersedia
  console.log("\nDaftar komponen:");
  for (const item of data) {
    let teksNilai = "Belum dinilai";
    if (item.nilai !== null) {
      teksNilai = String(item.nilai);
    }
    console.log(
      item.id + ". " + item.nama + " (Bobot: " + item.bobot + "%, Nilai: " + teksNilai + ")",
    );
  }

  // Input ID komponen yang ingin diubah
  const idDiubah = readlineSync
    .question("\nMasukkan ID komponen yang ingin diubah: ")
    .toUpperCase();

  // Sistem mencari ID komponen
  const dipilih = cariKomponenById(data, idDiubah);

  // ID ditemukan? Tidak: tampilkan pesan data tidak ditemukan
  if (dipilih === null) {
    console.log("Data dengan ID '" + idDiubah + "' tidak ditemukan.");
    return;
  }

  // Input perubahan nama, bobot, nilai, atau status penilaian
  console.log("\nKosongkan input jika bagian tersebut tidak ingin diubah.");
  const inputNama = readlineSync.question("Nama baru (sekarang: " + dipilih.nama + "): ");
  const inputBobot = readlineSync.question(
    "Bobot baru dalam % (sekarang: " + dipilih.bobot + "): ",
  );
  const inputNilai = readlineSync.question(
    "Nilai baru 0-100 (ketik - untuk mengubah menjadi belum dinilai): ",
  );

  // Kasus tepi: tidak ada bagian yang diubah
  if (inputNama === "" && inputBobot === "" && inputNilai === "") {
    console.log("\nTidak ada perubahan yang dilakukan.");
    return;
  }

  // Validasi input
  let inputValid = true;

  // Memeriksa bobot baru
  let bobotBaru = dipilih.bobot;
  if (inputBobot !== "") {
    bobotBaru = Number(inputBobot);
    if (isNaN(bobotBaru) || bobotBaru <= 0 || bobotBaru > 100) {
      inputValid = false;
    }
  }

  // Memeriksa nilai baru atau status penilaian
  let nilaiBaru = dipilih.nilai;
  if (inputNilai === "-") {
    nilaiBaru = null;
  } else if (inputNilai !== "") {
    const angkaNilai = Number(inputNilai);
    if (isNaN(angkaNilai) || angkaNilai < 0 || angkaNilai > 100) {
      inputValid = false;
    } else {
      nilaiBaru = angkaNilai;
    }
  }

  // Tidak valid: tampilkan pesan input tidak valid (data tidak diubah)
  if (!inputValid) {
    console.log("\nInput tidak valid. Bobot harus 1-100 dan nilai harus 0-100 atau -.");
    console.log("Data tidak diubah.");
    return;
  }

  // Simpan perubahan (perbarui data dalam array)
  if (inputNama !== "") {
    dipilih.nama = inputNama;
  }
  dipilih.bobot = bobotBaru;
  dipilih.nilai = nilaiBaru;

  // Tampilkan pesan data berhasil diperbarui
  console.log("\nData berhasil diperbarui!");
  console.log("ID Komponen : " + dipilih.id);
  console.log("Nama        : " + dipilih.nama);
  console.log("Bobot       : " + dipilih.bobot + "%");
  if (dipilih.nilai === null) {
    console.log("Nilai       : Belum dinilai");
  } else {
    console.log("Nilai       : " + dipilih.nilai);
  }
  console.log("Total bobot saat ini: " + hitungTotalBobot(data).toFixed(2) + "%");
  if (Math.abs(hitungTotalBobot(data) - 100) > 0.000001) {
    console.log("Perhatian: total bobot tidak lagi 100%. Perbarui bobot komponen lain.");
  }
}

// Menu 4 (Delete): menghapus komponen berdasarkan ID
function hapusKomponen(data: KomponenNilai[]): void {
  console.log("\n========== HAPUS KOMPONEN PENILAIAN ==========");

  // Kasus tepi: data masih kosong
  if (data.length === 0) {
    console.log("Data komponen kosong. Tidak ada yang dapat dihapus.");
    return;
  }

  // Menampilkan daftar komponen yang tersedia
  console.log("\nDaftar komponen:");
  for (const item of data) {
    console.log(item.id + ". " + item.nama + " (Bobot: " + item.bobot + "%)");
  }

  // Meminta ID komponen yang ingin dihapus
  const idDihapus = readlineSync
    .question("\nMasukkan ID komponen yang ingin dihapus: ")
    .trim()
    .toUpperCase();

  // Mencari posisi komponen di dalam array
  const index = data.findIndex((item) => item.id === idDihapus);

  // Jika ID tidak ditemukan
  if (index === -1) {
    console.log("Data dengan ID '" + idDihapus + "' tidak ditemukan.");
    return;
  }

  // Meminta konfirmasi penghapusan (Y/N), diulang sampai jawaban valid
  const target = data[index] as KomponenNilai;
  let jawaban = "";
  while (jawaban !== "Y" && jawaban !== "N") {
    jawaban = readlineSync
      .question("Yakin menghapus " + target.id + " (" + target.nama + ")? (Y/N): ")
      .trim()
      .toUpperCase();
    if (jawaban !== "Y" && jawaban !== "N") {
      console.log("Jawaban tidak valid. Ketik Y atau N.");
    }
  }

  if (jawaban === "N") {
    console.log("Penghapusan dibatalkan.");
    return;
  }

  // Menghapus 1 data pada posisi index, sisa array otomatis rapat
  data.splice(index, 1);
  console.log("\nKomponen " + target.id + " (" + target.nama + ") berhasil dihapus.");
  console.log("Total bobot saat ini: " + hitungTotalBobot(data).toFixed(2) + "%");
  if (data.length > 0 && Math.abs(hitungTotalBobot(data) - 100) > 0.000001) {
    console.log("Perhatian: total bobot tidak lagi 100%. Perbarui bobot komponen lain.");
  }
}

// Menu 5 (Search): mencari komponen berdasarkan nama/ID dan filter status penilaian
function cariKomponen(data: KomponenNilai[]): void {
  console.log("\n========== CARI KOMPONEN PENILAIAN ==========");

  // Input kata kunci pencarian (tidak boleh kosong)
  let kataKunci = "";
  while (kataKunci === "") {
    kataKunci = readlineSync
      .question("Masukkan kata kunci (nama/ID komponen): ")
      .trim()
      .toLowerCase();
    if (kataKunci === "") {
      console.log("Kata kunci tidak boleh kosong.");
    }
  }

  // Pilih filter tambahan (status penilaian)
  console.log("\nFilter status penilaian:");
  console.log("1. Semua");
  console.log("2. Sudah dinilai");
  console.log("3. Belum dinilai");
  let filter = "";
  while (filter !== "1" && filter !== "2" && filter !== "3") {
    filter = readlineSync.question("Pilih filter (1-3): ").trim();
    if (filter !== "1" && filter !== "2" && filter !== "3") {
      console.log("Pilihan tidak valid. Masukkan angka 1-3.");
    }
  }

  // Sistem mencari data berdasarkan nama/ID dan filter status penilaian
  const hasil: KomponenNilai[] = [];
  for (const item of data) {
    const cocokKataKunci =
      item.nama.toLowerCase().includes(kataKunci) ||
      item.id.toLowerCase().includes(kataKunci);

    let cocokFilter = true;
    if (filter === "2") {
      cocokFilter = item.nilai !== null;
    } else if (filter === "3") {
      cocokFilter = item.nilai === null;
    }

    if (cocokKataKunci && cocokFilter) {
      hasil.push(item);
    }
  }

  // Data ditemukan?
  if (hasil.length === 0) {
    // Tidak: tampilkan pesan data tidak ditemukan
    console.log("\nData tidak ditemukan.");
  } else {
    // Ya: tampilkan hasil pencarian
    console.log("\nDitemukan " + hasil.length + " komponen:");
    console.log("-------------------------------------------------");
    console.log("ID".padEnd(7) + "Nama".padEnd(22) + "Bobot".padEnd(10) + "Nilai");
    console.log("-------------------------------------------------");
    for (const item of hasil) {
      const teksBobot = item.bobot + "%";
      const teksNilai = item.nilai === null ? "Belum dinilai" : String(item.nilai);
      console.log(
        item.id.padEnd(7) + item.nama.padEnd(22) + teksBobot.padEnd(10) + teksNilai,
      );
    }
    console.log("-------------------------------------------------");
  }

  // Pengguna menekan Enter untuk kembali ke menu utama
  readlineSync.question("\nTekan Enter untuk kembali ke menu utama...");
}

function menuUtama(data: KomponenNilai[]): void {
  let berjalan = true;
  while (berjalan) {
    console.log("\n=============== MENU UTAMA ===============");
    console.log("1. Tambah Komponen Penilaian");
    console.log("2. Lihat Data dan Hasil Perhitungan");
    console.log("3. Perbarui Komponen Penilaian");
    console.log("4. Hapus Komponen Penilaian");
    console.log("5. Cari Komponen Penilaian");
    console.log("6. Keluar");
    const pilihan = readlineSync.question("Pilih menu (1-6): ");
    switch (pilihan) {
      // Menu 1: Tambah Komponen Penilaian
      case "1":
        tambahKomponen(data);
        break;

      // Menu 2: Tampilkan Data dan Hasil Perhitungan
      case "2":
        lihatData(data);
        break;

      // Menu 3: Perbarui Komponen Penilaian
      case "3":
        perbaruiKomponen(data);
        break;

      // Menu 4: Hapus Komponen Penilaian
      case "4":
        hapusKomponen(data);
        break;

      // Menu 5: Cari Komponen Penilaian
      case "5":
        cariKomponen(data);
        break;

      // Menu 6: Keluar
      case "6":
        console.log("Terima kasih sudah menggunakan GradeGoal ^_^");
        berjalan = false;
        break;

      default:
        console.log("Pilihan tidak valid. Masukkan angka 1-6.");
        break;
    }
  }
}

function main(): void {
  // Menampilkan judul dan petunjuk program
  console.log("\n================================================");
  console.log("                  GRADE GOAL");
  console.log("        Sistem Target Nilai Akademik");
  console.log("================================================\n");
  console.log("- Total bobot seluruh komponen harus 100%.");
  console.log("- Kosongkan nilai jika komponen belum dinilai.\n");

  let totalBobot = 0;
  let dataValid = false;

  // Mengulang input sampai seluruh data valid
  while (true) {
    // Mengosongkan data jika input sebelumnya tidak valid
    komponen.length = 0;
    totalBobot = 0;
    dataValid = true;

    // Meminta jumlah komponen penilaian
    const inputJumlah = readlineSync.question("Jumlah komponen penilaian (1-20): ");
    const jumlahKomponen = Number(inputJumlah);

    // Memvalidasi jumlah komponen (harus bilangan bulat 1-20)
    if (
      inputJumlah === "" ||
      isNaN(jumlahKomponen) ||
      jumlahKomponen !== Math.floor(jumlahKomponen) ||
      jumlahKomponen < 1 ||
      jumlahKomponen > 20
    ) {
      console.log("Jumlah komponen tidak valid. Masukkan angka 1-20.\n");
      continue;
    }

    // Memasukkan data setiap komponen penilaian
    for (let i = 0; i < jumlahKomponen; i++) {
      console.log("\n--- Komponen " + (i + 1) + " ---");
      const nama = readlineSync.question("Nama komponen penilaian: ");
      const inputBobot = readlineSync.question("Bobot komponen (%): ");
      const bobot = Number(inputBobot);
      const inputNilai = readlineSync.question(
        "Nilai (0-100, kosongkan jika belum dinilai): ",
      );

      // Mengubah input kosong menjadi null
      let nilai: number | null = null;
      if (inputNilai !== "") {
        nilai = Number(inputNilai);
      }

      // Memeriksa validitas setiap komponen
      let komponenValid = true;
      if (nama === "") {
        komponenValid = false;
      }
      if (inputBobot === "" || isNaN(bobot) || bobot <= 0 || bobot > 100) {
        komponenValid = false;
      }
      if (nilai !== null && (isNaN(nilai) || nilai < 0 || nilai > 100)) {
        komponenValid = false;
      }
      if (!komponenValid) {
        dataValid = false;
      }

      // Menyimpan komponen dengan ID otomatis
      komponen.push({
        id: "GG" + (i + 1),
        nama: nama,
        bobot: bobot,
        nilai: nilai,
      });

      // Menghitung total bobot
      totalBobot += bobot;
    }

    // Meminta target nilai akhir
    targetInput = inputTarget();

    // Memeriksa apakah total bobot tepat 100%
    const bobotValid = Math.abs(totalBobot - 100) < 0.000001;

    // Melanjutkan jika seluruh data sudah valid
    if (dataValid && bobotValid) {
      nomorId = jumlahKomponen + 1;
      break;
    }
    console.log(
      "\nData tidak valid. Periksa kembali nama, bobot, nilai, dan total bobot harus 100%.\n",
    );
  }

  // Menampilkan pemberitahuan jika data berhasil disimpan
  console.log("\nData komponen penilaian berhasil disimpan.");
  console.log("Silakan gunakan menu utama untuk mengelola data.");

  // Berpindah ke menu utama
  menuUtama(komponen);
}

main();
