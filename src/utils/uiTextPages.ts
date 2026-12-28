// VI: Chuỗi cố định của các trang nghiệp vụ (nút, nhãn trùng lặp giữa các trang, tab, nhan đề mục,
//     placeholder và thông báo ngắn) theo bốn ngôn ngữ en/vi/fr/ar — dữ liệu từ DB không nằm ở đây.
//     Trang dùng qua useUiText() (src/hooks/useUiText.ts) như t.backToList, t.journal…; thêm khoá mới vào
//     đủ bốn ngôn ngữ. Chuỗi đã có trong uiText.ts (Lưu/Hủy/Trạng thái…) không lặp lại ở đây.
// EN: Fixed strings of the functional pages (buttons, labels repeated across pages, tabs, section
//     headings, placeholders and short notices) in en/vi/fr/ar — DB data is never here. Pages read them
//     via useUiText() (src/hooks/useUiText.ts) as t.backToList, t.journal…; add new keys to all four
//     locales. Strings already in uiText.ts (Save/Cancel/Status…) are not repeated here.
import type { UiLocale } from '@/utils/uiText'

export type PageTextType = {
  backToList: string
  journal: string
  partner: string
  code: string
  employee: string
  totalAmount: string
  date: string
  amount: string
  credit: string
  debit: string
  product: string
  payment: string
  country: string
  documentNumber: string
  description: string
  department: string
  cancelled: string
  unit: string
  quantity: string
  account: string
  paymentDocument: string
  company: string
  active: string
  toDate: string
  narration: string
  scheduledDate: string
  tableView: string
  printReport: string
  no: string
  orderDate: string
  invoiceDate: string
  invoiceNumber: string
  documentNo: string
  all: string
  lineTotal: string
  fromDate: string
  payrollStructure: string
  reconciliation: string
  unitPrice: string
  draft: string
  generalInfo: string
  tax: string
  nonzeroOnly: string
  pendingApproval: string
  outstanding: string
  approved: string
  parentCategory: string
  payrollPeriod: string
  color: string
  completionDate: string
  paymentDate: string
  fullName: string
  netPay: string
  posted: string
  category: string
  leaveType: string
  allocationType: string
  paymentType: string
  otherInfo: string
  sequence: string
  appliesTo: string
  document: string
  reconciledWithThisEntry: string
  reconciledWithThisDocument: string
  invoiced: string
  doneQty: string
  validUntil: string
  accrualPlan: string
  accounting: string
  scheduleType: string
  journalType: string
  productType: string
  accountType: string
  taxType: string
  codeNumber: string
  salaryCategory: string
  taxGroup: string
  closingBalance: string
  balance: string
  hours: string
  comparePreviousPeriod: string
  expenseAccount: string
  revenueAccount: string
  defaultAccount: string
  salaryRuleName: string
  addPayment: string
  duration: string
  total: string
  journalEntry: string
  reconciled: string
  paid: string
  refused: string
  workEmail: string
  salePrice: string
  completed: string
  cancelEntry: string
  destinationWarehouse: string
  sourceWarehouse: string
  noEntriesInPeriod: string
  symbol: string
  timeType: string
  internalReference: string
  journalCode: string
  accountCode: string
  payslip: string
  currentHeadcount: string
  decimalPlaces: string
  untaxedAmountLabel: string
  createPayslip: string
  categoryName: string
  scheduleName: string
  employeeTypeName: string
  timeTypeName: string
  ruleCategoryName: string
  departmentName: string
  productName: string
  journalName: string
  accountName: string
  taxName: string
  jobPositionName: string
  reference: string
  addLine: string
  currency: string
  reject: string
  deleteCancelledEntry: string
  deletePaymentDocument: string
  resetToDraft: string
  deleteLine: string
  addProductLine: string
  payrollCalcTab: string
  inputOptionsTab: string
  relatedDocumentsTab: string
  workedDaysTab: string
  inputsTab: string
  invoiceDetailsTab: string
  journalItemsTab: string
  jobTab: string
  confirmed: string
  sent: string
  toApprove: string
  unpaid: string
  notSelectedOption: string
  notChosenOption: string
  selectProductOption: string
  applyChanges: string
  saveDraft: string
  registerAndPost: string
  post: string
  add: string
  payPayslip: string
  payPayroll: string
  validatePayslip: string
  cancelPayslip: string
  deletePayslip: string
  deleteEntry: string
  deleteQuotation: string
  note: string
  value: string
  fixedAmount: string
  defaultValue: string
  normalHours: string
  overtime: string
  previousMonth: string
  nextMonth: string
  entryDate: string
  entryNumber: string
  dueDate: string
  customer: string
  vendor: string
  manager: string
  jobTitle: string
  phone: string
  days: string
  requestedQty: string
  returnQty: string
  reservedQty: string
  originDocument: string
  openOriginDocument: string
  delivered: string
  received: string
  remaining: string
  movementInPeriod: string
  documentType: string
  reportType: string
  invoiceRequired: string
  payslipRequired: string
  journalRequired: string
  customerRequired: string
  vendorRequired: string
  name: string
  titleLabel: string
  displayTab: string
  trackInventory: string
  valuation: string
  costMethod: string
  inventoryValuationAccount: string
  warehouseJournal: string
  taxAccount: string
  currencyCode: string
  inputCode: string
  inputName: string
  salaryLineName: string
  pythonCodeLabel: string
  pythonCondition: string
  percentageBase: string
  percentage: string
  ratePercent: string
  domainLabel: string
  computationRound: string
  analyticDistribution: string
  usedInDefinition: string
  inputSuffix: string
  inputInstructions: string
  explanationTemplate: string
  additionalDisplayName: string
  additionalInfoPrintedBelow: string
  exampleNetSalary: string
  session: string
  fullDay: string
  fromTime: string
  toTime: string
  hoursPerWeek: string
  hoursPerDay: string
  daysPerWeek: string
  weeklyPreview: string
  referenceSchedule: string
  asOfDate: string
  noReportDataAtDate: string
  noComparison: string
  samePeriodLastYear: string
  ruleCount: string
  productCount: string
  recruitmentTarget: string
  applicableEmployeeTypes: string
  employeeClass: string
  durationType: string
  rounding: string
  payrollSchedule: string
  salaryType: string
  basicSalary: string
  totalIncome: string
  paidWorkedDays: string
  plannedDeliveryDate: string
  actualDeliveryDate: string
  actualReceiptDate: string
  leaveDate: string
  secondApprover: string
  firstApprover: string
  workEntryTypeLabel: string
  relatedPayments: string
  relatedPayslips: string
  reconciledWithThisInvoice: string
  reconciledWithRefund: string
  journalLine: string
  productLine: string
  refundDocument: string
  salesOrder: string
  quotationNumber: string
  payslipNumber: string
  openPaymentEntry: string
  existingSalaryRule: string
  payrollStructureName: string
  onHandQty: string
  invoiceStatus: string
  optionalOnLabel: string
  inputFromEmployee: string
  inputFromPayslip: string
  countsAs: string
  computationTab: string
  condition: string
  costPrice: string
  untaxedLineTotal: string
  unitPriceAmount: string
  payrollClosingDate: string
  vietnam: string
  foreign: string
  saveInvoiceLines: string
  deleteProductLine: string
  deleteWorkLine: string
  approvedStep1: string
  approvedStep2: string
  resetPayslipToDraft: string
  createInvoiceCustomer: string
  createInvoiceVendor: string
  createNewInvoice: string
  createJournalEntry: string
  createPaymentDocument: string
  createEmployee: string
  createLeave: string
  createAllocation: string
  createSchedule: string
  createEmployeeType: string
  createTimeType: string
  createDepartment: string
  createJobPosition: string
  createAccount: string
  createJournal: string
  createCurrency: string
  createTax: string
  createProduct: string
  createCategory: string
  createPayrollStructure: string
  createSalaryRule: string
  createRuleCategory: string
  createQuotation: string
  createRFQ: string
  attachToStructure: string
  addNewRule: string
  confirmDeletePayment: string
  deleteEntryTitle: string
  deleteEntryCancelled: string
  notSet: string
  notSetCategory: string
  notSetGroup: string
  notChosen: string
  operationFailed: string
  operationExecFailed: string
  relatedDocsLoadFailed: string
  reconciliationFailed: string
  entryDetailLoadFailed: string
  draftParen: string
  cancelledParen: string
  postedParen: string
  selectEmployeeOption: string
  selectLeaveTypeOption: string
  selectAllocationTypeOption: string
  systemDefault: string
  allStatuses: string
  salaryRule: string
  lastUpdated: string
  attendance: string
  attendanceAndLeave: string
  dueShort: string
  displayColor: string
  parentDepartment: string
  payrollJournal: string
  payrollJournalDoc: string
  debitAccount: string
  creditAccount: string
  debitTag: string
  creditTag: string
  salesTax: string
  purchaseTax: string
  expectedTotal: string
  symbolPosition: string
  byDuration: string
  taxPointLabel: string
  cashBasisTransitAccount: string
  manualRuleEditedNotice: string
  manualRuleCreatedNotice: string
  untaxedExpectedNotice: string
  domainExample: string
  structureType: string
  productNarration: string
  quotation: string
  quotationSent: string
  draftQuotation: string
  run: string
  runTestSuite: string
  runCoreBtn: string
  coreTestTitle: string
  extensionTestTitle: string
  notRunYet: string
  noCoreRunYet: string
  cashIn: string
  cashOut: string
  confirmDocument: string
  cancelLeaveBtn: string
  cancelDocumentBtn: string
  editLeaveBtn: string
  createLeaveBtn: string
  noCancel: string
  closeForm: string
  addWorkLine: string
  addInputLine: string
  deleteInputLine: string
  reloadSteps: string
  reloadStepsBe: string
  computePayslip: string
  computePayslipParen: string
  backToPayslip: string
  resetEntryToDraft: string
  sendForApproval: string
  resetToDraftFailed: string
  payInvoiceBtn: string
  payInvoiceHeading: string
  payPayrollHeading: string
  confirmReconcile: string
  stepCode: string
  lastResult: string
  customerInvoice: string
  vendorInvoice: string
  deliveryNote: string
  stockReceipt: string
  purchaseOrderDoc: string
  trialBalance: string
  generalLedger: string
  configurationHeading: string
  salaryAndContract: string
  personalInfo: string
  workContact: string
  emergencyContact: string
  payrollStructureParen: string
  workingScheduleParen: string
  employeeTypeParen: string
  scheduleParen: string
  employeeTypeLabel2: string
  jobPositionLabel2: string
  payrollStructureCode: string
  structureNameLabel: string
  salaryRuleCategoryFull: string
  payslipNameLabel: string
  relatedInvoiceHeading: string
  paymentEntryHeading: string
  paymentDocOfEntryHeading: string
  reconcileItemsHeading: string
  refundInfoHeading: string
  refundEntryHeading: string
  originalInvoiceHeading: string
  cancelPaymentDocHeading: string
  deleteShiftQ: string
  deleteRequestQ: string
  confirmDeleteQuotationFrag: string
  confirmCancelPaymentFrag: string
  unallocatedCreditTitle: string
  unallocatedCreditNotice: string
  noCustomerInvoices: string
  noVendorInvoices: string
  noDeliveryNotes: string
  noReceiptNotes: string
  noProductLines: string
  noProductLinesHint: string
  noRelatedPayments2: string
  noPaymentDocsForEntry: string
  noRefundEntries2: string
  noPayslipPaymentsReconciled: string
  payslipNoWorkLines: string
  payslipNoSalaryLines: string
  payslipNoInputLines: string
  entryNoLinesHint: string
  noWorkLinesHint: string
  dayNoShiftHint: string
  dayNoLeaveHint: string
  erpDataLoadFailed: string
  employeeListLoadFailed: string
  paymentDocLoadFailed: string
  pickingLoadFailed: string
  quotationLoadFailed: string
  rfqLoadFailed: string
  entryPostFailed: string
  paymentPostFailed: string
  payPayslipFailed: string
  cancelPayslipFailed: string
  confirmPayslipFailed: string
  createInvoiceFailed: string
  createVendorInvoiceFailed: string
  createPaymentFailed: string
  manualPayslipCreateFailed: string
  createBackorderFailed: string
  createReturnPickingFailed: string
  createPayslipFailed2: string
  saveEntryFailedPeriod: string
  saveInvoiceLinesFailed: string
  saveLeaveFailed2: string
  deleteEntryFailed: string
  deleteEntryFailedPeriod: string
  deletePaymentFailed: string
  deletePaymentFailedPeriod: string
  cancelPaymentFailed: string
  saveStructureFailed: string
  deleteStructureFailed: string
  deleteStructureTitle: string
  archiveDeleteStructureTitle: string
  showArchivedStructure: string
  saveScheduleFailed: string
  deleteScheduleFailed: string
  deleteScheduleTitle: string
  archiveDeleteScheduleTitle: string
  showArchivedSchedule: string
  saveTimeTypeFailed: string
  deleteTimeTypeFailed: string
  deleteTimeTypeTitle: string
  archiveDeleteTimeTypeTitle: string
  showArchivedTimeType: string
  saveEmployeeInfoFailed: string
  deleteEmployeeInfoFailed: string
  deleteEmployeeInfoTitle: string
  archiveDeleteEmployeeInfoTitle: string
  showArchivedEmployeeInfo: string
  saveRuleCategoryFailed: string
  deleteRuleCategoryFailed: string
  deleteRuleCategoryTitle: string
  archiveDeleteRuleCategoryTitle: string
  showArchivedRuleCategory: string
  saveSalaryRuleFailed: string
  deleteSalaryRuleFailed: string
  deleteSalaryRuleTitle: string
  archiveDeleteSalaryRuleTitle: string
  showArchivedSalaryRule: string
  saveProductFailed: string
  deleteProductFailed: string
  deleteProductTitle: string
  archiveDeleteProductTitle: string
  showArchivedProduct: string
  saveJournalFailed: string
  deleteJournalFailed: string
  deleteJournalTitle: string
  archiveDeleteJournalTitle: string
  showArchivedJournal: string
  saveAccountFailed: string
  deleteAccountFailed: string
  deleteAccountTitle: string
  archiveDeleteAccountTitle: string
  showArchivedAccount: string
  saveTaxFailed: string
  deleteTaxFailed: string
  deleteTaxTitle: string
  archiveDeleteTaxTitle: string
  showArchivedTax: string
  saveCurrencyFailed: string
  deleteCurrencyFailed: string
  deleteCurrencyTitle: string
  archiveDeleteCurrencyTitle: string
  showArchivedCurrency: string
  saveJobFailed: string
  deleteJobFailed: string
  deleteJobTitle: string
  archiveDeleteJobTitle: string
  showArchivedJob: string
  saveDepartmentFailed: string
  deleteDepartmentFailed: string
  deleteDepartmentTitle: string
  archiveDeleteDepartmentTitle: string
  showArchivedDepartment: string
  saveCategoryFailed: string
  saveQuotationFailed: string
  deleteQuotationFailed: string
  deleteQuotationTitle: string
  saveRFQFailed: string
  deleteRFQFailed: string
  deleteRFQTitle: string
  saveAllocationFailed: string
  deleteAllocationFailed: string
  deleteAllocationTitle: string
  deleteLeaveFailedAlt: string
  deleteLeaveFailed: string
  searchByStructure: string
  searchByTimeTypePh: string
  searchBySalaryRulePh: string
  searchByJournalPh: string
  searchByAccountPh: string
  searchByCurrencyPh: string
  searchByLeavePh: string
  searchByLeaveTypePh: string
  searchByQuotationPh: string
  searchByDocVendorPh: string
  searchByDocPartnerNotePh: string
  searchByDocPartnerAccountPh: string
  searchByDocRefPartnerPh: string
  searchByCategoryPh: string
  searchByRuleGroupPh: string
  searchByProductPh: string
  searchByTaxPh: string
  searchBySchedulePh: string
  searchByEmployeeTypePh: string
  searchByEmployeeNamePh: string
  searchByPayslipNamePh: string
  searchByDepartmentPh: string
  searchByJobPh: string
  searchStepPh: string
  selectProductPh2: string
  narrationPh: string
  addReasonPh: string
  pendingProcessing: string
  readyStatus: string
  pendingReservation: string
  deleteCancelledRFQ: string
  openVendorInvoiceEntry: string
  openCustomerInvoiceEntry: string
  openPaymentDetailEntry: string
  openPayslipEntry: string
  deleteLeaveShort: string
  checkReservedAllOpen: string
  checkReservedAllDeliveryOpen: string
  checkReservedFailed: string
  cancelEdit: string
  allJournals: string
  openingBalanceAbbr: string
  closingBalanceFull: string
  subtotalWord: string
  expectedLineTotal: string
  selectRuleToAttach: string
  leaveBySchedule: string
  viewAttendanceShort: string
  viewLeaveShort: string
  attendanceSheet: string
  stepWord: string
  selectPayslipToPayOption: string
  selectBankBookOption: string
  rootCategoryOption: string
  standardLabel: string
  fifoLabel: string
  averageLabel: string
  avcoLabel: string
  realtimeValuation: string
  periodicValuation: string
  selectExactlyTwoLines: string
  expectedReconcileAmount: string
  allCompaniesOption: string
  byCompanyOption: string
  noTypeAttached: string
  allCountriesOption: string
  leaveRequestDoc: string
  allocationWord: string
  leaveOverview: string
  saveEditPendingNotice: string
  hoursWord: string
  leaveDocRequiredNotice: string
  deleteLeaveTitle2: string
  allTypesWord: string
  allLeaveTypesWord: string
  regularAllocation: string
  deleteAllocationTitle2: string
  leaveAllocationDoc: string
  validFrom: string
  allocationQty: string
  monthlyLabel: string
  hourlyLabel: string
  everyMonth: string
  everyQuarter: string
  everyYear: string
  everyWeek: string
  halfYearly: string
  everyTwoWeeks: string
  employeeListHeading: string
  relationLockedNotice: string
  returnGoodsWord: string
  notSelectedWord: string
  optionalInputLines: string
  payslipAttendanceHeading: string
  attendancePeriod: string
  shiftCount: string
  totalWorkHours: string
  relatedEntriesHeading: string
  originWord: string
  payrollPaymentDocs: string
  reconciledWithThisPayslip: string
  netPayColon: string
  paidWorkdaysColon: string
  paymentStatusColon: string
  validatedParen: string
  paidParen: string
  journalStatusAria: string
  paymentStatusAria: string
  payslipStatusAria: string
  quotationStatusAria: string
  rfqStatusAria: string
  attendanceStatusAria: string
}

