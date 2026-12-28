// VI: Chuỗi giao diện cố định dùng chung toàn ứng dụng (nút bấm, tooltip, panel, phân trang…) theo bốn ngôn
//     ngữ en/vi/fr/ar — chỉ gồm text mà FE tự sinh, không gồm dữ liệu đọc từ BE. Component dùng qua hook
//     useUiText (src/hooks/useUiText.ts); thêm khoá mới vào đủ bốn ngôn ngữ.
// EN: Shared fixed UI strings for the whole app (buttons, tooltips, panels, pagination…) in en/vi/fr/ar —
//     only FE-generated text, never data loaded from the BE. Components consume it via the useUiText hook
//     (src/hooks/useUiText.ts); add new keys to all four locales.
export type UiLocale = 'en' | 'vi' | 'fr' | 'ar'

export const uiLocales: UiLocale[] = ['en', 'vi', 'fr', 'ar']

export type UiTextType = {
  save: string
  cancel: string
  close: string
  delete: string
  edit: string
  addNew: string
  reload: string
  search: string
  showArchived: string
  status: string
  actions: string
  back: string
  apply: string
  confirm: string
  noData: string
  chooseColumns: string
  displayedColumns: string
  resizeColumnWidth: string
  historyTitle: string
  clearHistory: string
  closeHistoryPanel: string
  openHistoryPanel: string
  resizeHistoryPanel: string
  historyUnavailable: string
  closeWindow: string
  thisPage: string
  productsPage: string
  noHistoryOnPage: (label: string) => string
  showingRecords: (start: string, end: string, total: string) => string
  cannotCallApi: string
  apiReportedError: string
  apiHttpError: (status: string | number) => string
  apiHttpErrorAt: (status: string | number, url: string) => string
  checkErpRunning: (message: string, url: string) => string
}

