
// CATEGORY SELECTION
let selectedCat = { cat: 'plastik', icon: '🧴', type: 'recycle' };

function selectCat(btn) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedCat = {
    cat: btn.dataset.cat,
    icon: btn.dataset.icon,
    type: btn.dataset.type
  };
}

// WASTE LOG TRACKER
let logs = [];
const co2Factors = { recycle: 1.8, organic: 0.5, hazard: 0.3, landfill: 0.1 };

function addLog() {
  const weight = parseFloat(document.getElementById('weightInput').value);
  const date = document.getElementById('dateInput').value;
  if (!weight || weight <= 0) {
    alert('Masukkan berat yang valid!');
    return;
  }
  const id = Date.now();
  logs.unshift({ id, ...selectedCat, weight, date });
  renderLogs();
  document.getElementById('weightInput').value = '0.5';
}

function deleteLog(id) {
  logs = logs.filter(l => l.id !== id);
  renderLogs();
}

function renderLogs() {
  const list = document.getElementById('logList');
  const totalR = logs
    .filter(l => l.type === 'recycle')
    .reduce((s, l) => s + l.weight, 0);
  const totalCO2 = logs.reduce(
    (s, l) => s + l.weight * (co2Factors[l.type] || 0.5), 0
  );

  document.getElementById('totalRecycle').textContent = totalR.toFixed(1);
  document.getElementById('totalCO2').textContent = totalCO2.toFixed(1);

  if (logs.length === 0) {
    list.innerHTML = '<div class="empty-log">Belum ada catatan. Tambahkan sampah pertamamu!</div>';
    return;
  }

  const typeLabel = {
    recycle: 'Dapat Didaur Ulang',
    organic: 'Organik',
    hazard: 'Berbahaya',
    landfill: 'Residu'
  };

  list.innerHTML = logs.map(l => `
    <div class="log-item">
      <span class="log-icon">${l.icon}</span>
      <div class="log-info">
        <div class="log-name">${l.cat.charAt(0).toUpperCase() + l.cat.slice(1)} — ${l.weight} kg</div>
        <div class="log-meta">${l.date}</div>
      </div>
      <span class="log-badge badge-${l.type}">${typeLabel[l.type]}</span>
      <button class="log-del" onclick="deleteLog(${l.id})">✕</button>
    </div>
  `).join('');
}

// RECYCLING GUIDE DATA
const guideData = [
  {
    icon: '🧴', name: 'Plastik', count: '12 jenis',
    tags: ['PET', 'HDPE', 'PP', 'PS'],
    canRecycle: 'Botol minuman (kode 1), wadah shampo (kode 2), gelas plastik (kode 5). Cuci bersih sebelum dibuang.',
    cannotRecycle: 'Plastik berlapis (bungkus mie instan, sachet), sedotan, kantong kresek tipis.',
    type: 'recycle'
  },
  {
    icon: '📰', name: 'Kertas', count: '8 jenis',
    tags: ['Koran', 'Kardus', 'Buku', 'HVS'],
    canRecycle: 'Koran, majalah, kardus, kertas HVS, buku (tanpa ring/spiral). Pastikan kering dan tidak berminyak.',
    cannotRecycle: 'Kertas foto, kertas berlapis lilin, tisu bekas, kertas karbon.',
    type: 'recycle'
  },
  {
    icon: '🫙', name: 'Kaca', count: '5 jenis',
    tags: ['Botol', 'Toples', 'Cermin'],
    canRecycle: 'Botol kaca, toples, gelas kaca bening. Pisahkan tutup logam. Bungkus yang pecah sebelum dibuang.',
    cannotRecycle: 'Cermin, kaca jendela, bohlam lampu, kacamata, keramik.',
    type: 'recycle'
  },
  {
    icon: '🥫', name: 'Logam', count: '6 jenis',
    tags: ['Aluminium', 'Besi', 'Tembaga'],
    canRecycle: 'Kaleng aluminium (minuman), kaleng besi (sarden, cat), kawat, paku, peralatan logam bekas.',
    cannotRecycle: 'Kaleng aerosol penuh, logam berlapis cat (perlu perlakuan khusus).',
    type: 'recycle'
  },
  {
    icon: '🥬', name: 'Organik', count: '10 jenis',
    tags: ['Sisa makanan', 'Daun', 'Kompos'],
    canRecycle: 'Sisa sayuran, kulit buah, daun kering, ampas kopi/teh, kulit telur — semua bisa dijadikan kompos.',
    cannotRecycle: 'Daging dan tulang (menarik hama), produk susu, minyak goreng bekas (perlu penanganan khusus).',
    type: 'organic'
  },
  {
    icon: '📱', name: 'Elektronik', count: '15 jenis',
    tags: ['HP', 'Baterai', 'Kabel', 'PCB'],
    canRecycle: 'Serahkan ke drop point resmi (program take-back produsen), toko elektronik, atau bank sampah khusus B3.',
    cannotRecycle: 'Jangan buang ke tempat sampah biasa — mengandung zat berbahaya seperti merkuri, timbal, kadmium.',
    type: 'hazard'
  },
];

function filterGuide() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  renderGuide(q);
}

function renderGuide(filter = '') {
  const grid = document.getElementById('guideGrid');
  const filtered = guideData.filter(g =>
    g.name.toLowerCase().includes(filter) ||
    g.tags.some(t => t.toLowerCase().includes(filter)) ||
    g.canRecycle.toLowerCase().includes(filter)
  );

  grid.innerHTML = filtered.map(g => `
    <div class="guide-card">
      <div class="guide-card-header">
        <span class="guide-cat-icon">${g.icon}</span>
        <div>
          <div class="guide-cat-name">${g.name}</div>
          <div class="guide-cat-count">${g.count}</div>
        </div>
      </div>
      <div class="guide-tag-row">
        ${g.tags.map(t => `<span class="guide-tag">${t}</span>`).join('')}
      </div>
      <div class="can-recycle">
        <p class="can-recycle-label">✓ Bisa didaur ulang</p>
        <p class="guide-instructions">${g.canRecycle}</p>
      </div>
      <div class="cannot-recycle">
        <p class="cannot-recycle-label">✗ Tidak bisa didaur ulang</p>
        <p class="guide-instructions">${g.cannotRecycle}</p>
      </div>
    </div>
  `).join('');
}

// FADE-UP ANIMATION
function initFadeUp() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

// INIT ON DOM READY
document.addEventListener('DOMContentLoaded', () => {
  // Set today's date as default
  document.getElementById('dateInput').valueAsDate = new Date();

  // Render guide and logs
  renderGuide();
  renderLogs();

  // Scroll animations
  initFadeUp();

  // Nav smooth scroll
  document.querySelector('.nav-cta').addEventListener('click', () => {
    document.getElementById('tracker').scrollIntoView({ behavior: 'smooth' });
  });
});