const PAGE_SIZE = 50;

const STATUS_ORDER = ['completed', 'sick', 'broken', 'pending_tender', 'completing_fy', 'ongoing', 'status_not_updated'];

const STATUS_META = {
  completed: {
    key: 'completed',
    ne: 'सम्पन्न भएको',
    en: 'Completed',
    color: '#059669',
    bg: '#dcfce7',
    text: '#166534'
  },
  sick: {
    key: 'sick',
    ne: 'रुग्ण',
    en: 'Sick / Critical',
    color: '#dc2626',
    bg: '#fee2e2',
    text: '#991b1b'
  },
  broken: {
    key: 'broken',
    ne: 'ठेक्का तोडिएको',
    en: 'Contract Broken',
    color: '#c2410c',
    bg: '#ffedd5',
    text: '#9a3412'
  },
  pending_tender: {
    key: 'pending_tender',
    ne: 'ठेक्का हुन बाँकी',
    en: 'Pending Tender',
    color: '#d97706',
    bg: '#fef3c7',
    text: '#92400e'
  },
  completing_fy: {
    key: 'completing_fy',
    ne: 'यसै आ.व.मा सम्पन्न हुने',
    en: 'Completing This Fiscal Year',
    color: '#7c3aed',
    bg: '#ede9fe',
    text: '#5b21b6'
  },
  ongoing: {
    key: 'ongoing',
    ne: 'निर्माणाधीन',
    en: 'Ongoing',
    color: '#0284c7',
    bg: '#e0f2fe',
    text: '#075985'
  },
  status_not_updated: {
    key: 'status_not_updated',
    ne: 'स्थिति अद्यावधिक नभएको',
    en: 'Status Not Updated',
    color: '#64748b',
    bg: '#f1f5f9',
    text: '#334155'
  }
};

function applyStatusPalette() {
  const root = document.documentElement.style;
  STATUS_ORDER.forEach(key => {
    const meta = STATUS_META[key];
    root.setProperty(`--status-${key}-color`, meta.color);
    root.setProperty(`--status-${key}-bg`, meta.bg);
    root.setProperty(`--status-${key}-text`, meta.text);
  });
}

const I18N = {
  ne: {
    siteTitle: 'पुल महाशाखा ड्यासबोर्ड',
    siteSubtitle: 'सडक विभाग · चाकुपाट, ललितपुर',
    navDashboard: 'ड्यासबोर्ड',
    navContacts: 'सम्पर्क निर्देशिका',
    updated: 'अन्तिम अद्यावधिक:',
    totalContracts: 'कुल ठेक्का संख्या',
    totalAmount: 'कुल ठेक्का रकम',
    totalPaid: 'कुल भुक्तानी',
    remaining: 'बाँकी दायित्व',
    unit: 'रु. हजारमा',
    utilTitle: 'वित्तीय प्रगति',
    chartStatus: 'ठेक्का अवस्था वितरण',
    chartStatusTotal: 'कुल ठेक्का: {count}',
    chartCompare: 'स्थानीय (33701122) vs रणनीतिक (33701132)',
    projectsTitle: 'ठेक्का विवरण',
    viewAction: 'हेर्नुहोस्',
    viewActionAria: 'ठेक्का विवरण हेर्नुहोस्',
    serialNumber: 'सि.नं.',
    copySummary: 'सारांश प्रतिलिपि गर्नुहोस्',
    copySuccess: 'सारांश प्रतिलिपि भयो।',
    copyError: 'सारांश प्रतिलिपि गर्न सकिएन।',
    detailPhysical: 'भौतिक प्रगति',
    detailFinancial: 'वित्तीय प्रगति',
    detailFinance: 'वित्तीय विवरण (रु. हजारमा)',
    copyBridgeName: 'पुलको नाम',
    copyContractNo: 'ठेक्का नं.',
    copyBudgetHead: 'बजेट उप-शीर्षक',
    copyStatus: 'अवस्था',
    copyEstimated: 'स्वीकृत लागत अनुमान',
    copyContractAmount: 'ठेक्का सम्झौता रकम',
    copyPaid: 'हालसम्मको भुक्तानी',
    copyBudgetAmount: 'आ.व. २०८३/८४ बजेट',
    copyLiability: 'बाँकी दायित्व',
    copyCertifiedLiability: 'प्रमाणित बिल दायित्व',
    allStatuses: 'सबै अवस्था',
    allSupervisions: 'सबै सुपरीवेक्षण',
    allOffices: 'सबै कार्यालय',
    officeLabel: 'कार्यालय',
    resetFilters: 'फिल्टर रिसेट',
    clearAllFilters: 'सबै हटाउनुहोस्',
    exportCsv: 'CSV निर्यात',
    detailSecParties: 'ठेक्का र पक्षहरू',
    detailSecTimeline: 'समयरेखा र भौतिक विवरण',
    detailSecFinancials: 'वित्तीय विवरण',
    filterCue: 'फिल्टर:',
    supervisionLabel: 'सुपरीवेक्षण',
    allBudgetHeads: 'सबै उप-शीर्षक',
    localBudgetHead: '33701122 (स्थानीय)',
    strategicBudgetHead: '33701132 (रणनीतिक)',
    budgetHeadLabel: 'बजेट उप-शीर्षक',
    searchProjects: 'पुल, ठेक्का वा कार्यालय खोज्नुहोस्...',
    toggle: 'EN',
    count: 'ठेक्का',
    previous: 'अघिल्लो',
    next: 'अर्को',
    noContracts: 'मिल्दो ठेक्का फेला परेन।',
    close: 'बन्द गर्नुहोस्',
    avgMax: 'औसत: {avg} | अधिकतम: {max}'
  },
  en: {
    siteTitle: 'Bridge Branch Dashboard',
    siteSubtitle: 'Department of Roads · Chakupat, Lalitpur',
    navDashboard: 'Dashboard',
    navContacts: 'Contacts',
    updated: 'Last Updated:',
    totalContracts: 'Total Contracts',
    totalAmount: 'Total Contract Amount',
    totalPaid: 'Cumulative Payment',
    remaining: 'Remaining Liability',
    unit: 'NPR (in Thousands)',
    utilTitle: 'Financial Utilization',
    chartStatus: 'Contract Status Distribution',
    chartStatusTotal: 'Total Contracts: {count}',
    chartCompare: 'Local (33701122) vs Strategic (33701132)',
    projectsTitle: 'Contract Details',
    viewAction: 'View',
    viewActionAria: 'View contract details',
    serialNumber: 'S.N.',
    copySummary: 'Copy Summary',
    copySuccess: 'Summary copied.',
    copyError: 'Could not copy the summary.',
    detailPhysical: 'Physical Progress',
    detailFinancial: 'Financial Progress',
    detailFinance: 'Financial Breakdown (NPR 000)',
    copyBridgeName: 'Bridge Name',
    copyContractNo: 'Contract No.',
    copyBudgetHead: 'Budget Sub-Head',
    copyStatus: 'Status',
    copyEstimated: 'Estimated Cost',
    copyContractAmount: 'Contract Amount',
    copyPaid: 'Paid',
    copyBudgetAmount: 'Budget 2083/84',
    copyLiability: 'Remaining Liability',
    copyCertifiedLiability: 'Certified Bill Liability',
    allStatuses: 'All statuses',
    allSupervisions: 'All supervision offices',
    allOffices: 'All Offices',
    officeLabel: 'Office',
    resetFilters: 'Reset Filters',
    clearAllFilters: 'Clear all',
    exportCsv: 'Export CSV',
    detailSecParties: 'Contract & Parties',
    detailSecTimeline: 'Timeline & Physical',
    detailSecFinancials: 'Financials',
    filterCue: 'Filters:',
    supervisionLabel: 'Supervision',
    allBudgetHeads: 'All Sub-Heads',
    localBudgetHead: '33701122 (Local)',
    strategicBudgetHead: '33701132 (Strategic)',
    budgetHeadLabel: 'Budget Sub-Head',
    searchProjects: 'Search bridge, contract, or office...',
    toggle: 'नेपाली',
    count: 'contracts',
    previous: 'Previous',
    next: 'Next',
    noContracts: 'No matching contracts found.',
    close: 'Close',
    avgMax: 'Average: {avg} | Maximum: {max}'
  }
};

