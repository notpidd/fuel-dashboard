function isInsidePages() {
  return window.location.pathname.includes('dashboard.html');
}

function handleLogout() {
  if (confirm('Yakin ingin keluar dari sistem?')) {
    localStorage.removeItem('kai_user');
    window.location.href = isInsidePages() ? 'login.html' : 'login.html';
  }
}

function loadUserInfo() {
  const user = JSON.parse(localStorage.getItem('kai_user')) || {
    name: 'Administrator',
    role: 'Admin'
  };

  const nameEl = document.getElementById('userName');
  const roleEl = document.getElementById('userRole');
  if (nameEl) nameEl.textContent = user.name;
  if (roleEl) roleEl.textContent = user.role;
}

document.addEventListener('DOMContentLoaded', loadUserInfo);