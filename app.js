/* ==========================================================================
   BillCraft (账单工坊) — Interactive Client-Side Invoice Engine
   100% localStorage persistence, live A4 preview, bilingual UI & documents,
   3 studio templates, client/item libraries, CSV/JSON exports, Pro gating.
   ========================================================================== */
(function () {
  'use strict';

  const CONFIG = window.BILLCRAFT_CONFIG || {};
  const STORAGE_KEYS = {
    draft: 'billcraft_draft_v1',
    records: 'billcraft_records_v1',
    clients: 'billcraft_clients_v1',
    presets: 'billcraft_presets_v1',
    senderDefault: 'billcraft_sender_default_v1',
    lang: 'billcraft_lang_v1',
    pro: 'billcraft_pro_v1',
  };

  const CURRENCIES = {
    CNY: { symbol: '¥', decimals: 2, locale: 'zh-CN' },
    USD: { symbol: '$', decimals: 2, locale: 'en-US' },
    JPY: { symbol: '¥', decimals: 0, locale: 'ja-JP' },
    EUR: { symbol: '€', decimals: 2, locale: 'de-DE' },
    GBP: { symbol: '£', decimals: 2, locale: 'en-GB' },
    HKD: { symbol: 'HK$', decimals: 2, locale: 'zh-HK' },
  };

  const UI_TEXT = {
    zh: {
      brandTag: '本地隐私 · 无需注册',
      navHistory: '账单记录',
      navHistoryShort: '记录',
      navLibrary: '客户/项目库',
      navUpgrade: '升级 Pro',
      navProActive: 'Pro 已激活',
      navExportPdf: '导出 PDF',
      heroTitle: '几秒做出让客户秒付的专业报价单与发票',
      heroSubtitle: '无需注册登录，所有账单数据仅保存在你的浏览器本地。支持多币种、税率折扣与一键导出纯净 A4 PDF。',
      metaLocal: '100% 本地隐私',
      metaCurrencies: '6 种常用币种',
      metaA4: 'A4 印刷级排版',
      tabEditor: '编辑账单',
      tabPreview: '实时预览',
      btnSave: '保存记录',
      btnNew: '新建空白',
      autoSaved: '已自动保存',
      secDocMeta: '单据信息',
      statusDraft: '草稿',
      statusSent: '已发送',
      statusPaid: '已收款',
      statusOverdue: '已逾期',
      lblDocType: '单据类型',
      optInvoice: '发票 INVOICE',
      optQuote: '报价单 QUOTE',
      optReceipt: '收据 RECEIPT',
      lblDocNumber: '编号',
      lblCurrency: '币种',
      lblIssueDate: '开具日期',
      lblDueDate: '到期日期 / 有效期',
      secFrom: '收款方（你）',
      btnSetDefault: '设为默认',
      btnUploadLogo: '上传 Logo',
      btnRemoveLogo: '移除',
      logoHint: '建议 PNG/SVG 透明底，仅保存在本地浏览器',
      lblSenderName: '公司 / 个人姓名',
      lblEmail: '邮箱',
      lblSenderDetails: '地址、电话、税号等（换行显示）',
      secTo: '付款方（客户）',
      btnPickClient: '选择客户',
      btnSaveClient: '存入客户库',
      lblClientName: '客户名称 / 公司',
      lblClientDetails: '联系人、地址、税号等（换行显示）',
      secItems: '费用明细',
      btnInsertPreset: '插入常用项',
      btnAddItem: '添加一行',
      secAdjustments: '折扣、税费与定金',
      lblDiscount: '折扣',
      lblTaxRate: '税率 (%)',
      lblTaxLabel: '税项名称（如 增值税 / 消費税込 / VAT）',
      lblDeposit: '已收定金 / 预付款',
      secNotes: '付款方式与备注',
      lblPaymentInfo: '收款账户 / 付款链接说明',
      lblNotes: '条款 / 致谢备注',
      lblSignature: '签字 / 落款（留空则隐藏）',
      secStyle: '版式与配色',
      lblShowBranding: '底部品牌水印',
      tplClassic: '经典账本',
      tplEditorial: '衬线画刊',
      tplMinimal: '极简等宽',
      lblAccentColor: '主题墨色',
      previewLabel: 'A4 实时预览',
      optDocLangSame: '单据跟随界面语言',
      btnCopyText: '复制摘要',
      btnPrintPdf: '打印 / 存为 PDF',
      featHeading: '专为自由职业者、独立开发者与小型工作室打造',
      featSub: '抛弃难调的 Word 表格和收费昂贵的 SaaS 订阅，把精力留给真正赚钱的交付工作。',
      f1Title: '零上传，绝对隐私',
      f1Desc: '客户资料、报价金额与银行信息全部保存在你的本地浏览器中，不经过任何第三方服务器。',
      f2Title: '跨境接单双语切换',
      f2Desc: '一键输出纯中文、纯英文或中英双语单据，原生适配 CNY / USD / JPY / EUR / GBP / HKD。',
      f3Title: '精确 A4 打印级 PDF',
      f3Desc: '内置专门调校的印刷样式表与等宽数字对齐，导出 PDF 时自动隐藏界面按钮，零错位。',
      f4Title: '复用客户与项目库',
      f4Desc: '老客户与高频服务项一键填入，下次开票 10 秒完成，还能追踪草稿、已发送、已收款状态。',
      f5Title: '定金与税率自动算',
      f5Desc: '支持百分比/固定金额折扣、自定义税种标签（VAT/消費税/增值税）和已收定金自动扣减尾款。',
      f6Title: '数据随时带走',
      f6Desc: '支持导出 CSV 账单汇总表与 JSON 全量备份，不受平台绑定，换电脑也能一键恢复。',
      priceHeading: '一次买断，拒绝无休止的月度订阅',
      priceSub: '免费版已经能搞定日常开票；需要去水印、多模板和高效复用的专业人士可升级 Pro。',
      tierFree: '免费版 Free',
      periodForever: '永久免费',
      freeF1: '无限量制作报价单 / 发票 / 收据',
      freeF2: '经典账本 A4 模板与 PDF 导出',
      freeF3: '中英双语切换与 6 种常用货币',
      freeF4: '折扣、税率与已收定金自动计算',
      freeF5: '自定义上传品牌 Logo',
      freeF6: '最多保存 5 条本地账单记录（含底部品牌标识）',
      ctaFree: '继续免费使用',
      tierPro: '专业买断版 Pro',
      tagBestValue: '早鸟特惠',
      periodOnce: '一次买断',
      proF1: '包含免费版全部功能',
      proF2: '一键移除底部品牌水印，更显专业',
      proF3: '解锁全部 3 套版式（衬线画刊 / 极简等宽）',
      proF4: '解锁全部品牌主题墨色',
      proF5: '无限账单记录、客户库与常用项目预设',
      proF6: 'CSV 财务汇总导出 & JSON 全量备份恢复',
      ctaPro: '解锁 Pro 买断版',
      faqHeading: '常见问题',
      faq1Q: '我的客户数据和金额会上传到云端吗？',
      faq1A: '不会。账单工坊是纯前端工具，所有输入内容、Logo 和历史记录都只存储在你当前浏览器的 localStorage 中。你也可以随时导出 JSON 备份。',
      faq2Q: '如何导出最清晰的 A4 PDF 发票？',
      faq2A: '点击右上角“导出 PDF”，在浏览器打印对话框中将目标打印机设为“另存为 PDF”，纸张尺寸选择 A4，并取消勾选“页眉和页脚”即可得到零边距印刷级 PDF。',
      faq3Q: '生成的发票能替代税务局开具的正规增值税发票吗？',
      faq3A: '本工具生成的是商业对账单、报价单、收据以及跨境自由职业常用的 Commercial Invoice（形式发票），适合向客户请款与记账；如需中国大陆税务发票，请使用电子税务局官方系统。',
      faq4Q: '更换电脑或浏览器后，Pro 授权还能用吗？',
      faq4A: '可以。购买后获得的授权码可在你自己的设备上重复激活使用，同时通过 JSON 导入即可迁移历史账单与客户库。',
      footerTool: '发票工具',
      footerPricing: '价格',
      footerFaq: '常见问题',
      footerContact: '联系支持',
      historyTitle: '账单记录',
      searchHistoryPh: '搜索编号或客户名称...',
      btnExportCsv: '导出 CSV',
      btnExportJson: '备份 JSON',
      btnImportJson: '导入备份',
      btnDone: '完成',
      libraryTitle: '客户与常用项目库',
      tabClients: '客户库',
      tabItems: '常用项目',
      clientLibHint: '点击“填入”即可自动填充当前账单付款方',
      btnSaveCurrentClient: '保存当前客户',
      lblPresetName: '服务/商品名称',
      lblPresetRate: '默认单价',
      btnAddPreset: '添加到常用库',
      proModalTitle: '升级账单工坊 Pro',
      proCalloutTitle: '一次性买断，终身使用',
      proCalloutSub: '去水印 · 全部 3 套模板 · 无限客户与记录 · CSV/JSON 导出',
      btnBuyCn: '前往爱发电购买（¥29 永久买断）',
      btnBuyGlobal: 'Checkout (International)',
      orActivateKey: '或输入授权码激活',
      lblLicenseKey: 'Pro 授权码',
      btnActivate: '激活',
      proActiveMsg: 'Pro 授权已激活，所有高级功能已解锁。',
      btnDeactivate: '退出授权',
      itemTitlePh: '项目 / 服务名称',
      itemDescPh: '补充说明（可选，如交付范围/工时）',
      itemQtyLbl: '数量',
      itemRateLbl: '单价',
      toastSaved: '已保存到账单记录',
      toastNewDoc: '已新建空白单据',
      toastCopied: '已复制账单摘要到剪贴板',
      toastDefaultSaved: '已保存为默认收款方信息',
      toastClientSaved: '已存入客户库',
      toastClientApplied: '已填入客户信息',
      toastPresetAdded: '已添加到常用项目库',
      toastPresetInserted: '已插入到费用明细',
      toastProRequired: '此功能为 Pro 专享，请先解锁',
      toastFreeLimit: '免费版最多保存 5 条记录，升级 Pro 可无限保存',
      toastKeyEmpty: '请输入授权码',
      toastKeyInvalid: '授权码无效，请检查格式或联系支持',
      toastKeyOk: 'Pro 授权已激活！',
      toastKeyDemo: '已进入 Pro 体验模式（演示授权码）',
      toastBackupOk: '备份已恢复',
      toastBackupErr: '备份文件格式不正确',
      toastNeedClientName: '请先填写客户名称',
      toastNeedPresetName: '请填写项目名称',
      noRecords: '暂无保存的账单记录。点击编辑器左上角“保存记录”即可归档。',
      noClients: '客户库为空。填写客户信息后点击“保存当前客户”。',
      noPresets: '暂无常用项目。在上方添加高频服务项即可一键复用。',
      statTotalCount: '单据总数',
      statPaid: '已收款总额',
      statPending: '待收款总额',
      btnLoad: '打开',
      btnDup: '复制',
      btnDel: '删除',
      btnApply: '填入',
      btnInsert: '插入',
      demoNoticeHtml: '<strong>站长提示（上线前必看）：</strong>当前尚未在 <code>config.js</code> 中填入真实收款链接，因此隐藏了付款按钮。测试 Pro 体验请输入演示授权码：<code>BC-PRO-2026-DEMO</code>',
      confirmReset: '当前未保存的修改将被清空，确认新建空白单据？',
    },
    en: {
      brandTag: 'Local & Private · No Sign-up',
      navHistory: 'History',
      navHistoryShort: 'History',
      navLibrary: 'Clients & Items',
      navUpgrade: 'Upgrade Pro',
      navProActive: 'Pro Active',
      navExportPdf: 'Export PDF',
      heroTitle: 'Clean invoices & quotes that get you paid faster',
      heroSubtitle: 'No account needed. Everything stays privately in your browser. Multi-currency, tax/discount math, and crisp A4 PDF export.',
      metaLocal: '100% Local Privacy',
      metaCurrencies: '6 Currencies',
      metaA4: 'Print-Ready A4',
      tabEditor: 'Edit',
      tabPreview: 'Preview',
      btnSave: 'Save',
      btnNew: 'New Blank',
      autoSaved: 'Saved locally',
      secDocMeta: 'Document Details',
      statusDraft: 'Draft',
      statusSent: 'Sent',
      statusPaid: 'Paid',
      statusOverdue: 'Overdue',
      lblDocType: 'Type',
      optInvoice: 'Invoice',
      optQuote: 'Quote',
      optReceipt: 'Receipt',
      lblDocNumber: 'Number',
      lblCurrency: 'Currency',
      lblIssueDate: 'Issue Date',
      lblDueDate: 'Due / Valid Until',
      secFrom: 'From (You)',
      btnSetDefault: 'Set Default',
      btnUploadLogo: 'Upload Logo',
      btnRemoveLogo: 'Remove',
      logoHint: 'PNG/SVG recommended. Stored locally only.',
      lblSenderName: 'Business / Your Name',
      lblEmail: 'Email',
      lblSenderDetails: 'Address, phone, tax ID (multi-line)',
      secTo: 'Bill To (Client)',
      btnPickClient: 'Pick Client',
      btnSaveClient: 'Save Client',
      lblClientName: 'Client / Company',
      lblClientDetails: 'Contact, address, tax ID (multi-line)',
      secItems: 'Line Items',
      btnInsertPreset: 'Insert Preset',
      btnAddItem: 'Add Row',
      secAdjustments: 'Discount, Tax & Deposit',
      lblDiscount: 'Discount',
      lblTaxRate: 'Tax Rate (%)',
      lblTaxLabel: 'Tax Label (VAT / GST / Sales Tax)',
      lblDeposit: 'Deposit Already Paid',
      secNotes: 'Payment & Notes',
      lblPaymentInfo: 'Bank Details / Payment Instructions',
      lblNotes: 'Terms / Thank-you Note',
      lblSignature: 'Authorized Signature Name',
      secStyle: 'Template & Accent',
      lblShowBranding: 'Footer branding',
      tplClassic: 'Classic Ledger',
      tplEditorial: 'Editorial Serif',
      tplMinimal: 'Minimal Mono',
      lblAccentColor: 'Ink Accent',
      previewLabel: 'Live A4 Preview',
      optDocLangSame: 'Match UI Language',
      btnCopyText: 'Copy Summary',
      btnPrintPdf: 'Print / Save PDF',
      featHeading: 'Built for freelancers, indie makers & lean studios',
      featSub: 'Skip clunky Word tables and bloated monthly billing apps. Send polished documents in seconds.',
      f1Title: 'Zero Uploads, Private by Design',
      f1Desc: 'Client records, pricing, and bank details remain inside your browser localStorage — never on our servers.',
      f2Title: 'Bilingual Cross-Border Ready',
      f2Desc: 'Switch effortlessly between English, Chinese, or bilingual documents with CNY, USD, JPY, EUR, GBP & HKD.',
      f3Title: 'Crisp A4 Print-to-PDF',
      f3Desc: 'Purpose-built print CSS with tabular numeric alignment removes all UI chrome for spotless PDF output.',
      f4Title: 'Reusable Client & Item Library',
      f4Desc: 'Autofill repeat clients and standard service rates in one click and track Draft, Sent, Paid, and Overdue.',
      f5Title: 'Smart Tax, Discount & Deposit',
      f5Desc: 'Combine percent or flat discounts, custom tax labels, and deposits to show exact balance due.',
      f6Title: 'Full Data Portability',
      f6Desc: 'Export invoice ledgers to CSV and keep full JSON backups you can restore on any machine.',
      priceHeading: 'Pay once. Never rent your invoice tool.',
      priceSub: 'The free tier handles everyday billing. Upgrade to Pro for clean white-label PDFs, all templates, and unlimited records.',
      tierFree: 'Free',
      periodForever: 'Forever free',
      freeF1: 'Unlimited invoices, quotes & receipts',
      freeF2: 'Classic Ledger A4 template & PDF export',
      freeF3: 'English/Chinese UI & 6 currencies',
      freeF4: 'Discounts, tax rates & deposit tracking',
      freeF5: 'Custom logo upload',
      freeF6: 'Up to 5 saved records (small footer credit)',
      ctaFree: 'Continue Free',
      tierPro: 'Pro Lifetime',
      tagBestValue: 'Early Bird',
      periodOnce: 'One-time',
      proF1: 'Everything in Free',
      proF2: 'Remove footer branding for clean white-label PDFs',
      proF3: 'Unlock all 3 studio templates (Editorial & Minimal)',
      proF4: 'Unlock all curated ink accent colors',
      proF5: 'Unlimited saved invoices, clients & item presets',
      proF6: 'CSV ledger export & JSON full backup/restore',
      ctaPro: 'Unlock Pro Lifetime',
      faqHeading: 'Frequently Asked Questions',
      faq1Q: 'Is my client or financial data sent to a server?',
      faq1A: 'No. BillCraft runs 100% locally in your browser using localStorage. You can export a JSON backup at any time.',
      faq2Q: 'How do I get the sharpest A4 PDF?',
      faq2A: 'Click Export PDF, select "Save as PDF", pick A4 paper size, and disable browser headers/footers for edge-to-edge layout.',
      faq3Q: 'Is this compliant with government e-invoicing portals?',
      faq3A: 'BillCraft generates commercial invoices, quotes, and receipts ideal for freelancers, agencies, and cross-border B2B billing. Use official tax portals where legally required.',
      faq4Q: 'Can I use my Pro license across devices?',
      faq4A: 'Yes. Activate your key on your own browsers and transfer records using JSON export/import.',
      footerTool: 'Invoice Tool',
      footerPricing: 'Pricing',
      footerFaq: 'FAQ',
      footerContact: 'Support',
      historyTitle: 'Saved Invoices',
      searchHistoryPh: 'Search number or client...',
      btnExportCsv: 'Export CSV',
      btnExportJson: 'Backup JSON',
      btnImportJson: 'Import JSON',
      btnDone: 'Done',
      libraryTitle: 'Clients & Item Presets',
      tabClients: 'Clients',
      tabItems: 'Item Presets',
      clientLibHint: 'Click Apply to fill the current client section',
      btnSaveCurrentClient: 'Save Current Client',
      lblPresetName: 'Service / Product Name',
      lblPresetRate: 'Default Rate',
      btnAddPreset: 'Add Preset',
      proModalTitle: 'Upgrade to BillCraft Pro',
      proCalloutTitle: 'One-time payment, lifetime access',
      proCalloutSub: 'No watermark · All 3 templates · Unlimited records · CSV/JSON',
      btnBuyCn: 'Buy on Afdian (¥29 Lifetime)',
      btnBuyGlobal: 'Checkout (International)',
      orActivateKey: 'Or activate with license key',
      lblLicenseKey: 'Pro License Key',
      btnActivate: 'Activate',
      proActiveMsg: 'Pro license is active. All features unlocked.',
      btnDeactivate: 'Deactivate',
      itemTitlePh: 'Service or item name',
      itemDescPh: 'Optional details or deliverables',
      itemQtyLbl: 'Qty',
      itemRateLbl: 'Rate',
      toastSaved: 'Saved to invoice history',
      toastNewDoc: 'Created blank document',
      toastCopied: 'Summary copied to clipboard',
      toastDefaultSaved: 'Saved as default sender profile',
      toastClientSaved: 'Saved to client library',
      toastClientApplied: 'Client info applied',
      toastPresetAdded: 'Preset added to library',
      toastPresetInserted: 'Preset inserted into line items',
      toastProRequired: 'This is a Pro feature. Upgrade to unlock.',
      toastFreeLimit: 'Free plan saves up to 5 records. Upgrade to Pro for unlimited.',
      toastKeyEmpty: 'Please enter a license key',
      toastKeyInvalid: 'Invalid license key. Check formatting or contact support.',
      toastKeyOk: 'Pro license activated!',
      toastKeyDemo: 'Pro demo mode unlocked!',
      toastBackupOk: 'Backup restored successfully',
      toastBackupErr: 'Invalid backup JSON file',
      toastNeedClientName: 'Please enter a client name first',
      toastNeedPresetName: 'Please enter a preset name',
      noRecords: 'No saved records yet. Click "Save" in the editor toolbar to archive.',
      noClients: 'No saved clients yet. Fill client info and click "Save Current Client".',
      noPresets: 'No item presets yet. Add frequent services above for one-click reuse.',
      statTotalCount: 'Documents',
      statPaid: 'Total Paid',
      statPending: 'Outstanding',
      btnLoad: 'Open',
      btnDup: 'Clone',
      btnDel: 'Delete',
      btnApply: 'Apply',
      btnInsert: 'Insert',
      demoNoticeHtml: '<strong>Owner setup note:</strong> No live checkout URL is set in <code>config.js</code> yet. To preview Pro features right now, enter demo key: <code>BC-PRO-2026-DEMO</code>',
      confirmReset: 'Start a fresh blank document? Unsaved changes will be cleared.',
    },
  };

  const DOC_LABELS = {
    zh: {
      invoice: '商业发票',
      quote: '项目报价单',
      receipt: '收款收据',
      billTo: '付款方',
      issueDate: '开具日期',
      dueDate: '到期日期',
      validUntil: '有效期至',
      status: '状态',
      item: '服务 / 项目说明',
      qty: '数量',
      rate: '单价',
      amount: '金额',
      subtotal: '小计',
      discount: '折扣',
      tax: '税费',
      total: '合计金额',
      deposit: '已付定金',
      balance: '应付尾款',
      payment: '付款方式',
      notes: '备注条款',
      signature: '授权签字 / 落款',
      statusMap: { draft: '草稿', sent: '已发送', paid: '已收款', overdue: '已逾期' },
    },
    en: {
      invoice: 'INVOICE',
      quote: 'QUOTE',
      receipt: 'RECEIPT',
      billTo: 'BILL TO',
      issueDate: 'Issue Date',
      dueDate: 'Due Date',
      validUntil: 'Valid Until',
      status: 'Status',
      item: 'DESCRIPTION',
      qty: 'QTY',
      rate: 'RATE',
      amount: 'AMOUNT',
      subtotal: 'Subtotal',
      discount: 'Discount',
      tax: 'Tax',
      total: 'Total',
      deposit: 'Deposit Paid',
      balance: 'Balance Due',
      payment: 'PAYMENT DETAILS',
      notes: 'NOTES & TERMS',
      signature: 'Authorized Signature',
      statusMap: { draft: 'DRAFT', sent: 'SENT', paid: 'PAID', overdue: 'OVERDUE' },
    },
    bilingual: {
      invoice: '发票 INVOICE',
      quote: '报价单 QUOTE',
      receipt: '收据 RECEIPT',
      billTo: '付款方 BILL TO',
      issueDate: '开具 / Issued',
      dueDate: '到期 / Due',
      validUntil: '有效 / Valid',
      status: '状态 / Status',
      item: '项目说明 DESCRIPTION',
      qty: '数量 QTY',
      rate: '单价 RATE',
      amount: '金额 AMOUNT',
      subtotal: '小计 Subtotal',
      discount: '折扣 Discount',
      tax: '税费 Tax',
      total: '合计 Total',
      deposit: '已付定金 Deposit',
      balance: '应付尾款 Balance Due',
      payment: '付款方式 PAYMENT DETAILS',
      notes: '备注条款 NOTES & TERMS',
      signature: '签字落款 Authorized Signature',
      statusMap: { draft: '草稿 DRAFT', sent: '已发送 SENT', paid: '已收款 PAID', overdue: '已逾期 OVERDUE' },
    },
  };

  /* -------------------- State -------------------- */
  let state = {
    lang: loadJSON(STORAGE_KEYS.lang, 'zh'),
    isPro: Boolean(loadJSON(STORAGE_KEYS.pro, null)?.valid),
    proMeta: loadJSON(STORAGE_KEYS.pro, null),
    doc: null,
    records: loadJSON(STORAGE_KEYS.records, []),
    clients: loadJSON(STORAGE_KEYS.clients, []),
    presets: loadJSON(STORAGE_KEYS.presets, []),
    zoom: 1,
    activeLibTab: 'clients',
  };

  function todayISO(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function makeId(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // storage quota fallback silently
    }
  }

  function defaultSampleDoc(lang = 'zh') {
    const senderDefault = loadJSON(STORAGE_KEYS.senderDefault, null);
    if (lang === 'en') {
      return {
        id: makeId('doc'),
        type: 'invoice',
        number: 'INV-2026-014',
        status: 'sent',
        currency: 'USD',
        issueDate: todayISO(0),
        dueDate: todayISO(14),
        docLang: 'same',
        senderName: senderDefault?.name || 'Northwind Design Studio',
        senderEmail: senderDefault?.email || 'billing@northwind.studio',
        senderDetails: senderDefault?.details || '408 Market Street, Suite 600\nSan Francisco, CA 94105\nTax ID: 84-2910442',
        logoDataUrl: senderDefault?.logoDataUrl || '',
        clientName: 'Kanso Labs Inc.',
        clientEmail: 'ap@kansolabs.io',
        clientDetails: 'Attn: Maya Sato\n2-14-8 Shibuya, Tokyo 150-0002',
        items: [
          { id: makeId('it'), title: 'Marketing Site UI/UX Redesign', desc: 'Landing page, pricing table, responsive states & design tokens', qty: 1, rate: 2800 },
          { id: makeId('it'), title: 'Frontend Implementation', desc: 'Production HTML/CSS/JS handoff + print & SEO optimization', qty: 18, rate: 95 },
          { id: makeId('it'), title: 'Brand Icon Set (24 Custom SVGs)', desc: 'Outlined & filled monochrome icon variants', qty: 1, rate: 350 },
        ],
        discountValue: 5,
        discountType: 'percent',
        taxRate: 0,
        taxLabel: 'Tax',
        depositPaid: 1000,
        paymentInfo: 'Wise / Bank Wire (USD)\nAccount Name: Northwind Design Studio\nRouting: 021000021 · Account: 4820-1920-04\nReference: INV-2026-014',
        notes: 'Thank you for your business. Payment is kindly requested within 14 days of the issue date.',
        signatureName: 'Alex Chen',
        template: 'classic',
        accentColor: '#171715',
        accentSoft: '#F3F2EE',
        showWatermark: true,
      };
    }

    return {
      id: makeId('doc'),
      type: 'invoice',
      number: 'INV-2026-014',
      status: 'sent',
      currency: 'CNY',
      issueDate: todayISO(0),
      dueDate: todayISO(14),
      docLang: 'same',
      senderName: senderDefault?.name || '山丘设计工作室',
      senderEmail: senderDefault?.email || 'billing@hillstudio.cn',
      senderDetails: senderDefault?.details || '上海市静安区愚园路 188 号\n电话：138-0000-2026\n税号：91310106MA1XXXXX',
      logoDataUrl: senderDefault?.logoDataUrl || '',
      clientName: '星辰科技有限公司',
      clientEmail: 'finance@xingchen.io',
      clientDetails: '联系人：林经理\n北京市朝阳区望京 SOHO T2-1608',
      items: [
        { id: makeId('it'), title: '品牌官网视觉与交互设计', desc: '首页、产品介绍页、定价页与移动端适配稿（Figma 交付）', qty: 1, rate: 8800 },
        { id: makeId('it'), title: '前端页面开发与性能优化', desc: '响应式 HTML/CSS/JS 实现，含 SEO 元标签与首屏提速', qty: 16, rate: 450 },
        { id: makeId('it'), title: '上线部署与 30 天技术维护', desc: '域名配置、SSL 证书及文字微调支持', qty: 1, rate: 1200 },
      ],
      discountValue: 5,
      discountType: 'percent',
      taxRate: 6,
      taxLabel: '增值税',
      depositPaid: 5000,
      paymentInfo: '对公银行转账：\n户名：山丘设计工作室\n开户行：招商银行上海静安支行\n账号：6225 **** **** 8821\n（转账请备注账单编号 INV-2026-014）',
      notes: '感谢合作！请于开具日起 14 日内完成余款支付。如对明细有疑问，请直接回复邮件联系。',
      signatureName: '陈明',
      template: 'classic',
      accentColor: '#171715',
      accentSoft: '#F3F2EE',
      showWatermark: true,
    };
  }

  function blankDoc() {
    const senderDefault = loadJSON(STORAGE_KEYS.senderDefault, null);
    const nextNum = String(state.records.length + 1).padStart(3, '0');
    return {
      id: makeId('doc'),
      type: 'invoice',
      number: `INV-${new Date().getFullYear()}-${nextNum}`,
      status: 'draft',
      currency: state.lang === 'en' ? 'USD' : 'CNY',
      issueDate: todayISO(0),
      dueDate: todayISO(14),
      docLang: 'same',
      senderName: senderDefault?.name || '',
      senderEmail: senderDefault?.email || '',
      senderDetails: senderDefault?.details || '',
      logoDataUrl: senderDefault?.logoDataUrl || '',
      clientName: '',
      clientEmail: '',
      clientDetails: '',
      items: [{ id: makeId('it'), title: '', desc: '', qty: 1, rate: 0 }],
      discountValue: 0,
      discountType: 'percent',
      taxRate: 0,
      taxLabel: state.lang === 'en' ? 'Tax' : '税费',
      depositPaid: 0,
      paymentInfo: '',
      notes: '',
      signatureName: senderDefault?.signatureName || '',
      template: state.doc?.template || 'classic',
      accentColor: state.doc?.accentColor || '#171715',
      accentSoft: state.doc?.accentSoft || '#F3F2EE',
      showWatermark: state.isPro ? false : true,
    };
  }

  /* -------------------- Calculations & Formatting -------------------- */
  function calcTotals(doc) {
    const items = Array.isArray(doc.items) ? doc.items : [];
    const subtotal = items.reduce((sum, it) => sum + (num(it.qty) * num(it.rate)), 0);
    const discVal = Math.max(0, num(doc.discountValue));
    const discountAmount = doc.discountType === 'percent'
      ? subtotal * Math.min(discVal, 100) / 100
      : Math.min(discVal, subtotal);
    const afterDiscount = Math.max(0, subtotal - discountAmount);
    const taxRate = Math.max(0, num(doc.taxRate));
    const taxAmount = afterDiscount * taxRate / 100;
    const total = afterDiscount + taxAmount;
    const deposit = Math.max(0, num(doc.depositPaid));
    const balance = Math.max(0, total - deposit);
    return { subtotal, discountAmount, taxAmount, total, deposit, balance };
  }

  function num(v) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  }

  function formatMoney(amount, currencyCode) {
    const meta = CURRENCIES[currencyCode] || CURRENCIES.CNY;
    const fixed = Number(amount || 0).toLocaleString('en-US', {
      minimumFractionDigits: meta.decimals,
      maximumFractionDigits: meta.decimals,
    });
    return `${meta.symbol}${fixed}`;
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    return UI_TEXT[state.lang]?.[key] || UI_TEXT.zh[key] || key;
  }

  /* -------------------- DOM Helpers -------------------- */
  const $ = (id) => document.getElementById(id);

  function toast(message) {
    const container = $('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, 2400);
  }

  function openModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove('is-open');
    if (!document.querySelector('.modal-backdrop.is-open')) {
      document.body.style.overflow = '';
    }
  }

  /* -------------------- I18N & Config Rendering -------------------- */
  function applyI18n() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    const brandName = CONFIG.brandName?.[state.lang] || (state.lang === 'en' ? 'BillCraft' : '账单工坊');
    $('ui-brand-name').textContent = brandName;
    $('ui-brand-tag').textContent = t('brandTag');
    $('ui-footer-copy').textContent = `© ${new Date().getFullYear()} ${brandName}. ${state.lang === 'en' ? 'Runs 100% locally in your browser.' : '100% 浏览器本地运行。'}`;

    const mail = (CONFIG.supportEmail || '').trim();
    const cnFallback = (CONFIG.checkoutUrls?.cn || '').trim();
    const contactLink = $('footer-contact');
    if (mail) {
      contactLink.textContent = t('footerContact');
      contactLink.href = `mailto:${mail}`;
      contactLink.removeAttribute('target');
      contactLink.removeAttribute('rel');
    } else if (cnFallback) {
      contactLink.textContent = state.lang === 'en' ? 'Support (Afdian)' : '联系支持（爱发电）';
      contactLink.href = cnFallback;
      contactLink.target = '_blank';
      contactLink.rel = 'noopener noreferrer';
    } else {
      contactLink.style.display = 'none';
    }

    // Language buttons
    $('lang-zh').classList.toggle('is-active', state.lang === 'zh');
    $('lang-en').classList.toggle('is-active', state.lang === 'en');

    // Pricing from config.js
    const proPrice = state.lang === 'en' ? (CONFIG.pricing?.proOneTimeUSD || '$12') : (CONFIG.pricing?.proOneTimeCNY || '¥29');
    const proStrike = state.lang === 'en' ? (CONFIG.pricing?.proOriginalUSD || '$29') : (CONFIG.pricing?.proOriginalCNY || '¥59');
    $('price-free-val').textContent = state.lang === 'en' ? '$0' : '¥0';
    $('price-pro-val').textContent = proPrice;
    $('price-pro-strike').textContent = proStrike;
    $('modal-pro-price').textContent = proPrice;
    $('modal-pro-strike').textContent = proStrike;

    // Text elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (key === 'proF2' && state.lang === 'zh') {
        el.innerHTML = '<strong>一键移除底部品牌水印</strong>，更显专业';
      } else if (key === 'proF2' && state.lang === 'en') {
        el.innerHTML = '<strong>Remove footer branding</strong> for white-label PDFs';
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });

    syncProUI();
    renderItemsEditor();
    renderPaper();
  }

  function syncProUI() {
    $('pro-status-badge').hidden = !state.isPro;
    $('ui-pro-btn').textContent = state.isPro ? t('navProActive') : t('navUpgrade');
    document.querySelectorAll('[data-pro-lock]').forEach((badge) => {
      badge.hidden = state.isPro;
    });

    // Pro modal checkout buttons
    const cnUrl = (CONFIG.checkoutUrls?.cn || '').trim();
    const globalUrl = (CONFIG.checkoutUrls?.global || '').trim();
    const btnCn = $('btn-buy-pro-cn');
    const btnGlobal = $('btn-buy-pro-global');
    const demoNotice = $('pro-demo-notice');
    const deliveryNote = $('pro-delivery-note');

    if (cnUrl) {
      btnCn.href = cnUrl;
      btnCn.style.display = 'inline-flex';
    } else {
      btnCn.style.display = 'none';
    }

    if (globalUrl) {
      btnGlobal.href = globalUrl;
      btnGlobal.style.display = 'inline-flex';
    } else {
      btnGlobal.style.display = 'none';
    }

    if (deliveryNote) {
      if (cnUrl) {
        deliveryNote.textContent = state.lang === 'en'
          ? 'License key sent via Afdian DM after payment (usually within 1 hour).'
          : '付款后通过爱发电私信发送授权码，通常 1 小时内发货。';
        deliveryNote.style.display = 'block';
      } else {
        deliveryNote.style.display = 'none';
      }
    }

    if (!cnUrl && !globalUrl) {
      demoNotice.style.display = 'block';
      demoNotice.innerHTML = t('demoNoticeHtml');
    } else {
      demoNotice.style.display = 'none';
    }

    $('pro-active-box').hidden = !state.isPro;
    $('pro-checkout-area').hidden = state.isPro;
  }

  /* -------------------- Sync Form Inputs <-> state.doc -------------------- */
  function syncFormFromDoc() {
    const d = state.doc;
    $('doc-type-select').value = d.type;
    $('doc-number-input').value = d.number;
    $('doc-currency-select').value = d.currency;
    $('doc-issue-date').value = d.issueDate;
    $('doc-due-date').value = d.dueDate;
    $('doc-lang-select').value = d.docLang || 'same';

    $('sender-name').value = d.senderName;
    $('sender-email').value = d.senderEmail;
    $('sender-details').value = d.senderDetails;

    $('client-name').value = d.clientName;
    $('client-email').value = d.clientEmail;
    $('client-details').value = d.clientDetails;

    $('discount-value').value = d.discountValue;
    $('discount-type').value = d.discountType;
    $('discount-fixed-opt').textContent = (CURRENCIES[d.currency]?.symbol || '¥');
    $('tax-rate').value = d.taxRate;
    $('tax-label').value = d.taxLabel;
    $('deposit-paid').value = d.depositPaid;

    $('payment-info').value = d.paymentInfo;
    $('doc-notes').value = d.notes;
    $('signature-name').value = d.signatureName;
    $('toggle-watermark').checked = state.isPro ? Boolean(d.showWatermark) : true;

    // Logo preview
    const logoBox = $('logo-preview-box');
    const rmBtn = $('btn-remove-logo');
    if (d.logoDataUrl) {
      logoBox.innerHTML = `<img src="${escapeHTML(d.logoDataUrl)}" alt="Logo preview" />`;
      rmBtn.hidden = false;
    } else {
      logoBox.textContent = 'LOGO';
      rmBtn.hidden = true;
    }

    // Status chips
    document.querySelectorAll('#status-picker .status-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.status === d.status);
    });

    // Template cards
    document.querySelectorAll('#template-picker .template-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.template === d.template);
    });

    // Accent swatches
    document.querySelectorAll('#accent-picker .swatch').forEach((sw) => {
      sw.classList.toggle('is-active', sw.dataset.color === d.accentColor);
    });

    renderItemsEditor();
    renderPaper();
  }

  function persistDraft() {
    saveJSON(STORAGE_KEYS.draft, state.doc);
    const ind = $('ui-autosave');
    if (ind) {
      ind.textContent = t('autoSaved');
    }
  }

  /* -------------------- Line Items Editor -------------------- */
  function renderItemsEditor() {
    const list = $('items-editor-list');
    if (!list) return;
    list.innerHTML = '';

    state.doc.items.forEach((it, idx) => {
      const row = document.createElement('div');
      row.className = 'item-row';
      row.innerHTML = `
        <div class="item-desc-wrap">
          <input type="text" class="input" data-idx="${idx}" data-field="title" placeholder="${escapeHTML(t('itemTitlePh'))}" value="${escapeHTML(it.title)}" />
          <input type="text" class="input item-sub-input" data-idx="${idx}" data-field="desc" placeholder="${escapeHTML(t('itemDescPh'))}" value="${escapeHTML(it.desc)}" />
        </div>
        <div class="item-num-col">
          <span class="item-col-label">${escapeHTML(t('itemQtyLbl'))}</span>
          <input type="number" min="0" step="any" class="input tabular" data-idx="${idx}" data-field="qty" value="${escapeHTML(it.qty)}" />
        </div>
        <div class="item-num-col">
          <span class="item-col-label">${escapeHTML(t('itemRateLbl'))}</span>
          <input type="number" min="0" step="any" class="input tabular" data-idx="${idx}" data-field="rate" value="${escapeHTML(it.rate)}" />
        </div>
        <div class="item-row-actions">
          <button type="button" class="btn btn-danger-ghost btn-icon-sm" data-remove-item="${idx}" title="${escapeHTML(t('btnDel'))}" aria-label="${escapeHTML(t('btnDel'))}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
          </button>
        </div>
      `;
      list.appendChild(row);
    });
  }

  /* -------------------- Live Printable A4 Paper Renderer -------------------- */
  function renderPaper() {
    const d = state.doc;
    const paper = $('invoice-paper');
    if (!paper) return;

    const effLang = (d.docLang && d.docLang !== 'same') ? d.docLang : state.lang;
    const L = DOC_LABELS[effLang] || DOC_LABELS.zh;
    const totals = calcTotals(d);
    const fmt = (n) => formatMoney(n, d.currency);

    // Apply template & dynamic accent CSS vars
    const allowedTpl = (d.template !== 'classic' && !state.isPro) ? 'classic' : d.template;
    paper.className = `invoice-paper tpl-${allowedTpl}`;
    const accent = (!state.isPro && d.accentColor !== '#171715') ? '#171715' : (d.accentColor || '#171715');
    const accentSoft = (!state.isPro && d.accentColor !== '#171715') ? '#F3F2EE' : (d.accentSoft || '#F3F2EE');
    paper.style.setProperty('--doc-accent', accent);
    paper.style.setProperty('--doc-accent-soft', accentSoft);

    const docTypeTitle = L[d.type] || L.invoice;
    const dueLabel = d.type === 'quote' ? L.validUntil : L.dueDate;
    const showStamp = d.status && d.status !== 'draft';
    const showWatermark = !state.isPro || d.showWatermark;

    const rowsHtml = d.items.map((it) => {
      const lineAmt = num(it.qty) * num(it.rate);
      return `
        <tr>
          <td>
            <div class="doc-item-title">${escapeHTML(it.title || '—')}</div>
            ${it.desc ? `<div class="doc-item-desc">${escapeHTML(it.desc)}</div>` : ''}
          </td>
          <td class="num">${escapeHTML(num(it.qty))}</td>
          <td class="num">${escapeHTML(fmt(num(it.rate)))}</td>
          <td class="num" style="font-weight:600;">${escapeHTML(fmt(lineAmt))}</td>
        </tr>
      `;
    }).join('');

    const discountLine = totals.discountAmount > 0 ? `
      <div class="doc-total-row">
        <span>${escapeHTML(L.discount)}${d.discountType === 'percent' ? ` (${num(d.discountValue)}%)` : ''}</span>
        <span>−${escapeHTML(fmt(totals.discountAmount))}</span>
      </div>
    ` : '';

    const taxLine = totals.taxAmount > 0 ? `
      <div class="doc-total-row">
        <span>${escapeHTML(d.taxLabel || L.tax)} (${num(d.taxRate)}%)</span>
        <span>${escapeHTML(fmt(totals.taxAmount))}</span>
      </div>
    ` : '';

    const depositLine = totals.deposit > 0 ? `
      <div class="doc-total-row">
        <span>${escapeHTML(L.deposit)}</span>
        <span>−${escapeHTML(fmt(totals.deposit))}</span>
      </div>
      <div class="doc-total-row is-balance">
        <span>${escapeHTML(L.balance)}</span>
        <span>${escapeHTML(fmt(totals.balance))}</span>
      </div>
    ` : '';

    const brandLabel = CONFIG.brandName?.[state.lang === 'en' ? 'en' : 'zh'] || 'BillCraft';

    paper.innerHTML = `
      ${showStamp ? `<div class="doc-status-stamp" data-status="${escapeHTML(d.status)}">${escapeHTML(L.statusMap[d.status] || d.status)}</div>` : ''}

      <div>
        <div class="doc-top">
          <div class="doc-brand">
            ${d.logoDataUrl ? `<img class="doc-logo" src="${escapeHTML(d.logoDataUrl)}" alt="Brand logo" />` : ''}
            <div class="doc-sender-name">${escapeHTML(d.senderName || (state.lang === 'en' ? 'Your Studio / Name' : '你的工作室 / 姓名'))}</div>
            <div class="doc-sender-meta">${[d.senderEmail, d.senderDetails].filter(Boolean).map(escapeHTML).join('\n')}</div>
          </div>

          <div class="doc-title-block">
            <h2 class="doc-type">${escapeHTML(docTypeTitle)}</h2>
            <div class="doc-number"># ${escapeHTML(d.number || 'INV-001')}</div>
          </div>
        </div>

        <div class="doc-parties">
          <div>
            <div class="doc-label">${escapeHTML(L.billTo)}</div>
            <div class="doc-client-name">${escapeHTML(d.clientName || (state.lang === 'en' ? 'Client Name' : '客户名称'))}</div>
            <div class="doc-client-meta">${[d.clientEmail, d.clientDetails].filter(Boolean).map(escapeHTML).join('\n')}</div>
          </div>

          <div class="doc-meta-grid">
            <span class="doc-meta-key">${escapeHTML(L.issueDate)}</span>
            <span class="doc-meta-val">${escapeHTML(d.issueDate || '—')}</span>
            <span class="doc-meta-key">${escapeHTML(dueLabel)}</span>
            <span class="doc-meta-val">${escapeHTML(d.dueDate || '—')}</span>
            <span class="doc-meta-key">${escapeHTML(L.status)}</span>
            <span class="doc-meta-val">${escapeHTML(L.statusMap[d.status] || d.status)}</span>
          </div>
        </div>

        <table class="doc-table" aria-label="Invoice line items">
          <thead>
            <tr>
              <th style="width:52%;">${escapeHTML(L.item)}</th>
              <th class="num" style="width:12%;">${escapeHTML(L.qty)}</th>
              <th class="num" style="width:18%;">${escapeHTML(L.rate)}</th>
              <th class="num" style="width:18%;">${escapeHTML(L.amount)}</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml || `<tr><td colspan="4" style="color:#888;text-align:center;padding:24px;">—</td></tr>`}
          </tbody>
        </table>

        <div class="doc-summary-wrap" style="margin-top:24px;">
          <div class="doc-notes-box">
            ${d.paymentInfo ? `
              <div>
                <div class="doc-label">${escapeHTML(L.payment)}</div>
                <div class="doc-note-text">${escapeHTML(d.paymentInfo)}</div>
              </div>
            ` : ''}
            ${d.notes ? `
              <div>
                <div class="doc-label">${escapeHTML(L.notes)}</div>
                <div class="doc-note-text">${escapeHTML(d.notes)}</div>
              </div>
            ` : ''}
          </div>

          <div class="doc-totals">
            <div class="doc-total-row">
              <span>${escapeHTML(L.subtotal)}</span>
              <span>${escapeHTML(fmt(totals.subtotal))}</span>
            </div>
            ${discountLine}
            ${taxLine}
            <div class="doc-total-row is-grand">
              <span>${escapeHTML(L.total)}</span>
              <span>${escapeHTML(fmt(totals.total))}</span>
            </div>
            ${depositLine}
          </div>
        </div>
      </div>

      <div class="doc-footer-area">
        <div>
          ${d.signatureName ? `
            <div class="doc-signature">
              <div class="doc-signature-line">${escapeHTML(d.signatureName)}</div>
              <div>${escapeHTML(L.signature)}</div>
            </div>
          ` : ''}
        </div>

        ${showWatermark ? `
          <div class="doc-watermark">
            Generated with <strong>${escapeHTML(brandLabel)}</strong>
          </div>
        ` : '<div></div>'}
      </div>
    `;
  }

  /* -------------------- History Drawer -------------------- */
  function saveCurrentRecord() {
    const existingIdx = state.records.findIndex((r) => r.id === state.doc.id);
    if (existingIdx === -1 && !state.isPro && state.records.length >= 5) {
      toast(t('toastFreeLimit'));
      openModal('modal-pro');
      return;
    }

    const snapshot = JSON.parse(JSON.stringify(state.doc));
    snapshot.updatedAt = new Date().toISOString();
    snapshot.computedTotal = calcTotals(snapshot).total;

    if (existingIdx >= 0) {
      state.records[existingIdx] = snapshot;
    } else {
      state.records.unshift(snapshot);
    }
    saveJSON(STORAGE_KEYS.records, state.records);
    toast(t('toastSaved'));
  }

  function renderHistory() {
    const q = ($('history-search').value || '').trim().toLowerCase();
    const list = $('history-list');
    const stats = $('history-stats');

    const filtered = state.records.filter((r) => {
      if (!q) return true;
      return (r.number || '').toLowerCase().includes(q) || (r.clientName || '').toLowerCase().includes(q);
    });

    // Aggregate totals by dominant currency of saved records (or current doc currency)
    const sumCurrency = state.doc.currency;
    const paidSum = state.records
      .filter((r) => r.status === 'paid' && r.currency === sumCurrency)
      .reduce((s, r) => s + calcTotals(r).total, 0);
    const pendingSum = state.records
      .filter((r) => (r.status === 'sent' || r.status === 'overdue') && r.currency === sumCurrency)
      .reduce((s, r) => s + calcTotals(r).balance, 0);

    stats.innerHTML = `
      <div class="stat-box">
        <div class="stat-label">${escapeHTML(t('statTotalCount'))}</div>
        <div class="stat-val">${state.records.length}${state.isPro ? '' : ' / 5'}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">${escapeHTML(t('statPaid'))} (${escapeHTML(sumCurrency)})</div>
        <div class="stat-val" style="color:var(--success);">${escapeHTML(formatMoney(paidSum, sumCurrency))}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">${escapeHTML(t('statPending'))} (${escapeHTML(sumCurrency)})</div>
        <div class="stat-val" style="color:var(--warn);">${escapeHTML(formatMoney(pendingSum, sumCurrency))}</div>
      </div>
    `;

    if (!filtered.length) {
      list.innerHTML = `<div class="empty-state">${escapeHTML(t('noRecords'))}</div>`;
      return;
    }

    list.innerHTML = filtered.map((r) => {
      const total = calcTotals(r).total;
      return `
        <div class="record-row">
          <div class="record-main">
            <div class="record-title">
              <span class="mono">${escapeHTML(r.number || '—')}</span>
              <span class="status-pill-sm ${escapeHTML(r.status)}">${escapeHTML(t('status' + cap(r.status)))}</span>
            </div>
            <div class="record-sub">${escapeHTML(r.clientName || '—')} · ${escapeHTML(r.issueDate || '')} · <strong>${escapeHTML(formatMoney(total, r.currency))}</strong></div>
          </div>
          <div class="record-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-load-rec="${escapeHTML(r.id)}">${escapeHTML(t('btnLoad'))}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-dup-rec="${escapeHTML(r.id)}">${escapeHTML(t('btnDup'))}</button>
            <button type="button" class="btn btn-danger-ghost btn-icon-sm" data-del-rec="${escapeHTML(r.id)}" aria-label="Delete">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function cap(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : 'Draft';
  }

  /* -------------------- Clients & Presets Library -------------------- */
  function saveCurrentClient() {
    const name = (state.doc.clientName || '').trim();
    if (!name) {
      toast(t('toastNeedClientName'));
      return;
    }
    if (!state.isPro && state.clients.length >= 3) {
      toast(t('toastProRequired'));
      openModal('modal-pro');
      return;
    }
    state.clients.unshift({
      id: makeId('cl'),
      name,
      email: state.doc.clientEmail || '',
      details: state.doc.clientDetails || '',
    });
    saveJSON(STORAGE_KEYS.clients, state.clients);
    toast(t('toastClientSaved'));
    renderLibrary();
  }

  function renderLibrary() {
    const clList = $('clients-list');
    if (!state.clients.length) {
      clList.innerHTML = `<div class="empty-state">${escapeHTML(t('noClients'))}</div>`;
    } else {
      clList.innerHTML = state.clients.map((c) => `
        <div class="record-row">
          <div class="record-main">
            <div class="record-title">${escapeHTML(c.name)}</div>
            <div class="record-sub">${escapeHTML(c.email || c.details?.split('\n')[0] || '—')}</div>
          </div>
          <div class="record-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-apply-client="${escapeHTML(c.id)}">${escapeHTML(t('btnApply'))}</button>
            <button type="button" class="btn btn-danger-ghost btn-icon-sm" data-del-client="${escapeHTML(c.id)}" aria-label="Delete">✕</button>
          </div>
        </div>
      `).join('');
    }

    const prList = $('presets-list');
    if (!state.presets.length) {
      prList.innerHTML = `<div class="empty-state">${escapeHTML(t('noPresets'))}</div>`;
    } else {
      prList.innerHTML = state.presets.map((p) => `
        <div class="record-row">
          <div class="record-main">
            <div class="record-title">${escapeHTML(p.title)}</div>
            <div class="record-sub">${escapeHTML(formatMoney(num(p.rate), state.doc.currency))}</div>
          </div>
          <div class="record-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-insert-preset="${escapeHTML(p.id)}">${escapeHTML(t('btnInsert'))}</button>
            <button type="button" class="btn btn-danger-ghost btn-icon-sm" data-del-preset="${escapeHTML(p.id)}" aria-label="Delete">✕</button>
          </div>
        </div>
      `).join('');
    }
  }

  function switchLibTab(tab) {
    state.activeLibTab = tab;
    $('lib-tab-clients').classList.toggle('is-active', tab === 'clients');
    $('lib-tab-items').classList.toggle('is-active', tab === 'items');
    $('lib-clients-pane').hidden = tab !== 'clients';
    $('lib-clients-pane').style.display = tab === 'clients' ? 'flex' : 'none';
    $('lib-items-pane').hidden = tab !== 'items';
    $('lib-items-pane').style.display = tab === 'items' ? 'flex' : 'none';
    renderLibrary();
  }

  /* -------------------- Export Helpers (PDF, CSV, JSON, Copy) -------------------- */
  function exportPDF() {
    const prevTitle = document.title;
    const safeNum = (state.doc.number || 'Invoice').replace(/[^\w\-]+/g, '_');
    const safeClient = (state.doc.clientName || '').trim().replace(/[^\w\u4e00-\u9fa5\-]+/g, '_');
    document.title = safeClient ? `${safeNum}_${safeClient}` : safeNum;
    window.print();
    setTimeout(() => { document.title = prevTitle; }, 600);
  }

  function copySummary() {
    const d = state.doc;
    const totals = calcTotals(d);
    const fmt = (n) => formatMoney(n, d.currency);
    const lines = state.lang === 'en'
      ? [
          `${d.type.toUpperCase()} #${d.number}`,
          `From: ${d.senderName || '—'}`,
          `To: ${d.clientName || '—'}`,
          `Issue: ${d.issueDate} | Due: ${d.dueDate}`,
          `Total: ${fmt(totals.total)}${totals.deposit > 0 ? ` (Balance Due: ${fmt(totals.balance)})` : ''}`,
          d.paymentInfo ? `\nPayment:\n${d.paymentInfo}` : '',
        ]
      : [
          `【${DOC_LABELS.zh[d.type]}】#${d.number}`,
          `开具方：${d.senderName || '—'}`,
          `客户方：${d.clientName || '—'}`,
          `日期：${d.issueDate} ｜ 到期：${d.dueDate}`,
          `合计金额：${fmt(totals.total)}${totals.deposit > 0 ? `（应付尾款：${fmt(totals.balance)}）` : ''}`,
          d.paymentInfo ? `\n付款方式：\n${d.paymentInfo}` : '',
        ];

    const text = lines.filter(Boolean).join('\n');
    navigator.clipboard?.writeText(text).then(() => {
      toast(t('toastCopied'));
    }).catch(() => {
      toast(t('toastCopied'));
    });
  }

  function exportCSV() {
    if (!state.isPro) {
      toast(t('toastProRequired'));
      openModal('modal-pro');
      return;
    }
    const header = ['Number', 'Type', 'Status', 'Currency', 'IssueDate', 'DueDate', 'Client', 'Subtotal', 'Tax', 'Total', 'Deposit', 'BalanceDue'];
    const rows = state.records.map((r) => {
      const c = calcTotals(r);
      return [
        r.number, r.type, r.status, r.currency, r.issueDate, r.dueDate, r.clientName,
        c.subtotal.toFixed(2), c.taxAmount.toFixed(2), c.total.toFixed(2), c.deposit.toFixed(2), c.balance.toFixed(2),
      ].map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',');
    });
    const csv = '\uFEFF' + [header.join(','), ...rows].join('\n');
    downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), `billcraft_ledger_${todayISO()}.csv`);
  }

  function exportJSON() {
    if (!state.isPro) {
      toast(t('toastProRequired'));
      openModal('modal-pro');
      return;
    }
    const payload = {
      exportedAt: new Date().toISOString(),
      version: 1,
      records: state.records,
      clients: state.clients,
      presets: state.presets,
      senderDefault: loadJSON(STORAGE_KEYS.senderDefault, null),
    };
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), `billcraft_backup_${todayISO()}.json`);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    // Language toggle
    $('lang-zh').addEventListener('click', () => {
      state.lang = 'zh';
      saveJSON(STORAGE_KEYS.lang, 'zh');
      applyI18n();
    });
    $('lang-en').addEventListener('click', () => {
      state.lang = 'en';
      saveJSON(STORAGE_KEYS.lang, 'en');
      applyI18n();
    });

    // Mobile view tabs
    $('tab-mobile-editor').addEventListener('click', () => {
      $('workspace').dataset.mobileView = 'editor';
      $('tab-mobile-editor').classList.add('is-active');
      $('tab-mobile-preview').classList.remove('is-active');
    });
    $('tab-mobile-preview').addEventListener('click', () => {
      $('workspace').dataset.mobileView = 'preview';
      $('tab-mobile-preview').classList.add('is-active');
      $('tab-mobile-editor').classList.remove('is-active');
    });

    // Topbar / Modal triggers
    $('btn-open-history').addEventListener('click', () => { renderHistory(); openModal('modal-history'); });
    $('btn-mobile-history').addEventListener('click', () => { renderHistory(); openModal('modal-history'); });
    $('btn-open-clients').addEventListener('click', () => { switchLibTab('clients'); openModal('modal-library'); });
    $('btn-pick-client').addEventListener('click', () => { switchLibTab('clients'); openModal('modal-library'); });
    $('btn-pick-preset').addEventListener('click', () => { switchLibTab('items'); openModal('modal-library'); });
    $('btn-open-pro').addEventListener('click', () => { syncProUI(); openModal('modal-pro'); });
    $('btn-pricing-upgrade').addEventListener('click', () => { syncProUI(); openModal('modal-pro'); });

    $('btn-top-print').addEventListener('click', exportPDF);
    $('btn-print-pdf').addEventListener('click', exportPDF);
    $('btn-copy-summary').addEventListener('click', copySummary);

    // Close modals
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => closeModal(m.id));
      }
    });

    // Toolbar actions
    $('btn-save-record').addEventListener('click', saveCurrentRecord);
    $('btn-new-doc').addEventListener('click', () => {
      if (window.confirm(t('confirmReset'))) {
        state.doc = blankDoc();
        persistDraft();
        syncFormFromDoc();
        toast(t('toastNewDoc'));
      }
    });

    // Simple bound text/select inputs
    const fieldMap = [
      ['doc-type-select', 'type'],
      ['doc-number-input', 'number'],
      ['doc-currency-select', 'currency'],
      ['doc-issue-date', 'issueDate'],
      ['doc-due-date', 'dueDate'],
      ['doc-lang-select', 'docLang'],
      ['sender-name', 'senderName'],
      ['sender-email', 'senderEmail'],
      ['sender-details', 'senderDetails'],
      ['client-name', 'clientName'],
      ['client-email', 'clientEmail'],
      ['client-details', 'clientDetails'],
      ['discount-value', 'discountValue'],
      ['discount-type', 'discountType'],
      ['tax-rate', 'taxRate'],
      ['tax-label', 'taxLabel'],
      ['deposit-paid', 'depositPaid'],
      ['payment-info', 'paymentInfo'],
      ['doc-notes', 'notes'],
      ['signature-name', 'signatureName'],
    ];

    fieldMap.forEach(([id, key]) => {
      const el = $(id);
      if (!el) return;
      el.addEventListener('input', () => {
        state.doc[key] = el.value;
        if (key === 'currency') {
          $('discount-fixed-opt').textContent = CURRENCIES[el.value]?.symbol || '¥';
        }
        persistDraft();
        renderPaper();
      });
      el.addEventListener('change', () => {
        state.doc[key] = el.value;
        if (key === 'currency') {
          $('discount-fixed-opt').textContent = CURRENCIES[el.value]?.symbol || '¥';
        }
        persistDraft();
        renderPaper();
      });
    });

    // Status picker
    $('status-picker').addEventListener('click', (e) => {
      const chip = e.target.closest('.status-chip');
      if (!chip) return;
      state.doc.status = chip.dataset.status;
      document.querySelectorAll('#status-picker .status-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      persistDraft();
      renderPaper();
    });

    // Save default sender profile
    $('btn-save-sender-default').addEventListener('click', () => {
      saveJSON(STORAGE_KEYS.senderDefault, {
        name: state.doc.senderName,
        email: state.doc.senderEmail,
        details: state.doc.senderDetails,
        logoDataUrl: state.doc.logoDataUrl,
        signatureName: state.doc.signatureName,
      });
      toast(t('toastDefaultSaved'));
    });

    // Logo upload
    $('logo-file-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 1024 * 1024 * 2) {
        toast('Logo file must be under 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.doc.logoDataUrl = String(reader.result || '');
        persistDraft();
        syncFormFromDoc();
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    $('btn-remove-logo').addEventListener('click', () => {
      state.doc.logoDataUrl = '';
      persistDraft();
      syncFormFromDoc();
    });

    // Client save buttons
    $('btn-save-client').addEventListener('click', saveCurrentClient);
    $('btn-lib-save-current-client').addEventListener('click', saveCurrentClient);

    // Line items add / edit / remove
    $('btn-add-item').addEventListener('click', () => {
      state.doc.items.push({ id: makeId('it'), title: '', desc: '', qty: 1, rate: 0 });
      persistDraft();
      renderItemsEditor();
      renderPaper();
    });

    $('items-editor-list').addEventListener('input', (e) => {
      const target = e.target;
      const idx = target.dataset?.idx;
      const field = target.dataset?.field;
      if (idx === undefined || !field) return;
      const item = state.doc.items[Number(idx)];
      if (!item) return;
      item[field] = (field === 'qty' || field === 'rate') ? target.value : target.value;
      persistDraft();
      renderPaper();
    });

    $('items-editor-list').addEventListener('click', (e) => {
      const rmBtn = e.target.closest('[data-remove-item]');
      if (!rmBtn) return;
      const idx = Number(rmBtn.dataset.removeItem);
      if (state.doc.items.length <= 1) {
        state.doc.items[0] = { id: makeId('it'), title: '', desc: '', qty: 1, rate: 0 };
      } else {
        state.doc.items.splice(idx, 1);
      }
      persistDraft();
      renderItemsEditor();
      renderPaper();
    });

    // Template & Accent picker (with honest Pro gating)
    $('template-picker').addEventListener('click', (e) => {
      const card = e.target.closest('.template-card');
      if (!card) return;
      const tpl = card.dataset.template;
      if (tpl !== 'classic' && !state.isPro) {
        toast(t('toastProRequired'));
        openModal('modal-pro');
        return;
      }
      state.doc.template = tpl;
      document.querySelectorAll('#template-picker .template-card').forEach((c) => c.classList.toggle('is-active', c === card));
      persistDraft();
      renderPaper();
    });

    $('accent-picker').addEventListener('click', (e) => {
      const sw = e.target.closest('.swatch');
      if (!sw) return;
      const color = sw.dataset.color;
      if (color !== '#171715' && !state.isPro) {
        toast(t('toastProRequired'));
        openModal('modal-pro');
        return;
      }
      state.doc.accentColor = color;
      state.doc.accentSoft = sw.dataset.soft;
      document.querySelectorAll('#accent-picker .swatch').forEach((s) => s.classList.toggle('is-active', s === sw));
      persistDraft();
      renderPaper();
    });

    $('toggle-watermark').addEventListener('change', (e) => {
      if (!e.target.checked && !state.isPro) {
        e.target.checked = true;
        toast(t('toastProRequired'));
        openModal('modal-pro');
        return;
      }
      state.doc.showWatermark = e.target.checked;
      persistDraft();
      renderPaper();
    });

    // Zoom selector
    $('zoom-select').addEventListener('change', (e) => {
      const z = parseFloat(e.target.value) || 1;
      $('paper-scaler').style.transform = z === 1 ? 'none' : `scale(${z})`;
    });

    // History drawer events
    $('history-search').addEventListener('input', renderHistory);
    $('history-list').addEventListener('click', (e) => {
      const loadBtn = e.target.closest('[data-load-rec]');
      const dupBtn = e.target.closest('[data-dup-rec]');
      const delBtn = e.target.closest('[data-del-rec]');

      if (loadBtn) {
        const rec = state.records.find((r) => r.id === loadBtn.dataset.loadRec);
        if (rec) {
          state.doc = JSON.parse(JSON.stringify(rec));
          persistDraft();
          syncFormFromDoc();
          closeModal('modal-history');
        }
      } else if (dupBtn) {
        const rec = state.records.find((r) => r.id === dupBtn.dataset.dupRec);
        if (rec) {
          const clone = JSON.parse(JSON.stringify(rec));
          clone.id = makeId('doc');
          clone.number = `${clone.number}-COPY`;
          clone.status = 'draft';
          clone.issueDate = todayISO(0);
          state.doc = clone;
          persistDraft();
          syncFormFromDoc();
          closeModal('modal-history');
        }
      } else if (delBtn) {
        state.records = state.records.filter((r) => r.id !== delBtn.dataset.delRec);
        saveJSON(STORAGE_KEYS.records, state.records);
        renderHistory();
      }
    });

    $('btn-export-csv').addEventListener('click', exportCSV);
    $('btn-export-json').addEventListener('click', exportJSON);
    $('import-json-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result));
          if (Array.isArray(data.records)) state.records = data.records;
          if (Array.isArray(data.clients)) state.clients = data.clients;
          if (Array.isArray(data.presets)) state.presets = data.presets;
          if (data.senderDefault) saveJSON(STORAGE_KEYS.senderDefault, data.senderDefault);
          saveJSON(STORAGE_KEYS.records, state.records);
          saveJSON(STORAGE_KEYS.clients, state.clients);
          saveJSON(STORAGE_KEYS.presets, state.presets);
          renderHistory();
          toast(t('toastBackupOk'));
        } catch {
          toast(t('toastBackupErr'));
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Library tabs & actions
    $('lib-tab-clients').addEventListener('click', () => switchLibTab('clients'));
    $('lib-tab-items').addEventListener('click', () => switchLibTab('items'));

    $('clients-list').addEventListener('click', (e) => {
      const applyBtn = e.target.closest('[data-apply-client]');
      const delBtn = e.target.closest('[data-del-client]');
      if (applyBtn) {
        const cl = state.clients.find((c) => c.id === applyBtn.dataset.applyClient);
        if (cl) {
          state.doc.clientName = cl.name;
          state.doc.clientEmail = cl.email;
          state.doc.clientDetails = cl.details;
          persistDraft();
          syncFormFromDoc();
          closeModal('modal-library');
          toast(t('toastClientApplied'));
        }
      } else if (delBtn) {
        state.clients = state.clients.filter((c) => c.id !== delBtn.dataset.delClient);
        saveJSON(STORAGE_KEYS.clients, state.clients);
        renderLibrary();
      }
    });

    $('btn-add-preset').addEventListener('click', () => {
      const title = $('preset-name-input').value.trim();
      const rate = num($('preset-rate-input').value);
      if (!title) {
        toast(t('toastNeedPresetName'));
        return;
      }
      if (!state.isPro && state.presets.length >= 3) {
        toast(t('toastProRequired'));
        openModal('modal-pro');
        return;
      }
      state.presets.unshift({ id: makeId('pr'), title, rate });
      saveJSON(STORAGE_KEYS.presets, state.presets);
      $('preset-name-input').value = '';
      $('preset-rate-input').value = '';
      renderLibrary();
      toast(t('toastPresetAdded'));
    });

    $('presets-list').addEventListener('click', (e) => {
      const insBtn = e.target.closest('[data-insert-preset]');
      const delBtn = e.target.closest('[data-del-preset]');
      if (insBtn) {
        const pr = state.presets.find((p) => p.id === insBtn.dataset.insertPreset);
        if (pr) {
          state.doc.items.push({ id: makeId('it'), title: pr.title, desc: '', qty: 1, rate: pr.rate });
          persistDraft();
          renderItemsEditor();
          renderPaper();
          closeModal('modal-library');
          toast(t('toastPresetInserted'));
        }
      } else if (delBtn) {
        state.presets = state.presets.filter((p) => p.id !== delBtn.dataset.delPreset);
        saveJSON(STORAGE_KEYS.presets, state.presets);
        renderLibrary();
      }
    });

    // Pro activation
    $('btn-activate-key').addEventListener('click', async () => {
      const raw = $('license-key-input').value;
      const fb = $('license-feedback');
      const res = await (CONFIG.verifyLicenseKey ? CONFIG.verifyLicenseKey(raw) : Promise.resolve({ valid: false }));

      if (!res.valid) {
        fb.style.color = 'var(--danger)';
        fb.textContent = res.message === 'EMPTY' ? t('toastKeyEmpty') : t('toastKeyInvalid');
        return;
      }

      state.isPro = true;
      state.proMeta = { valid: true, key: raw.trim().toUpperCase(), demo: Boolean(res.demo) };
      saveJSON(STORAGE_KEYS.pro, state.proMeta);
      state.doc.showWatermark = false;
      persistDraft();
      fb.style.color = 'var(--success)';
      fb.textContent = res.demo ? t('toastKeyDemo') : t('toastKeyOk');
      syncProUI();
      syncFormFromDoc();
      toast(res.demo ? t('toastKeyDemo') : t('toastKeyOk'));
    });

    $('btn-deactivate-pro').addEventListener('click', () => {
      state.isPro = false;
      state.proMeta = null;
      localStorage.removeItem(STORAGE_KEYS.pro);
      state.doc.showWatermark = true;
      state.doc.template = 'classic';
      state.doc.accentColor = '#171715';
      state.doc.accentSoft = '#F3F2EE';
      persistDraft();
      syncProUI();
      syncFormFromDoc();
    });
  }

  /* -------------------- Bootstrap -------------------- */
  function init() {
    const savedDraft = loadJSON(STORAGE_KEYS.draft, null);
    state.doc = (savedDraft && typeof savedDraft === 'object' && Array.isArray(savedDraft.items))
      ? savedDraft
      : defaultSampleDoc(state.lang);

    bindEvents();
    applyI18n();
    syncFormFromDoc();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