const CONTRACT_COLUMNS_22 = [
  { key: 'bridge_name', ne: 'पुलको नाम', en: 'Bridge Name', sortable: true },
  { key: 'office_name', ne: 'कार्यालय', en: 'Office', sortable: true },
  { key: 'component_no', ne: 'कम्पोनेन्ट नं.', en: 'Component No.' },
  { key: 'status', ne: 'अवस्था', en: 'Status' },
  { key: 'contract_amount_k', ne: 'ठेक्का रकम\n(रु हजारमा)', en: 'Contract Amount\n(NPR 000)', numeric: true, sortable: true },
  { key: 'paid_amount_k', ne: 'भुक्तानी रकम\n(रु हजारमा)', en: 'Paid Amount\n(NPR 000)', numeric: true, sortable: true },
  { key: 'progress', ne: 'प्रगति', en: 'Progress', sortable: true }
];

const CONTRACT_COLUMNS_32 = CONTRACT_COLUMNS_22;

const DETAIL_FIELD_LABELS = {
  budget_head: { ne: 'बजेट उप-शीर्षक', en: 'Budget Sub-Head' },
  budget_head_label: { ne: 'बजेट उप-शीर्षक', en: 'Budget Sub-Head' },
  office_code: { ne: 'कार्यालय कोड', en: 'Office Code' },
  office_name: { ne: 'कार्यालय', en: 'Office' },
  supervision: { ne: 'सुपरीवेक्षण कार्यालय', en: 'Supervision Office' },
  component_no: { ne: 'कम्पोनेन्ट नं.', en: 'Component No.' },
  bridge_name: { ne: 'पुलको नाम', en: 'Bridge Name' },
  contract_no: { ne: 'ठेक्का नं.', en: 'Contract No.' },
  contractor_name: { ne: 'निर्माण व्यवसायी', en: 'Contractor' },
  contract_date: { ne: 'ठेक्का मिति', en: 'Contract Date' },
  original_end_date: { ne: 'सुरु म्याद समाप्ति', en: 'Original End Date' },
  extended_end_date: { ne: 'थप म्याद समाप्ति', en: 'Extended End Date' },
  estimated_cost_k: { ne: 'लागत अनुमान (हजार)', en: 'Estimated Cost (NPR 000)' },
  contract_amount_k: { ne: 'ठेक्का रकम (रु हजारमा)', en: 'Contract Amount (NPR 000)' },
  paid_amount_k: { ne: 'भुक्तानी रकम (रु हजारमा)', en: 'Paid Amount (NPR 000)' },
  budget_2083_84_k: { ne: 'बजेट २०८३/८४ (हजार)', en: 'Budget 2083/84 (NPR 000)' },
  remaining_liability_k: { ne: 'बाँकी दायित्व (हजार)', en: 'Remaining Liability (NPR 000)' },
  certified_bill_liability_k: { ne: 'प्रमाणित बिल दायित्व (हजार)', en: 'Certified Bill Liability (NPR 000)' },
  length_m: { ne: 'लम्बाइ (मि.)', en: 'Length (m)' },
  road_name: { ne: 'सडकको नाम', en: 'Road Name' },
  physical_progress_pct: { ne: 'भौतिक प्रगति (%)', en: 'Physical Progress (%)' },
  financial_progress_pct: { ne: 'वित्तीय प्रगति (%)', en: 'Financial Progress (%)' },
  status: { ne: 'अवस्था', en: 'Status' },
  status_key: { ne: 'अवस्था', en: 'Status' },
  status_label: { ne: 'अवस्था', en: 'Status' },
  status_detail: { ne: 'अवस्था विवरण', en: 'Status Details' },
  remarks: { ne: 'कैफियत', en: 'Remarks' },
  bridge_id_bms: { ne: 'BMS पुल आईडी', en: 'BMS Bridge ID' },
  technical_audit: { ne: 'प्राविधिक लेखापरीक्षण', en: 'Technical Audit' },
  foundation_type: { ne: 'जगको प्रकार', en: 'Foundation Type' },
  completed_date: { ne: 'सम्पन्न मिति', en: 'Completed Date' },
  sick_reason: { ne: 'रुग्ण हुनुको कारण', en: 'Reason for Critical Status' },
  broken_date: { ne: 'ठेक्का तोडिएको मिति', en: 'Contract Broken Date' },
  tender_expected_date: { ne: 'ठेक्का हुने अपेक्षित मिति', en: 'Expected Tender Date' },
  fy_completion_expected_date: { ne: 'यसै आ.व.मा सम्पन्न हुने अपेक्षित मिति', en: 'Expected Completion Date This Fiscal Year' },
  ongoing_remarks: { ne: 'निर्माणाधीन विवरण', en: 'Ongoing Remarks' }
};

const STATUS_DETAIL_FIELDS = {
  completed: ['completed_date'],
  sick: ['sick_reason'],
  broken: ['broken_date'],
  pending_tender: ['tender_expected_date'],
  completing_fy: ['fy_completion_expected_date'],
  ongoing: ['ongoing_remarks'],
  status_not_updated: ['remarks']
};

const DETAIL_FIELD_ORDER = [
  'contract_no', 'budget_head', 'bridge_name', 'supervision', 'office_code',
  'office_name', 'contractor_name',
  'contract_date', 'original_end_date', 'extended_end_date', 'component_no',
  'estimated_cost_k', 'contract_amount_k',
  'paid_amount_k', 'budget_2083_84_k', 'remaining_liability_k',
  'certified_bill_liability_k', 'length_m', 'road_name', 'physical_progress_pct',
  'financial_progress_pct', 'remarks', 'bridge_id_bms', 'technical_audit',
  'foundation_type'
];

const DETAIL_SECTION_GROUPS = {
  parties: new Set([
    'contract_no', 'budget_head', 'bridge_name', 'contractor_name',
    'supervision', 'office_code', 'office_name', 'component_no'
  ]),
  financials: new Set([
    'estimated_cost_k', 'contract_amount_k', 'paid_amount_k',
    'budget_2083_84_k', 'remaining_liability_k', 'certified_bill_liability_k'
  ])
};

const DETAIL_CURRENCY_FIELDS = new Set([
  'estimated_cost_k', 'contract_amount_k', 'paid_amount_k', 'budget_2083_84_k',
  'remaining_liability_k', 'certified_bill_liability_k'
]);

const DETAIL_PROGRESS_FIELDS = new Set(['physical_progress_pct', 'financial_progress_pct']);

let state = {
  lang: 'ne',
  supervision: 'ALL',
  budgetHead: 'ALL',
  status: 'ALL',
  officeFilter: 'ALL',
  projectSearch: '',
  activeTab: '33701122',
  pages: { '33701122': 1, '33701132': 1 },
  sort: { key: null, dir: 'asc' },
  data: null,
  charts: { status: null, compare: null, detail: null },
  detailProject: null
};

function getField(obj, key) {
  if (!obj) return undefined;
  if (state.lang === 'ne') return obj[`${key}_ne`] ?? obj[key];
  return obj[key] ?? obj[`${key}_ne`];
}

function getOfficeCode(project) {
  return getField(project, 'office_code') ||
    (project.office && project.office.office_code) ||
    '';
}

function getOfficeRecord(project) {
  const code = String(getOfficeCode(project));
  const record = (state.data.offices || []).find(office => String(office.office_code) === code);
  return record || (project.office && typeof project.office === 'object' ? project.office : null);
}

function getFullOfficeName(project) {
  return getField(project, 'office_name') || getField(getOfficeRecord(project), 'office_name') || '';
}

function getShortOfficeName(project) {
  const fullName = String(getFullOfficeName(project) || '').trim();
  return fullName.replace(/^\d+\s+/, '');
}

function getOfficeSupervision(project) {
  return getField(project, 'supervision') || getField(getOfficeRecord(project), 'supervision') || '';
}

