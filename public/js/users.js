// ================= EDIT BUTTON =================
document.querySelectorAll('.editUserBtn').forEach((btn) => {
  btn.addEventListener('click', function () {
    const user = JSON.parse(this.dataset.user);

    // Switch to edit mode
    document.getElementById('formMode').value = 'edit';
    document.getElementById('editUserId').value = user._id;

    // Pre-fill fields
    document.getElementById('companyName').value = user.companyName || '';
    document.getElementById('mainCategory').value = user.mainCategory || '';
    document.getElementById('placeKey').value = user.placeKey || '';
    document.getElementById('categories').value = (user.categories || []).join(
      ', ',
    );
    document.getElementById('keywords').value = (user.keywords || []).join(
      ', ',
    );
    document.getElementById('languages').value = (user.languages || []).join(
      ', ',
    );

    // Plan will be set after plans load — store it
    document.getElementById('planId').dataset.selected =
      user.planId?._id || user.planId || '';

    // Update modal UI
    document.getElementById('userModalTitle').textContent = 'Edit User';
    document.getElementById('saveBtnText').textContent = 'Update User';

    // Open modal
    new bootstrap.Modal(document.getElementById('addUserModal')).show();
  });
});

// ================= RESET MODAL ON CLOSE =================
document
  .getElementById('addUserModal')
  .addEventListener('hidden.bs.modal', function () {
    document.getElementById('addUserForm').reset();
    document.getElementById('formMode').value = 'add';
    document.getElementById('editUserId').value = '';
    document.getElementById('languages').value = '';
    document.getElementById('userModalTitle').textContent = 'Add New User';
    document.getElementById('saveBtnText').textContent = 'Save User';
    document.getElementById('planId').dataset.selected = '';
    document.getElementById('categoriesWrapper').style.display = 'none';
    document.getElementById('keywordsWrapper').style.display = 'none';
  });

// ================= PLAN LOAD — set selected after load =================
// ================= PLAN LOAD =================
document
  .getElementById('addUserModal')
  .addEventListener('show.bs.modal', async () => {
    const select = document.getElementById('planId');
    select.innerHTML = '<option value="">Loading...</option>';
    try {
      const res = await fetch('/plans?type=api');
      const data = await res.json();
      const plans = data.data || data;

      if (!plans.length) {
        select.innerHTML = '<option value="">No plans available</option>';
        return;
      }

      // Store plans globally for later lookup
      window._plansData = plans;

      const selected = select.dataset.selected || '';
      select.innerHTML =
        '<option value="">Select a plan</option>' +
        plans
          .map(
            (p) =>
              `<option value="${p._id}" ${p._id === selected ? 'selected' : ''}>${p.name}</option>`,
          )
          .join('');

      // Trigger toggle if editing (plan already selected)
      if (selected) togglePlanFields(selected);
    } catch {
      select.innerHTML = '<option value="">Failed to load plans</option>';
      showToast('Could not load plans.', 'danger');
    }
  });

// ================= TOGGLE FIELDS BASED ON PLAN =================
function togglePlanFields(planId) {
  const plans = window._plansData || [];
  const plan = plans.find((p) => p._id === planId);

  const categoriesWrapper = document.getElementById('categoriesWrapper');
  const keywordsWrapper = document.getElementById('keywordsWrapper');
  const categoriesInput = document.getElementById('categories');
  const keywordsInput = document.getElementById('keywords');

  const showCategories = !!plan?.hasCategories;
  const showKeywords = !!plan?.hasKeywords;

  // Categories
  if (categoriesWrapper)
    categoriesWrapper.style.display = showCategories ? 'block' : 'none';
  categoriesInput.required = showCategories;
  if (!showCategories) categoriesInput.value = '';

  // Keywords
  if (keywordsWrapper)
    keywordsWrapper.style.display = showKeywords ? 'block' : 'none';
  keywordsInput.required = showKeywords;
  if (!showKeywords) keywordsInput.value = '';
}

// ================= LISTEN FOR PLAN CHANGE =================
document.getElementById('planId').addEventListener('change', function () {
  togglePlanFields(this.value);
});

// ================= SAVE / UPDATE =================
document.getElementById('saveUserBtn').addEventListener('click', async () => {
  const companyName = document.getElementById('companyName').value.trim();
  const mainCategory = document.getElementById('mainCategory').value.trim();
  const placeKey = document.getElementById('placeKey').value.trim();
  const categories = document
    .getElementById('categories')
    .value.split(',')
    .map((t) => t.trim())
    .filter(Boolean);
  const keywords = document
    .getElementById('keywords')
    .value.split(',')
    .map((k) => k.trim())
    .filter(Boolean);
  const languages = document
    .getElementById('languages')
    .value.split(',')
    .map((l) => l.trim())
    .filter(Boolean);
  const planId = document.getElementById('planId').value;
  const mode = document.getElementById('formMode').value;
  const userId = document.getElementById('editUserId').value;

  if (!companyName || !mainCategory || !placeKey || !planId) {
    showToast(
      'Company name, category, place key and plan are required.',
      'warning',
    );
    return;
  }

  const categoriesRequired = document.getElementById('categories').required;
  const keywordsRequired = document.getElementById('keywords').required;

  if (categoriesRequired && categories.length === 0) {
    showToast('Categories are required for this plan.', 'warning');
    return;
  }
  if (keywordsRequired && keywords.length === 0) {
    showToast('Keywords are required for this plan.', 'warning');
    return;
  }

  const btn = document.getElementById('saveUserBtn');
  const spinner = document.getElementById('saveBtnSpinner');
  const text = document.getElementById('saveBtnText');

  btn.disabled = true;
  spinner.classList.remove('d-none');
  text.textContent = mode === 'edit' ? 'Updating...' : 'Saving...';

  const url = mode === 'edit' ? `/users/${userId}` : '/users';
  const method = mode === 'edit' ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        companyName,
        mainCategory,
        placeKey,
        categories,
        keywords,
        languages,
        planId,
      }),
    });
    const data = await res.json();

    if (res.ok) {
      showToast(
        data.message || (mode === 'edit' ? 'User updated!' : 'User added!'),
        'success',
      );
      setTimeout(() => location.reload(), 1000);
    } else {
      showToast(data.msg || data.message || 'Failed.', 'danger');
    }
  } catch {
    showToast('Network error.', 'danger');
  } finally {
    btn.disabled = false;
    spinner.classList.add('d-none');
    text.textContent = mode === 'edit' ? 'Update User' : 'Save User';
  }
});

