import { createInterface, type Interface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// Struktur data setiap komponen penilaian
interface KomponenNilai {
  id: string;
  nama: string;
  bobot: number;
  nilai: number | null;
}

// Membuat koneksi input dan output terminal
const rl: Interface = createInterface({ input, output });

// Menyimpan seluruh komponen penilaian
const komponen: KomponenNilai[] = [];

// Menyimpan target nilai akhir
let targetInput = 0;

// Mengelola nomor ID secara otomatis
let nomorId = 1;

// Menghitung total bobot seluruh komponen
function hitungTotalBobot(data: KomponenNilai[]): number {
  return data.reduce((total, item) => total + item.bobot, 0);
}

// Meminta target nilai dan memvalidasi input
async function inputTarget(rl: Interface): Promise<number> {
  while (true) {
    const jawaban = (
      await rl.question("Masukkan target nilai akhir (0-100): ")
    ).trim();
    const target = Number(jawaban);
    if (
      jawaban !== "" &&
      Number.isFinite(target) &&
      target >= 0 &&
      target <= 100
    ) {
      return target;
    }
    console.log("Input tidak valid. Masukkan angka 0-100.\n");
  }
}

async function tambahKomponen(
  rl: Interface,
  data: KomponenNilai[],
): Promise<void> {
  
  // Memeriksa jumlah maksimal komponen
  if (data.length >= 20) {
    console.log("\nJumlah komponen sudah mencapai batas maksimal (20).");
    return;
  }

  console.log("\n========== TAMBAH KOMPONEN PENILAIAN ==========");

  // Meminta nama komponen baru
     let nama = "";
  while (true) {
    nama = (await rl.question("Nama komponen baru: ")).trim();
    const sudahAda = data.some(
      (item) => item.nama.toLowerCase() === nama.toLowerCase(),
    );
    if (nama === "") {
      console.log("Nama komponen tidak boleh kosong.");
    } else if (sudahAda) {
      console.log("Nama komponen sudah digunakan.");
    } else {
      break;
    }
  }

  // Menampilkan daftar komponen yang tersedia
  console.log("\nDaftar komponen:");
  for (const item of data) {
    console.log(`${item.id}. ${item.nama} (Bobot: ${item.bobot}%)`);
  }

  // Memilih komponen yang bobotnya akan dikurangi
  let komponenDipilih: KomponenNilai | undefined;
  while (!komponenDipilih) {
    const idDipilih = (
      await rl.question("\nPilih ID komponen yang bobotnya dikurangi: ")
    )
      .trim()
      .toUpperCase();
    komponenDipilih = data.find((item) => item.id === idDipilih);
    if (!komponenDipilih) {
      console.log("ID tidak ditemukan. Silakan pilih kembali.");
    }
  }

  // Meminta jumlah bobot yang akan dialihkan
  let bobot = 0;
  while (true) {
    const inputBobot = (await rl.question("Bobot yang dialihkan (%): ")).trim();
    const nilaiBobot = Number(inputBobot);
    if (
      inputBobot === "" ||
      !Number.isFinite(nilaiBobot) ||
      nilaiBobot <= 0 ||
      nilaiBobot >= komponenDipilih.bobot
    ) {
      console.log(
        `Bobot harus lebih dari 0 dan kurang dari ${komponenDipilih.bobot}%.`,
      );
      continue;
    }
    bobot = nilaiBobot;
    break;
  }

  // Meminta nilai komponen baru
  let nilai: number | null = null;
  while (true) {
    const inputNilai = (
      await rl.question("Nilai (0-100, kosongkan jika belum dinilai): ")
    ).trim();
    if (inputNilai === "") {
      nilai = null;
      break;
    }
    const nilaiInput = Number(inputNilai);
    if (Number.isFinite(nilaiInput) && nilaiInput >= 0 && nilaiInput <= 100) {
      nilai = nilaiInput;
      break;
    }
    console.log("Nilai harus berupa angka 0-100 atau dikosongkan.");
  }

  // Mengurangi bobot komponen lama
  komponenDipilih.bobot -= bobot;

  // Membuat ID dan data komponen baru secara otomatis
  const dataBaru: KomponenNilai = {
    id: `GG${nomorId}`,
    nama: nama.trim(),
    bobot,
    nilai,
  };

  // Menyimpan komponen baru ke dalam array
  data.push(dataBaru);

  // Menambah nomor ID untuk komponen berikutnya
  nomorId++;

  // Menampilkan informasi komponen yang berhasil ditambahkan
  console.log("\nKomponen berhasil ditambahkan!");
  console.log(`ID Komponen : ${dataBaru.id}`);
  console.log(`Nama        : ${dataBaru.nama}`);
  console.log(`Bobot       : ${dataBaru.bobot}%`);
  console.log(`Nilai       : ${dataBaru.nilai ?? "Belum dinilai"}`);
  console.log(`Bobot baru ${komponenDipilih.nama}: ${komponenDipilih.bobot}%`);
  console.log(`Total bobot saat ini: ${hitungTotalBobot(data).toFixed(2)}%`);
}

async function menuUtama(rl: Interface, data: KomponenNilai[]): Promise<void> {
  let berjalan = true;
  while (berjalan) {
    console.log("\n=============== MENU UTAMA ===============");
    console.log("1. Tambah Komponen Penilaian");
    console.log("2. Lihat Data dan Hasil Perhitungan");
    console.log("3. Perbarui Komponen Penilaian");
    console.log("4. Hapus Komponen Penilaian");
    console.log("5. Cari Komponen Penilaian");
    console.log("6. Keluar");
    const pilihan = (await rl.question("Pilih menu (1-6): ")).trim();
    switch (pilihan) {
      // Menu 1: Create
      case "1":
        await tambahKomponen(rl, data);
        break;

      // Menu 2: Read
      case "2":
        console.log("Fitur Lihat Data dan Hasil Perhitungan belum tersedia.");
        break;

      // Menu 3: Update
      case "3":
        console.log("Fitur Perbarui Komponen Penilaian belum tersedia.");
        break;

      // Menu 4: Delete
      case "4":
        console.log("Fitur Hapus Komponen Penilaian belum tersedia.");
        break;

      // Menu 5: Search
      case "5":
        console.log("Fitur Cari Komponen Penilaian belum tersedia.");
        break;

      // Menu 6: Exit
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

async function main(): Promise<void> {
  try {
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
      const inputJumlah = (
        await rl.question("Jumlah komponen penilaian (1-20): ")
      ).trim();
      const jumlahKomponen = Number(inputJumlah);

      // Memvalidasi jumlah komponen
      const jumlahValid =
        inputJumlah !== "" &&
        Number.isFinite(jumlahKomponen) &&
        Number.isInteger(jumlahKomponen) &&
        jumlahKomponen >= 1 &&
        jumlahKomponen <= 20;
      if (!jumlahValid) {
        console.log("Jumlah komponen tidak valid. Masukkan angka 1-20.\n");
        continue;
      }

      // Memasukkan data setiap komponen penilaian
      for (let i = 0; i < jumlahKomponen; i++) {
        console.log(`\n--- Komponen ${i + 1} ---`);
        const nama = (await rl.question("Nama komponen penilaian: ")).trim();
        const inputBobot = (await rl.question("Bobot komponen (%): ")).trim();
        const bobot = Number(inputBobot);
        const inputNilai = (
          await rl.question("Nilai (0-100, kosongkan jika belum dinilai): ")
        ).trim();

        // Mengubah input kosong menjadi null
        const nilai: number | null =
          inputNilai === "" ? null : Number(inputNilai);

        // Memeriksa validitas setiap komponen
        const komponenValid =
          nama.length > 0 &&
          inputBobot !== "" &&
          Number.isFinite(bobot) &&
          bobot > 0 &&
          bobot <= 100 &&
          (nilai === null ||
            (Number.isFinite(nilai) && nilai >= 0 && nilai <= 100));
        dataValid = dataValid && komponenValid;

        // Menyimpan komponen dengan ID otomatis
        komponen.push({
          id: `GG${i + 1}`,
          nama,
          bobot,
          nilai,
        });

        // Menghitung total bobot
        totalBobot += bobot;
      }

      // Meminta target nilai akhir
      targetInput = await inputTarget(rl);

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
    await menuUtama(rl, komponen);
  } finally {
    // Menutup terminal input setelah program selesai
    rl.close();
  }
}

main().catch((error: unknown) => {
  console.error("Terjadi kesalahan:", error);
});