function getOfficeSelectEls() {
  return ['filter-office', 'filter-office-contracts']
    .map(id => document.getElementById(id))
    .filter(Boolean);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function fmtNum(value) {
  const number = Number(value);
  return Number.isFinite(number)
    ? number.toLocaleString('en-IN', { maximumFractionDigits: 2 })
    : '—';
}

function fmtCurrency(value) {
  const number = Number(value);
  return Number.isFinite(number)
    ? number.toLocaleString('en-IN', { maximumFractionDigits: 2 })
    : '—';
}

function getClampedProgress(value) {
  if (value === null || value === undefined || value === '') return 0;
  const normalized = typeof value === 'string' ? value.replace(/%/g, '').trim() : value;
  if (normalized === '') return 0;
  const number = Number(normalized);
  return Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : 0;
}

function fmtPercent(value) {
  return `${getClampedProgress(value).toLocaleString(state.lang === 'ne' ? 'ne-NP' : 'en-GB', {
    maximumFractionDigits: 1
  })}%`;
}

function fmtCompact(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '—';
  if (number >= 100000) return `${(number / 100000).toFixed(2)}${state.lang === 'ne' ? ' अरब' : 'B'}`;
  if (number >= 1000) return `${(number / 1000).toFixed(1)}${state.lang === 'ne' ? ' क.' : 'M'}`;
  return fmtNum(number);
}

function getStatusKey(project) {
  return project.status_key || project.status || '';
}

function getStatusLabel(project) {
  const statusKey = getStatusKey(project);
  const meta = STATUS_META[statusKey];
  if (meta && meta[state.lang]) return meta[state.lang];
  const fallback = state.lang === 'ne'
    ? project && project.status_label_ne
    : project && (project.status_label_en || project.status_label);
  return fallback || getField(project, 'status') || statusKey || '—';
}

function getSupervisionNames() {
  const bySupervision = state.data.by_supervision;
  if (bySupervision && typeof bySupervision === 'object') {
    return Object.keys(bySupervision).map(key => ({
      value: key,
      label: getField(bySupervision[key], 'supervision') || key
    }));
  }

  const names = new Set((state.data.offices || []).map(office => office.supervision).filter(Boolean));
  return [...names].sort((a, b) => String(a).localeCompare(String(b))).map(name => ({
    value: name,
    label: name
  }));
}

function getOfficeFilterKey(project) {
  return String(getOfficeCode(project) || getFullOfficeName(project) || '');
}

function getOfficeFilterOptions() {
  if (!state.data) return [];
  const selectedSup = String(state.supervision || 'ALL').trim();
  const officeMap = new Map();

  // Primary source: offices belonging to the selected supervision
  (state.data.offices || []).forEach(office => {
    const sup = String(office.supervision || '').trim();
    if (selectedSup !== 'ALL' && sup !== selectedSup) return;
    const key = String(office.office_code || office.office_name || '').trim();
    if (!key || officeMap.has(key)) return;
    const label = getField(office, 'office_name') || office.office_name || key;
    officeMap.set(key, label);
  });

  // Fallback: include any office referenced by contracts under the selected supervision
  getSupervisedProjects().forEach(project => {
    const key = getOfficeFilterKey(project);
    if (!key || officeMap.has(key)) return;
    officeMap.set(key, getFullOfficeName(project) || key);
  });

  return [...officeMap.entries()]
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label, state.lang === 'ne' ? 'ne' : 'en'));
}

function populateOfficeFilter() {
  const officeSelects = getOfficeSelectEls();
  if (officeSelects.length === 0) return;

  const t = I18N[state.lang];
  const options = getOfficeFilterOptions();
  const optionsHtml = `<option value="ALL">${escapeHtml(t.allOffices)}</option>` +
    options.map(item =>
      `<option value="${escapeHtml(item.value)}">${escapeHtml(item.label)}</option>`
    ).join('');

  // Fallback: clear stale office selection if it does not belong to the active supervision
  const isValid = state.officeFilter === 'ALL' || options.some(item => item.value === state.officeFilter);
  if (!isValid) state.officeFilter = 'ALL';
  const isDisabled = state.supervision !== 'ALL' && options.length === 0;

  officeSelects.forEach(officeSelect => {
    officeSelect.innerHTML = optionsHtml;
    officeSelect.value = state.officeFilter;
    officeSelect.disabled = isDisabled;
  });
}

function populateFilters() {
  const supervision = document.getElementById('filter-supervision');
  const status = document.getElementById('filter-status');
  const t = I18N[state.lang];

  supervision.innerHTML = `<option value="ALL">${escapeHtml(t.allSupervisions)}</option>` +
    getSupervisionNames().map(item =>
      `<option value="${escapeHtml(item.value)}">${escapeHtml(item.label)}</option>`
    ).join('');

  if (status) {
    status.innerHTML = `<option value="ALL">${escapeHtml(t.allStatuses)}</option>` +
      STATUS_ORDER.map(key => STATUS_META[key]).map(item =>
        `<option value="${item.key}">${escapeHtml(item[state.lang])}</option>`
      ).join('');
    status.value = state.status;
  }

  supervision.value = state.supervision;
  populateBudgetHeadFilter();
  populateOfficeFilter();
  updateFilterActiveStates();
}

function populateBudgetHeadFilter() {
  const budgetHead = document.getElementById('filter-budget-head');
  const t = I18N[state.lang];
  budgetHead.innerHTML = `
    <option value="ALL">${escapeHtml(t.allBudgetHeads)}</option>
    <option value="33701122">${escapeHtml(t.localBudgetHead)}</option>
    <option value="33701132">${escapeHtml(t.strategicBudgetHead)}</option>
  `;
  budgetHead.value = state.budgetHead;
  updateFilterActiveStates();
}

function updateFilterActiveStates() {
  ['filter-supervision', 'filter-office', 'filter-office-contracts', 'filter-budget-head', 'filter-status'].forEach(id => {
    const filter = document.getElementById(id);
    if (filter) filter.classList.toggle('is-active', filter.value !== 'ALL');
  });

  const resetBtn = document.getElementById('btn-reset-table-filters');
  if (resetBtn) {
    const hasTableFilter =
      state.officeFilter !== 'ALL' ||
      state.status !== 'ALL' ||
      state.projectSearch.trim() !== '';
    resetBtn.hidden = !hasTableFilter;
  }
}

function getSupervisedProjects() {
  const projects = Array.isArray(state.data.contracts) ? state.data.contracts : [];
  const selectedSup = String(state.supervision || 'ALL').trim();
  return projects.filter(project => {
    if (selectedSup === 'ALL') return true;
    const sup = String(getOfficeSupervision(project) || project.supervision || '').trim();
    return sup === selectedSup;
  });
}

function getOfficeScopedProjects() {
  if (state.officeFilter === 'ALL') return getSupervisedProjects();
  return getSupervisedProjects().filter(project => getOfficeFilterKey(project) === state.officeFilter);
}

function aggregate() {
  const supervisedProjects = getSupervisedProjects();
  const officeProjects = getOfficeScopedProjects();
  const projects = officeProjects.filter(project =>
    state.budgetHead === 'ALL' || project.budget_head === state.budgetHead
  );
  const status = Object.fromEntries(STATUS_ORDER.map(key => [key, 0]));
  const byBudget = {
    '33701122': { count: 0, amount: 0, paid: 0 },
    '33701132': { count: 0, amount: 0, paid: 0 }
  };
  const compareByBudget = {
    '33701122': { count: 0, amount: 0, paid: 0 },
    '33701132': { count: 0, amount: 0, paid: 0 }
  };
  let totalAmount = 0;
  let totalPaid = 0;
  let remaining = 0;
  let estimatedCost = 0;
  let maxContract = 0;

  projects.forEach(project => {
    const budget = byBudget[project.budget_head];
    const amount = Number(project.contract_amount_k || 0);
    const paid = Number(project.paid_amount_k || 0);
    const liability = Number(project.remaining_liability_k || 0);
    const cost = Number(project.estimated_cost_k || 0);
    const statusKey = getStatusKey(project);

    if (budget) {
      budget.count += 1;
      budget.amount += amount;
      budget.paid += paid;
    }

    if (Object.prototype.hasOwnProperty.call(status, statusKey)) status[statusKey] += 1;
    totalAmount += amount;
    totalPaid += paid;
    remaining += liability;
    estimatedCost += cost;
    maxContract = Math.max(maxContract, amount);
  });

  supervisedProjects.forEach(project => {
    const budget = compareByBudget[project.budget_head];
    if (!budget) return;
    budget.count += 1;
    budget.amount += Number(project.contract_amount_k || 0);
    budget.paid += Number(project.paid_amount_k || 0);
  });

  const utilPct = totalAmount > 0 ? totalPaid / totalAmount * 100 : 0;
  return {
    count: projects.length,
    totalAmount,
    totalPaid,
    remaining,
    estimatedCost,
    maxContract,
    utilPct,
    status,
    byBudget,
    compareByBudget
  };
}

