const daftarRiwayat = document.getElementById("daftarRiwayat");
const ringkas = document.querySelector(".ringkas");

let data = JSON.parse(localStorage.getItem("dompetAI")) || [];
let totalMasuk = 0, totalKeluar = 0, saldo = 0;

data.forEach(item => {
    if (item.jenis === "pemasukan") totalMasuk += item.jumlah;
    else totalKeluar += item.jumlah;
});
saldo = totalMasuk - totalKeluar;

ringkas.innerHTML = `
    <div>Total Masuk: <span class="masuk">Rp ${totalMasuk.toLocaleString("id-ID")}</span></div>
    <div>Total Keluar: <span class="keluar">Rp ${totalKeluar.toLocaleString("id-ID")}</span></div>
    <div>Saldo Akhir: <span class="saldo">Rp ${saldo.toLocaleString("id-ID")}</span></div>
`;

if (data.length === 0) {
    daftarRiwayat.innerHTML = `<div class="kartu">Belum ada transaksi yang dicatat. Mulai catat di halaman utama ya! 😊</div>`;
} else {
    data.reverse().forEach(item => {
        const kartu = document.createElement("div");
        kartu.className = `kartu ${item.jenis}`;
        kartu.innerHTML = `
            <div class="judul">
                <span>${item.catatan}</span>
                <span class="uang">${item.jenis === "pemasukan" ? "+" : "-"}Rp ${item.jumlah.toLocaleString("id-ID")}</span>
            </div>
            <span class="kategori">${item.kategori}</span>
            <div class="waktu">${item.waktu}</div>
        `;
        daftarRiwayat.appendChild(kartu);
    });
}
