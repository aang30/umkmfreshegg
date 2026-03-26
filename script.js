// Fungsi hitung otomatis setiap ada input jumlah
function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const price = parseInt(
      card.querySelector(".harga").getAttribute("data-price"),
    );
    const qty = parseInt(card.querySelector(".qty").value) || 0;
    total += price * qty;
  });

  document.getElementById("display-total").innerText =
    "Rp " + total.toLocaleString("id-ID");
}

// Fungsi kirim pesan ke WhatsApp
function kirimWA() {
  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const total = document.getElementById("display-total").innerText;

  if (!nama || !alamat || total === "Rp 0") {
    alert("Ops! Pastikan nama, alamat, dan jumlah pesanan sudah terisi ya.");
    return;
  }

  let pesan = `*PESANAN BARU - FRESH EGG*\n`;
  pesan += `--------------------------------\n`;

  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    const namaProduk = card.querySelector("h3").innerText;
    const qty = card.querySelector(".qty").value;
    if (qty > 0) {
      pesan += `🥚 ${namaProduk}: *${qty}* unit\n`;
    }
  });

  pesan += `--------------------------------\n`;
  pesan += `*Total Bayar:* ${total}\n\n`;
  pesan += `*Data Pengiriman:* \n`;
  pesan += `👤 Nama: ${nama}\n`;
  pesan += `📍 Alamat: ${alamat}\n\n`;
  pesan += `_Mohon segera diproses ya, terima kasih!_`;

  const phone = "6281216951499"; // Nomor CS target
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(pesan)}`;

  window.open(url, "_blank");
}