function fieldLabel(key) {
  const labels = DETAIL_FIELD_LABELS[key];
  if (labels) return labels[state.lang];
  return key.replace(/_ne$/, '').replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
}

function fieldValue(project, key) {
  if (key === 'status') return getStatusLabel(project);
  if (key === 'status_key') return getStatusLabel(project);
  if (key === 'status_label') return getStatusLabel(project);
  if (key === 'office_name') return getFullOfficeName(project);
  if (key === 'office_code') return getOfficeCode(project);
  if (key === 'supervision') return getOfficeSupervision(project);
  if (DETAIL_PROGRESS_FIELDS.has(key)) return project[key] ?? getField(project, key);
  return getField(project, key);
}

function getColumnValue(project, column) {
  if (column.key === 'status') return getStatusLabel(project);
  if (column.key === 'office_name') return getShortOfficeName(project);
  return getField(project, column.key);
}

function formatHeaderLabelHtml(label) {
  const parts = String(label || '').split('\n');
  if (parts.length <= 1) return `<span class="th-label">${escapeHtml(label)}</span>`;
  return `<span class="th-label">${escapeHtml(parts[0])}<span class="th-sub">${escapeHtml(parts.slice(1).join(' '))}</span></span>`;
}

function renderContractTableHeaders() {
  const t = I18N[state.lang];
  [
    ['head-22', CONTRACT_COLUMNS_22],
    ['head-32', CONTRACT_COLUMNS_32]
  ].forEach(([headId, columns]) => {
    document.getElementById(headId).innerHTML =
      `<th data-col="view" class="action-column" aria-label="${escapeHtml(t.viewAction)}"></th>` +
      `<th data-col="serial" class="serial-column">${escapeHtml(t.serialNumber)}</th>` +
      columns.map(column => {
        const labelHtml = formatHeaderLabelHtml(column[state.lang]);
        if (!column.sortable) {
          return `<th data-col="${column.key}"${column.numeric ? ' class="numeric"' : ''}>${labelHtml}</th>`;
        }
        const isSorted = state.sort.key === column.key;
        const ariaSort = isSorted ? (state.sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
        const indicator = isSorted ? (state.sort.dir === 'asc' ? '▲' : '▼') : '⇅';
        return `<th data-col="${column.key}" aria-sort="${ariaSort}"${column.numeric ? ' class="numeric"' : ''}>
          <button type="button" class="th-sort-btn${isSorted ? ' is-sorted' : ''}" data-sort="${column.key}">
            ${labelHtml}
            <span class="sort-indicator" aria-hidden="true">${indicator}</span>
          </button>
        </th>`;
      }).join('');
  });
}

function renderProgressCell(project) {
  const physical = getClampedProgress(project.physical_progress_pct);
  const financial = getClampedProgress(project.financial_progress_pct);
  const t = I18N[state.lang];

  return `<td data-col="progress" class="progress-cell">
    <div class="prog-dual" role="group" aria-label="${escapeHtml(`${t.detailPhysical} ${fmtPercent(physical)}, ${t.detailFinancial} ${fmtPercent(financial)}`)}">
      <div class="prog-line" title="${escapeHtml(`${t.detailPhysical}: ${fmtPercent(physical)}`)}">
        <span class="prog-label">${escapeHtml(state.lang === 'ne' ? 'भौ.' : 'Phys.')}</span>
        <span class="prog-track"><span class="prog-bar physical" style="width:${physical}%"></span></span>
        <span class="prog-value">${escapeHtml(fmtPercent(physical))}</span>
      </div>
      <div class="prog-line" title="${escapeHtml(`${t.detailFinancial}: ${fmtPercent(financial)}`)}">
        <span class="prog-label">${escapeHtml(state.lang === 'ne' ? 'वि.' : 'Fin.')}</span>
        <span class="prog-track"><span class="prog-bar financial" style="width:${financial}%"></span></span>
        <span class="prog-value">${escapeHtml(fmtPercent(financial))}</span>
      </div>
    </div>
  </td>`;
}

function renderStatusTiles(agg) {
  const total = agg.count || 0;
  document.getElementById('status-tiles').innerHTML = STATUS_ORDER.map(key => {
    const item = STATUS_META[key];
    const count = agg.status[key] || 0;
    const share = total > 0 ? (count / total) * 100 : 0;
    const pctText = `${share.toFixed(1)}%`;
    const isActive = state.status === key;
    return `
      <button
        type="button"
        class="status-tile${isActive ? ' is-active' : ''}"
        data-status="${key}"
        aria-pressed="${isActive}"
        style="--tile-color:${item.color};--tile-bg:${item.bg};--tile-text:${item.text}"
      >
        <span class="s-label">${escapeHtml(item[state.lang])}</span>
        <span class="s-val-row">
          <span class="s-val">${fmtNum(count)}</span>
          <span class="s-pct">${escapeHtml(pctText)}</span>
        </span>
        <span class="s-bar" aria-hidden="true">
          <span class="s-bar-fill" style="width:${share.toFixed(1)}%"></span>
        </span>
      </button>
    `;
  }).join('');
}

function renderFilterBarSummary(agg) {
  const summaryEl = document.getElementById('filter-summary-text');
  const clearBtn = document.getElementById('btn-clear-all-filters');
  if (!summaryEl || !clearBtn) return;

  const t = I18N[state.lang];
  const parts = [];
  if (state.supervision !== 'ALL') {
    const supMatch = getSupervisionNames().find(item => item.value === state.supervision);
    parts.push(supMatch ? supMatch.label : state.supervision);
  }
  if (state.officeFilter !== 'ALL') {
    const officeMatch = getOfficeFilterOptions().find(item => item.value === state.officeFilter);
    parts.push(officeMatch ? officeMatch.label : state.officeFilter);
  }
  if (state.budgetHead !== 'ALL') {
    parts.push(state.budgetHead);
  }
  if (state.status !== 'ALL' && STATUS_META[state.status]) {
    parts.push(STATUS_META[state.status][state.lang]);
  }

  const scopedCount = state.status !== 'ALL' ? (agg.status[state.status] || 0) : agg.count;
  parts.push(`${fmtNum(scopedCount)} ${t.count}`);

  summaryEl.textContent = parts.join(' · ');
  clearBtn.textContent = t.clearAllFilters;
  clearBtn.hidden =
    state.supervision === 'ALL' &&
    state.officeFilter === 'ALL' &&
    state.budgetHead === 'ALL' &&
    state.status === 'ALL';
}

function renderKpis(agg) {
  const t = I18N[state.lang];
  const utilization = Math.min(100, Math.max(0, agg.utilPct));
  document.getElementById('kpi-total-contracts').textContent = fmtNum(agg.count);
  document.getElementById('kpi-contract-split').textContent =
    `33701122: ${fmtNum(agg.byBudget['33701122'].count)} | 33701132: ${fmtNum(agg.byBudget['33701132'].count)}`;
  document.getElementById('kpi-total-amount').textContent = fmtNum(agg.totalAmount);
  document.getElementById('kpi-total-paid').textContent = fmtNum(agg.totalPaid);
  document.getElementById('kpi-util-rate').textContent = `${agg.utilPct.toFixed(1)}%`;
  document.getElementById('kpi-remaining').textContent = fmtNum(agg.remaining);
  document.getElementById('kpi-avg-max').textContent = t.avgMax
    .replace('{avg}', fmtNum(agg.count ? agg.totalAmount / agg.count : 0))
    .replace('{max}', fmtNum(agg.maxContract));
  document.getElementById('util-percent-text').textContent = `${agg.utilPct.toFixed(1)}%`;
  const utilBreakdown = document.getElementById('util-breakdown');
  if (utilBreakdown) {
    utilBreakdown.textContent = `${fmtCompact(agg.totalPaid)} / ${fmtCompact(agg.totalAmount)}`;
  }
  document.getElementById('util-bar').style.width = `${utilization.toFixed(1)}%`;
}

function renderCharts(agg) {
  const statusCanvas = document.getElementById('chart-status');
  const compareCanvas = document.getElementById('chart-compare');
  const t = I18N[state.lang];
  const statusTotalEl = document.getElementById('chart-status-total');
  if (statusTotalEl) {
    statusTotalEl.textContent = t.chartStatusTotal.replace('{count}', fmtNum(agg.count));
  }

  if (typeof Chart === 'undefined') {
    console.error(new Error('Chart.js is unavailable; dashboard charts could not be rendered.'));
    return;
  }

  Chart.defaults.font.family = '"Noto Sans Devanagari", "Inter", "Segoe UI", system-ui, -apple-system, sans-serif';
  Chart.defaults.color = '#64748b';
  Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.22)';

  if (state.charts.status) state.charts.status.destroy();
  if (state.charts.compare) state.charts.compare.destroy();

  const statusItems = STATUS_ORDER.map(key => STATUS_META[key]);
  const statusCounts = statusItems.map(item => agg.status[item.key] || 0);
  const totalContracts = statusCounts.reduce((sum, count) => sum + count, 0);

  const statusValueLabelsPlugin = {
    id: 'statusValueLabels',
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      const meta = chart.getDatasetMeta(0);
      if (!meta || !meta.data) return;

      ctx.save();
      ctx.font = '600 11px "Segoe UI", system-ui, -apple-system, sans-serif';
      ctx.fillStyle = '#334155';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      meta.data.forEach((bar, index) => {
        const count = statusCounts[index] || 0;
        const pct = totalContracts > 0 ? ((count / totalContracts) * 100).toFixed(1) : '0.0';
        const label = `${fmtNum(count)} (${pct}%)`;
        ctx.fillText(label, bar.x + 6, bar.y);
      });
      ctx.restore();
    }
  };

  state.charts.status = new Chart(statusCanvas, {
    type: 'bar',
    data: {
      labels: statusItems.map(item => item[state.lang]),
      datasets: [{
        data: statusCounts,
        backgroundColor: statusItems.map(item => item.color),
        borderRadius: 4,
        barThickness: 'flex',
        maxBarThickness: 22
      }]
    },
    plugins: [statusValueLabelsPlugin],
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      onHover(event, elements) {
        if (event && event.native && event.native.target) {
          event.native.target.style.cursor = elements.length ? 'pointer' : 'default';
        }
      },
      onClick(_event, elements) {
        if (!elements || !elements.length) return;
        const clickedKey = STATUS_ORDER[elements[0].index];
        if (!clickedKey) return;
        state.status = state.status === clickedKey ? 'ALL' : clickedKey;
        resetPages();
        if (state.data) render();
      },
      layout: {
        padding: { right: 92 }
      },
      scales: {
        x: {
          beginAtZero: true,
          border: { dash: [3, 3] },
          ticks: {
            color: '#64748b',
            precision: 0,
            callback: value => fmtNum(value)
          },
          grid: {
            color: 'rgba(148, 163, 184, 0.25)'
          }
        },
        y: {
          grid: { display: false },
          ticks: { color: '#475569', autoSkip: false }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => {
              const count = Number(ctx.parsed.x || 0);
              const pct = totalContracts > 0 ? ((count / totalContracts) * 100).toFixed(1) : '0.0';
              return `${ctx.label}: ${fmtNum(count)} (${pct}%)`;
            }
          }
        }
      }
    }
  });

  state.charts.compare = new Chart(compareCanvas, {
    type: 'bar',
    data: {
      labels: [t.localBudgetHead, t.strategicBudgetHead],
      datasets: [
        {
          label: state.lang === 'ne' ? 'ठेक्का रकम' : 'Contract Amount',
          data: [agg.compareByBudget['33701122'].amount, agg.compareByBudget['33701132'].amount],
          backgroundColor: '#1d4ed8',
          borderRadius: 4
        },
        {
          label: state.lang === 'ne' ? 'भुक्तानी' : 'Cumulative Paid',
          data: [agg.compareByBudget['33701122'].paid, agg.compareByBudget['33701132'].paid],
          backgroundColor: '#059669',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#475569' }
        },
        y: {
          beginAtZero: true,
          border: { dash: [3, 3] },
          grid: { color: 'rgba(148, 163, 184, 0.25)' },
          ticks: { color: '#64748b', callback: value => fmtCompact(value) }
        }
      },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 10, padding: 10 } },
        tooltip: {
          callbacks: {
            label: ctx => `${ctx.dataset.label}: ${fmtCurrency(ctx.parsed.y)}`,
            afterBody: items => {
              if (!items || !items.length) return '';
              const budgetKey = items[0].dataIndex === 0 ? '33701122' : '33701132';
              const count = agg.compareByBudget[budgetKey] ? agg.compareByBudget[budgetKey].count : 0;
              return `${t.totalContracts}: ${fmtNum(count)}`;
            }
          }
        }
      }
    }
  });
}

