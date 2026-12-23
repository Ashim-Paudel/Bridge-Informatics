const I18N = {
  ne: {
    siteTitle: 'पुल महाशाखा ड्यासबोर्ड',
    siteSubtitle: 'सडक विभाग · चाकुपाट, ललितपुर',
    navLabel: 'मुख्य नेभिगेसन',
    navDashboard: 'ड्यासबोर्ड',
    navContacts: 'सम्पर्क निर्देशिका',
    updated: 'अन्तिम अद्यावधिक:',
    filterCue: 'फिल्टर:',
    supervision: 'सुपरीवेक्षण कार्यालय',
    allSupervisions: 'सबै सुपरीवेक्षण',
    searchLabel: 'खोज्नुहोस्',
    searchPlaceholder: 'कार्यालय कोड, कार्यालय, सम्पर्क व्यक्ति, इमेल वा फोन खोज्नुहोस्...',
    title: 'कार्यालय सम्पर्क निर्देशिका',
    sn: 'क्र.सं.',
    code: 'कार्यालय कोड',
    name: 'कार्यालयको नाम',
    email: 'इमेल',
    phone: 'सम्पर्क नं.',
    focal: 'सम्पर्क व्यक्ति',
    noContacts: 'मिल्दो सम्पर्क विवरण फेला परेन।',
    loadError: 'सम्पर्क विवरण लोड गर्न सकिएन। कृपया data/contacts.json जाँच गर्नुहोस्।',
    toggle: 'EN',
    pageTitle: 'Bridge Branch Contacts | पुल महाशाखा'
  },
  en: {
    siteTitle: 'Bridge Branch Dashboard',
    siteSubtitle: 'Department of Roads · Chakupat, Lalitpur',
    navLabel: 'Main navigation',
    navDashboard: 'Dashboard',
    navContacts: 'Contacts',
    updated: 'Last Updated:',
    filterCue: 'Filters:',
    supervision: 'Supervision Office',
    allSupervisions: 'All supervision offices',
    searchLabel: 'Search',
    searchPlaceholder: 'Search office code, office, focal person, email, or phone...',
    title: 'Office Contacts Directory',
    sn: 'S.N.',
    code: 'Office Code',
    name: 'Office Name',
    email: 'Email',
    phone: 'Contact No.',
    focal: 'Focal Person',
    noContacts: 'No matching contact details found.',
    loadError: 'Unable to load contact details. Please check data/contacts.json.',
    toggle: 'नेपाली',
    pageTitle: 'Bridge Branch Contacts | Department of Roads'
  }
};

const state = {
  lang: 'ne',
  supervision: 'ALL',
  search: '',
  data: null,
  loadError: false
};

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function getText(value) {
  if (value === undefined || value === null) return '';
  return String(value);
}

function getLocalized(record, key) {
  const translatedKey = state.lang === 'ne' ? `${key}_ne` : `${key}_en`;
  return record[translatedKey] || record[key] || record[`${key}_ne`] || '';
}

function getEmails(record) {
  if (Array.isArray(record.emails)) return record.emails.filter(Boolean).join(', ');
  return getText(record.email);
}