export const pageText: Record<UiLocale, PageTextType> = {
  vi: {
    "backToList": "Quay lại danh sách",
    "journal": "Sổ nhật ký",
    "partner": "Đối tác",
    "code": "Mã",
    "employee": "Nhân viên",
    "totalAmount": "Tổng tiền",
    "date": "Ngày",
    "amount": "Số tiền",
    "credit": "Có",
    "debit": "Nợ",
    "product": "Sản phẩm",
    "payment": "Thanh toán",
    "country": "Quốc gia",
    "documentNumber": "Số chứng từ",
    "description": "Mô tả",
    "department": "Phòng ban",
    "cancelled": "Đã hủy",
    "unit": "Đơn vị",
    "quantity": "Số lượng",
    "account": "Tài khoản",
    "paymentDocument": "Chứng từ thanh toán",
    "company": "Công ty",
    "active": "Đang sử dụng",
    "toDate": "Đến ngày",
    "narration": "Diễn giải",
    "scheduledDate": "Ngày dự kiến",
    "tableView": "Dạng bảng",
    "printReport": "In báo cáo",
    "no": "Không",
    "orderDate": "Ngày đặt hàng",
    "invoiceDate": "Ngày hoá đơn",
    "invoiceNumber": "Số hoá đơn",
    "documentNo": "Số phiếu",
    "all": "Tất cả",
    "lineTotal": "Thành tiền",
    "fromDate": "Từ ngày",
    "payrollStructure": "Cấu trúc lương",
    "reconciliation": "Đối soát",
    "unitPrice": "Đơn giá",
    "draft": "Nháp",
    "generalInfo": "Thông tin chung",
    "tax": "Thuế",
    "nonzeroOnly": "Chỉ dòng có giá trị khác không",
    "pendingApproval": "Chờ duyệt",
    "outstanding": "Còn nợ",
    "approved": "Đã duyệt",
    "parentCategory": "Danh mục cha",
    "payrollPeriod": "Kỳ lương",
    "color": "Màu sắc",
    "completionDate": "Ngày hoàn thành",
    "paymentDate": "Ngày thanh toán",
    "fullName": "Tên đầy đủ",
    "netPay": "Thực nhận",
    "posted": "Đã ghi sổ",
    "category": "Danh mục",
    "leaveType": "Loại nghỉ",
    "allocationType": "Loại phân bổ",
    "paymentType": "Loại thanh toán",
    "otherInfo": "Thông tin khác",
    "sequence": "Thứ tự",
    "appliesTo": "Áp dụng cho",
    "document": "Chứng từ",
    "reconciledWithThisEntry": "Đã đối soát với bút toán này",
    "reconciledWithThisDocument": "Đã đối soát với chứng từ này",
    "invoiced": "Đã lập hoá đơn",
    "doneQty": "Đã thực hiện",
    "validUntil": "Hiệu lực đến",
    "accrualPlan": "Kế hoạch tích lũy",
    "accounting": "Kế toán",
    "scheduleType": "Loại lịch",
    "journalType": "Loai nhật ký",
    "productType": "Loại sản phẩm",
    "accountType": "Loại tài khoản",
    "taxType": "Loại thuế",
    "codeNumber": "Mã số",
    "salaryCategory": "Nhóm lương",
    "taxGroup": "Nhóm thuế",
    "closingBalance": "Số cuối kỳ",
    "balance": "Số dư",
    "hours": "Số giờ",
    "comparePreviousPeriod": "So sánh kỳ trước",
    "expenseAccount": "Tài khoản chi phí",
    "revenueAccount": "Tài khoản doanh thu",
    "defaultAccount": "Tài khoản mặc định",
    "salaryRuleName": "Tên quy tắc lương",
    "addPayment": "Thêm thanh toán",
    "duration": "Thời lượng",
    "total": "Tổng cộng",
    "journalEntry": "Bút toán",
    "reconciled": "Đã đối soát",
    "paid": "Đã thanh toán",
    "refused": "Đã từ chối",
    "workEmail": "Email công việc",
    "salePrice": "Giá bán",
    "completed": "Hoàn thành",
    "cancelEntry": "Hủy bút toán",
    "destinationWarehouse": "Kho đích",
    "sourceWarehouse": "Kho nguồn",
    "noEntriesInPeriod": "Không có bút toán nào trong kỳ.",
    "symbol": "Ký hiệu",
    "timeType": "Loại thời gian",
    "internalReference": "Mã nội bộ",
    "journalCode": "Mã sổ nhật ký",
    "accountCode": "Mã tài khoản",
    "payslip": "Phiếu lương",
    "currentHeadcount": "Số nhân viên hiện tại",
    "decimalPlaces": "Số thập phân",
    "untaxedAmountLabel": "Số tiền trước thuế:",
    "createPayslip": "Tạo phiếu lương",
    "categoryName": "Tên danh mục",
    "scheduleName": "Tên lịch làm việc",
    "employeeTypeName": "Tên loại nhân viên",
    "timeTypeName": "Tên loại thời gian",
    "ruleCategoryName": "Tên nhóm quy tắc",
    "departmentName": "Tên phòng ban",
    "productName": "Tên sản phẩm",
    "journalName": "Tên sổ nhật ký",
    "accountName": "Tên tài khoản",
    "taxName": "Tên thuế",
    "jobPositionName": "Tên vị trí công việc",
    "reference": "Tham chiếu",
    "addLine": "Thêm dòng",
    "currency": "Tiền tệ",
    "reject": "Từ chối",
    "deleteCancelledEntry": "Xóa bút toán đã hủy",
    "deletePaymentDocument": "Xóa chứng từ thanh toán",
    "resetToDraft": "Đưa về nháp",
    "deleteLine": "Xóa dòng",
    "addProductLine": "Thêm dòng sản phẩm",
    "payrollCalcTab": "Tính lương",
    "inputOptionsTab": "Tuỳ chọn đầu vào",
    "relatedDocumentsTab": "Chứng từ liên quan",
    "workedDaysTab": "Ngày công",
    "inputsTab": "Nhập liệu",
    "invoiceDetailsTab": "Chi tiết hoá đơn",
    "journalItemsTab": "Hạng mục bút toán",
    "jobTab": "Công việc",
    "confirmed": "Đã xác nhận",
    "sent": "Đã gửi",
    "toApprove": "Cần phê duyệt",
    "unpaid": "Chưa thanh toán",
    "notSelectedOption": "— Không chọn —",
    "notChosenOption": "— Chưa chọn —",
    "selectProductOption": "— Chọn sản phẩm —",
    "applyChanges": "Áp dụng thay đổi",
    "saveDraft": "Lưu nháp",
    "registerAndPost": "Đăng ký và ghi sổ",
    "post": "Ghi sổ",
    "add": "Thêm",
    "payPayslip": "Thanh toán phiếu lương",
    "payPayroll": "Trả lương",
    "validatePayslip": "Xác nhận phiếu lương",
    "cancelPayslip": "Hủy phiếu lương",
    "deletePayslip": "Xóa phiếu lương",
    "deleteEntry": "Xóa bút toán",
    "deleteQuotation": "Xóa báo giá",
    "note": "Ghi chú",
    "value": "Giá trị",
    "fixedAmount": "Giá trị cố định",
    "defaultValue": "Giá trị mặc định",
    "normalHours": "Giờ thường",
    "overtime": "Tăng ca",
    "previousMonth": "Tháng trước",
    "nextMonth": "Tháng sau",
    "entryDate": "Ngày bút toán",
    "entryNumber": "Số bút toán",
    "dueDate": "Ngày đến hạn",
    "customer": "Khách hàng",
    "vendor": "Nhà cung cấp",
    "manager": "Quản lý",
    "jobTitle": "Chức danh",
    "phone": "Điện thoại",
    "days": "Số ngày",
    "requestedQty": "Số lượng yêu cầu",
    "returnQty": "Số lượng trả",
    "reservedQty": "Giữ chỗ",
    "originDocument": "Phiếu gốc",
    "openOriginDocument": "Mở phiếu gốc",
    "delivered": "Đã giao",
    "received": "Đã nhận",
    "remaining": "Còn lại",
    "movementInPeriod": "Phát sinh trong kỳ",
    "documentType": "Loại chứng từ",
    "reportType": "Loại báo cáo",
    "invoiceRequired": "Hoá đơn *",
    "payslipRequired": "Phiếu lương *",
    "journalRequired": "Sổ nhật ký *",
    "customerRequired": "Khách hàng *",
    "vendorRequired": "Nhà cung cấp *",
    "name": "Tên",
    "titleLabel": "Tiêu đề",
    "displayTab": "Hiển thị",
    "trackInventory": "Theo dõi tồn kho",
    "valuation": "Định giá",
    "costMethod": "Phương pháp giá vốn",
    "inventoryValuationAccount": "Tài khoản định giá tồn kho",
    "warehouseJournal": "Sổ nhật ký kho",
    "taxAccount": "Tài khoản thuế",
    "currencyCode": "Mã tiền tệ",
    "inputCode": "Mã nhập liệu",
    "inputName": "Tên đầu vào",
    "salaryLineName": "Tên dòng lương",
    "pythonCodeLabel": "Mã Python tính lương",
    "pythonCondition": "Điều kiện Python",
    "percentageBase": "Cơ sở tính phần trăm",
    "percentage": "Phần trăm (%)",
    "ratePercent": "Tỷ lệ (%)",
    "domainLabel": "Miền áp dụng",
    "computationRound": "Vòng tính",
    "analyticDistribution": "Phân bổ phân tích",
    "usedInDefinition": "Đang dùng trong định nghĩa?",
    "inputSuffix": "Hậu tố đầu vào",
    "inputInstructions": "Hướng dẫn người dùng nhập",
    "explanationTemplate": "Mẫu giải thích",
    "additionalDisplayName": "Tên hiển thị bổ sung",
    "additionalInfoPrintedBelow": "Thông tin thêm in dưới dòng quy tắc này",
    "exampleNetSalary": "VD: Lương thực nhận",
    "session": "Buổi",
    "fullDay": "Cả ngày",
    "fromTime": "Giờ từ",
    "toTime": "Giờ đến",
    "hoursPerWeek": "Giờ/tuần",
    "hoursPerDay": "Giờ/ngày",
    "daysPerWeek": "Ngày/tuần",
    "weeklyPreview": "Xem trước tuần",
    "referenceSchedule": "Lịch tham chiếu",
    "asOfDate": "Ngày chốt sổ",
    "noReportDataAtDate": "Báo cáo chưa có dữ liệu tại ngày chốt sổ này.",
    "noComparison": "Không so sánh",
    "samePeriodLastYear": "Cùng kỳ năm trước",
    "ruleCount": "Số quy tắc",
    "productCount": "Số sản phẩm",
    "recruitmentTarget": "Mục tiêu tuyển",
    "applicableEmployeeTypes": "Loại nhân viên áp dụng",
    "employeeClass": "Kiểu nhân viên",
    "durationType": "Kiểu thời lượng",
    "rounding": "Làm tròn",
    "payrollSchedule": "Lịch trả lương",
    "salaryType": "Loại lương",
    "basicSalary": "Lương cơ bản",
    "totalIncome": "Tổng thu nhập",
    "paidWorkedDays": "Ngày công trả lương",
    "plannedDeliveryDate": "Ngày giao dự kiến",
    "actualDeliveryDate": "Ngày giao thực tế",
    "actualReceiptDate": "Ngày nhập thực tế",
    "leaveDate": "Ngày nghỉ",
    "secondApprover": "Người duyệt lần hai",
    "firstApprover": "Người duyệt lần đầu",
    "workEntryTypeLabel": "Loại ngày công",
    "relatedPayments": "Thanh toán liên quan",
    "relatedPayslips": "Phiếu lương liên quan",
    "reconciledWithThisInvoice": "Đã đối soát với hoá đơn này",
    "reconciledWithRefund": "Đã đối soát với chứng từ hoàn",
    "journalLine": "Dòng bút toán",
    "productLine": "Dòng hàng hoá",
    "refundDocument": "Chứng từ hoàn",
    "salesOrder": "Đơn bán hàng",
    "quotationNumber": "Số báo giá",
    "payslipNumber": "Số phiếu lương",
    "openPaymentEntry": "Mở bút toán thanh toán",
    "existingSalaryRule": "Quy tắc lương có sẵn",
    "payrollStructureName": "Tên cấu trúc lương",
    "onHandQty": "Số lượng hiện có trong kho",
    "invoiceStatus": "Trạng thái hoá đơn",
    "optionalOnLabel": "Loại thời gian tuỳ chọn",
    "inputFromEmployee": "Nhận đầu vào: Nhân viên",
    "inputFromPayslip": "Nhận đầu vào: Phiếu lương",
    "countsAs": "Tính là",
    "computationTab": "Tính toán",
    "condition": "Điều kiện",
    "costPrice": "Giá vốn",
    "untaxedLineTotal": "Thành tiền (chưa thuế)",
    "unitPriceAmount": "Đơn giá/Số tiền",
    "payrollClosingDate": "Ngày chốt lương",
    "vietnam": "Việt Nam",
    "foreign": "Nước ngoài",
    "saveInvoiceLines": "Lưu dòng hoá đơn",
    "deleteProductLine": "Xóa dòng hàng hoá",
    "deleteWorkLine": "Xóa dòng giờ làm việc",
    "approvedStep1": "Duyệt bước 1",
    "approvedStep2": "Duyệt lần hai",
    "resetPayslipToDraft": "Đưa phiếu lương về nháp",
    "createInvoiceCustomer": "Tạo hoá đơn bán hàng",
    "createInvoiceVendor": "Tạo hoá đơn mua hàng",
    "createNewInvoice": "Tạo mới hoá đơn",
    "createJournalEntry": "Tạo mới bút toán",
    "createPaymentDocument": "Tạo mới chứng từ thanh toán",
    "createEmployee": "Tạo mới nhân viên",
    "createLeave": "Tạo mới đơn nghỉ",
    "createAllocation": "Tạo mới phân bổ",
    "createSchedule": "Tạo mới lịch làm việc",
    "createEmployeeType": "Tạo mới loại nhân viên",
    "createTimeType": "Tạo mới loại thời gian",
    "createDepartment": "Tạo mới phòng ban",
    "createJobPosition": "Tạo mới vị trí công việc",
    "createAccount": "Tạo mới tài khoản",
    "createJournal": "Tạo mới sổ nhật ký",
    "createCurrency": "Tạo mới tiền tệ",
    "createTax": "Tạo mới thuế",
    "createProduct": "Tạo mới sản phẩm",
    "createCategory": "Tạo mới danh mục",
    "createPayrollStructure": "Tạo mới cấu trúc lương",
    "createSalaryRule": "Tạo mới quy tắc lương",
    "createRuleCategory": "Tạo mới nhóm quy tắc lương",
    "createQuotation": "Tạo mới báo giá",
    "createRFQ": "Tạo mới yêu cầu báo giá",
    "attachToStructure": "Gắn vào cấu trúc",
    "addNewRule": "Thêm quy tắc mới",
    "confirmDeletePayment": "Bạn có chắc muốn xóa hẳn chứng từ thanh toán",
    "deleteEntryTitle": "Xóa bút toán",
    "deleteEntryCancelled": "Xóa bút toán đã huỷ",
    "notSet": "(Không đặt)",
    "notSetCategory": "(Không đặt danh mục)",
    "notSetGroup": "(Không đặt nhóm)",
    "notChosen": "(Không chọn)",
    "operationFailed": "Thao tác thất bại",
    "operationExecFailed": "Thực hiện thao tác thất bại",
    "relatedDocsLoadFailed": "Không tải được chứng từ liên quan từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.",
    "reconciliationFailed": "Đối soát thất bại.",
    "entryDetailLoadFailed": "Không tải được chi tiết bút toán",
    "draftParen": "Nháp",
    "cancelledParen": "Đã hủy",
    "postedParen": "Đã ghi sổ",
    "selectEmployeeOption": "— Chọn nhân viên —",
    "selectLeaveTypeOption": "— Chọn loại nghỉ —",
    "selectAllocationTypeOption": "— Chọn loại phân bổ —",
    "systemDefault": "(Mặc định của hệ thống)",
    "allStatuses": "Mọi trạng thái",
    "salaryRule": "Quy tắc lương",
    "lastUpdated": "Cập nhật lần cuối",
    "attendance": "Chấm công",
    "attendanceAndLeave": "Chấm công & Nghỉ phép",
    "dueShort": "Đáo hạn",
    "displayColor": "Màu hiển thị",
    "parentDepartment": "Phòng ban cấp trên",
    "payrollJournal": "Sổ nhật ký lương",
    "payrollJournalDoc": "Sổ nhật ký trả lương",
    "debitAccount": "Tài khoản Nợ",
    "creditAccount": "Tài khoản Có",
    "debitTag": "Tag Nợ",
    "creditTag": "Tag Có",
    "salesTax": "Thuế bán hàng",
    "purchaseTax": "Thuế mua hàng",
    "expectedTotal": "Tổng dự kiến",
    "symbolPosition": "Vị trí ký hiệu",
    "byDuration": "Theo thời lượng",
    "taxPointLabel": "Thời điểm phát sinh thuế",
    "cashBasisTransitAccount": "Tài khoản chuyển tiếp cơ sở tiền mặt",
    "manualRuleEditedNotice": "Quy tắc này đã được sửa thủ công và sẽ không còn được hệ thống tự động cập nhật.",
    "manualRuleCreatedNotice": "Quy tắc này do người dùng tự tạo; hệ thống sẽ không tự động cập nhật nó.",
    "untaxedExpectedNotice": "Số tiền trước thuế là dự kiến theo số lượng × đơn giá; BE tính thuế và tổng cộng khi lưu.",
    "domainExample": "VD: [('country_id', '=', 241)] — áp dụng trên phiếu lương (hr.payslip)",
    "structureType": "Loại cấu trúc",
    "productNarration": "Sản phẩm / Diễn giải",
    "quotation": "Báo giá",
    "quotationSent": "Báo giá đã gửi",
    "draftQuotation": "Báo giá (nháp)",
    "run": "Chạy",
    "runTestSuite": "Chạy kiểm thử",
    "runCoreBtn": "Chạy run core",
    "coreTestTitle": "Run core — kiểm thử toàn bộ ERP ↔ Odoo",
    "extensionTestTitle": "Run extension — chạy từng bước N(x)",
    "notRunYet": "Chưa chạy",
    "noCoreRunYet": "Chưa chạy run core lần nào trong phiên này.",
    "cashIn": "Thu tiền",
    "cashOut": "Chi tiền",
    "confirmDocument": "Xác nhận phiếu",
    "cancelLeaveBtn": "Hủy đơn",
    "cancelDocumentBtn": "Hủy phiếu",
    "editLeaveBtn": "Sửa đơn",
    "createLeaveBtn": "Tạo đơn nghỉ",
    "noCancel": "Không hủy",
    "closeForm": "Đóng form",
    "addWorkLine": "Thêm dòng giờ làm việc",
    "addInputLine": "Thêm dòng nhập liệu",
    "deleteInputLine": "Xóa dòng nhập liệu",
    "reloadSteps": "Tải lại danh mục bước",
    "reloadStepsBe": "Tải lại danh mục bước từ BE",
    "computePayslip": "Tính lại phiếu lương",
    "computePayslipParen": "Tính lại phiếu lương",
    "backToPayslip": "Quay lại phiếu lương",
    "resetEntryToDraft": "Đưa bút toán về nháp",
    "sendForApproval": "Đưa về chờ duyệt",
    "resetToDraftFailed": "Đưa về nháp thất bại.",
    "payInvoiceBtn": "Thanh toán hoá đơn này",
    "payInvoiceHeading": "Thanh toán hoá đơn",
    "payPayrollHeading": "Thanh toán lương",
    "confirmReconcile": "Xác nhận đối soát",
    "stepCode": "Mã bước",
    "lastResult": "Kết quả lần cuối",
    "customerInvoice": "Hoá đơn bán hàng",
    "vendorInvoice": "Hoá đơn mua hàng",
    "deliveryNote": "Phiếu giao hàng",
    "stockReceipt": "Phiếu nhập kho",
    "purchaseOrderDoc": "Đơn mua hàng",
    "trialBalance": "Bảng cân đối thử",
    "generalLedger": "Sổ cái",
    "configurationHeading": "Cấu hình",
    "salaryAndContract": "Lương & Hợp đồng",
    "personalInfo": "Thông tin cá nhân",
    "workContact": "Liên hệ công việc",
    "emergencyContact": "Liên hệ khẩn cấp",
    "payrollStructureParen": "Cấu trúc lương",
    "workingScheduleParen": "Lịch làm việc",
    "employeeTypeParen": "Loại nhân viên",
    "scheduleParen": "Lịch làm việc",
    "employeeTypeLabel2": "Loại nhân viên",
    "jobPositionLabel2": "Vị trí công việc",
    "payrollStructureCode": "Mã cấu trúc",
    "structureNameLabel": "Tên cấu trúc",
    "salaryRuleCategoryFull": "Nhóm quy tắc lương",
    "payslipNameLabel": "Tên phiếu lương",
    "relatedInvoiceHeading": "Hoá đơn liên quan",
    "paymentEntryHeading": "Bút toán thanh toán",
    "paymentDocOfEntryHeading": "Chứng từ thanh toán của bút toán",
    "reconcileItemsHeading": "Hạng mục đối soát",
    "refundInfoHeading": "Thông tin hoàn trả",
    "refundEntryHeading": "Bút toán hoàn trả tiền",
    "originalInvoiceHeading": "Hoá đơn gốc",
    "cancelPaymentDocHeading": "Hủy chứng từ thanh toán",
    "deleteShiftQ": "Xóa ca này?",
    "deleteRequestQ": "Xóa đơn này?",
    "confirmDeleteQuotationFrag": "Bạn có chắc muốn xóa báo giá",
    "confirmCancelPaymentFrag": "Bạn có chắc muốn hủy chứng từ thanh toán",
    "unallocatedCreditTitle": "Dư có chưa phân bổ",
    "unallocatedCreditNotice": "Bạn có dư có chưa phân bổ được kê dưới đây cho nhân viên này.",
    "noCustomerInvoices": "Chưa có hoá đơn bán hàng nào.",
    "noVendorInvoices": "Chưa có hoá đơn mua hàng nào.",
    "noDeliveryNotes": "Chưa có phiếu giao hàng nào.",
    "noReceiptNotes": "Chưa có phiếu nhập kho nào.",
    "noProductLines": "Chưa có dòng hàng hoá.",
    "noProductLinesHint": "Chưa có dòng hàng hoá — bấm Thêm dòng để thêm sản phẩm.",
    "noRelatedPayments2": "Chưa có thanh toán liên quan.",
    "noPaymentDocsForEntry": "Chưa có chứng từ thanh toán liên quan.",
    "noRefundEntries2": "Chưa có bút toán hoàn trả tiền nào cho các chứng từ hoàn này.",
    "noPayslipPaymentsReconciled": "Chưa có chứng từ thanh toán lương nào đã đối soát với phiếu này.",
    "payslipNoWorkLines": "Phiếu lương này chưa có dòng ngày công.",
    "payslipNoSalaryLines": "Phiếu lương này chưa có dòng tính lương.",
    "payslipNoInputLines": "Phiếu lương này không có dòng nhập liệu điều chỉnh.",
    "entryNoLinesHint": "Bút toán chưa có dòng nào. Nhấn “Thêm dòng” để bắt đầu nhập.",
    "noWorkLinesHint": "Chưa có dòng giờ làm việc nào. Bấm “Thêm dòng giờ làm việc” để khai khung giờ.",
    "dayNoShiftHint": "Ngày này chưa có ca chấm công — nhập giờ vào/ra để tạo ca mới.",
    "dayNoLeaveHint": "Ngày này chưa có đơn nghỉ nào.",
    "erpDataLoadFailed": "Chưa tải được dữ liệu từ ERP.",
    "employeeListLoadFailed": "Không tải được danh sách nhân viên",
    "paymentDocLoadFailed": "Không tải được chứng từ thanh toán",
    "pickingLoadFailed": "Không tải được phiếu kho",
    "quotationLoadFailed": "Không tải được báo giá",
    "rfqLoadFailed": "Không tải được yêu cầu báo giá",
    "entryPostFailed": "Ghi sổ thất bại.",
    "paymentPostFailed": "Ghi sổ chứng từ thanh toán thất bại",
    "payPayslipFailed": "Trả lương thất bại",
    "cancelPayslipFailed": "Hủy phiếu thất bại",
    "confirmPayslipFailed": "Xác nhận phiếu thất bại",
    "createInvoiceFailed": "Tạo hoá đơn thất bại",
    "createVendorInvoiceFailed": "Tạo hoá đơn mua thất bại",
    "createPaymentFailed": "Tạo chứng từ thanh toán thất bại",
    "manualPayslipCreateFailed": "Tạo phiếu thủ công thất bại. Kiểm tra ERP Java đã chạy chưa.",
    "createBackorderFailed": "Tạo phiếu backorder cho phần chưa thực hiện",
    "createReturnPickingFailed": "Tạo phiếu trả hàng thất bại",
    "createPayslipFailed2": "Tạo phiếu lương thất bại",
    "saveEntryFailedPeriod": "Lưu bút toán thất bại.",
    "saveInvoiceLinesFailed": "Lưu dòng hoá đơn thất bại.",
    "saveLeaveFailed2": "Lưu đơn nghỉ thất bại",
    "deleteEntryFailed": "Xóa bút toán thất bại",
    "deleteEntryFailedPeriod": "Xóa bút toán thất bại.",
    "deletePaymentFailed": "Xóa chứng từ thanh toán thất bại",
    "deletePaymentFailedPeriod": "Xóa chứng từ thanh toán thất bại.",
    "cancelPaymentFailed": "Hủy chứng từ thanh toán thất bại",
    "saveStructureFailed": "Lưu cấu trúc lương thất bại",
    "deleteStructureFailed": "Xóa cấu trúc lương thất bại",
    "deleteStructureTitle": "Xóa cấu trúc lương",
    "archiveDeleteStructureTitle": "Xóa (lưu trữ) cấu trúc lương",
    "showArchivedStructure": "Hiển thị cấu trúc lương đã lưu trữ",
    "saveScheduleFailed": "Lưu lịch làm việc thất bại",
    "deleteScheduleFailed": "Xóa lịch làm việc thất bại",
    "deleteScheduleTitle": "Xóa lịch làm việc",
    "archiveDeleteScheduleTitle": "Xóa (lưu trữ) lịch làm việc",
    "showArchivedSchedule": "Hiển thị lịch làm việc đã lưu trữ",
    "saveTimeTypeFailed": "Lưu loại thời gian thất bại",
    "deleteTimeTypeFailed": "Xóa loại thời gian thất bại",
    "deleteTimeTypeTitle": "Xóa loại thời gian",
    "archiveDeleteTimeTypeTitle": "Xóa (lưu trữ) loại thời gian",
    "showArchivedTimeType": "Hiển thị loại thời gian đã lưu trữ",
    "saveEmployeeInfoFailed": "Lưu thông tin nhân viên thất bại",
    "deleteEmployeeInfoFailed": "Xóa nhân viên thất bại",
    "deleteEmployeeInfoTitle": "Xóa nhân viên",
    "archiveDeleteEmployeeInfoTitle": "Xóa (lưu trữ) nhân viên",
    "showArchivedEmployeeInfo": "Hiển thị nhân viên đã lưu trữ",
    "saveRuleCategoryFailed": "Lưu nhóm quy tắc lương thất bại",
    "deleteRuleCategoryFailed": "Xóa nhóm quy tắc lương thất bại",
    "deleteRuleCategoryTitle": "Xóa nhóm quy tắc lương",
    "archiveDeleteRuleCategoryTitle": "Xóa (lưu trữ) nhóm quy tắc lương",
    "showArchivedRuleCategory": "Hiển thị nhóm đã lưu trữ",
    "saveSalaryRuleFailed": "Lưu quy tắc lương thất bại",
    "deleteSalaryRuleFailed": "Xóa quy tắc lương thất bại",
    "deleteSalaryRuleTitle": "Xóa quy tắc lương",
    "archiveDeleteSalaryRuleTitle": "Xóa (lưu trữ) quy tắc lương",
    "showArchivedSalaryRule": "Hiển thị quy tắc lương đã lưu trữ",
    "saveProductFailed": "Lưu sản phẩm thất bại",
    "deleteProductFailed": "Xóa sản phẩm thất bại",
    "deleteProductTitle": "Xóa sản phẩm",
    "archiveDeleteProductTitle": "Xóa (lưu trữ) sản phẩm",
    "showArchivedProduct": "Hiển thị sản phẩm đã lưu trữ",
    "saveJournalFailed": "Lưu sổ nhật ký thất bại",
    "deleteJournalFailed": "Xóa sổ nhật ký thất bại",
    "deleteJournalTitle": "Xóa sổ nhật ký",
    "archiveDeleteJournalTitle": "Xóa (lưu trữ) sổ nhật ký",
    "showArchivedJournal": "Hiển thị sổ nhật ký đã lưu trữ",
    "saveAccountFailed": "Lưu tài khoản thất bại",
    "deleteAccountFailed": "Xóa tài khoản thất bại",
    "deleteAccountTitle": "Xóa tài khoản",
    "archiveDeleteAccountTitle": "Xóa (lưu trữ) tài khoản",
    "showArchivedAccount": "Hiển thị tài khoản đã lưu trữ",
    "saveTaxFailed": "Lưu thuế thất bại",
    "deleteTaxFailed": "Xóa thuế thất bại",
    "deleteTaxTitle": "Xóa thuế",
    "archiveDeleteTaxTitle": "Xóa (lưu trữ) thuế",
    "showArchivedTax": "Hiển thị thuế đã lưu trữ",
    "saveCurrencyFailed": "Lưu tiền tệ thất bại",
    "deleteCurrencyFailed": "Xóa tiền tệ thất bại",
    "deleteCurrencyTitle": "Xóa tiền tệ",
    "archiveDeleteCurrencyTitle": "Xóa (lưu trữ) tiền tệ",
    "showArchivedCurrency": "Hiển thị tiền tệ đã lưu trữ",
    "saveJobFailed": "Lưu vị trí công việc thất bại",
    "deleteJobFailed": "Xóa vị trí công việc thất bại",
    "deleteJobTitle": "Xóa vị trí công việc",
    "archiveDeleteJobTitle": "Xóa (lưu trữ) vị trí công việc",
    "showArchivedJob": "Hiển thị vị trí đã lưu trữ",
    "saveDepartmentFailed": "Lưu phòng ban thất bại",
    "deleteDepartmentFailed": "Xóa phòng ban thất bại",
    "deleteDepartmentTitle": "Xóa phòng ban",
    "archiveDeleteDepartmentTitle": "Xóa (lưu trữ) phòng ban",
    "showArchivedDepartment": "Hiển thị phòng ban đã lưu trữ",
    "saveCategoryFailed": "Lưu danh mục thất bại",
    "saveQuotationFailed": "Lưu báo giá thất bại",
    "deleteQuotationFailed": "Xóa báo giá thất bại",
    "deleteQuotationTitle": "Xóa báo giá",
    "saveRFQFailed": "Lưu yêu cầu báo giá thất bại",
    "deleteRFQFailed": "Xóa yêu cầu báo giá thất bại",
    "deleteRFQTitle": "Xóa yêu cầu báo giá",
    "saveAllocationFailed": "Lưu phân bổ thất bại",
    "deleteAllocationFailed": "Xóa phân bổ thất bại",
    "deleteAllocationTitle": "Xóa phân bổ",
    "deleteLeaveFailedAlt": "Xóa đơn nghỉ thất bại",
    "deleteLeaveFailed": "Xóa đơn nghỉ thất bại",
    "searchByStructure": "Tìm theo mã hoặc tên cấu trúc lương",
    "searchByTimeTypePh": "Tìm theo mã hoặc tên loại thời gian",
    "searchBySalaryRulePh": "Tìm theo mã hoặc tên quy tắc lương",
    "searchByJournalPh": "Tìm theo mã hoặc tên sổ nhật ký",
    "searchByAccountPh": "Tìm theo mã hoặc tên tài khoản",
    "searchByCurrencyPh": "Tìm theo mã hoặc tên tiền tệ",
    "searchByLeavePh": "Tìm theo nhân viên, mô tả hoặc mã loại nghỉ",
    "searchByLeaveTypePh": "Tìm theo nhân viên, tiêu đề hoặc mã loại",
    "searchByQuotationPh": "Tìm theo số báo giá hoặc khách hàng",
    "searchByDocVendorPh": "Tìm theo số chứng từ hoặc nhà cung cấp",
    "searchByDocPartnerNotePh": "Tìm theo số chứng từ, đối tác hoặc ghi chú",
    "searchByDocPartnerAccountPh": "Tìm theo số chứng từ, đối tác hoặc mã tài khoản",
    "searchByDocRefPartnerPh": "Tìm theo số chứng từ, tham chiếu hoặc đối tác",
    "searchByCategoryPh": "Tìm theo tên danh mục",
    "searchByRuleGroupPh": "Tìm theo tên hoặc mã nhóm quy tắc",
    "searchByProductPh": "Tìm theo tên hoặc mã sản phẩm",
    "searchByTaxPh": "Tìm theo tên hoặc mô tả thuế",
    "searchBySchedulePh": "Tìm theo tên lịch làm việc",
    "searchByEmployeeTypePh": "Tìm theo tên loại nhân viên",
    "searchByEmployeeNamePh": "Tìm theo tên nhân viên",
    "searchByPayslipNamePh": "Tìm theo tên phiếu / nhân viên",
    "searchByDepartmentPh": "Tìm theo tên phòng ban",
    "searchByJobPh": "Tìm theo tên vị trí công việc",
    "searchStepPh": "Tìm bước theo mã N(x), khóa bước hoặc mô tả",
    "selectProductPh2": "Chọn sản phẩm…",
    "narrationPh": "Diễn giải…",
    "addReasonPh": "Thêm một lý do...",
    "pendingProcessing": "Chờ xử lý",
    "readyStatus": "Sẵn sàng",
    "pendingReservation": "Chờ giữ hàng",
    "deleteCancelledRFQ": "Xóa yêu cầu báo giá đã hủy",
    "openVendorInvoiceEntry": "Mở chi tiết bút toán của hoá đơn mua này",
    "openCustomerInvoiceEntry": "Mở chi tiết bút toán của hoá đơn bán này",
    "openPaymentDetailEntry": "Mở chi tiết bút toán thanh toán",
    "openPayslipEntry": "Mở chi tiết bút toán lương này",
    "deleteLeaveShort": "Xóa đơn",
    "checkReservedAllOpen": "Kiểm tra giữ chỗ tất cả phiếu mở",
    "checkReservedAllDeliveryOpen": "Kiểm tra giữ chỗ tất cả phiếu giao mở",
    "checkReservedFailed": "Kiểm tra giữ chỗ thất bại",
    "cancelEdit": "Hủy sửa",
    "allJournals": "Tất cả sổ",
    "openingBalanceAbbr": "SDĐK",
    "closingBalanceFull": "Số dư cuối kỳ",
    "subtotalWord": "Cộng",
    "expectedLineTotal": "Thành tiền (dự kiến)",
    "selectRuleToAttach": "(Chọn quy tắc để gắn)",
    "leaveBySchedule": "Ngày nghỉ theo lịch làm việc",
    "viewAttendanceShort": "Bấm để xem / sửa chấm công",
    "viewLeaveShort": "Bấm để xem / tạo / duyệt đơn nghỉ",
    "attendanceSheet": "Bảng chấm công",
    "stepWord": "Bước",
    "selectPayslipToPayOption": "— Chọn phiếu lương đã xác nhận còn phải trả —",
    "selectBankBookOption": "— Chọn sổ ngân hàng/tiền mặt —",
    "rootCategoryOption": "(Danh mục gốc)",
    "standardLabel": "Tiêu chuẩn",
    "fifoLabel": "FIFO — nhập trước xuất trước",
    "averageLabel": "Bình quân",
    "avcoLabel": "Bình quân gia quyền",
    "realtimeValuation": "Theo thời gian thực",
    "periodicValuation": "Định kỳ cuối kỳ",
    "selectExactlyTwoLines": "Chỉ được chọn đúng 2 dòng để đối soát — bỏ chọn bớt.",
    "expectedReconcileAmount": "Số đối soát dự kiến:",
    "allCompaniesOption": "(Hiển thị với tất cả công ty)",
    "byCompanyOption": "(Theo công ty)",
    "noTypeAttached": "(Không gắn loại)",
    "allCountriesOption": "(Tất cả quốc gia)",
    "leaveRequestDoc": "Đơn nghỉ phép",
    "allocationWord": "Phân bổ",
    "leaveOverview": "Tổng quan ngày nghỉ",
    "saveEditPendingNotice": "Lưu sửa sẽ đưa đơn về trạng thái Chờ duyệt.",
    "hoursWord": "giờ",
    "leaveDocRequiredNotice": "Loại nghỉ này yêu cầu giấy tờ chứng minh khi nộp đơn.",
    "deleteLeaveTitle2": "Xóa đơn nghỉ",
    "allTypesWord": "Mọi loại",
    "allLeaveTypesWord": "Mọi loại nghỉ",
    "regularAllocation": "Phân bổ thường (không tích lũy)",
    "deleteAllocationTitle2": "Xóa phân bổ ngày nghỉ",
    "leaveAllocationDoc": "Phân bổ ngày nghỉ",
    "validFrom": "Hiệu lực từ",
    "allocationQty": "Số lượng phân bổ",
    "monthlyLabel": "Tháng",
    "hourlyLabel": "Giờ",
    "everyMonth": "Hàng tháng",
    "everyQuarter": "Hàng quý",
    "everyYear": "Hàng năm",
    "everyWeek": "Hàng tuần",
    "halfYearly": "Nửa năm",
    "everyTwoWeeks": "2 tuần/lần",
    "employeeListHeading": "Danh sách nhân viên",
    "relationLockedNotice": "Chưa tải được quan hệ hiện tại — ô đang khoá tới khi đọc lại được.",
    "returnGoodsWord": "Trả hàng",
    "notSelectedWord": "Không chọn",
    "optionalInputLines": "Nhập liệu điều chỉnh (tùy chọn)",
    "payslipAttendanceHeading": "Chấm công của phiếu lương này",
    "attendancePeriod": "Kỳ chấm công",
    "shiftCount": "Số ca",
    "totalWorkHours": "Tổng giờ làm việc",
    "relatedEntriesHeading": "Bút toán liên quan",
    "originWord": "Nguồn gốc",
    "payrollPaymentDocs": "Chứng từ thanh toán lương",
    "reconciledWithThisPayslip": "Đã đối soát với phiếu này",
    "netPayColon": "Thực nhận:",
    "paidWorkdaysColon": "Ngày công trả lương:",
    "paymentStatusColon": "Trạng thái thanh toán:",
    "validatedParen": "Đã xác nhận",
    "paidParen": "Đã trả lương",
    "journalStatusAria": "Trạng thái bút toán",
    "paymentStatusAria": "Trạng thái chứng từ thanh toán",
    "payslipStatusAria": "Trạng thái phiếu lương",
    "quotationStatusAria": "Trạng thái báo giá",
    "rfqStatusAria": "Trạng thái yêu cầu báo giá",
    "attendanceStatusAria": "Trạng thái chấm công trong ngày"
  },
  en: {
    "backToList": "Back to list",
    "journal": "Journal",
    "partner": "Partner",
    "code": "Code",
    "employee": "Employee",
    "totalAmount": "Total amount",
    "date": "Date",
    "amount": "Amount",
    "credit": "Credit",
    "debit": "Debit",
    "product": "Product",
    "payment": "Payment",
    "country": "Country",
    "documentNumber": "Document No.",
    "description": "Description",
    "department": "Department",
    "cancelled": "Cancelled",
    "unit": "Unit",
    "quantity": "Quantity",
    "account": "Account",
    "paymentDocument": "Payment",
    "company": "Company",
    "active": "Active",
    "toDate": "To date",
    "narration": "Narration",
    "scheduledDate": "Scheduled date",
    "tableView": "Table view",
    "printReport": "Print report",
    "no": "No",
    "orderDate": "Order date",
    "invoiceDate": "Invoice date",
    "invoiceNumber": "Invoice No.",
    "documentNo": "Document No.",
    "all": "All",
    "lineTotal": "Line total",
    "fromDate": "From date",
    "payrollStructure": "Payroll structure",
    "reconciliation": "Reconciliation",
    "unitPrice": "Unit price",
    "draft": "Draft",
    "generalInfo": "General information",
    "tax": "Tax",
    "nonzeroOnly": "Only non-zero lines",
    "pendingApproval": "Pending approval",
    "outstanding": "Balance due",
    "approved": "Approved",
    "parentCategory": "Parent category",
    "payrollPeriod": "Payroll period",
    "color": "Color",
    "completionDate": "Completion date",
    "paymentDate": "Payment date",
    "fullName": "Full name",
    "netPay": "Net pay",
    "posted": "Posted",
    "category": "Category",
    "leaveType": "Leave type",
    "allocationType": "Allocation type",
    "paymentType": "Payment type",
    "otherInfo": "Other information",
    "sequence": "Sequence",
    "appliesTo": "Applies to",
    "document": "Document",
    "reconciledWithThisEntry": "Reconciled with this entry",
    "reconciledWithThisDocument": "Reconciled with this document",
    "invoiced": "Invoiced",
    "doneQty": "Done",
    "validUntil": "Valid until",
    "accrualPlan": "Accrual plan",
    "accounting": "Accounting",
    "scheduleType": "Schedule type",
    "journalType": "Journal type",
    "productType": "Product type",
    "accountType": "Account type",
    "taxType": "Tax type",
    "codeNumber": "Code",
    "salaryCategory": "Salary category",
    "taxGroup": "Tax group",
    "closingBalance": "Closing balance",
    "balance": "Balance",
    "hours": "Hours",
    "comparePreviousPeriod": "Compare previous period",
    "expenseAccount": "Expense account",
    "revenueAccount": "Revenue account",
    "defaultAccount": "Default account",
    "salaryRuleName": "Salary rule name",
    "addPayment": "Add payment",
    "duration": "Duration",
    "total": "Total",
    "journalEntry": "Journal entry",
    "reconciled": "Reconciled",
    "paid": "Paid",
    "refused": "Refused",
    "workEmail": "Work email",
    "salePrice": "Sale price",
    "completed": "Completed",
    "cancelEntry": "Cancel entry",
    "destinationWarehouse": "Destination warehouse",
    "sourceWarehouse": "Source warehouse",
    "noEntriesInPeriod": "No journal entries in this period.",
    "symbol": "Symbol",
    "timeType": "Time type",
    "internalReference": "Internal reference",
    "journalCode": "Journal code",
    "accountCode": "Account code",
    "payslip": "Payslip",
    "currentHeadcount": "Current headcount",
    "decimalPlaces": "Decimal places",
    "untaxedAmountLabel": "Amount before tax:",
    "createPayslip": "Create payslip",
    "categoryName": "Category name",
    "scheduleName": "Schedule name",
    "employeeTypeName": "Employee type name",
    "timeTypeName": "Time type name",
    "ruleCategoryName": "Rule category name",
    "departmentName": "Department name",
    "productName": "Product name",
    "journalName": "Journal name",
    "accountName": "Account name",
    "taxName": "Tax name",
    "jobPositionName": "Job position name",
    "reference": "Reference",
    "addLine": "Add line",
    "currency": "Currency",
    "reject": "Reject",
    "deleteCancelledEntry": "Delete cancelled entry",
    "deletePaymentDocument": "Delete payment",
    "resetToDraft": "Reset to draft",
    "deleteLine": "Delete line",
    "addProductLine": "Add product line",
    "payrollCalcTab": "Payroll calculation",
    "inputOptionsTab": "Input options",
    "relatedDocumentsTab": "Related documents",
    "workedDaysTab": "Worked days",
    "inputsTab": "Inputs",
    "invoiceDetailsTab": "Invoice details",
    "journalItemsTab": "Journal items",
    "jobTab": "Job",
    "confirmed": "Confirmed",
    "sent": "Sent",
    "toApprove": "To approve",
    "unpaid": "Unpaid",
    "notSelectedOption": "— None —",
    "notChosenOption": "— Not selected —",
    "selectProductOption": "— Select a product —",
    "applyChanges": "Apply changes",
    "saveDraft": "Save draft",
    "registerAndPost": "Register and post",
    "post": "Post",
    "add": "Add",
    "payPayslip": "Pay payslip",
    "payPayroll": "Pay payroll",
    "validatePayslip": "Validate payslip",
    "cancelPayslip": "Cancel payslip",
    "deletePayslip": "Delete payslip",
    "deleteEntry": "Delete entry",
    "deleteQuotation": "Delete quotation",
    "note": "Note",
    "value": "Value",
    "fixedAmount": "Fixed amount",
    "defaultValue": "Default value",
    "normalHours": "Normal hours",
    "overtime": "Overtime",
    "previousMonth": "Previous month",
    "nextMonth": "Next month",
    "entryDate": "Entry date",
    "entryNumber": "Entry No.",
    "dueDate": "Due date",
    "customer": "Customer",
    "vendor": "Vendor",
    "manager": "Manager",
    "jobTitle": "Job title",
    "phone": "Phone",
    "days": "Days",
    "requestedQty": "Requested quantity",
    "returnQty": "Return quantity",
    "reservedQty": "Reserved",
    "originDocument": "Origin document",
    "openOriginDocument": "Open origin document",
    "delivered": "Delivered",
    "received": "Received",
    "remaining": "Remaining",
    "movementInPeriod": "Movement in period",
    "documentType": "Document type",
    "reportType": "Report type",
    "invoiceRequired": "Invoice *",
    "payslipRequired": "Payslip *",
    "journalRequired": "Journal *",
    "customerRequired": "Customer *",
    "vendorRequired": "Vendor *",
    "name": "Name",
    "titleLabel": "Title",
    "displayTab": "Display",
    "trackInventory": "Track inventory",
    "valuation": "Valuation",
    "costMethod": "Cost method",
    "inventoryValuationAccount": "Inventory valuation account",
    "warehouseJournal": "Warehouse journal",
    "taxAccount": "Tax account",
    "currencyCode": "Currency code",
    "inputCode": "Input code",
    "inputName": "Input name",
    "salaryLineName": "Salary line name",
    "pythonCodeLabel": "Python computation code",
    "pythonCondition": "Python condition",
    "percentageBase": "Percentage base",
    "percentage": "Percentage (%)",
    "ratePercent": "Rate (%)",
    "domainLabel": "Domain",
    "computationRound": "Computation round",
    "analyticDistribution": "Analytic distribution",
    "usedInDefinition": "Used in definition?",
    "inputSuffix": "Input suffix",
    "inputInstructions": "Input instructions",
    "explanationTemplate": "Explanation template",
    "additionalDisplayName": "Additional display name",
    "additionalInfoPrintedBelow": "Additional info printed below this rule line",
    "exampleNetSalary": "E.g.: Net salary",
    "session": "Session",
    "fullDay": "Full day",
    "fromTime": "From time",
    "toTime": "To time",
    "hoursPerWeek": "Hours/week",
    "hoursPerDay": "Hours/day",
    "daysPerWeek": "Days/week",
    "weeklyPreview": "Weekly preview",
    "referenceSchedule": "Reference schedule",
    "asOfDate": "As of date",
    "noReportDataAtDate": "No report data at this closing date.",
    "noComparison": "No comparison",
    "samePeriodLastYear": "Same period last year",
    "ruleCount": "Rules",
    "productCount": "Products",
    "recruitmentTarget": "Recruitment target",
    "applicableEmployeeTypes": "Applicable employee types",
    "employeeClass": "Employee type",
    "durationType": "Duration type",
    "rounding": "Rounding",
    "payrollSchedule": "Payroll schedule",
    "salaryType": "Salary type",
    "basicSalary": "Basic salary",
    "totalIncome": "Total income",
    "paidWorkedDays": "Paid workdays",
    "plannedDeliveryDate": "Planned delivery date",
    "actualDeliveryDate": "Actual delivery date",
    "actualReceiptDate": "Actual receipt date",
    "leaveDate": "Leave date",
    "secondApprover": "Second approver",
    "firstApprover": "First approver",
    "workEntryTypeLabel": "Work entry type",
    "relatedPayments": "Related payments",
    "relatedPayslips": "Related payslips",
    "reconciledWithThisInvoice": "Reconciled with this invoice",
    "reconciledWithRefund": "Reconciled with the refund",
    "journalLine": "Journal line",
    "productLine": "Product line",
    "refundDocument": "Refund document",
    "salesOrder": "Sales order",
    "quotationNumber": "Quotation No.",
    "payslipNumber": "Payslip No.",
    "openPaymentEntry": "Open payment entry",
    "existingSalaryRule": "Existing salary rule",
    "payrollStructureName": "Payroll structure name",
    "onHandQty": "On-hand quantity",
    "invoiceStatus": "Invoice status",
    "optionalOnLabel": "Optional on (optional time type)",
    "inputFromEmployee": "Input from: Employee",
    "inputFromPayslip": "Input from: Payslip",
    "countsAs": "Counts as",
    "computationTab": "Computation",
    "condition": "Condition",
    "costPrice": "Cost price",
    "untaxedLineTotal": "Line total (excl. tax)",
    "unitPriceAmount": "Unit price/Amount",
    "payrollClosingDate": "Payroll closing date",
    "vietnam": "Vietnam",
    "foreign": "Foreign",
    "saveInvoiceLines": "Save invoice lines",
    "deleteProductLine": "Delete product line",
    "deleteWorkLine": "Delete work line",
    "approvedStep1": "Approve step 1",
    "approvedStep2": "Second approval",
    "resetPayslipToDraft": "Reset payslip to draft",
    "createInvoiceCustomer": "Create customer invoice",
    "createInvoiceVendor": "Create vendor bill",
    "createNewInvoice": "New invoice",
    "createJournalEntry": "New journal entry",
    "createPaymentDocument": "New payment",
    "createEmployee": "New employee",
    "createLeave": "New leave request",
    "createAllocation": "New allocation",
    "createSchedule": "New working schedule",
    "createEmployeeType": "New employee type",
    "createTimeType": "New time type",
    "createDepartment": "New department",
    "createJobPosition": "New job position",
    "createAccount": "New account",
    "createJournal": "New journal",
    "createCurrency": "New currency",
    "createTax": "New tax",
    "createProduct": "New product",
    "createCategory": "New category",
    "createPayrollStructure": "New payroll structure",
    "createSalaryRule": "New salary rule",
    "createRuleCategory": "New salary rule category",
    "createQuotation": "New quotation",
    "createRFQ": "New RFQ",
    "attachToStructure": "Attach to structure",
    "addNewRule": "Add new rule",
    "confirmDeletePayment": "Are you sure you want to permanently delete this payment",
    "deleteEntryTitle": "Delete journal entry",
    "deleteEntryCancelled": "Delete cancelled entry",
    "notSet": "Not set",
    "notSetCategory": "No category set",
    "notSetGroup": "No group set",
    "notChosen": "None selected",
    "operationFailed": "Operation failed",
    "operationExecFailed": "Failed to perform the operation",
    "relatedDocsLoadFailed": "Failed to load related documents from the ERP — restart the BE JVM (updated build), then reload this page.",
    "reconciliationFailed": "Reconciliation failed.",
    "entryDetailLoadFailed": "Failed to load journal entry details",
    "draftParen": "Draft",
    "cancelledParen": "Cancelled",
    "postedParen": "Posted",
    "selectEmployeeOption": "— Select an employee —",
    "selectLeaveTypeOption": "— Select a leave type —",
    "selectAllocationTypeOption": "— Select an allocation type —",
    "systemDefault": "(System default)",
    "allStatuses": "All statuses",
    "salaryRule": "Salary rule",
    "lastUpdated": "Last updated",
    "attendance": "Attendance",
    "attendanceAndLeave": "Attendance & Time Off",
    "dueShort": "Due date",
    "displayColor": "Display color",
    "parentDepartment": "Parent department",
    "payrollJournal": "Payroll journal",
    "payrollJournalDoc": "Payroll payment journal",
    "debitAccount": "Debit account",
    "creditAccount": "Credit account",
    "debitTag": "Debit tag",
    "creditTag": "Credit tag",
    "salesTax": "Sales tax",
    "purchaseTax": "Purchase tax",
    "expectedTotal": "Expected total",
    "symbolPosition": "Symbol position",
    "byDuration": "By duration",
    "taxPointLabel": "Tax point",
    "cashBasisTransitAccount": "Cash-basis transit account",
    "manualRuleEditedNotice": "This rule was edited manually and will no longer be updated automatically by the system.",
    "manualRuleCreatedNotice": "This rule was created by the user; the system will not update it automatically.",
    "untaxedExpectedNotice": "The pre-tax amount is estimated from quantity × unit price; the BE computes tax and totals on save.",
    "domainExample": "E.g.: [('country_id', '=', 241)] — applies to payslips (hr.payslip)",
    "structureType": "Structure type",
    "productNarration": "Product / Narration",
    "quotation": "Quotation",
    "quotationSent": "Quotation sent",
    "draftQuotation": "Draft quotation",
    "run": "Run",
    "runTestSuite": "Run tests",
    "runCoreBtn": "Run core",
    "coreTestTitle": "Run core — full ERP ↔ Odoo test",
    "extensionTestTitle": "Run extension — run each N(x) step",
    "notRunYet": "Not run yet",
    "noCoreRunYet": "No core run yet in this session.",
    "cashIn": "Cash in",
    "cashOut": "Cash out",
    "confirmDocument": "Confirm document",
    "cancelLeaveBtn": "Cancel request",
    "cancelDocumentBtn": "Cancel document",
    "editLeaveBtn": "Edit request",
    "createLeaveBtn": "New leave request",
    "noCancel": "Do not cancel",
    "closeForm": "Close form",
    "addWorkLine": "Add work line",
    "addInputLine": "Add input line",
    "deleteInputLine": "Delete input line",
    "reloadSteps": "Reload step catalog",
    "reloadStepsBe": "Reload step catalog from BE",
    "computePayslip": "Recompute payslip",
    "computePayslipParen": "Recompute payslip (Compute)",
    "backToPayslip": "Back to payslip",
    "resetEntryToDraft": "Reset entry to draft",
    "sendForApproval": "Send for approval",
    "resetToDraftFailed": "Failed to reset to draft.",
    "payInvoiceBtn": "Pay this invoice",
    "payInvoiceHeading": "Pay invoice",
    "payPayrollHeading": "Payroll payment",
    "confirmReconcile": "Confirm reconciliation",
    "stepCode": "Step code",
    "lastResult": "Last result",
    "customerInvoice": "Customer invoice",
    "vendorInvoice": "Vendor bill",
    "deliveryNote": "Delivery note",
    "stockReceipt": "Stock receipt",
    "purchaseOrderDoc": "Purchase order",
    "trialBalance": "Trial balance",
    "generalLedger": "General ledger",
    "configurationHeading": "Configuration",
    "salaryAndContract": "Salary & Contract",
    "personalInfo": "Personal information",
    "workContact": "Work Contact",
    "emergencyContact": "Emergency Contact",
    "payrollStructureParen": "Payroll Structure",
    "workingScheduleParen": "Working Schedule",
    "employeeTypeParen": "Employee Type",
    "scheduleParen": "Working schedule",
    "employeeTypeLabel2": "Employee type",
    "jobPositionLabel2": "Job position",
    "payrollStructureCode": "Structure code",
    "structureNameLabel": "Structure name",
    "salaryRuleCategoryFull": "Salary rule category",
    "payslipNameLabel": "Payslip name",
    "relatedInvoiceHeading": "Related invoice",
    "paymentEntryHeading": "Payment entry",
    "paymentDocOfEntryHeading": "Payment documents of the entry",
    "reconcileItemsHeading": "Reconciliation items",
    "refundInfoHeading": "Refund information",
    "refundEntryHeading": "Refund entry",
    "originalInvoiceHeading": "Original invoice",
    "cancelPaymentDocHeading": "Cancel payment document",
    "deleteShiftQ": "Delete this shift?",
    "deleteRequestQ": "Delete this request?",
    "confirmDeleteQuotationFrag": "Are you sure you want to delete the quotation",
    "confirmCancelPaymentFrag": "Are you sure you want to cancel this payment",
    "unallocatedCreditTitle": "Unallocated credit",
    "unallocatedCreditNotice": "You have an unallocated credit listed below for this employee.",
    "noCustomerInvoices": "No customer invoices yet.",
    "noVendorInvoices": "No vendor bills yet.",
    "noDeliveryNotes": "No delivery notes yet.",
    "noReceiptNotes": "No stock receipts yet.",
    "noProductLines": "No product lines yet.",
    "noProductLinesHint": "No product lines yet — click Add line to add a product.",
    "noRelatedPayments2": "No related payments yet.",
    "noPaymentDocsForEntry": "No related payment documents yet.",
    "noRefundEntries2": "No refund entries for these credit notes yet.",
    "noPayslipPaymentsReconciled": "No payroll payment reconciled with this payslip yet.",
    "payslipNoWorkLines": "This payslip has no worked-days lines yet.",
    "payslipNoSalaryLines": "This payslip has no salary lines yet.",
    "payslipNoInputLines": "This payslip has no adjustment input lines.",
    "entryNoLinesHint": "This entry has no lines yet. Click “Add line” to start entering lines.",
    "noWorkLinesHint": "No working-time lines yet. Click “Add work line” to define a time range.",
    "dayNoShiftHint": "No shift on this day yet — enter clock-in/out times to create one.",
    "dayNoLeaveHint": "No leave requests on this day yet.",
    "erpDataLoadFailed": "Could not load data from the ERP yet.",
    "employeeListLoadFailed": "Failed to load the employee list",
    "paymentDocLoadFailed": "Failed to load the payment document",
    "pickingLoadFailed": "Failed to load the stock document",
    "quotationLoadFailed": "Failed to load the quotation",
    "rfqLoadFailed": "Failed to load the RFQ",
    "entryPostFailed": "Failed to post.",
    "paymentPostFailed": "Failed to post the payment document",
    "payPayslipFailed": "Payroll payment failed",
    "cancelPayslipFailed": "Failed to cancel the document",
    "confirmPayslipFailed": "Failed to confirm the document",
    "createInvoiceFailed": "Failed to create the invoice",
    "createVendorInvoiceFailed": "Failed to create the vendor bill",
    "createPaymentFailed": "Failed to create the payment",
    "manualPayslipCreateFailed": "Failed to create the payslip manually. Check whether the Java ERP is running.",
    "createBackorderFailed": "Failed to create a backorder for the remaining quantity",
    "createReturnPickingFailed": "Failed to create the return document",
    "createPayslipFailed2": "Failed to create the payslip",
    "saveEntryFailedPeriod": "Failed to save the journal entry.",
    "saveInvoiceLinesFailed": "Failed to save the invoice lines.",
    "saveLeaveFailed2": "Failed to save the leave request",
    "deleteEntryFailed": "Failed to delete the journal entry",
    "deleteEntryFailedPeriod": "Failed to delete the journal entry.",
    "deletePaymentFailed": "Failed to delete the payment",
    "deletePaymentFailedPeriod": "Failed to delete the payment.",
    "cancelPaymentFailed": "Failed to cancel the payment",
    "saveStructureFailed": "Failed to save the payroll structure",
    "deleteStructureFailed": "Failed to delete the payroll structure",
    "deleteStructureTitle": "Delete payroll structure",
    "archiveDeleteStructureTitle": "Delete (archive) the payroll structure",
    "showArchivedStructure": "Show archived payroll structures",
    "saveScheduleFailed": "Failed to save the working schedule",
    "deleteScheduleFailed": "Failed to delete the working schedule",
    "deleteScheduleTitle": "Delete working schedule",
    "archiveDeleteScheduleTitle": "Delete (archive) the working schedule",
    "showArchivedSchedule": "Show archived working schedules",
    "saveTimeTypeFailed": "Failed to save the time type",
    "deleteTimeTypeFailed": "Failed to delete the time type",
    "deleteTimeTypeTitle": "Delete time type",
    "archiveDeleteTimeTypeTitle": "Delete (archive) the time type",
    "showArchivedTimeType": "Show archived time types",
    "saveEmployeeInfoFailed": "Failed to save the employee information",
    "deleteEmployeeInfoFailed": "Failed to delete the employee information",
    "deleteEmployeeInfoTitle": "Delete employee information",
    "archiveDeleteEmployeeInfoTitle": "Delete (archive) the employee information",
    "showArchivedEmployeeInfo": "Show archived employees",
    "saveRuleCategoryFailed": "Failed to save the salary rule category",
    "deleteRuleCategoryFailed": "Failed to delete the salary rule category",
    "deleteRuleCategoryTitle": "Delete salary rule category",
    "archiveDeleteRuleCategoryTitle": "Delete (archive) the salary rule category",
    "showArchivedRuleCategory": "Show archived salary rule categories",
    "saveSalaryRuleFailed": "Failed to save the salary rule",
    "deleteSalaryRuleFailed": "Failed to delete the salary rule",
    "deleteSalaryRuleTitle": "Delete salary rule",
    "archiveDeleteSalaryRuleTitle": "Delete (archive) the salary rule",
    "showArchivedSalaryRule": "Show archived salary rules",
    "saveProductFailed": "Failed to save the product",
    "deleteProductFailed": "Failed to delete the product",
    "deleteProductTitle": "Delete product",
    "archiveDeleteProductTitle": "Delete (archive) the product",
    "showArchivedProduct": "Show archived products",
    "saveJournalFailed": "Failed to save the journal",
    "deleteJournalFailed": "Failed to delete the journal",
    "deleteJournalTitle": "Delete journal",
    "archiveDeleteJournalTitle": "Delete (archive) the journal",
    "showArchivedJournal": "Show archived journals",
    "saveAccountFailed": "Failed to save the account",
    "deleteAccountFailed": "Failed to delete the account",
    "deleteAccountTitle": "Delete account",
    "archiveDeleteAccountTitle": "Delete (archive) the account",
    "showArchivedAccount": "Show archived accounts",
    "saveTaxFailed": "Failed to save the tax",
    "deleteTaxFailed": "Failed to delete the tax",
    "deleteTaxTitle": "Delete tax",
    "archiveDeleteTaxTitle": "Delete (archive) the tax",
    "showArchivedTax": "Show archived taxes",
    "saveCurrencyFailed": "Failed to save the currency",
    "deleteCurrencyFailed": "Failed to delete the currency",
    "deleteCurrencyTitle": "Delete currency",
    "archiveDeleteCurrencyTitle": "Delete (archive) the currency",
    "showArchivedCurrency": "Show archived currencies",
    "saveJobFailed": "Failed to save the job position",
    "deleteJobFailed": "Failed to delete the job position",
    "deleteJobTitle": "Delete job position",
    "archiveDeleteJobTitle": "Delete (archive) the job position",
    "showArchivedJob": "Show archived job positions",
    "saveDepartmentFailed": "Failed to save the department",
    "deleteDepartmentFailed": "Failed to delete the department",
    "deleteDepartmentTitle": "Delete department",
    "archiveDeleteDepartmentTitle": "Delete (archive) the department",
    "showArchivedDepartment": "Show archived departments",
    "saveCategoryFailed": "Failed to save the category",
    "saveQuotationFailed": "Failed to save the quotation",
    "deleteQuotationFailed": "Failed to delete the quotation",
    "deleteQuotationTitle": "Delete quotation",
    "saveRFQFailed": "Failed to save the RFQ",
    "deleteRFQFailed": "Failed to delete the RFQ",
    "deleteRFQTitle": "Delete RFQ",
    "saveAllocationFailed": "Failed to save the allocation",
    "deleteAllocationFailed": "Failed to delete the allocation",
    "deleteAllocationTitle": "Delete allocation",
    "deleteLeaveFailedAlt": "Failed to delete the leave request",
    "deleteLeaveFailed": "Failed to delete the leave request",
    "searchByStructure": "Search by payroll structure code or name",
    "searchByTimeTypePh": "Search by time type code or name",
    "searchBySalaryRulePh": "Search by salary rule code or name",
    "searchByJournalPh": "Search by journal code or name",
    "searchByAccountPh": "Search by account code or name",
    "searchByCurrencyPh": "Search by currency code or name",
    "searchByLeavePh": "Search by employee, description or leave type code",
    "searchByLeaveTypePh": "Search by employee, title or type code",
    "searchByQuotationPh": "Search by quotation number or customer",
    "searchByDocVendorPh": "Search by document number or vendor",
    "searchByDocPartnerNotePh": "Search by document number, partner or note",
    "searchByDocPartnerAccountPh": "Search by document number, partner or account code",
    "searchByDocRefPartnerPh": "Search by document number, reference or partner",
    "searchByCategoryPh": "Search by category name",
    "searchByRuleGroupPh": "Search by rule group name or code",
    "searchByProductPh": "Search by product name or code",
    "searchByTaxPh": "Search by tax name or description",
    "searchBySchedulePh": "Search by working schedule name",
    "searchByEmployeeTypePh": "Search by employee type name",
    "searchByEmployeeNamePh": "Search by employee name",
    "searchByPayslipNamePh": "Search by payslip / employee name",
    "searchByDepartmentPh": "Search by department name",
    "searchByJobPh": "Search by job position name",
    "searchStepPh": "Search steps by N(x) code, step key or description",
    "selectProductPh2": "Select a product…",
    "narrationPh": "Narration…",
    "addReasonPh": "Add a reason...",
    "pendingProcessing": "Pending",
    "readyStatus": "Ready",
    "pendingReservation": "Awaiting reservation",
    "deleteCancelledRFQ": "Delete cancelled RFQ",
    "openVendorInvoiceEntry": "Open the journal item detail of this vendor bill",
    "openCustomerInvoiceEntry": "Open the journal item detail of this customer invoice",
    "openPaymentDetailEntry": "Open the payment journal item detail",
    "openPayslipEntry": "Open the journal item detail of this payslip",
    "deleteLeaveShort": "Delete request",
    "checkReservedAllOpen": "Check reservations for all open documents",
    "checkReservedAllDeliveryOpen": "Check reservations for all open delivery notes",
    "checkReservedFailed": "Reservation check failed",
    "cancelEdit": "Cancel edit",
    "allJournals": "All journals",
    "openingBalanceAbbr": "OB",
    "closingBalanceFull": "Closing balance",
    "subtotalWord": "Subtotal",
    "expectedLineTotal": "Expected line total",
    "selectRuleToAttach": "(Select a rule to attach)",
    "leaveBySchedule": "Leave days by working schedule",
    "viewAttendanceShort": "Click to view / edit attendance",
    "viewLeaveShort": "Click to view / create / approve leave",
    "attendanceSheet": "Attendance sheet",
    "stepWord": "Step",
    "selectPayslipToPayOption": "— Select a validated payslip still to pay —",
    "selectBankBookOption": "— Select a bank/cash journal —",
    "rootCategoryOption": "(Root category)",
    "standardLabel": "Standard",
    "fifoLabel": "FIFO — first in, first out",
    "averageLabel": "Average",
    "avcoLabel": "Weighted average (avco)",
    "realtimeValuation": "Real time",
    "periodicValuation": "Periodic (end of period)",
    "selectExactlyTwoLines": "Select exactly 2 lines to reconcile — deselect some.",
    "expectedReconcileAmount": "Expected reconciliation amount:",
    "allCompaniesOption": "(Shown for all companies)",
    "byCompanyOption": "(By company)",
    "noTypeAttached": "(No type attached)",
    "allCountriesOption": "(All countries)",
    "leaveRequestDoc": "Leave request",
    "allocationWord": "Allocation",
    "leaveOverview": "Leave overview",
    "saveEditPendingNotice": "Saving will send the request back to Pending approval.",
    "hoursWord": "hours",
    "leaveDocRequiredNotice": "This leave type requires supporting documents when submitting.",
    "deleteLeaveTitle2": "Delete leave request",
    "allTypesWord": "All types",
    "allLeaveTypesWord": "All leave types",
    "regularAllocation": "Regular allocation (non-accumulating)",
    "deleteAllocationTitle2": "Delete leave allocation",
    "leaveAllocationDoc": "Leave allocation",
    "validFrom": "Valid from",
    "allocationQty": "Allocation quantity",
    "monthlyLabel": "Monthly",
    "hourlyLabel": "Hourly",
    "everyMonth": "Monthly",
    "everyQuarter": "Quarterly",
    "everyYear": "Yearly",
    "everyWeek": "Weekly",
    "halfYearly": "Half-yearly",
    "everyTwoWeeks": "Every 2 weeks",
    "employeeListHeading": "Employee list",
    "relationLockedNotice": "Could not load the current relation — the field stays locked until it can be reloaded.",
    "returnGoodsWord": "Returns",
    "notSelectedWord": "Not selected",
    "optionalInputLines": "Adjustment inputs (optional)",
    "payslipAttendanceHeading": "Attendance of this payslip",
    "attendancePeriod": "Attendance period",
    "shiftCount": "Shifts",
    "totalWorkHours": "Total working hours",
    "relatedEntriesHeading": "Related entries",
    "originWord": "Origin",
    "payrollPaymentDocs": "Payroll payment documents",
    "reconciledWithThisPayslip": "Reconciled with this payslip",
    "netPayColon": "Net pay:",
    "paidWorkdaysColon": "Paid workdays:",
    "paymentStatusColon": "Payment status:",
    "validatedParen": "Validated",
    "paidParen": "Paid",
    "journalStatusAria": "Journal entry status",
    "paymentStatusAria": "Payment status",
    "payslipStatusAria": "Payslip status",
    "quotationStatusAria": "Quotation status",
    "rfqStatusAria": "RFQ status",
    "attendanceStatusAria": "Day attendance status"
  },
  fr: {
    "backToList": "Retour à la liste",
    "journal": "Journal",
    "partner": "Partenaire",
    "code": "Code",
    "employee": "Employé",
    "totalAmount": "Montant total",
    "date": "Date",
    "amount": "Montant",
    "credit": "Crédit",
    "debit": "Débit",
    "product": "Produit",
    "payment": "Paiement",
    "country": "Pays",
    "documentNumber": "N° de document",
    "description": "Description",
    "department": "Département",
    "cancelled": "Annulé",
    "unit": "Unité",
    "quantity": "Quantité",
    "account": "Compte",
    "paymentDocument": "Paiement",
    "company": "Société",
    "active": "Actif",
    "toDate": "Au",
    "narration": "Libellé",
    "scheduledDate": "Date prévue",
    "tableView": "Vue tableau",
    "printReport": "Imprimer le rapport",
    "no": "Non",
    "orderDate": "Date d'ordre",
    "invoiceDate": "Date de facture",
    "invoiceNumber": "N° de facture",
    "documentNo": "N° de pièce",
    "all": "Tous",
    "lineTotal": "Total de la ligne",
    "fromDate": "Du",
    "payrollStructure": "Structure de paie",
    "reconciliation": "Rapprochement",
    "unitPrice": "Prix unitaire",
    "draft": "Brouillon",
    "generalInfo": "Informations générales",
    "tax": "Taxe",
    "nonzeroOnly": "Lignes non nulles uniquement",
    "pendingApproval": "En attente de validation",
    "outstanding": "Solde restant",
    "approved": "Validé",
    "parentCategory": "Catégorie parente",
    "payrollPeriod": "Période de paie",
    "color": "Couleur",
    "completionDate": "Date d'achèvement",
    "paymentDate": "Date de paiement",
    "fullName": "Nom complet",
    "netPay": "Net à payer",
    "posted": "Comptabilisé",
    "category": "Catégorie",
    "leaveType": "Type de congé",
    "allocationType": "Type d'allocation",
    "paymentType": "Type de paiement",
    "otherInfo": "Autres informations",
    "sequence": "Séquence",
    "appliesTo": "S'applique à",
    "document": "Document",
    "reconciledWithThisEntry": "Rapproché avec cette écriture",
    "reconciledWithThisDocument": "Rapproché avec ce document",
    "invoiced": "Facturé",
    "doneQty": "Réalisé",
    "validUntil": "Valide jusqu'au",
    "accrualPlan": "Plan d'accumulation",
    "accounting": "Comptabilité",
    "scheduleType": "Type de planning",
    "journalType": "Type de journal",
    "productType": "Type de produit",
    "accountType": "Type de compte",
    "taxType": "Type de taxe",
    "codeNumber": "Code",
    "salaryCategory": "Catégorie salariale",
    "taxGroup": "Groupe fiscal",
    "closingBalance": "Solde de clôture",
    "balance": "Solde",
    "hours": "Heures",
    "comparePreviousPeriod": "Comparer la période précédente",
    "expenseAccount": "Compte de charges",
    "revenueAccount": "Compte de revenus",
    "defaultAccount": "Compte par défaut",
    "salaryRuleName": "Nom de la règle salariale",
    "addPayment": "Ajouter un paiement",
    "duration": "Durée",
    "total": "Total",
    "journalEntry": "Écriture comptable",
    "reconciled": "Rapproché",
    "paid": "Payé",
    "refused": "Refusé",
    "workEmail": "E-mail professionnel",
    "salePrice": "Prix de vente",
    "completed": "Terminé",
    "cancelEntry": "Annuler l'écriture",
    "destinationWarehouse": "Entrepôt de destination",
    "sourceWarehouse": "Entrepôt d'origine",
    "noEntriesInPeriod": "Aucune écriture sur cette période.",
    "symbol": "Symbole",
    "timeType": "Type de temps",
    "internalReference": "Référence interne",
    "journalCode": "Code du journal",
    "accountCode": "Code du compte",
    "payslip": "Fiche de paie",
    "currentHeadcount": "Effectif actuel",
    "decimalPlaces": "Décimales",
    "untaxedAmountLabel": "Montant avant taxe :",
    "createPayslip": "Créer une fiche de paie",
    "categoryName": "Nom de la catégorie",
    "scheduleName": "Nom du planning",
    "employeeTypeName": "Nom du type d'employé",
    "timeTypeName": "Nom du type de temps",
    "ruleCategoryName": "Nom de la catégorie de règles",
    "departmentName": "Nom du département",
    "productName": "Nom du produit",
    "journalName": "Nom du journal",
    "accountName": "Nom du compte",
    "taxName": "Nom de la taxe",
    "jobPositionName": "Nom du poste",
    "reference": "Référence",
    "addLine": "Ajouter une ligne",
    "currency": "Devise",
    "reject": "Refuser",
    "deleteCancelledEntry": "Supprimer l’écriture annulée",
    "deletePaymentDocument": "Supprimer le paiement",
    "resetToDraft": "Remettre en brouillon",
    "deleteLine": "Supprimer la ligne",
    "addProductLine": "Ajouter une ligne produit",
    "payrollCalcTab": "Calcul de la paie",
    "inputOptionsTab": "Options d'entrée",
    "relatedDocumentsTab": "Documents associés",
    "workedDaysTab": "Jours travaillés",
    "inputsTab": "Saisies",
    "invoiceDetailsTab": "Détails de la facture",
    "journalItemsTab": "Lignes du journal",
    "jobTab": "Emploi",
    "confirmed": "Confirmé",
    "sent": "Envoyé",
    "toApprove": "À approuver",
    "unpaid": "Impayé",
    "notSelectedOption": "— Aucun —",
    "notChosenOption": "— Non sélectionné —",
    "selectProductOption": "— Sélectionner un produit —",
    "applyChanges": "Appliquer les modifications",
    "saveDraft": "Enregistrer en brouillon",
    "registerAndPost": "Enregistrer et comptabiliser",
    "post": "Comptabiliser",
    "add": "Ajouter",
    "payPayslip": "Payer la fiche de paie",
    "payPayroll": "Payer la paie",
    "validatePayslip": "Valider la fiche de paie",
    "cancelPayslip": "Annuler la fiche de paie",
    "deletePayslip": "Supprimer la fiche de paie",
    "deleteEntry": "Supprimer l’écriture",
    "deleteQuotation": "Supprimer le devis",
    "note": "Note",
    "value": "Valeur",
    "fixedAmount": "Montant fixe",
    "defaultValue": "Valeur par défaut",
    "normalHours": "Heures normales",
    "overtime": "Heures supplémentaires",
    "previousMonth": "Mois précédent",
    "nextMonth": "Mois suivant",
    "entryDate": "Date d'écriture",
    "entryNumber": "N° d'écriture",
    "dueDate": "Date d'échéance",
    "customer": "Client",
    "vendor": "Fournisseur",
    "manager": "Responsable",
    "jobTitle": "Intitulé du poste",
    "phone": "Téléphone",
    "days": "Jours",
    "requestedQty": "Quantité demandée",
    "returnQty": "Quantité retournée",
    "reservedQty": "Réservé",
    "originDocument": "Document d'origine",
    "openOriginDocument": "Ouvrir le document d'origine",
    "delivered": "Livré",
    "received": "Reçu",
    "remaining": "Restant",
    "movementInPeriod": "Mouvements de la période",
    "documentType": "Type de document",
    "reportType": "Type de rapport",
    "invoiceRequired": "Facture *",
    "payslipRequired": "Fiche de paie *",
    "journalRequired": "Journal *",
    "customerRequired": "Client *",
    "vendorRequired": "Fournisseur *",
    "name": "Nom",
    "titleLabel": "Titre",
    "displayTab": "Affichage",
    "trackInventory": "Suivi d'inventaire",
    "valuation": "Valorisation",
    "costMethod": "Méthode de coût",
    "inventoryValuationAccount": "Compte de valorisation d'inventaire",
    "warehouseJournal": "Journal d'entrepôt",
    "taxAccount": "Compte fiscal",
    "currencyCode": "Code de devise",
    "inputCode": "Code d'entrée",
    "inputName": "Nom de l'entrée",
    "salaryLineName": "Nom de la ligne de paie",
    "pythonCodeLabel": "Code Python de calcul",
    "pythonCondition": "Condition Python",
    "percentageBase": "Base du pourcentage",
    "percentage": "Pourcentage (%)",
    "ratePercent": "Taux (%)",
    "domainLabel": "Domaine",
    "computationRound": "Cycle de calcul",
    "analyticDistribution": "Distribution analytique",
    "usedInDefinition": "Utilisé dans la définition ?",
    "inputSuffix": "Suffixe d'entrée",
    "inputInstructions": "Instructions de saisie",
    "explanationTemplate": "Modèle d'explication",
    "additionalDisplayName": "Nom d'affichage supplémentaire",
    "additionalInfoPrintedBelow": "Informations supplémentaires sous cette ligne de règle",
    "exampleNetSalary": "Ex. : salaire net",
    "session": "Session",
    "fullDay": "Journée entière",
    "fromTime": "De",
    "toTime": "À",
    "hoursPerWeek": "Heures/semaine",
    "hoursPerDay": "Heures/jour",
    "daysPerWeek": "Jours/semaine",
    "weeklyPreview": "Aperçu hebdomadaire",
    "referenceSchedule": "Planning de référence",
    "asOfDate": "Date de clôture",
    "noReportDataAtDate": "Aucune donnée pour cette date de clôture.",
    "noComparison": "Sans comparaison",
    "samePeriodLastYear": "Même période année précédente",
    "ruleCount": "Règles",
    "productCount": "Produits",
    "recruitmentTarget": "Objectif de recrutement",
    "applicableEmployeeTypes": "Types d’employés applicables",
    "employeeClass": "Type d'employé",
    "durationType": "Type de durée",
    "rounding": "Arrondi",
    "payrollSchedule": "Calendrier de paie",
    "salaryType": "Type de salaire",
    "basicSalary": "Salaire de base",
    "totalIncome": "Revenu total",
    "paidWorkedDays": "Jours travaillés payés",
    "plannedDeliveryDate": "Date de livraison prévue",
    "actualDeliveryDate": "Date de livraison réelle",
    "actualReceiptDate": "Date de réception réelle",
    "leaveDate": "Date de congé",
    "secondApprover": "Deuxième valideur",
    "firstApprover": "Premier valideur",
    "workEntryTypeLabel": "Type de jour travaillé",
    "relatedPayments": "Paiements associés",
    "relatedPayslips": "Fiches de paie associées",
    "reconciledWithThisInvoice": "Rapproché avec cette facture",
    "reconciledWithRefund": "Rapproché avec l’avoir",
    "journalLine": "Ligne comptable",
    "productLine": "Ligne produit",
    "refundDocument": "Document d’avoir",
    "salesOrder": "Commande client",
    "quotationNumber": "N° de devis",
    "payslipNumber": "N° de fiche de paie",
    "openPaymentEntry": "Ouvrir l’écriture de paiement",
    "existingSalaryRule": "Règle salariale existante",
    "payrollStructureName": "Nom de la structure de paie",
    "onHandQty": "Quantité en stock",
    "invoiceStatus": "Statut de la facture",
    "optionalOnLabel": "Optionnel sur (type de temps optionnel)",
    "inputFromEmployee": "Entrée : Employé",
    "inputFromPayslip": "Entrée : Fiche de paie",
    "countsAs": "Compté comme",
    "computationTab": "Calcul",
    "condition": "Condition",
    "costPrice": "Prix de revient",
    "untaxedLineTotal": "Total de la ligne (HT)",
    "unitPriceAmount": "Prix unitaire/Montant",
    "payrollClosingDate": "Date de clôture de paie",
    "vietnam": "Viêtnam",
    "foreign": "Étranger",
    "saveInvoiceLines": "Enregistrer les lignes de facture",
    "deleteProductLine": "Supprimer la ligne produit",
    "deleteWorkLine": "Supprimer la ligne de planning",
    "approvedStep1": "Valider étape 1",
    "approvedStep2": "Deuxième validation",
    "resetPayslipToDraft": "Remettre la fiche de paie en brouillon",
    "createInvoiceCustomer": "Créer la facture client",
    "createInvoiceVendor": "Créer la facture fournisseur",
    "createNewInvoice": "Nouvelle facture",
    "createJournalEntry": "Nouvelle écriture comptable",
    "createPaymentDocument": "Nouveau paiement",
    "createEmployee": "Nouvel employé",
    "createLeave": "Nouvelle demande de congé",
    "createAllocation": "Nouvelle allocation",
    "createSchedule": "Nouveau planning",
    "createEmployeeType": "Nouveau type d'employé",
    "createTimeType": "Nouveau type de temps",
    "createDepartment": "Nouveau département",
    "createJobPosition": "Nouveau poste",
    "createAccount": "Nouveau compte",
    "createJournal": "Nouveau journal",
    "createCurrency": "Nouvelle devise",
    "createTax": "Nouvelle taxe",
    "createProduct": "Nouveau produit",
    "createCategory": "Nouvelle catégorie",
    "createPayrollStructure": "Nouvelle structure de paie",
    "createSalaryRule": "Nouvelle règle salariale",
    "createRuleCategory": "Nouvelle catégorie de règles salariales",
    "createQuotation": "Nouveau devis",
    "createRFQ": "Nouvelle demande de prix",
    "attachToStructure": "Rattacher à la structure",
    "addNewRule": "Ajouter une règle",
    "confirmDeletePayment": "Voulez-vous vraiment supprimer définitivement ce paiement",
    "deleteEntryTitle": "Supprimer l’écriture comptable",
    "deleteEntryCancelled": "Supprimer l’écriture annulée",
    "notSet": "Non défini",
    "notSetCategory": "Aucune catégorie",
    "notSetGroup": "Aucun groupe",
    "notChosen": "Aucun sélectionné",
    "operationFailed": "Échec de l’opération",
    "operationExecFailed": "Échec de l’exécution",
    "relatedDocsLoadFailed": "Impossible de charger les documents associés depuis l’ERP — redémarrez la JVM du BE (version mise à jour) puis rechargez cette page.",
    "reconciliationFailed": "Échec du rapprochement.",
    "entryDetailLoadFailed": "Impossible de charger le détail de l’écriture",
    "draftParen": "Brouillon",
    "cancelledParen": "Annulé",
    "postedParen": "Comptabilisé",
    "selectEmployeeOption": "— Sélectionner un employé —",
    "selectLeaveTypeOption": "— Sélectionner un type de congé —",
    "selectAllocationTypeOption": "— Sélectionner un type d’allocation —",
    "systemDefault": "(Par défaut du système)",
    "allStatuses": "Tous les statuts",
    "salaryRule": "Règle salariale",
    "lastUpdated": "Dernière mise à jour",
    "attendance": "Pointage",
    "attendanceAndLeave": "Pointage et congés",
    "dueShort": "Échéance",
    "displayColor": "Couleur d’affichage",
    "parentDepartment": "Département parent",
    "payrollJournal": "Journal de paie",
    "payrollJournalDoc": "Journal de paiement de la paie",
    "debitAccount": "Compte de débit",
    "creditAccount": "Compte de crédit",
    "debitTag": "Étiquette de débit",
    "creditTag": "Étiquette de crédit",
    "salesTax": "Taxe de vente",
    "purchaseTax": "Taxe d’achat",
    "expectedTotal": "Total prévu",
    "symbolPosition": "Position du symbole",
    "byDuration": "Par durée",
    "taxPointLabel": "Fait générateur de la taxe",
    "cashBasisTransitAccount": "Compte de transit (base caisse)",
    "manualRuleEditedNotice": "Cette règle a été modifiée manuellement et ne sera plus mise à jour automatiquement par le système.",
    "manualRuleCreatedNotice": "Cette règle a été créée par l’utilisateur ; le système ne la mettra pas à jour automatiquement.",
    "untaxedExpectedNotice": "Le montant hors taxe est estimé (quantité × prix unitaire) ; le BE calcule la taxe et les totaux à l’enregistrement.",
    "domainExample": "Ex. : [('country_id', '=', 241)] — s’applique aux fiches de paie (hr.payslip)",
    "structureType": "Type de structure",
    "productNarration": "Produit / Libellé",
    "quotation": "Devis",
    "quotationSent": "Devis envoyé",
    "draftQuotation": "Devis (brouillon)",
    "run": "Exécuter",
    "runTestSuite": "Lancer les tests",
    "runCoreBtn": "Lancer le core",
    "coreTestTitle": "Run core — test complet ERP ↔ Odoo",
    "extensionTestTitle": "Run extension — exécuter chaque étape N(x)",
    "notRunYet": "Pas encore exécuté",
    "noCoreRunYet": "Aucun run core dans cette session.",
    "cashIn": "Encaissement",
    "cashOut": "Décaissement",
    "confirmDocument": "Valider le document",
    "cancelLeaveBtn": "Annuler la demande",
    "cancelDocumentBtn": "Annuler le document",
    "editLeaveBtn": "Modifier la demande",
    "createLeaveBtn": "Nouvelle demande de congé",
    "noCancel": "Ne pas annuler",
    "closeForm": "Fermer le formulaire",
    "addWorkLine": "Ajouter une ligne de travail",
    "addInputLine": "Ajouter une ligne de saisie",
    "deleteInputLine": "Supprimer la ligne de saisie",
    "reloadSteps": "Recharger le catalogue d’étapes",
    "reloadStepsBe": "Recharger le catalogue d’étapes depuis le BE",
    "computePayslip": "Recalculer la fiche de paie",
    "computePayslipParen": "Recalculer la fiche de paie",
    "backToPayslip": "Retour à la fiche de paie",
    "resetEntryToDraft": "Remettre l’écriture en brouillon",
    "sendForApproval": "Envoyer en validation",
    "resetToDraftFailed": "Échec de la remise en brouillon.",
    "payInvoiceBtn": "Payer cette facture",
    "payInvoiceHeading": "Payer la facture",
    "payPayrollHeading": "Paiement de la paie",
    "confirmReconcile": "Confirmer le rapprochement",
    "stepCode": "Code de l’étape",
    "lastResult": "Dernier résultat",
    "customerInvoice": "Facture client",
    "vendorInvoice": "Facture fournisseur",
    "deliveryNote": "Bon de livraison",
    "stockReceipt": "Bon de réception",
    "purchaseOrderDoc": "Commande fournisseur",
    "trialBalance": "Balance de vérification",
    "generalLedger": "Grand livre",
    "configurationHeading": "Configuration",
    "salaryAndContract": "Paie et contrat",
    "personalInfo": "Informations personnelles",
    "workContact": "Contact professionnel",
    "emergencyContact": "Contact d’urgence",
    "payrollStructureParen": "Structure de paie",
    "workingScheduleParen": "Planning de travail",
    "employeeTypeParen": "Type d’employé",
    "scheduleParen": "Planning de travail",
    "employeeTypeLabel2": "Type d’employé",
    "jobPositionLabel2": "Poste",
    "payrollStructureCode": "Code de la structure",
    "structureNameLabel": "Nom de la structure",
    "salaryRuleCategoryFull": "Catégorie de règles salariales",
    "payslipNameLabel": "Nom de la fiche de paie",
    "relatedInvoiceHeading": "Facture associée",
    "paymentEntryHeading": "Écriture de paiement",
    "paymentDocOfEntryHeading": "Paiements de l’écriture",
    "reconcileItemsHeading": "Éléments de rapprochement",
    "refundInfoHeading": "Informations sur le remboursement",
    "refundEntryHeading": "Écriture de remboursement",
    "originalInvoiceHeading": "Facture d’origine",
    "cancelPaymentDocHeading": "Annuler le paiement",
    "deleteShiftQ": "Supprimer ce poste ?",
    "deleteRequestQ": "Supprimer cette demande ?",
    "confirmDeleteQuotationFrag": "Voulez-vous vraiment supprimer le devis",
    "confirmCancelPaymentFrag": "Voulez-vous vraiment annuler ce paiement",
    "unallocatedCreditTitle": "Avoir non affecté",
    "unallocatedCreditNotice": "Vous avez un avoir non affecté pour cet employé, indiqué ci-dessous.",
    "noCustomerInvoices": "Aucune facture client pour le moment.",
    "noVendorInvoices": "Aucune facture fournisseur pour le moment.",
    "noDeliveryNotes": "Aucun bon de livraison pour le moment.",
    "noReceiptNotes": "Aucun bon de réception pour le moment.",
    "noProductLines": "Aucune ligne produit pour le moment.",
    "noProductLinesHint": "Aucune ligne produit — cliquez sur Ajouter une ligne pour ajouter un produit.",
    "noRelatedPayments2": "Aucun paiement associé pour le moment.",
    "noPaymentDocsForEntry": "Aucun document de paiement associé pour le moment.",
    "noRefundEntries2": "Aucune écriture de remboursement pour ces avoirs pour le moment.",
    "noPayslipPaymentsReconciled": "Aucun paiement de paie rapproché avec cette fiche pour le moment.",
    "payslipNoWorkLines": "Cette fiche n’a pas encore de lignes de jours travaillés.",
    "payslipNoSalaryLines": "Cette fiche n’a pas encore de lignes de paie.",
    "payslipNoInputLines": "Cette fiche n’a pas de lignes de saisie d’ajustement.",
    "entryNoLinesHint": "Cette écriture n’a pas encore de lignes. Cliquez sur « Ajouter une ligne » pour commencer.",
    "noWorkLinesHint": "Aucune ligne de temps de travail — cliquez sur « Ajouter une ligne de travail » pour définir une plage.",
    "dayNoShiftHint": "Aucun poste ce jour — saisissez les heures d’arrivée/départ pour en créer un.",
    "dayNoLeaveHint": "Aucune demande de congé ce jour pour le moment.",
    "erpDataLoadFailed": "Données de l’ERP pas encore chargées.",
    "employeeListLoadFailed": "Impossible de charger la liste des employés",
    "paymentDocLoadFailed": "Impossible de charger le document de paiement",
    "pickingLoadFailed": "Impossible de charger le document de stock",
    "quotationLoadFailed": "Impossible de charger le devis",
    "rfqLoadFailed": "Impossible de charger la demande de prix",
    "entryPostFailed": "Échec de la comptabilisation.",
    "paymentPostFailed": "Échec de la comptabilisation du paiement",
    "payPayslipFailed": "Échec du paiement de la paie",
    "cancelPayslipFailed": "Échec de l’annulation du document",
    "confirmPayslipFailed": "Échec de la validation du document",
    "createInvoiceFailed": "Échec de la création de la facture",
    "createVendorInvoiceFailed": "Échec de la création de la facture fournisseur",
    "createPaymentFailed": "Échec de la création du paiement",
    "manualPayslipCreateFailed": "Échec de la création manuelle de la fiche. Vérifiez que l’ERP Java est démarré.",
    "createBackorderFailed": "Échec de la création d’un backorder pour le reste",
    "createReturnPickingFailed": "Échec de la création du document de retour",
    "createPayslipFailed2": "Échec de la création de la fiche de paie",
    "saveEntryFailedPeriod": "Échec de l’enregistrement de l’écriture.",
    "saveInvoiceLinesFailed": "Échec de l’enregistrement des lignes de facture.",
    "saveLeaveFailed2": "Échec de l’enregistrement de la demande de congé",
    "deleteEntryFailed": "Échec de la suppression de l’écriture",
    "deleteEntryFailedPeriod": "Échec de la suppression de l’écriture.",
    "deletePaymentFailed": "Échec de la suppression du paiement",
    "deletePaymentFailedPeriod": "Échec de la suppression du paiement.",
    "cancelPaymentFailed": "Échec de l’annulation du paiement",
    "saveStructureFailed": "Impossible d’enregistrer : structure de paie",
    "deleteStructureFailed": "Impossible de supprimer : structure de paie",
    "deleteStructureTitle": "Supprimer : structure de paie",
    "archiveDeleteStructureTitle": "Supprimer (archiver) : structure de paie",
    "showArchivedStructure": "Afficher les structures de paie archivés",
    "saveScheduleFailed": "Impossible d’enregistrer : planning de travail",
    "deleteScheduleFailed": "Impossible de supprimer : planning de travail",
    "deleteScheduleTitle": "Supprimer : planning de travail",
    "archiveDeleteScheduleTitle": "Supprimer (archiver) : planning de travail",
    "showArchivedSchedule": "Afficher les plannings de travail archivés",
    "saveTimeTypeFailed": "Impossible d’enregistrer : type de temps",
    "deleteTimeTypeFailed": "Impossible de supprimer : type de temps",
    "deleteTimeTypeTitle": "Supprimer : type de temps",
    "archiveDeleteTimeTypeTitle": "Supprimer (archiver) : type de temps",
    "showArchivedTimeType": "Afficher les types de temps archivés",
    "saveEmployeeInfoFailed": "Impossible d’enregistrer : informations de l’employé",
    "deleteEmployeeInfoFailed": "Impossible de supprimer : informations de l’employé",
    "deleteEmployeeInfoTitle": "Supprimer : informations de l’employé",
    "archiveDeleteEmployeeInfoTitle": "Supprimer (archiver) : informations de l’employé",
    "showArchivedEmployeeInfo": "Afficher les employés archivés",
    "saveRuleCategoryFailed": "Impossible d’enregistrer : catégorie de règles salariales",
    "deleteRuleCategoryFailed": "Impossible de supprimer : catégorie de règles salariales",
    "deleteRuleCategoryTitle": "Supprimer : catégorie de règles salariales",
    "archiveDeleteRuleCategoryTitle": "Supprimer (archiver) : catégorie de règles salariales",
    "showArchivedRuleCategory": "Afficher les catégories de règles salariales archivés",
    "saveSalaryRuleFailed": "Impossible d’enregistrer : règle salariale",
    "deleteSalaryRuleFailed": "Impossible de supprimer : règle salariale",
    "deleteSalaryRuleTitle": "Supprimer : règle salariale",
    "archiveDeleteSalaryRuleTitle": "Supprimer (archiver) : règle salariale",
    "showArchivedSalaryRule": "Afficher les règles salariales archivés",
    "saveProductFailed": "Impossible d’enregistrer : produit",
    "deleteProductFailed": "Impossible de supprimer : produit",
    "deleteProductTitle": "Supprimer : produit",
    "archiveDeleteProductTitle": "Supprimer (archiver) : produit",
    "showArchivedProduct": "Afficher les produits archivés",
    "saveJournalFailed": "Impossible d’enregistrer : journal",
    "deleteJournalFailed": "Impossible de supprimer : journal",
    "deleteJournalTitle": "Supprimer : journal",
    "archiveDeleteJournalTitle": "Supprimer (archiver) : journal",
    "showArchivedJournal": "Afficher les journaux archivés",
    "saveAccountFailed": "Impossible d’enregistrer : compte",
    "deleteAccountFailed": "Impossible de supprimer : compte",
    "deleteAccountTitle": "Supprimer : compte",
    "archiveDeleteAccountTitle": "Supprimer (archiver) : compte",
    "showArchivedAccount": "Afficher les comptes archivés",
    "saveTaxFailed": "Impossible d’enregistrer : taxe",
    "deleteTaxFailed": "Impossible de supprimer : taxe",
    "deleteTaxTitle": "Supprimer : taxe",
    "archiveDeleteTaxTitle": "Supprimer (archiver) : taxe",
    "showArchivedTax": "Afficher les taxes archivés",
    "saveCurrencyFailed": "Impossible d’enregistrer : devise",
    "deleteCurrencyFailed": "Impossible de supprimer : devise",
    "deleteCurrencyTitle": "Supprimer : devise",
    "archiveDeleteCurrencyTitle": "Supprimer (archiver) : devise",
    "showArchivedCurrency": "Afficher les devises archivés",
    "saveJobFailed": "Impossible d’enregistrer : poste",
    "deleteJobFailed": "Impossible de supprimer : poste",
    "deleteJobTitle": "Supprimer : poste",
    "archiveDeleteJobTitle": "Supprimer (archiver) : poste",
    "showArchivedJob": "Afficher les postes archivés",
    "saveDepartmentFailed": "Impossible d’enregistrer : département",
    "deleteDepartmentFailed": "Impossible de supprimer : département",
    "deleteDepartmentTitle": "Supprimer : département",
    "archiveDeleteDepartmentTitle": "Supprimer (archiver) : département",
    "showArchivedDepartment": "Afficher les départements archivés",
    "saveCategoryFailed": "Impossible d’enregistrer : catégorie",
    "saveQuotationFailed": "Impossible d’enregistrer : devis",
    "deleteQuotationFailed": "Impossible de supprimer : devis",
    "deleteQuotationTitle": "Supprimer : devis",
    "saveRFQFailed": "Impossible d’enregistrer : demande de prix",
    "deleteRFQFailed": "Impossible de supprimer : demande de prix",
    "deleteRFQTitle": "Supprimer : demande de prix",
    "saveAllocationFailed": "Impossible d’enregistrer : allocation",
    "deleteAllocationFailed": "Impossible de supprimer : allocation",
    "deleteAllocationTitle": "Supprimer : allocation",
    "deleteLeaveFailedAlt": "Impossible de supprimer la demande de congé",
    "deleteLeaveFailed": "Impossible de supprimer la demande de congé",
    "searchByStructure": "Rechercher par code ou nom de structure de paie",
    "searchByTimeTypePh": "Rechercher par code ou nom de type de temps",
    "searchBySalaryRulePh": "Rechercher par code ou nom de règle salariale",
    "searchByJournalPh": "Rechercher par code ou nom de journal",
    "searchByAccountPh": "Rechercher par code ou nom de compte",
    "searchByCurrencyPh": "Rechercher par code ou nom de devise",
    "searchByLeavePh": "Rechercher par employé, description ou code de type de congé",
    "searchByLeaveTypePh": "Rechercher par employé, titre ou code de type",
    "searchByQuotationPh": "Rechercher par numéro de devis ou client",
    "searchByDocVendorPh": "Rechercher par numéro de document ou fournisseur",
    "searchByDocPartnerNotePh": "Rechercher par numéro de document, partenaire ou note",
    "searchByDocPartnerAccountPh": "Rechercher par numéro de document, partenaire ou code de compte",
    "searchByDocRefPartnerPh": "Rechercher par numéro de document, référence ou partenaire",
    "searchByCategoryPh": "Rechercher par nom de catégorie",
    "searchByRuleGroupPh": "Rechercher par nom ou code du groupe de règles",
    "searchByProductPh": "Rechercher par nom ou code du produit",
    "searchByTaxPh": "Rechercher par nom ou description de la taxe",
    "searchBySchedulePh": "Rechercher par nom de planning",
    "searchByEmployeeTypePh": "Rechercher par nom de type d’employé",
    "searchByEmployeeNamePh": "Rechercher par nom d’employé",
    "searchByPayslipNamePh": "Rechercher par nom de fiche / employé",
    "searchByDepartmentPh": "Rechercher par nom de département",
    "searchByJobPh": "Rechercher par nom de poste",
    "searchStepPh": "Rechercher par code N(x), clé d’étape ou description",
    "selectProductPh2": "Sélectionner un produit…",
    "narrationPh": "Libellé…",
    "addReasonPh": "Ajouter un motif...",
    "pendingProcessing": "En attente",
    "readyStatus": "Prêt",
    "pendingReservation": "En attente de réservation",
    "deleteCancelledRFQ": "Supprimer la demande de prix annulée",
    "openVendorInvoiceEntry": "Ouvrir le détail de l’écriture de cette facture fournisseur",
    "openCustomerInvoiceEntry": "Ouvrir le détail de l’écriture de cette facture client",
    "openPaymentDetailEntry": "Ouvrir le détail de l’écriture de paiement",
    "openPayslipEntry": "Ouvrir le détail de l’écriture de cette fiche de paie",
    "deleteLeaveShort": "Supprimer la demande",
    "checkReservedAllOpen": "Vérifier les réservations de tous les documents ouverts",
    "checkReservedAllDeliveryOpen": "Vérifier les réservations de tous les bons de livraison ouverts",
    "checkReservedFailed": "Échec de la vérification des réservations",
    "cancelEdit": "Annuler la modification",
    "allJournals": "Tous les journaux",
    "openingBalanceAbbr": "SO",
    "closingBalanceFull": "Solde de clôture",
    "subtotalWord": "Sous-total",
    "expectedLineTotal": "Total de ligne prévu",
    "selectRuleToAttach": "(Sélectionner une règle à rattacher)",
    "leaveBySchedule": "Jours de congé selon le planning",
    "viewAttendanceShort": "Cliquer pour voir / modifier le pointage",
    "viewLeaveShort": "Cliquer pour voir / créer / approuver les congés",
    "attendanceSheet": "Feuille de pointage",
    "stepWord": "Étape",
    "selectPayslipToPayOption": "— Sélectionner une fiche validée encore à payer —",
    "selectBankBookOption": "— Sélectionner un journal de banque/caisse —",
    "rootCategoryOption": "(Catégorie racine)",
    "standardLabel": "Standard",
    "fifoLabel": "FIFO — premier entré, premier sorti",
    "averageLabel": "Moyenne",
    "avcoLabel": "Moyenne pondérée (avco)",
    "realtimeValuation": "Temps réel",
    "periodicValuation": "Périodique (fin de période)",
    "selectExactlyTwoLines": "Sélectionnez exactement 2 lignes à rapprocher — désélectionnez-en.",
    "expectedReconcileAmount": "Montant de rapprochement prévu :",
    "allCompaniesOption": "(Visible pour toutes les sociétés)",
    "byCompanyOption": "(Par société)",
    "noTypeAttached": "(Aucun type rattaché)",
    "allCountriesOption": "(Tous les pays)",
    "leaveRequestDoc": "Demande de congé",
    "allocationWord": "Allocation",
    "leaveOverview": "Aperçu des congés",
    "saveEditPendingNotice": "L’enregistrement renverra la demande en attente de validation.",
    "hoursWord": "heures",
    "leaveDocRequiredNotice": "Ce type de congé exige des justificatifs lors de la soumission.",
    "deleteLeaveTitle2": "Supprimer la demande de congé",
    "allTypesWord": "Tous les types",
    "allLeaveTypesWord": "Tous les types de congé",
    "regularAllocation": "Allocation régulière (sans accumulation)",
    "deleteAllocationTitle2": "Supprimer l’allocation de congés",
    "leaveAllocationDoc": "Allocation de congés",
    "validFrom": "Valide à partir du",
    "allocationQty": "Quantité allouée",
    "monthlyLabel": "Mensuel",
    "hourlyLabel": "Horaire",
    "everyMonth": "Mensuel",
    "everyQuarter": "Trimestriel",
    "everyYear": "Annuel",
    "everyWeek": "Hebdomadaire",
    "halfYearly": "Semestriel",
    "everyTwoWeeks": "Toutes les 2 semaines",
    "employeeListHeading": "Liste des employés",
    "relationLockedNotice": "Impossible de charger la relation actuelle — le champ reste verrouillé jusqu’au rechargement.",
    "returnGoodsWord": "Retours",
    "notSelectedWord": "Non sélectionné",
    "optionalInputLines": "Saisies d’ajustement (optionnel)",
    "payslipAttendanceHeading": "Pointage de cette fiche de paie",
    "attendancePeriod": "Période de pointage",
    "shiftCount": "Postes",
    "totalWorkHours": "Heures de travail totales",
    "relatedEntriesHeading": "Écritures associées",
    "originWord": "Origine",
    "payrollPaymentDocs": "Documents de paiement de la paie",
    "reconciledWithThisPayslip": "Rapproché avec cette fiche de paie",
    "netPayColon": "Net à payer :",
    "paidWorkdaysColon": "Jours travaillés payés :",
    "paymentStatusColon": "Statut de paiement :",
    "validatedParen": "Validé",
    "paidParen": "Payé",
    "journalStatusAria": "Statut de l’écriture",
    "paymentStatusAria": "Statut du paiement",
    "payslipStatusAria": "Statut de la fiche de paie",
    "quotationStatusAria": "Statut du devis",
    "rfqStatusAria": "Statut de la demande de prix",
    "attendanceStatusAria": "Statut du pointage du jour"
  },
  ar: {
    "backToList": "عودة إلى القائمة",
    "journal": "اليومية",
    "partner": "الشريك",
    "code": "الرمز",
    "employee": "الموظف",
    "totalAmount": "المبلغ الإجمالي",
    "date": "التاريخ",
    "amount": "المبلغ",
    "credit": "دائن",
    "debit": "مدين",
    "product": "المنتج",
    "payment": "الدفع",
    "country": "الدولة",
    "documentNumber": "رقم المستند",
    "description": "الوصف",
    "department": "القسم",
    "cancelled": "ملغي",
    "unit": "الوحدة",
    "quantity": "الكمية",
    "account": "الحساب",
    "paymentDocument": "مستند الدفع",
    "company": "الشركة",
    "active": "نشط",
    "toDate": "إلى تاريخ",
    "narration": "البيان",
    "scheduledDate": "التاريخ المخطط",
    "tableView": "عرض الجدول",
    "printReport": "طباعة التقرير",
    "no": "لا",
    "orderDate": "تاريخ الطلب",
    "invoiceDate": "تاريخ الفاتورة",
    "invoiceNumber": "رقم الفاتورة",
    "documentNo": "رقم المستند",
    "all": "الكل",
    "lineTotal": "إجمالي السطر",
    "fromDate": "من تاريخ",
    "payrollStructure": "هيكل الرواتب",
    "reconciliation": "التسوية",
    "unitPrice": "سعر الوحدة",
    "draft": "مسودة",
    "generalInfo": "معلومات عامة",
    "tax": "الضريبة",
    "nonzeroOnly": "الصفوف غير الصفرية فقط",
    "pendingApproval": "بانتظار الاعتماد",
    "outstanding": "المستحق المتبقي",
    "approved": "معتمد",
    "parentCategory": "الفئة الأصلية",
    "payrollPeriod": "فترة الراتب",
    "color": "اللون",
    "completionDate": "تاريخ الإكمال",
    "paymentDate": "تاريخ الدفع",
    "fullName": "الاسم الكامل",
    "netPay": "صافي الراتب",
    "posted": "مرحّل",
    "category": "الفئة",
    "leaveType": "نوع الإجازة",
    "allocationType": "نوع التخصيص",
    "paymentType": "نوع الدفع",
    "otherInfo": "معلومات أخرى",
    "sequence": "التسلسل",
    "appliesTo": "ينطبق على",
    "document": "المستند",
    "reconciledWithThisEntry": "تمت تسويته مع هذا القيد",
    "reconciledWithThisDocument": "تمت تسويته مع هذا المستند",
    "invoiced": "تمت فوترته",
    "doneQty": "منجز",
    "validUntil": "صالح حتى",
    "accrualPlan": "خطة الاستحقاق",
    "accounting": "المحاسبة",
    "scheduleType": "نوع الجدول",
    "journalType": "نوع اليومية",
    "productType": "نوع المنتج",
    "accountType": "نوع الحساب",
    "taxType": "نوع الضريبة",
    "codeNumber": "الرمز",
    "salaryCategory": "فئة الراتب",
    "taxGroup": "المجموعة الضريبية",
    "closingBalance": "رصيد الإغلاق",
    "balance": "الرصيد",
    "hours": "الساعات",
    "comparePreviousPeriod": "مقارنة الفترة السابقة",
    "expenseAccount": "حساب المصروفات",
    "revenueAccount": "حساب الإيرادات",
    "defaultAccount": "الحساب الافتراضي",
    "salaryRuleName": "اسم قاعدة الراتب",
    "addPayment": "إضافة دفع",
    "duration": "المدة",
    "total": "المجموع",
    "journalEntry": "القيد المحاسبي",
    "reconciled": "تمت التسوية",
    "paid": "مدفوع",
    "refused": "مرفوض",
    "workEmail": "البريد المهني",
    "salePrice": "سعر البيع",
    "completed": "مكتمل",
    "cancelEntry": "إلغاء القيد",
    "destinationWarehouse": "المستودع الوجهة",
    "sourceWarehouse": "المستودع المصدر",
    "noEntriesInPeriod": "لا توجد قيود في هذه الفترة.",
    "symbol": "الرمز",
    "timeType": "نوع الوقت",
    "internalReference": "مرجع داخلي",
    "journalCode": "رمز اليومية",
    "accountCode": "رمز الحساب",
    "payslip": "كشف الراتب",
    "currentHeadcount": "العدد الحالي للموظفين",
    "decimalPlaces": "المنازل العشرية",
    "untaxedAmountLabel": "المبلغ قبل الضريبة:",
    "createPayslip": "إنشاء كشف راتب",
    "categoryName": "اسم الفئة",
    "scheduleName": "اسم جدول العمل",
    "employeeTypeName": "اسم نوع الموظف",
    "timeTypeName": "اسم نوع الوقت",
    "ruleCategoryName": "اسم فئة القواعد",
    "departmentName": "اسم القسم",
    "productName": "اسم المنتج",
    "journalName": "اسم اليومية",
    "accountName": "اسم الحساب",
    "taxName": "اسم الضريبة",
    "jobPositionName": "اسم الوظيفة",
    "reference": "المرجع",
    "addLine": "إضافة سطر",
    "currency": "العملة",
    "reject": "رفض",
    "deleteCancelledEntry": "حذف القيد الملغي",
    "deletePaymentDocument": "حذف مستند الدفع",
    "resetToDraft": "إعادة إلى مسودة",
    "deleteLine": "حذف السطر",
    "addProductLine": "إضافة سطر منتج",
    "payrollCalcTab": "حساب الرواتب",
    "inputOptionsTab": "خيارات الإدخال",
    "relatedDocumentsTab": "المستندات ذات الصلة",
    "workedDaysTab": "أيام العمل",
    "inputsTab": "المدخلات",
    "invoiceDetailsTab": "تفاصيل الفاتورة",
    "journalItemsTab": "بنود القيد",
    "jobTab": "الوظيفة",
    "confirmed": "مؤكد",
    "sent": "مرسل",
    "toApprove": "قيد الاعتماد",
    "unpaid": "غير مدفوع",
    "notSelectedOption": "— لا شيء —",
    "notChosenOption": "— غير محدد —",
    "selectProductOption": "— اختر منتجاً —",
    "applyChanges": "تطبيق التغييرات",
    "saveDraft": "حفظ كمسودة",
    "registerAndPost": "تسجيل وترحيل",
    "post": "ترحيل",
    "add": "إضافة",
    "payPayslip": "دفع كشف الراتب",
    "payPayroll": "دفع الرواتب",
    "validatePayslip": "اعتماد كشف الراتب",
    "cancelPayslip": "إلغاء كشف الراتب",
    "deletePayslip": "حذف كشف الراتب",
    "deleteEntry": "حذف القيد",
    "deleteQuotation": "حذف عرض السعر",
    "note": "ملاحظة",
    "value": "القيمة",
    "fixedAmount": "مبلغ ثابت",
    "defaultValue": "القيمة الافتراضية",
    "normalHours": "الساعات العادية",
    "overtime": "عمل إضافي",
    "previousMonth": "الشهر السابق",
    "nextMonth": "الشهر التالي",
    "entryDate": "تاريخ القيد",
    "entryNumber": "رقم القيد",
    "dueDate": "تاريخ الاستحقاق",
    "customer": "العميل",
    "vendor": "المورد",
    "manager": "المدير",
    "jobTitle": "المسمى الوظيفي",
    "phone": "الهاتف",
    "days": "الأيام",
    "requestedQty": "الكمية المطلوبة",
    "returnQty": "كمية الإرجاع",
    "reservedQty": "محجوز",
    "originDocument": "المستند الأصلي",
    "openOriginDocument": "فتح المستند الأصلي",
    "delivered": "تم التسليم",
    "received": "تم الاستلام",
    "remaining": "المتبقي",
    "movementInPeriod": "حركة الفترة",
    "documentType": "نوع المستند",
    "reportType": "نوع التقرير",
    "invoiceRequired": "الفاتورة *",
    "payslipRequired": "كشف الراتب *",
    "journalRequired": "اليومية *",
    "customerRequired": "العميل *",
    "vendorRequired": "المورد *",
    "name": "الاسم",
    "titleLabel": "العنوان",
    "displayTab": "العرض",
    "trackInventory": "تتبع المخزون",
    "valuation": "التقييم",
    "costMethod": "طريقة التكلفة",
    "inventoryValuationAccount": "حساب تقييم المخزون",
    "warehouseJournal": "يومية المستودع",
    "taxAccount": "حساب الضريبة",
    "currencyCode": "رمز العملة",
    "inputCode": "رمز الإدخال",
    "inputName": "اسم الإدخال",
    "salaryLineName": "اسم سطر الراتب",
    "pythonCodeLabel": "كود بايثون للحساب",
    "pythonCondition": "شرط بايثون",
    "percentageBase": "قاعدة النسبة المئوية",
    "percentage": "النسبة المئوية (٪)",
    "ratePercent": "النسبة (٪)",
    "domainLabel": "المجال",
    "computationRound": "جولة الحساب",
    "analyticDistribution": "التوزيع التحليلي",
    "usedInDefinition": "مستخدم في التعريف؟",
    "inputSuffix": "لاحقة الإدخال",
    "inputInstructions": "تعليمات الإدخال",
    "explanationTemplate": "قالب الشرح",
    "additionalDisplayName": "اسم عرض إضافي",
    "additionalInfoPrintedBelow": "معلومات إضافية مطبوعة أسفل سطر القاعدة هذا",
    "exampleNetSalary": "مثال: صافي الراتب",
    "session": "الجلسة",
    "fullDay": "يوم كامل",
    "fromTime": "من الساعة",
    "toTime": "إلى الساعة",
    "hoursPerWeek": "ساعات/أسبوع",
    "hoursPerDay": "ساعات/يوم",
    "daysPerWeek": "أيام/أسبوع",
    "weeklyPreview": "معاينة أسبوعية",
    "referenceSchedule": "الجدول المرجعي",
    "asOfDate": "تاريخ الإقفال",
    "noReportDataAtDate": "لا توجد بيانات تقرير في تاريخ الإقفال هذا.",
    "noComparison": "بدون مقارنة",
    "samePeriodLastYear": "نفس الفترة من العام الماضي",
    "ruleCount": "القواعد",
    "productCount": "المنتجات",
    "recruitmentTarget": "هدف التوظيف",
    "applicableEmployeeTypes": "أنواع الموظفين القابلة للتطبيق",
    "employeeClass": "نوع الموظف",
    "durationType": "نوع المدة",
    "rounding": "التقريب",
    "payrollSchedule": "جدول الرواتب",
    "salaryType": "نوع الراتب",
    "basicSalary": "الراتب الأساسي",
    "totalIncome": "إجمالي الدخل",
    "paidWorkedDays": "أيام العمل المدفوعة",
    "plannedDeliveryDate": "تاريخ التسليم المخطط",
    "actualDeliveryDate": "تاريخ التسليم الفعلي",
    "actualReceiptDate": "تاريخ الاستلام الفعلي",
    "leaveDate": "تاريخ الإجازة",
    "secondApprover": "المعتمد الثاني",
    "firstApprover": "المعتمد الأول",
    "workEntryTypeLabel": "نوع يوم العمل",
    "relatedPayments": "المدفوعات ذات الصلة",
    "relatedPayslips": "كشوف الرواتب ذات الصلة",
    "reconciledWithThisInvoice": "تمت تسويته مع هذه الفاتورة",
    "reconciledWithRefund": "تمت تسويته مع مستند الاسترداد",
    "journalLine": "سطر القيد",
    "productLine": "سطر المنتج",
    "refundDocument": "مستند الاسترداد",
    "salesOrder": "أمر البيع",
    "quotationNumber": "رقم عرض السعر",
    "payslipNumber": "رقم كشف الراتب",
    "openPaymentEntry": "فتح قيد الدفع",
    "existingSalaryRule": "قاعدة راتب موجودة",
    "payrollStructureName": "اسم هيكل الرواتب",
    "onHandQty": "الكمية المتوفرة",
    "invoiceStatus": "حالة الفاتورة",
    "optionalOnLabel": "اختياري على (نوع وقت اختياري)",
    "inputFromEmployee": "إدخال من: الموظف",
    "inputFromPayslip": "إدخال من: كشف الراتب",
    "countsAs": "يُحسب كـ",
    "computationTab": "الحساب",
    "condition": "الشرط",
    "costPrice": "سعر التكلفة",
    "untaxedLineTotal": "إجمالي السطر (قبل الضريبة)",
    "unitPriceAmount": "سعر الوحدة/المبلغ",
    "payrollClosingDate": "تاريخ إقفال الرواتب",
    "vietnam": "فيتنام",
    "foreign": "أجنبي",
    "saveInvoiceLines": "حفظ سطور الفاتورة",
    "deleteProductLine": "حذف سطر المنتج",
    "deleteWorkLine": "حذف سطر الجدول",
    "approvedStep1": "اعتماد الخطوة 1",
    "approvedStep2": "الاعتماد الثاني",
    "resetPayslipToDraft": "إعادة كشف الراتب إلى مسودة",
    "createInvoiceCustomer": "إنشاء فاتورة عميل",
    "createInvoiceVendor": "إنشاء فاتورة مورد",
    "createNewInvoice": "فاتورة جديدة",
    "createJournalEntry": "قيد محاسبي جديد",
    "createPaymentDocument": "دفع جديد",
    "createEmployee": "موظف جديد",
    "createLeave": "طلب إجازة جديد",
    "createAllocation": "تخصيص جديد",
    "createSchedule": "جدول عمل جديد",
    "createEmployeeType": "نوع موظف جديد",
    "createTimeType": "نوع وقت جديد",
    "createDepartment": "قسم جديد",
    "createJobPosition": "وظيفة جديدة",
    "createAccount": "حساب جديد",
    "createJournal": "يومية جديدة",
    "createCurrency": "عملة جديدة",
    "createTax": "ضريبة جديدة",
    "createProduct": "منتج جديد",
    "createCategory": "فئة جديدة",
    "createPayrollStructure": "هيكل رواتب جديد",
    "createSalaryRule": "قاعدة راتب جديدة",
    "createRuleCategory": "فئة قواعد رواتب جديدة",
    "createQuotation": "عرض سعر جديد",
    "createRFQ": "طلب عرض سعر جديد",
    "attachToStructure": "إرفاق بالهيكل",
    "addNewRule": "إضافة قاعدة جديدة",
    "confirmDeletePayment": "هل أنت متأكد من حذف مستند الدفع نهائياً",
    "deleteEntryTitle": "حذف القيد المحاسبي",
    "deleteEntryCancelled": "حذف القيد الملغي",
    "notSet": "غير محدد",
    "notSetCategory": "لا توجد فئة",
    "notSetGroup": "لا توجد مجموعة",
    "notChosen": "غير محدد",
    "operationFailed": "فشلت العملية",
    "operationExecFailed": "فشل تنفيذ العملية",
    "relatedDocsLoadFailed": "تعذر تحميل المستندات ذات الصلة من ERP — أعد تشغيل JVM للخادم ثم أعد تحميل هذه الصفحة.",
    "reconciliationFailed": "فشلت التسوية.",
    "entryDetailLoadFailed": "تعذر تحميل تفاصيل القيد",
    "draftParen": "مسودة",
    "cancelledParen": "ملغي",
    "postedParen": "مرحّل",
    "selectEmployeeOption": "— اختر موظفاً —",
    "selectLeaveTypeOption": "— اختر نوع إجازة —",
    "selectAllocationTypeOption": "— اختر نوع تخصيص —",
    "systemDefault": "(افتراضي النظام)",
    "allStatuses": "كل الحالات",
    "salaryRule": "قاعدة الراتب",
    "lastUpdated": "آخر تحديث",
    "attendance": "الحضور",
    "attendanceAndLeave": "الحضور والإجازات",
    "dueShort": "تاريخ الاستحقاق",
    "displayColor": "لون العرض",
    "parentDepartment": "القسم الأصلي",
    "payrollJournal": "يومية الرواتب",
    "payrollJournalDoc": "يومية دفع الرواتب",
    "debitAccount": "حساب المدين",
    "creditAccount": "حساب الدائن",
    "debitTag": "وسم المدين",
    "creditTag": "وسم الدائن",
    "salesTax": "ضريبة المبيعات",
    "purchaseTax": "ضريبة المشتريات",
    "expectedTotal": "المجموع المتوقع",
    "symbolPosition": "موضع الرمز",
    "byDuration": "حسب المدة",
    "taxPointLabel": "نقطة استحقاق الضريبة",
    "cashBasisTransitAccount": "حساب عبور الأساس النقدي",
    "manualRuleEditedNotice": "تم تعديل هذه القاعدة يدوياً ولن يقوم النظام بتحديثها تلقائياً بعد الآن.",
    "manualRuleCreatedNotice": "أنشأ المستخدم هذه القاعدة؛ لن يقوم النظام بتحديثها تلقائياً.",
    "untaxedExpectedNotice": "المبلغ قبل الضريبة تقديري (الكمية × سعر الوحدة)؛ يحسب الخادم الضريبة والمجاميع عند الحفظ.",
    "domainExample": "مثال: [('country_id', '=', 241)] — ينطبق على كشوف الرواتب (hr.payslip)",
    "structureType": "نوع الهيكل",
    "productNarration": "المنتج / البيان",
    "quotation": "عرض السعر",
    "quotationSent": "تم إرسال عرض السعر",
    "draftQuotation": "عرض سعر (مسودة)",
    "run": "تشغيل",
    "runTestSuite": "تشغيل الاختبارات",
    "runCoreBtn": "تشغيل الأساسية",
    "coreTestTitle": "تشغيل الأساسية — اختبار ERP ↔ Odoo الكامل",
    "extensionTestTitle": "تشغيل الإضافات — تنفيذ كل خطوة N(x)",
    "notRunYet": "لم يتم التشغيل بعد",
    "noCoreRunYet": "لا يوجد تشغيل أساسي بعد في هذه الجلسة.",
    "cashIn": "قبض نقدي",
    "cashOut": "صرف نقدي",
    "confirmDocument": "اعتماد المستند",
    "cancelLeaveBtn": "إلغاء الطلب",
    "cancelDocumentBtn": "إلغاء المستند",
    "editLeaveBtn": "تعديل الطلب",
    "createLeaveBtn": "طلب إجازة جديد",
    "noCancel": "عدم الإلغاء",
    "closeForm": "إغلاق النموذج",
    "addWorkLine": "إضافة سطر عمل",
    "addInputLine": "إضافة سطر إدخال",
    "deleteInputLine": "حذف سطر الإدخال",
    "reloadSteps": "إعادة تحميل كتالوج الخطوات",
    "reloadStepsBe": "إعادة تحميل كتالوج الخطوات من الخادم",
    "computePayslip": "إعادة حساب كشف الراتب",
    "computePayslipParen": "إعادة حساب كشف الراتب",
    "backToPayslip": "عودة إلى كشف الراتب",
    "resetEntryToDraft": "إعادة القيد إلى مسودة",
    "sendForApproval": "إرسال للاعتماد",
    "resetToDraftFailed": "فشل الإعادة إلى مسودة.",
    "payInvoiceBtn": "دفع هذه الفاتورة",
    "payInvoiceHeading": "دفع الفاتورة",
    "payPayrollHeading": "دفع الرواتب",
    "confirmReconcile": "تأكيد التسوية",
    "stepCode": "رمز الخطوة",
    "lastResult": "آخر نتيجة",
    "customerInvoice": "فاتورة عميل",
    "vendorInvoice": "فاتورة مورد",
    "deliveryNote": "إذن التسليم",
    "stockReceipt": "إذن الاستلام",
    "purchaseOrderDoc": "أمر الشراء",
    "trialBalance": "ميزان المراجعة",
    "generalLedger": "دفتر الأستاذ",
    "configurationHeading": "الإعدادات",
    "salaryAndContract": "الراتب والعقد",
    "personalInfo": "المعلومات الشخصية",
    "workContact": "جهة الاتصال المهنية",
    "emergencyContact": "جهة اتصال الطوارئ",
    "payrollStructureParen": "هيكل الرواتب",
    "workingScheduleParen": "جدول العمل",
    "employeeTypeParen": "نوع الموظف",
    "scheduleParen": "جدول العمل",
    "employeeTypeLabel2": "نوع الموظف",
    "jobPositionLabel2": "الوظيفة",
    "payrollStructureCode": "رمز الهيكل",
    "structureNameLabel": "اسم الهيكل",
    "salaryRuleCategoryFull": "فئة قواعد الرواتب",
    "payslipNameLabel": "اسم كشف الراتب",
    "relatedInvoiceHeading": "الفاتورة ذات الصلة",
    "paymentEntryHeading": "قيد الدفع",
    "paymentDocOfEntryHeading": "مستندات دفع القيد",
    "reconcileItemsHeading": "بنود التسوية",
    "refundInfoHeading": "معلومات الاسترداد",
    "refundEntryHeading": "قيد الاسترداد",
    "originalInvoiceHeading": "الفاتورة الأصلية",
    "cancelPaymentDocHeading": "إلغاء مستند الدفع",
    "deleteShiftQ": "حذف هذا الوردية؟",
    "deleteRequestQ": "حذف هذا الطلب؟",
    "confirmDeleteQuotationFrag": "هل أنت متأكد من حذف عرض السعر",
    "confirmCancelPaymentFrag": "هل أنت متأكد من إلغاء مستند الدفع",
    "unallocatedCreditTitle": "رصيد دائن غير مخصص",
    "unallocatedCreditNotice": "لديك رصيد دائن غير مخصص مدرج أدناه لهذا الموظف.",
    "noCustomerInvoices": "لا توجد فواتير عميل بعد.",
    "noVendorInvoices": "لا توجد فواتير مورد بعد.",
    "noDeliveryNotes": "لا توجد أذون تسليم بعد.",
    "noReceiptNotes": "لا توجد أذون استلام بعد.",
    "noProductLines": "لا توجد سطور منتجات بعد.",
    "noProductLinesHint": "لا توجد سطور منتجات — انقر إضافة سطر لإضافة منتج.",
    "noRelatedPayments2": "لا توجد مدفوعات ذات صلة بعد.",
    "noPaymentDocsForEntry": "لا توجد مستندات دفع ذات صلة بعد.",
    "noRefundEntries2": "لا توجد قيود استرداد لهذه المستندات بعد.",
    "noPayslipPaymentsReconciled": "لا توجد مدفوعات رواتب تمت تسويتها مع هذا الكشف بعد.",
    "payslipNoWorkLines": "هذا الكشف ليس لديه سطور أيام عمل بعد.",
    "payslipNoSalaryLines": "هذا الكشف ليس لديه سطور رواتب بعد.",
    "payslipNoInputLines": "هذا الكشف ليس لديه سطور إدخال تعديلية.",
    "entryNoLinesHint": "هذا القيد ليس لديه سطور بعد. انقر «إضافة سطر» للبدء.",
    "noWorkLinesHint": "لا توجد سطور وقت عمل — انقر «إضافة سطر عمل» لتحديد نطاق زمني.",
    "dayNoShiftHint": "لا توجد وردية في هذا اليوم — أدخل أوقات الحضور/الانصراف لإنشاء واحدة.",
    "dayNoLeaveHint": "لا توجد طلبات إجازة في هذا اليوم بعد.",
    "erpDataLoadFailed": "تعذر تحميل البيانات من ERP بعد.",
    "employeeListLoadFailed": "تعذر تحميل قائمة الموظفين",
    "paymentDocLoadFailed": "تعذر تحميل مستند الدفع",
    "pickingLoadFailed": "تعذر تحميل مستند المخزون",
    "quotationLoadFailed": "تعذر تحميل عرض السعر",
    "rfqLoadFailed": "تعذر تحميل طلب عرض السعر",
    "entryPostFailed": "فشل الترحيل.",
    "paymentPostFailed": "فشل ترحيل مستند الدفع",
    "payPayslipFailed": "فشل دفع الرواتب",
    "cancelPayslipFailed": "فشل إلغاء المستند",
    "confirmPayslipFailed": "فشل اعتماد المستند",
    "createInvoiceFailed": "فشل إنشاء الفاتورة",
    "createVendorInvoiceFailed": "فشل إنشاء فاتورة المورد",
    "createPaymentFailed": "فشل إنشاء مستند الدفع",
    "manualPayslipCreateFailed": "فشل إنشاء كشف الراتب يدوياً. تحقق من تشغيل ERP جافا.",
    "createBackorderFailed": "فشل إنشاء طلب مؤجل للكمية المتبقية",
    "createReturnPickingFailed": "فشل إنشاء مستند الإرجاع",
    "createPayslipFailed2": "فشل إنشاء كشف الراتب",
    "saveEntryFailedPeriod": "فشل حفظ القيد.",
    "saveInvoiceLinesFailed": "فشل حفظ سطور الفاتورة.",
    "saveLeaveFailed2": "فشل حفظ طلب الإجازة",
    "deleteEntryFailed": "فشل حذف القيد",
    "deleteEntryFailedPeriod": "فشل حذف القيد.",
    "deletePaymentFailed": "فشل حذف مستند الدفع",
    "deletePaymentFailedPeriod": "فشل حذف مستند الدفع.",
    "cancelPaymentFailed": "فشل إلغاء مستند الدفع",
    "saveStructureFailed": "فشل حفظ هيكل الرواتب",
    "deleteStructureFailed": "فشل حذف هيكل الرواتب",
    "deleteStructureTitle": "حذف هيكل الرواتب",
    "archiveDeleteStructureTitle": "حذف (أرشفة) هيكل الرواتب",
    "showArchivedStructure": "إظهار هيكل الرواتب المؤرشفة",
    "saveScheduleFailed": "فشل حفظ جدول العمل",
    "deleteScheduleFailed": "فشل حذف جدول العمل",
    "deleteScheduleTitle": "حذف جدول العمل",
    "archiveDeleteScheduleTitle": "حذف (أرشفة) جدول العمل",
    "showArchivedSchedule": "إظهار جدول العمل المؤرشفة",
    "saveTimeTypeFailed": "فشل حفظ نوع الوقت",
    "deleteTimeTypeFailed": "فشل حذف نوع الوقت",
    "deleteTimeTypeTitle": "حذف نوع الوقت",
    "archiveDeleteTimeTypeTitle": "حذف (أرشفة) نوع الوقت",
    "showArchivedTimeType": "إظهار نوع الوقت المؤرشفة",
    "saveEmployeeInfoFailed": "فشل حفظ معلومات الموظف",
    "deleteEmployeeInfoFailed": "فشل حذف معلومات الموظف",
    "deleteEmployeeInfoTitle": "حذف معلومات الموظف",
    "archiveDeleteEmployeeInfoTitle": "حذف (أرشفة) معلومات الموظف",
    "showArchivedEmployeeInfo": "إظهار معلومات الموظف المؤرشفة",
    "saveRuleCategoryFailed": "فشل حفظ فئة قواعد الرواتب",
    "deleteRuleCategoryFailed": "فشل حذف فئة قواعد الرواتب",
    "deleteRuleCategoryTitle": "حذف فئة قواعد الرواتب",
    "archiveDeleteRuleCategoryTitle": "حذف (أرشفة) فئة قواعد الرواتب",
    "showArchivedRuleCategory": "إظهار فئة قواعد الرواتب المؤرشفة",
    "saveSalaryRuleFailed": "فشل حفظ قاعدة الراتب",
    "deleteSalaryRuleFailed": "فشل حذف قاعدة الراتب",
    "deleteSalaryRuleTitle": "حذف قاعدة الراتب",
    "archiveDeleteSalaryRuleTitle": "حذف (أرشفة) قاعدة الراتب",
    "showArchivedSalaryRule": "إظهار قاعدة الراتب المؤرشفة",
    "saveProductFailed": "فشل حفظ المنتج",
    "deleteProductFailed": "فشل حذف المنتج",
    "deleteProductTitle": "حذف المنتج",
    "archiveDeleteProductTitle": "حذف (أرشفة) المنتج",
    "showArchivedProduct": "إظهار المنتج المؤرشفة",
    "saveJournalFailed": "فشل حفظ اليومية",
    "deleteJournalFailed": "فشل حذف اليومية",
    "deleteJournalTitle": "حذف اليومية",
    "archiveDeleteJournalTitle": "حذف (أرشفة) اليومية",
    "showArchivedJournal": "إظهار اليومية المؤرشفة",
    "saveAccountFailed": "فشل حفظ الحساب",
    "deleteAccountFailed": "فشل حذف الحساب",
    "deleteAccountTitle": "حذف الحساب",
    "archiveDeleteAccountTitle": "حذف (أرشفة) الحساب",
    "showArchivedAccount": "إظهار الحساب المؤرشفة",
    "saveTaxFailed": "فشل حفظ الضريبة",
    "deleteTaxFailed": "فشل حذف الضريبة",
    "deleteTaxTitle": "حذف الضريبة",
    "archiveDeleteTaxTitle": "حذف (أرشفة) الضريبة",
    "showArchivedTax": "إظهار الضريبة المؤرشفة",
    "saveCurrencyFailed": "فشل حفظ العملة",
    "deleteCurrencyFailed": "فشل حذف العملة",
    "deleteCurrencyTitle": "حذف العملة",
    "archiveDeleteCurrencyTitle": "حذف (أرشفة) العملة",
    "showArchivedCurrency": "إظهار العملة المؤرشفة",
    "saveJobFailed": "فشل حفظ الوظيفة",
    "deleteJobFailed": "فشل حذف الوظيفة",
    "deleteJobTitle": "حذف الوظيفة",
    "archiveDeleteJobTitle": "حذف (أرشفة) الوظيفة",
    "showArchivedJob": "إظهار الوظيفة المؤرشفة",
    "saveDepartmentFailed": "فشل حفظ القسم",
    "deleteDepartmentFailed": "فشل حذف القسم",
    "deleteDepartmentTitle": "حذف القسم",
    "archiveDeleteDepartmentTitle": "حذف (أرشفة) القسم",
    "showArchivedDepartment": "إظهار القسم المؤرشفة",
    "saveCategoryFailed": "فشل حفظ الفئة",
    "saveQuotationFailed": "فشل حفظ عرض السعر",
    "deleteQuotationFailed": "فشل حذف عرض السعر",
    "deleteQuotationTitle": "حذف عرض السعر",
    "saveRFQFailed": "فشل حفظ طلب عرض السعر",
    "deleteRFQFailed": "فشل حذف طلب عرض السعر",
    "deleteRFQTitle": "حذف طلب عرض السعر",
    "saveAllocationFailed": "فشل حفظ التخصيص",
    "deleteAllocationFailed": "فشل حذف التخصيص",
    "deleteAllocationTitle": "حذف التخصيص",
    "deleteLeaveFailedAlt": "فشل حذف طلب الإجازة",
    "deleteLeaveFailed": "فشل حذف طلب الإجازة",
    "searchByStructure": "ابحث برمز أو اسم هيكل الرواتب",
    "searchByTimeTypePh": "ابحث برمز أو اسم نوع الوقت",
    "searchBySalaryRulePh": "ابحث برمز أو اسم قاعدة الراتب",
    "searchByJournalPh": "ابحث برمز أو اسم اليومية",
    "searchByAccountPh": "ابحث برمز أو اسم الحساب",
    "searchByCurrencyPh": "ابحث برمز أو اسم العملة",
    "searchByLeavePh": "ابحث بالموظف أو الوصف أو رمز نوع الإجازة",
    "searchByLeaveTypePh": "ابحث بالموظف أو العنوان أو رمز النوع",
    "searchByQuotationPh": "ابحث برقم عرض السعر أو العميل",
    "searchByDocVendorPh": "ابحث برقم المستند أو المورد",
    "searchByDocPartnerNotePh": "ابحث برقم المستند أو الشريك أو الملاحظة",
    "searchByDocPartnerAccountPh": "ابحث برقم المستند أو الشريك أو رمز الحساب",
    "searchByDocRefPartnerPh": "ابحث برقم المستند أو المرجع أو الشريك",
    "searchByCategoryPh": "ابحث باسم الفئة",
    "searchByRuleGroupPh": "ابحث باسم أو رمز مجموعة القواعد",
    "searchByProductPh": "ابحث باسم أو رمز المنتج",
    "searchByTaxPh": "ابحث باسم أو وصف الضريبة",
    "searchBySchedulePh": "ابحث باسم جدول العمل",
    "searchByEmployeeTypePh": "ابحث باسم نوع الموظف",
    "searchByEmployeeNamePh": "ابحث باسم الموظف",
    "searchByPayslipNamePh": "ابحث باسم الكشف / الموظف",
    "searchByDepartmentPh": "ابحث باسم القسم",
    "searchByJobPh": "ابحث باسم الوظيفة",
    "searchStepPh": "ابحث في الخطوات برمز N(x) أو مفتاح الخطوة أو الوصف",
    "selectProductPh2": "اختر منتجاً…",
    "narrationPh": "البيان…",
    "addReasonPh": "إضافة سبب...",
    "pendingProcessing": "قيد الانتظار",
    "readyStatus": "جاهز",
    "pendingReservation": "بانتظار الحجز",
    "deleteCancelledRFQ": "حذف طلب عرض السعر الملغي",
    "openVendorInvoiceEntry": "فتح تفاصيل قيد فاتورة المورد هذه",
    "openCustomerInvoiceEntry": "فتح تفاصيل قيد فاتورة العميل هذه",
    "openPaymentDetailEntry": "فتح تفاصيل قيد الدفع",
    "openPayslipEntry": "فتح تفاصيل قيد كشف الراتب هذا",
    "deleteLeaveShort": "حذف الطلب",
    "checkReservedAllOpen": "التحقق من الحجوزات لجميع المستندات المفتوحة",
    "checkReservedAllDeliveryOpen": "التحقق من الحجوزات لجميع أذون التسليم المفتوحة",
    "checkReservedFailed": "فشل التحقق من الحجوزات",
    "cancelEdit": "إلغاء التعديل",
    "allJournals": "كل اليوميات",
    "openingBalanceAbbr": "رصيد افتتاحي",
    "closingBalanceFull": "الرصيد الختامي",
    "subtotalWord": "المجموع الفرعي",
    "expectedLineTotal": "إجمالي السطر المتوقع",
    "selectRuleToAttach": "(اختر قاعدة للإرفاق)",
    "leaveBySchedule": "أيام الإجازة حسب جدول العمل",
    "viewAttendanceShort": "انقر لعرض / تعديل الحضور",
    "viewLeaveShort": "انقر لعرض / إنشاء / اعتماد الإجازات",
    "attendanceSheet": "كشف الحضور",
    "stepWord": "الخطوة",
    "selectPayslipToPayOption": "— اختر كشف راتب معتمد لم يُدفع بعد —",
    "selectBankBookOption": "— اختر يومية بنك/صندوق —",
    "rootCategoryOption": "(الفئة الجذرية)",
    "standardLabel": "قياسي",
    "fifoLabel": "FIFO — الداخل أولاً خارج أولاً",
    "averageLabel": "متوسط",
    "avcoLabel": "متوسط مرجح (avco)",
    "realtimeValuation": "في الوقت الحقيقي",
    "periodicValuation": "دوري (نهاية الفترة)",
    "selectExactlyTwoLines": "اختر سطرين فقط للتسوية — ألغِ تحديد البعض.",
    "expectedReconcileAmount": "مبلغ التسوية المتوقع:",
    "allCompaniesOption": "(يُعرض لجميع الشركات)",
    "byCompanyOption": "(حسب الشركة)",
    "noTypeAttached": "(لا يوجد نوع مرفق)",
    "allCountriesOption": "(كل الدول)",
    "leaveRequestDoc": "طلب إجازة",
    "allocationWord": "تخصيص",
    "leaveOverview": "نظرة عامة على الإجازات",
    "saveEditPendingNotice": "الحفظ سيعيد الطلب إلى حالة بانتظار الاعتماد.",
    "hoursWord": "ساعات",
    "leaveDocRequiredNotice": "يتطلب نوع الإجازة هذا مستندات داعمة عند التقديم.",
    "deleteLeaveTitle2": "حذف طلب الإجازة",
    "allTypesWord": "كل الأنواع",
    "allLeaveTypesWord": "كل أنواع الإجازات",
    "regularAllocation": "تخصيص عادي (غير متراكم)",
    "deleteAllocationTitle2": "حذف تخصيص الإجازة",
    "leaveAllocationDoc": "تخصيص إجازة",
    "validFrom": "صالح من",
    "allocationQty": "كمية التخصيص",
    "monthlyLabel": "شهري",
    "hourlyLabel": "بالساعة",
    "everyMonth": "شهرياً",
    "everyQuarter": "ربع سنوي",
    "everyYear": "سنوياً",
    "everyWeek": "أسبوعياً",
    "halfYearly": "نصف سنوي",
    "everyTwoWeeks": "كل أسبوعين",
    "employeeListHeading": "قائمة الموظفين",
    "relationLockedNotice": "تعذر تحميل العلاقة الحالية — يبقى الحقل مقفلاً حتى إعادة التحميل.",
    "returnGoodsWord": "المرتجعات",
    "notSelectedWord": "غير محدد",
    "optionalInputLines": "مدخلات تعديل (اختياري)",
    "payslipAttendanceHeading": "حضور كشف الراتب هذا",
    "attendancePeriod": "فترة الحضور",
    "shiftCount": "الورديات",
    "totalWorkHours": "إجمالي ساعات العمل",
    "relatedEntriesHeading": "القيود ذات الصلة",
    "originWord": "الأصل",
    "payrollPaymentDocs": "مستندات دفع الرواتب",
    "reconciledWithThisPayslip": "تمت تسويته مع هذا الكشف",
    "netPayColon": "صافي الراتب:",
    "paidWorkdaysColon": "أيام العمل المدفوعة:",
    "paymentStatusColon": "حالة الدفع:",
    "validatedParen": "معتمد",
    "paidParen": "مدفوع",
    "journalStatusAria": "حالة القيد",
    "paymentStatusAria": "حالة الدفع",
    "payslipStatusAria": "حالة كشف الراتب",
    "quotationStatusAria": "حالة عرض السعر",
    "rfqStatusAria": "حالة طلب عرض السعر",
    "attendanceStatusAria": "حالة حضور اليوم"
  }
}