document.querySelectorAll('.status-toggle').forEach((toggle) => {
  toggle.addEventListener('change', async function () {
    const userId = this.dataset.id;
    const isActive = this.checked;
    const el = this;

    // Revert visually until confirmed
    el.checked = !isActive;

    showConfirmModal({
      title: isActive ? 'Activate User?' : 'Deactivate User?',
      message: isActive
        ? 'Are you sure you want to <strong>activate</strong> this user?'
        : 'Are you sure you want to <strong>deactivate</strong> this user?',
      btnText: isActive ? 'Yes, Activate' : 'Yes, Deactivate',
      btnClass: isActive ? 'btn-success' : 'btn-warning',
      icon: isActive ? 'bi-check-circle-fill' : 'bi-slash-circle-fill',
      onConfirm: async () => {
        try {
          const res = await fetch(`/users/${userId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
          });
          const data = await res.json();
          if (res.ok) {
            el.checked = isActive; // ✅ restore to new state after success
            showToast(data.message || 'Status updated.', 'success');
          } else {
            el.checked = !isActive; // keep reverted
            showToast(data.message || 'Failed to update status.', 'danger');
          }
        } catch (err) {
          el.checked = !isActive; // keep reverted
          showToast('Network error.', 'danger');
        }
      },
    });
  });
});

// ================= DELETE =================
document.querySelectorAll('.deleteUserBtn').forEach((btn) => {
  btn.addEventListener('click', function () {
    const id = this.dataset.id;
    const name = this.dataset.name;

    showConfirmModal({
      title: 'Delete User?',
      message: `You're about to delete <strong>${name}</strong>. This action cannot be undone.`,
      btnText: 'Yes, Delete',
      btnClass: 'btn-danger',
      icon: 'bi-trash3-fill',
      onConfirm: async () => {
        try {
          const res = await fetch(`/users/${id}`, { method: 'DELETE' });
          const data = await res.json();
          if (res.ok) {
            showToast(data.message || 'User deleted.', 'success');
            setTimeout(() => location.reload(), 1000);
          } else {
            showToast(data.message || 'Failed to delete user.', 'danger');
          }
        } catch {
          showToast('Network error.', 'danger');
        }
      },
    });
  });
});

async function viewUser(id) {
  const modal = new bootstrap.Modal(document.getElementById('viewUserModal'));

  document.getElementById('viewUserSpinner').style.display = 'block';
  document.getElementById('viewUserContent').style.display = 'none';
  modal.show();

  try {
    const res = await fetch(`/users/${id}`);
    const data = await res.json();

    if (!res.ok) {
      showToast('Failed to load user.', 'danger');
      return;
    }

    const user = data.data || data;

    document.getElementById('viewAvatar').textContent = user.companyName
      ?.charAt(0)
      .toUpperCase();
    document.getElementById('viewCompanyName').textContent = user.companyName;
    document.getElementById('viewMainCategory').textContent = user.mainCategory;
    document.getElementById('viewCompanyId').textContent = user.companyId;
    document.getElementById('viewPlaceKey').textContent = user.placeKey;
    document.getElementById('viewPlan').textContent = user.planId?.name || '—';

    const categoriesEl = document.getElementById('viewCategories');
    categoriesEl.innerHTML = user.categories?.length
      ? user.categories
          .map((t) => `<span class="category-chip">${t}</span>`)
          .join('')
      : '—';

    const keywordsEl = document.getElementById('viewKeywords');
    keywordsEl.innerHTML = user.keywords?.length
      ? user.keywords
          .map((k) => `<span class="category-chip">${k}</span>`)
          .join('')
      : '—';

    const languageEl = document.getElementById('viewLanguages');
    languageEl.innerHTML = user.languages?.length
      ? user.languages
          .map((l) => `<span class="category-chip">${l}</span>`)
          .join('')
      : '—';

    document.getElementById('viewUserSpinner').style.display = 'none';
    document.getElementById('viewUserContent').style.display = 'block';
  } catch {
    showToast('Network error.', 'danger');
  }
}

document
  .getElementById('confirmDeleteBtn')
  ?.addEventListener('click', async function () {
    const id = document.getElementById('deleteId').value;
    const btn = this;
    const text = document.getElementById('deleteBtnText');
    const spinner = document.getElementById('deleteBtnSpinner');

    btn.disabled = true;
    spinner.classList.remove('d-none');
    text.textContent = 'Deleting...';

    try {
      const res = await fetch(`/users/${id}`, { method: 'DELETE' });
      const data = await res.json();

      if (res.ok) {
        bootstrap.Modal.getInstance(
          document.getElementById('deleteUserModal'),
        ).hide();
        showToast(data.message || 'User deleted.', 'success');
        setTimeout(() => location.reload(), 500);
      } else {
        showToast(data.message || 'Failed to delete user.', 'danger');
      }
    } catch {
      showToast('Network error.', 'danger');
    } finally {
      btn.disabled = false;
      spinner.classList.add('d-none');
      text.textContent = 'Yes, Delete';
    }
  });