function renderLabels() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.title = t.pageTitle;
  document.getElementById('site-title').textContent = t.siteTitle;
  document.getElementById('site-subtitle').textContent = t.siteSubtitle;
  document.querySelectorAll('[data-nav="dashboard"]').forEach(el => {
    el.textContent = t.navDashboard;
  });
  document.querySelectorAll('[data-nav="contacts"]').forEach(el => {
    el.textContent = t.navContacts;
  });
  document.querySelector('.nav-links').setAttribute('aria-label', t.navLabel);
  document.getElementById('lbl-updated').textContent = t.updated;
  document.getElementById('filter-cue').textContent = t.filterCue;
  document.getElementById('filter-supervision-label').textContent = t.supervision;
  document.getElementById('filter-supervision').setAttribute('aria-label', t.supervision);
  document.getElementById('contact-search-label').textContent = t.searchLabel;
  document.getElementById('contact-search').setAttribute('aria-label', t.searchLabel);
  document.getElementById('contact-search').placeholder = t.searchPlaceholder;
  document.getElementById('contacts-title').textContent = t.title;
  document.getElementById('th-sn').textContent = t.sn;
  document.getElementById('th-code').textContent = t.code;
  document.getElementById('th-name').textContent = t.name;
  document.getElementById('th-email').textContent = t.email;
  document.getElementById('th-phone').textContent = t.phone;
  document.getElementById('th-focal').textContent = t.focal;
  document.getElementById('lang-toggle').textContent = t.toggle;

  if (state.loadError) {
    const banner = document.getElementById('error-banner');
    banner.textContent = t.loadError;
    banner.hidden = false;
  }

  const generatedAt = state.data && state.data.meta && state.data.meta.generated_at;
  const date = generatedAt ? new Date(generatedAt) : null;
  document.getElementById('last-updated').textContent =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleString(state.lang === 'ne' ? 'ne-NP' : 'en-GB')
      : '—';
}

function populateSupervisionFilter() {
  const select = document.getElementById('filter-supervision');
  const t = I18N[state.lang];
  const offices = state.data ? (state.data.offices || state.data.contacts || []) : [];
  const supervisions = [...new Set(offices.map(office => getText(office.supervision)).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));

  select.innerHTML = `<option value="ALL">${escapeHtml(t.allSupervisions)}</option>` +
    supervisions.map(value =>
      `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`
    ).join('');
  select.value = state.supervision;
  select.classList.toggle('is-active', select.value !== 'ALL');
}

function renderContacts() {
  const t = I18N[state.lang];
  const query = state.search.trim().toLocaleLowerCase();
  const offices = state.data ? (state.data.offices || state.data.contacts || []) : [];
  const filtered = offices.filter(office => {
    if (state.supervision !== 'ALL' && getText(office.supervision) !== state.supervision) return false;
    const searchable = [
      office.office_code,
      getLocalized(office, 'office_name'),
      office.supervision,
      office.focal_person,
      getEmails(office),
      office.phone
    ];
    return searchable.some(value => getText(value).toLocaleLowerCase().includes(query));
  });

  document.getElementById('contacts-body').innerHTML = filtered.length
    ? filtered.map((office, index) => `
        <tr>
          <td class="numeric">${index + 1}</td>
          <td>${escapeHtml(office.office_code || '—')}</td>
          <td>${escapeHtml(getLocalized(office, 'office_name') || '—')}</td>
          <td>${escapeHtml(getEmails(office) || '—')}</td>
          <td>${escapeHtml(office.phone || '—')}</td>
          <td>${escapeHtml(office.focal_person || '—')}</td>
        </tr>
      `).join('')
    : `<tr><td colspan="6" class="table-empty">${escapeHtml(t.noContacts)}</td></tr>`;
}

function render() {
  renderLabels();
  populateSupervisionFilter();
  renderContacts();
}

function bindEvents() {
  document.getElementById('filter-supervision').addEventListener('change', event => {
    state.supervision = event.target.value;
    populateSupervisionFilter();
    renderContacts();
  });
  document.getElementById('contact-search').addEventListener('input', event => {
    state.search = event.target.value;
    renderContacts();
  });
  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'ne' ? 'en' : 'ne';
    render();
  });
}

async function init() {
  bindEvents();

  try {
    const response = await fetch('./data/contacts.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Contacts data request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const records = data && (Array.isArray(data.offices) ? data.offices : data.contacts);
    const validData = data && Array.isArray(records) && records.every(office =>
      office && typeof office === 'object' && !Array.isArray(office) &&
      ['office_code', 'office_name', 'supervision', 'email', 'phone', 'focal_person']
        .every(key => Object.prototype.hasOwnProperty.call(office, key) ||
          (key === 'email' && Array.isArray(office.emails)))
    );
    if (!validData) throw new Error('Contacts data has an invalid shape.');

    state.data = data;
  } catch (error) {
    console.error('Unable to load contacts data.', error);
    state.loadError = true;
  }

  render();
}

init();
