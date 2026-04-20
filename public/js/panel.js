document.addEventListener('DOMContentLoaded', async function () {
  const totalUsers = document.getElementById('totalUsers');
  const activeUsers = document.getElementById('activeUsers');
  const inactiveUsers = document.getElementById('inactiveUsers');

  if (!totalUsers || !activeUsers || !inactiveUsers) return;

  const res = await fetch('/auth/admin/dashboard-overview');
  const data = await res.json();
  const stats = data.data || data;

  totalUsers.innerText = stats.totalUsers || 0;
  activeUsers.innerText = stats.totalActiveUsers || 0;
  inactiveUsers.innerText = stats.totalInactiveUsers || 0;

  document
    .getElementById('logout')
    .addEventListener('click', async function () {
      const res = await fetch('/auth/admin/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      console.log('res', res);
      if (res.ok) {
        window.location.href = '/';
      }
    });
});
// Sidebar toggle
document.getElementById('sidebarToggle')?.addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('collapsed');
  document.getElementById('mainContent').classList.toggle('expanded');
});

// Global toast
function showToast(message, type = 'info', duration = 2000) {
  const iconMap = {
    success: 'bi-check-circle-fill',
    danger: 'bi-x-circle-fill',
    warning: 'bi-exclamation-triangle-fill',
    info: 'bi-info-circle-fill',
  };
  const titleMap = {
    success: 'Success',
    danger: 'Error',
    warning: 'Warning',
    info: 'Info',
  };

  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container position-fixed top-0 end-0 p-3';
    container.style.zIndex = 9999;
    document.body.appendChild(container);
  }

  const el = document.createElement('div');
  el.className = `toast align-items-center text-bg-${type} border-0 shadow`;
  el.setAttribute('role', 'alert');
  el.setAttribute('aria-atomic', 'true');
  el.innerHTML = `
    <div class="d-flex">
      <div class="toast-body d-flex align-items-center gap-2">
        <i class="bi ${iconMap[type]} fs-5"></i>
        <div>
          <div class="fw-semibold small">${titleMap[type]}</div>
          <div class="small">${message}</div>
        </div>
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;

  container.appendChild(el);
  const toast = new bootstrap.Toast(el, { delay: duration });
  toast.show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}

function showConfirmModal({
  title,
  message,
  btnText,
  btnClass,
  icon,
  iconClass,
  onConfirm,
}) {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').innerHTML = message;
  document.getElementById('confirmBtnText').textContent = btnText;

  const btn = document.getElementById('confirmActionBtn');
  btn.className = `btn px-4 ${btnClass}`;

  const iconEl = document.getElementById('confirmIcon');
  iconEl.className = `bi ${icon}`;

  const iconWrap = document.getElementById('confirmIconWrap');
  iconWrap.className = `delete-icon-wrap mb-3 ${iconClass || ''}`;

  const modal = new bootstrap.Modal(document.getElementById('confirmModal'));
  modal.show();

  // Remove previous listener
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  document
    .getElementById('confirmActionBtn')
    .addEventListener('click', async function () {
      const spinner = document.getElementById('confirmBtnSpinner');
      const btnText = document.getElementById('confirmBtnText');
      this.disabled = true;
      spinner.classList.remove('d-none');

      await onConfirm();

      spinner.classList.add('d-none');
      this.disabled = false;
      bootstrap.Modal.getInstance(
        document.getElementById('confirmModal'),
      ).hide();
    });
}
