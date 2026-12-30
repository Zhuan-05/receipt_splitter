(() => {
  'use strict';

  const STORAGE_KEY = 'zhuan_split_state_v2';
  const LEGACY_KEY = 'zhuan_split_state_v1';

  const CURRENCIES = [
    { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', country: 'Malaysia' },
    { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', country: 'Singapore' },
    { code: 'USD', symbol: 'US$', name: 'US Dollar', country: 'United States' },
    { code: 'AED', symbol: 'AED', name: 'UAE Dirham', country: 'United Arab Emirates' },
    { code: 'AFN', symbol: 'AFN', name: 'Afghan Afghani', country: 'Afghanistan' },
    { code: 'ALL', symbol: 'ALL', name: 'Albanian Lek', country: 'Albania' },
    { code: 'AMD', symbol: 'AMD', name: 'Armenian Dram', country: 'Armenia' },
    { code: 'ANG', symbol: 'ANG', name: 'Netherlands Antillean Guilder', country: 'Curacao' },
    { code: 'AOA', symbol: 'AOA', name: 'Angolan Kwanza', country: 'Angola' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', country: 'Australia' },
    { code: 'BND', symbol: 'B$', name: 'Brunei Dollar', country: 'Brunei' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', country: 'Canada' },
    { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', country: 'China' },
    { code: 'EUR', symbol: '€', name: 'Euro', country: 'Eurozone' },
    { code: 'GBP', symbol: '£', name: 'British Pound', country: 'United Kingdom' },
    { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar', country: 'Hong Kong' },
    { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah', country: 'Indonesia' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee', country: 'India' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen', country: 'Japan' },
    { code: 'KRW', symbol: '₩', name: 'South Korean Won', country: 'South Korea' },
    { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', country: 'New Zealand' },
    { code: 'PHP', symbol: '₱', name: 'Philippine Peso', country: 'Philippines' },
    { code: 'THB', symbol: '฿', name: 'Thai Baht', country: 'Thailand' },
    { code: 'TWD', symbol: 'NT$', name: 'New Taiwan Dollar', country: 'Taiwan' },
    { code: 'VND', symbol: '₫', name: 'Vietnamese Dong', country: 'Vietnam' }
  ];

  const AI_MODELS = [
    { id: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash Lite', sub: 'Fastest, lowest cost' },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', sub: 'Balanced speed & accuracy' },
    { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', sub: 'Best for complex receipts' }
  ];

  const I18N = {
    en: {
      home_title: 'Split a bill',
      home_subtitle: 'See what everyone owes.',
      enter_manual: 'Enter items manually',
      setup_scan: 'Set up scanning',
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
      outstanding_receipts: 'Outstanding receipts',
      nothing_collect: 'Nothing to collect',
      nothing_pay: 'Nothing to pay',
      nothing_collect_desc: 'New outstanding balances will appear here.',
      settings_title: 'Settings',
      account_section: 'Account',
      google_account: 'Account',
      signin_share_bills: 'Sign in to share bills',
      receipts_section: 'Receipts',
      ai_scanning: 'AI scanning',
      connect_gemini: 'Connect a Gemini API key',
      default_currency: 'Default currency',
      currency_applies_note: 'Applies to new bills when no currency is detected.',
      refresh_currencies: 'Refresh currencies',
      appearance_section: 'Appearance',
      theme_system: 'Use device setting',
      theme_light: 'Light',
      theme_dark: 'Dark',
      profile_section: 'Profile & Preferences',
      your_name: 'Your display name',
      your_payment_info: 'Your payment info (for reminders)',
      language_label: 'Language',
      save_settings: 'Save profile',
      data_section: 'Data',
      load_demo: 'Load demo data',
      export_backup: 'Export backup',
      import_backup: 'Import backup',
      clear_all: 'Clear all data',
      account_title: 'Account',
      acct_storage_title: 'Account workspace',
      switch_account: 'Switch account',
      sign_out: 'Sign out',
      signin_heading: 'Sign in to Zhuan Split',
      signin_desc: 'Keep your own receipts, friends, and shared bills separated by account. Works right away on this device.',
      sign_in: 'Sign in',
      create_account: 'Create account',
      email_label: 'Email',
      password_label: 'Password',
      saved_accounts_device: 'Accounts on this device',
      google_cloud_section: 'Google Sign-In (Optional Firebase)',
      firebase_hint: 'Want real Google account sign-in across devices? Paste your Firebase Web App config JSON below and tap Google.',
      save_config: 'Save config',
      setup_ai_title: 'Set up AI scanning',
      setup_ai_desc: 'Add a Gemini API key to scan receipts and use AI features.',
      model_section: 'Model',
      api_keys_section: 'API keys',
      no_keys_title: 'No API keys configured',
      no_keys_desc: 'Use Add API key to connect your own key.',
      how_quotas_work: 'How quotas work',
      quotas_desc: 'Your Gemini API key is stored only in your browser and sent directly to Google when you scan a receipt photo. You can add multiple keys and switch anytime.',
      add_api_key: 'Add API key',
      label_optional: 'Label (optional)',
      save_key: 'Save key',
      join_host_hint: 'Ask the host for their share code.',
      share_code_label: 'Share Code',
      paste_share_code: 'Paste the share code',
      join_btn: 'Join',
      cancel: 'Cancel',
      select_currency_title: 'Select default currency',
      search_currency: 'Search code, name, or country',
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
      gemini_key_hint: 'Stored only in your browser for reading receipt photos.',
      share_bill_title: 'Share bill code',
      share_bill_desc: 'Send this link or code to your friends. They can paste it in "Join a shared bill".',
      copy_code: 'Copy share code',
    },
    zh: {
      home_title: '开始分账',
      home_subtitle: '清楚看每个人该付多少。',
      enter_manual: '手动输入项目',
      setup_scan: '设置收据扫描',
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
      outstanding_receipts: '待结账单',
      nothing_collect: '目前没有待收款',
      nothing_pay: '目前没有欠款',
      nothing_collect_desc: '新的未结余额会显示在这里。',
      settings_title: '设置',
      account_section: '账号',
      google_account: '账号登录',
      signin_share_bills: '登录后管理与分享账单',
      receipts_section: '收据',
      ai_scanning: 'AI 扫描',
      connect_gemini: '连接 Gemini API Key',
      default_currency: '默认币种',
      currency_applies_note: '未检测到币种时用于新账单。',
      refresh_currencies: '刷新币种列表',
      appearance_section: '外观主题',
      theme_system: '跟随设备',
      theme_light: '浅色模式',
      theme_dark: '深色模式',
      profile_section: '个人资料与偏好',
      your_name: '你的显示名称',
      your_payment_info: '你的收款信息（用于提醒）',
      language_label: '界面语言',
      save_settings: '保存资料',
      data_section: '数据管理',
      load_demo: '加载示例数据',
      export_backup: '导出备份',
      import_backup: '导入备份',
      clear_all: '清空所有数据',
      account_title: '账号',
      acct_storage_title: '账号空间',
      switch_account: '切换账号',
      sign_out: '退出登录',
      signin_heading: '登录 Zhuan Split',
      signin_desc: '按账号独立保存你的账单、朋友与共享记录，打开即用。',
      sign_in: '登录',
      create_account: '注册账号',
      email_label: '邮箱',
      password_label: '密码',
      saved_accounts_device: '本设备上的账号',
      google_cloud_section: 'Google 登录（可选 Firebase）',
      firebase_hint: '如果想跨设备使用真实 Google 登录，粘贴你的 Firebase 配置 JSON 后点击 Google。',
      save_config: '保存配置',
      setup_ai_title: '设置 AI 扫描',
      setup_ai_desc: '添加 Gemini API Key 即可拍照自动识别收据。',
      model_section: '模型',
      api_keys_section: 'API Keys',
      no_keys_title: '尚未配置 API Key',
      no_keys_desc: '点击下方按钮添加你的密钥。',
      how_quotas_work: '配额说明',
      quotas_desc: '你的 Gemini API Key 仅保存在本机浏览器，识别收据时直接请求 Google API。可保存多个密钥并随时切换。',
      add_api_key: '添加 API Key',
      label_optional: '备注名称（可选）',
      save_key: '保存密钥',
      join_host_hint: '向发起人索取分享码。',
      share_code_label: '分享码',
      paste_share_code: '粘贴分享码或链接',
      join_btn: '加入',
      cancel: '取消',
      select_currency_title: '选择默认币种',
      search_currency: '搜索代码、名称或国家',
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
      scan_key_hint: '可在设置 → AI 扫描中添加 Gemini API Key',
      scanning_receipt: '正在识别收据...',
      or_paste_text: '或直接粘贴收据内容',
      paste_hint: '每行一个项目，价格放在末尾，支持 x2 数量。',
      parse_and_split: '解析并开始分账',
      gemini_key_hint: '仅保存在你的浏览器本地，用于识别收据照片。',
      share_bill_title: '分享账单代码',
      share_bill_desc: '发给朋友，他们可在“加入共享账单”中粘贴导入。',
      copy_code: '复制分享码',
    }
  };

  function emptyWorkspace(name) {
    return {
      settings: {
        myName: name || 'Zhuan',
        paymentInfo: '',
        currency: 'RM',
        lang: 'en',
        theme: 'dark', // 'system' | 'light' | 'dark'
        aiModel: 'gemini-2.5-flash-lite',
        apiKeys: [], // { id, label, key, active }
        firebaseConfig: ''
      },
      people: [],
      groups: [],
      receipts: [],
      draft: null
    };
  }

  function defaultRoot() {
    return {
      currentUserId: null, // null = guest workspace
      accounts: [], // { id, name, email, passwordHash, provider: 'local'|'google', createdAt }
      workspaces: {
        guest: emptyWorkspace('Zhuan')
      }
    };
  }

  let root = loadRoot();
  let ui = {
    view: 'home',
    lastMainTab: 'home',
    authMode: 'login',
    peopleTab: 'saved',
    peopleFilter: 'all',
    historyFilter: 'all',
    debtScope: 'own',
    debtDirection: 'owed',
    debtFilter: 'all',
    editingReceiptId: null,
    editingGroupMembers: [],
    splitter: null
  };

  function ws() {
    const key = root.currentUserId || 'guest';
    if (!root.workspaces[key]) {
      const acct = root.accounts.find((a) => a.id === root.currentUserId);
      root.workspaces[key] = emptyWorkspace(acct ? acct.name : 'Zhuan');
    }
    return root.workspaces[key];
  }

  function currentAccount() {
    if (!root.currentUserId) return null;
    return root.accounts.find((a) => a.id === root.currentUserId) || null;
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  async function hashPass(text) {
    try {
      const enc = new TextEncoder().encode(`zhuan_split:${text}`);
      const buf = await crypto.subtle.digest('SHA-256', enc);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch {
      return btoa(unescape(encodeURIComponent(`zs:${text}`)));
    }
  }

  function loadRoot() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...defaultRoot(),
          ...parsed,
          workspaces: parsed.workspaces || { guest: emptyWorkspace('Zhuan') }
        };
      }
      // Migrate v1 seamlessly into guest workspace
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        const v1 = JSON.parse(legacy);
        const r = defaultRoot();
        const gw = emptyWorkspace(v1.settings?.myName || 'Zhuan');
        gw.settings = { ...gw.settings, ...(v1.settings || {}) };
        if (v1.settings?.geminiKey) {
          gw.settings.apiKeys = [{ id: uid(), label: 'Migrated key', key: v1.settings.geminiKey, active: true }];
        }
        gw.people = v1.people || [];
        gw.groups = v1.groups || [];
        gw.receipts = v1.receipts || [];
        gw.draft = v1.draft || null;
        r.workspaces.guest = gw;
        return r;
      }
      return defaultRoot();
    } catch {
      return defaultRoot();
    }
  }

  function saveRoot() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(root));
    } catch {
      showToast('Storage full — consider exporting backup.');
    }
  }

  function t(key) {
    const lang = ws().settings.lang || 'en';
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function activeApiKey() {
    const keys = ws().settings.apiKeys || [];
    const active = keys.find((k) => k.active) || keys[0];
    return active ? active.key : '';
  }

  function fmt(amount, currency) {
    const cur = currency || ws().settings.currency || 'RM';
    const num = Number(amount) || 0;
    const sep = cur.length > 1 && /[A-Za-z]$/.test(cur) ? ' ' : '';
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

  function applyTheme() {
    const pref = ws().settings.theme || 'dark';
    let resolved = pref;
    if (pref === 'system') {
      resolved = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = document.getElementById('metaThemeColor');
    if (meta) meta.content = resolved === 'light' ? '#f6f4f0' : '#111218';

    document.querySelectorAll('[data-theme-check]').forEach((el) => {
      el.classList.toggle('visible', el.dataset.themeCheck === pref);
    });
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    const myName = ws().settings.myName || 'Zhuan';
    document.getElementById('brandTitle').textContent = `${myName} Split`;
    document.title = `${myName} Split — Receipt Splitter`;

    const acct = currentAccount();
    const pill = document.getElementById('btnHomeAccountPill');
    if (acct) {
      pill.classList.remove('hidden');
      pill.innerHTML = `<span class="account-dot"></span><span>${esc(acct.name)}</span>`;
    } else {
      pill.classList.add('hidden');
    }

    const scanHint = document.getElementById('scanApiStatus');
    if (scanHint) {
      scanHint.textContent = activeApiKey()
        ? (ws().settings.lang === 'zh' ? '已启用 Gemini AI 自动识别' : 'Gemini AI photo scanning ready')
        : t('scan_key_hint');
    }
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
        target.forEach((p) => { baseShares[p] = (baseShares[p] || 0) + each; });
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
    const diff = Math.round((grandTotal - allocated) * 100) / 100;
    if (Math.abs(diff) > 0 && participants.length > 0) {
      const target = participants.includes(bill.payer) ? bill.payer : participants[0];
      shares[target] = Math.round((shares[target] + diff) * 100) / 100;
    }
    return { subtotal, discount, svcAmt, taxAmt, roundingAdj, grandTotal, shares };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // Sheets & Dialogs
  function openOverlay(id) {
    document.getElementById('sheetBackdrop').classList.remove('hidden');
    document.querySelectorAll('.sheet, .dialog').forEach((s) => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
  }

  function closeAllOverlays() {
    document.getElementById('sheetBackdrop').classList.add('hidden');
    document.querySelectorAll('.sheet, .dialog').forEach((s) => s.classList.add('hidden'));
  }

  // Navigation (4 main tabs + 3 sub-views: settings, account, ai)
  function switchView(view) {
    const isSub = ['settings', 'account', 'ai'].includes(view);
    if (!isSub) ui.lastMainTab = view;
    ui.view = view;

    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${view}`).classList.add('active');

    document.getElementById('bottomNav').classList.toggle('hidden', isSub);
    document.getElementById('appMain').classList.toggle('no-nav', isSub);

    if (!isSub) {
      document.querySelectorAll('.nav-item').forEach((n) => {
        const active = n.dataset.nav === view;
        n.classList.toggle('active', active);
        n.setAttribute('aria-current', active ? 'page' : 'false');
      });
    }

    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderCurrentView() {
    renderDraftBanner();
    if (ui.view === 'people') renderPeople();
    if (ui.view === 'history') renderHistory();
    if (ui.view === 'debts') renderDebts();
    if (ui.view === 'settings') renderSettings();
    if (ui.view === 'account') renderAccount();
    if (ui.view === 'ai') renderAiPage();
  }

  function renderDraftBanner() {
    const banner = document.getElementById('draftBanner');
    const draft = ws().draft;
    if (!draft || !draft.items || draft.items.length === 0) {
      banner.classList.add('hidden');
      return;
    }
    banner.classList.remove('hidden');
    const calc = calculateBill(draft);
    const title = draft.title || (ws().settings.lang === 'zh' ? '未命名账单' : 'Untitled');
    document.getElementById('draftMeta').textContent = `${title} · ${draft.items.length} items · ${fmt(calc.grandTotal, draft.currency)}`;
  }

  // SETTINGS VIEW
  function renderSettings() {
    const acct = currentAccount();
    document.getElementById('settingsAccountTitle').textContent = acct ? acct.name : t('google_account');
    document.getElementById('settingsAccountSub').textContent = acct
      ? `${acct.email} · ${acct.provider === 'google' ? 'Google' : 'Signed in'}`
      : t('signin_share_bills');

    const keys = ws().settings.apiKeys || [];
    document.getElementById('settingsAiSub').textContent = keys.length > 0
      ? `${keys.length} key${keys.length > 1 ? 's' : ''} configured`
      : t('connect_gemini');

    document.getElementById('settingsCurrencySub').textContent = ws().settings.currency || 'RM';
    document.getElementById('settingName').value = ws().settings.myName || 'Zhuan';
    document.getElementById('settingPayment').value = ws().settings.paymentInfo || '';
    document.getElementById('settingLang').value = ws().settings.lang || 'en';
    applyTheme();
  }

  // ACCOUNT VIEW
  function renderAccount() {
    const acct = currentAccount();
    const inCard = document.getElementById('accountSignedInCard');
    const outCard = document.getElementById('accountSignedOutCard');
    inCard.classList.toggle('hidden', !acct);
    outCard.classList.toggle('hidden', Boolean(acct));

    if (acct) {
      document.getElementById('acctAvatar').textContent = initials(acct.name);
      document.getElementById('acctDisplayName').textContent = acct.name;
      document.getElementById('acctEmail').textContent = acct.email;
      document.getElementById('acctProviderBadge').textContent = acct.provider === 'google' ? 'Google account' : 'Signed in';
    } else {
      document.querySelectorAll('[data-auth-mode]').forEach((b) => {
        b.classList.toggle('active', b.dataset.authMode === ui.authMode);
      });
      const isSignup = ui.authMode === 'signup';
      document.getElementById('authNameWrap').classList.toggle('hidden', !isSignup);
      document.getElementById('btnAuthSubmit').textContent = isSignup ? t('create_account') : t('sign_in');

      const wrap = document.getElementById('savedAccountsWrap');
      const list = document.getElementById('savedAccountsList');
      wrap.classList.toggle('hidden', root.accounts.length === 0);
      list.innerHTML = root.accounts.map((a) => `
        <div class="row-card" data-quick-login="${esc(a.id)}">
          <div class="row-card-left">
            <div class="avatar">${esc(initials(a.name))}</div>
            <div class="row-info">
              <div class="row-title">${esc(a.name)}</div>
              <div class="row-sub">${esc(a.email)}</div>
            </div>
          </div>
          <span class="status-badge">${a.provider === 'google' ? 'Google' : 'Switch'}</span>
        </div>
      `).join('');

      document.getElementById('firebaseConfigInput').value = ws().settings.firebaseConfig || '';
    }
  }

  // AI SCANNING VIEW
  function renderAiPage() {
    const modelId = ws().settings.aiModel || 'gemini-2.5-flash-lite';
    const model = AI_MODELS.find((m) => m.id === modelId) || AI_MODELS[0];
    document.getElementById('aiModelName').textContent = model.name;
    document.getElementById('aiModelSub').textContent = model.sub;

    const keys = ws().settings.apiKeys || [];
    document.getElementById('apiKeysCount').textContent = `${keys.length} saved`;
    document.getElementById('apiKeysEmptyCard').classList.toggle('hidden', keys.length > 0);
    document.getElementById('apiKeysList').innerHTML = keys.map((k) => {
      const masked = k.key.length > 10 ? `${k.key.slice(0, 6)}••••${k.key.slice(-4)}` : '••••••';
      return `
        <div class="row-card">
          <div class="row-info" data-activate-key="${esc(k.id)}">
            <div class="row-title">${esc(k.label || 'Gemini key')} ${k.active ? '<span class="status-badge paid">Active</span>' : ''}</div>
            <div class="row-sub mono">${esc(masked)}</div>
          </div>
          <button type="button" class="btn-text muted small" data-delete-key="${esc(k.id)}">${t('delete')}</button>
        </div>
      `;
    }).join('');
  }

  // CURRENCY PICKER
  function renderCurrencyList() {
    const q = (document.getElementById('currencySearch').value || '').trim().toLowerCase();
    const list = CURRENCIES.filter((c) => !q || c.code.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q));
    document.getElementById('currencyList').innerHTML = list.map((c) => `
      <button type="button" class="currency-item" data-pick-currency="${esc(c.symbol)}">
        <span class="currency-icon">100</span>
        <span>
          <div><span class="currency-code">${esc(c.code)}</span><span class="currency-name">${esc(c.name)}</span></div>
          <div class="currency-country">${esc(c.country)}</div>
        </span>
      </button>
    `).join('');
  }

  function populateBillCurrencySelect(selected) {
    const sel = document.getElementById('billCurrencySelect');
    const items = CURRENCIES.slice(0, 12);
    const hasSelected = items.some((c) => c.symbol === selected);
    const list = hasSelected ? items : [{ code: selected, symbol: selected, name: selected }, ...items];
    sel.innerHTML = list.map((c) => `<option value="${esc(c.symbol)}" ${c.symbol === selected ? 'selected' : ''}>${esc(c.symbol)} (${esc(c.code)})</option>`).join('');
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
    const people = ws().people;
    const favCount = people.filter((p) => p.fav).length;
    document.getElementById('chipPeopleAll').textContent = ws().settings.lang === 'zh' ? `全部 (${people.length})` : `All (${people.length})`;
    document.getElementById('chipPeopleFav').textContent = ws().settings.lang === 'zh' ? `常用 (${favCount})` : `Favourites (${favCount})`;

    document.querySelectorAll('[data-people-filter]').forEach((c) => {
      c.classList.toggle('active', c.dataset.peopleFilter === ui.peopleFilter);
    });

    const filtered = people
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
              <div class="row-sub">${esc(p.note || (ws().settings.lang === 'zh' ? '点击编辑' : 'Tap to edit'))}</div>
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

    const groups = ws().groups;
    const groupsList = document.getElementById('groupsList');
    const groupsEmpty = document.getElementById('groupsEmpty');
    if (groups.length === 0) {
      groupsList.innerHTML = '';
      groupsEmpty.classList.remove('hidden');
    } else {
      groupsEmpty.classList.add('hidden');
      groupsList.innerHTML = groups.map((g) => `
        <div class="row-card" data-edit-group="${esc(g.id)}">
          <div class="row-card-left">
            <div class="avatar">${esc(initials(g.name))}</div>
            <div class="row-info">
              <div class="row-title">${esc(g.name)}</div>
              <div class="row-sub">${esc(g.members.join(', '))}</div>
            </div>
          </div>
          <div class="row-right"><span class="status-badge">${g.members.length}</span></div>
        </div>
      `).join('');
    }
  }

  function openPersonSheet(id) {
    const p = id ? ws().people.find((x) => x.id === id) : null;
    document.getElementById('sheetPersonTitle').textContent = p ? t('edit_saved_person') : t('add_saved_person');
    document.getElementById('personEditId').value = p ? p.id : '';
    document.getElementById('personNameInput').value = p ? p.name : '';
    document.getElementById('personNoteInput').value = p ? (p.note || '') : '';
    document.getElementById('personFavInput').checked = p ? Boolean(p.fav) : false;
    document.getElementById('btnDeletePerson').classList.toggle('hidden', !p);
    openOverlay('sheetPerson');
    setTimeout(() => document.getElementById('personNameInput').focus(), 120);
  }

  function openGroupSheet(id) {
    const g = id ? ws().groups.find((x) => x.id === id) : null;
    document.getElementById('sheetGroupTitle').textContent = g ? g.name : t('create_group');
    document.getElementById('groupEditId').value = g ? g.id : '';
    document.getElementById('groupNameInput').value = g ? g.name : '';
    document.getElementById('btnDeleteGroup').classList.toggle('hidden', !g);
    ui.editingGroupMembers = g ? [...g.members] : [ws().settings.myName || 'Zhuan'];
    renderGroupPicker();
    openOverlay('sheetGroup');
  }

  function renderGroupPicker() {
    const allNames = Array.from(new Set([
      ws().settings.myName || 'Zhuan',
      ...ws().people.map((p) => p.name),
      ...ui.editingGroupMembers
    ]));
    document.getElementById('groupPeoplePicker').innerHTML = allNames.map((name) => {
      const sel = ui.editingGroupMembers.includes(name);
      return `<button type="button" class="person-pill ${sel ? 'selected' : ''}" data-toggle-group-member="${esc(name)}">${esc(name)}</button>`;
    }).join('');
  }

  function addFromRecent() {
    const existing = new Set(ws().people.map((p) => p.name.toLowerCase()));
    const myLower = (ws().settings.myName || 'Zhuan').toLowerCase();
    const added = [];
    ws().receipts.forEach((r) => {
      (r.participants || []).forEach((name) => {
        const lower = name.toLowerCase();
        if (lower !== myLower && !existing.has(lower)) {
          existing.add(lower);
          ws().people.push({ id: uid(), name, note: '', fav: false });
          added.push(name);
        }
      });
    });
    if (added.length > 0) {
      saveRoot();
      renderPeople();
      showToast(ws().settings.lang === 'zh' ? `已添加 ${added.length} 位朋友` : `Added ${added.length} from recent bills`);
    } else {
      showToast(ws().settings.lang === 'zh' ? '没有新的最近联系人' : 'No new recent people found');
    }
  }

  // HISTORY
  function receiptStats(r) {
    const calc = calculateBill(r);
    const others = (r.participants || []).filter((p) => p !== r.payer);
    let paidCount = 0, unpaidAmt = 0, pendingAmt = 0;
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
    const receipts = ws().receipts;
    const total = receipts.length;
    document.getElementById('historyControls').classList.toggle('hidden', total === 0);

    const unpaidCount = receipts.filter((r) => !receiptStats(r).isSettled).length;
    const settledCount = total - unpaidCount;
    document.getElementById('chipHistAll').textContent = ws().settings.lang === 'zh' ? `全部 (${total})` : `All (${total})`;
    document.getElementById('chipHistUnpaid').textContent = ws().settings.lang === 'zh' ? `未结清 (${unpaidCount})` : `Unpaid (${unpaidCount})`;
    document.getElementById('chipHistSettled').textContent = ws().settings.lang === 'zh' ? `已结清 (${settledCount})` : `Settled (${settledCount})`;
    document.querySelectorAll('[data-history-filter]').forEach((c) => c.classList.toggle('active', c.dataset.historyFilter === ui.historyFilter));

    const q = (document.getElementById('historySearch').value || '').trim().toLowerCase();
    const filtered = receipts
      .filter((r) => {
        const settled = receiptStats(r).isSettled;
        if (ui.historyFilter === 'unpaid') return !settled;
        if (ui.historyFilter === 'settled') return settled;
        return true;
      })
      .filter((r) => !q || (r.title || '').toLowerCase().includes(q) || (r.participants || []).some((p) => p.toLowerCase().includes(q)))
      .sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || 0) - (a.createdAt || 0));

    const list = document.getElementById('historyList');
    const empty = document.getElementById('historyEmpty');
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
        ? (ws().settings.lang === 'zh' ? '已结清' : 'Settled')
        : (ws().settings.lang === 'zh' ? `${s.paidCount}/${s.others.length} 已付` : `${s.paidCount}/${s.others.length} paid`);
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

  // DEBTS (Exact match to all 4 screenshots)
  function renderDebts() {
    document.querySelectorAll('[data-debt-scope]').forEach((b) => {
      const active = b.dataset.debtScope === ui.debtScope;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    const isShared = ui.debtScope === 'shared';
    const isOwedToYou = ui.debtDirection === 'owed';
    const myName = ws().settings.myName || 'Zhuan';
    const acct = currentAccount();

    document.getElementById('debtDirectionTitle').textContent = isOwedToYou ? t('owed_to_you') : t('you_owe');
    document.getElementById('debtSharedBreakdown').classList.toggle('hidden', !isShared);
    document.getElementById('debtSharedNote').classList.toggle('hidden', !isShared);
    document.getElementById('debtSharedFilters').classList.toggle('hidden', !isShared);
    document.getElementById('debtBreakdownArrow').textContent = isOwedToYou ? '↙' : '↗';

    document.getElementById('debtSharedNoteText').textContent = acct
      ? (ws().settings.lang === 'zh' ? `已登录 ${acct.name}，共享账单已包含在内。` : `Signed in as ${acct.name} — shared receipts are included.`)
      : (ws().settings.lang === 'zh' ? '请在设置中登录账号以同步共享账单。' : 'Sign in from Settings to include shared receipts.');

    // Filter labels swap dynamically like screenshot 1 & 2
    if (isOwedToYou) {
      document.getElementById('chipDebtCollect').textContent = ws().settings.lang === 'zh' ? '待收款' : 'To collect';
      document.getElementById('chipDebtVerify').textContent = ws().settings.lang === 'zh' ? '待确认' : 'To verify';
    } else {
      document.getElementById('chipDebtCollect').textContent = ws().settings.lang === 'zh' ? '待付款' : 'To pay';
      document.getElementById('chipDebtVerify').textContent = ws().settings.lang === 'zh' ? '待确认' : 'Pending';
    }

    const scoped = ws().receipts.filter((r) => (isShared ? r.scope === 'shared' : r.scope !== 'shared'));
    const rows = [];
    let totalNotSubmitted = 0;
    let totalAwaiting = 0;

    scoped.forEach((r) => {
      const s = receiptStats(r);
      if (isOwedToYou) {
        if (r.payer !== myName) return;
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
            subtitle: ws().settings.lang === 'zh' ? `付给 ${r.payer}` : `Pay ${r.payer}`
          });
        }
      }
    });

    const grandOutstanding = totalNotSubmitted + totalAwaiting;
    document.getElementById('debtTotalAmount').textContent = fmt(grandOutstanding);
    document.getElementById('debtNotSubmitted').textContent = fmt(totalNotSubmitted);
    document.getElementById('debtAwaiting').textContent = fmt(totalAwaiting);

    if (isShared) {
      document.getElementById('debtSummarySub').textContent = ws().settings.lang === 'zh'
        ? '待确认付款在核实前仍计入总额。'
        : 'Pending payments are included until verified.';
    } else {
      const noun = rows.length === 1 ? 'receipt' : 'receipts';
      document.getElementById('debtSummarySub').textContent = ws().settings.lang === 'zh'
        ? `${rows.length} 张账单需要手动${isOwedToYou ? '收款' : '付款'}。`
        : `${rows.length} ${noun} to ${isOwedToYou ? 'collect' : 'pay'} manually.`;
    }

    document.getElementById('chipDebtAll').textContent = ws().settings.lang === 'zh' ? `全部 (${rows.length})` : `All (${rows.length})`;
    document.querySelectorAll('[data-debt-filter]').forEach((c) => c.classList.toggle('active', c.dataset.debtFilter === ui.debtFilter));

    let displayRows = rows;
    if (isShared && ui.debtFilter === 'collect') displayRows = rows.filter((x) => x.unpaidAmt > 0.009);
    else if (isShared && ui.debtFilter === 'verify') displayRows = rows.filter((x) => x.pendingAmt > 0.009);

    const rNoun = displayRows.length === 1 ? 'receipt' : 'receipts';
    document.getElementById('debtReceiptCount').textContent = ws().settings.lang === 'zh' ? `${displayRows.length} 张账单` : `${displayRows.length} ${rNoun}`;

    const list = document.getElementById('debtsList');
    const empty = document.getElementById('debtsEmpty');
    document.getElementById('debtsEmptyTitle').textContent = isOwedToYou ? t('nothing_collect') : t('nothing_pay');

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
        ? `<span class="status-badge pending">${ws().settings.lang === 'zh' ? '待确认' : (isOwedToYou ? 'To verify' : 'Pending')}</span>`
        : `<span class="status-badge unpaid">${ws().settings.lang === 'zh' ? '未付' : 'Unpaid'}</span>`;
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
    const myName = ws().settings.myName || 'Zhuan';
    return {
      title: '',
      date: todayISO(),
      currency: ws().settings.currency || 'RM',
      payer: myName,
      participants: [myName],
      items: prefillItems && prefillItems.length > 0 ? prefillItems : [{ id: uid(), name: '', qty: 1, price: '', assignees: [] }],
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
    if (!editId) ws().draft = ui.splitter;
    document.getElementById('sheetSplitterTitle').textContent = editId ? t('edit_bill_title') : t('split_bill_title');
    document.getElementById('billTitleInput').value = ui.splitter.title || '';
    document.getElementById('billDateInput').value = ui.splitter.date || todayISO();
    populateBillCurrencySelect(ui.splitter.currency || ws().settings.currency || 'RM');
    document.getElementById('billSvcInput').value = ui.splitter.svcPct || 0;
    document.getElementById('billTaxInput').value = ui.splitter.taxPct || 0;
    document.getElementById('billDiscountInput').value = ui.splitter.discount || 0;
    document.getElementById('billRoundingInput').checked = Boolean(ui.splitter.rounding);
    renderSplitter();
    openOverlay('sheetSplitter');
  }

  function persistDraft() {
    if (!ui.editingReceiptId && ui.splitter) {
      ws().draft = ui.splitter;
      saveRoot();
      renderDraftBanner();
    }
  }

  function renderSplitter() {
    const b = ui.splitter;
    if (!b) return;
    const payerSelect = document.getElementById('billPayerSelect');
    if (!b.participants.includes(b.payer) && b.participants.length > 0) b.payer = b.participants[0];
    payerSelect.innerHTML = b.participants.map((p) => `<option value="${esc(p)}" ${p === b.payer ? 'selected' : ''}>${esc(p)}</option>`).join('');

    document.getElementById('billPeopleCount').textContent = b.participants.length;
    const pool = Array.from(new Set([...b.participants, ...ws().people.map((p) => p.name)]));
    document.getElementById('billPeopleList').innerHTML = pool.map((name) => {
      const inBill = b.participants.includes(name);
      return `<button type="button" class="person-pill ${inBill ? 'selected' : ''}" data-bill-toggle-person="${esc(name)}">${esc(name)}${inBill && b.participants.length > 1 ? '<span class="pill-remove">×</span>' : ''}</button>`;
    }).join('');

    document.getElementById('billGroupTemplatesRow').innerHTML = ws().groups.map((g) => `<button type="button" class="group-chip" data-bill-apply-group="${esc(g.id)}">+ ${esc(g.name)}</button>`).join('');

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
            <button type="button" class="assign-pill everyone ${everyone ? 'active' : ''}" data-assign-everyone="${esc(item.id)}">${ws().settings.lang === 'zh' ? '所有人' : 'Everyone'}</button>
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
    const meta = [`Subtotal ${fmt(calc.subtotal, b.currency)}`];
    if (calc.discount > 0) meta.push(`-${fmt(calc.discount, b.currency)}`);
    if (calc.svcAmt > 0) meta.push(`Svc ${fmt(calc.svcAmt, b.currency)}`);
    if (calc.taxAmt > 0) meta.push(`Tax ${fmt(calc.taxAmt, b.currency)}`);
    if (Math.abs(calc.roundingAdj) > 0.001) meta.push(`Round ${calc.roundingAdj > 0 ? '+' : ''}${calc.roundingAdj.toFixed(2)}`);
    document.getElementById('billTotalsMeta').textContent = meta.join(' · ');

    document.getElementById('billPerPersonList').innerHTML = b.participants.map((p) => `
      <div class="person-share-row">
        <div class="name-wrap">
          <div class="avatar small">${esc(initials(p))}</div>
          <span>${esc(p)} ${p === b.payer ? `<span class="status-badge paid">${ws().settings.lang === 'zh' ? '付款人' : 'Payer'}</span>` : ''}</span>
        </div>
        <span class="amt">${esc(fmt(calc.shares[p] || 0, b.currency))}</span>
      </div>
    `).join('');
  }

  function formatWhatsAppText(bill) {
    const calc = calculateBill(bill);
    const lines = [`*${bill.title || 'Receipt Split'}* (${bill.date || todayISO()})`, `Total: *${fmt(calc.grandTotal, bill.currency)}* · Paid by ${bill.payer}`, ''];
    bill.participants.forEach((p) => lines.push(`• ${p}: ${fmt(calc.shares[p] || 0, bill.currency)}${p === bill.payer ? ' (paid)' : ''}`));
    if (ws().settings.paymentInfo) lines.push('', `Pay to: ${ws().settings.paymentInfo}`);
    lines.push(`— Split with ${ws().settings.myName || 'Zhuan'} Split`);
    return lines.join('\n');
  }

  function encodeShareBill(bill) {
    const payload = { v: 1, title: bill.title || 'Shared Bill', date: bill.date || todayISO(), currency: bill.currency || 'RM', payer: bill.payer, participants: bill.participants, items: bill.items, svcPct: bill.svcPct || 0, taxPct: bill.taxPct || 0, discount: bill.discount || 0, rounding: Boolean(bill.rounding) };
    return `#bill=${btoa(unescape(encodeURIComponent(JSON.stringify(payload))))}`;
  }

  function decodeShareBill(raw) {
    const cleaned = (raw || '').trim();
    const match = cleaned.match(/#bill=([A-Za-z0-9+/=]+)/);
    const b64 = match ? match[1] : cleaned;
    const parsed = JSON.parse(decodeURIComponent(escape(atob(b64))));
    if (!parsed || !Array.isArray(parsed.participants) || !Array.isArray(parsed.items)) throw new Error('Invalid format');
    return parsed;
  }

  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(msg || 'Copied!');
  }

  function saveCurrentBill() {
    const b = ui.splitter;
    if (!b) return;
    const cleanItems = b.items.filter((i) => (i.name || '').trim() || (parseFloat(i.price) || 0) > 0);
    if (cleanItems.length === 0) return showToast(ws().settings.lang === 'zh' ? '请至少添加一项' : 'Please add at least one item');

    const receipt = {
      id: ui.editingReceiptId || uid(),
      title: (b.title || '').trim() || (ws().settings.lang === 'zh' ? '未命名账单' : 'Untitled receipt'),
      date: b.date || todayISO(),
      currency: b.currency || ws().settings.currency || 'RM',
      payer: b.payer,
      participants: [...b.participants],
      items: cleanItems.map((i) => ({ id: i.id || uid(), name: (i.name || '').trim() || 'Item', qty: Math.max(1, parseFloat(i.qty) || 1), price: Math.max(0, parseFloat(i.price) || 0), assignees: Array.isArray(i.assignees) ? [...i.assignees] : [] })),
      svcPct: Math.max(0, parseFloat(b.svcPct) || 0),
      taxPct: Math.max(0, parseFloat(b.taxPct) || 0),
      discount: Math.max(0, parseFloat(b.discount) || 0),
      rounding: Boolean(b.rounding),
      scope: b.scope || 'own',
      statuses: {},
      createdAt: Date.now()
    };

    const existing = ui.editingReceiptId ? ws().receipts.find((r) => r.id === ui.editingReceiptId) : null;
    receipt.participants.forEach((p) => {
      receipt.statuses[p] = p === receipt.payer ? 'paid' : ((existing && existing.statuses && existing.statuses[p]) || 'unpaid');
    });

    if (existing) {
      ws().receipts[ws().receipts.findIndex((r) => r.id === existing.id)] = receipt;
    } else {
      ws().receipts.unshift(receipt);
      ws().draft = null;
    }
    saveRoot();
    closeAllOverlays();
    switchView('history');
    showToast(ws().settings.lang === 'zh' ? '账单已保存！' : 'Receipt saved!');
  }

  function openReceiptDetail(id) {
    const r = ws().receipts.find((x) => x.id === id);
    if (!r) return;
    const calc = calculateBill(r);
    document.getElementById('detailTitle').textContent = r.title || 'Receipt';
    document.getElementById('detailSub').textContent = `${r.date} · ${r.payer} paid · ${fmt(calc.grandTotal, r.currency)}`;
    const body = document.getElementById('detailBody');
    body.innerHTML = `
      <div class="card-block">
        <div class="block-header">
          <h4 class="block-title">${ws().settings.lang === 'zh' ? '各人应付' : 'Who owes what'}</h4>
          <span class="grand-total">${esc(fmt(calc.grandTotal, r.currency))}</span>
        </div>
        ${r.participants.map((p) => {
          const st = p === r.payer ? 'paid' : ((r.statuses && r.statuses[p]) || 'unpaid');
          const label = st === 'paid' ? (ws().settings.lang === 'zh' ? '已付' : 'Paid') : st === 'pending' ? (ws().settings.lang === 'zh' ? '待确认' : 'Pending') : (ws().settings.lang === 'zh' ? '未付' : 'Unpaid');
          return `
            <div class="detail-share-card">
              <div class="row-card-left">
                <div class="avatar small">${esc(initials(p))}</div>
                <div class="row-info">
                  <div class="row-title">${esc(p)}${p === r.payer ? ` (${ws().settings.lang === 'zh' ? '付款人' : 'Payer'})` : ''}</div>
                  <div class="row-sub">${esc(fmt(calc.shares[p] || 0, r.currency))}</div>
                </div>
              </div>
              ${p === r.payer ? `<span class="status-badge paid">${label}</span>` : `<button type="button" class="status-badge ${st}" style="cursor:pointer;" data-cycle-status="${esc(r.id)}" data-status-person="${esc(p)}">${label} ↻</button>`}
            </div>
          `;
        }).join('')}
      </div>
      <div class="card-block">
        <h4 class="block-title mb-10">${ws().settings.lang === 'zh' ? '项目明细' : 'Items'}</h4>
        ${r.items.map((item) => {
          const line = (parseFloat(item.qty) || 1) * (parseFloat(item.price) || 0);
          const who = item.assignees && item.assignees.length > 0 ? item.assignees.join(', ') : (ws().settings.lang === 'zh' ? '所有人' : 'Everyone');
          return `<div class="detail-item-row"><div><div>${esc(item.name)}${item.qty > 1 ? ` ×${item.qty}` : ''}</div><div class="detail-item-meta">${esc(who)}</div></div><div>${esc(fmt(line, r.currency))}</div></div>`;
        }).join('')}
      </div>
      <div class="sheet-footer stacked">
        <button type="button" class="btn btn-primary btn-lg btn-block" id="btnDetailCopy">${t('copy_summary')}</button>
        <div class="form-grid-2">
          <button type="button" class="btn btn-secondary" id="btnDetailShare">${t('share_link')}</button>
          <button type="button" class="btn btn-secondary" id="btnDetailEdit">${ws().settings.lang === 'zh' ? '编辑' : 'Edit'}</button>
        </div>
        <button type="button" class="btn btn-danger btn-block" id="btnDetailDelete">${t('delete')}</button>
      </div>
    `;
    document.getElementById('btnDetailCopy').onclick = () => copyText(formatWhatsAppText(r), 'WhatsApp summary copied!');
    document.getElementById('btnDetailShare').onclick = () => {
      document.getElementById('shareCodeOutput').value = `${location.origin}${location.pathname}${encodeShareBill(r)}`;
      openOverlay('sheetShareCode');
    };
    document.getElementById('btnDetailEdit').onclick = () => openSplitter(r, r.id);
    document.getElementById('btnDetailDelete').onclick = () => {
      if (!confirm(ws().settings.lang === 'zh' ? '确定删除这张账单？' : 'Delete this receipt?')) return;
      ws().receipts = ws().receipts.filter((x) => x.id !== r.id);
      saveRoot();
      closeAllOverlays();
      renderCurrentView();
      showToast('Receipt deleted');
    };
    openOverlay('sheetDetail');
  }

  function parseReceiptLines(text) {
    return (text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((line) => {
      const cleaned = line.replace(/\b(RM|MYR|SGD|USD|S\$|US\$)\s*/gi, '');
      const priceMatch = cleaned.match(/(\d+(?:[.,]\d{1,2})?)\s*$/);
      if (!priceMatch) return null;
      const rawPrice = parseFloat(priceMatch[1].replace(',', '.'));
      if (isNaN(rawPrice) || rawPrice <= 0) return null;
      let namePart = cleaned.slice(0, priceMatch.index).trim();
      let qty = 1;
      const qtyEnd = namePart.match(/\s+[xX×](\d+)$/);
      const qtyStart = namePart.match(/^(\d+)\s*[xX×]\s+/);
      if (qtyEnd) { qty = Math.max(1, parseInt(qtyEnd[1], 10)); namePart = namePart.slice(0, qtyEnd.index).trim(); }
      else if (qtyStart) { qty = Math.max(1, parseInt(qtyStart[1], 10)); namePart = namePart.slice(qtyStart[0].length).trim(); }
      return { id: uid(), name: namePart || 'Item', qty, price: qty > 1 ? Math.round((rawPrice / qty) * 100) / 100 : rawPrice, assignees: [] };
    }).filter(Boolean);
  }

  async function scanImageWithGemini(file) {
    const key = activeApiKey();
    if (!key) {
      closeAllOverlays();
      switchView('ai');
      return showToast(ws().settings.lang === 'zh' ? '请先添加 Gemini API Key' : 'Add a Gemini API key first');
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
      const modelId = ws().settings.aiModel || 'gemini-2.5-flash-lite';
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Extract receipt items as JSON only: {"title":"store name","svcPct":0,"taxPct":0,"discount":0,"items":[{"name":"item name","qty":1,"price":10.50}]}.' }, { inline_data: { mime_type: file.type || 'image/jpeg', data: base64 } }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });
      if (!res.ok) throw new Error(`API ${res.status}`);
      const data = await res.json();
      const parsed = JSON.parse(data.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
      const bill = createEmptyBill((parsed.items || []).map((i) => ({ id: uid(), name: i.name || 'Item', qty: Math.max(1, Number(i.qty) || 1), price: Math.max(0, Number(i.price) || 0), assignees: [] })));
      if (parsed.title) bill.title = parsed.title;
      if (parsed.svcPct) bill.svcPct = Number(parsed.svcPct);
      if (parsed.taxPct) bill.taxPct = Number(parsed.taxPct);
      if (parsed.discount) bill.discount = Number(parsed.discount);
      openSplitter(bill, null);
      showToast('Receipt scanned!');
    } catch {
      showToast('Scan failed — check key or paste text');
    } finally {
      loader.classList.add('hidden');
    }
  }

  function loadDemoData() {
    const me = ws().settings.myName || 'Zhuan';
    ws().people = [
      { id: uid(), name: 'Wei Ming', note: 'TNG 012-3456789', fav: true },
      { id: uid(), name: 'Aina', note: 'DuitNow Maybank', fav: true },
      { id: uid(), name: 'Jason', note: '', fav: false },
      { id: uid(), name: 'Mei Ling', note: '', fav: false }
    ];
    ws().groups = [{ id: uid(), name: 'Mamak Crew', members: [me, 'Wei Ming', 'Aina', 'Jason'] }];
    ws().receipts = [
      {
        id: uid(), title: 'Mamak Supper @ Bangsar', date: todayISO(), currency: 'RM', payer: me,
        participants: [me, 'Wei Ming', 'Aina', 'Jason'],
        items: [
          { id: uid(), name: 'Maggi Goreng', qty: 2, price: 9.5, assignees: [me, 'Wei Ming'] },
          { id: uid(), name: 'Nasi Lemak Ayam', qty: 1, price: 14.0, assignees: ['Aina'] },
          { id: uid(), name: 'Roti Tisu', qty: 1, price: 8.0, assignees: [] },
          { id: uid(), name: 'Teh Tarik', qty: 3, price: 3.5, assignees: [me, 'Wei Ming', 'Jason'] }
        ],
        svcPct: 0, taxPct: 6, discount: 0, rounding: true, scope: 'own',
        statuses: { [me]: 'paid', 'Wei Ming': 'paid', 'Aina': 'unpaid', 'Jason': 'unpaid' },
        createdAt: Date.now() - 3600000
      },
      {
        id: uid(), title: 'Haidilao Hotpot Night', date: todayISO(), currency: 'RM', payer: me,
        participants: [me, 'Wei Ming', 'Mei Ling'],
        items: [
          { id: uid(), name: 'Soup Base (Dual)', qty: 1, price: 58.0, assignees: [] },
          { id: uid(), name: 'Beef & Pork Platter', qty: 2, price: 42.0, assignees: [] },
          { id: uid(), name: 'Condiment Bar', qty: 3, price: 12.0, assignees: [] }
        ],
        svcPct: 10, taxPct: 6, discount: 20, rounding: false, scope: 'shared',
        statuses: { [me]: 'paid', 'Wei Ming': 'pending', 'Mei Ling': 'unpaid' },
        createdAt: Date.now()
      }
    ];
    saveRoot();
    switchView('history');
    showToast('Demo data loaded!');
  }

  // Optional real Firebase Google Sign-In loader
  async function loadFirebaseScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function tryGoogleSignIn() {
    const raw = (ws().settings.firebaseConfig || '').trim();
    if (!raw) return showToast(ws().settings.lang === 'zh' ? '请先粘贴并保存 Firebase 配置' : 'Paste & save Firebase config first');
    try {
      const cfg = JSON.parse(raw);
      await loadFirebaseScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
      await loadFirebaseScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js');
      const app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(cfg);
      const provider = new window.firebase.auth.GoogleAuthProvider();
      const result = await window.firebase.auth(app).signInWithPopup(provider);
      const user = result.user;
      let acct = root.accounts.find((a) => a.email === user.email);
      if (!acct) {
        acct = { id: `g_${user.uid}`, name: user.displayName || 'Google User', email: user.email, passwordHash: '', provider: 'google', createdAt: Date.now() };
        root.accounts.push(acct);
      }
      root.currentUserId = acct.id;
      ws().settings.myName = acct.name;
      saveRoot();
      applyI18n();
      renderAccount();
      showToast(`Signed in as ${acct.name}`);
    } catch (err) {
      console.error(err);
      showToast('Google Sign-In failed — check Firebase config');
    }
  }

  // EVENT BINDINGS
  function bindEvents() {
    document.querySelectorAll('.nav-item').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.nav)));
    document.getElementById('sheetBackdrop').addEventListener('click', closeAllOverlays);
    document.querySelectorAll('[data-close-sheet]').forEach((btn) => btn.addEventListener('click', closeAllOverlays));

    // Top bar & Settings navigation
    document.getElementById('btnOpenSettings').addEventListener('click', () => switchView('settings'));
    document.getElementById('btnHomeAccountPill').addEventListener('click', () => switchView('account'));
    document.getElementById('btnBackFromSettings').addEventListener('click', () => switchView(ui.lastMainTab || 'home'));
    document.getElementById('btnOpenAccount').addEventListener('click', () => switchView('account'));
    document.getElementById('btnBackFromAccount').addEventListener('click', () => switchView('settings'));
    document.getElementById('btnOpenAiScanning').addEventListener('click', () => switchView('ai'));
    document.getElementById('btnBackFromAi').addEventListener('click', () => switchView('settings'));

    // Currency picker dialog
    document.getElementById('btnOpenCurrencyPicker').addEventListener('click', () => {
      document.getElementById('currencySearch').value = '';
      renderCurrencyList();
      openOverlay('dialogCurrency');
    });
    document.getElementById('currencySearch').addEventListener('input', renderCurrencyList);
    document.getElementById('currencyList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-currency]');
      if (!btn) return;
      ws().settings.currency = btn.dataset.pickCurrency;
      saveRoot();
      closeAllOverlays();
      renderSettings();
      showToast(`Default currency: ${ws().settings.currency}`);
    });
    document.getElementById('btnRefreshCurrencies').addEventListener('click', () => showToast(`Currencies up to date (${CURRENCIES.length})`));

    // Appearance theme
    document.querySelectorAll('[data-theme-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ws().settings.theme = btn.dataset.themeOpt;
        saveRoot();
        applyTheme();
        showToast(ws().settings.lang === 'zh' ? '主题已更新' : 'Theme updated');
      });
    });

    // Save profile in Settings
    document.getElementById('btnSaveSettings').addEventListener('click', () => {
      ws().settings.myName = document.getElementById('settingName').value.trim() || 'Zhuan';
      ws().settings.paymentInfo = document.getElementById('settingPayment').value.trim();
      ws().settings.lang = document.getElementById('settingLang').value;
      saveRoot();
      applyI18n();
      renderSettings();
      showToast(ws().settings.lang === 'zh' ? '资料已保存' : 'Profile saved');
    });

    // Data buttons
    document.getElementById('btnLoadDemo').addEventListener('click', loadDemoData);
    document.getElementById('btnExportData').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(root, null, 2)], { type: 'application/json' });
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
          if (parsed.workspaces) root = parsed;
          else ws().receipts = parsed.receipts || [];
          saveRoot();
          applyTheme();
          applyI18n();
          renderCurrentView();
          showToast('Backup restored!');
        } catch {
          showToast('Invalid backup file');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    document.getElementById('btnClearData').addEventListener('click', () => {
      if (!confirm('Clear all data in this workspace?')) return;
      const key = root.currentUserId || 'guest';
      root.workspaces[key] = emptyWorkspace(currentAccount()?.name || 'Zhuan');
      saveRoot();
      applyTheme();
      applyI18n();
      renderCurrentView();
      showToast('Workspace cleared');
    });

    // Account login / signup
    document.querySelectorAll('[data-auth-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.authMode = b.dataset.authMode;
        renderAccount();
      });
    });
    document.getElementById('formLocalAuth').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('authEmailInput').value.trim().toLowerCase();
      const pass = document.getElementById('authPasswordInput').value;
      const name = document.getElementById('authNameInput').value.trim();
      const hash = await hashPass(pass);

      if (ui.authMode === 'signup') {
        if (root.accounts.some((a) => a.email === email)) {
          return showToast(ws().settings.lang === 'zh' ? '该邮箱已注册，请直接登录' : 'Email already exists — please sign in');
        }
        const acct = { id: `u_${uid()}`, name: name || email.split('@')[0], email, passwordHash: hash, provider: 'local', createdAt: Date.now() };
        root.accounts.push(acct);
        // Copy current guest prefs cleanly to the new account
        const guest = root.workspaces.guest;
        const nw = emptyWorkspace(acct.name);
        if (guest) {
          nw.settings.theme = guest.settings.theme;
          nw.settings.currency = guest.settings.currency;
          nw.settings.lang = guest.settings.lang;
        }
        root.workspaces[acct.id] = nw;
        root.currentUserId = acct.id;
        saveRoot();
        applyTheme();
        applyI18n();
        renderAccount();
        e.target.reset();
        showToast(`Welcome, ${acct.name}!`);
      } else {
        const acct = root.accounts.find((a) => a.email === email && a.passwordHash === hash);
        if (!acct) return showToast(ws().settings.lang === 'zh' ? '邮箱或密码错误' : 'Invalid email or password');
        root.currentUserId = acct.id;
        saveRoot();
        applyTheme();
        applyI18n();
        renderAccount();
        e.target.reset();
        showToast(`Signed in as ${acct.name}`);
      }
    });
    document.getElementById('savedAccountsList').addEventListener('click', (e) => {
      const card = e.target.closest('[data-quick-login]');
      if (!card) return;
      const acct = root.accounts.find((a) => a.id === card.dataset.quickLogin);
      if (!acct) return;
      root.currentUserId = acct.id;
      saveRoot();
      applyTheme();
      applyI18n();
      renderAccount();
      showToast(`Switched to ${acct.name}`);
    });
    document.getElementById('btnSignOut').addEventListener('click', () => {
      root.currentUserId = null;
      saveRoot();
      applyTheme();
      applyI18n();
      renderAccount();
      showToast('Signed out');
    });
    document.getElementById('btnSwitchAccount').addEventListener('click', () => {
      root.currentUserId = null;
      saveRoot();
      applyTheme();
      applyI18n();
      renderAccount();
    });
    document.getElementById('btnSaveFirebaseCfg').addEventListener('click', () => {
      ws().settings.firebaseConfig = document.getElementById('firebaseConfigInput').value.trim();
      saveRoot();
      showToast('Firebase config saved');
    });
    document.getElementById('btnGoogleSignIn').addEventListener('click', tryGoogleSignIn);

    // AI Scanning page
    document.getElementById('btnCycleModel').addEventListener('click', () => {
      const curIdx = AI_MODELS.findIndex((m) => m.id === (ws().settings.aiModel || 'gemini-2.5-flash-lite'));
      ws().settings.aiModel = AI_MODELS[(curIdx + 1) % AI_MODELS.length].id;
      saveRoot();
      renderAiPage();
    });
    document.getElementById('btnAddApiKey').addEventListener('click', () => {
      document.getElementById('apiKeyLabelInput').value = '';
      document.getElementById('apiKeyValueInput').value = '';
      openOverlay('sheetApiKey');
    });
    document.getElementById('formApiKey').addEventListener('submit', (e) => {
      e.preventDefault();
      const label = document.getElementById('apiKeyLabelInput').value.trim() || 'Gemini key';
      const key = document.getElementById('apiKeyValueInput').value.trim();
      if (!key) return;
      ws().settings.apiKeys = (ws().settings.apiKeys || []).map((k) => ({ ...k, active: false }));
      ws().settings.apiKeys.push({ id: uid(), label, key, active: true });
      saveRoot();
      closeAllOverlays();
      applyI18n();
      renderAiPage();
      showToast('API key saved');
    });
    document.getElementById('apiKeysList').addEventListener('click', (e) => {
      const del = e.target.closest('[data-delete-key]');
      if (del) {
        ws().settings.apiKeys = (ws().settings.apiKeys || []).filter((k) => k.id !== del.dataset.deleteKey);
        if (ws().settings.apiKeys.length > 0 && !ws().settings.apiKeys.some((k) => k.active)) ws().settings.apiKeys[0].active = true;
        saveRoot();
        applyI18n();
        renderAiPage();
        return;
      }
      const act = e.target.closest('[data-activate-key]');
      if (act) {
        ws().settings.apiKeys = (ws().settings.apiKeys || []).map((k) => ({ ...k, active: k.id === act.dataset.activateKey }));
        saveRoot();
        renderAiPage();
        showToast('Active key switched');
      }
    });

    // Home actions
    document.getElementById('btnStartManual').addEventListener('click', () => openSplitter(null, null));
    document.getElementById('btnResumeDraft').addEventListener('click', () => openSplitter(ws().draft, null));
    document.getElementById('btnDiscardDraft').addEventListener('click', () => { ws().draft = null; saveRoot(); renderDraftBanner(); });
    document.getElementById('btnOpenScan').addEventListener('click', () => openOverlay('sheetScan'));
    document.getElementById('btnOpenJoin').addEventListener('click', () => {
      document.getElementById('joinCodeInput').value = '';
      document.getElementById('btnImportSharedBill').disabled = true;
      openOverlay('dialogJoin');
    });
    document.getElementById('joinCodeInput').addEventListener('input', (e) => {
      document.getElementById('btnImportSharedBill').disabled = !e.target.value.trim();
    });

    // Debts note link straight to Account
    document.getElementById('debtSharedNote').addEventListener('click', () => switchView('account'));

    // People tab
    document.querySelectorAll('[data-people-tab]').forEach((btn) => btn.addEventListener('click', () => { ui.peopleTab = btn.dataset.peopleTab; renderPeople(); }));
    document.querySelectorAll('[data-people-filter]').forEach((chip) => chip.addEventListener('click', () => { ui.peopleFilter = chip.dataset.peopleFilter; renderPeople(); }));
    document.getElementById('peopleSearch').addEventListener('input', renderPeople);
    document.getElementById('btnAddPerson').addEventListener('click', () => openPersonSheet(null));
    document.getElementById('btnAddFromRecent').addEventListener('click', addFromRecent);
    document.getElementById('btnAddGroup').addEventListener('click', () => openGroupSheet(null));
    document.getElementById('peopleList').addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-toggle-fav]');
      if (favBtn) { e.stopPropagation(); const p = ws().people.find((x) => x.id === favBtn.dataset.toggleFav); if (p) { p.fav = !p.fav; saveRoot(); renderPeople(); } return; }
      const card = e.target.closest('[data-edit-person]');
      if (card) openPersonSheet(card.dataset.editPerson);
    });
    document.getElementById('groupsList').addEventListener('click', (e) => { const c = e.target.closest('[data-edit-group]'); if (c) openGroupSheet(c.dataset.editGroup); });

    document.getElementById('formPerson').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('personEditId').value;
      const name = document.getElementById('personNameInput').value.trim();
      const note = document.getElementById('personNoteInput').value.trim();
      const fav = document.getElementById('personFavInput').checked;
      if (!name) return;
      if (id) { const p = ws().people.find((x) => x.id === id); if (p) Object.assign(p, { name, note, fav }); }
      else ws().people.push({ id: uid(), name, note, fav });
      saveRoot(); closeAllOverlays(); renderPeople(); showToast('Person saved');
    });
    document.getElementById('btnDeletePerson').addEventListener('click', () => {
      ws().people = ws().people.filter((x) => x.id !== document.getElementById('personEditId').value);
      saveRoot(); closeAllOverlays(); renderPeople();
    });

    document.getElementById('groupPeoplePicker').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-group-member]');
      if (!btn) return;
      const name = btn.dataset.toggleGroupMember;
      ui.editingGroupMembers = ui.editingGroupMembers.includes(name) ? ui.editingGroupMembers.filter((m) => m !== name) : [...ui.editingGroupMembers, name];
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
      if (!name || ui.editingGroupMembers.length === 0) return showToast('Enter a name and select at least 1 member');
      if (id) { const g = ws().groups.find((x) => x.id === id); if (g) Object.assign(g, { name, members: [...ui.editingGroupMembers] }); }
      else ws().groups.push({ id: uid(), name, members: [...ui.editingGroupMembers] });
      saveRoot(); closeAllOverlays(); renderPeople(); showToast('Group saved');
    });
    document.getElementById('btnDeleteGroup').addEventListener('click', () => {
      ws().groups = ws().groups.filter((x) => x.id !== document.getElementById('groupEditId').value);
      saveRoot(); closeAllOverlays(); renderPeople();
    });

    // History & Debts
    document.getElementById('historySearch').addEventListener('input', renderHistory);
    document.querySelectorAll('[data-history-filter]').forEach((c) => c.addEventListener('click', () => { ui.historyFilter = c.dataset.historyFilter; renderHistory(); }));
    document.getElementById('historyList').addEventListener('click', (e) => { const c = e.target.closest('[data-open-receipt]'); if (c) openReceiptDetail(c.dataset.openReceipt); });
    document.querySelectorAll('[data-debt-scope]').forEach((b) => b.addEventListener('click', () => { ui.debtScope = b.dataset.debtScope; ui.debtFilter = 'all'; renderDebts(); }));
    document.getElementById('btnToggleDebtDirection').addEventListener('click', () => { ui.debtDirection = ui.debtDirection === 'owed' ? 'owe' : 'owed'; renderDebts(); });
    document.querySelectorAll('[data-debt-filter]').forEach((c) => c.addEventListener('click', () => { ui.debtFilter = c.dataset.debtFilter; renderDebts(); }));
    document.getElementById('debtsList').addEventListener('click', (e) => { const c = e.target.closest('[data-open-receipt]'); if (c) openReceiptDetail(c.dataset.openReceipt); });

    document.getElementById('detailBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cycle-status]');
      if (!btn) return;
      const r = ws().receipts.find((x) => x.id === btn.dataset.cycleStatus);
      const person = btn.dataset.statusPerson;
      if (!r || !person) return;
      r.statuses = r.statuses || {};
      const cur = r.statuses[person] || 'unpaid';
      r.statuses[person] = cur === 'unpaid' ? 'pending' : (cur === 'pending' ? 'paid' : 'unpaid');
      saveRoot();
      openReceiptDetail(r.id);
      renderHistory();
      renderDebts();
    });

    // Splitter
    document.getElementById('billTitleInput').addEventListener('input', (e) => { ui.splitter.title = e.target.value; persistDraft(); });
    document.getElementById('billDateInput').addEventListener('change', (e) => { ui.splitter.date = e.target.value; persistDraft(); });
    document.getElementById('billPayerSelect').addEventListener('change', (e) => { ui.splitter.payer = e.target.value; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billCurrencySelect').addEventListener('change', (e) => { ui.splitter.currency = e.target.value; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billSvcInput').addEventListener('input', (e) => { ui.splitter.svcPct = parseFloat(e.target.value) || 0; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billTaxInput').addEventListener('input', (e) => { ui.splitter.taxPct = parseFloat(e.target.value) || 0; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billDiscountInput').addEventListener('input', (e) => { ui.splitter.discount = parseFloat(e.target.value) || 0; renderSplitterSummary(); persistDraft(); });
    document.getElementById('billRoundingInput').addEventListener('change', (e) => { ui.splitter.rounding = e.target.checked; renderSplitterSummary(); persistDraft(); });

    document.querySelectorAll('[data-set-svc]').forEach((b) => b.addEventListener('click', () => { ui.splitter.svcPct = parseFloat(b.dataset.setSvc); document.getElementById('billSvcInput').value = ui.splitter.svcPct; renderSplitterSummary(); persistDraft(); }));
    document.querySelectorAll('[data-set-tax]').forEach((b) => b.addEventListener('click', () => { ui.splitter.taxPct = parseFloat(b.dataset.setTax); document.getElementById('billTaxInput').value = ui.splitter.taxPct; renderSplitterSummary(); persistDraft(); }));

    document.getElementById('billPeopleList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bill-toggle-person]');
      if (!btn) return;
      const name = btn.dataset.billTogglePerson;
      if (ui.splitter.participants.includes(name)) {
        if (ui.splitter.participants.length <= 1) return;
        ui.splitter.participants = ui.splitter.participants.filter((p) => p !== name);
        ui.splitter.items.forEach((i) => { if (i.assignees) i.assignees = i.assignees.filter((a) => a !== name); });
      } else ui.splitter.participants.push(name);
      renderSplitter(); persistDraft();
    });
    document.getElementById('billGroupTemplatesRow').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bill-apply-group]');
      if (!btn) return;
      const g = ws().groups.find((x) => x.id === btn.dataset.billApplyGroup);
      if (!g) return;
      g.members.forEach((m) => { if (!ui.splitter.participants.includes(m)) ui.splitter.participants.push(m); });
      renderSplitter(); persistDraft(); showToast(`${g.name} added`);
    });
    document.getElementById('btnBillAddPerson').addEventListener('click', () => {
      const inp = document.getElementById('billNewPersonInput');
      const name = inp.value.trim();
      if (!name) return;
      if (!ui.splitter.participants.includes(name)) ui.splitter.participants.push(name);
      inp.value = ''; renderSplitter(); persistDraft();
    });
    document.getElementById('billNewPersonInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); document.getElementById('btnBillAddPerson').click(); } });

    const addItemRow = () => { ui.splitter.items.push({ id: uid(), name: '', qty: 1, price: '', assignees: [] }); renderSplitter(); persistDraft(); };
    document.getElementById('btnAddItemRow').addEventListener('click', addItemRow);
    document.getElementById('btnAddItemBottom').addEventListener('click', addItemRow);
    document.getElementById('btnQuickPasteFromSplitter').addEventListener('click', () => openOverlay('sheetScan'));

    document.getElementById('billItemsList').addEventListener('input', (e) => {
      const card = e.target.closest('[data-item-id]');
      if (!card) return;
      const item = ui.splitter.items.find((i) => i.id === card.dataset.itemId);
      const field = e.target.dataset.itemField;
      if (!item || !field) return;
      item[field] = e.target.value; renderSplitterSummary(); persistDraft();
    });
    document.getElementById('billItemsList').addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-item]');
      if (rem) {
        if (ui.splitter.items.length <= 1) ui.splitter.items[0] = { id: uid(), name: '', qty: 1, price: '', assignees: [] };
        else ui.splitter.items = ui.splitter.items.filter((i) => i.id !== rem.dataset.removeItem);
        renderSplitter(); persistDraft(); return;
      }
      const evBtn = e.target.closest('[data-assign-everyone]');
      if (evBtn) { const i = ui.splitter.items.find((x) => x.id === evBtn.dataset.assignEveryone); if (i) i.assignees = []; renderSplitter(); persistDraft(); return; }
      const pBtn = e.target.closest('[data-assign-person]');
      if (pBtn) {
        const item = ui.splitter.items.find((i) => i.id === pBtn.dataset.assignItem);
        if (!item) return;
        item.assignees = Array.isArray(item.assignees) ? item.assignees : [];
        const p = pBtn.dataset.assignPerson;
        item.assignees = item.assignees.includes(p) ? item.assignees.filter((a) => a !== p) : [...item.assignees, p];
        renderSplitter(); persistDraft();
      }
    });

    document.getElementById('btnSaveBill').addEventListener('click', saveCurrentBill);
    document.getElementById('btnCopyBillSummary').addEventListener('click', () => copyText(formatWhatsAppText(ui.splitter), 'WhatsApp summary copied!'));
    document.getElementById('btnShareBillCode').addEventListener('click', () => {
      document.getElementById('shareCodeOutput').value = `${location.origin}${location.pathname}${encodeShareBill(ui.splitter)}`;
      openOverlay('sheetShareCode');
    });
    document.getElementById('btnCopyShareCode').addEventListener('click', () => copyText(document.getElementById('shareCodeOutput').value, 'Share code copied!'));

    // Scan / Paste
    document.getElementById('uploadZone').addEventListener('click', () => document.getElementById('receiptFileInput').click());
    document.getElementById('receiptFileInput').addEventListener('change', (e) => { const f = e.target.files?.[0]; if (f) scanImageWithGemini(f); e.target.value = ''; });
    document.getElementById('btnParsePasted').addEventListener('click', () => {
      const items = parseReceiptLines(document.getElementById('pasteReceiptText').value);
      if (items.length === 0) return showToast('No items found — put price at end of each line');
      document.getElementById('pasteReceiptText').value = '';
      openSplitter(createEmptyBill(items), null);
      showToast(`Parsed ${items.length} items`);
    });

    // Join shared bill
    document.getElementById('btnImportSharedBill').addEventListener('click', () => {
      try {
        const parsed = decodeShareBill(document.getElementById('joinCodeInput').value);
        ws().receipts.unshift({ ...parsed, id: uid(), scope: 'shared', statuses: Object.fromEntries(parsed.participants.map((p) => [p, p === parsed.payer ? 'paid' : 'unpaid'])), createdAt: Date.now() });
        saveRoot();
        closeAllOverlays();
        ui.debtScope = 'shared';
        switchView('debts');
        showToast('Shared bill imported!');
      } catch {
        showToast('Invalid share code');
      }
    });
  }

  function checkUrlHashImport() {
    if (location.hash && location.hash.startsWith('#bill=')) {
      try {
        const parsed = decodeShareBill(location.hash);
        ws().receipts.unshift({ ...parsed, id: uid(), scope: 'shared', statuses: Object.fromEntries(parsed.participants.map((p) => [p, p === parsed.payer ? 'paid' : 'unpaid'])), createdAt: Date.now() });
        saveRoot();
        history.replaceState(null, '', location.pathname);
        ui.debtScope = 'shared';
        switchView('debts');
        showToast('Shared bill imported from link!');
      } catch { /* ignore */ }
    }
  }

  // Init
  applyTheme();
  applyI18n();
  bindEvents();
  renderCurrentView();
  checkUrlHashImport();
})();