function matchesProjectSearch(project, query) {
  if (!query) return true;
  const searchable = [
    'component_no', 'bridge_name', 'contract_no', 'contractor_name', 'office_code',
    'office_name', 'supervision', 'road_name', 'status_detail', 'remarks'
  ];
  return searchable.some(key => String(getField(project, key) || '').toLocaleLowerCase().includes(query));
}

function sortProjects(projects) {
  if (!state.sort.key) return projects;
  const { key, dir } = state.sort;
  const factor = dir === 'asc' ? 1 : -1;
  const locale = state.lang === 'ne' ? 'ne' : 'en';

  return [...projects].sort((a, b) => {
    if (key === 'contract_amount_k' || key === 'paid_amount_k') {
      return (Number(a[key] || 0) - Number(b[key] || 0)) * factor;
    }
    if (key === 'office_name') {
      return getShortOfficeName(a).localeCompare(getShortOfficeName(b), locale, { numeric: true, sensitivity: 'base' }) * factor;
    }
    if (key === 'progress') {
      const physDiff = getClampedProgress(a.physical_progress_pct) - getClampedProgress(b.physical_progress_pct);
      if (physDiff !== 0) return physDiff * factor;
      return (getClampedProgress(a.financial_progress_pct) - getClampedProgress(b.financial_progress_pct)) * factor;
    }
    const aVal = String(getField(a, key) || '');
    const bVal = String(getField(b, key) || '');
    return aVal.localeCompare(bVal, locale, { numeric: true, sensitivity: 'base' }) * factor;
  });
}

