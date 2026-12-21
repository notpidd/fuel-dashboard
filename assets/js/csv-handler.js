function initCSVUpload(modulName) {
  const input = document.getElementById('csvInput');
  if (!input) return;

  input.addEventListener('change', function (event) {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    const previewArea = document.getElementById('previewArea');
    const fileNameLabel = document.getElementById('fileNameLabel');
    const rowCountLabel = document.getElementById('rowCountLabel');
    const table = document.getElementById('csvTable');

    // Ambil file pertama untuk pratinjau tabel
    const firstFile = files[0];
    const reader = new FileReader();

    reader.onload = async function (e) {
      const allRows = e.target.result.trim().split('\n');
      const previewRows = allRows.slice(0, 20);

      fileNameLabel.textContent = files.length > 1
        ? `${files.length} file CSV dimuat (Preview: ${firstFile.name})`
        : firstFile.name;
      rowCountLabel.textContent = `${allRows.length - 1} baris data`;
      previewArea.classList.remove('hidden');

      table.innerHTML = previewRows.map((row, idx) => {
        const cols = row.split(',');
        const tag = idx === 0 ? 'th' : 'td';
        const rowClass = idx === 0
          ? 'bg-slate-50 font-bold text-slate-600 border-b border-slate-200'
          : 'border-b border-slate-100 hover:bg-slate-50/60';
        return `<tr class="${rowClass}">${cols.map(c => `<${tag} class="py-2.5 px-3 whitespace-nowrap">${c.trim()}</${tag}>`).join('')}</tr>`;
      }).join('');

      // Simpan semua file yang di-upload ke riwayat
      // Simpan ke Supabase
      await simpanRiwayatCSV(firstFile.name, previewRows);

function saveToHistory(fileName, modulName, jumlahBaris) {
  const history = JSON.parse(localStorage.getItem('kai_history')) || [];
  const now = new Date().toLocaleString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });

  const currentUser = JSON.parse(localStorage.getItem('kai_user')) || { name: 'Unknown' };

  history.unshift({
    id: Date.now(),
    fileName: fileName,
    category: modulName,
    rowCount: jumlahBaris,
    date: now,
    user: currentUser.name
  });

  localStorage.setItem('kai_history', JSON.stringify(history));
}
    };

    reader.readAsText(firstFile);
  });
}

function saveToHistory(fileName, modulName) {
  const history = JSON.parse(localStorage.getItem('kai_history')) || [];
  const now = new Date().toLocaleString('id-ID', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });

// Ambil nama user yang sedang login
const currentUser = JSON.parse(localStorage.getItem('kai_user')) || { name: 'Unknown' };

history.unshift({
  id: Date.now(),
  fileName: file.name,
  category: mode, // 'Daily', 'Weekly', atau 'Monthly'
  rowCount: rows.length,
  date: new Date().toLocaleString('id-ID'),
  uploadedBy: currentUser.name // <-- Tambahan baru
});
localStorage.setItem('kai_history', JSON.stringify(history));
}