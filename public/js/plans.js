// ================= RESET MODAL =================
document.getElementById('addPlanModal').addEventListener('hidden.bs.modal', function () {
  document.getElementById('planName').value = '';
  document.getElementById('planHasCategories').checked = false;
document.getElementById('planHasKeywords').checked = false;
  document.getElementById('planFormMode').value = 'add';
  document.getElementById('editPlanId').value = '';
  document.getElementById('planModalTitle').textContent = 'Add New Plan';
  document.getElementById('savePlanBtnText').textContent = 'Save Plan';
});

// ================= EDIT =================
document.querySelectorAll('.editPlanBtn').forEach((btn) => {
  btn.addEventListener('click', function () {
    const plan = JSON.parse(this.dataset.plan);

    document.getElementById('planFormMode').value = 'edit';
    document.getElementById('editPlanId').value = plan._id;
    document.getElementById('planName').value = plan.name || '';
    document.getElementById('planHasCategories').checked = plan.hasCategories;
document.getElementById('planHasKeywords').checked = plan.hasKeywords;
    document.getElementById('planModalTitle').textContent = 'Edit Plan';
    document.getElementById('savePlanBtnText').textContent = 'Update Plan';

    new bootstrap.Modal(document.getElementById('addPlanModal')).show();
  });
});

// ================= SAVE / UPDATE =================
document.getElementById('savePlanBtn').addEventListener('click', async () => {
  const name = document.getElementById('planName').value.trim();
  const hasCategories = document.getElementById('planHasCategories').checked;
const hasKeywords = document.getElementById('planHasKeywords').checked;
  const mode = document.getElementById('planFormMode').value;
  const planId = document.getElementById('editPlanId').value;

  if (!name) {
    showToast('Plan name is required.', 'warning');
    return;
  }

  const btn = document.getElementById('savePlanBtn');
  const spinner = document.getElementById('savePlanSpinner');
  const text = document.getElementById('savePlanBtnText');

  btn.disabled = true;
  spinner.classList.remove('d-none');
  text.textContent = mode === 'edit' ? 'Updating...' : 'Saving...';

  const url = mode === 'edit' ? `/plans/${planId}` : '/plans';
  const method = mode === 'edit' ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, hasCategories, hasKeywords }),
    });
    const data = await res.json();

    if (res.ok) {
      showToast(data.message || (mode === 'edit' ? 'Plan updated!' : 'Plan added!'), 'success');
      setTimeout(() => location.reload(), 1000);
    } else {
      showToast(data.message || 'Failed.', 'danger');
    }
  } catch {
    showToast('Network error.', 'danger');
  } finally {
    btn.disabled = false;
    spinner.classList.add('d-none');
    text.textContent = mode === 'edit' ? 'Update Plan' : 'Save Plan';
  }
});

// ================= DELETE =================
document.querySelectorAll('.deletePlanBtn').forEach((btn) => {
  btn.addEventListener('click', function () {
    const id = this.dataset.id;
    const name = this.dataset.name;

    showConfirmModal({
      title: 'Delete Plan?',
      message: `You're about to delete <strong>${name}</strong>. This action cannot be undone.`,
      btnText: 'Yes, Delete',
      btnClass: 'btn-danger',
      icon: 'bi-trash3-fill',
      onConfirm: async () => {
        try {
          const res = await fetch(`/plans/${id}`, { method: 'DELETE' });
          const data = await res.json();
          if (res.ok) {
            showToast(data.message || 'Plan deleted.', 'success');
            setTimeout(() => location.reload(), 500);
          } else {
            showToast(data.message || 'Failed to delete plan.', 'danger');
          }
        } catch {
          showToast('Network error.', 'danger');
        }
      },
    });
  });
});