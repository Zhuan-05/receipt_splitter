(() => {
  'use strict';

  const STORAGE_KEY = 'zhuan_split_state_v1';

  const I18N = {
    en: {
      home_title: 'Split a bill',
      home_subtitle: 'See what everyone owes.',
      enter_manual: 'Enter items manually',
      setup_scan: 'Scan or paste receipt',
      join_shared: 'Join a shared bill',
      draft_label: 'Unfinished draft',
      resume: 'Resume',
      discard: 'Discard',
      nav_home: 'Home',
      nav_people: 'People',
      nav_history: 'History',
      nav_debts: 'Debts',
      people_title: 'People & Groups',
      saved_people: 'Saved people',
      group_templates: 'Group templates',
      search_people: 'Search saved people',
      no_people_title: 'No saved people yet',
      no_people_desc: 'Save friends and family to reuse in future bills.',
      add_from_recent: 'Add from recent',
      add_person: 'Add person',
      no_groups_title: 'No group templates yet',
      no_groups_desc: 'Create groups like Housemates or Lunch Squad to add everyone in one tap.',
      create_group: 'Create group',
      history_title: 'History',
      search_receipts: 'Search receipts',
      no_history_title: 'No receipt history',
      no_history_desc: 'Your saved receipts will appear here',
      debts_title: 'Debts',
      own_receipts: 'Own receipts',
      shared_receipts: 'Shared receipts',
      owed_to_you: 'Money owed to you',
      you_owe: 'Money you owe',
      total_outstanding: 'Total outstanding',
      not_submitted: 'Not submitted',
      awaiting_verification: 'Awaiting verification',
      shared_note: 'Shared bills imported via link or share code appear here.',
      outstanding_receipts: 'Outstanding receipts',
      to_collect: 'To collect',
      to_verify: 'To verify',
      nothing_collect: 'Nothing to collect',
      nothing_owe: 'Nothing owed',
      nothing_collect_desc: 'New outstanding balances will appear here.',
      add_saved_person: 'Add saved person',
      edit_saved_person: 'Edit person',
      name_label: 'Name',
      payment_note_label: 'Payment note (optional)',
      mark_favourite: 'Mark as favourite',
      delete: 'Delete',
      save_person: 'Save person',
      group_name_label: 'Group name',
      members_label: 'Members',
      add: 'Add',
      save_group: 'Save group',
      split_bill_title: 'Split a bill',
      edit_bill_title: 'Edit receipt',
      bill_title_label: 'Place / Title',
      bill_date_label: 'Date',
      paid_by_label: 'Paid by',
      currency_label: 'Currency',
      participants_label: 'People in this bill',
      add_person_placeholder: 'Add person...',
      items_label: 'Items',
      paste_items: 'Paste text',
      add_item: 'Add item',
      charges_label: 'Charges, tax & discount',
      service_charge: 'Service charge (%)',
      sst_tax: 'SST / Tax (%)',
      discount_amt: 'Discount amount',
      auto_rounding: '5-sen cash rounding (MY)',
      split_summary: 'Split summary',
      save_bill: 'Save receipt & track debts',
      copy_summary: 'Copy WhatsApp text',
      share_link: 'Share bill code',
      scan_sheet_title: 'Scan or paste receipt',
      upload_receipt_photo: 'Take photo or upload receipt',
      scan_key_hint: 'Add a Gemini API key in Settings for AI auto-extraction',
      scanning_receipt: 'Reading receipt...',
      or_paste_text: 'Or paste receipt lines',
      paste_hint: 'One item per line with price at the end. Supports optional quantity like "x2".',
      parse_and_split: 'Parse & split items',
      join_desc: 'Paste a shared bill link or code from a friend to import it into your Shared receipts.',
      import_bill: 'Import shared bill',
      settings_title: 'Settings',
      your_name: 'Your display name',
      your_payment_info: 'Your payment info (for reminders)',
      default_currency: 'Default currency',
      language_label: 'Language',
      gemini_key_label: 'Gemini API key (optional OCR)',
      gemini_key_hint: 'Stored only in your browser for reading receipt photos.',
      data_section: 'Data',
      load_demo: 'Load demo data',
      export_backup: 'Export backup',
      import_backup: 'Import backup',
      clear_all: 'Clear all data',
      save_settings: 'Save settings',
      share_bill_title: 'Share bill code',
      share_bill_desc: 'Send this link or code to your friends. They can paste it in "Join a shared bill".',
      copy_code: 'Copy share code',
    },
    zh: {
      home_title: '开始分账',
      home_subtitle: '清楚看每个人该付多少。',
      enter_manual: '手动输入项目',
      setup_scan: '扫描或粘贴收据',
      join_shared: '加入共享账单',
      draft_label: '未完成的草稿',
      resume: '继续',
      discard: '丢弃',
      nav_home: '首页',
      nav_people: '朋友',
      nav_history: '记录',
      nav_debts: '账款',
      people_title: '朋友与群组',
      saved_people: '已保存朋友',
      group_templates: '群组模板',
      search_people: '搜索朋友',
      no_people_title: '还没有保存朋友',
      no_people_desc: '保存常一起吃饭的朋友和家人，下次分账一键添加。',
      add_from_recent: '从最近账单添加',
      add_person: '添加朋友',
      no_groups_title: '还没有群组模板',
      no_groups_desc: '创建如室友、饭搭子等群组，分账时一键加入全员。',
      create_group: '创建群组',
      history_title: '账单记录',
      search_receipts: '搜索账单',
      no_history_title: '暂无账单记录',
      no_history_desc: '保存的账单会显示在这里',
      debts_title: '待结账款',
      own_receipts: '我的账单',
      shared_receipts: '共享账单',
      owed_to_you: '别人欠你的',
      you_owe: '你欠别人的',
      total_outstanding: '待结总额',
      not_submitted: '未付款',
      awaiting_verification: '待确认',
      shared_note: '通过链接或分享码导入的共享账单会显示在这里。',
      outstanding_receipts: '待结账单',
      to_collect: '待收款',
      to_verify: '待确认',
      nothing_collect: '目前没有待收款',
      nothing_owe: '目前没有欠款',
      nothing_collect_desc: '新的未结余额会显示在这里。',
      add_saved_person: '添加朋友',
      edit_saved_person: '编辑朋友',
      name_label: '名字',
      payment_note_label: '收款备注（可选）',
      mark_favourite: '设为常用',
      delete: '删除',
      save_person: '保存朋友',
      group_name_label: '群组名称',
      members_label: '成员',
      add: '添加',
      save_group: '保存群组',
      split_bill_title: '分账',
      edit_bill_title: '编辑账单',
      bill_title_label: '店名 / 标题',
      bill_date_label: '日期',
      paid_by_label: '谁先付的',
      currency_label: '币种',
      participants_label: '参与分账的人',
      add_person_placeholder: '添加名字...',
      items_label: '项目明细',
      paste_items: '粘贴文字',
      add_item: '添加项目',
      charges_label: '服务费、税与折扣',
      service_charge: '服务费 (%)',
      sst_tax: 'SST / 税 (%)',
      discount_amt: '折扣金额',
      auto_rounding: '5仙四舍五入 (MY)',
      split_summary: '分账汇总',
      save_bill: '保存并记录账款',
      copy_summary: '复制 WhatsApp 账单',
      share_link: '生成分享码',
      scan_sheet_title: '扫描或粘贴收据',
      upload_receipt_photo: '拍照或上传收据图片',
      scan_key_hint: '可在设置中填入 Gemini API Key 开启 AI 自动识别',
      scanning_receipt: '正在识别收据...',
      or_paste_text: '或直接粘贴收据内容',
      paste_hint: '每行一个项目，价格放在末尾，支持 x2 数量。',
      parse_and_split: '解析并开始分账',
      join_desc: '粘贴朋友发来的分享链接或代码，即可导入共享账单。',
      import_bill: '导入共享账单',
      settings_title: '设置',
      your_name: '你的名字',
      your_payment_info: '你的收款信息（用于提醒）',
      default_currency: '默认币种',
      language_label: '界面语言',
      gemini_key_label: 'Gemini API Key（可选图片识别）',
      gemini_key_hint: '仅保存在你的浏览器本地，用于识别收据照片。',
      data_section: '数据管理',
      load_demo: '加载示例数据',
      export_backup: '导出备份',
      import_backup: '导入备份',
      clear_all: '清空所有数据',
      save_settings: '保存设置',
      share_bill_title: '分享账单代码',
      share_bill_desc: '发给朋友，他们可在“加入共享账单”中粘贴导入。',
      copy_code: '复制分享码',
    }
  };

  const defaultState = () => ({
    settings: {
      myName: 'Zhuan',
      paymentInfo: '',
      currency: 'RM',
      lang: 'en',
      geminiKey: ''
    },
    people: [], // { id, name, note, fav }
    groups: [], // { id, name, members: [name] }
    receipts: [], // { id, title, date, currency, payer, participants, items, svcPct, taxPct, discount, rounding, scope: 'own'|'shared', statuses: { [name]: 'paid'|'pending'|'unpaid' }, createdAt }
    draft: null
  });

  let state = loadState();
  let ui = {
    tab: 'home',
    peopleTab: 'saved',
    peopleFilter: 'all',
    historyFilter: 'all',
    debtScope: 'own',
    debtDirection: 'owed', // 'owed' | 'owe'
    debtFilter: 'all',
    editingReceiptId: null,
    editingGroupMembers: [],
    splitter: null
  };

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        settings: { ...defaultState().settings, ...(parsed.settings || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage full — consider exporting backup.');
    }
  }

  function t(key) {
    const lang = state.settings.lang || 'en';
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function fmt(amount, currency) {
    const cur = currency || state.settings.currency || 'RM';
    const num = Number(amount) || 0;
    const sep = cur.length > 1 ? ' ' : '';
    return `${cur}${sep}${num.toFixed(2)}`;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initials(name) {
    const clean = (name || '?').trim();
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function round5Sen(amount) {
    return Math.round(amount * 20) / 20;
  }

  function calculateBill(bill) {
    const participants = Array.from(new Set(bill.participants || [])).filter(Boolean);
    const items = bill.items || [];
    const baseShares = {};
    participants.forEach((p) => (baseShares[p] = 0));

    let subtotal = 0;
    items.forEach((item) => {
      const qty = Math.max(0.01, parseFloat(item.qty) || 1);
      const price = Math.max(0, parseFloat(item.price) || 0);
      const lineTotal = qty * price;
      subtotal += lineTotal;

      const assignees = (item.assignees && item.assignees.length > 0)
        ? item.assignees.filter((a) => participants.includes(a))
        : participants;
      const target = assignees.length > 0 ? assignees : participants;
      if (target.length > 0) {
        const each = lineTotal / target.length;
        target.forEach((p) => {
          baseShares[p] = (baseShares[p] || 0) + each;
        });
      }
    });

    const discount = Math.max(0, Math.min(subtotal, parseFloat(bill.discount) || 0));
    const afterDiscount = Math.max(0, subtotal - discount);
    const svcPct = Math.max(0, parseFloat(bill.svcPct) || 0);
    const taxPct = Math.max(0, parseFloat(bill.taxPct) || 0);
    const svcAmt = afterDiscount * (svcPct / 100);
    const taxAmt = (afterDiscount + svcAmt) * (taxPct / 100);
    const rawGrand = afterDiscount + svcAmt + taxAmt;
    const grandTotal = bill.rounding ? round5Sen(rawGrand) : Math.round(rawGrand * 100) / 100;
    const roundingAdj = grandTotal - rawGrand;

    const factor = subtotal > 0 ? grandTotal / subtotal : 0;
    const shares = {};
    let allocated = 0;
    participants.forEach((p) => {
      const v = Math.round((baseShares[p] || 0) * factor * 100) / 100;
      shares[p] = v;
      allocated += v;
    });

    // Distribute any 1-cent rounding residual to the payer or first participant
    const diff = Math.round((grandTotal - allocated) * 100) / 100;
    if (Math.abs(diff) > 0 && participants.length > 0) {
      const target = participants.includes(bill.payer) ? bill.payer : participants[0];
      shares[target] = Math.round((shares[target] + diff) * 100) / 100;
    }

    return {
      subtotal,
      discount,
      svcAmt,
      taxAmt,
      roundingAdj,
      grandTotal,
      shares,
      baseShares
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    const myName = state.settings.myName || 'Zhuan';
    document.getElementById('brandTitle').textContent = `${myName} Split`;
    document.title = `${myName} Split — Receipt Splitter`;
    const scanHint = document.getElementById('scanApiStatus');
    if (scanHint) {
      scanHint.textContent = state.settings.geminiKey
        ? (state.settings.lang === 'zh' ? '已启用 Gemini AI 自动识别' : 'Gemini AI photo scanning ready')
        : t('scan_key_hint');
    }
  }

  // Sheets / Modals
  function openSheet(id) {
    document.getElementById('sheetBackdrop').classList.remove('hidden');
    document.querySelectorAll('.sheet').forEach((s) => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
  }

  function closeAllSheets() {
    document.getElementById('sheetBackdrop').classList.add('hidden');
    document.querySelectorAll('.sheet').forEach((s) => s.classList.add('hidden'));
  }

  // Navigation
  function switchTab(tab) {
    ui.tab = tab;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${tab}`).classList.add('active');
    document.querySelectorAll('.nav-item').forEach((n) => {
      const active = n.dataset.nav === tab;
      n.classList.toggle('active', active);
      n.setAttribute('aria-current', active ? 'page' : 'false');
    });
    renderCurrentTab();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderCurrentTab() {
    renderDraftBanner();
    if (ui.tab === 'people') renderPeople();
    if (ui.tab === 'history') renderHistory();
    if (ui.tab === 'debts') renderDebts();
  }

  function renderDraftBanner() {
    const banner = document.getElementById('draftBanner');
    if (!state.draft || !state.draft.items || state.draft.items.length === 0) {
      banner.classList.add('hidden');
      return;
    }
    banner.classList.remove('hidden');
    const calc = calculateBill(state.draft);
    const title = state.draft.title || (state.settings.lang === 'zh' ? '未命名账单' : 'Untitled');
    document.getElementById('draftMeta').textContent = `${title} · ${state.draft.items.length} items · ${fmt(calc.grandTotal, state.draft.currency)}`;
  }

  // PEOPLE & GROUPS
  function renderPeople() {
    const isSaved = ui.peopleTab === 'saved';
    document.querySelectorAll('[data-people-tab]').forEach((b) => {
      const active = b.dataset.peopleTab === ui.peopleTab;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.getElementById('peopleSavedPanel').classList.toggle('hidden', !isSaved);
    document.getElementById('peopleGroupsPanel').classList.toggle('hidden', isSaved);

    const q = (document.getElementById('peopleSearch').value || '').trim().toLowerCase();
    const favCount = state.people.filter((p) => p.fav).length;
    document.getElementById('chipPeopleAll').textContent = state.settings.lang === 'zh' ? `全部 (${state.people.length})` : `All (${state.people.length})`;
    document.getElementById('chipPeopleFav').textContent = state.settings.lang === 'zh' ? `常用 (${favCount})` : `Favourites (${favCount})`;

    document.querySelectorAll('[data-people-filter]').forEach((c) => {
      c.classList.toggle('active', c.dataset.peopleFilter === ui.peopleFilter);
    });

    const filtered = state.people
      .filter((p) => (ui.peopleFilter === 'fav' ? p.fav : true))
      .filter((p) => !q || p.name.toLowerCase().includes(q) || (p.note || '').toLowerCase().includes(q))
      .sort((a, b) => Number(b.fav) - Number(a.fav) || a.name.localeCompare(b.name));

    const list = document.getElementById('peopleList');
    const empty = document.getElementById('peopleEmpty');
    if (filtered.length === 0) {
      list.innerHTML = '';
      empty.classList.remove('hidden');
    } else {
      empty.classList.add('hidden');
      list.innerHTML = filtered.map((p) => `
        <div class="row-card" data-edit-person="${esc(p.id)}">
          <div class="row-card-left">
            <div class="avatar">${esc(initials(p.name))}</div>
            <div class="row-info">
              <div class="row-title">${esc(p.name)}</div>
              <div class="row-sub">${esc(p.note || (state.settings.lang === 'zh' ? '点击编辑' : 'Tap to edit'))}</div>
            </div>
          </div>
          <button type="button" class="star-btn ${p.fav ? 'active' : ''}" data-toggle-fav="${esc(p.id)}" aria-label="Toggle favourite">
            <svg viewBox="0 0 24 24" fill="${p.fav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </button>
        </div>
      `).join('');
    }

    // Groups
    const groupsList = document.getElementById('groupsList');
    const groupsEmpty = document.getElementById('groupsEmpty');
    if (state.groups.length === 0) {
      groupsList.innerHTML = '';
      groupsEmpty.classList.remove('hidden');
    } else {
      groupsEmpty.classList.add('hidden');
      groupsList.innerHTML = state.groups.map((g) => `
        <div class="row-card" data-edit-group="${esc(g.id)}">
          <div class="row-card-left">
            <div class="avatar">${esc(initials(g.name))}</div>
            <div class="row-info">
              <div class="row-title">${esc(g.name)}</div>
              <div class="row-sub">${esc(g.members.join(', '))}</div>
            </div>
          </div>
          <div class="row-right">
            <span class="status-badge">${g.members.length}</span>
          </div>
        </div>
      `).join('');
    }
  }

  function openPersonSheet(id) {
    const p = id ? state.people.find((x) => x.id === id) : null;
    document.getElementById('sheetPersonTitle').textContent = p ? t('edit_saved_person') : t('add_saved_person');
    document.getElementById('personEditId').value = p ? p.id : '';
    document.getElementById('personNameInput').value = p ? p.name : '';
    document.getElementById('personNoteInput').value = p ? (p.note || '') : '';
    document.getElementById('personFavInput').checked = p ? Boolean(p.fav) : false;
    document.getElementById('btnDeletePerson').classList.toggle('hidden', !p);
    openSheet('sheetPerson');
    setTimeout(() => document.getElementById('personNameInput').focus(), 120);
  }

  function openGroupSheet(id) {
    const g = id ? state.groups.find((x) => x.id === id) : null;
    document.getElementById('sheetGroupTitle').textContent = g ? g.name : t('create_group');
    document.getElementById('groupEditId').value = g ? g.id : '';
    document.getElementById('groupNameInput').value = g ? g.name : '';
    document.getElementById('btnDeleteGroup').classList.toggle('hidden', !g);
    ui.editingGroupMembers = g ? [...g.members] : [state.settings.myName || 'Zhuan'];
    renderGroupPicker();
    openSheet('sheetGroup');
  }

  function renderGroupPicker() {
    const allNames = Array.from(new Set([
      state.settings.myName || 'Zhuan',
      ...state.people.map((p) => p.name),
      ...ui.editingGroupMembers
    ]));
    const container = document.getElementById('groupPeoplePicker');
    container.innerHTML = allNames.map((name) => {
      const sel = ui.editingGroupMembers.includes(name);
      return `<button type="button" class="person-pill ${sel ? 'selected' : ''}" data-toggle-group-member="${esc(name)}">${esc(name)}</button>`;
    }).join('');
  }

  function addFromRecent() {
    const existing = new Set(state.people.map((p) => p.name.toLowerCase()));
    const myLower = (state.settings.myName || 'Zhuan').toLowerCase();
    const added = [];
    state.receipts.forEach((r) => {
      (r.participants || []).forEach((name) => {
        const lower = name.toLowerCase();
        if (lower !== myLower && !existing.has(lower)) {
          existing.add(lower);
          state.people.push({ id: uid(), name, note: '', fav: false });
          added.push(name);
        }
      });
    });
    if (added.length > 0) {
      saveState();
      renderPeople();
      showToast(state.settings.lang === 'zh' ? `已添加 ${added.length} 位朋友` : `Added ${added.length} from recent bills`);
    } else {
      showToast(state.settings.lang === 'zh' ? '没有新的最近联系人' : 'No new recent people found');
    }
  }

  // HISTORY
  function receiptStats(r) {
    const calc = calculateBill(r);
    const others = (r.participants || []).filter((p) => p !== r.payer);
    let paidCount = 0;
    let unpaidAmt = 0;
    let pendingAmt = 0;
    others.forEach((p) => {
      const st = (r.statuses && r.statuses[p]) || 'unpaid';
      const amt = calc.shares[p] || 0;
      if (st === 'paid') paidCount++;
      else if (st === 'pending') pendingAmt += amt;
      else unpaidAmt += amt;
    });
    const isSettled = others.length === 0 || (unpaidAmt < 0.01 && pendingAmt < 0.01);
    return { calc, others, paidCount, unpaidAmt, pendingAmt, isSettled };
  }

  function renderHistory() {
    const total = state.receipts.length;
    const controls = document.getElementById('historyControls');
    const empty = document.getElementById('historyEmpty');
    const list = document.getElementById('historyList');
    controls.classList.toggle('hidden', total === 0);

    const unpaidCount = state.receipts.filter((r) => !receiptStats(r).isSettled).length;
    const settledCount = total - unpaidCount;
    document.getElementById('chipHistAll').textContent = state.settings.lang === 'zh' ? `全部 (${total})` : `All (${total})`;
    document.getElementById('chipHistUnpaid').textContent = state.settings.lang === 'zh' ? `未结清 (${unpaidCount})` : `Unpaid (${unpaidCount})`;
    document.getElementById('chipHistSettled').textContent = state.settings.lang === 'zh' ? `已结清 (${settledCount})` : `Settled (${settledCount})`;
    document.querySelectorAll('[data-history-filter]').forEach((c) => {
      c.classList.toggle('active', c.dataset.historyFilter === ui.historyFilter);
    });

    const q = (document.getElementById('historySearch').value || '').trim().toLowerCase();
    const filtered = state.receipts
      .filter((r) => {
        const settled = receiptStats(r).isSettled;
        if (ui.historyFilter === 'unpaid') return !settled;
        if (ui.historyFilter === 'settled') return settled;
        return true;
      })
      .filter((r) => !q || (r.title || '').toLowerCase().includes(q) || (r.participants || []).some((p) => p.toLowerCase().includes(q)))
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || 0) - (a.createdAt || 0));

    if (filtered.length === 0) {
      list.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }

    empty.classList.add('hidden');
    list.innerHTML = filtered.map((r) => {
      const s = receiptStats(r);
      const pct = s.others.length === 0 ? 100 : Math.round((s.paidCount / s.others.length) * 100);
      const badgeClass = s.isSettled ? 'paid' : (s.pendingAmt > 0 ? 'pending' : 'unpaid');
      const badgeText = s.isSettled
        ? (state.settings.lang === 'zh' ? '已结清' : 'Settled')
        : (state.settings.lang === 'zh' ? `${s.paidCount}/${s.others.length} 已付` : `${s.paidCount}/${s.others.length} paid`);
      const scopeBadge = r.scope === 'shared' ? ` <span class="status-badge">Shared</span>` : '';
      return `
        <div class="row-card" data-open-receipt="${esc(r.id)}">
          <div class="row-info">
            <div class="row-title">${esc(r.title || 'Untitled receipt')}${scopeBadge}</div>
            <div class="row-sub">${esc(r.date || '')} · ${esc(r.payer)} paid · ${r.participants.length} ppl</div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="row-right">
            <div class="row-amount">${esc(fmt(s.calc.grandTotal, r.currency))}</div>
            <span class="status-badge ${badgeClass}">${badgeText}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  // DEBTS
  function renderDebts() {
    document.querySelectorAll('[data-debt-scope]').forEach((b) => {
      const active = b.dataset.debtScope === ui.debtScope;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    const isShared = ui.debtScope === 'shared';
    const isOwedToYou = ui.debtDirection === 'owed';
    const myName = state.settings.myName || 'Zhuan';

    document.getElementById('debtDirectionTitle').textContent = isOwedToYou ? t('owed_to_you') : t('you_owe');
    document.getElementById('debtSharedBreakdown').classList.toggle('hidden', !isShared);
    document.getElementById('debtSharedNote').classList.toggle('hidden', !isShared);
    document.getElementById('debtSharedFilters').classList.toggle('hidden', !isShared);

    let scoped = state.receipts.filter((r) => (isShared ? r.scope === 'shared' : r.scope !== 'shared'));
    let rows = [];
    let totalNotSubmitted = 0;
    let totalAwaiting = 0;

    scoped.forEach((r) => {
      const s = receiptStats(r);
      if (isOwedToYou) {
        if (r.payer !== myName && isShared === false) {
          // Own receipts created by user where user isn't payer don't count as owed to user
          return;
        }
        if (r.payer !== myName && isShared === true) return;
        if (s.unpaidAmt > 0.009 || s.pendingAmt > 0.009) {
          totalNotSubmitted += s.unpaidAmt;
          totalAwaiting += s.pendingAmt;
          rows.push({
            receipt: r,
            amount: s.unpaidAmt + s.pendingAmt,
            unpaidAmt: s.unpaidAmt,
            pendingAmt: s.pendingAmt,
            subtitle: s.others.filter((p) => (r.statuses?.[p] || 'unpaid') !== 'paid').join(', ')
          });
        }
      } else {
        if (r.payer === myName) return;
        const myShare = s.calc.shares[myName] || 0;
        const st = (r.statuses && r.statuses[myName]) || 'unpaid';
        if (myShare > 0.009 && st !== 'paid') {
          if (st === 'pending') totalAwaiting += myShare;
          else totalNotSubmitted += myShare;
          rows.push({
            receipt: r,
            amount: myShare,
            unpaidAmt: st === 'unpaid' ? myShare : 0,
            pendingAmt: st === 'pending' ? myShare : 0,
            subtitle: state.settings.lang === 'zh' ? `付给 ${r.payer}` : `Pay ${r.payer}`
          });
        }
      }
    });

    const grandOutstanding = totalNotSubmitted + totalAwaiting;
    document.getElementById('debtTotalAmount').textContent = fmt(grandOutstanding);
    document.getElementById('debtNotSubmitted').textContent = fmt(totalNotSubmitted);
    document.getElementById('debtAwaiting').textContent = fmt(totalAwaiting);

    if (isShared) {
      document.getElementById('debtSummarySub').textContent = state.settings.lang === 'zh'
        ? '待确认付款在核实前仍计入总额。'
        : 'Pending payments are included until verified.';
    } else {
      const noun = rows.length === 1 ? 'receipt' : 'receipts';
      document.getElementById('debtSummarySub').textContent = state.settings.lang === 'zh'
        ? `${rows.length} 张账单需要手动结算。`
        : `${rows.length} ${noun} to ${isOwedToYou ? 'collect' : 'pay'} manually.`;
    }

    document.getElementById('chipDebtAll').textContent = state.settings.lang === 'zh' ? `全部 (${rows.length})` : `All (${rows.length})`;
    document.querySelectorAll('[data-debt-filter]').forEach((c) => {
      c.classList.toggle('active', c.dataset.debtFilter === ui.debtFilter);
    });

    let displayRows = rows;
    if (isShared && ui.debtFilter === 'collect') {
      displayRows = rows.filter((x) => x.unpaidAmt > 0.009);
    } else if (isShared && ui.debtFilter === 'verify') {
      displayRows = rows.filter((x) => x.pendingAmt > 0.009);
    }

    const rNoun = displayRows.length === 1 ? 'receipt' : 'receipts';
    document.getElementById('debtReceiptCount').textContent = state.settings.lang === 'zh'
      ? `${displayRows.length} 张账单`
      : `${displayRows.length} ${rNoun}`;

    const list = document.getElementById('debtsList');
    const empty = document.getElementById('debtsEmpty');
    document.getElementById('debtsEmptyTitle').textContent = isOwedToYou ? t('nothing_collect') : t('nothing_owe');

    if (displayRows.length === 0) {
      list.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }

    empty.classList.add('hidden');
    list.innerHTML = displayRows.map((row) => {
      const r = row.receipt;
      const isAmber = row.pendingAmt > 0.009;
      const badge = isAmber
        ? `<span class="status-badge pending">${state.settings.lang === 'zh' ? '待确认' : 'To verify'}</span>`
        : `<span class="status-badge unpaid">${state.settings.lang === 'zh' ? '未付' : 'Unpaid'}</span>`;
      return `
        <div class="row-card" data-open-receipt="${esc(r.id)}">
          <div class="row-info">
            <div class="row-title">${esc(r.title || 'Untitled receipt')}</div>
            <div class="row-sub">${esc(r.date || '')} · ${esc(row.subtitle)}</div>
          </div>
          <div class="row-right">
            <div class="row-amount ${isAmber ? 'amber' : ''}">${esc(fmt(row.amount, r.currency))}</div>
            ${badge}
          </div>
        </div>
      `;
    }).join('');
  }

  // BILL SPLITTER
  function createEmptyBill(prefillItems) {
    const myName = state.settings.myName || 'Zhuan';
    return {
      title: '',
      date: todayISO(),
      currency: state.settings.currency || 'RM',
      payer: myName,
      participants: [myName],
      items: prefillItems && prefillItems.length > 0
        ? prefillItems
        : [{ id: uid(), name: '', qty: 1, price: '', assignees: [] }],
      svcPct: 0,
      taxPct: 0,
      discount: 0,
      rounding: false,
      scope: 'own'
    };
  }

  function openSplitter(billData, editId = null) {
    ui.editingReceiptId = editId;
    ui.splitter = billData ? JSON.parse(JSON.stringify(billData)) : createEmptyBill();
    if (!editId) state.draft = ui.splitter;
    document.getElementById('sheetSplitterTitle').textContent = editId ? t('edit_bill_title') : t('split_bill_title');
    document.getElementById('billTitleInput').value = ui.splitter.title || '';
    document.getElementById('billDateInput').value = ui.splitter.date || todayISO();
    document.getElementById('billCurrencySelect').value = ui.splitter.currency || state.settings.currency || 'RM';
    document.getElementById('billSvcInput').value = ui.splitter.svcPct || 0;
    document.getElementById('billTaxInput').value = ui.splitter.taxPct || 0;
    document.getElementById('billDiscountInput').value = ui.splitter.discount || 0;
    document.getElementById('billRoundingInput').checked = Boolean(ui.splitter.rounding);
    renderSplitter();
    openSheet('sheetSplitter');
  }

  function persistDraft() {
    if (!ui.editingReceiptId && ui.splitter) {
      state.draft = ui.splitter;
      saveState();
      renderDraftBanner();
    }
  }

  function renderSplitter() {
    const b = ui.splitter;
    if (!b) return;

    // Payer select
    const payerSelect = document.getElementById('billPayerSelect');
    if (!b.participants.includes(b.payer) && b.participants.length > 0) {
      b.payer = b.participants[0];
    }
    payerSelect.innerHTML = b.participants.map((p) => `<option value="${esc(p)}" ${p === b.payer ? 'selected' : ''}>${esc(p)}</option>`).join('');

    // Participants pills (show current + saved people quick add)
    document.getElementById('billPeopleCount').textContent = b.participants.length;
    const savedNames = state.people.map((p) => p.name);
    const pool = Array.from(new Set([...b.participants, ...savedNames]));
    document.getElementById('billPeopleList').innerHTML = pool.map((name) => {
      const inBill = b.participants.includes(name);
      return `<button type="button" class="person-pill ${inBill ? 'selected' : ''}" data-bill-toggle-person="${esc(name)}">${esc(name)}${inBill && b.participants.length > 1 ? '<span class="pill-remove">×</span>' : ''}</button>`;
    }).join('');

    // Group templates quick add
    const gRow = document.getElementById('billGroupTemplatesRow');
    gRow.innerHTML = state.groups.map((g) => `<button type="button" class="group-chip" data-bill-apply-group="${esc(g.id)}">+ ${esc(g.name)}</button>`).join('');

    // Items
    document.getElementById('billItemsList').innerHTML = b.items.map((item) => {
      const everyone = !item.assignees || item.assignees.length === 0;
      return `
        <div class="item-card" data-item-id="${esc(item.id)}">
          <div class="item-top">
            <input type="text" class="input" data-item-field="name" placeholder="Item name" value="${esc(item.name)}" />
            <input type="number" class="input" data-item-field="qty" min="1" step="1" title="Qty" value="${esc(item.qty || 1)}" />
            <input type="number" class="input" data-item-field="price" min="0" step="0.01" placeholder="0.00" value="${esc(item.price)}" />
            <button type="button" class="item-remove-btn" data-remove-item="${esc(item.id)}" aria-label="Remove item">×</button>
          </div>
          <div class="item-assignees">
            <button type="button" class="assign-pill everyone ${everyone ? 'active' : ''}" data-assign-everyone="${esc(item.id)}">${state.settings.lang === 'zh' ? '所有人' : 'Everyone'}</button>
            ${b.participants.map((p) => {
              const active = !everyone && item.assignees.includes(p);
              return `<button type="button" class="assign-pill ${active ? 'active' : ''}" data-assign-person="${esc(p)}" data-assign-item="${esc(item.id)}">${esc(p)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    renderSplitterSummary();
  }

  function renderSplitterSummary() {
    const b = ui.splitter;
    if (!b) return;
    const calc = calculateBill(b);
    document.getElementById('billGrandTotal').textContent = fmt(calc.grandTotal, b.currency);

    const metaParts = [`Subtotal ${fmt(calc.subtotal, b.currency)}`];
    if (calc.discount > 0) metaParts.push(`-${fmt(calc.discount, b.currency)}`);
    if (calc.svcAmt > 0) metaParts.push(`Svc ${fmt(calc.svcAmt, b.currency)}`);
    if (calc.taxAmt > 0) metaParts.push(`Tax ${fmt(calc.taxAmt, b.currency)}`);
    if (Math.abs(calc.roundingAdj) > 0.001) metaParts.push(`Round ${calc.roundingAdj > 0 ? '+' : ''}${calc.roundingAdj.toFixed(2)}`);
    document.getElementById('billTotalsMeta').textContent = metaParts.join(' · ');

    document.getElementById('billPerPersonList').innerHTML = b.participants.map((p) => {
      const isPayer = p === b.payer;
      return `
        <div class="person-share-row">
          <div class="name-wrap">
            <div class="avatar small">${esc(initials(p))}</div>
            <span>${esc(p)} ${isPayer ? `<span class="status-badge paid">${state.settings.lang === 'zh' ? '付款人' : 'Payer'}</span>` : ''}</span>
          </div>
          <span class="amt">${esc(fmt(calc.shares[p] || 0, b.currency))}</span>
        </div>
      `;
    }).join('');
  }

  function formatWhatsAppText(bill) {
    const calc = calculateBill(bill);
    const lines = [];
    lines.push(`*${bill.title || 'Receipt Split'}* (${bill.date || todayISO()})`);
    lines.push(`Total: *${fmt(calc.grandTotal, bill.currency)}* · Paid by ${bill.payer}`);
    lines.push('');
    bill.participants.forEach((p) => {
      const tag = p === bill.payer ? ' (paid)' : '';
      lines.push(`• ${p}: ${fmt(calc.shares[p] || 0, bill.currency)}${tag}`);
    });
    if (bill.svcPct > 0 || bill.taxPct > 0 || bill.discount > 0) {
      lines.push('');
      const extras = [];
      if (bill.discount > 0) extras.push(`Disc -${fmt(bill.discount, bill.currency)}`);
      if (bill.svcPct > 0) extras.push(`Svc ${bill.svcPct}%`);
      if (bill.taxPct > 0) extras.push(`Tax ${bill.taxPct}%`);
      lines.push(`_${extras.join(' | ')}_`);
    }
    if (state.settings.paymentInfo) {
      lines.push('');
      lines.push(`Pay to: ${state.settings.paymentInfo}`);
    }
    lines.push(`— Split with ${state.settings.myName || 'Zhuan'} Split`);
    return lines.join('\n');
  }

  function encodeShareBill(bill) {
    const payload = {
      v: 1,
      title: bill.title || 'Shared Bill',
      date: bill.date || todayISO(),
      currency: bill.currency || 'RM',
      payer: bill.payer,
      participants: bill.participants,
      items: bill.items,
      svcPct: bill.svcPct || 0,
      taxPct: bill.taxPct || 0,
      discount: bill.discount || 0,
      rounding: Boolean(bill.rounding)
    };
    const json = JSON.stringify(payload);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    return `#bill=${b64}`;
  }

  function decodeShareBill(raw) {
    const cleaned = (raw || '').trim();
    const match = cleaned.match(/#bill=([A-Za-z0-9+/=]+)/);
    const b64 = match ? match[1] : cleaned;
    const json = decodeURIComponent(escape(atob(b64)));
    const parsed = JSON.parse(json);
    if (!parsed || !Array.isArray(parsed.participants) || !Array.isArray(parsed.items)) {
      throw new Error('Invalid format');
    }
    return parsed;
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || 'Copied!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(successMsg || 'Copied!');
    }
  }

  function saveCurrentBill() {
    const b = ui.splitter;
    if (!b) return;
    const cleanItems = b.items.filter((i) => (i.name || '').trim() || (parseFloat(i.price) || 0) > 0);
    if (cleanItems.length === 0) {
      showToast(state.settings.lang === 'zh' ? '请至少添加一项' : 'Please add at least one item');
      return;
    }

    const receipt = {
      id: ui.editingReceiptId || uid(),
      title: (b.title || '').trim() || (state.settings.lang === 'zh' ? '未命名账单' : 'Untitled receipt'),
      date: b.date || todayISO(),
      currency: b.currency || state.settings.currency || 'RM',
      payer: b.payer,
      participants: [...b.participants],
      items: cleanItems.map((i) => ({
        id: i.id || uid(),
        name: (i.name || '').trim() || 'Item',
        qty: Math.max(1, parseFloat(i.qty) || 1),
        price: Math.max(0, parseFloat(i.price) || 0),
        assignees: Array.isArray(i.assignees) ? [...i.assignees] : []
      })),
      svcPct: Math.max(0, parseFloat(b.svcPct) || 0),
      taxPct: Math.max(0, parseFloat(b.taxPct) || 0),
      discount: Math.max(0, parseFloat(b.discount) || 0),
      rounding: Boolean(b.rounding),
      scope: b.scope || 'own',
      statuses: {},
      createdAt: Date.now()
    };

    const existing = ui.editingReceiptId ? state.receipts.find((r) => r.id === ui.editingReceiptId) : null;
    receipt.participants.forEach((p) => {
      if (p === receipt.payer) receipt.statuses[p] = 'paid';
      else receipt.statuses[p] = (existing && existing.statuses && existing.statuses[p]) || 'unpaid';
    });

    if (existing) {
      const idx = state.receipts.findIndex((r) => r.id === existing.id);
      state.receipts[idx] = receipt;
    } else {
      state.receipts.unshift(receipt);
      state.draft = null;
    }

    saveState();
    closeAllSheets();
    switchTab('history');
    showToast(state.settings.lang === 'zh' ? '账单已保存！' : 'Receipt saved!');
  }

  // RECEIPT DETAIL
  function openReceiptDetail(id) {
    const r = state.receipts.find((x) => x.id === id);
    if (!r) return;
    const calc = calculateBill(r);
    document.getElementById('detailTitle').textContent = r.title || 'Receipt';
    document.getElementById('detailSub').textContent = `${r.date} · ${r.payer} paid · ${fmt(calc.grandTotal, r.currency)}`;

    const body = document.getElementById('detailBody');
    body.innerHTML = `
      <div class="card-block">
        <div class="block-header">
          <h4 class="block-title">${state.settings.lang === 'zh' ? '各人应付' : 'Who owes what'}</h4>
          <span class="grand-total">${esc(fmt(calc.grandTotal, r.currency))}</span>
        </div>
        ${r.participants.map((p) => {
          const st = p === r.payer ? 'paid' : ((r.statuses && r.statuses[p]) || 'unpaid');
          const label = st === 'paid'
            ? (state.settings.lang === 'zh' ? '已付' : 'Paid')
            : st === 'pending'
              ? (state.settings.lang === 'zh' ? '待确认' : 'Pending')
              : (state.settings.lang === 'zh' ? '未付' : 'Unpaid');
          return `
            <div class="detail-share-card">
              <div class="row-card-left">
                <div class="avatar small">${esc(initials(p))}</div>
                <div class="row-info">
                  <div class="row-title">${esc(p)}${p === r.payer ? ` (${state.settings.lang === 'zh' ? '付款人' : 'Payer'})` : ''}</div>
                  <div class="row-sub">${esc(fmt(calc.shares[p] || 0, r.currency))}</div>
                </div>
              </div>
              ${p === r.payer
                ? `<span class="status-badge paid">${label}</span>`
                : `<button type="button" class="status-badge ${st}" style="cursor:pointer;" data-cycle-status="${esc(r.id)}" data-status-person="${esc(p)}">${label} ↻</button>`}
            </div>
          `;
        }).join('')}
        <p class="hint-text">${state.settings.lang === 'zh' ? '点击状态标签可切换：未付 → 待确认 → 已付' : 'Tap status badge to cycle: Unpaid → Pending → Paid'}</p>
      </div>

      <div class="card-block">
        <h4 class="block-title mb-10">${state.settings.lang === 'zh' ? '项目明细' : 'Items'}</h4>
        ${r.items.map((item) => {
          const line = (parseFloat(item.qty) || 1) * (parseFloat(item.price) || 0);
          const who = item.assignees && item.assignees.length > 0 ? item.assignees.join(', ') : (state.settings.lang === 'zh' ? '所有人' : 'Everyone');
          return `
            <div class="detail-item-row">
              <div>
                <div>${esc(item.name)}${item.qty > 1 ? ` ×${item.qty}` : ''}</div>
                <div class="detail-item-meta">${esc(who)}</div>
              </div>
              <div>${esc(fmt(line, r.currency))}</div>
            </div>
          `;
        }).join('')}
        ${(r.discount > 0 || r.svcPct > 0 || r.taxPct > 0) ? `
          <div class="totals-meta mt-8" style="border-bottom:none;margin-bottom:0;padding-bottom:0;">
            ${r.discount > 0 ? `Disc -${fmt(r.discount, r.currency)} · ` : ''}
            ${r.svcPct > 0 ? `Svc ${r.svcPct}% (${fmt(calc.svcAmt, r.currency)}) · ` : ''}
            ${r.taxPct > 0 ? `Tax ${r.taxPct}% (${fmt(calc.taxAmt, r.currency)})` : ''}
          </div>
        ` : ''}
      </div>

      <div class="sheet-footer stacked">
        <button type="button" class="btn btn-primary btn-lg btn-block" id="btnDetailCopy">${t('copy_summary')}</button>
        <div class="form-grid-2">
          <button type="button" class="btn btn-secondary" id="btnDetailShare">${t('share_link')}</button>
          <button type="button" class="btn btn-secondary" id="btnDetailEdit">${state.settings.lang === 'zh' ? '编辑' : 'Edit'}</button>
        </div>
        <button type="button" class="btn btn-danger btn-block" id="btnDetailDelete">${t('delete')}</button>
      </div>
    `;

    document.getElementById('btnDetailCopy').onclick = () => copyText(formatWhatsAppText(r), state.settings.lang === 'zh' ? '已复制账单摘要！' : 'WhatsApp summary copied!');
    document.getElementById('btnDetailShare').onclick = () => {
      document.getElementById('shareCodeOutput').value = `${location.origin}${location.pathname}${encodeShareBill(r)}`;
      openSheet('sheetShareCode');
    };
    document.getElementById('btnDetailEdit').onclick = () => openSplitter(r, r.id);
    document.getElementById('btnDetailDelete').onclick = () => {
      if (!confirm(state.settings.lang === 'zh' ? '确定删除这张账单？' : 'Delete this receipt?')) return;
      state.receipts = state.receipts.filter((x) => x.id !== r.id);
      saveState();
      closeAllSheets();
      renderCurrentTab();
      showToast(state.settings.lang === 'zh' ? '已删除' : 'Receipt deleted');
    };

    openSheet('sheetDetail');
  }

  // TEXT PARSER (OFFLINE)
  function parseReceiptLines(text) {
    const lines = (text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const items = [];
    lines.forEach((line) => {
      // Remove currency markers
      const cleaned = line.replace(/\b(RM|MYR|SGD|USD|S\$|US\$)\s*/gi, '');
      const priceMatch = cleaned.match(/(\d+(?:[.,]\d{1,2})?)\s*$/);
      if (!priceMatch) return;
      const rawPrice = parseFloat(priceMatch[1].replace(',', '.'));
      if (isNaN(rawPrice) || rawPrice <= 0) return;

      let namePart = cleaned.slice(0, priceMatch.index).trim();
      let qty = 1;
      const qtyEnd = namePart.match(/\s+[xX×](\d+)$/);
      const qtyStart = namePart.match(/^(\d+)\s*[xX×]\s+/);
      if (qtyEnd) {
        qty = Math.max(1, parseInt(qtyEnd[1], 10));
        namePart = namePart.slice(0, qtyEnd.index).trim();
      } else if (qtyStart) {
        qty = Math.max(1, parseInt(qtyStart[1], 10));
        namePart = namePart.slice(qtyStart[0].length).trim();
      }

      // If user wrote "Teh Tarik x2 6.00", treat 6.00 as line total -> unit price 3.00
      const unitPrice = qty > 1 ? Math.round((rawPrice / qty) * 100) / 100 : rawPrice;
      items.push({
        id: uid(),
        name: namePart || 'Item',
        qty,
        price: unitPrice,
        assignees: []
      });
    });
    return items;
  }

  // OPTIONAL GEMINI OCR
  async function scanImageWithGemini(file) {
    const key = (state.settings.geminiKey || '').trim();
    if (!key) {
      showToast(state.settings.lang === 'zh' ? '请先在设置中填写 Gemini API Key' : 'Add a Gemini API key in Settings first');
      return;
    }
    const loader = document.getElementById('scanLoading');
    loader.classList.remove('hidden');
    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: 'Extract receipt items as JSON only: {"title":"store name","svcPct":0,"taxPct":0,"discount":0,"items":[{"name":"item name","qty":1,"price":10.50}]}. price is unit price.' },
              { inline_data: { mime_type: file.type || 'image/jpeg', data: base64 } }
            ]
          }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });
      if (!res.ok) throw new Error(`API ${res.status}`);
      const data = await res.json();
      const rawJson = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(rawJson);
      const bill = createEmptyBill((parsed.items || []).map((i) => ({
        id: uid(),
        name: i.name || 'Item',
        qty: Math.max(1, Number(i.qty) || 1),
        price: Math.max(0, Number(i.price) || 0),
        assignees: []
      })));
      if (parsed.title) bill.title = parsed.title;
      if (parsed.svcPct) bill.svcPct = Number(parsed.svcPct);
      if (parsed.taxPct) bill.taxPct = Number(parsed.taxPct);
      if (parsed.discount) bill.discount = Number(parsed.discount);
      openSplitter(bill, null);
      showToast(state.settings.lang === 'zh' ? '收据识别成功！' : 'Receipt scanned!');
    } catch (err) {
      console.error(err);
      showToast(state.settings.lang === 'zh' ? '识别失败，请检查 Key 或改用粘贴' : 'Scan failed — check key or paste text');
    } finally {
      loader.classList.add('hidden');
    }
  }

  function loadDemoData() {
    const me = state.settings.myName || 'Zhuan';
    state.people = [
      { id: uid(), name: 'Wei Ming', note: 'TNG 012-3456789', fav: true },
      { id: uid(), name: 'Aina', note: 'DuitNow Maybank', fav: true },
      { id: uid(), name: 'Jason', note: '', fav: false },
      { id: uid(), name: 'Mei Ling', note: '', fav: false }
    ];
    state.groups = [
      { id: uid(), name: 'Mamak Crew', members: [me, 'Wei Ming', 'Aina', 'Jason'] }
    ];
    state.receipts = [
      {
        id: uid(),
        title: 'Mamak Supper @ Bangsar',
        date: todayISO(),
        currency: 'RM',
        payer: me,
        participants: [me, 'Wei Ming', 'Aina', 'Jason'],
        items: [
          { id: uid(), name: 'Maggi Goreng', qty: 2, price: 9.5, assignees: [me, 'Wei Ming'] },
          { id: uid(), name: 'Nasi Lemak Ayam', qty: 1, price: 14.0, assignees: ['Aina'] },
          { id: uid(), name: 'Roti Tisu', qty: 1, price: 8.0, assignees: [] },
          { id: uid(), name: 'Teh Tarik', qty: 3, price: 3.5, assignees: [me, 'Wei Ming', 'Jason'] }
        ],
        svcPct: 0,
        taxPct: 6,
        discount: 0,
        rounding: true,
        scope: 'own',
        statuses: { [me]: 'paid', 'Wei Ming': 'paid', 'Aina': 'unpaid', 'Jason': 'unpaid' },
        createdAt: Date.now() - 3600000
      },
      {
        id: uid(),
        title: 'Haidilao Hotpot Night',
        date: todayISO(),
        currency: 'RM',
        payer: me,
        participants: [me, 'Wei Ming', 'Mei Ling'],
        items: [
          { id: uid(), name: 'Soup Base (Dual)', qty: 1, price: 58.0, assignees: [] },
          { id: uid(), name: 'Beef & Pork Platter', qty: 2, price: 42.0, assignees: [] },
          { id: uid(), name: 'Condiment Bar', qty: 3, price: 12.0, assignees: [] }
        ],
        svcPct: 10,
        taxPct: 6,
        discount: 20,
        rounding: false,
        scope: 'shared',
        statuses: { [me]: 'paid', 'Wei Ming': 'pending', 'Mei Ling': 'unpaid' },
        createdAt: Date.now()
      }
    ];
    saveState();
    closeAllSheets();
    renderCurrentTab();
    showToast(state.settings.lang === 'zh' ? '已加载示例数据！' : 'Demo data loaded!');
  }

  // EVENT WIRING
  function bindEvents() {
    // Bottom nav
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.nav));
    });

    // Close sheets
    document.getElementById('sheetBackdrop').addEventListener('click', closeAllSheets);
    document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
      btn.addEventListener('click', closeAllSheets);
    });

    // Home actions
    document.getElementById('btnStartManual').addEventListener('click', () => openSplitter(null, null));
    document.getElementById('btnResumeDraft').addEventListener('click', () => openSplitter(state.draft, null));
    document.getElementById('btnDiscardDraft').addEventListener('click', () => {
      state.draft = null;
      saveState();
      renderDraftBanner();
    });
    document.getElementById('btnOpenScan').addEventListener('click', () => openSheet('sheetScan'));
    document.getElementById('btnOpenJoin').addEventListener('click', () => openSheet('sheetJoin'));
    document.getElementById('btnOpenSettings').addEventListener('click', () => {
      document.getElementById('settingName').value = state.settings.myName || 'Zhuan';
      document.getElementById('settingPayment').value = state.settings.paymentInfo || '';
      document.getElementById('settingCurrency').value = state.settings.currency || 'RM';
      document.getElementById('settingLang').value = state.settings.lang || 'en';
      document.getElementById('settingGeminiKey').value = state.settings.geminiKey || '';
      openSheet('sheetSettings');
    });

    // People tab
    document.querySelectorAll('[data-people-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.peopleTab = btn.dataset.peopleTab;
        renderPeople();
      });
    });
    document.querySelectorAll('[data-people-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        ui.peopleFilter = chip.dataset.peopleFilter;
        renderPeople();
      });
    });
    document.getElementById('peopleSearch').addEventListener('input', renderPeople);
    document.getElementById('btnAddPerson').addEventListener('click', () => openPersonSheet(null));
    document.getElementById('btnAddFromRecent').addEventListener('click', addFromRecent);
    document.getElementById('btnAddGroup').addEventListener('click', () => openGroupSheet(null));

    document.getElementById('peopleList').addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-toggle-fav]');
      if (favBtn) {
        e.stopPropagation();
        const p = state.people.find((x) => x.id === favBtn.dataset.toggleFav);
        if (p) {
          p.fav = !p.fav;
          saveState();
          renderPeople();
        }
        return;
      }
      const card = e.target.closest('[data-edit-person]');
      if (card) openPersonSheet(card.dataset.editPerson);
    });

    document.getElementById('groupsList').addEventListener('click', (e) => {
      const card = e.target.closest('[data-edit-group]');
      if (card) openGroupSheet(card.dataset.editGroup);
    });

    // Person form
    document.getElementById('formPerson').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('personEditId').value;
      const name = document.getElementById('personNameInput').value.trim();
      const note = document.getElementById('personNoteInput').value.trim();
      const fav = document.getElementById('personFavInput').checked;
      if (!name) return;
      if (id) {
        const p = state.people.find((x) => x.id === id);
        if (p) Object.assign(p, { name, note, fav });
      } else {
        state.people.push({ id: uid(), name, note, fav });
      }
      saveState();
      closeAllSheets();
      renderPeople();
      showToast(state.settings.lang === 'zh' ? '已保存朋友' : 'Person saved');
    });
    document.getElementById('btnDeletePerson').addEventListener('click', () => {
      const id = document.getElementById('personEditId').value;
      state.people = state.people.filter((x) => x.id !== id);
      saveState();
      closeAllSheets();
      renderPeople();
    });

    // Group form
    document.getElementById('groupPeoplePicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-group-member]');
      if (!btn) return;
      const name = btn.dataset.toggleGroupMember;
      if (ui.editingGroupMembers.includes(name)) {
        ui.editingGroupMembers = ui.editingGroupMembers.filter((m) => m !== name);
      } else {
        ui.editingGroupMembers.push(name);
      }
      renderGroupPicker();
    });
    document.getElementById('btnAddGroupQuickMember').addEventListener('click', () => {
      const inp = document.getElementById('groupQuickMember');
      const name = inp.value.trim();
      if (!name) return;
      if (!ui.editingGroupMembers.includes(name)) ui.editingGroupMembers.push(name);
      inp.value = '';
      renderGroupPicker();
    });
    document.getElementById('formGroup').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('groupEditId').value;
      const name = document.getElementById('groupNameInput').value.trim();
      if (!name || ui.editingGroupMembers.length === 0) {
        showToast(state.settings.lang === 'zh' ? '请输入名称并选择至少一位成员' : 'Enter a name and select at least 1 member');
        return;
      }
      if (id) {
        const g = state.groups.find((x) => x.id === id);
        if (g) Object.assign(g, { name, members: [...ui.editingGroupMembers] });
      } else {
        state.groups.push({ id: uid(), name, members: [...ui.editingGroupMembers] });
      }
      saveState();
      closeAllSheets();
      renderPeople();
      showToast(state.settings.lang === 'zh' ? '群组已保存' : 'Group saved');
    });
    document.getElementById('btnDeleteGroup').addEventListener('click', () => {
      const id = document.getElementById('groupEditId').value;
      state.groups = state.groups.filter((x) => x.id !== id);
      saveState();
      closeAllSheets();
      renderPeople();
    });

    // History events
    document.getElementById('historySearch').addEventListener('input', renderHistory);
    document.querySelectorAll('[data-history-filter]').forEach((c) => {
      c.addEventListener('click', () => {
        ui.historyFilter = c.dataset.historyFilter;
        renderHistory();
      });
    });
    document.getElementById('historyList').addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-receipt]');
      if (card) openReceiptDetail(card.dataset.openReceipt);
    });

    // Debts events
    document.querySelectorAll('[data-debt-scope]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.debtScope = b.dataset.debtScope;
        ui.debtFilter = 'all';
        renderDebts();
      });
    });
    document.getElementById('btnToggleDebtDirection').addEventListener('click', () => {
      ui.debtDirection = ui.debtDirection === 'owed' ? 'owe' : 'owed';
      renderDebts();
    });
    document.querySelectorAll('[data-debt-filter]').forEach((c) => {
      c.addEventListener('click', () => {
        ui.debtFilter = c.dataset.debtFilter;
        renderDebts();
      });
    });
    document.getElementById('debtsList').addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-receipt]');
      if (card) openReceiptDetail(card.dataset.openReceipt);
    });

    // Detail status cycling
    document.getElementById('detailBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cycle-status]');
      if (!btn) return;
      const r = state.receipts.find((x) => x.id === btn.dataset.cycleStatus);
      const person = btn.dataset.statusPerson;
      if (!r || !person) return;
      r.statuses = r.statuses || {};
      const cur = r.statuses[person] || 'unpaid';
      r.statuses[person] = cur === 'unpaid' ? 'pending' : (cur === 'pending' ? 'paid' : 'unpaid');
      saveState();
      openReceiptDetail(r.id);
      renderHistory();
      renderDebts();
    });

    // Splitter events
    document.getElementById('billTitleInput').addEventListener('input', (e) => { ui.splitter.title = e.target.value; persistDraft(); });
    document.getElementById('billDateInput').addEventListener('change', (e) => { ui.splitter.date = e.target.value; persistDraft(); });
    document.getElementById('billPayerSelect').addEventListener('change', (e) => { ui.splitter.payer = e.target.value; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billCurrencySelect').addEventListener('change', (e) => { ui.splitter.currency = e.target.value; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billSvcInput').addEventListener('input', (e) => { ui.splitter.svcPct = parseFloat(e.target.value) || 0; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billTaxInput').addEventListener('input', (e) => { ui.splitter.taxPct = parseFloat(e.target.value) || 0; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billDiscountInput').addEventListener('input', (e) => { ui.splitter.discount = parseFloat(e.target.value) || 0; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billRoundingInput').addEventListener('change', (e) => { ui.splitter.rounding = e.target.checked; renderSplitterSummary(); persistDraft(); });

    document.querySelectorAll('[data-set-svc]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.splitter.svcPct = parseFloat(b.dataset.setSvc);
        document.getElementById('billSvcInput').value = ui.splitter.svcPct;
        renderSplitterSummary();
        persistDraft();
      });
    });
    document.querySelectorAll('[data-set-tax]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.splitter.taxPct = parseFloat(b.dataset.setTax);
        document.getElementById('billTaxInput').value = ui.splitter.taxPct;
        renderSplitterSummary();
        persistDraft();
      });
    });

    document.getElementById('billPeopleList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bill-toggle-person]');
      if (!btn) return;
      const name = btn.dataset.billTogglePerson;
      if (ui.splitter.participants.includes(name)) {
        if (ui.splitter.participants.length <= 1) return;
        ui.splitter.participants = ui.splitter.participants.filter((p) => p !== name);
        ui.splitter.items.forEach((i) => {
          if (i.assignees) i.assignees = i.assignees.filter((a) => a !== name);
        });
      } else {
        ui.splitter.participants.push(name);
      }
      renderSplitter();
      persistDraft();
    });

    document.getElementById('billGroupTemplatesRow').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bill-apply-group]');
      if (!btn) return;
      const g = state.groups.find((x) => x.id === btn.dataset.billApplyGroup);
      if (!g) return;
      g.members.forEach((m) => {
        if (!ui.splitter.participants.includes(m)) ui.splitter.participants.push(m);
      });
      renderSplitter();
      persistDraft();
      showToast(`${g.name} added`);
    });

    document.getElementById('btnBillAddPerson').addEventListener('click', () => {
      const inp = document.getElementById('billNewPersonInput');
      const name = inp.value.trim();
      if (!name) return;
      if (!ui.splitter.participants.includes(name)) ui.splitter.participants.push(name);
      inp.value = '';
      renderSplitter();
      persistDraft();
    });
    document.getElementById('billNewPersonInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btnBillAddPerson').click();
      }
    });

    const addItemRow = () => {
      ui.splitter.items.push({ id: uid(), name: '', qty: 1, price: '', assignees: [] });
      renderSplitter();
      persistDraft();
    };
    document.getElementById('btnAddItemRow').addEventListener('click', addItemRow);
    document.getElementById('btnAddItemBottom').addEventListener('click', addItemRow);
    document.getElementById('btnQuickPasteFromSplitter').addEventListener('click', () => openSheet('sheetScan'));

    document.getElementById('billItemsList').addEventListener('input', (e) => {
      const card = e.target.closest('[data-item-id]');
      if (!card) return;
      const item = ui.splitter.items.find((i) => i.id === card.dataset.itemId);
      const field = e.target.dataset.itemField;
      if (!item || !field) return;
      item[field] = e.target.value;
      renderSplitterSummary();
      persistDraft();
    });

    document.getElementById('billItemsList').addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-item]');
      if (rem) {
        if (ui.splitter.items.length <= 1) {
          ui.splitter.items[0] = { id: uid(), name: '', qty: 1, price: '', assignees: [] };
        } else {
          ui.splitter.items = ui.splitter.items.filter((i) => i.id !== rem.dataset.removeItem);
        }
        renderSplitter();
        persistDraft();
        return;
      }
      const evBtn = e.target.closest('[data-assign-everyone]');
      if (evBtn) {
        const item = ui.splitter.items.find((i) => i.id === evBtn.dataset.assignEveryone);
        if (item) item.assignees = [];
        renderSplitter();
        persistDraft();
        return;
      }
      const pBtn = e.target.closest('[data-assign-person]');
      if (pBtn) {
        const item = ui.splitter.items.find((i) => i.id === pBtn.dataset.assignItem);
        const person = pBtn.dataset.assignPerson;
        if (!item) return;
        if (!Array.isArray(item.assignees)) item.assignees = [];
        if (item.assignees.includes(person)) {
          item.assignees = item.assignees.filter((a) => a !== person);
        } else {
          item.assignees.push(person);
        }
        renderSplitter();
        persistDraft();
      }
    });

    document.getElementById('btnSaveBill').addEventListener('click', saveCurrentBill);
    document.getElementById('btnCopyBillSummary').addEventListener('click', () => {
      copyText(formatWhatsAppText(ui.splitter), state.settings.lang === 'zh' ? '已复制 WhatsApp 账单！' : 'WhatsApp summary copied!');
    });
    document.getElementById('btnShareBillCode').addEventListener('click', () => {
      document.getElementById('shareCodeOutput').value = `${location.origin}${location.pathname}${encodeShareBill(ui.splitter)}`;
      openSheet('sheetShareCode');
    });
    document.getElementById('btnCopyShareCode').addEventListener('click', () => {
      copyText(document.getElementById('shareCodeOutput').value, state.settings.lang === 'zh' ? '分享码已复制！' : 'Share code copied!');
    });

    // Scan / Paste
    document.getElementById('uploadZone').addEventListener('click', () => {
      document.getElementById('receiptFileInput').click();
    });
    document.getElementById('receiptFileInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) scanImageWithGemini(file);
      e.target.value = '';
    });
    document.getElementById('btnParsePasted').addEventListener('click', () => {
      const text = document.getElementById('pasteReceiptText').value;
      const items = parseReceiptLines(text);
      if (items.length === 0) {
        showToast(state.settings.lang === 'zh' ? '未识别到有效项目，请检查每行末尾价格' : 'No items found — put price at end of each line');
        return;
      }
      document.getElementById('pasteReceiptText').value = '';
      openSplitter(createEmptyBill(items), null);
      showToast(state.settings.lang === 'zh' ? `已解析 ${items.length} 个项目` : `Parsed ${items.length} items`);
    });

    // Join shared bill
    document.getElementById('btnImportSharedBill').addEventListener('click', () => {
      try {
        const parsed = decodeShareBill(document.getElementById('joinCodeInput').value);
        const receipt = {
          ...parsed,
          id: uid(),
          scope: 'shared',
          statuses: Object.fromEntries(parsed.participants.map((p) => [p, p === parsed.payer ? 'paid' : 'unpaid'])),
          createdAt: Date.now()
        };
        state.receipts.unshift(receipt);
        saveState();
        document.getElementById('joinCodeInput').value = '';
        closeAllSheets();
        ui.debtScope = 'shared';
        switchTab('debts');
        showToast(state.settings.lang === 'zh' ? '已导入共享账单！' : 'Shared bill imported!');
      } catch {
        showToast(state.settings.lang === 'zh' ? '无效的分享链接或代码' : 'Invalid share link or code');
      }
    });

    // Settings
    document.getElementById('btnSaveSettings').addEventListener('click', () => {
      state.settings.myName = document.getElementById('settingName').value.trim() || 'Zhuan';
      state.settings.paymentInfo = document.getElementById('settingPayment').value.trim();
      state.settings.currency = document.getElementById('settingCurrency').value;
      state.settings.lang = document.getElementById('settingLang').value;
      state.settings.geminiKey = document.getElementById('settingGeminiKey').value.trim();
      saveState();
      applyI18n();
      renderCurrentTab();
      closeAllSheets();
      showToast(state.settings.lang === 'zh' ? '设置已保存' : 'Settings saved');
    });
    document.getElementById('btnLoadDemo').addEventListener('click', loadDemoData);
    document.getElementById('btnExportData').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `zhuan-split-backup-${todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
    document.getElementById('importBackupInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = { ...defaultState(), ...parsed, settings: { ...defaultState().settings, ...(parsed.settings || {}) } };
          saveState();
          applyI18n();
          renderCurrentTab();
          closeAllSheets();
          showToast('Backup restored!');
        } catch {
          showToast('Invalid backup file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    document.getElementById('btnClearData').addEventListener('click', () => {
      if (!confirm(state.settings.lang === 'zh' ? '确定清空所有数据？' : 'Clear all saved receipts, people, and settings?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      applyI18n();
      renderCurrentTab();
      closeAllSheets();
      showToast(state.settings.lang === 'zh' ? '数据已清空' : 'All data cleared');
    });
  }

  function checkUrlHashImport() {
    if (location.hash && location.hash.startsWith('#bill=')) {
      try {
        const parsed = decodeShareBill(location.hash);
        const receipt = {
          ...parsed,
          id: uid(),
          scope: 'shared',
          statuses: Object.fromEntries(parsed.participants.map((p) => [p, p === parsed.payer ? 'paid' : 'unpaid'])),
          createdAt: Date.now()
        };
        state.receipts.unshift(receipt);
        saveState();
        history.replaceState(null, '', location.pathname);
        ui.debtScope = 'shared';
        switchTab('debts');
        showToast(state.settings.lang === 'zh' ? '已自动导入共享账单！' : 'Shared bill imported from link!');
      } catch {
        // ignore invalid hash
      }
    }
  }

  // Init
  applyI18n();
  bindEvents();
  renderCurrentTab();
  checkUrlHashImport();
})();