export const uiText: Record<UiLocale, UiTextType> = {
  vi: {
    save: 'Lưu',
    cancel: 'Hủy',
    close: 'Đóng',
    delete: 'Xóa',
    edit: 'Sửa',
    addNew: 'Tạo mới',
    reload: 'Tải lại',
    search: 'Tìm kiếm',
    showArchived: 'Hiển thị đã lưu trữ',
    status: 'Trạng thái',
    actions: 'Thao tác',
    back: 'Quay lại',
    apply: 'Áp dụng',
    confirm: 'Xác nhận',
    noData: 'Chưa có dữ liệu',
    chooseColumns: 'Chọn cột hiển thị',
    displayedColumns: 'Cột hiển thị',
    resizeColumnWidth: 'Kéo để thay đổi độ rộng cột',
    historyTitle: 'Lịch sử trên trang',
    clearHistory: 'Xóa lịch sử',
    closeHistoryPanel: 'Đóng panel lịch sử',
    openHistoryPanel: 'Mở panel lịch sử',
    resizeHistoryPanel: 'Kéo để thay đổi độ rộng panel lịch sử',
    historyUnavailable: 'Trang hiện tại không có panel lịch sử',
    closeWindow: 'Đóng cửa sổ',
    thisPage: 'này',
    productsPage: 'Sản phẩm',
    noHistoryOnPage: label => `Chưa có hoạt động nào trên trang ${label} trong phiên làm việc này.`,
    showingRecords: (start, end, total) => `Hiển thị ${start}–${end} trong tổng ${total} bản ghi`,
    cannotCallApi: 'Không gọi được ERP API',
    apiReportedError: 'ERP API báo lỗi',
    apiHttpError: status => `ERP API trả về HTTP ${status}`,
    apiHttpErrorAt: (status, url) => `ERP API trả về HTTP ${status} tại ${url}`,
    checkErpRunning: (message, url) => `${message}. Kiểm tra ERP Java đã chạy tại ${url} chưa.`
  },
  en: {
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    delete: 'Delete',
    edit: 'Edit',
    addNew: 'New',
    reload: 'Reload',
    search: 'Search',
    showArchived: 'Show archived',
    status: 'Status',
    actions: 'Actions',
    back: 'Back',
    apply: 'Apply',
    confirm: 'Confirm',
    noData: 'No data yet',
    chooseColumns: 'Choose displayed columns',
    displayedColumns: 'Displayed columns',
    resizeColumnWidth: 'Drag to resize the column',
    historyTitle: 'Page history',
    clearHistory: 'Clear history',
    closeHistoryPanel: 'Close history panel',
    openHistoryPanel: 'Open history panel',
    resizeHistoryPanel: 'Drag to resize the history panel',
    historyUnavailable: 'The current page has no history panel',
    closeWindow: 'Close window',
    thisPage: 'this',
    productsPage: 'Products',
    noHistoryOnPage: label => `No activity on the ${label} page in this session yet.`,
    showingRecords: (start, end, total) => `Showing ${start}–${end} of ${total} records`,
    cannotCallApi: 'Could not call the ERP API',
    apiReportedError: 'The ERP API reported an error',
    apiHttpError: status => `The ERP API returned HTTP ${status}`,
    apiHttpErrorAt: (status, url) => `The ERP API returned HTTP ${status} at ${url}`,
    checkErpRunning: (message, url) => `${message}. Check whether the ERP Java server is running at ${url}.`
  },
  fr: {
    save: 'Enregistrer',
    cancel: 'Annuler',
    close: 'Fermer',
    delete: 'Supprimer',
    edit: 'Modifier',
    addNew: 'Nouveau',
    reload: 'Recharger',
    search: 'Rechercher',
    showArchived: 'Afficher les archivés',
    status: 'Statut',
    actions: 'Actions',
    back: 'Retour',
    apply: 'Appliquer',
    confirm: 'Confirmer',
    noData: 'Aucune donnée',
    chooseColumns: 'Choisir les colonnes affichées',
    displayedColumns: 'Colonnes affichées',
    resizeColumnWidth: 'Glisser pour redimensionner la colonne',
    historyTitle: "Historique de la page",
    clearHistory: "Effacer l'historique",
    closeHistoryPanel: "Fermer le panneau d'historique",
    openHistoryPanel: "Ouvrir le panneau d'historique",
    resizeHistoryPanel: "Glisser pour redimensionner le panneau d'historique",
    historyUnavailable: "La page actuelle n'a pas de panneau d'historique",
    closeWindow: 'Fermer la fenêtre',
    thisPage: 'cette',
    productsPage: 'Produits',
    noHistoryOnPage: label => `Aucune activité sur la page ${label} dans cette session.`,
    showingRecords: (start, end, total) => `Affichage de ${start}–${end} sur ${total} enregistrements`,
    cannotCallApi: "Impossible d'appeler l'API ERP",
    apiReportedError: "L'API ERP a signalé une erreur",
    apiHttpError: status => `L'API ERP a renvoyé HTTP ${status}`,
    apiHttpErrorAt: (status, url) => `L'API ERP a renvoyé HTTP ${status} à ${url}`,
    checkErpRunning: (message, url) => `${message}. Vérifiez si le serveur Java ERP tourne à ${url}.`
  },
  ar: {
    save: 'حفظ',
    cancel: 'إلغاء',
    close: 'إغلاق',
    delete: 'حذف',
    edit: 'تعديل',
    addNew: 'جديد',
    reload: 'إعادة التحميل',
    search: 'بحث',
    showArchived: 'إظهار المؤرشفة',
    status: 'الحالة',
    actions: 'الإجراءات',
    back: 'رجوع',
    apply: 'تطبيق',
    confirm: 'تأكيد',
    noData: 'لا توجد بيانات بعد',
    chooseColumns: 'اختيار الأعمدة المعروضة',
    displayedColumns: 'الأعمدة المعروضة',
    resizeColumnWidth: 'اسحب لتغيير عرض العمود',
    historyTitle: 'سجل الصفحة',
    clearHistory: 'مسح السجل',
    closeHistoryPanel: 'إغلاق لوحة السجل',
    openHistoryPanel: 'فتح لوحة السجل',
    resizeHistoryPanel: 'اسحب لتغيير عرض لوحة السجل',
    historyUnavailable: 'الصفحة الحالية لا تحتوي على لوحة سجل',
    closeWindow: 'إغلاق النافذة',
    thisPage: 'هذه',
    productsPage: 'المنتجات',
    noHistoryOnPage: label => `لا يوجد نشاط في صفحة ${label} في هذه الجلسة بعد.`,
    showingRecords: (start, end, total) => `عرض ${start}–${end} من إجمالي ${total} سجل`,
    cannotCallApi: 'تعذر استدعاء واجهة ERP',
    apiReportedError: 'أبلغت واجهة ERP عن خطأ',
    apiHttpError: status => `أعادت واجهة ERP الخطأ HTTP ${status}`,
    apiHttpErrorAt: (status, url) => `أعادت واجهة ERP الخطأ HTTP ${status} عند ${url}`,
    checkErpRunning: (message, url) => `${message}. تحقق مما إذا كان خادم ERP Java يعمل عند ${url}.`
  }
}

export const isUiLocale = (value: string | undefined): value is UiLocale =>
  value != null && (uiLocales as string[]).includes(value)

// VI: Locale không hợp lệ (ngoài [lang] route) rơi về en — mặc định của ứng dụng (defaultLocale).
// EN: An invalid locale (outside [lang] routes) falls back to en — the app default (defaultLocale).
export const getUiText = (locale: string | undefined): UiTextType => uiText[isUiLocale(locale) ? locale : 'en']
