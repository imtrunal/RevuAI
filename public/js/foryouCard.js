document.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(document.getElementById('userData').dataset.user);

  const googleReviewLink = `https://search.google.com/local/writereview?placeid=${user.placeKey}`;

  document.addEventListener('wheel', function (event) {
    if (document.activeElement.type === 'number') {
      document.activeElement.blur();
    }
  });

  let selectedRating = 5;
  let hoverRating = 0;

  const stars = document.querySelectorAll('.star');
  const progress = document.getElementById('progressBar');
  const emoji = document.getElementById('emoji');
  const ratingText = document.getElementById('ratingText');
  const textarea = document.getElementById('reviewText');
  const sendBtn = document.getElementById('sendReview');
  const genBtn = document.getElementById('generateReview');

  const toneDropdown = document.getElementById('toneDropdown');
  const selectedTone = document.getElementById('selectedTone');
  const selectedToneIcon = document.getElementById('selectedToneIcon');
  const toggleBtn = toneDropdown.querySelector('.dropdown-selected');
  const items = toneDropdown.querySelectorAll('.dropdown-item');
  // Categories
  const selectedCategories = [];
  const categoriesDropdown = document.getElementById('categoriesDropdown');

  const selectedKeywords = [];
  const keywordsDropdown = document.getElementById('keywordsDropdown');

  function renderSelectedCategories() {
    const container = categoriesDropdown.querySelector('.dropdown-left');
    container.innerHTML = '';
    if (selectedCategories.length === 0) {
      const span = document.createElement('span');
      span.textContent = 'Select categories';
      container.appendChild(span);
    } else {
      selectedCategories.forEach((category) => {
        const pill = document.createElement('span');
        pill.className = 'category-pill';
        pill.innerHTML = `${category} <button class="pill-remove" data-category="${category}">×</button>`;
        container.appendChild(pill);
      });
    }
    container.querySelectorAll('.pill-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = btn.dataset.category;
        const idx = selectedCategories.indexOf(val);
        if (idx !== -1) selectedCategories.splice(idx, 1);
        categoriesDropdown.querySelectorAll('.multi-item').forEach((item) => {
          if (item.dataset.value === val) item.classList.remove('active');
        });
        renderSelectedCategories();
      });
    });
  }

  function renderSelectedKeywords() {
    const container = keywordsDropdown.querySelector('.dropdown-left');
    container.innerHTML = '';
    if (selectedKeywords.length === 0) {
      const span = document.createElement('span');
      span.textContent = 'Select keywords';
      container.appendChild(span);
    } else {
      selectedKeywords.forEach((kw) => {
        const pill = document.createElement('span');
        pill.className = 'category-pill';
        pill.innerHTML = `${kw} <button class="pill-remove" data-category="${kw}">×</button>`;
        container.appendChild(pill);
      });
    }
    container.querySelectorAll('.pill-remove').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = btn.dataset.category;
        const idx = selectedKeywords.indexOf(val);
        if (idx !== -1) selectedKeywords.splice(idx, 1);
        keywordsDropdown.querySelectorAll('.multi-item').forEach((item) => {
          if (item.dataset.value === val) item.classList.remove('active');
        });
        renderSelectedKeywords();
      });
    });
  }

  function closeAllDropdowns(...except) {
    [toneDropdown, categoriesDropdown, keywordsDropdown].forEach((d) => {
      if (d && !except.includes(d)) d.classList.remove('open');
    });
  }

  if (categoriesDropdown) {
    const categoriesToggle =
      categoriesDropdown.querySelector('.dropdown-selected');
    const categoryItems = categoriesDropdown.querySelectorAll('.multi-item');

    categoriesToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllDropdowns();
      categoriesDropdown.classList.toggle('open');
    });

    categoryItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = item.dataset.value;
        const idx = selectedCategories.indexOf(val);
        if (idx === -1) {
          selectedCategories.push(val);
          item.classList.add('active');
        } else {
          selectedCategories.splice(idx, 1);
          item.classList.remove('active');
        }
        renderSelectedCategories();
      });
    });

    document.addEventListener('click', (e) => {
      if (!categoriesDropdown.contains(e.target))
        categoriesDropdown.classList.remove('open');
    });
  }

  if (keywordsDropdown) {
    const keywordsToggle = keywordsDropdown.querySelector('.dropdown-selected');
    const keywordItems = keywordsDropdown.querySelectorAll('.multi-item');

    keywordsToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllDropdowns();
      keywordsDropdown.classList.toggle('open');
    });

    keywordItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = item.dataset.value;
        const idx = selectedKeywords.indexOf(val);
        if (idx === -1) {
          selectedKeywords.push(val);
          item.classList.add('active');
        } else {
          selectedKeywords.splice(idx, 1);
          item.classList.remove('active');
        }
        renderSelectedKeywords();
      });
    });

    document.addEventListener('click', (e) => {
      if (!keywordsDropdown.contains(e.target))
        keywordsDropdown.classList.remove('open');
    });
  }

  let selectedToneValue = 'Warm & Genuine';

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllDropdowns();
    toneDropdown.classList.toggle('open');
  });

  items.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();

      items.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');

      selectedTone.textContent = item.dataset.value;

      const icon = item.querySelector('.item-left i');
      selectedToneIcon.className = icon.className;

      selectedToneValue = item.dataset.value;

      toneDropdown.classList.remove('open');

      validate();
    });
  });

  document.addEventListener('click', (e) => {
    if (!toneDropdown.contains(e.target)) {
      toneDropdown.classList.remove('open');
    }
  });

  // Language dropdown
  const languageDropdown = document.getElementById('languageDropdown');
  let selectedLanguageValue = user.languages?.[0] || 'English';

  if (languageDropdown) {
    const langToggle = languageDropdown.querySelector('.dropdown-selected');
    const langItems = languageDropdown.querySelectorAll('.dropdown-item');

    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllDropdowns();
      languageDropdown.classList.toggle('open');
    });

    langItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        langItems.forEach((i) => i.classList.remove('active'));
        item.classList.add('active');
        document.getElementById('selectedLanguage').textContent =
          item.dataset.value;
        selectedLanguageValue = item.dataset.value;
        languageDropdown.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!languageDropdown.contains(e.target)) {
        languageDropdown.classList.remove('open');
      }
    });
  }

  const lengthInputs = document.querySelectorAll('input[name="reviewLength"]');

  let selectedLength = document.querySelector(
    'input[name="reviewLength"]:checked',
  ).value;

  const lengthRangeMap = {
    short: '10-30',
    medium: '40-60',
    long: '60-80',
  };

  lengthInputs.forEach((input) => {
    input.addEventListener('change', () => {
      selectedLength = document.querySelector(
        'input[name="reviewLength"]:checked',
      ).value;

      validate();
    });
  });

  const textMap = ['Bad', 'Poor', 'Average', 'Good', 'Excellent'];

  function updateUI() {
    const rating = hoverRating || selectedRating;

    emoji.src =
      rating > 0 ? `/img/gif/emoji_2_${rating}.gif` : `/img/gif/emoji_2_0.gif`;

    stars.forEach((star) => {
      star.classList.toggle('active', star.dataset.value <= rating);
    });

    ratingText.innerText = rating ? textMap[rating - 1] : 'Select rating';

    progress.style.width = rating ? (rating / 5) * 100 + '%' : '0%';

    progress.classList.remove('bg-red', 'bg-yellow', 'bg-green');

    if (rating >= 4) progress.classList.add('bg-green');
    else if (rating === 3) progress.classList.add('bg-yellow');
    else if (rating > 0) progress.classList.add('bg-red');

    validate();
  }

  stars.forEach((star) => {
    const value = parseInt(star.dataset.value);

    star.addEventListener('mouseenter', () => {
      hoverRating = value;
      updateUI();
    });

    star.addEventListener('click', () => {
      selectedRating = value;
      updateUI();
    });
  });

  document.querySelector('.stars').addEventListener('mouseleave', () => {
    hoverRating = 0;
    updateUI();
  });

  function validate() {
    const toneSelected = selectedToneValue !== '';
    const lengthSelected = selectedLength !== '';

    genBtn.disabled = !(selectedRating > 0 && toneSelected && lengthSelected);

    sendBtn.disabled = textarea.value.trim() === '';
  }

  textarea.addEventListener('input', validate);

  genBtn.addEventListener('click', async () => {
    if (selectedRating === 0 || !selectedToneValue || !selectedLength) return;

    genBtn.disabled = true;
    genBtn.innerHTML = '<i class="fa-solid fa-gears"></i> Generating...';

    try {
      const response = await fetch('/reviews/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({
          companyId: user.companyId,
          rating: selectedRating,
          tone: selectedToneValue,
          categories: selectedCategories,
          keywords: selectedKeywords,
          language: selectedLanguageValue,
          length: lengthRangeMap[selectedLength],
        }),
      });

      const data = await response.json();

      if (data.error) {
        const error = JSON.parse(data.error);
        showToast(error.message, false);
      } else {
        textarea.value = data.review;
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to generate review.', false);
    }

    genBtn.innerHTML = '<i class="fa-solid fa-bolt"></i> Generate Review';
    genBtn.disabled = false;
    validate();
  });

  function showToast(message, success = true) {
    const toast = document.createElement('div');

    toast.innerText = message;

    toast.style.position = 'fixed';
    toast.style.top = '20px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = success ? '#4AA257' : '#C84144';
    toast.style.color = '#fff';
    toast.style.padding = '10px 15px';
    toast.style.borderRadius = '8px';
    toast.style.fontSize = '14px';
    toast.style.zIndex = '9999';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    toast.style.maxWidth = '90%';
    toast.style.textAlign = 'center';
    toast.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '1';
    }, 10);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }

  function copyText(text) {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    temp.setSelectionRange(0, 99999);
    document.execCommand('copy');
    document.body.removeChild(temp);
  }

  sendBtn.addEventListener('click', async () => {
    const reviewText = textarea.value.trim();
    if (!reviewText) return;

    try {
      copyText(reviewText);

      sendBtn.innerHTML = '<i class="fa-solid fa-check"></i> Review copied!';

      showToast('Review copied! Redirecting to Google...');

      setTimeout(() => {
        window.open(googleReviewLink, '_blank');

        sendBtn.innerHTML =
          '<i class="fa-regular fa-clipboard"></i> Send Review';
      }, 1500);
    } catch {
      sendBtn.innerHTML =
        '<i class="fa-solid fa-triangle-exclamation"></i> Copy manually';

      showToast('Copy failed. Please copy manually.', false);
    }
  });

  updateUI();
  validate();
});
