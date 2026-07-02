let dataKeuangan = JSON.parse(localStorage.getItem("dompetAI")) || [];
const chatArea = document.getElementById("chatArea");
const inputPesan = document.getElementById("pesanUser");
const tampilSaldo = document.getElementById("totalSaldo");

tampilkanPesan("Halo! 👋 Saya siap bantu catat uangmu. <br><br>✅ Contoh tulis: <br>• Beli makan siang 20000 <br>• Terima uang saku 100000 <br><br>✅ Perintah lain: <br>• Ketik 'ringkasan' lihat laporan <br>• Klik tombol di bawah lihat riwayat lengkap", "bot");

hitungSaldo();

function kirimPesan() {
    const teks = inputPesan.value.trim();
    if (!teks) return;
    
    tampilkanPesan(teks, "user");
    prosesPesan(teks);
    inputPesan.value = "";
}
inputPesan.addEventListener("keydown", e => e.key === "Enter" && kirimPesan());

function tampilkanPesan(teks, pengirim) {
    const div = document.createElement("div");
    div.className = `pesan ${pengirim}`;
    div.innerHTML = teks;
    chatArea.appendChild(div);
    chatArea.scrollTop = chatArea.scrollHeight;
}

function prosesPesan(teks) {
    const kata = teks.toLowerCase();
    const angka = teks.match(/\d+/g)?.join("") || "0";
    const jumlah = parseInt(angka);

    if (kata.includes("ringkasan") || kata.includes("saldo")) {
        lihatRingkasan();
        return;
    }
    if (kata.includes("hapus semua") || kata.includes("reset")) {
        hapusSemua();
        return;
    }
    if (jumlah === 0) {
        tampilkanPesan("⚠️ Saya belum temukan jumlah uangnya ya. Coba tulis ulang dengan angka, contoh: beli air 5000 😊", "bot");
        return;
    }

    let jenis = "pengeluaran";
    let kategori = "Lainnya";

    if (kata.includes("masuk") || kata.includes("gaji") || kata.includes("terima") || kata.includes("dapat") || kata.includes("transfer masuk")) {
        jenis = "pemasukan";
    }

    if (kata.includes("makan") || kata.includes("nasi") || kata.includes("minum") || kata.includes("jajan")) kategori = "Makanan & Minuman";
    else if (kata.includes("bensin") || kata.includes("ojek") || kata.includes("bus") || kata.includes("transport")) kategori = "Transportasi";
    else if (kata.includes("baju") || kata.includes("belanja") || kata.includes("barang")) kategori = "Belanja";
    else if (kata.includes("sekolah") || kata.includes("kuliah") || kata.includes("buku") || kata.includes("biaya")) kategori = "Pendidikan";

    dataKeuangan.push({
        catatan: teks,
        jumlah: jumlah,
        jenis: jenis,
        kategori: kategori,
        waktu: new Date().toLocaleString("id-ID")
    });

    simpanData();
    hitungSaldo();

    tampilkanPesan(`✅ Tersimpan! <br>📝 Catatan: ${teks} <br>💰 ${jenis.toUpperCase()}: Rp ${jumlah.toLocaleString("id-ID")} <br>📂 Kategori: ${kategori}`, "bot");
}

function simpanData() {
    localStorage.setItem("dompetAI", JSON.stringify(dataKeuangan));
}

function hitungSaldo() {
    let saldo = 0;
    dataKeuangan.forEach(item => {
        if (item.jenis === "pemasukan") saldo += item.jumlah;
        else saldo -= item.jumlah;
    });
    tampilSaldo.textContent = `Rp ${saldo.toLocaleString("id-ID")}`;
    tampilSaldo.style.color = saldo >= 0 ? "#16a34a" : "#ef4444";
}

function lihatRingkasan() {
    let totalMasuk = 0, totalKeluar = 0;
    dataKeuangan.forEach(item => {
        if (item.jenis === "pemasukan") totalMasuk += item.jumlah;
        else totalKeluar += item.jumlah;
    });
    tampilkanPesan(`📊 Ringkasan: <br>✅ Total Pemasukan: Rp ${totalMasuk.toLocaleString("id-ID")} <br>❌ Total Pengeluaran: Rp ${totalKeluar.toLocaleString("id-ID")} <br>💵 Saldo: Rp ${(totalMasuk - totalKeluar).toLocaleString("id-ID")}`, "bot");
}

function hapusSemua() {
    if (confirm("Yakin mau hapus SEMUA riwayat transaksi? Data tidak bisa dikembalikan ya!")) {
        dataKeuangan = [];
        localStorage.removeItem("dompetAI");
        chatArea.innerHTML = "";
        tampilkanPesan("Semua data sudah dihapus. Mulai catat baru lagi ya! 😊", "bot");
        hitungSaldo();
    }
}