function getFilteredProjects(budgetHead) {
  const query = state.projectSearch.trim().toLocaleLowerCase();
  const filtered = getOfficeScopedProjects().filter(project =>
    project.budget_head === budgetHead &&
    (state.status === 'ALL' || getStatusKey(project) === state.status) &&
    matchesProjectSearch(project, query)
  );
  return sortProjects(filtered);
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function getCsvExportKeys(rows) {
  const ignoredKeys = new Set([
    'status_key', 'status_label_ne', 'status_label_en',
    'budget_head_label_ne', 'budget_head_label_en',
    'amount', 'paid', 'remaining'
  ]);
  const ordered = [
    ...DETAIL_FIELD_ORDER,
    'status',
    'status_detail',
    ...Object.values(STATUS_DETAIL_FIELDS).flat()
  ];
  const seen = new Set(ordered);
  rows.forEach(project => {
    Object.keys(project).forEach(key => {
      if (key.endsWith('_ne') || ignoredKeys.has(key) || seen.has(key)) return;
      seen.add(key);
      ordered.push(key);
    });
  });
  return ordered;
}

function exportFilteredCsv() {
  if (!state.data) return;
  const t = I18N[state.lang];
  const rows = getFilteredProjects(state.activeTab);
  const exportKeys = getCsvExportKeys(rows);
  const headers = [t.serialNumber, ...exportKeys.map(fieldLabel)];

  const lines = [headers.map(escapeCsvCell).join(',')];
  rows.forEach((project, idx) => {
    const values = exportKeys.map(key => {
      const value = fieldValue(project, key);
      return value === undefined || value === null ? '' : value;
    });
    lines.push([idx + 1, ...values].map(escapeCsvCell).join(','));
  });

  const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `bridge-contracts-${state.activeTab}-${state.lang}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function renderPagination(budgetHead, total, page, paginationId) {
  const t = I18N[state.lang];
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = total ? (page - 1) * PAGE_SIZE + 1 : 0;
  const end = Math.min(page * PAGE_SIZE, total);
  const pagination = document.getElementById(paginationId);

  pagination.innerHTML = `
    <span>${fmtNum(start)}–${fmtNum(end)} / ${fmtNum(total)} ${escapeHtml(t.count)}</span>
    <div class="pagination-controls">
      <button class="btn-outline" type="button" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>${escapeHtml(t.previous)}</button>
      <span>${fmtNum(page)} / ${fmtNum(pageCount)}</span>
      <button class="btn-outline" type="button" data-page="${page + 1}" ${page >= pageCount ? 'disabled' : ''}>${escapeHtml(t.next)}</button>
    </div>
  `;
}

function renderContractTable(budgetHead, columns, bodyId, paginationId) {
  const body = document.getElementById(bodyId);
  const projects = getFilteredProjects(budgetHead);
  const pageCount = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  state.pages[budgetHead] = Math.min(state.pages[budgetHead], pageCount);
  const page = state.pages[budgetHead];
  const visible = projects.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const t = I18N[state.lang];

  body.innerHTML = visible.length
    ? visible.map((project, rowIndex) => {
        const detailIndex = state.data.contracts.indexOf(project);
        const serialNumber = (page - 1) * PAGE_SIZE + rowIndex + 1;
        const statusKey = getStatusKey(project);
        return `<tr data-idx="${detailIndex}">
          <td data-col="view" class="action-cell">
            <button type="button" class="btn-view" data-idx="${detailIndex}" aria-label="${escapeHtml(t.viewActionAria)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
          </td>
          <td data-col="serial" class="serial-cell">${fmtNum(serialNumber)}</td>${columns.map(column => {
          if (column.key === 'progress') return renderProgressCell(project);
          if (column.key === 'office_name') {
            const officeName = getColumnValue(project, column) || '—';
            return `<td data-col="office_name" class="office-name-cell" title="${escapeHtml(officeName)}"><span class="office-name-text">${escapeHtml(officeName)}</span></td>`;
          }
          if (column.key === 'bridge_name') {
            const bridgeName = getColumnValue(project, column) || '—';
            return `<td data-col="bridge_name" class="bridge-name-cell" title="${escapeHtml(bridgeName)}"><span class="bridge-name-text">${escapeHtml(bridgeName)}</span></td>`;
          }
          if (column.key === 'contract_no') {
            const contractId = getColumnValue(project, column) || '—';
            return `<td data-col="contract_no" class="contract-id-cell" title="${escapeHtml(contractId)}">${escapeHtml(contractId)}</td>`;
          }
          const value = getColumnValue(project, column);
          if (column.key === 'status') {
            const badgeClass = STATUS_META[statusKey] ? ` b-${statusKey}` : '';
            const displayValue = value === undefined || value === null || value === '' ? '—' : value;
            return `<td data-col="status" title="${escapeHtml(displayValue)}"><span class="badge${badgeClass}">${escapeHtml(displayValue)}</span></td>`;
          }
          const displayValue = value === undefined || value === null || value === ''
            ? '—'
            : column.numeric ? fmtNum(value) : value;
          return `<td data-col="${column.key}"${column.numeric ? ' class="numeric"' : ''}>${escapeHtml(displayValue)}</td>`;
        }).join('')}</tr>`;
      }).join('')
    : `<tr><td colspan="${columns.length + 2}" class="table-empty">${escapeHtml(t.noContracts)}</td></tr>`;

  body.querySelectorAll('button.btn-view[data-idx]').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      openDetail(button.dataset.idx);
    });
  });

  renderPagination(budgetHead, projects.length, page, paginationId);
}

function renderContractTables() {
  renderContractTableHeaders();
  renderContractTable('33701122', CONTRACT_COLUMNS_22, 'body-22', 'pagination-22');
  renderContractTable('33701132', CONTRACT_COLUMNS_32, 'body-32', 'pagination-32');

  document.getElementById('panel-22').hidden = state.activeTab !== '33701122';
  document.getElementById('panel-32').hidden = state.activeTab !== '33701132';
  document.querySelectorAll('.tab-btn[data-tab]').forEach(button => {
    const active = button.dataset.tab === state.activeTab;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
}

function renderLabels() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.getElementById('filter-cue').textContent = t.filterCue;
  document.getElementById('filter-supervision-label').textContent = t.supervisionLabel;
  const officeLabel = document.getElementById('filter-office-label');
  if (officeLabel) officeLabel.textContent = t.officeLabel;
  document.getElementById('filter-budget-head-label').textContent = t.budgetHeadLabel;
  document.getElementById('site-title').textContent = t.siteTitle;
  document.getElementById('site-subtitle').textContent = t.siteSubtitle;
  document.querySelectorAll('[data-nav="dashboard"]').forEach(el => {
    el.textContent = t.navDashboard;
  });
  document.querySelectorAll('[data-nav="contacts"]').forEach(el => {
    el.textContent = t.navContacts;
  });
  document.getElementById('lbl-updated').textContent = t.updated;
  document.getElementById('lbl-total-contracts').textContent = t.totalContracts;
  document.getElementById('lbl-total-amount').textContent = t.totalAmount;
  document.getElementById('lbl-total-paid').textContent = t.totalPaid;
  document.getElementById('lbl-remaining').textContent = t.remaining;
  document.getElementById('lbl-unit-1').textContent = t.unit;
  document.getElementById('lbl-util-title').textContent = t.utilTitle;
  document.getElementById('lbl-chart-status').textContent = t.chartStatus;
  document.getElementById('lbl-chart-compare').textContent = t.chartCompare;
  document.getElementById('lbl-projects-title').textContent = t.projectsTitle;
  renderContractTableHeaders();
  document.getElementById('detail-copy').textContent = t.copySummary;
  document.getElementById('lbl-detail-physical').textContent = t.detailPhysical;
  document.getElementById('lbl-detail-financial').textContent = t.detailFinancial;
  document.getElementById('lbl-detail-finance').textContent = t.detailFinance;
  document.getElementById('lang-toggle').textContent = t.toggle;
  const statusSelect = document.getElementById('filter-status');
  if (statusSelect) {
    statusSelect.setAttribute('aria-label', state.lang === 'ne' ? 'ठेक्काको अवस्था' : 'Contract status');
  }
  document.getElementById('filter-supervision').setAttribute('aria-label', t.supervisionLabel);
  document.getElementById('filter-budget-head').setAttribute('aria-label', t.budgetHeadLabel);
  getOfficeSelectEls().forEach(officeSelect => {
    officeSelect.setAttribute('aria-label', t.officeLabel);
  });
  document.getElementById('btn-export-csv').textContent = t.exportCsv;
  document.getElementById('btn-reset-table-filters').textContent = t.resetFilters;
  document.getElementById('project-search').placeholder = t.searchProjects;
  document.getElementById('detail-close').setAttribute('aria-label', t.close);

  const generatedAt = state.data.meta && state.data.meta.generated_at;
  const date = generatedAt ? new Date(generatedAt) : null;
  document.getElementById('last-updated').textContent =
    date && !Number.isNaN(date.getTime()) ? date.toLocaleString(state.lang === 'ne' ? 'ne-NP' : 'en-GB') : '—';
}

function render() {
  renderLabels();
  populateFilters();
  const agg = aggregate();
  renderFilterBarSummary(agg);
  renderStatusTiles(agg);
  renderKpis(agg);
  renderCharts(agg);
  renderContractTables();
  if (state.detailProject && !document.getElementById('detail-modal').hidden) {
    destroyDetailChart();
    renderDetailContents(state.detailProject);
  }
}

function clearDashboard() {
  document.getElementById('status-tiles').innerHTML = '';
  document.getElementById('body-22').innerHTML = '';
  document.getElementById('body-32').innerHTML = '';
  document.getElementById('head-22').innerHTML = '';
  document.getElementById('head-32').innerHTML = '';
  document.getElementById('pagination-22').innerHTML = '';
  document.getElementById('pagination-32').innerHTML = '';
  [
    'kpi-total-contracts', 'kpi-total-amount', 'kpi-total-paid',
    'kpi-util-rate', 'kpi-remaining', 'kpi-avg-max', 'util-percent-text'
  ].forEach(id => {
    document.getElementById(id).textContent = '—';
  });
  document.getElementById('kpi-contract-split').textContent = '—';
  const utilBreakdown = document.getElementById('util-breakdown');
  if (utilBreakdown) utilBreakdown.textContent = '—';
  document.getElementById('util-bar').style.width = '0%';
  Object.keys(state.charts).forEach(key => {
    if (state.charts[key]) state.charts[key].destroy();
    state.charts[key] = null;
  });
}

function getDetailKeys(project) {
  const translatedKeys = Object.keys(project)
    .filter(key => key.endsWith('_ne'))
    .map(key => key.slice(0, -3));
  const keys = [...new Set([
    ...DETAIL_FIELD_ORDER,
    ...translatedKeys
  ])];
  const excludedFields = new Set([
    ...Object.values(STATUS_DETAIL_FIELDS).flat(),
    'budget_head_label', 'status', 'status_key', 'status_label', 'status_detail'
  ]);
  const requiredOfficeFields = new Set(['supervision', 'office_code', 'office_name']);

  return keys.filter(key => {
    if (excludedFields.has(key)) return false;
    if (requiredOfficeFields.has(key)) return true;
    const value = fieldValue(project, key);
    return value !== undefined && value !== null && value !== '';
  });
}

function getDetailDisplayValue(project, key) {
  if (DETAIL_PROGRESS_FIELDS.has(key)) return fmtPercent(project[key] ?? fieldValue(project, key));
  const value = fieldValue(project, key);
  if (DETAIL_CURRENCY_FIELDS.has(key)) return fmtCurrency(value);
  return value;
}

function destroyDetailChart() {
  if (state.charts.detail) state.charts.detail.destroy();
  state.charts.detail = null;
}

function renderDetailContents(project) {
  const statusKey = getStatusKey(project);
  const status = STATUS_META[statusKey];
  const badge = document.getElementById('detail-status-badge');
  badge.className = `badge detail-badge-lg${status ? ` b-${statusKey}` : ''}`;
  badge.textContent = getStatusLabel(project);

  document.getElementById('detail-title').textContent =
    getField(project, 'bridge_name') || I18N[state.lang].projectsTitle;

  const statusField = (STATUS_DETAIL_FIELDS[statusKey] || [])
    .map(key => getField(project, key))
    .find(value => value !== undefined && value !== null && value !== '');
  const statusNote = document.getElementById('detail-status-note');
  statusNote.textContent = statusField || '';
  statusNote.hidden = !statusField;

  const physicalProgress = getClampedProgress(project.physical_progress_pct);
  const financialProgress = getClampedProgress(project.financial_progress_pct);
  document.getElementById('detail-physical-value').textContent = fmtPercent(physicalProgress);
  document.getElementById('detail-financial-value').textContent = fmtPercent(financialProgress);
  document.getElementById('detail-physical-bar').style.width = `${physicalProgress}%`;
  document.getElementById('detail-financial-bar').style.width = `${financialProgress}%`;
  const copyFeedback = document.getElementById('detail-copy-feedback');
  copyFeedback.textContent = '';
  copyFeedback.classList.remove('is-error');

  const t = I18N[state.lang];
  const allKeys = getDetailKeys(project);
  const sections = [
    {
      title: t.detailSecParties,
      keys: allKeys.filter(key => DETAIL_SECTION_GROUPS.parties.has(key))
    },
    {
      title: t.detailSecTimeline,
      keys: allKeys.filter(key => !DETAIL_SECTION_GROUPS.parties.has(key) && !DETAIL_SECTION_GROUPS.financials.has(key))
    },
    {
      title: t.detailSecFinancials,
      keys: allKeys.filter(key => DETAIL_SECTION_GROUPS.financials.has(key))
    }
  ].filter(section => section.keys.length > 0);

  document.getElementById('detail-table-body').innerHTML = sections.map(section => `
    <section class="detail-section-card">
      <h3 class="detail-section-title">${escapeHtml(section.title)}</h3>
      <div class="detail-kv-grid">
        ${section.keys.map(key => `
          <div class="detail-kv-item">
            <span class="detail-kv-label">${escapeHtml(fieldLabel(key))}</span>
            <span class="detail-kv-value">${escapeHtml(getDetailDisplayValue(project, key))}</span>
          </div>
        `).join('')}
      </div>
    </section>
  `).join('');

  if (typeof Chart === 'undefined') {
    console.error(new Error('Chart.js is unavailable; the detail finance chart could not be rendered.'));
    return;
  }

  const valueFor = key => Number(getField(project, key)) || 0;
  state.charts.detail = new Chart(document.getElementById('detail-finance-chart'), {
    type: 'bar',
    data: {
      labels: [
        fieldLabel('estimated_cost_k'),
        fieldLabel('contract_amount_k'),
        fieldLabel('paid_amount_k'),
        fieldLabel('remaining_liability_k')
      ],
      datasets: [{
        data: [
          valueFor('estimated_cost_k'),
          valueFor('contract_amount_k'),
          valueFor('paid_amount_k'),
          valueFor('remaining_liability_k')
        ],
        backgroundColor: ['#64748b', '#1d4ed8', '#059669', '#d97706'],
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          beginAtZero: true,
          ticks: { maxTicksLimit: 5, callback: value => fmtCompact(value) }
        },
        y: { grid: { display: false } }
      },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: context => fmtCurrency(context.parsed.x) } }
      }
    }
  });
}

function openDetail(index) {
  const project = state.data.contracts[Number(index)];
  if (!project) return;

  destroyDetailChart();
  state.detailProject = project;
  document.getElementById('detail-modal').hidden = false;
  renderDetailContents(project);
  document.getElementById('detail-close').focus();
}

function closeDetail() {
  destroyDetailChart();
  document.getElementById('detail-modal').hidden = true;
  state.detailProject = null;
}

async function copyDetailSummary() {
  const project = state.detailProject;
  if (!project) return;
  const t = I18N[state.lang];
  const summary = [
    `${t.copyBridgeName}: ${getField(project, 'bridge_name') || '—'}`,
    `${t.copyContractNo}: ${getField(project, 'contract_no') || '—'}`,
    `${t.copyBudgetHead}: ${getField(project, 'budget_head') || '—'}`,
    `${t.copyStatus}: ${getStatusLabel(project)}`,
    `${t.copyEstimated}: ${fmtCurrency(getField(project, 'estimated_cost_k'))}`,
    `${t.copyContractAmount}: ${fmtCurrency(getField(project, 'contract_amount_k'))}`,
    `${t.copyPaid}: ${fmtCurrency(getField(project, 'paid_amount_k'))}`,
    `${t.copyBudgetAmount}: ${fmtCurrency(getField(project, 'budget_2083_84_k'))}`,
    `${t.copyLiability}: ${fmtCurrency(getField(project, 'remaining_liability_k'))}`,
    `${t.copyCertifiedLiability}: ${fmtCurrency(getField(project, 'certified_bill_liability_k'))}`
  ].join('\n');

  const feedbackEl = document.getElementById('detail-copy-feedback');
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      throw new Error('Clipboard access is unavailable in this browser context.');
    }
    await navigator.clipboard.writeText(summary);
    feedbackEl.classList.remove('is-error');
    feedbackEl.textContent = `✓ ${t.copySuccess}`;
  } catch (error) {
    console.error('Unable to copy contract summary.', error);
    feedbackEl.classList.add('is-error');
    feedbackEl.textContent = t.copyError;
  }
}

function resetPages() {
  state.pages['33701122'] = 1;
  state.pages['33701132'] = 1;
}

function bindEvents() {
  document.getElementById('status-tiles').addEventListener('click', event => {
    const tile = event.target.closest('.status-tile[data-status]');
    if (!tile) return;
    const clicked = tile.dataset.status;
    state.status = state.status === clicked ? 'ALL' : clicked;
    resetPages();
    if (state.data) render();
  });
  document.getElementById('btn-clear-all-filters').addEventListener('click', () => {
    state.supervision = 'ALL';
    state.officeFilter = 'ALL';
    state.budgetHead = 'ALL';
    state.status = 'ALL';
    state.projectSearch = '';
    document.getElementById('project-search').value = '';
    resetPages();
    if (state.data) render();
  });
  document.getElementById('filter-supervision').addEventListener('change', event => {
    state.supervision = event.target.value;
    state.officeFilter = 'ALL';
    updateFilterActiveStates();
    resetPages();
    if (state.data) render();
  });
  document.getElementById('filter-budget-head').addEventListener('change', event => {
    state.budgetHead = event.target.value;
    updateFilterActiveStates();
    if (state.budgetHead !== 'ALL') state.activeTab = state.budgetHead;
    resetPages();
    if (state.data) render();
  });
  const statusSelect = document.getElementById('filter-status');
  if (statusSelect) {
    statusSelect.addEventListener('change', event => {
      state.status = event.target.value;
      updateFilterActiveStates();
      resetPages();
      if (state.data) render();
    });
  }
  getOfficeSelectEls().forEach(officeSelect => {
    officeSelect.addEventListener('change', event => {
      state.officeFilter = event.target.value;
      getOfficeSelectEls().forEach(other => {
        if (other !== officeSelect) other.value = state.officeFilter;
      });
      updateFilterActiveStates();
      resetPages();
      if (state.data) render();
    });
  });
  document.getElementById('project-search').addEventListener('input', event => {
    state.projectSearch = event.target.value;
    updateFilterActiveStates();
    resetPages();
    if (state.data) renderContractTables();
  });
  document.getElementById('btn-reset-table-filters').addEventListener('click', () => {
    state.officeFilter = 'ALL';
    state.status = 'ALL';
    state.projectSearch = '';
    document.getElementById('project-search').value = '';
    resetPages();
    if (state.data) {
      populateFilters();
      renderContractTables();
    } else {
      updateFilterActiveStates();
    }
  });
  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'ne' ? 'en' : 'ne';
    if (state.data) render();
    else renderLabelsWithoutData();
  });
  document.querySelectorAll('.tab-btn[data-tab]').forEach(button => {
    button.addEventListener('click', () => {
      state.activeTab = button.dataset.tab;
      populateOfficeFilter();
      updateFilterActiveStates();
      renderContractTables();
    });
  });
  ['pagination-22', 'pagination-32'].forEach(id => {
    document.getElementById(id).addEventListener('click', event => {
      const button = event.target.closest('button[data-page]');
      if (!button) return;
      const budgetHead = id === 'pagination-22' ? '33701122' : '33701132';
      state.pages[budgetHead] = Number(button.dataset.page);
      renderContractTables();
    });
  });
  ['head-22', 'head-32'].forEach(id => {
    document.getElementById(id).addEventListener('click', event => {
      const sortBtn = event.target.closest('button.th-sort-btn[data-sort]');
      if (!sortBtn) return;
      const key = sortBtn.dataset.sort;
      if (state.sort.key === key) {
        if (state.sort.dir === 'asc') state.sort.dir = 'desc';
        else {
          state.sort.key = null;
          state.sort.dir = 'asc';
        }
      } else {
        state.sort.key = key;
        state.sort.dir = 'asc';
      }
      resetPages();
      if (state.data) renderContractTables();
    });
  });
  document.getElementById('btn-export-csv').addEventListener('click', exportFilteredCsv);
  ['body-22', 'body-32'].forEach(id => {
    document.getElementById(id).addEventListener('click', event => {
      const row = event.target.closest('tr[data-idx]');
      if (row) openDetail(row.dataset.idx);
    });
  });
  document.getElementById('detail-copy').addEventListener('click', copyDetailSummary);
  document.getElementById('detail-close').addEventListener('click', closeDetail);
  document.getElementById('detail-modal').addEventListener('click', event => {
    if (event.target.id === 'detail-modal') closeDetail();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.getElementById('detail-modal').hidden) closeDetail();
  });
}

function renderLabelsWithoutData() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.getElementById('filter-cue').textContent = t.filterCue;
  document.getElementById('filter-supervision-label').textContent = t.supervisionLabel;
  const officeLabel = document.getElementById('filter-office-label');
  if (officeLabel) officeLabel.textContent = t.officeLabel;
  document.getElementById('filter-budget-head-label').textContent = t.budgetHeadLabel;
  document.getElementById('site-title').textContent = t.siteTitle;
  document.getElementById('site-subtitle').textContent = t.siteSubtitle;
  document.querySelectorAll('[data-nav="dashboard"]').forEach(el => {
    el.textContent = t.navDashboard;
  });
  document.querySelectorAll('[data-nav="contacts"]').forEach(el => {
    el.textContent = t.navContacts;
  });
  document.getElementById('lbl-updated').textContent = t.updated;
  document.getElementById('lbl-total-contracts').textContent = t.totalContracts;
  document.getElementById('lbl-total-amount').textContent = t.totalAmount;
  document.getElementById('lbl-total-paid').textContent = t.totalPaid;
  document.getElementById('lbl-remaining').textContent = t.remaining;
  document.getElementById('lbl-unit-1').textContent = t.unit;
  document.getElementById('lbl-util-title').textContent = t.utilTitle;
  document.getElementById('lbl-chart-status').textContent = t.chartStatus;
  document.getElementById('lbl-chart-compare').textContent = t.chartCompare;
  document.getElementById('lbl-projects-title').textContent = t.projectsTitle;
  renderContractTableHeaders();
  document.getElementById('detail-copy').textContent = t.copySummary;
  document.getElementById('lbl-detail-physical').textContent = t.detailPhysical;
  document.getElementById('lbl-detail-financial').textContent = t.detailFinancial;
  document.getElementById('lbl-detail-finance').textContent = t.detailFinance;
  document.getElementById('lang-toggle').textContent = t.toggle;
  document.getElementById('filter-supervision').setAttribute('aria-label', t.supervisionLabel);
  document.getElementById('filter-budget-head').setAttribute('aria-label', t.budgetHeadLabel);
  getOfficeSelectEls().forEach(officeSelect => {
    officeSelect.setAttribute('aria-label', t.officeLabel);
  });
  document.getElementById('btn-export-csv').textContent = t.exportCsv;
  document.getElementById('btn-reset-table-filters').textContent = t.resetFilters;
  document.getElementById('project-search').placeholder = t.searchProjects;
  document.getElementById('detail-close').setAttribute('aria-label', t.close);
  const statusTotalEl = document.getElementById('chart-status-total');
  if (statusTotalEl) {
    statusTotalEl.textContent = t.chartStatusTotal.replace('{count}', '0');
  }
  populateBudgetHeadFilter();
  populateOfficeFilter();
  updateFilterActiveStates();
}

async function init() {
  applyStatusPalette();
  bindEvents();

  try {
    const response = await fetch('./data/dashboard.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Dashboard data request failed: ${response.status} ${response.statusText}`);

    const data = await response.json();
    if (!data || !Array.isArray(data.contracts) || !Array.isArray(data.offices)) {
      throw new Error('Dashboard data has an invalid shape; expected contracts and offices arrays.');
    }

    state.data = data;
    document.getElementById('error-banner').hidden = true;
    render();
  } catch (error) {
    console.error('Unable to load dashboard data.', error);
    state.data = null;
    clearDashboard();
    const banner = document.getElementById('error-banner');
    banner.textContent = 'Unable to load dashboard data. / ड्यासबोर्डको तथ्याङ्क लोड गर्न सकिएन।';
    banner.hidden = false;
    renderLabelsWithoutData();
  }
}

init();