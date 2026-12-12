const daftarSimulasi = [
  { judul: "Simulasi CAT TWK — Paket 01", fokus: "Nasionalisme & Sejarah Perjuangan (30 Soal)", link: "LINK_PAKET_1" },
  { judul: "Simulasi CAT TWK — Paket 02", fokus: "Integritas & Anti Korupsi (30 Soal)", link: "LINK_PAKET_2" },
  { judul: "Simulasi CAT TWK — Paket 03", fokus: "Bela Negara & Wawasan Nusantara (30 Soal)", link: "LINK_PAKET_3" },
  { judul: "Simulasi CAT TWK — Paket 04", fokus: "Pilar Negara: Pancasila (30 Soal)", link: "LINK_PAKET_4" },
  { judul: "Simulasi CAT TWK — Paket 05", fokus: "Pilar Negara: UUD NRI 1945 (30 Soal)", link: "LINK_PAKET_5" },
  { judul: "Simulasi CAT TWK — Paket 06", fokus: "Pilar Negara: NKRI & Bhinneka Tunggal Ika (30 Soal)", link: "LINK_PAKET_6" },
  { judul: "Simulasi CAT TWK — Paket 07", fokus: "Bahasa Negara & Penalaran Bacaan (30 Soal)", link: "LINK_PAKET_7" },
  { judul: "Simulasi CAT TWK — Paket 08", fokus: "Tryout Campuran HOTS — Seri A (30 Soal)", link: "LINK_PAKET_8" },
  { judul: "Simulasi CAT TWK — Paket 09", fokus: "Tryout Campuran HOTS — Seri B (30 Soal)", link: "LINK_PAKET_9" },
  { judul: "Simulasi CAT TWK — Paket 10", fokus: "Tryout Campuran HOTS — Seri C (30 Soal)", link: "LINK_PAKET_10" },
  { judul: "Simulasi CAT TWK — Paket 11", fokus: "Tryout Pemantapan Nasional — Seri D (30 Soal)", link: "LINK_PAKET_11" },
  { judul: "Simulasi CAT TWK — Paket 12", fokus: "Tryout Grand Final TWK CPNS (30 Soal)", link: "LINK_PAKET_12" }
];

// Render otomatis 12 daftar paket ke dalam HTML
const container = document.getElementById("cat-list-container");
daftarSimulasi.forEach(item => {
  container.innerHTML += `
    <li class="cat-item">
      <div>
        <div class="cat-title">${item.judul}</div>
        <div class="cat-meta">${item.fokus}</div>
      </div>
      <a href="${item.link}" target="_blank" class="btn-sm">Mulai Tes</a>
    </li>
  `;
});

// Fungsi tombol filter menu atas
function filterMenu(category, btnElement) {
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");

  document.querySelectorAll(".menu-section").forEach(section => {
    if (category === "all" || section.getAttribute("data-category") === category) {
      section.style.display = section.classList.contains("grid-2") ? "grid" : "block";
    } else {
      section.style.display = "none";
    }
  });
}
