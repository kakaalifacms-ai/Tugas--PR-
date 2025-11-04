function hitung() {
  // Ambil nilai input
  let Harga = Number(document.getElementById("Harga").value);
  let jumlah = Number(document.getElementById("jumlah").value);
  let diskon = Number(document.getElementById("diskon").value);

  // Validasi input
  if (jumlah <= 0) {
    document.getElementById("hasil").innerHTML = "Jumlah pesanan tidak valid!";
    return;
  }

  // Langkah 1: Hitung subtotal
  let subtotal = Harga * jumlah;

  // Langkah 2: Hitung diskon
  let potongan = subtotal * (diskon / 100);

  // Langkah 3: Hitung pajak (10%)
  let pajak = subtotal * 0.10;

  // Langkah 4: Hitung total
  let total = subtotal - potongan + pajak;

  // Langkah 5: Tampilkan hasil
  document.getElementById("hasil").innerHTML = `
    Subtotal: Rp ${subtotal}<br>
    Diskon (${diskon}%): -Rp ${potongan}<br>
    Pajak (10%): +Rp ${pajak}<br>
    <b>Total: Rp ${total}</b>
  `;
}

function resetForm() {
  document.getElementById("Harga").value = 15000;  // nilai default
  document.getElementById("jumlah").value = "";    // kosong
  document.getElementById("diskon").value = 5;     // nilai default

  // Kosongkan hasil perhitungan
  document.getElementById("hasil").innerHTML = "";
}