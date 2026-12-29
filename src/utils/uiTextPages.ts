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
  erpApiHttpErrorTrialBalance: (p0: string | number, p1: string | number) => string
  erpJavaNotRunningCheck: (p0: string | number, p1: string | number) => string
  erpApiUnreachable: string
  erpApiHttpError: (p0: string | number) => string
  collapseLabel: string
  expandLabel: string
  totalForCode: (p0: string | number) => string
  noAccountBalanceInPeriod: string
  balancedLabel: string
  unbalancedLabel: string
  balanceSheetLabel: string
  balanceSheetReportIdResolveError: (p0: string | number, p1: string | number, p2: string | number) => string
  balanceSheetReportResolveError: string
  erpApiHttpErrorReport: (p0: string | number, p1: string | number) => string
  erpApiHttpErrorComparison: (p0: string | number) => string
  balanceDrillDownLabel: (p0: string | number) => string
  noInvoiceToIssue: string
  invoiceToIssue: string
  allInvoicesIssued: string
  upsellOpportunity: string
  notDelivered: string
  startedLabel: string
  partiallyDelivered: string
  fullyDelivered: string
  payingLabel: string
  partiallyPaidLabel: string
  reversedLabel: string
  orderLinesLoadError: string
  noProductLinesYet: string
  paymentRequestLabel: string
  signatureRequestLabel: string
  deliveryStatusLabel: string
  draftDocumentLabel: string
  openStockPickingDetail: string
  savingLabel: string
  saveChangesLabel: string
  quotationNumberLabel: (p0: string | number) => string
  sendQuotation: string
  quotationSentToCustomer: string
  confirmOrder: string
  salesOrderConfirmed: string
  cannotCreateInvoiceMatched: string
  createInvoiceOrRefundByDifference: string
  cancelQuotation: string
  resetToQuotationHint: string
  orderResetToQuotationSuccess: string
  resetQuotation: string
  quotationResetToDraft: string
  orderDetails: string
  confirmDeleteQuotationForever: (p0: string | number) => string
  confirmCancelQuotation: (p0: string | number) => string
  quotationCancelled: string
  processingLabel: string
  erpApiHttpErrorAtUrl: (p0: string | number, p1: string | number) => string
  erpApiError: string
  quotationDeletedSuccess: (p0: string | number) => string
  deleteQuotationNamed: (p0: string | number) => string
  noQuotationMatchingFilter: string
  deletingLabel: string
  sentRfqLabel: string
  paymentStatusLabel: (p0: string | number) => string
  refundOutstandingLabel: string
  stillToPayLabel: string
  stillToReceiveLabel: string
  invoiceReconciledWithPayment: (p0: string | number, p1: string | number) => string
  invoiceNeedsProductLine: string
  newProductLineNeedsProduct: string
  productLineQuantityPositive: string
  productLineUnitPriceNonNegative: string
  erpApiHttpErrorDetail: (p0: string | number) => string
  journalNotSelected: string
  paymentEntryJournalRestriction: string
  manualEntryJournalRestriction: string
  entryDateNotSelected: string
  entryMinTwoLines: string
  lineAccountNotSelected: (p0: string | number) => string
  lineAmountNegative: (p0: string | number) => string
  lineDebitCreditExclusive: (p0: string | number) => string
  debitCreditImbalance: (p0: string | number, p1: string | number) => string
  postingLabel: string
  saveEntry: string
  relatedPurchaseOrderLabel: string
  relatedOrderLabel: string
  purchaseOrderNumberLabel: string
  salesOrderNumberLabel: string
  goodsReturnEntryLabel: (p0: string | number) => string
  relatedRefundDocumentLabel: string
  relatedReturnDeliveryLabel: string
  relatedReturnReceiptLabel: string
  resizeDocumentNumberColumn: string
  resizeDateColumn: string
  resizeJournalColumn: string
  resizeEntryLinesColumn: string
  resizeTotalAmountColumn: string
  resizeOutstandingColumn: string
  resizePaymentColumn: string
  resizeStatusColumn: string
  debitLineSummary: (p0: string | number, p1: string | number) => string
  creditLineSummary: (p0: string | number, p1: string | number) => string
  resizePaymentDocumentColumn: string
  resizeRefundDocumentColumn: string
  resizeAmountColumn: string
  resizeReconciledWithRefundColumn: string
  openPaymentDocumentDetail: string
  journalNumberLabel: (p0: string | number) => string
  exampleDocumentRefPlaceholder: string
  resizeReconciledWithInvoiceColumn: string
  resizeRelatedOrderNumberColumn: (p0: string | number) => string
  resizeOrderDateColumn: string
  resizeRelatedOrderPartnerColumn: (p0: string | number) => string
  openRfqDetail: string
  openSalesOrderDetail: string
  noRelatedOrder: string
  openRefundDocumentDetail: string
  resizeSlipNumberColumn: string
  resizeSourceSlipColumn: string
  resizeCompletionDateColumn: string
  openReturnSlipDetail: string
  openOriginalInvoiceDetail: string
  resizePayslipColumn: string
  resizeEmployeeColumn: string
  resizePayrollPeriodColumn: string
  resizeNetPayColumn: string
  openPayslipDetail: string
  resizeReconciledWithEntryColumn: string
  resizeAccountColumn: string
  resizeDescriptionColumn: string
  dragResizePartnerColumn: string
  dragResizeDebitColumn: string
  dragResizeCreditColumn: string
  dragResizeReconciledColumn: string
  openJournalEntryContainingLine: string
  vatTaxWithRate: (p0: string | number) => string
  vatTaxLabel: string
  dragResizeProductDescriptionColumn: string
  dragResizeQuantityColumn: string
  dragResizeUnitColumn: string
  dragResizeUnitPriceColumn: string
  dragResizeTaxColumn: string
  dragResizeSubtotalExclTaxColumn: string
  unallocatedDebitBalance: string
  invoiceLineProduct: string
  invoiceLineDescription: string
  invoiceLineQuantity: string
  vendorPriceStandardPriceOnSave: string
  invoiceLineUnitPrice: string
  invoiceLineTax: string
  invoiceHasLinesCannotAddNewLine: string
  addNewProductLine: string
  preTaxAmountEstimated: string
  taxEstimated: string
  totalEstimated: string
  dragResizeDueDateColumn: string
  dragResizeActionsColumn: string
  deleteLine2: (p0: string | number) => string
  balancedTotalDebitEqualsCredit: (p0: string | number) => string
  differenceTotalDebitMinusCredit: (p0: string | number) => string
  journalEntryDetail: string
  unallocatedDebitForVendor: string
  unallocatedCreditForCustomer: string
  returningToDraft: string
  cancelingLabel: string
  deletedCancelledJournalEntry: (p0: string | number) => string
  dragResizeReferenceColumn: string
  journalNumber: (p0: string | number) => string
  deleteJournalEntry: (p0: string | number) => string
  noJournalEntriesMatchFilter: string
  payrollStructureNameRequired: string
  payrollStructureTypeRequired: string
  payrollJournalRequired: string
  ruleLineNameCodeRequired: (p0: string | number) => string
  payrollStructureSaved: string
  itemByValue: (p0: string | number) => string
  itemByOptionId: (p0: string | number) => string
  exampleRegularSalary: string
  notYetSelected: string
  payslipTemplateReport: string
  payPeriod: string
  monthlyPeriod: string
  useWorkdayDetails: string
  ytdCalculation: string
  hideBasicSalaryOnPdf: string
  payrollVersionProperties: string
  readOnlyPreservedOnSave: string
  ruleById: (p0: string | number) => string
  removeFromThisStructure: string
  deleteNewRuleLine: string
  removeRuleFromStructure: string
  saveStructureBeforeAttachingRules: string
  noRulesAttachedToStructure: string
  archivedLabel: string
  inUseLabel: string
  deletedArchivedPayrollStructure: (p0: string | number) => string
  structureTypeById: (p0: string | number) => string
  countryById: (p0: string | number) => string
  journalById: (p0: string | number) => string
  payrollStructureStatus: string
  deletePayrollStructure: (p0: string | number) => string
  noPayrollStructureMatchesSearch: string
  invalidClockInFormat: string
  cannotSaveAttendance: string
  cannotDeleteAttendance: string
  clockInTime: string
  clockOutTime: string
  midShiftBreakHours: string
  confirmDeleteLabel: string
  missingClockInCannotChangeDailyStatus: string
  cannotChangeDailyAttendanceStatus: string
  scheduledLeave: string
  openShift: string
  erpApiHttpErrorConfig: (p0: string | number, p1: string | number, p2: string | number) => string
  erpApiErrorConfig: (p0: string | number) => string
  erpApiHttpErrorAttendancesSearch: (p0: string | number, p1: string | number) => string
  employeeByRecordId: (p0: string | number) => string
  timeWindow: string
  employeeById: (p0: string | number) => string
  attendanceMonth: string
  employeesOnSheet: string
  noActiveEmployees: string
  secondsDuration: (p0: string | number) => string
  minutesSecondsDuration: (p0: string | number, p1: string | number) => string
  backendHttpForPath: (p0: string | number, p1: string | number) => string
  exceptionMessageCheckErpJavaVersion: (p0: string | number, p1: string | number) => string
  cannotReadRunStatus: string
  runIdNotFound: string
  messageBackendRestartedDuringRun: (p0: string | number) => string
  messageStatusReadFailuresStoppedTracking: (p0: string | number, p1: string | number) => string
  cannotStartTestRun: string
  runningLabel: string
  successLabel: string
  failureLabel: string
  finishedAtLabel: (p0: string | number) => string
  passedLabel: string
  notPassedLabel: string
  fullLogLabel: (p0: string | number) => string
  loadingStepCatalog: string
  filteredStepsCount: (p0: string | number, p1: string | number) => string
  runningStep: string
  runStep: (p0: string | number) => string
  stepCatalogEmpty: string
  noStepsMatchSearch: string
  salesReturnInvoiceLabel: string
  purchaseReturnInvoiceLabel: string
  noInvoiceSelectedYet: string
  documentNoRelatedInvoiceAttached: string
  amountStillOwed: (p0: string | number) => string
  amountStillPayable: (p0: string | number) => string
  amountRequiredLabel: string
  partnerTypeLabel: string
  documentStatusLabel: string
  draftNewLabel: string
  noteWillContainPayslipNumber: string
  noteWillContainInvoiceNumber: string
  savePaymentDraft: string
  paymentDocumentById: (p0: string | number) => string
  registerAndPostPayment: string
  postPaymentEntry: string
  deletePaymentEntry: string
  payslipFragment: string
  invoiceFragment: string
  attachedPaymentEntryCancelled: string
  cancelEntry2: string
  entryNoLongerReconciled: (p0: string | number) => string
  deletingLabel2: string
  deleteEntry2: string
  partiallyReconciled: string
  reconciliationRemoved: string
  notReconciled: string
  fromPaymentDate: string
  toPaymentDate: string
  deletePaymentEntryNamed: (p0: string | number) => string
  noMatchingPaymentEntries: string
  categoryNameRequired: string
  categorySaved: string
  categoryIdLabel: (p0: string | number) => string
  categoryExample: string
  parentCategoryIdLabel: (p0: string | number) => string
  noMatchingCategories: string
  invoiceIdLabel: (p0: string | number) => string
  payslipIdLabel: (p0: string | number) => string
  selectOneDebitOneCredit: string
  linesMustShareReceivablePayableAccount: string
  linesMustSharePartner: string
  cannotReconcileSameEntryLines: string
  paymentResidualExceedsInvoiceResidual: (p0: string | number, p1: string | number) => string
  reconciledAmountBetweenEntries: (p0: string | number, p1: string | number, p2: string | number) => string
  selectLine: string
  selectEntryLine: (p0: string | number) => string
  noOpenReceivablePayableLines: string
  showingFirstLines: (p0: string | number) => string
  andLabel: string
  reconcilingLabel: string
  salesInvoiceFragment: string
  purchaseInvoiceFragment: string
  searchByInvoiceNumberOrPartner: (p0: string | number) => string
  invoiceNumberExample: string
  billNumberExample: string
  invoiceStatusLabel: (p0: string | number) => string
  noMatchingInvoices: (p0: string | number) => string
  profitAndLossReport: string
  profitLossReportResolveFailed: (p0: string | number, p1: string | number, p2: string | number) => string
  workScheduleNameRequired: string
  workHoursLineLabel: (p0: string | number) => string
  specificDateRequiredForDailySchedule: (p0: string | number) => string
  weekdayRequired: (p0: string | number) => string
  durationHoursMustBePositive: (p0: string | number) => string
  endTimeMustBeAfterStartTime: (p0: string | number) => string
  workScheduleSaved: string
  companyIdLabel: (p0: string | number) => string
  hoursPerWeek2: string
  autoCalculatedFromWorkHourLinesFixed: string
  averageHoursPerDay: string
  autoCalculatedFromWorkHourLines: string
  daysPerWeek2: string
  requiredFullTimeHours: string
  calendarIdLabel: (p0: string | number) => string
  planIdLabel: (p0: string | number) => string
  employeesUsingScheduleLabel: string
  workResourceCountLabel: string
  relatedHolidayCountLabel: string
  weekdayLabel: string
  typeIdLabel: (p0: string | number) => string
  averageHoursPerDaySuffix: (p0: string | number) => string
  workingHoursLabel: string
  workScheduleDeleted: (p0: string | number) => string
  scheduleCompanyIdLabel: (p0: string | number) => string
  workScheduleStatus: string
  deleteWorkScheduleNamed: (p0: string | number) => string
  noMatchingWorkSchedules: string
  employeeTypeNameRequired: string
  employeeTypeSaved: string
  employeeTypeSaveFailed: string
  allCompaniesLabel: string
  autoPostLabel: string
  employeesOfTypeCountLabel: string
  employeeTypeCountHint: string
  employeesOfTypeLabel: string
  countryCodeLabel: string
  employeeExample: string
  employeeTypeCountryIdLabel: (p0: string | number) => string
  employeeTypeCompanyIdLabel: (p0: string | number) => string
  noMatchingEmployeeTypes: string
  timeTypeNameRequired: string
  timeTypeCodeRequired: string
  payRateMustBeNonNegative: string
  maxNegativeDaysHoursMustBeNonNegative: string
  timeTypeSaved: string
  timeTypeGroupIdLabel: (p0: string | number) => string
  countryIdLabel: (p0: string | number) => string
  displayCodeLabel: string
  timeTypeCodeExample: string
  sequenceLabel: string
  selectableInWorkScheduleLabel: string
  selectableWhenCreatingLeaveLabel: string
  allocationCountLabel: string
  groupLeaveDaysLabel: string
  maximumLeaveDaysLabel: string
  leaveDaysTakenLabel: string
  remainingLeaveDaysLabel: string
  isOvertimeHoursLabel: string
  payRatePercentLabel: string
  payRateHint: string
  showHoursOnPayslipLabel: string
  roundDaysLabel: string
  optionalSalaryGroupLabel: string
  externalExportCodeLabel: string
  manualExportCodeLabel: string
  timeTypeDescriptionHint: string
  leaveRequestApprovalLabel: string
  allocationRequestLabel: string
  allowEmployeeRequestLabel: string
  allocationApprovalLabel: string
  allowNegativeBeyondAllocationLabel: string
  maxNegativeHoursLabel: string
  maxNegativeDaysLabel: string
  calculateDaysByLabel: string
  includeHolidaysInDurationLabel: string
  hideOnDashboardLabel: string
  requiresSupportingDocumentLabel: string
  countedOnAccrualLabel: string
  allowOverlappingLeaveLabel: string
  showLeaveOnCalendarLabel: string
  timeTypeDeleted: (p0: string | number) => string
  timeTypeStatus: string
  deleteTimeTypeNamed: (p0: string | number) => string
  noMatchingTimeTypes: string
  timeOffsSearchApiFailed: (p0: string | number, p1: string | number) => string
  leaveEmployeeIdLabel: (p0: string | number) => string
  erpJavaNotRunningTimeOffsError: (p0: string | number, p1: string | number) => string
  leaveWorkEntryTypeLabel: (p0: string | number) => string
  leaveMonthLabel: string
  hourlySpecificLabel: string
  morningLabel: string
  afternoonLabel: string
  leaveRequestStatusLabel: string
  leaveBalanceSummary: (p0: string | number, p1: string | number, p2: string | number, p3: string | number) => string
  leaveTypeNotSelectedError: string
  leaveStartEndDateMissingError: string
  leaveEndDateFromStartError: string
  halfDayLeaveSingleDayError: string
  hourlyLeaveHoursPositiveError: string
  byHourLabel: string
  twoStepApprovalManagerHrLabel: string
  managerApprovalLabel: string
  hrApprovalLabel: string
  noApprovalNeededLabel: string
  approveLabel: string
  approveLeaveRequestLeaveIdLabel: (p0: string | number, p1: string | number) => string
  returnLeaveRequestToPendingLeaveIdLabel: (p0: string | number) => string
  rejectLeaveRequestLeaveIdLabel: (p0: string | number) => string
  cancelLeaveRequestLeaveIdLabel: (p0: string | number) => string
  editLeaveRequestLeaveIdLabel: (p0: string | number) => string
  deleteLeaveRequestLeaveIdLabel: (p0: string | number) => string
  leaveRequestsTodayLabel: string
  approvedTodayLabel: string
  todayApprovedDaysLabel: (p0: string | number) => string
  createNewLeaveRequestLabel: string
  editLeaveRequestLabel: string
  leaveTypeRequiredLabel: string
  leaveTypeWetLabel: (p0: string | number) => string
  reasonOptionalLabel: string
  fromDateRequiredLabel: string
  toDateRequiredLabel: string
  leaveHoursRequiredLabel: string
  createLeaveRequestLabel: string
  employeeNotSelectedError: string
  leaveDateRangeNotSelectedError: string
  leaveEndDateAfterStartError: string
  morningAfternoonSingleDayError: string
  leaveHoursPositiveError: string
  leaveRequestSavedPendingMessage: string
  leaveRequestApprovedMessage: string
  leaveRequestRejectedMessage: string
  leaveRequestCancelledMessage: string
  leaveRequestReturnedToPendingMessage: string
  createNewLeaveDayLabel: string
  cancelRequestLabel: string
  noDescriptionLabel: string
  approvalTypeLabel: string
  leaveHoursLabel: string
  computedDurationLabel: string
  leaveDurationDaysHoursLabel: (p0: string | number, p1: string | number) => string
  cancelledLabel: string
  erpJavaNotRunningSearchError: (p0: string | number, p1: string | number) => string
  recordLeaveDaysLabel: (p0: string | number) => string
  recordWorkEntryTypeLabel: (p0: string | number) => string
  approveRecordLeaveRequestLabel: (p0: string | number, p1: string | number) => string
  rejectRecordLeaveRequestLabel: (p0: string | number) => string
  noLeaveRequestsMatchMessage: string
  allocationStatusLabel: string
  allocationDaysValueLabel: (p0: string | number) => string
  allocationQuantityHoursLabel: string
  allocationQuantityDaysLabel: string
  erpJavaNotRunningAllocationError: (p0: string | number, p1: string | number) => string
  allocationTypeNotSelectedError: string
  allocationEffectiveStartNotSelectedError: string
  allocationEffectiveEndAfterStartError: string
  allocationHoursPositiveError: string
  allocationDaysPositiveError: string
  allocationSavedMessage: string
  allocationRejectedMessage: string
  allocationStep1ApprovedMessage: string
  allocationApprovedMessage: string
  approvalLabel: string
  validationLabel: string
  createNewLeaveAllocationLabel: string
  annualLeaveExamplePlaceholder: string
  allocationApprovalTypeLabel: string
  departmentByIdLabel: (p0: string | number) => string
  effectiveStartDateLabel: string
  effectiveEndDateUnlimitedLabel: string
  maxAllocatedQuantityLabel: string
  usedLabel: string
  savedAllocationQuantityLabel: string
  reasonLabel: string
  employeeByIdLabel: (p0: string | number) => string
  erpJavaNotRunningAllocationSearchError: (p0: string | number, p1: string | number) => string
  unlimitedLabel: string
  approveAllocationRecordLabel: (p0: string | number, p1: string | number) => string
  rejectAllocationRecordLabel: (p0: string | number) => string
  noAllocationsMatchMessage: string
  singleMaritalStatusLabel: string
  marriedMaritalStatusLabel: string
  divorcedMaritalStatusLabel: string
  widowedMaritalStatusLabel: string
  checkedInLabel: string
  checkedOutLabel: string
  employeeFullNameRequiredError: string
  invalidSalaryError: string
  invalidHourlySalaryError: string
  createEmployeeFailedMessage: string
  employeeUpdatedMessage: (p0: string | number, p1: string | number) => string
  partnerByIdLabel: (p0: string | number) => string
  workPhoneLabel: string
  jobByIdLabel: (p0: string | number) => string
  workLocationLabel: string
  hrResponsibleLabel: string
  attendanceManagerLabel: string
  leaveManagerLabel: string
  workContactAddressLabel: string
  salaryLabel: string
  hourlyWageLabel: string
  workStartDateLabel: string
  contractStartDateLabel: string
  contractEndDateOptionalLabel: string
  primarySalaryBankAccountLabel: string
  salaryStructureTypeLabel: string
  attendanceBasedSalaryLabel: string
  inContractLabel: string
  fullNameRequiredError: string
  activeEmployeeLabel: string
  dateOfBirthLabel: string
  maritalStatusLabel: string
  numberOfChildrenLabel: string
  personalIdentificationNumberLabel: string
  passportNumberLabel: string
  placeOfBirthLabel: string
  countryCodeLabel2: string
  drivingLicenseLabel: string
  certificateLabel: string
  emergencyPhoneLabel: string
  privateCountryLabel: string
  privateAddressStreetLabel: string
  privateAddressCityLabel: string
  privateAddressPostalCodeLabel: string
  currentAttendanceStatusLabel: string
  currentLeaveStatusLabel: string
  latestCheckInLabel: string
  latestCheckOutLabel: string
  lastAttendanceWorkedHoursLabel: string
  lastAttendanceWorkedHoursValue: (p0: string | number) => string
  leaveAllocationRemainingLabel: string
  leaveAllocationsLabel: string
  totalHolidaysLabel: string
  employeeWorkingLabel: string
  employeeSuspendedLabel: string
  employeeDeletedArchivedMessage: (p0: string | number) => string
  departmentHashLabel: (p0: string | number) => string
  employeeStatusLabel: string
  deleteEmployeeLabel: (p0: string | number) => string
  noEmployeesMatchSearchMessage: string
  salaryRuleGroupNameRequiredMessage: string
  salaryRuleGroupCodeRequiredMessage: string
  premiumAmountPercentNonNegativeMessage: string
  salaryRuleGroupSavedMessage: string
  noParentRootGroupLabel: string
  descriptionNoteLabel: string
  notUsedOnTimelineLabel: string
  premiumPayValidGroupLabel: string
  premiumAmountPerHourLabel: string
  premiumAmountPerDayLabel: string
  hourlyRatePercentLabel: string
  salaryRuleGroupRuleCountLabel: string
  salaryRuleCountReadOnlyLabel: string
  subcategoryLabel: string
  salaryRuleGroupDeletedArchivedMessage: (p0: string | number) => string
  salaryRuleGroupExamplePlaceholder: string
  parentGroupHashLabel: (p0: string | number) => string
  countryHashLabel: (p0: string | number) => string
  salaryRuleGroupStatusLabel: string
  deleteSalaryRuleGroupLabel: (p0: string | number) => string
  noSalaryRuleGroupsMatchSearchMessage: string
  erpApiHttpErrorAtUrlMessage: (p0: string | number, p1: string | number, p2: string | number) => string
  executedQuantityInvalidMessage: (p0: string | number) => string
  executedQuantityExceedsRequestedMessage: (p0: string | number) => string
  trackedProductEnterSerialLotMessage: (p0: string | number, p1: string | number, p2: string | number) => string
  pickingConfirmedBackorderCreatedMessage: (p0: string | number) => string
  pickingConfirmedMessage: string
  pickingCancelledMessage: string
  moveReservedQuantityLabel: (p0: string | number, p1: string | number, p2: string | number) => string
  reservationCheckedStillShortMessage: (p0: string | number) => string
  reservationCheckedFullyReservedMessage: string
  returnQuantityRangeMessage: (p0: string | number, p1: string | number) => string
  returnPickingNeedsLineMessage: string
  returnPickingCreatedMessage: string
  purchaseOrderLabel: string
  salesOrderLabel: string
  openOrderDetailsLabel: (p0: string | number) => string
  originalPickingReturnedLabel: string
  originalPickingBackorderLabel: string
  moveReservedLabel: (p0: string | number, p1: string | number, p2: string | number) => string
  enterLotNumberPlaceholder: string
  pickingNoMoveLinesMessage: string
  deliveryDoneDefaultsToReservedMessage: string
  pickingTypeLabel: string
  returnOfOriginalPickingLabel: string
  regularOrBackorderPickingLabel: string
  returnPickingLabel: string
  backorderPickingLabel: string
  checkReservationLabel: string
  confirmReturnPickingAnywayLabel: string
  createReturnPickingLabel: string
  reservationCheckedOpenPickingsCountMessage: (p0: string | number) => string
  reservationCheckedOpenPickingsMessage: string
  pickingLineProductQuantityMessage: string
  selectSourceDestinationWarehousesMessage: string
  sourceDestinationWarehousesDifferentMessage: string
  createInternalTransferPickingLabel: string
  createManualPickingNotViaOrderMessage: (p0: string | number) => string
  createManualPickingLabel: string
  searchByPickingOrPartnerPlaceholder: (p0: string | number) => string
  warehouseInExamplePlaceholder: string
  warehouseOutExamplePlaceholder: string
  expectedDateFromLabel: string
  expectedDateToLabel: string
  openOriginDetailsLabel: (p0: string | number) => string
  pickingStatusLabel: (p0: string | number) => string
  noPickingMatchesFilterMessage: (p0: string | number) => string
  createManualPickingWithLabelMessage: (p0: string | number) => string
  partnerOptionalLabel: (p0: string | number) => string
  creatingLabel: string
  createPickingLabel: string
  selectEmployeeMessage: string
  payPeriodRequiredMessage: string
  payPeriodStartBeforeEndMessage: string
  inputLinesValidAmountMessage: string
  inputLinePositiveIntegerIdMessage: string
  inputCodeLabel: string
  inputNameLabel: string
  reconciledPaymentWithPayslipMessage: (p0: string | number, p1: string | number) => string
  erpApiPayslipReadRestartMessage: (p0: string | number) => string
  erpApiPayslipLifecycleRestartMessage: (p0: string | number) => string
  payslipOperationFailedMessage: string
  payslipTitleLabel: (p0: string | number, p1: string | number, p2: string | number) => string
  paidLabel: string
  notPaidLabel: string
  jobTitleLabel: string
  accountingDateLabel: string
  paidDateLabel: string
  paymentStatusLabel2: string
  salaryToPayLabel: string
  salaryJournalLabel: string
  journalEntryLabel: string
  salaryVersionLabel: string
  payRunLabel: string
  currencyLabel: string
  totalWorkdaysLabel: string
  totalWorkHoursLabel: string
  viewPayslipAttendanceLabel: string
  sumWorkedHoursLabel: (p0: string | number) => string
  remainingSuffix: string
  cancelPayslipLabel: string
  deletePayslipLabel: string
  paidDateDiscardedMessage: string
  erpApiPayslipsSearchRestartMessage: (p0: string | number, p1: string | number) => string
  paidSalaryForPayslipsMessage: (p0: string | number) => string
  selectPayslipLabel: string
  payslipRefLabel: (p0: string | number) => string
  noPayslipsMatchSearch: string
  referenceLabel: string
  payingSalaryLabel: string
  confirmSalaryPaymentLabel: string
  departmentNameRequired: string
  departmentSavedMessage: string
  rootDepartmentLabel: string
  emptyParentDepartmentHint: string
  employeeCountLabel: string
  employeeCountHint: string
  membersLabel: string
  childDepartmentsLabel: string
  planCountLabel: string
  departmentActivityPlansHint: string
  departmentDeletedMessage: (p0: string | number) => string
  departmentNameExample: string
  parentDepartmentRefLabel: (p0: string | number) => string
  managerEmployeeRefLabel: (p0: string | number) => string
  departmentCompanyRefLabel: (p0: string | number) => string
  departmentStatusLabel: string
  deleteDepartmentLabel: (p0: string | number) => string
  noDepartmentsMatchSearch: string
  salaryRuleNameRequired: string
  salaryRuleCodeRequired: string
  salaryRuleStructureNotLoadedMessage: string
  salaryRuleStructureRequired: string
  pythonConditionRequired: string
  percentageBaseRequired: string
  salaryPercentageMustBeNumber: string
  fixedAmountMustBeNumber: string
  payrollPythonCodeRequired: string
  quantityRequiredForComputation: string
  inputSectionRequired: string
  salaryRuleSavedMessage: string
  basedOnConditionLabel: string
  computationMethodLabel: string
  partnerCompanyPayableLabel: string
  salaryRuleSectionLabel: string
  noInputSectionsHint: string
  defaultSelectionLabel: string
  computedFieldReadonlyHint: string
  showOnPayslipLabel: string
  showInPdfAdditionalInfoLabel: string
  titleOnlyLabel: string
  boldLabel: string
  italicLabel: string
  underlineLabel: string
  indentedLabel: string
  spaceAboveLabel: string
  hideAmountLabel: string
  debitAccountLabel: string
  noneLabel: string
  creditAccountLabel: string
  debitLineVatTagLabel: string
  creditLineVatTagLabel: string
  splitOnNamesLabel: string
  excludedFromNetLabel: string
  employeeOnJournalLineLabel: string
  analyticAllocationPageHint: string
  salaryCategoriesLabel: string
  employerCostLabel: string
  analyticAllocationDialogHint: string
  addNewSalaryRuleLabel: string
  attachDetachStructureHint: string
  salaryRuleDeletedMessage: (p0: string | number) => string
  salaryRuleNameExample: string
  salaryStructureRefLabel: (p0: string | number) => string
  salaryCategoryRefLabel: (p0: string | number) => string
  partnerRefLabel: (p0: string | number) => string
  countryRefLabel: (p0: string | number) => string
  salaryRuleStatusLabel: string
  deleteSalaryRuleLabel: (p0: string | number) => string
  noSalaryRulesMatchSearch: string
  openCreateProductFormLabel: string
  productNameRequired: string
  invalidSalePriceMessage: string
  invalidCostPriceMessage: string
  createProductLabel: (p0: string | number) => string
  productSavedMessage: string
  taxRefLabel: (p0: string | number) => string
  barcodeLabel: string
  displayedFromDataHint: string
  uomRefLabel: (p0: string | number) => string
  costPriceLabel: string
  canBeSoldLabel: string
  canBePurchasedLabel: string
  notTrackedLabel: string
  byLotLabel: string
  bySerialNumberLabel: string
  lotValuationLabel: string
  forecastQuantityLabel: string
  incomingLabel: string
  outgoingLabel: string
  productDetailsLabel: string
  inventoryLabel: string
  switchTabLabel: (p0: string | number) => string
  openProductListLabel: string
  searchForKeywordLabel: (p0: string | number) => string
  productDeletedMessage: (p0: string | number) => string
  archiveProductLabel: (p0: string | number) => string
  showArchivedProductsLabel: string
  hideArchivedProductsLabel: string
  productCategoryRefLabel: (p0: string | number) => string
  productStatusLabel: string
  deleteProductLabel: (p0: string | number) => string
  noProductsMatchSearch: string
  fromDateBeforeToDateMessage: string
  erpGeneralLedgerHttpErrorMessage: (p0: string | number, p1: string | number) => string
  generalLedgerLabel: string
  openingBalanceLabel: string
  noJournalEntriesInPeriod: string
  generalLedgerTotalLabel: string
  journalNameRequired: string
  journalCodeRequired: string
  invalidSequenceNumberMessage: string
  journalSavedMessage: string
  noDefaultAccountLabel: string
  separateRefundSequenceLabel: string
  separatePaymentSequenceLabel: string
  journalDeletedMessage: (p0: string | number) => string
  journalNameExample: string
  journalAccountRefLabel: (p0: string | number) => string
  journalStatusLabel: string
  deleteJournalLabel: (p0: string | number) => string
  noJournalsMatchSearch: string
  accountCodeRequired: string
  accountNameRequired: string
  accountSavedMessage: string
  allowReconcileLabel: string
  deferredAccountLabel: string
  deletedAccountArchivedMsg: (p0: string | number) => string
  accountCodeExample: string
  accountStatusLabel: string
  deleteAccountLabel: (p0: string | number) => string
  noAccountsMatchSearch: string
  taxNameRequired: string
  taxValueInvalid: string
  taxSaved: string
  taxGroupLabel: (p0: string | number) => string
  taxValueLabel: string
  taxPercentHint: string
  taxGroupByIdLabel: (p0: string | number) => string
  notSetKeepAllocationHint: string
  priceIncludesTaxLabel: string
  deletedTaxArchivedMsg: (p0: string | number) => string
  taxGroupRefLabel: (p0: string | number) => string
  taxStatusLabel: string
  deleteTaxLabel: (p0: string | number) => string
  noTaxesMatchSearch: string
  currencyCodeRequired: string
  currencyCodeMaxLength: string
  currencySymbolRequired: string
  roundingInvalid: string
  numericIsoCodeInvalid: string
  currencySaved: string
  currencyCodeIsoLabel: string
  currencyCodeMaxHint: string
  roundingLabel: string
  roundingEmptyDefaultHint: string
  autoCalculatedFromRounding: string
  currencyUnitTextLabel: string
  minorCurrencyUnitLabel: string
  numericIsoCodeLabel: string
  beforeAmountLabel: string
  afterAmountLabel: string
  deletedCurrencyArchivedMsg: (p0: string | number) => string
  currencyStatusLabel: string
  deleteCurrencyLabel: (p0: string | number) => string
  noCurrenciesMatchSearch: string
  jobPositionNameRequired: string
  companyRequired: string
  hiringTargetNonNegative: string
  jobPositionSaved: string
  jobPositionExample: string
  recruiterLabel: string
  hiringTargetEmployeesLabel: string
  jobDescriptionLabel: string
  keepRawHtmlHint: string
  requirementsLabel: string
  currentEmployeesCountHint: string
  expectedTotalLabel: string
  expectedTotalFormulaHint: string
  companyCountryCodeLabel: string
  employeesInPositionLabel: string
  expectedSkillsLabel: string
  jobSkillLinesReadOnlyHint: string
  deletedJobPositionArchivedMsg: (p0: string | number) => string
  departmentRefLabel: (p0: string | number) => string
  employeeTypeRefLabel: (p0: string | number) => string
  jobPositionStatusLabel: string
  deleteJobPositionLabel: (p0: string | number) => string
  noJobPositionsMatchSearch: string
  nothingToPayLabel: string
  awaitingBillLabel: string
  fullyPaidLabel: string
  goodsNotReceivedLabel: string
  partiallyReceivedLabel: string
  fullyReceivedLabel: string
  approvalDateLabel: string
  receiptStatusLabel: string
  requestForQuotationRefLabel: (p0: string | number) => string
  sendRfqLabel: string
  rfqSentToVendorMsg: string
  requestApprovalLabel: string
  purchaseApprovalRequestedMsg: string
  approveOrderLabel: string
  purchaseOrderApprovedConfirmedMsg: string
  purchaseOrderConfirmedMsg: string
  cannotCreatePurchaseBillMsg: string
  createPurchaseBillForDifference: string
  cancelRfqLabel: string
  backToRfqHint: string
  backToRfqMsg: string
  resetToDraftLabel: string
  rfqResetToDraftMsg: string
  confirmDeleteRfqPermanently: (p0: string | number) => string
  confirmCancelRfq: (p0: string | number) => string
  rfqCancelledMsg: string
  deletedCancelledRfqMsg: (p0: string | number) => string
  draftRfqLabel: string
  deleteRfqByNameLabel: (p0: string | number) => string
  noRfqsMatchFilter: string
  hoursMinutesDuration: (p0: string | number, p1: string | number) => string
  hoursDuration: (p0: string | number) => string
  minutesDuration: (p0: string | number) => string
  sundayLabel: string
  mondayLabel: string
  tuesdayLabel: string
  wednesdayLabel: string
  thursdayLabel: string
  fridayLabel: string
  saturdayLabel: string
  httpErrorAtUrl: (p0: string | number, p1: string | number) => string
  hrLeaveApproverLabel: string
  managerLeaveApproverLabel: string
  hrAndManagerTwoLevelApproval: string
  leaveDaysLabel: (p0: string | number) => string
  remainingLeaveDaysLabel2: (p0: string | number) => string
  warehouseReceiptLowerLabel: string
  deliveryLabel: string
  deliverySlipLabel: string
  internalTransferLabel: string
  warehouseFlowLabel: string
  internalTransferSlipLabel: string
  keepPartialLabel: string
  alwaysPresentLabel: string
  inputValueLabel: string
  domainLabel2: string
  pythonExpressionLabel: string
  pythonCodeLabel2: string
  alwaysVisibleLabel: string
  neverVisibleLabel: string
  ifResultNotZeroLabel: string
  availableVariablesHint: string
  conditionAndPayrollOutputHint: string
  payrollOutputFormulaHint: string
  accountDetailsTitle: string
  payrollStructureDetailsTitle: string
  categoryDetailsTitle: string
  workingScheduleDetailsTitle: string
  employeeTypeDetailsTitle: string
  workEntryTypeDetailsTitle: string
  leaveDetailsTitle: string
  allocationDetailsTitle: string
  employeeDetailsTitle: string
  salaryRuleGroupDetailsTitle: string
  departmentDetailsTitle: string
  salaryRuleDetailsTitle: string
  editSalaryRuleTitle: string
  journalDetailsTitle: string
  taxDetailsTitle: string
  currencyDetailsTitle: string
  jobPositionDetailsTitle: string
  newPayrollStructureNote: (p0: string | number) => string
  newProductCategoryNote: (p0: string | number) => string
  newWorkingScheduleNote: (p0: string | number) => string
  newWorkEntryTypeNote: (p0: string | number) => string
  newEmployeeNote: (p0: string | number) => string
  newProductNote: (p0: string | number) => string
  newJournalNote: (p0: string | number) => string
  newAccountNote: (p0: string | number) => string
  newTaxNote: (p0: string | number) => string
  newCurrencyNote: (p0: string | number) => string
  deleteJournalEntryPrefix: string
  deletePayrollStructurePrefix: string
  deleteWorkingSchedulePrefix: string
  deleteWorkEntryTypePrefix: string
  deleteLeaveRequestPrefix: string
  deleteAllocationPrefix: string
  deleteEmployeePrefix: string
  deleteSalaryRuleGroupPrefix: string
  deleteDepartmentPrefix: string
  deleteSalaryRulePrefix: string
  deleteProductPrefix: string
  deleteJournalPrefix: string
  deleteAccountPrefix: string
  deleteTaxPrefix: string
  deleteCurrencyPrefix: string
  deleteJobPositionPrefix: string
  deleteRfqCancelledPrefix: string
  cancelJournalEntryPrefix: string
  resetJournalEntryPrefix: string
  resetJournalEntrySuffix: string
  archivePayrollStructureNote: string
  archiveWorkingScheduleNote: string
  archiveWorkEntryTypeNote: string
  archiveEmployeeNote: string
  archiveSalaryRuleGroupNote: string
  archiveDepartmentNote: string
  archiveSalaryRuleNote: string
  archiveProductNote: string
  archiveJournalNote: string
  archiveAccountNote: string
  archiveTaxNote: string
  archiveCurrencyNote: string
  archiveJobPositionNote: string
  accountSystemHeading: string
  taxSystemHeading: string
  currencySystemHeading: string
  rfqHeading: string
  previousPeriodParen: (p0: string | number) => string
  thisQuotationName: string
  thisRfqName: string
  quotationDeleteDraftCancelledOnlyNote: string
  rfqDeleteCancelledOnlyNote: string
  journalEntryDeleteListNote: string
  journalLinesSaveNote: string
  journalCreateSaveFirstNote: string
  reconciledPaymentEntryEditNote: string
  draftInvoiceLinesEditNote: string
  journalResetToDraftNote: string
  postedInvoiceResetToDraftNote: string
  journalCancelNote: string
  journalDeleteNote: string
  allocatedAmountLabel: (p0: string | number) => string
  noJournalEntryYetNote: string
  unreconciledPaymentAlert: (p0: string | number, p1: string | number) => string
  partlyReconciledPaymentAlert: (p0: string | number, p1: string | number, p2: string | number) => string
  cancelledDocumentCannotPost: string
  deletePaymentDocSideEffects: string
  oneLineSelectedNote: string
  reconcileMinResidualNote: string
  reconcileBetweenWord: string
  reconcileCreatedNote: string
  attendanceDayTitle: (p0: string | number, p1: string | number) => string
  normalWorkHoursValue: (p0: string | number) => string
  overtimeHoursValue: (p0: string | number) => string
  scheduledLeaveHoursValue: (p0: string | number) => string
  showingAttendanceOfPrefix: string
  forPayslipFragment: string
  payslipPeriodRangeLabel: (p0: string | number, p1: string | number) => string
  lockedPayslipAttendanceNote: string
  monthlyTotalLabel: (p0: string | number) => string
  jobStartedDurationLine: (p0: string | number, p1: string | number) => string
  gateCheckLine: (p0: string | number, p1: string | number) => string
  testRunIntroNote: string
  runStatusLoadFailed: (p0: string | number) => string
  coreRunDescription: string
  coreRunningLabel: (p0: string | number) => string
  extensionRunDescription: string
  stepRunDetailsHeading: (p0: string | number, p1: string | number) => string
  lineFallbackLabel: string
  serialNumberWord: string
  lotNumberWord: string
  trackedLotSerialNote: string
  shortagesPrefix: string
  reservationShortageSuffix: string
  doneQtyEmptyNote: string
  pickingAutoCreatedNote: string
  confirmPickingPrefix: (p0: string | number) => string
  cancelPickingPrefix: (p0: string | number) => string
  createReturnForPickingPrefix: (p0: string | number) => string
  pickingStockUpdateSuffix: string
  pickingCancelledSuffix: string
  returnQtyNotExceedSuffix: string
  internalTransferNeedsTwoWarehousesNote: (p0: string | number) => string
  payslipCreateAutoComputeNote: string
  noInputLinesNote: string
  payslipAttendanceLoadFailedNote: string
  noAttendanceShiftsInPeriodNote: string
  noPayslipJournalEntryNote: string
  payslipJournalEntryLoadFailed: (p0: string | number) => string
  paidInFullLabel: string
  payslipComputeDialogNote: string
  payslipValidateDialogNote: string
  payslipDraftDialogNote: string
  payslipCancelDialogNote: string
  irreversibleActionNote: string
  relatedPaymentsDeletedWithLabel: (p0: string | number, p1: string | number) => string
  paySelectedPayslipsLabel: (p0: string | number) => string
  loadedPayslipsTotalLabel: (p0: string | number) => string
  payForPayslipsTitle: (p0: string | number) => string
  leaveEditOnlyPendingNote: string
  approvedLeaveCannotDeleteNote: string
  fromWord: string
  toWord: string
  approvedLeaveOfEmployee: (p0: string | number) => string
  rejectedLeaveOfEmployee: (p0: string | number) => string
  allocationEditBlockedNote: string
  allocationDeleteOnlyPendingNote: string
  approvedAllocationOfEmployee: (p0: string | number) => string
  rejectedAllocationOfEmployee: (p0: string | number) => string
  daysWord: string
  currentAttendanceLabel: (p0: string | number) => string
  employeePersonalInfoCreateNote: string
  employeeAttendanceTabCreateNote: string
  workingScheduleAttendanceLinesNote: string
  workingScheduleLinesLoadFailedNote: string
  attendanceLinesTotalLabel: (p0: string | number, p1: string | number) => string
  workEntryTypePayrollImpactNote: string
  salaryRuleGroupsLoadFailedNote: string
  workEntryTypeConfigNote: string
  payrollStructureSaveFirstNote: string
  payrollStructureRulesLoadFailedNote: string
  payrollStructureRulesTableNote: string
  applyRuleChangesToTableNote: string
  ruleGroupsTagsLoadFailedNote: string
  viewProductActivity: (p0: string | number) => string
  saveProductChangesActivity: (p0: string | number) => string
  openProductActivity: (p0: string | number) => string
  currentTaxStringLabel: (p0: string | number) => string
  groupTaxNote: string
  deletePayslipPermanentlyLabel: (p0: string | number) => string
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
    "attendanceStatusAria": "Trạng thái chấm công trong ngày",
    "erpApiHttpErrorTrialBalance": (p0, p1) => `ERP API trả về HTTP ${p0} tại ${p1}/acc/trial-balance`,
    "erpJavaNotRunningCheck": (p0, p1) => `${p0}. Kiểm tra ERP Java đã chạy tại ${p1} chưa.`,
    "erpApiUnreachable": "Không gọi được ERP API",
    "erpApiHttpError": (p0) => `ERP API trả về HTTP ${p0}`,
    "collapseLabel": "Thu gọn",
    "expandLabel": "Mở rộng",
    "totalForCode": (p0) => `Tổng ${p0}`,
    "noAccountBalanceInPeriod": "Không có tài khoản nào có số dư/phát sinh trong kỳ đã chọn.",
    "balancedLabel": "Cân bằng",
    "unbalancedLabel": "Chưa cân bằng",
    "balanceSheetLabel": "Bảng cân đối kế toán",
    "balanceSheetReportIdResolveError": (p0, p1, p2) => `Không resolve được reportId của Bảng cân đối kế toán theo xmlid '${p0}' (HTTP ${p1} tại ${p2}/acc/report/resolve)`,
    "balanceSheetReportResolveError": "Không resolve được báo cáo bảng cân đối nào từ ERP",
    "erpApiHttpErrorReport": (p0, p1) => `ERP API trả về HTTP ${p0} tại ${p1}/acc/report`,
    "erpApiHttpErrorComparison": (p0) => `ERP API trả về HTTP ${p0}`,
    "balanceDrillDownLabel": (p0) => `— Số dư: ${p0}`,
    "noInvoiceToIssue": "Không có hóa đơn cần xuất",
    "invoiceToIssue": "Cần xuất hoá đơn",
    "allInvoicesIssued": "Đã xuất hoá đơn hết",
    "upsellOpportunity": "Cơ hội bán thêm",
    "notDelivered": "Chưa giao",
    "startedLabel": "Đã bắt đầu",
    "partiallyDelivered": "Đã giao một phần",
    "fullyDelivered": "Đã giao hết",
    "payingLabel": "Đang thanh toán",
    "partiallyPaidLabel": "Thanh toán một phần",
    "reversedLabel": "Đã đảo chiều",
    "orderLinesLoadError": "Không tải được dòng hàng từ ERP — hãy restart JVM của BE (bản cập nhật) rồi tải lại trang này.",
    "noProductLinesYet": "Chưa có dòng sản phẩm nào.",
    "paymentRequestLabel": "Yêu cầu thanh toán",
    "signatureRequestLabel": "Yêu cầu chữ ký",
    "deliveryStatusLabel": "Trạng thái giao hàng",
    "draftDocumentLabel": "(Chứng từ nháp)",
    "openStockPickingDetail": "Mở chi tiết phiếu kho này",
    "savingLabel": "Đang lưu…",
    "saveChangesLabel": "Lưu thay đổi",
    "quotationNumberLabel": (p0) => `Báo giá #${p0}`,
    "sendQuotation": "Gửi báo giá",
    "quotationSentToCustomer": "Đã gửi báo giá cho khách hàng.",
    "confirmOrder": "Xác nhận đơn hàng",
    "salesOrderConfirmed": "Đã xác nhận đơn bán hàng.",
    "cannotCreateInvoiceMatched": "Chưa lập được hoá đơn: mọi dòng đã khớp số dư theo mốc chính sách hoá đơn của sản phẩm (theo số đặt hoặc đã giao) — phần lệch còn lại chỉ so với tổng số đặt",
    "createInvoiceOrRefundByDifference": "Tạo hoá đơn bán hàng / chứng từ hoàn theo chênh lệch đơn–hoá đơn",
    "cancelQuotation": "Hủy báo giá",
    "resetToQuotationHint": "Đưa về báo giá: sửa lượng theo hoá đơn rồi xác nhận lại (tăng: sinh phiếu giao bổ sung phần tăng; giảm dưới đã giao: sinh phiếu nhập trả phần vượt)",
    "orderResetToQuotationSuccess": "Đã đưa đơn về báo giá — sửa lượng dòng (tăng/giảm đều được) rồi bấm Xác nhận để sinh phiếu giao bổ sung phần tăng hoặc phiếu nhập trả phần vượt đã giao.",
    "resetQuotation": "Đặt lại báo giá",
    "quotationResetToDraft": "Đã đặt lại báo giá thành nháp.",
    "orderDetails": "Chi tiết đơn hàng",
    "confirmDeleteQuotationForever": (p0) => `Bạn có chắc muốn xóa hẳn ${p0}? Thao tác này không thể hoàn tác.`,
    "confirmCancelQuotation": (p0) => `Bạn có chắc muốn hủy ${p0}? Báo giá đã hủy có thể đặt lại nháp hoặc xóa hẳn.`,
    "quotationCancelled": "Đã hủy báo giá.",
    "processingLabel": "Đang xử lý…",
    "erpApiHttpErrorAtUrl": (p0, p1) => `ERP API trả về HTTP ${p0} tại ${p1}`,
    "erpApiError": "ERP API báo lỗi",
    "quotationDeletedSuccess": (p0) => `Đã xóa báo giá ${p0}.`,
    "deleteQuotationNamed": (p0) => `Xóa báo giá ${p0}`,
    "noQuotationMatchingFilter": "Không có báo giá nào khớp điều kiện lọc.",
    "deletingLabel": "Đang xóa…",
    "sentRfqLabel": "RFQ đã gửi",
    "paymentStatusLabel": (p0) => `Trạng thái thanh toán: ${p0}`,
    "refundOutstandingLabel": "Còn phải hoàn",
    "stillToPayLabel": "Còn phải trả",
    "stillToReceiveLabel": "Còn phải thu",
    "invoiceReconciledWithPayment": (p0, p1) => `Đã đối soát ${p0} từ ${p1} với hoá đơn này.`,
    "invoiceNeedsProductLine": "Hoá đơn phải có ít nhất một dòng hàng hoá.",
    "newProductLineNeedsProduct": "Mỗi dòng hàng hoá thêm mới phải chọn sản phẩm.",
    "productLineQuantityPositive": "Số lượng trên mỗi dòng hàng hoá phải lớn hơn 0.",
    "productLineUnitPriceNonNegative": "Đơn giá trên mỗi dòng hàng hoá phải từ 0 trở lên.",
    "erpApiHttpErrorDetail": (p0) => `ERP API trả về HTTP ${p0}`,
    "journalNotSelected": "Chưa chọn sổ nhật ký.",
    "paymentEntryJournalRestriction": "Bút toán thanh toán chỉ dùng sổ ngân hàng hoặc tiền mặt.",
    "manualEntryJournalRestriction": "Bút toán tay chỉ dùng sổ nhật ký loại Chung (general). Muốn ghi tiền mặt/ngân hàng hãy tạo Chứng từ thanh toán mới.",
    "entryDateNotSelected": "Chưa chọn ngày bút toán.",
    "entryMinTwoLines": "Bút toán cần tối thiểu 2 dòng.",
    "lineAccountNotSelected": (p0) => `Dòng ${p0} chưa chọn tài khoản.`,
    "lineAmountNegative": (p0) => `Dòng ${p0}: số tiền không được âm.`,
    "lineDebitCreditExclusive": (p0) => `Dòng ${p0} cần đúng một phía Nợ hoặc Có lớn hơn 0.`,
    "debitCreditImbalance": (p0, p1) => `Tổng Nợ (${p0}) chưa bằng Tổng Có (${p1}).`,
    "postingLabel": "Đang ghi sổ…",
    "saveEntry": "Lưu bút toán",
    "relatedPurchaseOrderLabel": "Đơn mua liên quan",
    "relatedOrderLabel": "Đơn liên quan",
    "purchaseOrderNumberLabel": "Số đơn mua",
    "salesOrderNumberLabel": "Số đơn bán",
    "goodsReturnEntryLabel": (p0) => `Bút toán hoàn trả hàng hoá (${p0})`,
    "relatedRefundDocumentLabel": "Chứng từ hoàn liên quan",
    "relatedReturnDeliveryLabel": "Phiếu giao kho trả hàng liên quan",
    "relatedReturnReceiptLabel": "Phiếu nhập kho trả hàng liên quan",
    "resizeDocumentNumberColumn": "Kéo để thay đổi độ rộng cột Số chứng từ",
    "resizeDateColumn": "Kéo để thay đổi độ rộng cột Ngày",
    "resizeJournalColumn": "Kéo để thay đổi độ rộng cột Sổ nhật ký",
    "resizeEntryLinesColumn": "Kéo để thay đổi độ rộng cột Dòng bút toán",
    "resizeTotalAmountColumn": "Kéo để thay đổi độ rộng cột Tổng tiền",
    "resizeOutstandingColumn": "Kéo để thay đổi độ rộng cột Còn nợ",
    "resizePaymentColumn": "Kéo để thay đổi độ rộng cột Thanh toán",
    "resizeStatusColumn": "Kéo để thay đổi độ rộng cột Trạng thái",
    "debitLineSummary": (p0, p1) => `${p0} Nợ ${p1}`,
    "creditLineSummary": (p0, p1) => `${p0} Có ${p1}`,
    "resizePaymentDocumentColumn": "Kéo để thay đổi độ rộng cột Chứng từ thanh toán",
    "resizeRefundDocumentColumn": "Kéo để thay đổi độ rộng cột Chứng từ hoàn",
    "resizeAmountColumn": "Kéo để thay đổi độ rộng cột Số tiền",
    "resizeReconciledWithRefundColumn": "Kéo để thay đổi độ rộng cột Đã đối soát với chứng từ hoàn",
    "openPaymentDocumentDetail": "Mở chi tiết chứng từ thanh toán này",
    "journalNumberLabel": (p0) => `Sổ #${p0}`,
    "exampleDocumentRefPlaceholder": "VD: HD-001, QĐ vay…",
    "resizeReconciledWithInvoiceColumn": "Kéo để thay đổi độ rộng cột Đã đối soát với hoá đơn này",
    "resizeRelatedOrderNumberColumn": (p0) => `Kéo để thay đổi độ rộng cột ${p0}`,
    "resizeOrderDateColumn": "Kéo để thay đổi độ rộng cột Ngày đặt hàng",
    "resizeRelatedOrderPartnerColumn": (p0) => `Kéo để thay đổi độ rộng cột ${p0}`,
    "openRfqDetail": "Mở chi tiết yêu cầu báo giá",
    "openSalesOrderDetail": "Mở chi tiết đơn bán",
    "noRelatedOrder": "Chưa có đơn liên quan.",
    "openRefundDocumentDetail": "Mở chi tiết chứng từ hoàn này",
    "resizeSlipNumberColumn": "Kéo để thay đổi độ rộng cột Số phiếu",
    "resizeSourceSlipColumn": "Kéo để thay đổi độ rộng cột Phiếu gốc",
    "resizeCompletionDateColumn": "Kéo để thay đổi độ rộng cột Ngày hoàn thành",
    "openReturnSlipDetail": "Mở chi tiết phiếu trả kho này",
    "openOriginalInvoiceDetail": "Mở chi tiết hoá đơn gốc này",
    "resizePayslipColumn": "Kéo để thay đổi độ rộng cột Phiếu lương",
    "resizeEmployeeColumn": "Kéo để thay đổi độ rộng cột Nhân viên",
    "resizePayrollPeriodColumn": "Kéo để thay đổi độ rộng cột Kỳ lương",
    "resizeNetPayColumn": "Kéo để thay đổi độ rộng cột Thực nhận",
    "openPayslipDetail": "Mở chi tiết phiếu lương này",
    "resizeReconciledWithEntryColumn": "Kéo để thay đổi độ rộng cột Đã đối soát với bút toán này",
    "resizeAccountColumn": "Kéo để thay đổi độ rộng cột Tài khoản",
    "resizeDescriptionColumn": "Kéo để thay đổi độ rộng cột Diễn giải",
    "dragResizePartnerColumn": "Kéo để thay đổi độ rộng cột Đối tác",
    "dragResizeDebitColumn": "Kéo để thay đổi độ rộng cột Nợ",
    "dragResizeCreditColumn": "Kéo để thay đổi độ rộng cột Có",
    "dragResizeReconciledColumn": "Kéo để thay đổi độ rộng cột Đã đối soát",
    "openJournalEntryContainingLine": "Mở bút toán chứa dòng này",
    "vatTaxWithRate": (p0) => `Thuế GTGT ${p0}:`,
    "vatTaxLabel": "Thuế GTGT:",
    "dragResizeProductDescriptionColumn": "Kéo để thay đổi độ rộng cột Sản phẩm / Diễn giải",
    "dragResizeQuantityColumn": "Kéo để thay đổi độ rộng cột Số lượng",
    "dragResizeUnitColumn": "Kéo để thay đổi độ rộng cột Đơn vị",
    "dragResizeUnitPriceColumn": "Kéo để thay đổi độ rộng cột Đơn giá",
    "dragResizeTaxColumn": "Kéo để thay đổi độ rộng cột Thuế",
    "dragResizeSubtotalExclTaxColumn": "Kéo để thay đổi độ rộng cột Thành tiền (chưa thuế)",
    "unallocatedDebitBalance": "Dư nợ chưa phân bổ",
    "invoiceLineProduct": "Sản phẩm trên dòng hoá đơn",
    "invoiceLineDescription": "Diễn giải dòng hoá đơn",
    "invoiceLineQuantity": "Số lượng dòng hoá đơn",
    "vendorPriceStandardPriceOnSave": "Giá NCC/giá chuẩn khi lưu",
    "invoiceLineUnitPrice": "Đơn giá dòng hoá đơn",
    "invoiceLineTax": "Thuế áp dụng trên dòng hoá đơn",
    "invoiceHasLinesCannotAddNewLine": "Hoá đơn đã có dòng hàng hoá không thêm được dòng mới — thêm sản phẩm đó trên đơn gốc (đưa về báo giá → thêm dòng → Xác nhận lại) hoặc lập hoá đơn mới từ đơn",
    "addNewProductLine": "Thêm dòng hàng hoá mới",
    "preTaxAmountEstimated": "Số tiền trước thuế (dự kiến):",
    "taxEstimated": "Thuế (dự kiến):",
    "totalEstimated": "Tổng cộng (dự kiến)",
    "dragResizeDueDateColumn": "Kéo để thay đổi độ rộng cột Ngày đến hạn",
    "dragResizeActionsColumn": "Kéo để thay đổi độ rộng cột Thao tác",
    "deleteLine2": (p0) => `Xóa dòng ${p0}`,
    "balancedTotalDebitEqualsCredit": (p0) => `Cân bằng: Tổng Nợ = Tổng Có = ${p0}.`,
    "differenceTotalDebitMinusCredit": (p0) => `Chênh lệch: ${p0} (Tổng Nợ − Tổng Có). Mỗi dòng cần một tài khoản và đúng một phía Nợ hoặc Có.`,
    "journalEntryDetail": "Chi tiết bút toán",
    "unallocatedDebitForVendor": "Bạn có dư nợ chưa phân bổ được kê dưới đây cho nhà cung cấp này.",
    "unallocatedCreditForCustomer": "Bạn có dư có chưa phân bổ được kê dưới đây cho khách hàng này.",
    "returningToDraft": "Đang đưa về nháp…",
    "cancelingLabel": "Đang hủy…",
    "deletedCancelledJournalEntry": (p0) => `Đã xóa bút toán đã hủy ${p0}.`,
    "dragResizeReferenceColumn": "Kéo để thay đổi độ rộng cột Tham chiếu",
    "journalNumber": (p0) => `Sổ #${p0}`,
    "deleteJournalEntry": (p0) => `Xóa bút toán ${p0}`,
    "noJournalEntriesMatchFilter": "Không có bút toán nào khớp điều kiện lọc.",
    "payrollStructureNameRequired": "Tên cấu trúc lương là bắt buộc.",
    "payrollStructureTypeRequired": "Loại cấu trúc lương là bắt buộc.",
    "payrollJournalRequired": "Sổ nhật ký lương là bắt buộc.",
    "ruleLineNameCodeRequired": (p0) => `Dòng quy tắc ${p0}: tên và mã quy tắc là bắt buộc.`,
    "payrollStructureSaved": "Đã lưu cấu trúc lương.",
    "itemByValue": (p0) => `Mục #${p0}`,
    "itemByOptionId": (p0) => `Mục #${p0}`,
    "exampleRegularSalary": "VD: Lương thông thường",
    "notYetSelected": "(Chưa chọn)",
    "payslipTemplateReport": "Mẫu phiếu lương (report)",
    "payPeriod": "Kỳ trả lương",
    "monthlyPeriod": "Hàng tháng (monthly)",
    "useWorkdayDetails": "Sử dụng chi tiết ngày công",
    "ytdCalculation": "Tính toán YTD",
    "hideBasicSalaryOnPdf": "Ẩn lương cơ bản trên PDF",
    "payrollVersionProperties": "Định nghĩa thuộc tính lương (version properties)",
    "readOnlyPreservedOnSave": "Chỉ đọc — giữ nguyên khi lưu (định nghĩa các khoản phụ cấp theo hợp đồng dùng trên phiếu lương)",
    "ruleById": (p0) => `Quy tắc #${p0}`,
    "removeFromThisStructure": "Gỡ khỏi cấu trúc này",
    "deleteNewRuleLine": "Xoá dòng quy tắc mới",
    "removeRuleFromStructure": "Gỡ quy tắc khỏi cấu trúc",
    "saveStructureBeforeAttachingRules": "Lưu cấu trúc trước rồi mới gắn quy tắc lương được.",
    "noRulesAttachedToStructure": "Cấu trúc này chưa gắn quy tắc lương nào.",
    "archivedLabel": "Đã lưu trữ",
    "inUseLabel": "Đang dùng",
    "deletedArchivedPayrollStructure": (p0) => `Đã xóa (lưu trữ) cấu trúc lương ${p0}.`,
    "structureTypeById": (p0) => `Loại cấu trúc #${p0}`,
    "countryById": (p0) => `Quốc gia #${p0}`,
    "journalById": (p0) => `Sổ nhật ký #${p0}`,
    "payrollStructureStatus": "Trạng thái cấu trúc lương",
    "deletePayrollStructure": (p0) => `Xóa cấu trúc lương ${p0}`,
    "noPayrollStructureMatchesSearch": "Không có cấu trúc lương nào khớp điều kiện tìm kiếm.",
    "invalidClockInFormat": "Giờ vào không hợp lệ. Nhập theo dạng HH:mm.",
    "cannotSaveAttendance": "Không lưu được chấm công",
    "cannotDeleteAttendance": "Không xóa được chấm công",
    "clockInTime": "Giờ vào",
    "clockOutTime": "Giờ ra",
    "midShiftBreakHours": "Nghỉ giữa ca (giờ)",
    "confirmDeleteLabel": "Xác nhận xóa",
    "missingClockInCannotChangeDailyStatus": "Có ca thiếu giờ vào nên không đổi được trạng thái chấm công trong ngày.",
    "cannotChangeDailyAttendanceStatus": "Không đổi được trạng thái chấm công trong ngày",
    "scheduledLeave": "Nghỉ theo lịch",
    "openShift": "Ca đang mở",
    "erpApiHttpErrorConfig": (p0, p1, p2) => `ERP API trả về HTTP ${p0} tại ${p1}/api/config/${p2}`,
    "erpApiErrorConfig": (p0) => `ERP API báo lỗi tại /api/config/${p0}`,
    "erpApiHttpErrorAttendancesSearch": (p0, p1) => `ERP API trả về HTTP ${p0} tại ${p1}/hrm/hr/attendances/search`,
    "employeeByRecordId": (p0) => `Nhân viên #${p0}`,
    "timeWindow": "Cửa sổ giờ",
    "employeeById": (p0) => `Nhân viên #${p0}`,
    "attendanceMonth": "Tháng chấm công",
    "employeesOnSheet": "nhân viên trên phiếu",
    "noActiveEmployees": "Không có nhân viên nào đang hoạt động.",
    "secondsDuration": (p0) => `${p0} giây`,
    "minutesSecondsDuration": (p0, p1) => `${p0} phút ${p1} giây`,
    "backendHttpForPath": (p0, p1) => `BE trả HTTP ${p0} cho ${p1}`,
    "exceptionMessageCheckErpJavaVersion": (p0, p1) => `${p0}. Kiểm tra ERP Java đã chạy bản mới tại ${p1} chưa (cần restart JVM để có endpoint này).`,
    "cannotReadRunStatus": "Không đọc được trạng thái run",
    "runIdNotFound": "Không tìm thấy runId",
    "messageBackendRestartedDuringRun": (p0) => `${p0}. BE có thể đã khởi động lại giữa chừng nên lần chạy này không còn theo dõi qua giao diện được nữa — xem log đầy đủ trong khối kết quả của lần chạy gần nhất rồi mới chạy tiếp.`,
    "messageStatusReadFailuresStoppedTracking": (p0, p1) => `${p0}. Đã thử đọc trạng thái ${p1} lần liên tiếp không được — tự động theo dõi đã dừng và các nút chạy đã mở khóa; tải cứng trang (F5) để theo dõi lại từ đầu.`,
    "cannotStartTestRun": "Không khởi động được lần chạy kiểm thử",
    "runningLabel": "Đang chạy…",
    "successLabel": "Thành công",
    "failureLabel": "Thất bại",
    "finishedAtLabel": (p0) => `· Kết thúc: ${p0}`,
    "passedLabel": "đạt",
    "notPassedLabel": "chưa đạt",
    "fullLogLabel": (p0) => `· Log đầy đủ: ${p0}`,
    "loadingStepCatalog": "Đang tải danh mục bước…",
    "filteredStepsCount": (p0, p1) => `${p0}/${p1} bước`,
    "runningStep": "Bước đang chạy…",
    "runStep": (p0) => `Chạy bước ${p0}`,
    "stepCatalogEmpty": "Danh mục bước đang trống.",
    "noStepsMatchSearch": "Không có bước nào khớp từ tìm kiếm.",
    "salesReturnInvoiceLabel": "Hoá đơn bán trả lại",
    "purchaseReturnInvoiceLabel": "Hoá đơn mua trả lại",
    "noInvoiceSelectedYet": "Chưa chọn hoá đơn.",
    "documentNoRelatedInvoiceAttached": "Chứng từ chưa gắn hoá đơn liên quan nào.",
    "amountStillOwed": (p0) => `· Còn nợ ${p0}`,
    "amountStillPayable": (p0) => `· Còn phải trả ${p0}`,
    "amountRequiredLabel": "Số tiền *",
    "partnerTypeLabel": "Loại đối tác",
    "documentStatusLabel": "Trạng thái chứng từ",
    "draftNewLabel": "Nháp (mới)",
    "noteWillContainPayslipNumber": "Ghi chú sẽ mang số phiếu lương được thanh toán (BE tự điền khi tạo).",
    "noteWillContainInvoiceNumber": "Ghi chú sẽ mang số hoá đơn được thanh toán (BE tự điền khi tạo).",
    "savePaymentDraft": "Lưu nháp chứng từ thanh toán",
    "paymentDocumentById": (p0) => `Chứng từ thanh toán #${p0}`,
    "registerAndPostPayment": "Đăng ký và ghi sổ thanh toán",
    "postPaymentEntry": "Ghi sổ chứng từ thanh toán",
    "deletePaymentEntry": "Xoá chứng từ thanh toán",
    "payslipFragment": "phiếu lương",
    "invoiceFragment": "hoá đơn",
    "attachedPaymentEntryCancelled": "Bút toán thanh toán gắn kèm hiện đang ở trạng thái đã huỷ.",
    "cancelEntry2": "Hủy chứng từ",
    "entryNoLongerReconciled": (p0) => `Chứng từ hiện không còn đối soát với ${p0} liên quan nào nên xoá được.`,
    "deletingLabel2": "Đang xoá…",
    "deleteEntry2": "Xoá chứng từ",
    "partiallyReconciled": "Đối soát một phần",
    "reconciliationRemoved": "Đã gỡ đối soát",
    "notReconciled": "Chưa đối soát",
    "fromPaymentDate": "Từ ngày thanh toán",
    "toPaymentDate": "Đến ngày thanh toán",
    "deletePaymentEntryNamed": (p0) => `Xoá chứng từ thanh toán ${p0}`,
    "noMatchingPaymentEntries": "Không có chứng từ thanh toán nào khớp điều kiện lọc.",
    "categoryNameRequired": "Tên danh mục là bắt buộc.",
    "categorySaved": "Đã lưu danh mục.",
    "categoryIdLabel": (p0) => `Danh mục #${p0}`,
    "categoryExample": "VD: Laptop, Hàng hóa…",
    "parentCategoryIdLabel": (p0) => `Danh mục #${p0}`,
    "noMatchingCategories": "Không có danh mục nào khớp điều kiện tìm kiếm.",
    "invoiceIdLabel": (p0) => `Hoá đơn #${p0}`,
    "payslipIdLabel": (p0) => `Phiếu lương #${p0}`,
    "selectOneDebitOneCredit": "Cần chọn đúng một dòng Nợ và một dòng Có.",
    "linesMustShareReceivablePayableAccount": "Hai dòng phải cùng tài khoản công nợ.",
    "linesMustSharePartner": "Hai dòng phải cùng đối tác.",
    "cannotReconcileSameEntryLines": "Không đối soát hai dòng trong cùng một chứng từ tại màn hình này.",
    "paymentResidualExceedsInvoiceResidual": (p0, p1) => `Số còn nợ phía thanh toán (${p0}) vượt số còn nợ phía hoá đơn (${p1}) — không thể đối soát phần vượt tiền.`,
    "reconciledAmountBetweenEntries": (p0, p1, p2) => `Đã đối soát ${p0} giữa ${p1} và ${p2}.`,
    "selectLine": "Chọn dòng",
    "selectEntryLine": (p0) => `Chọn dòng chứng từ ${p0}`,
    "noOpenReceivablePayableLines": "Không còn dòng phải thu/phải trả nào đang mở.",
    "showingFirstLines": (p0) => `(hiển thị ${p0} dòng đầu — thu hẹp bằng ô tìm kiếm)`,
    "andLabel": "và",
    "reconcilingLabel": "Đang đối soát…",
    "salesInvoiceFragment": "hoá đơn bán hàng",
    "purchaseInvoiceFragment": "hoá đơn mua hàng",
    "searchByInvoiceNumberOrPartner": (p0) => `Tìm theo số hoá đơn hoặc ${p0}`,
    "invoiceNumberExample": "VD: INV/2026/00001…, khách hàng XYZ…",
    "billNumberExample": "VD: BILL/2026/08/0001…, nhà cung cấp ABC…",
    "invoiceStatusLabel": (p0) => `Trạng thái ${p0}`,
    "noMatchingInvoices": (p0) => `Không có ${p0} nào khớp điều kiện lọc.`,
    "profitAndLossReport": "Báo cáo kết quả hoạt động kinh doanh",
    "profitLossReportResolveFailed": (p0, p1, p2) => `Không resolve được reportId của Báo cáo kết quả hoạt động kinh doanh theo xmlid '${p0}' (HTTP ${p1} tại ${p2}/acc/report/resolve)`,
    "workScheduleNameRequired": "Tên lịch làm việc là bắt buộc.",
    "workHoursLineLabel": (p0) => `Dòng giờ làm việc ${p0}`,
    "specificDateRequiredForDailySchedule": (p0) => `${p0}: ngày cụ thể là bắt buộc với lịch theo ngày.`,
    "weekdayRequired": (p0) => `${p0}: thứ trong tuần là bắt buộc.`,
    "durationHoursMustBePositive": (p0) => `${p0}: số giờ theo thời lượng phải lớn hơn 0.`,
    "endTimeMustBeAfterStartTime": (p0) => `${p0}: giờ đến phải lớn hơn giờ từ.`,
    "workScheduleSaved": "Đã lưu lịch làm việc.",
    "companyIdLabel": (p0) => `Công ty #${p0}`,
    "hoursPerWeek2": "Giờ mỗi tuần",
    "autoCalculatedFromWorkHourLinesFixed": "Tự tính từ các dòng giờ làm việc (lịch cố định)",
    "averageHoursPerDay": "Giờ trung bình mỗi ngày",
    "autoCalculatedFromWorkHourLines": "Tự tính từ các dòng giờ làm việc",
    "daysPerWeek2": "Ngày mỗi tuần",
    "requiredFullTimeHours": "Giờ toàn thời gian bắt buộc",
    "calendarIdLabel": (p0) => `Lịch #${p0}`,
    "planIdLabel": (p0) => `Kế hoạch #${p0}`,
    "employeesUsingScheduleLabel": "Số nhân viên dùng lịch này",
    "workResourceCountLabel": "Số tài nguyên công việc",
    "relatedHolidayCountLabel": "Số ngày lễ liên quan",
    "weekdayLabel": "Thứ",
    "typeIdLabel": (p0) => `Loại #${p0}`,
    "averageHoursPerDaySuffix": (p0) => `(trung bình ${p0} giờ/ngày)`,
    "workingHoursLabel": "Giờ làm việc",
    "workScheduleDeleted": (p0) => `Đã xóa (lưu trữ) lịch làm việc ${p0}.`,
    "scheduleCompanyIdLabel": (p0) => `Công ty #${p0}`,
    "workScheduleStatus": "Trạng thái lịch làm việc",
    "deleteWorkScheduleNamed": (p0) => `Xóa lịch làm việc ${p0}`,
    "noMatchingWorkSchedules": "Không có lịch làm việc nào khớp điều kiện tìm kiếm.",
    "employeeTypeNameRequired": "Tên loại nhân viên là bắt buộc.",
    "employeeTypeSaved": "Đã lưu loại nhân viên.",
    "employeeTypeSaveFailed": "Lưu loại nhân viên thất bại",
    "allCompaniesLabel": "(Tất cả công ty)",
    "autoPostLabel": "Auto Post (tự động tạo & xác thực phiếu lương khi chốt)",
    "employeesOfTypeCountLabel": "Số nhân viên thuộc loại",
    "employeeTypeCountHint": "Đếm từ nhân viên hiện tại (nút View Employees trên list Odoo) — chỉ đọc",
    "employeesOfTypeLabel": "Nhân viên thuộc loại",
    "countryCodeLabel": "Mã quốc gia",
    "employeeExample": "VD: Nhân viên…",
    "employeeTypeCountryIdLabel": (p0) => `Quốc gia #${p0}`,
    "employeeTypeCompanyIdLabel": (p0) => `Công ty #${p0}`,
    "noMatchingEmployeeTypes": "Không có loại nhân viên nào khớp điều kiện tìm kiếm.",
    "timeTypeNameRequired": "Tên loại thời gian là bắt buộc.",
    "timeTypeCodeRequired": "Mã loại thời gian là bắt buộc.",
    "payRateMustBeNonNegative": "Tỷ lệ trả lương phải là số không âm.",
    "maxNegativeDaysHoursMustBeNonNegative": "Số ngày/giờ âm tối đa phải là số không âm.",
    "timeTypeSaved": "Đã lưu loại thời gian.",
    "timeTypeGroupIdLabel": (p0) => `Nhóm #${p0}`,
    "countryIdLabel": (p0) => `Quốc gia #${p0}`,
    "displayCodeLabel": "Mã hiển thị",
    "timeTypeCodeExample": "VD: ATT, PTO, OT… (tối đa 3 ký tự)",
    "sequenceLabel": "Thứ tự (sequence)",
    "selectableInWorkScheduleLabel": "Chọn được trong Lịch làm việc",
    "selectableWhenCreatingLeaveLabel": "Chọn được khi tạo đơn nghỉ",
    "allocationCountLabel": "Số phân bổ",
    "groupLeaveDaysLabel": "Ngày nghỉ của nhóm",
    "maximumLeaveDaysLabel": "Ngày nghỉ tối đa",
    "leaveDaysTakenLabel": "Ngày nghỉ đã nhận",
    "remainingLeaveDaysLabel": "Ngày nghỉ còn lại",
    "isOvertimeHoursLabel": "Là giờ tăng ca",
    "payRatePercentLabel": "Tỷ lệ trả lương (%)",
    "payRateHint": "100% = trả đủ lương, 0% = không trả lương (Odoo lưu dạng phân số)",
    "showHoursOnPayslipLabel": "Hiển thị giờ trên phiếu lương",
    "roundDaysLabel": "Làm tròn ngày",
    "optionalSalaryGroupLabel": "Nhóm lương tuỳ chọn",
    "externalExportCodeLabel": "Mã xuất dữ liệu bên ngoài",
    "manualExportCodeLabel": "Mã dùng trong xuất dữ liệu thủ công",
    "timeTypeDescriptionHint": "Mô tả loại thời gian này dùng trong trường hợp nào",
    "leaveRequestApprovalLabel": "Phê duyệt đơn nghỉ",
    "allocationRequestLabel": "Yêu cầu phân bổ",
    "allowEmployeeRequestLabel": "Cho phép nhân viên yêu cầu",
    "allocationApprovalLabel": "Phê duyệt phân bổ",
    "allowNegativeBeyondAllocationLabel": "Cho phép âm quá số đã phân bổ",
    "maxNegativeHoursLabel": "Âm tối đa (giờ)",
    "maxNegativeDaysLabel": "Âm tối đa (ngày)",
    "calculateDaysByLabel": "Tính ngày theo",
    "includeHolidaysInDurationLabel": "Bao gồm ngày lễ trong thời lượng",
    "hideOnDashboardLabel": "Ẩn trên bảng điều khiển",
    "requiresSupportingDocumentLabel": "Yêu cầu chứng từ hỗ trợ",
    "countedOnAccrualLabel": "Được tính khi cộng dồn (accrual)",
    "allowOverlappingLeaveLabel": "Cho phép xin nghỉ chồng lên",
    "showLeaveOnCalendarLabel": "Hiện đơn nghỉ trên Lịch",
    "timeTypeDeleted": (p0) => `Đã xóa (lưu trữ) loại thời gian ${p0}.`,
    "timeTypeStatus": "Trạng thái loại thời gian",
    "deleteTimeTypeNamed": (p0) => `Xóa loại thời gian ${p0}`,
    "noMatchingTimeTypes": "Không có loại thời gian nào khớp điều kiện tìm kiếm.",
    "timeOffsSearchApiFailed": (p0, p1) => `ERP API trả về HTTP ${p0} tại ${p1}/hrm/hr/time-offs/search`,
    "leaveEmployeeIdLabel": (p0) => `Nhân viên #${p0}`,
    "erpJavaNotRunningTimeOffsError": (p0, p1) => `${p0}. Kiểm tra ERP Java đã chạy tại ${p1} chưa — endpoint danh sách ngày nghỉ (/hrm/hr/time-offs/search) cần bản BE mới và phải khởi động lại JVM.`,
    "leaveWorkEntryTypeLabel": (p0) => `Loại #${p0}`,
    "leaveMonthLabel": "Tháng nghỉ",
    "hourlySpecificLabel": "Theo giờ (cụ thể)",
    "morningLabel": "Buổi sáng",
    "afternoonLabel": "Buổi chiều",
    "leaveRequestStatusLabel": "Trạng thái đơn nghỉ",
    "leaveBalanceSummary": (p0, p1, p2, p3) => `Số dư ${p0}: còn lại ${p1} ngày (đã cấp ${p2} · đã nghỉ ${p3})`,
    "leaveTypeNotSelectedError": "Chưa chọn loại nghỉ.",
    "leaveStartEndDateMissingError": "Chưa đủ ngày bắt đầu/kết thúc nghỉ.",
    "leaveEndDateFromStartError": "Ngày kết thúc phải từ ngày bắt đầu trở đi.",
    "halfDayLeaveSingleDayError": "Nghỉ nửa ngày chỉ áp dụng cho một ngày — hãy chọn một ngày hoặc để cả ngày.",
    "hourlyLeaveHoursPositiveError": "Nghỉ theo giờ cần nhập số giờ lớn hơn 0.",
    "byHourLabel": "Theo giờ",
    "twoStepApprovalManagerHrLabel": "Duyệt hai bậc: quản lý + HR",
    "managerApprovalLabel": "Quản lý duyệt",
    "hrApprovalLabel": "HR duyệt",
    "noApprovalNeededLabel": "Không cần duyệt",
    "approveLabel": "Duyệt",
    "approveLeaveRequestLeaveIdLabel": (p0, p1) => `${p0} đơn nghỉ ${p1}`,
    "returnLeaveRequestToPendingLeaveIdLabel": (p0) => `Đưa đơn nghỉ ${p0} về chờ duyệt`,
    "rejectLeaveRequestLeaveIdLabel": (p0) => `Từ chối đơn nghỉ ${p0}`,
    "cancelLeaveRequestLeaveIdLabel": (p0) => `Huỷ đơn nghỉ ${p0}`,
    "editLeaveRequestLeaveIdLabel": (p0) => `Sửa đơn nghỉ ${p0}`,
    "deleteLeaveRequestLeaveIdLabel": (p0) => `Xoá đơn nghỉ ${p0}`,
    "leaveRequestsTodayLabel": "Đơn trong ngày",
    "approvedTodayLabel": "Đã duyệt hôm nay",
    "todayApprovedDaysLabel": (p0) => `${p0} ngày`,
    "createNewLeaveRequestLabel": "Tạo đơn nghỉ mới",
    "editLeaveRequestLabel": "Sửa đơn nghỉ",
    "leaveTypeRequiredLabel": "Loại nghỉ *",
    "leaveTypeWetLabel": (p0) => `Loại #${p0}`,
    "reasonOptionalLabel": "Lý do (tuỳ chọn)",
    "fromDateRequiredLabel": "Từ ngày *",
    "toDateRequiredLabel": "Đến ngày *",
    "leaveHoursRequiredLabel": "Số giờ nghỉ *",
    "createLeaveRequestLabel": "Tạo đơn",
    "employeeNotSelectedError": "Chưa chọn nhân viên.",
    "leaveDateRangeNotSelectedError": "Chưa chọn khoảng ngày nghỉ.",
    "leaveEndDateAfterStartError": "Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.",
    "morningAfternoonSingleDayError": "Buổi sáng/chiều chỉ áp dụng cho một ngày.",
    "leaveHoursPositiveError": "Số giờ nghỉ phải lớn hơn 0.",
    "leaveRequestSavedPendingMessage": "Đã lưu đơn nghỉ (đơn quay về chờ duyệt).",
    "leaveRequestApprovedMessage": "Đã duyệt đơn nghỉ.",
    "leaveRequestRejectedMessage": "Đã từ chối đơn nghỉ.",
    "leaveRequestCancelledMessage": "Đã huỷ đơn nghỉ.",
    "leaveRequestReturnedToPendingMessage": "Đã đưa đơn về chờ duyệt.",
    "createNewLeaveDayLabel": "Tạo mới ngày nghỉ",
    "cancelRequestLabel": "Huỷ đơn",
    "noDescriptionLabel": "Không có mô tả nào",
    "approvalTypeLabel": "Kiểu duyệt",
    "leaveHoursLabel": "Số giờ nghỉ",
    "computedDurationLabel": "Thời lượng đã tính",
    "leaveDurationDaysHoursLabel": (p0, p1) => `${p0} ngày · ${p1}`,
    "cancelledLabel": "Đã huỷ",
    "erpJavaNotRunningSearchError": (p0, p1) => `${p0}. Kiểm tra ERP Java đã chạy tại ${p1} chưa (endpoint search cần JVM đã khởi động lại bản mới).`,
    "recordLeaveDaysLabel": (p0) => `${p0} ngày`,
    "recordWorkEntryTypeLabel": (p0) => `Loại #${p0}`,
    "approveRecordLeaveRequestLabel": (p0, p1) => `${p0} đơn nghỉ ${p1}`,
    "rejectRecordLeaveRequestLabel": (p0) => `Từ chối đơn nghỉ ${p0}`,
    "noLeaveRequestsMatchMessage": "Không có đơn nghỉ nào khớp điều kiện tìm kiếm.",
    "allocationStatusLabel": "Trạng thái phân bổ",
    "allocationDaysValueLabel": (p0) => `${p0} ngày`,
    "allocationQuantityHoursLabel": "Số lượng phân bổ (giờ)",
    "allocationQuantityDaysLabel": "Số lượng phân bổ (ngày)",
    "erpJavaNotRunningAllocationError": (p0, p1) => `${p0}. Kiểm tra ERP Java đã chạy tại ${p1} chưa (endpoint phân bổ cần JVM đã khởi động lại bản mới).`,
    "allocationTypeNotSelectedError": "Chưa chọn loại phân bổ.",
    "allocationEffectiveStartNotSelectedError": "Chưa chọn ngày bắt đầu hiệu lực.",
    "allocationEffectiveEndAfterStartError": "Ngày hết hiệu lực phải sau hoặc bằng ngày bắt đầu hiệu lực.",
    "allocationHoursPositiveError": "Số giờ phân bổ phải lớn hơn 0.",
    "allocationDaysPositiveError": "Số ngày phân bổ phải lớn hơn 0.",
    "allocationSavedMessage": "Đã lưu phân bổ ngày nghỉ.",
    "allocationRejectedMessage": "Đã từ chối phân bổ.",
    "allocationStep1ApprovedMessage": "Đã phê duyệt phân bổ (bước 1).",
    "allocationApprovedMessage": "Đã duyệt phân bổ.",
    "approvalLabel": "Phê duyệt",
    "validationLabel": "Xác thực",
    "createNewLeaveAllocationLabel": "Tạo mới phân bổ ngày nghỉ",
    "annualLeaveExamplePlaceholder": "VD: Nghỉ phép năm (từ 01/01/2026 đến 31/12/2026)",
    "allocationApprovalTypeLabel": "Kiểu duyệt phân bổ",
    "departmentByIdLabel": (p0) => `Phòng ban #${p0}`,
    "effectiveStartDateLabel": "Ngày bắt đầu hiệu lực",
    "effectiveEndDateUnlimitedLabel": "Ngày hết hiệu lực (trống = không giới hạn)",
    "maxAllocatedQuantityLabel": "Số lượng đã cấp tối đa",
    "usedLabel": "Đã dùng",
    "savedAllocationQuantityLabel": "Số lượng phân bổ đã lưu",
    "reasonLabel": "Lý do",
    "employeeByIdLabel": (p0) => `nhân viên #${p0}`,
    "erpJavaNotRunningAllocationSearchError": (p0, p1) => `${p0}. Kiểm tra ERP Java đã chạy tại ${p1} chưa (endpoint search phân bổ cần JVM đã khởi động lại bản mới).`,
    "unlimitedLabel": "Không giới hạn",
    "approveAllocationRecordLabel": (p0, p1) => `${p0} phân bổ ${p1}`,
    "rejectAllocationRecordLabel": (p0) => `Từ chối phân bổ ${p0}`,
    "noAllocationsMatchMessage": "Không có phân bổ nào khớp điều kiện tìm kiếm.",
    "singleMaritalStatusLabel": "Độc thân",
    "marriedMaritalStatusLabel": "Đã kết hôn",
    "divorcedMaritalStatusLabel": "Đã ly hôn",
    "widowedMaritalStatusLabel": "Góa",
    "checkedInLabel": "Đã check-in",
    "checkedOutLabel": "Đã check-out",
    "employeeFullNameRequiredError": "Họ tên nhân viên là bắt buộc.",
    "invalidSalaryError": "Lương không hợp lệ (phải là số từ 0 trở lên).",
    "invalidHourlySalaryError": "Lương theo giờ không hợp lệ (phải là số từ 0 trở lên).",
    "createEmployeeFailedMessage": "Tạo mới nhân viên thất bại",
    "employeeUpdatedMessage": (p0, p1) => `Đã cập nhật thông tin nhân viên #${p0} (${p1}).`,
    "partnerByIdLabel": (p0) => `Đối tác #${p0}`,
    "workPhoneLabel": "Điện thoại công việc",
    "jobByIdLabel": (p0) => `Công việc #${p0}`,
    "workLocationLabel": "Nơi làm việc (Work Location)",
    "hrResponsibleLabel": "Người phụ trách nhân sự (HR Responsible)",
    "attendanceManagerLabel": "Quản lý chấm công (Attendance Manager)",
    "leaveManagerLabel": "Quản lý nghỉ phép (Leave Manager)",
    "workContactAddressLabel": "Địa chỉ liên hệ công việc",
    "salaryLabel": "Lương",
    "hourlyWageLabel": "Lương theo giờ (Hourly Wage)",
    "workStartDateLabel": "Ngày bắt đầu làm việc",
    "contractStartDateLabel": "Ngày bắt đầu hợp đồng",
    "contractEndDateOptionalLabel": "Ngày kết thúc hợp đồng (để trống = không thời hạn)",
    "primarySalaryBankAccountLabel": "Tài khoản ngân hàng trả lương chính",
    "salaryStructureTypeLabel": "Loại cấu trúc lương",
    "attendanceBasedSalaryLabel": "Tính lương theo chấm công (attendance-based)",
    "inContractLabel": "Đang có hợp đồng lao động (in contract)",
    "fullNameRequiredError": "Họ tên là bắt buộc",
    "activeEmployeeLabel": "Đang làm việc (active)",
    "dateOfBirthLabel": "Ngày sinh",
    "maritalStatusLabel": "Tình trạng hôn nhân",
    "numberOfChildrenLabel": "Số con",
    "personalIdentificationNumberLabel": "Số định danh cá nhân (Identification)",
    "passportNumberLabel": "Số hộ chiếu (Passport)",
    "placeOfBirthLabel": "Nơi sinh",
    "countryCodeLabel2": "Mã quốc gia (Country Code)",
    "drivingLicenseLabel": "Bằng lái xe (Driving License)",
    "certificateLabel": "Chứng chỉ / Bằng cấp (Certificate)",
    "emergencyPhoneLabel": "Điện thoại khẩn cấp",
    "privateCountryLabel": "Quốc gia cư trú (Private Country)",
    "privateAddressStreetLabel": "Địa chỉ riêng — Đường",
    "privateAddressCityLabel": "Địa chỉ riêng — Thành phố",
    "privateAddressPostalCodeLabel": "Địa chỉ riêng — Mã bưu điện",
    "currentAttendanceStatusLabel": "Trạng thái chấm công hiện tại",
    "currentLeaveStatusLabel": "Trạng thái nghỉ phép hiện tại (Current Leave)",
    "latestCheckInLabel": "Check-in gần nhất",
    "latestCheckOutLabel": "Check-out gần nhất",
    "lastAttendanceWorkedHoursLabel": "Giờ công lần chấm công cuối",
    "lastAttendanceWorkedHoursValue": (p0) => `${p0} giờ`,
    "leaveAllocationRemainingLabel": "Số dư nghỉ phép còn lại (Allocation Remaining)",
    "leaveAllocationsLabel": "Số phân bổ nghỉ phép (Allocations)",
    "totalHolidaysLabel": "Tổng ngày nghỉ (Holidays)",
    "employeeWorkingLabel": "Đang làm việc",
    "employeeSuspendedLabel": "Ngưng",
    "employeeDeletedArchivedMessage": (p0) => `Đã xóa (lưu trữ) nhân viên ${p0}.`,
    "departmentHashLabel": (p0) => `Phòng ban #${p0}`,
    "employeeStatusLabel": "Trạng thái nhân viên",
    "deleteEmployeeLabel": (p0) => `Xóa nhân viên ${p0}`,
    "noEmployeesMatchSearchMessage": "Không có nhân viên nào khớp điều kiện tìm kiếm.",
    "salaryRuleGroupNameRequiredMessage": "Tên nhóm quy tắc lương là bắt buộc.",
    "salaryRuleGroupCodeRequiredMessage": "Mã nhóm quy tắc lương là bắt buộc.",
    "premiumAmountPercentNonNegativeMessage": "Số tiền/phần trăm premium phải là số không âm.",
    "salaryRuleGroupSavedMessage": "Đã lưu nhóm quy tắc lương.",
    "noParentRootGroupLabel": "(Không có — nhóm gốc)",
    "descriptionNoteLabel": "Mô tả (note)",
    "notUsedOnTimelineLabel": "Không dùng trên dòng thời gian",
    "premiumPayValidGroupLabel": "Premium Pay (nhóm premium hợp pháp)",
    "premiumAmountPerHourLabel": "Số tiền premium / giờ",
    "premiumAmountPerDayLabel": "Số tiền premium / ngày",
    "hourlyRatePercentLabel": "% lương giờ (Hourly Rate)",
    "salaryRuleGroupRuleCountLabel": "Số quy tắc thuộc nhóm",
    "salaryRuleCountReadOnlyLabel": "Đếm từ quan hệ quy tắc lương — chỉ đọc",
    "subcategoryLabel": "Danh mục con",
    "salaryRuleGroupDeletedArchivedMessage": (p0) => `Đã xóa (lưu trữ) nhóm quy tắc lương ${p0}.`,
    "salaryRuleGroupExamplePlaceholder": "VD: BASIC, Phụ cấp…",
    "parentGroupHashLabel": (p0) => `Nhóm #${p0}`,
    "countryHashLabel": (p0) => `Quốc gia #${p0}`,
    "salaryRuleGroupStatusLabel": "Trạng thái nhóm quy tắc lương",
    "deleteSalaryRuleGroupLabel": (p0) => `Xóa nhóm quy tắc lương ${p0}`,
    "noSalaryRuleGroupsMatchSearchMessage": "Không có nhóm quy tắc lương nào khớp điều kiện tìm kiếm.",
    "erpApiHttpErrorAtUrlMessage": (p0, p1, p2) => `ERP API trả về HTTP ${p0} tại ${p1}. Kiểm tra ERP Java đã chạy tại ${p2} chưa.`,
    "executedQuantityInvalidMessage": (p0) => `Số lượng thực hiện của “${p0}” không hợp lệ.`,
    "executedQuantityExceedsRequestedMessage": (p0) => `Số lượng thực hiện của “${p0}” không được vượt quá số lượng yêu cầu.`,
    "trackedProductEnterSerialLotMessage": (p0, p1, p2) => `Sản phẩm “${p0}” theo dõi ${p1} — hãy nhập ${p2} cho dòng này.`,
    "pickingConfirmedBackorderCreatedMessage": (p0) => `Đã xác nhận phiếu. Đã tạo phiếu backorder ${p0} cho phần còn lại.`,
    "pickingConfirmedMessage": "Đã xác nhận phiếu.",
    "pickingCancelledMessage": "Đã hủy phiếu.",
    "moveReservedQuantityLabel": (p0, p1, p2) => `${p0} giữ ${p1}/${p2}`,
    "reservationCheckedStillShortMessage": (p0) => `Đã kiểm tra giữ chỗ — vẫn chưa đủ hàng: ${p0}.`,
    "reservationCheckedFullyReservedMessage": "Đã kiểm tra giữ chỗ — phiếu đã giữ đủ hàng.",
    "returnQuantityRangeMessage": (p0, p1) => `Số lượng trả của “${p0}” phải từ 0 đến ${p1}.`,
    "returnPickingNeedsLineMessage": "Phiếu trả hàng cần ít nhất một dòng có số lượng trả lớn hơn 0.",
    "returnPickingCreatedMessage": "Đã tạo phiếu trả hàng.",
    "purchaseOrderLabel": "Đơn mua",
    "salesOrderLabel": "Đơn bán",
    "openOrderDetailsLabel": (p0) => `Mở chi tiết ${p0}`,
    "originalPickingReturnedLabel": "Phiếu gốc (được trả)",
    "originalPickingBackorderLabel": "Phiếu gốc (backorder)",
    "moveReservedLabel": (p0, p1, p2) => `${p0} (giữ ${p1}/${p2})`,
    "enterLotNumberPlaceholder": "Nhập số lot…",
    "pickingNoMoveLinesMessage": "Phiếu chưa có dòng dịch chuyển nào.",
    "deliveryDoneDefaultsToReservedMessage": "Ở phiếu giao, số đã thực hiện mặc định bằng số đã giữ chỗ ở kho nguồn — sửa lên quá phần giữ được sẽ bị ERP chặn vì vượt tồn khả dụng.",
    "pickingTypeLabel": "Loại phiếu",
    "returnOfOriginalPickingLabel": "Phiếu trả của phiếu gốc",
    "regularOrBackorderPickingLabel": "Phiếu thường / backorder",
    "returnPickingLabel": "Phiếu trả hàng",
    "backorderPickingLabel": "Phiếu backorder",
    "checkReservationLabel": "Kiểm tra giữ chỗ",
    "confirmReturnPickingAnywayLabel": "Xác nhận luôn phiếu trả hàng",
    "createReturnPickingLabel": "Tạo phiếu trả hàng",
    "reservationCheckedOpenPickingsCountMessage": (p0) => `Đã kiểm tra giữ chỗ cho ${p0} phiếu mở.`,
    "reservationCheckedOpenPickingsMessage": "Đã kiểm tra giữ chỗ cho các phiếu mở.",
    "pickingLineProductQuantityMessage": "Mỗi dòng phiếu cần chọn sản phẩm và số lượng lớn hơn 0.",
    "selectSourceDestinationWarehousesMessage": "Chọn kho nguồn và kho đích cho phiếu chuyển nội bộ.",
    "sourceDestinationWarehousesDifferentMessage": "Kho nguồn và kho đích phải khác nhau.",
    "createInternalTransferPickingLabel": "Tạo phiếu chuyển kho nội bộ",
    "createManualPickingNotViaOrderMessage": (p0) => `Tạo ${p0} thủ công (không qua đơn)`,
    "createManualPickingLabel": "Tạo phiếu thủ công",
    "searchByPickingOrPartnerPlaceholder": (p0) => `Tìm theo số phiếu hoặc ${p0}`,
    "warehouseInExamplePlaceholder": "VD: WH/IN/00001…, công ty ABC…",
    "warehouseOutExamplePlaceholder": "VD: WH/OUT/00001…, khách hàng XYZ…",
    "expectedDateFromLabel": "Từ ngày dự kiến",
    "expectedDateToLabel": "Đến ngày dự kiến",
    "openOriginDetailsLabel": (p0) => `Mở chi tiết ${p0}`,
    "pickingStatusLabel": (p0) => `Trạng thái ${p0}`,
    "noPickingMatchesFilterMessage": (p0) => `Không có ${p0} nào khớp điều kiện lọc.`,
    "createManualPickingWithLabelMessage": (p0) => `Tạo ${p0} thủ công`,
    "partnerOptionalLabel": (p0) => `${p0} (tuỳ chọn)`,
    "creatingLabel": "Đang tạo…",
    "createPickingLabel": "Tạo phiếu",
    "selectEmployeeMessage": "Vui lòng chọn nhân viên.",
    "payPeriodRequiredMessage": "Vui lòng nhập đầy đủ kỳ lương (từ ngày – đến ngày).",
    "payPeriodStartBeforeEndMessage": "Ngày bắt đầu kỳ lương phải trước hoặc bằng ngày kết thúc.",
    "inputLinesValidAmountMessage": "Các dòng nhập liệu phải có số tiền hợp lệ.",
    "inputLinePositiveIntegerIdMessage": "Mỗi dòng nhập liệu phải có Input Type ID dạng số nguyên dương.",
    "inputCodeLabel": "Mã nhập liệu (Code)",
    "inputNameLabel": "Tên nhập liệu",
    "reconciledPaymentWithPayslipMessage": (p0, p1) => `Đã đối soát ${p0} từ ${p1} với phiếu lương này.`,
    "erpApiPayslipReadRestartMessage": (p0) => `ERP API trả về HTTP ${p0} (đã khởi động lại backend sau khi thêm API đọc phiếu lương chưa?)`,
    "erpApiPayslipLifecycleRestartMessage": (p0) => `ERP API trả về HTTP ${p0} (đã khởi động lại backend sau khi thêm API vòng đời phiếu lương chưa?)`,
    "payslipOperationFailedMessage": "Thao tác phiếu lương thất bại",
    "payslipTitleLabel": (p0, p1, p2) => `Phiếu lương - ${p0} - ${p1} - ${p2}`,
    "paidLabel": "Có trả",
    "notPaidLabel": "Không trả",
    "jobTitleLabel": "Chức danh (Job)",
    "accountingDateLabel": "Ngày ghi sổ (Accounting Date)",
    "paidDateLabel": "Ngày trả lương (Paid Date)",
    "paymentStatusLabel2": "Trạng thái thanh toán",
    "salaryToPayLabel": "Còn phải trả lương",
    "salaryJournalLabel": "Sổ nhật ký lương (Journal)",
    "journalEntryLabel": "Bút toán (Journal Entry)",
    "salaryVersionLabel": "Phiên bản lương (Contract/Version)",
    "payRunLabel": "Đợt trả lương (Pay Run)",
    "currencyLabel": "Tiền tệ (Currency)",
    "totalWorkdaysLabel": "Tổng ngày công",
    "totalWorkHoursLabel": "Tổng giờ công",
    "viewPayslipAttendanceLabel": "Xem chấm công của phiếu lương này",
    "sumWorkedHoursLabel": (p0) => `· ${p0} giờ`,
    "remainingSuffix": ", còn lại",
    "cancelPayslipLabel": "Huỷ phiếu lương",
    "deletePayslipLabel": "Xoá phiếu lương",
    "paidDateDiscardedMessage": "Ngày trả lương sẽ bị bỏ.",
    "erpApiPayslipsSearchRestartMessage": (p0, p1) => `ERP API trả về HTTP ${p0} tại ${p1}/hrm/hr/payslips/search (đã khởi động lại backend sau khi thêm API đọc phiếu lương chưa?)`,
    "paidSalaryForPayslipsMessage": (p0) => `Đã trả lương cho ${p0} phiếu lương.`,
    "selectPayslipLabel": "Chọn phiếu",
    "payslipRefLabel": (p0) => `Phiếu #${p0}`,
    "noPayslipsMatchSearch": "Không có phiếu lương nào khớp điều kiện tìm kiếm.",
    "referenceLabel": "Tham chiếu (Reference)",
    "payingSalaryLabel": "Đang trả lương…",
    "confirmSalaryPaymentLabel": "Xác nhận trả lương",
    "departmentNameRequired": "Tên phòng ban là bắt buộc.",
    "departmentSavedMessage": "Đã lưu phòng ban.",
    "rootDepartmentLabel": "(Phòng ban gốc)",
    "emptyParentDepartmentHint": "Để trống như form Odoo: phòng ban dùng chung mọi công ty (BE rơi xuống công ty đầu tiên khi tạo mới).",
    "employeeCountLabel": "Số nhân viên",
    "employeeCountHint": "Đếm từ nhân viên hiện tại trong phòng ban (stat button trên form Odoo) — chỉ đọc",
    "membersLabel": "Thành viên",
    "childDepartmentsLabel": "Phòng ban cấp dưới",
    "planCountLabel": "Số kế hoạch",
    "departmentActivityPlansHint": "Kế hoạch hoạt động gắn với phòng ban — chỉ đọc",
    "departmentDeletedMessage": (p0) => `Đã xóa (lưu trữ) phòng ban ${p0}.`,
    "departmentNameExample": "VD: Quản trị…",
    "parentDepartmentRefLabel": (p0) => `Phòng ban #${p0}`,
    "managerEmployeeRefLabel": (p0) => `Nhân viên #${p0}`,
    "departmentCompanyRefLabel": (p0) => `Công ty #${p0}`,
    "departmentStatusLabel": "Trạng thái phòng ban",
    "deleteDepartmentLabel": (p0) => `Xóa phòng ban ${p0}`,
    "noDepartmentsMatchSearch": "Không có phòng ban nào khớp điều kiện tìm kiếm.",
    "salaryRuleNameRequired": "Tên quy tắc lương là bắt buộc.",
    "salaryRuleCodeRequired": "Mã quy tắc lương là bắt buộc.",
    "salaryRuleStructureNotLoadedMessage": "Chưa tải được cấu trúc/nhóm/tag hiện tại của quy tắc từ ERP — hãy tải lại trang trước khi lưu.",
    "salaryRuleStructureRequired": "Quy tắc lương phải thuộc ít nhất một cấu trúc lương.",
    "pythonConditionRequired": "Điều kiện Python là bắt buộc khi điều kiện theo biểu thức Python.",
    "percentageBaseRequired": "Cơ sở tính phần trăm là bắt buộc khi tính theo phần trăm.",
    "salaryPercentageMustBeNumber": "Phần trăm tính lương phải là một số.",
    "fixedAmountMustBeNumber": "Giá trị cố định phải là một số.",
    "payrollPythonCodeRequired": "Mã Python tính lương là bắt buộc khi tính theo mã Python.",
    "quantityRequiredForComputation": "Số lượng là bắt buộc với cách tính này.",
    "inputSectionRequired": "Phần đầu vào là bắt buộc với quy tắc nhận đầu vào này.",
    "salaryRuleSavedMessage": "Đã lưu quy tắc lương.",
    "basedOnConditionLabel": "Dựa trên (điều kiện)",
    "computationMethodLabel": "Cách tính",
    "partnerCompanyPayableLabel": "Đối tác (khoản phải đóng của công ty)",
    "salaryRuleSectionLabel": "Phần (section)",
    "noInputSectionsHint": "Chưa có phần đầu vào nào trong hệ thống — có thể lưu để trống phần.",
    "defaultSelectionLabel": "Chọn mặc định",
    "computedFieldReadonlyHint": "Trường hệ thống tính (input_used_in_definition) — chỉ đọc",
    "showOnPayslipLabel": "Hiển thị trên phiếu lương",
    "showInPdfAdditionalInfoLabel": "Hiện trong mục thông tin bổ sung trên PDF",
    "titleOnlyLabel": "Chỉ là tiêu đề (Title only)",
    "boldLabel": "In đậm",
    "italicLabel": "In nghiêng",
    "underlineLabel": "Gạch chân",
    "indentedLabel": "Thụt đầu dòng (Indented)",
    "spaceAboveLabel": "Để trống phía trên (Space Above)",
    "hideAmountLabel": "Ẩn số tiền (Hide Amount)",
    "debitAccountLabel": "Tài khoản ghi Nợ",
    "noneLabel": "(Không)",
    "creditAccountLabel": "Tài khoản ghi Có",
    "debitLineVatTagLabel": "Tag thuế GTGT dòng Nợ",
    "creditLineVatTagLabel": "Tag thuế GTGT dòng Có",
    "splitOnNamesLabel": "Tách dòng bút toán theo tên (Split on names)",
    "excludedFromNetLabel": "Loại trừ khỏi số thực nhận (Excluded from Net)",
    "employeeOnJournalLineLabel": "Đặt nhân viên trên dòng bút toán",
    "analyticAllocationPageHint": "Hệ thống quản lý theo cấu hình phân bổ phân tích — trang này chỉ hiển thị để đối chiếu, giữ nguyên khi lưu",
    "salaryCategoriesLabel": "Nhóm lương (Categories)",
    "employerCostLabel": "Tính vào chi phí người sử dụng lao động (Employer Cost)",
    "analyticAllocationDialogHint": "Hệ thống quản lý theo cấu hình phân bổ phân tích — hộp thoại chỉ hiển thị để đối chiếu, giữ nguyên khi lưu",
    "addNewSalaryRuleLabel": "Thêm quy tắc lương mới",
    "attachDetachStructureHint": "Gắn/gỡ cấu trúc bằng bảng quy tắc ở trang cấu trúc lương",
    "salaryRuleDeletedMessage": (p0) => `Đã xóa (lưu trữ) quy tắc lương ${p0}.`,
    "salaryRuleNameExample": "VD: BASIC, Lương thực nhận…",
    "salaryStructureRefLabel": (p0) => `Cấu trúc #${p0}`,
    "salaryCategoryRefLabel": (p0) => `Nhóm #${p0}`,
    "partnerRefLabel": (p0) => `Đối tác #${p0}`,
    "countryRefLabel": (p0) => `Quốc gia #${p0}`,
    "salaryRuleStatusLabel": "Trạng thái quy tắc lương",
    "deleteSalaryRuleLabel": (p0) => `Xóa quy tắc lương ${p0}`,
    "noSalaryRulesMatchSearch": "Không có quy tắc lương nào khớp điều kiện tìm kiếm.",
    "openCreateProductFormLabel": "Mở form tạo sản phẩm mới",
    "productNameRequired": "Tên sản phẩm là bắt buộc.",
    "invalidSalePriceMessage": "Giá bán không hợp lệ (phải là số từ 0 trở lên).",
    "invalidCostPriceMessage": "Giá vốn không hợp lệ (phải là số từ 0 trở lên).",
    "createProductLabel": (p0) => `Tạo sản phẩm ${p0}`,
    "productSavedMessage": "Đã lưu sản phẩm.",
    "taxRefLabel": (p0) => `Thuế #${p0}`,
    "barcodeLabel": "Mã vạch",
    "displayedFromDataHint": "Hiển thị từ dữ liệu — chưa sửa qua API này",
    "uomRefLabel": (p0) => `Đơn vị #${p0}`,
    "costPriceLabel": "Giá vốn (chi phí)",
    "canBeSoldLabel": "Cho phép bán",
    "canBePurchasedLabel": "Cho phép mua",
    "notTrackedLabel": "Không theo dõi",
    "byLotLabel": "Theo lô",
    "bySerialNumberLabel": "Theo số sê-ri",
    "lotValuationLabel": "Định giá theo lô",
    "forecastQuantityLabel": "Số lượng dự kiến",
    "incomingLabel": "Sắp nhập",
    "outgoingLabel": "Sắp xuất",
    "productDetailsLabel": "Chi tiết sản phẩm",
    "inventoryLabel": "Tồn kho",
    "switchTabLabel": (p0) => `Chuyển tab ${p0}`,
    "openProductListLabel": "Mở danh sách sản phẩm",
    "searchForKeywordLabel": (p0) => `Tìm kiếm “${p0}”`,
    "productDeletedMessage": (p0) => `Đã xóa (lưu trữ) sản phẩm ${p0}.`,
    "archiveProductLabel": (p0) => `Lưu trữ sản phẩm ${p0}`,
    "showArchivedProductsLabel": "Hiện cả sản phẩm đã lưu trữ",
    "hideArchivedProductsLabel": "Ẩn sản phẩm đã lưu trữ",
    "productCategoryRefLabel": (p0) => `Danh mục #${p0}`,
    "productStatusLabel": "Trạng thái sản phẩm",
    "deleteProductLabel": (p0) => `Xóa sản phẩm ${p0}`,
    "noProductsMatchSearch": "Không có sản phẩm nào khớp điều kiện tìm kiếm.",
    "fromDateBeforeToDateMessage": "Từ ngày phải trước hoặc bằng Đến ngày.",
    "erpGeneralLedgerHttpErrorMessage": (p0, p1) => `ERP API trả về HTTP ${p0} tại ${p1}/acc/general-ledger`,
    "generalLedgerLabel": "Sổ cái chung",
    "openingBalanceLabel": "Số dư đầu kỳ",
    "noJournalEntriesInPeriod": "Không có bút toán nào trong kỳ đã chọn.",
    "generalLedgerTotalLabel": "Tổng sổ cái chung",
    "journalNameRequired": "Tên sổ nhật ký là bắt buộc.",
    "journalCodeRequired": "Mã sổ nhật ký là bắt buộc.",
    "invalidSequenceNumberMessage": "Số thứ tự không hợp lệ (phải là số nguyên từ 0 trở lên).",
    "journalSavedMessage": "Đã lưu sổ nhật ký.",
    "noDefaultAccountLabel": "(Không đặt tài khoản mặc định)",
    "separateRefundSequenceLabel": "Dãy số riêng cho hoàn tiền",
    "separatePaymentSequenceLabel": "Dãy số riêng cho thanh toán",
    "journalDeletedMessage": (p0) => `Đã xóa (lưu trữ) sổ nhật ký ${p0}.`,
    "journalNameExample": "VD: BNK1, Ngân hàng…",
    "journalAccountRefLabel": (p0) => `Tài khoản #${p0}`,
    "journalStatusLabel": "Trạng thái sổ nhật ký",
    "deleteJournalLabel": (p0) => `Xóa sổ nhật ký ${p0}`,
    "noJournalsMatchSearch": "Không có sổ nhật ký nào khớp điều kiện tìm kiếm.",
    "accountCodeRequired": "Mã tài khoản là bắt buộc.",
    "accountNameRequired": "Tên tài khoản là bắt buộc.",
    "accountSavedMessage": "Đã lưu tài khoản.",
    "allowReconcileLabel": "Cho phép đối soát (reconcile)",
    "deferredAccountLabel": "Tài khoản hoãn (deferred)",
    "deletedAccountArchivedMsg": (p0) => `Đã xóa (lưu trữ) tài khoản ${p0}.`,
    "accountCodeExample": "VD: 111, Tiền mặt…",
    "accountStatusLabel": "Trạng thái tài khoản",
    "deleteAccountLabel": (p0) => `Xóa tài khoản ${p0}`,
    "noAccountsMatchSearch": "Không có tài khoản nào khớp điều kiện tìm kiếm.",
    "taxNameRequired": "Tên thuế là bắt buộc.",
    "taxValueInvalid": "Giá trị thuế không hợp lệ (phải là số).",
    "taxSaved": "Đã lưu thuế.",
    "taxGroupLabel": (p0) => `Nhóm thuế #${p0}`,
    "taxValueLabel": "Giá trị thuế",
    "taxPercentHint": "Theo % với loại phần trăm; để trống = 0",
    "taxGroupByIdLabel": (p0) => `Nhóm thuế #${p0}`,
    "notSetKeepAllocationHint": "(Không đặt — giữ nguyên dòng phân bổ hiện có khi sửa)",
    "priceIncludesTaxLabel": "Giá đã bao gồm thuế",
    "deletedTaxArchivedMsg": (p0) => `Đã xóa (lưu trữ) thuế ${p0}.`,
    "taxGroupRefLabel": (p0) => `Nhóm thuế #${p0}`,
    "taxStatusLabel": "Trạng thái thuế",
    "deleteTaxLabel": (p0) => `Xóa thuế ${p0}`,
    "noTaxesMatchSearch": "Không có thuế nào khớp điều kiện tìm kiếm.",
    "currencyCodeRequired": "Mã tiền tệ là bắt buộc.",
    "currencyCodeMaxLength": "Mã tiền tệ tối đa 3 ký tự (mã ISO 4217).",
    "currencySymbolRequired": "Ký hiệu tiền tệ là bắt buộc.",
    "roundingInvalid": "Làm tròn không hợp lệ (phải là số lớn hơn 0).",
    "numericIsoCodeInvalid": "Mã ISO số không hợp lệ (phải là số nguyên).",
    "currencySaved": "Đã lưu tiền tệ.",
    "currencyCodeIsoLabel": "Mã tiền tệ (ISO)",
    "currencyCodeMaxHint": "Tối đa 3 ký tự, vd VND, USD",
    "roundingLabel": "Làm tròn (rounding)",
    "roundingEmptyDefaultHint": "Để trống = 0.01",
    "autoCalculatedFromRounding": "Tự tính từ Làm tròn",
    "currencyUnitTextLabel": "Đơn vị tiền (text)",
    "minorCurrencyUnitLabel": "Đơn vị tiền lẻ (xu)",
    "numericIsoCodeLabel": "Mã ISO số",
    "beforeAmountLabel": "Trước số tiền",
    "afterAmountLabel": "Sau số tiền",
    "deletedCurrencyArchivedMsg": (p0) => `Đã xóa (lưu trữ) tiền tệ ${p0}.`,
    "currencyStatusLabel": "Trạng thái tiền tệ",
    "deleteCurrencyLabel": (p0) => `Xóa tiền tệ ${p0}`,
    "noCurrenciesMatchSearch": "Không có tiền tệ nào khớp điều kiện tìm kiếm.",
    "jobPositionNameRequired": "Tên vị trí công việc là bắt buộc.",
    "companyRequired": "Công ty là bắt buộc.",
    "hiringTargetNonNegative": "Mục tiêu tuyển phải là số không âm.",
    "jobPositionSaved": "Đã lưu vị trí công việc.",
    "jobPositionExample": "VD: Quản lý Sales",
    "recruiterLabel": "Chuyên viên tuyển dụng",
    "hiringTargetEmployeesLabel": "Mục tiêu tuyển (nhân viên)",
    "jobDescriptionLabel": "Mô tả công việc",
    "keepRawHtmlHint": "Giữ nguyên văn HTML như dữ liệu Odoo (chưa có trình soạn thảo giàu văn bản)",
    "requirementsLabel": "Yêu cầu",
    "currentEmployeesCountHint": "Đếm từ nhân viên hiện tại theo vị trí — chỉ đọc",
    "expectedTotalLabel": "Tổng số dự kiến",
    "expectedTotalFormulaHint": "Hiện tại + mục tiêu tuyển như phép tính của Odoo — chỉ đọc",
    "companyCountryCodeLabel": "Mã quốc gia công ty",
    "employeesInPositionLabel": "Nhân viên thuộc vị trí",
    "expectedSkillsLabel": "Kỹ năng mong đợi",
    "jobSkillLinesReadOnlyHint": "Dòng kỹ năng hr.job.skill — chỉ đọc (chưa sửa dòng kỹ năng trên trang này)",
    "deletedJobPositionArchivedMsg": (p0) => `Đã xóa (lưu trữ) vị trí công việc ${p0}.`,
    "departmentRefLabel": (p0) => `Phòng ban #${p0}`,
    "employeeTypeRefLabel": (p0) => `Loại nhân viên #${p0}`,
    "jobPositionStatusLabel": "Trạng thái vị trí công việc",
    "deleteJobPositionLabel": (p0) => `Xóa vị trí công việc ${p0}`,
    "noJobPositionsMatchSearch": "Không có vị trí công việc nào khớp điều kiện tìm kiếm.",
    "nothingToPayLabel": "Không có gì để thanh toán",
    "awaitingBillLabel": "Chờ hoá đơn",
    "fullyPaidLabel": "Đã thanh toán hết",
    "goodsNotReceivedLabel": "Chưa nhận hàng",
    "partiallyReceivedLabel": "Đã nhận một phần",
    "fullyReceivedLabel": "Đã nhận đủ",
    "approvalDateLabel": "Ngày phê duyệt",
    "receiptStatusLabel": "Trạng thái nhận hàng",
    "requestForQuotationRefLabel": (p0) => `Yêu cầu báo giá #${p0}`,
    "sendRfqLabel": "Gửi RFQ",
    "rfqSentToVendorMsg": "Đã gửi RFQ cho nhà cung cấp.",
    "requestApprovalLabel": "Yêu cầu phê duyệt",
    "purchaseApprovalRequestedMsg": "Đã gửi yêu cầu phê duyệt đơn mua.",
    "approveOrderLabel": "Phê duyệt đơn hàng",
    "purchaseOrderApprovedConfirmedMsg": "Đã phê duyệt và xác nhận đơn mua.",
    "purchaseOrderConfirmedMsg": "Đã xác nhận đơn mua hàng.",
    "cannotCreatePurchaseBillMsg": "Chưa lập được hoá đơn mua: mọi dòng đã khớp số dư theo phương thức hoá đơn của sản phẩm (theo số đặt hoặc đã nhận) — phần lệch còn lại chỉ so với tổng số đặt",
    "createPurchaseBillForDifference": "Tạo hoá đơn mua / chứng từ hoàn theo chênh lệch đơn–hoá đơn",
    "cancelRfqLabel": "Hủy yêu cầu báo giá",
    "backToRfqHint": "Đưa về yêu cầu báo giá: sửa lượng theo hoá đơn mua rồi xác nhận lại (tăng: sinh phiếu nhập bổ sung phần tăng; giảm dưới đã nhập: sinh phiếu giao trả phần vượt)",
    "backToRfqMsg": "Đã đưa đơn về yêu cầu báo giá — sửa lượng dòng (tăng/giảm đều được) rồi bấm Xác nhận để sinh phiếu nhập bổ sung phần tăng hoặc phiếu giao trả phần vượt đã nhập.",
    "resetToDraftLabel": "Đặt lại nháp",
    "rfqResetToDraftMsg": "Đã đặt lại yêu cầu báo giá thành nháp.",
    "confirmDeleteRfqPermanently": (p0) => `Bạn có chắc muốn xóa hẳn ${p0}? Thao tác này không thể hoàn tác.`,
    "confirmCancelRfq": (p0) => `Bạn có chắc muốn hủy ${p0}? Đơn đã hủy có thể đặt lại nháp hoặc xóa hẳn.`,
    "rfqCancelledMsg": "Đã hủy yêu cầu báo giá.",
    "deletedCancelledRfqMsg": (p0) => `Đã xóa yêu cầu báo giá đã hủy ${p0}.`,
    "draftRfqLabel": "Nháp (RFQ)",
    "deleteRfqByNameLabel": (p0) => `Xóa yêu cầu báo giá ${p0}`,
    "noRfqsMatchFilter": "Không có yêu cầu báo giá nào khớp điều kiện lọc.",
    "hoursMinutesDuration": (p0, p1) => `${p0} giờ ${p1} phút`,
    "hoursDuration": (p0) => `${p0} giờ`,
    "minutesDuration": (p0) => `${p0} phút`,
    "sundayLabel": "Chủ Nhật",
    "mondayLabel": "Thứ Hai",
    "tuesdayLabel": "Thứ Ba",
    "wednesdayLabel": "Thứ Tư",
    "thursdayLabel": "Thứ Năm",
    "fridayLabel": "Thứ Sáu",
    "saturdayLabel": "Thứ Bảy",
    "httpErrorAtUrl": (p0, p1) => `HTTP ${p0} tại ${p1}`,
    "hrLeaveApproverLabel": "Nhân sự phụ trách ngày nghỉ duyệt",
    "managerLeaveApproverLabel": "Quản lý nghỉ phép duyệt",
    "hrAndManagerTwoLevelApproval": "Nhân sự và quản lý cùng duyệt (2 bậc)",
    "leaveDaysLabel": (p0) => `${p0} ngày`,
    "remainingLeaveDaysLabel2": (p0) => `${p0} ngày`,
    "warehouseReceiptLowerLabel": "phiếu nhập kho",
    "deliveryLabel": "Giao hàng",
    "deliverySlipLabel": "phiếu giao hàng",
    "internalTransferLabel": "Chuyển kho nội bộ",
    "warehouseFlowLabel": "Luồng kho",
    "internalTransferSlipLabel": "phiếu chuyển kho nội bộ",
    "keepPartialLabel": "Giữ một phần",
    "alwaysPresentLabel": "Luôn áp dụng (Always Present)",
    "inputValueLabel": "Giá trị đầu vào (Input Value)",
    "domainLabel2": "Miền (Domain)",
    "pythonExpressionLabel": "Biểu thức Python",
    "pythonCodeLabel2": "Mã Python",
    "alwaysVisibleLabel": "Luôn hiện (Always)",
    "neverVisibleLabel": "Không bao giờ hiện (Never)",
    "ifResultNotZeroLabel": "Nếu kết quả khác 0 (If Result is not zero)",
    "availableVariablesHint": "Biến khả dụng: payslip, employee, version, company, result_rules, categories, worked_days, inputs.",
    "conditionAndPayrollOutputHint": "Đầu ra điều kiện: result (boolean). Đầu ra tính lương: result (số tiền gốc), result_rate (mặc định 100.0),",
    "payrollOutputFormulaHint": "result_qty (mặc định 1), result_name; tổng = result * result_rate / 100 * result_qty.",
    "accountDetailsTitle": "Chi tiết tài khoản",
    "payrollStructureDetailsTitle": "Chi tiết cấu trúc lương",
    "categoryDetailsTitle": "Chi tiết danh mục",
    "workingScheduleDetailsTitle": "Chi tiết lịch làm việc",
    "employeeTypeDetailsTitle": "Chi tiết loại nhân viên",
    "workEntryTypeDetailsTitle": "Chi tiết loại thời gian",
    "leaveDetailsTitle": "Chi tiết ngày nghỉ",
    "allocationDetailsTitle": "Chi tiết phân bổ",
    "employeeDetailsTitle": "Chi tiết nhân viên",
    "salaryRuleGroupDetailsTitle": "Chi tiết nhóm quy tắc lương",
    "departmentDetailsTitle": "Chi tiết phòng ban",
    "salaryRuleDetailsTitle": "Chi tiết quy tắc lương",
    "editSalaryRuleTitle": "Sửa quy tắc lương",
    "journalDetailsTitle": "Chi tiết sổ nhật ký",
    "taxDetailsTitle": "Chi tiết thuế",
    "currencyDetailsTitle": "Chi tiết tiền tệ",
    "jobPositionDetailsTitle": "Chi tiết vị trí công việc",
    "newPayrollStructureNote": (p0) => `Cấu trúc lương mới sẽ được tạo qua POST ${p0}/api/config/payroll-structures. Tên, loại cấu trúc và sổ nhật ký lương là bắt buộc.`,
    "newProductCategoryNote": (p0) => `Danh mục mới sẽ được tạo qua POST ${p0}/api/config/product-categories. Chỉ tên danh mục là bắt buộc.`,
    "newWorkingScheduleNote": (p0) => `Lịch làm việc mới sẽ được tạo qua POST ${p0}/api/config/resource-calendars. Chỉ tên lịch là bắt buộc; khai các dòng giờ ở tab Giờ làm việc.`,
    "newWorkEntryTypeNote": (p0) => `Loại thời gian mới sẽ được tạo qua POST ${p0}/api/config/work-entry-types. Tên và mã là bắt buộc; mã dùng làm tham chiếu trong quy tắc lương.`,
    "newEmployeeNote": (p0) => `Nhân viên mới sẽ được tạo qua POST ${p0}/api/config/employees. Chỉ họ tên là bắt buộc.`,
    "newProductNote": (p0) => `Sản phẩm mới sẽ được tạo qua POST ${p0}/api/config/products (cả mẫu sản phẩm và dòng sản phẩm tương ứng). Chỉ tên sản phẩm là bắt buộc.`,
    "newJournalNote": (p0) => `Sổ nhật ký mới sẽ được tạo qua POST ${p0}/api/config/journals. Tên và mã sổ là bắt buộc; mã không được trùng với sổ nhật ký khác.`,
    "newAccountNote": (p0) => `Tài khoản mới sẽ được tạo qua POST ${p0}/api/config/accounts. Mã và tên tài khoản là bắt buộc; mã không được trùng với tài khoản khác.`,
    "newTaxNote": (p0) => `Thuế mới sẽ được tạo qua POST ${p0}/api/config/taxes. Chỉ tên thuế là bắt buộc.`,
    "newCurrencyNote": (p0) => `Tiền tệ mới sẽ được tạo qua POST ${p0}/api/config/currencies. Mã (ISO, tối đa 3 ký tự) và ký hiệu là bắt buộc; số thập phân tự tính từ Làm tròn.`,
    "deleteJournalEntryPrefix": "Bạn có chắc muốn xóa bút toán đã hủy",
    "deletePayrollStructurePrefix": "Bạn có chắc muốn xóa cấu trúc lương",
    "deleteWorkingSchedulePrefix": "Bạn có chắc muốn xóa lịch làm việc",
    "deleteWorkEntryTypePrefix": "Bạn có chắc muốn xóa loại thời gian",
    "deleteLeaveRequestPrefix": "Bạn có chắc muốn xóa đơn nghỉ",
    "deleteAllocationPrefix": "Bạn có chắc muốn xóa phân bổ",
    "deleteEmployeePrefix": "Bạn có chắc muốn xóa nhân viên",
    "deleteSalaryRuleGroupPrefix": "Bạn có chắc muốn xóa nhóm quy tắc lương",
    "deleteDepartmentPrefix": "Bạn có chắc muốn xóa phòng ban",
    "deleteSalaryRulePrefix": "Bạn có chắc muốn xóa quy tắc lương",
    "deleteProductPrefix": "Bạn có chắc muốn xóa sản phẩm",
    "deleteJournalPrefix": "Bạn có chắc muốn xóa sổ nhật ký",
    "deleteAccountPrefix": "Bạn có chắc muốn xóa tài khoản",
    "deleteTaxPrefix": "Bạn có chắc muốn xóa thuế",
    "deleteCurrencyPrefix": "Bạn có chắc muốn xóa tiền tệ",
    "deleteJobPositionPrefix": "Bạn có chắc muốn xóa vị trí công việc",
    "deleteRfqCancelledPrefix": "Bạn có chắc muốn xóa yêu cầu báo giá đã hủy",
    "cancelJournalEntryPrefix": "Bạn có chắc muốn hủy bút toán",
    "resetJournalEntryPrefix": "Bạn có chắc muốn đưa bút toán",
    "resetJournalEntrySuffix": "về trạng thái Nháp?",
    "archivePayrollStructureNote": "ERP không xóa cứng cấu trúc lương: cấu trúc lương sẽ được lưu trữ (active = false) qua POST /api/config/payroll-structures/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveWorkingScheduleNote": "ERP không xóa cứng lịch làm việc: lịch làm việc sẽ được lưu trữ (active = false) qua POST /api/config/resource-calendars/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveWorkEntryTypeNote": "ERP không xóa cứng loại thời gian: loại thời gian sẽ được lưu trữ (active = false) qua POST /api/config/work-entry-types/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveEmployeeNote": "ERP không xóa cứng nhân viên: nhân viên sẽ được lưu trữ (active = false) qua POST /api/config/employees/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveSalaryRuleGroupNote": "ERP không xóa cứng nhóm quy tắc lương: nhóm sẽ được lưu trữ (active = false) qua POST /api/config/salary-rule-categories/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveDepartmentNote": "ERP không xóa cứng phòng ban: phòng ban sẽ được lưu trữ (active = false) qua POST /api/config/departments/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveSalaryRuleNote": "ERP không xóa cứng quy tắc lương: quy tắc lương sẽ được lưu trữ (active = false) qua POST /api/config/salary-rules/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveProductNote": "ERP không xóa cứng sản phẩm: sản phẩm sẽ được lưu trữ (active = false) qua POST /api/config/products/{id}/archive và không còn xuất hiện trong danh sách mặc định. Mẫu sản phẩm (template) đi kèm cũng được lưu trữ theo.",
    "archiveJournalNote": "ERP không xóa cứng sổ nhật ký: sổ nhật ký sẽ được lưu trữ (active = false) qua POST /api/config/journals/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveAccountNote": "ERP không xóa cứng tài khoản: tài khoản sẽ được lưu trữ (active = false) qua POST /api/config/accounts/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveTaxNote": "ERP không xóa cứng thuế: thuế sẽ được lưu trữ (active = false) qua POST /api/config/taxes/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveCurrencyNote": "ERP không xóa cứng tiền tệ: tiền tệ sẽ được lưu trữ (active = false) qua POST /api/config/currencies/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "archiveJobPositionNote": "ERP không xóa cứng vị trí công việc: vị trí sẽ được lưu trữ (active = false) qua POST /api/config/jobs/{id}/archive và không còn xuất hiện trong danh sách mặc định.",
    "accountSystemHeading": "Hệ thống tài khoản",
    "taxSystemHeading": "Hệ thống thuế",
    "currencySystemHeading": "Hệ thống tiền tệ",
    "rfqHeading": "Yêu cầu báo giá",
    "previousPeriodParen": (p0) => `Kỳ trước (${p0})`,
    "thisQuotationName": "báo giá này",
    "thisRfqName": "yêu cầu báo giá này",
    "quotationDeleteDraftCancelledOnlyNote": "Chỉ báo giá nháp hoặc đã hủy mới xóa được (DELETE /acc/sale-orders/{id}); báo giá có phiếu giao hàng sẽ bị BE chặn xóa.",
    "rfqDeleteCancelledOnlyNote": "Chỉ yêu cầu báo giá ở trạng thái Đã hủy mới xóa được (DELETE /acc/purchase-orders/{id}); đơn còn phiếu nhập kho sẽ bị BE chặn xóa.",
    "journalEntryDeleteListNote": "Chỉ bút toán ở trạng thái Đã hủy mới xóa được (DELETE /acc/journal-entries/{id}); bút toán nháp phải hủy trước ở trang chi tiết rồi mới xóa được.",
    "journalLinesSaveNote": "Bấm Lưu dòng (đĩa mềm) hoặc Ghi sổ để hệ thống tính lại thuế, tổng tiền, dòng công nợ và định giá kho (COGS/152) theo các dòng trên. Thuế của dòng đã có bị khoá (không sửa/bỏ thuế) và hoá đơn đã có dòng không thêm được dòng hàng mới — muốn có hàng mới, thêm sản phẩm đó trên đơn gốc (đưa về báo giá → thêm dòng → Xác nhận lại) hoặc lập hoá đơn mới từ đơn. Số lượng tồn kho vật lý chỉ thay đổi qua phiếu nhập/xuất kho.",
    "journalCreateSaveFirstNote": "Nhấn nút Lưu (icon đĩa mềm ở header) để lưu bút toán nháp trước; lưu xong nút Ghi sổ (icon ổ khoá) mới hiện để ghi sổ (số chứng từ được cấp khi ghi sổ).",
    "reconciledPaymentEntryEditNote": "Bút toán thanh toán đã đối soát: đổi tài khoản, số tiền hoặc ngày của dòng đã đối soát rồi lưu sẽ gỡ đối soát với hoá đơn/bill liên quan (hoá đơn về chưa thanh toán hoặc thanh toán một phần); chỉ sửa diễn giải, đối tác hoặc ngày đến hạn thì đối soát giữ nguyên.",
    "draftInvoiceLinesEditNote": "Hoá đơn/bill/chứng từ hoàn nháp: sửa dòng hàng hoá ở tab Chi tiết hoá đơn rồi bấm Lưu dòng (đĩa mềm) hoặc Ghi sổ để hệ thống tính lại thuế/tổng/công nợ. Nếu lượng vượt số đặt của gia đình đơn, hãy mở đơn gốc từ dòng cảnh báo để đưa về báo giá, sửa lượng rồi xác nhận lại (sinh phiếu giao/nhập bổ sung phần tăng). Đưa về nháp từ trạng thái đã ghi sổ sẽ gỡ đối soát với các chứng từ thanh toán liên quan (chứng từ thanh toán giữ nguyên).",
    "journalResetToDraftNote": "Sau khi đưa về nháp sẽ sửa được bút toán; muốn xóa phải hủy bút toán trước rồi mới xóa được. Số chứng từ đã cấp được giữ nguyên và dùng lại khi ghi sổ lần sau nếu BE cho phép.",
    "postedInvoiceResetToDraftNote": "Riêng hoá đơn/bill/chứng từ hoàn đã ghi sổ: đối soát với các chứng từ thanh toán liên quan sẽ bị gỡ khi đưa về nháp (chứng từ thanh toán giữ nguyên, hiện đã gỡ đối soát ở trang Chứng từ thanh toán). Sau khi ghi sổ lại, dùng nút Đối soát để đối soát với thanh toán cũ nếu phù hợp, hoặc tạo chứng từ thanh toán mới.",
    "journalCancelNote": "Sau khi hủy, bút toán chuyển sang Đã hủy và nút Xóa sẽ xuất hiện để xóa hẳn; vẫn có thể đưa về nháp bằng nút Đưa về nháp nếu muốn sửa tiếp.",
    "journalDeleteNote": "Thao tác này xóa cứng bút toán đã hủy qua DELETE /acc/journal-entries/{id} và không thể hoàn tác.",
    "allocatedAmountLabel": (p0) => `Số tiền phân bổ (${p0})`,
    "noJournalEntryYetNote": "Chưa có bút toán — bút toán thanh toán sẽ được tạo khi ghi sổ chứng từ.",
    "unreconciledPaymentAlert": (p0, p1) => `Chứng từ này hiện không còn đối soát với ${p0} liên quan (số đã đối soát hiện tại: ${p1}). Nếu không còn cần nữa, có thể xoá hẳn chứng từ này bằng nút thùng rác ở header — bút toán thanh toán gắn kèm và liên kết hoá đơn sẽ bị xoá theo.`,
    "partlyReconciledPaymentAlert": (p0, p1, p2) => `Chứng từ này mới đối soát ${p0} trên tổng ${p1} — còn dư ${p2} chưa đối soát, vẫn áp tiếp được cho hoá đơn cùng khách ở khối “Dư có chưa phân bổ” trên trang hoá đơn hoặc qua màn hình Đối soát.`,
    "cancelledDocumentCannotPost": "Chứng từ đã hủy không ghi sổ được nữa.",
    "deletePaymentDocSideEffects": "Bút toán thanh toán gắn kèm và liên kết hoá đơn liên quan sẽ bị xoá theo, không khôi phục được.",
    "oneLineSelectedNote": "Đã chọn 1 dòng — chọn thêm một dòng đối ứng (một bên Nợ, một bên Có cùng tài khoản công nợ và đối tác).",
    "reconcileMinResidualNote": "(min của hai phần còn nợ).",
    "reconcileBetweenWord": "giữa",
    "reconcileCreatedNote": "Đối soát được tạo từ thao tác này; trạng thái thanh toán của các hoá đơn liên quan sẽ được tính lại theo phần còn nợ sau đối soát.",
    "attendanceDayTitle": (p0, p1) => `Chấm công — ${p0} · ${p1}`,
    "normalWorkHoursValue": (p0) => `Ngày công thường: ${p0}`,
    "overtimeHoursValue": (p0) => `Tăng ca: ${p0}`,
    "scheduledLeaveHoursValue": (p0) => `Nghỉ theo lịch: ${p0}`,
    "showingAttendanceOfPrefix": "Đang hiển thị chấm công của",
    "forPayslipFragment": "cho phiếu lương",
    "payslipPeriodRangeLabel": (p0, p1) => `· Kỳ ${p0} → ${p1}`,
    "lockedPayslipAttendanceNote": "— chỉ phần chấm công đã sinh phiếu này, tháng và nhân viên đã khóa theo phiếu.",
    "monthlyTotalLabel": (p0) => `Tổng tháng ${p0}`,
    "jobStartedDurationLine": (p0, p1) => `Bắt đầu: ${p0} · Thời lượng: ${p1}`,
    "gateCheckLine": (p0, p1) => `Cổng kiểm: ${p0} (${p1})`,
    "testRunIntroNote": "Chạy kiểm thử song song ERP↔Odoo ngay từ giao diện: run core chạy toàn bộ một lần, run extension chạy từng bước N(x) riêng lẻ. Chỉ một lần chạy tại một thời điểm — trang tự khóa các nút chạy còn lại trong lúc đang chạy và tự cập nhật kết quả tới khi hoàn thành hoặc thất bại. Xong xuôi, đối chiếu số liệu trên các trang nghiệp vụ (Bút toán, Chấm công, Phiếu lương…) của frontend.",
    "runStatusLoadFailed": (p0) => `Không đọc được trạng thái lần chạy: ${p0}`,
    "coreRunDescription": "Chạy toàn bộ core chain của ERP (đối chiếu sổ sách/chứng từ hai hệ, cổng kết luận “ALL MATCH: true”; BE chạy harness không truyền mode — chuỗi canonical luôn ở chế độ mixed, phía máy chủ tự dừng tiến trình sau 120 phút). Lần chạy này có thể mất nhiều phút — trang vẫn mở được các trang khác trong lúc chờ kết quả ở đây.",
    "coreRunningLabel": (p0) => `Run core đang chạy… (${p0})`,
    "extensionRunDescription": "Chọn một bước N(x) rồi bấm nút chạy ở hàng của bước đó: BE chỉ chạy bước đó (kèm chuẩn bị nền của harness, cổng “CHAIN ALL MATCH (every snapshot): true”, tối đa 60 phút một bước phía BE) và báo thành công/thất bại ngay trên hàng. Mỗi bước chạy độc lập, không cần chạy cả chuỗi extension; danh mục bước do BE tra từ harness tại runtime nên thêm/bớt bước ở harness là tự có ở đây (bấm nút tải lại cạnh ô tìm nếu vừa sửa harness).",
    "stepRunDetailsHeading": (p0, p1) => `Chi tiết lần chạy bước ${p0} (${p1})`,
    "lineFallbackLabel": "một dòng",
    "serialNumberWord": "số serial",
    "lotNumberWord": "số lot",
    "trackedLotSerialNote": "Một số sản phẩm theo dõi lot/serial: ô Lot/Serial đã điền sẵn các lot/serial đã giữ chỗ ở phiếu giao/chuyển nội bộ — sửa khi cần đổi lot giao, hoặc nhập số lot/các số serial cách nhau bởi dấu phẩy/khoảng trắng ở phiếu nhập.",
    "shortagesPrefix": "Không có hàng: chưa giữ đủ cho",
    "reservationShortageSuffix": ". Hàng về kho sẽ được giữ thêm khi bấm Kiểm tra giữ chỗ; xác nhận phiếu sẽ giao phần đã giữ và tạo backorder phần còn lại nếu chọn tạo backorder.",
    "doneQtyEmptyNote": "Số lượng thực hiện để trống/0 nghĩa là dòng đó chưa xử lý ở lần xác nhận này; phần còn lại sẽ nằm trên phiếu backorder nếu chọn tạo backorder ở hộp xác nhận.",
    "pickingAutoCreatedNote": "Phiếu kho sinh tự động từ đơn mua/đơn bán đã xác nhận: nhập hàng làm tăng tồn kho và số lượng đã nhận trên đơn mua; giao hàng làm giảm tồn kho và tăng số lượng đã giao trên đơn bán. Phiếu đã hoàn thành muốn sửa sai thì tạo phiếu trả hàng chứ không sửa trực tiếp.",
    "confirmPickingPrefix": (p0) => `Bạn có chắc muốn xác nhận ${p0}`,
    "cancelPickingPrefix": (p0) => `Bạn có chắc muốn hủy ${p0}`,
    "createReturnForPickingPrefix": (p0) => `Tạo phiếu trả cho ${p0}`,
    "pickingStockUpdateSuffix": "? Tồn kho sẽ được cập nhật theo số lượng đã thực hiện trên từng dòng.",
    "pickingCancelledSuffix": "? Phiếu đã hủy không xác nhận được nữa; tồn kho không thay đổi.",
    "returnQtyNotExceedSuffix": "— số lượng trả không được vượt quá số đã thực hiện trên từng dòng gốc.",
    "internalTransferNeedsTwoWarehousesNote": (p0) => `Hệ thống hiện chỉ có ${p0} kho nội bộ — chuyển nội bộ cần ít nhất hai kho nội bộ khác nhau (tạo thêm kho ở mục cấu hình trước).`,
    "payslipCreateAutoComputeNote": "Phiếu lương sau khi tạo sẽ tự tính dòng lương theo cấu trúc lương gắn trực tiếp trên nhân viên (không qua loại cấu trúc). Backend yêu cầu mỗi dòng nhập liệu phải có Input Type ID — nếu cấu trúc lương không cấu hình cho phép các loại nhập liệu này, ERP sẽ trả lỗi rõ ràng.",
    "noInputLinesNote": "Không có dòng nhập liệu nào — phiếu sẽ chỉ gồm ngày công và dòng lương theo cấu trúc lương.",
    "payslipAttendanceLoadFailedNote": "Chưa tải được chấm công trong kỳ của phiếu này từ ERP — số liệu chấm công bên dưới có thể đang thiếu.",
    "noAttendanceShiftsInPeriodNote": "Không có ca chấm công nào của nhân viên trong kỳ này. Nhân viên tính lương theo lịch làm việc (không theo chấm công thật) vẫn có dòng ngày công từ giờ chuẩn của lịch — xem tab Ngày công.",
    "noPayslipJournalEntryNote": "Phiếu này chưa có bút toán lương — bút toán được sinh khi phiếu được tính từ các dòng lương có cấu hình tài khoản Nợ/Có, thiếu cấu hình thì ghi cặp dòng theo lương thực nhận.",
    "payslipJournalEntryLoadFailed": (p0) => `Chưa tải được chi tiết bút toán #${p0} từ ERP — chỉ hiện được thông tin trên phiếu; mở bút toán để xem đầy đủ.`,
    "paidInFullLabel": "Đã thanh toán đủ",
    "payslipComputeDialogNote": "Hệ thống tính lại ngày công và các dòng lương của phiếu nháp theo chấm công/cấu hình hiện tại, đồng thời sinh bút toán lương nháp mới thay bút toán cũ. Dòng nhập liệu giữ nguyên. Chỉ áp dụng cho phiếu nháp chưa ghi sổ bút toán và chưa đối soát với chứng từ ngoài.",
    "payslipValidateDialogNote": "Phiếu sẽ sang trạng thái validated và bút toán lương (nếu có) sẽ được ghi sổ. Xác nhận không tự đưa phiếu sang Đã trả — trạng thái Đã trả chỉ phát sinh khi thanh toán/đối soát (nút Thanh toán hoặc Đối soát trên phiếu này đưa sang trang tương ứng của phiếu, hoặc đăng ký/đối soát tay). Các dòng lương giữ nguyên như đã tính khi tạo phiếu (chưa tính lại).",
    "payslipDraftDialogNote": "Phiếu sẽ về trạng thái draft và bút toán lương (nếu có) sẽ về nháp. Đối soát với các chứng từ thanh toán lương liên quan sẽ bị gỡ — chứng từ thanh toán không bị xoá, vẫn liên kết với phiếu và dùng lại được khi thanh toán lại sau khi xác nhận; đối soát khấu trừ nội bộ trong bút toán lương giữ nguyên.",
    "payslipCancelDialogNote": "Phiếu sẽ sang trạng thái cancel; bút toán lương sẽ bị huỷ và gỡ mọi đối soát. Các chứng từ thanh toán lương liên quan (nếu có) sẽ thành đã gỡ đối soát và xoá được ở trang Chứng từ thanh toán. Phiếu đã huỷ là trạng thái cuối, chỉ còn Xoá hẳn.",
    "irreversibleActionNote": "Hành động không hoàn tác được.",
    "relatedPaymentsDeletedWithLabel": (p0, p1) => ` và ${p0} chứng từ thanh toán liên quan (${p1}) sẽ bị xoá kèm`,
    "paySelectedPayslipsLabel": (p0) => `Trả lương (${p0})`,
    "loadedPayslipsTotalLabel": (p0) => `Tổng cộng (${p0} phiếu đã tải)`,
    "payForPayslipsTitle": (p0) => `Trả lương cho ${p0} phiếu lương`,
    "leaveEditOnlyPendingNote": "Đơn nghỉ chỉ sửa được khi đang chờ duyệt (như form Odoo); ở trạng thái hiện tại form chỉ xem, các nút hành động phía trên vẫn thao tác được theo trạng thái.",
    "approvedLeaveCannotDeleteNote": "Đơn đã duyệt không xóa trực tiếp được qua đường này; đơn chưa duyệt sẽ bị xóa hẳn khỏi hệ thống.",
    "fromWord": "từ",
    "toWord": "đến",
    "approvedLeaveOfEmployee": (p0) => `Đã duyệt đơn nghỉ của ${p0}.`,
    "rejectedLeaveOfEmployee": (p0) => `Đã từ chối đơn nghỉ của ${p0}.`,
    "allocationEditBlockedNote": "Phân bổ đã duyệt hoặc đã từ chối không sửa trực tiếp được trên form này (đúng như form phân bổ của Odoo); muốn xóa thì từ chối trước rồi xóa nếu cần.",
    "allocationDeleteOnlyPendingNote": "Chỉ xóa được phân bổ đang chờ duyệt hoặc đã từ chối; phân bổ đã duyệt phải từ chối trước.",
    "approvedAllocationOfEmployee": (p0) => `Đã duyệt phân bổ của ${p0}.`,
    "rejectedAllocationOfEmployee": (p0) => `Đã từ chối phân bổ của ${p0}.`,
    "daysWord": "ngày",
    "currentAttendanceLabel": (p0) => `Chấm công hiện tại: ${p0}`,
    "employeePersonalInfoCreateNote": "Các thông tin cá nhân khác sẽ hiển thị tại tab này sau khi nhân viên được tạo. Lưu ý: API cấu hình nhân viên hiện chưa nhận các trường thông tin cá nhân nên nhóm này chỉ để xem.",
    "employeeAttendanceTabCreateNote": "Thông tin chấm công và nghỉ phép sẽ hiển thị tại tab này sau khi nhân viên được tạo.",
    "workingScheduleAttendanceLinesNote": "Các khung giờ làm việc của lịch này. Bật “Theo thời lượng” cho dòng cả ngày tính theo số giờ (như lịch 40 giờ/tuần), tắt để khai giờ bắt đầu–kết thúc từng ca.",
    "workingScheduleLinesLoadFailedNote": "Chưa tải được dòng giờ làm việc nào của lịch này — lưu ngay sẽ thay toàn bộ dòng giờ bằng danh sách trống. Hãy tải lại trang trước khi lưu nếu lịch này vốn có khung giờ.",
    "attendanceLinesTotalLabel": (p0, p1) => `Tổng: ${p0} giờ trên ${p1} ngày`,
    "workEntryTypePayrollImpactNote": "Định nghĩa loại thời gian này ảnh hưởng tới phiếu lương và tính lương như thế nào.",
    "salaryRuleGroupsLoadFailedNote": "Chưa đọc được nhóm quy tắc lương hiện tại từ ERP — các ô nhóm lương đang khoá và sẽ giữ nguyên khi lưu.",
    "workEntryTypeConfigNote": "Cấu hình phê duyệt, phân bổ và quản lý đơn nghỉ cho loại thời gian này.",
    "payrollStructureSaveFirstNote": "Lưu cấu trúc lương trước rồi mới gắn và sửa quy tắc lương được (đúng hành vi form Odoo).",
    "payrollStructureRulesLoadFailedNote": "Chưa tải được danh sách quy tắc hiện tại của cấu trúc từ ERP — nút gắn/gỡ đang khoá và khi lưu sẽ giữ nguyên tập quy tắc đã gắn. Hãy tải lại trang trước khi thay đổi quy tắc.",
    "payrollStructureRulesTableNote": "Bảng chỉ hiển thị dạng chữ — bấm vào một dòng để sửa quy tắc trong hộp thoại (thiết kế như trang chi tiết Quy tắc lương); thay đổi áp dụng vào bảng và chỉ ghi xuống ERP khi bấm Lưu cấu trúc lương. Gỡ khỏi cấu trúc không xoá bản ghi quy tắc.",
    "applyRuleChangesToTableNote": "Áp dụng thay đổi vào dòng quy tắc trong bảng — chỉ ghi xuống ERP khi bấm Lưu cấu trúc lương.",
    "ruleGroupsTagsLoadFailedNote": "Chưa tải được nhóm/tag hiện tại của quy tắc từ ERP — các ô nhóm/tag đang khoá và quan hệ cũ sẽ được giữ nguyên khi lưu cấu trúc.",
    "viewProductActivity": (p0) => `Xem sản phẩm ${p0}`,
    "saveProductChangesActivity": (p0) => `Lưu thay đổi ${p0}`,
    "openProductActivity": (p0) => `Mở sản phẩm ${p0}`,
    "currentTaxStringLabel": (p0) => `Chuỗi thuế hiện tại trên sản phẩm: ${p0}`,
    "groupTaxNote": "Đây là thuế nhóm (group): danh sách thuế con hiện tại được giữ nguyên ở DB, form này không sửa được các thuế con.",
    "deletePayslipPermanentlyLabel": (p0) => `Xoá hẳn phiếu lương này cùng bút toán lương gắn kèm${p0}`,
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
    "attendanceStatusAria": "Day attendance status",
    "erpApiHttpErrorTrialBalance": (p0, p1) => `ERP API returned HTTP ${p0} at ${p1}/acc/trial-balance`,
    "erpJavaNotRunningCheck": (p0, p1) => `${p0}. Check whether ERP Java is running at ${p1}.`,
    "erpApiUnreachable": "ERP API unreachable",
    "erpApiHttpError": (p0) => `ERP API returned HTTP ${p0}`,
    "collapseLabel": "Collapse",
    "expandLabel": "Expand",
    "totalForCode": (p0) => `Total ${p0}`,
    "noAccountBalanceInPeriod": "No account has a balance/movement in the selected period.",
    "balancedLabel": "Balanced",
    "unbalancedLabel": "Not balanced",
    "balanceSheetLabel": "Balance sheet",
    "balanceSheetReportIdResolveError": (p0, p1, p2) => `Could not resolve the balance sheet reportId by xmlid '${p0}' (HTTP ${p1} at ${p2}/acc/report/resolve)`,
    "balanceSheetReportResolveError": "Could not resolve any balance sheet report from ERP",
    "erpApiHttpErrorReport": (p0, p1) => `ERP API returned HTTP ${p0} at ${p1}/acc/report`,
    "erpApiHttpErrorComparison": (p0) => `ERP API returned HTTP ${p0}`,
    "balanceDrillDownLabel": (p0) => `— Balance: ${p0}`,
    "noInvoiceToIssue": "No invoice to issue",
    "invoiceToIssue": "Need to issue invoice",
    "allInvoicesIssued": "All invoices issued",
    "upsellOpportunity": "Upsell opportunity",
    "notDelivered": "Not delivered",
    "startedLabel": "Started",
    "partiallyDelivered": "Partially delivered",
    "fullyDelivered": "Fully delivered",
    "payingLabel": "Paying",
    "partiallyPaidLabel": "Partially paid",
    "reversedLabel": "Reversed",
    "orderLinesLoadError": "Could not load order lines from ERP — restart the BE JVM (updated build) then reload this page.",
    "noProductLinesYet": "No product lines yet.",
    "paymentRequestLabel": "Payment request",
    "signatureRequestLabel": "Signature request",
    "deliveryStatusLabel": "Delivery status",
    "draftDocumentLabel": "(Draft document)",
    "openStockPickingDetail": "Open this stock picking details",
    "savingLabel": "Saving…",
    "saveChangesLabel": "Save changes",
    "quotationNumberLabel": (p0) => `Quotation #${p0}`,
    "sendQuotation": "Send quotation",
    "quotationSentToCustomer": "Quotation sent to the customer.",
    "confirmOrder": "Confirm order",
    "salesOrderConfirmed": "Sales order confirmed.",
    "cannotCreateInvoiceMatched": "Cannot create an invoice: all lines already match the balance under the product's invoicing policy milestone (ordered or delivered quantity) — the remaining difference is only versus the total ordered quantity",
    "createInvoiceOrRefundByDifference": "Create a sales invoice / refund based on the order–invoice difference",
    "cancelQuotation": "Cancel quotation",
    "resetToQuotationHint": "Reset to quotation: adjust quantities to the invoice then confirm again (increase: generates a delivery order for the additional quantity; decrease below delivered: generates a return receipt for the excess)",
    "orderResetToQuotationSuccess": "Order reset to quotation — adjust line quantities (increase or decrease) then click Confirm to generate a delivery order for the increase or a return receipt for the excess delivered quantity.",
    "resetQuotation": "Reset quotation",
    "quotationResetToDraft": "Quotation reset to draft.",
    "orderDetails": "Order details",
    "confirmDeleteQuotationForever": (p0) => `Are you sure you want to permanently delete ${p0}? This action cannot be undone.`,
    "confirmCancelQuotation": (p0) => `Are you sure you want to cancel ${p0}? A cancelled quotation can be reset to draft or deleted permanently.`,
    "quotationCancelled": "Quotation cancelled.",
    "processingLabel": "Processing…",
    "erpApiHttpErrorAtUrl": (p0, p1) => `ERP API returned HTTP ${p0} at ${p1}`,
    "erpApiError": "ERP API error",
    "quotationDeletedSuccess": (p0) => `Quotation ${p0} deleted.`,
    "deleteQuotationNamed": (p0) => `Delete quotation ${p0}`,
    "noQuotationMatchingFilter": "No quotation matches the filter criteria.",
    "deletingLabel": "Deleting…",
    "sentRfqLabel": "Sent RFQ",
    "paymentStatusLabel": (p0) => `Payment status: ${p0}`,
    "refundOutstandingLabel": "Still to refund",
    "stillToPayLabel": "Still to pay",
    "stillToReceiveLabel": "Still to collect",
    "invoiceReconciledWithPayment": (p0, p1) => `${p0} from ${p1} has been reconciled with this invoice.`,
    "invoiceNeedsProductLine": "An invoice must have at least one product line.",
    "newProductLineNeedsProduct": "Each newly added product line must select a product.",
    "productLineQuantityPositive": "Quantity on each product line must be greater than 0.",
    "productLineUnitPriceNonNegative": "Unit price on each product line must be 0 or greater.",
    "erpApiHttpErrorDetail": (p0) => `ERP API returned HTTP ${p0}`,
    "journalNotSelected": "Journal not selected.",
    "paymentEntryJournalRestriction": "Payment entries can only use a bank or cash journal.",
    "manualEntryJournalRestriction": "Manual entries can only use a General-type journal. To record cash/bank, create a new Payment document.",
    "entryDateNotSelected": "Entry date not selected.",
    "entryMinTwoLines": "Entry must have at least 2 lines.",
    "lineAccountNotSelected": (p0) => `Line ${p0} has no account selected.`,
    "lineAmountNegative": (p0) => `Line ${p0}: amount must not be negative.`,
    "lineDebitCreditExclusive": (p0) => `Line ${p0} must have exactly one side — Debit or Credit — greater than 0.`,
    "debitCreditImbalance": (p0, p1) => `Total Debit (${p0}) does not equal Total Credit (${p1}).`,
    "postingLabel": "Posting…",
    "saveEntry": "Save entry",
    "relatedPurchaseOrderLabel": "Related purchase order",
    "relatedOrderLabel": "Related order",
    "purchaseOrderNumberLabel": "Purchase order no.",
    "salesOrderNumberLabel": "Sales order no.",
    "goodsReturnEntryLabel": (p0) => `Goods return entry (${p0})`,
    "relatedRefundDocumentLabel": "Related refund document",
    "relatedReturnDeliveryLabel": "Related return delivery note",
    "relatedReturnReceiptLabel": "Related return receipt",
    "resizeDocumentNumberColumn": "Drag to resize the Document No. column",
    "resizeDateColumn": "Drag to resize the Date column",
    "resizeJournalColumn": "Drag to resize the Journal column",
    "resizeEntryLinesColumn": "Drag to resize the Entry lines column",
    "resizeTotalAmountColumn": "Drag to resize the Total amount column",
    "resizeOutstandingColumn": "Drag to resize the Outstanding column",
    "resizePaymentColumn": "Drag to resize the Payment column",
    "resizeStatusColumn": "Drag to resize the Status column",
    "debitLineSummary": (p0, p1) => `${p0} Debit ${p1}`,
    "creditLineSummary": (p0, p1) => `${p0} Credit ${p1}`,
    "resizePaymentDocumentColumn": "Drag to resize the Payment document column",
    "resizeRefundDocumentColumn": "Drag to resize the Refund document column",
    "resizeAmountColumn": "Drag to resize the Amount column",
    "resizeReconciledWithRefundColumn": "Drag to resize the Reconciled with refund document column",
    "openPaymentDocumentDetail": "Open this payment document details",
    "journalNumberLabel": (p0) => `Journal #${p0}`,
    "exampleDocumentRefPlaceholder": "E.g.: HD-001, QĐ vay…",
    "resizeReconciledWithInvoiceColumn": "Drag to resize the Reconciled with this invoice column",
    "resizeRelatedOrderNumberColumn": (p0) => `Drag to resize the ${p0} column`,
    "resizeOrderDateColumn": "Drag to resize the Order date column",
    "resizeRelatedOrderPartnerColumn": (p0) => `Drag to resize the ${p0} column`,
    "openRfqDetail": "Open RFQ details",
    "openSalesOrderDetail": "Open sales order details",
    "noRelatedOrder": "No related order.",
    "openRefundDocumentDetail": "Open this refund document details",
    "resizeSlipNumberColumn": "Drag to resize the Slip no. column",
    "resizeSourceSlipColumn": "Drag to resize the Source slip column",
    "resizeCompletionDateColumn": "Drag to resize the Completion date column",
    "openReturnSlipDetail": "Open this return slip details",
    "openOriginalInvoiceDetail": "Open this original invoice details",
    "resizePayslipColumn": "Drag to resize the Payslip column",
    "resizeEmployeeColumn": "Drag to resize the Employee column",
    "resizePayrollPeriodColumn": "Drag to resize the Payroll period column",
    "resizeNetPayColumn": "Drag to resize the Net pay column",
    "openPayslipDetail": "Open this payslip details",
    "resizeReconciledWithEntryColumn": "Drag to resize the Reconciled with this entry column",
    "resizeAccountColumn": "Drag to resize the Account column",
    "resizeDescriptionColumn": "Drag to resize the Description column",
    "dragResizePartnerColumn": "Drag to resize the Partner column",
    "dragResizeDebitColumn": "Drag to resize the Debit column",
    "dragResizeCreditColumn": "Drag to resize the Credit column",
    "dragResizeReconciledColumn": "Drag to resize the Reconciled column",
    "openJournalEntryContainingLine": "Open the journal entry containing this line",
    "vatTaxWithRate": (p0) => `VAT ${p0}:`,
    "vatTaxLabel": "VAT:",
    "dragResizeProductDescriptionColumn": "Drag to resize the Product / Description column",
    "dragResizeQuantityColumn": "Drag to resize the Quantity column",
    "dragResizeUnitColumn": "Drag to resize the Unit column",
    "dragResizeUnitPriceColumn": "Drag to resize the Unit price column",
    "dragResizeTaxColumn": "Drag to resize the Tax column",
    "dragResizeSubtotalExclTaxColumn": "Drag to resize the Subtotal (excl. tax) column",
    "unallocatedDebitBalance": "Unallocated debit balance",
    "invoiceLineProduct": "Product on invoice line",
    "invoiceLineDescription": "Invoice line description",
    "invoiceLineQuantity": "Invoice line quantity",
    "vendorPriceStandardPriceOnSave": "Vendor price / standard price on save",
    "invoiceLineUnitPrice": "Invoice line unit price",
    "invoiceLineTax": "Tax applied on invoice line",
    "invoiceHasLinesCannotAddNewLine": "The invoice already has product lines, so a new line cannot be added — add that product on the original order (return to quotation → add line → Confirm again) or create a new invoice from the order",
    "addNewProductLine": "Add new product line",
    "preTaxAmountEstimated": "Pre-tax amount (estimated):",
    "taxEstimated": "Tax (estimated):",
    "totalEstimated": "Total (estimated)",
    "dragResizeDueDateColumn": "Drag to resize the Due date column",
    "dragResizeActionsColumn": "Drag to resize the Actions column",
    "deleteLine2": (p0) => `Delete line ${p0}`,
    "balancedTotalDebitEqualsCredit": (p0) => `Balanced: Total Debit = Total Credit = ${p0}.`,
    "differenceTotalDebitMinusCredit": (p0) => `Difference: ${p0} (Total Debit − Total Credit). Each line needs an account and exactly one side, Debit or Credit.`,
    "journalEntryDetail": "Journal entry details",
    "unallocatedDebitForVendor": "You have an unallocated debit balance listed below for this vendor.",
    "unallocatedCreditForCustomer": "You have an unallocated credit balance listed below for this customer.",
    "returningToDraft": "Returning to draft…",
    "cancelingLabel": "Canceling…",
    "deletedCancelledJournalEntry": (p0) => `Deleted the cancelled journal entry ${p0}.`,
    "dragResizeReferenceColumn": "Drag to resize the Reference column",
    "journalNumber": (p0) => `Journal #${p0}`,
    "deleteJournalEntry": (p0) => `Delete journal entry ${p0}`,
    "noJournalEntriesMatchFilter": "No journal entries match the filter criteria.",
    "payrollStructureNameRequired": "Payroll structure name is required.",
    "payrollStructureTypeRequired": "Payroll structure type is required.",
    "payrollJournalRequired": "Payroll journal is required.",
    "ruleLineNameCodeRequired": (p0) => `Rule line ${p0}: rule name and code are required.`,
    "payrollStructureSaved": "Payroll structure saved.",
    "itemByValue": (p0) => `Item #${p0}`,
    "itemByOptionId": (p0) => `Item #${p0}`,
    "exampleRegularSalary": "E.g.: Regular salary",
    "notYetSelected": "(Not selected)",
    "payslipTemplateReport": "Payslip template (report)",
    "payPeriod": "Pay period",
    "monthlyPeriod": "Monthly (monthly)",
    "useWorkdayDetails": "Use workday details",
    "ytdCalculation": "YTD calculation",
    "hideBasicSalaryOnPdf": "Hide basic salary on PDF",
    "payrollVersionProperties": "Payroll attribute definition (version properties)",
    "readOnlyPreservedOnSave": "Read-only — preserved on save (defines contractual allowances used on the payslip)",
    "ruleById": (p0) => `Rule #${p0}`,
    "removeFromThisStructure": "Remove from this structure",
    "deleteNewRuleLine": "Delete new rule line",
    "removeRuleFromStructure": "Remove rule from structure",
    "saveStructureBeforeAttachingRules": "Save the structure first, then payroll rules can be attached.",
    "noRulesAttachedToStructure": "No payroll rules are attached to this structure yet.",
    "archivedLabel": "Archived",
    "inUseLabel": "In use",
    "deletedArchivedPayrollStructure": (p0) => `Deleted (archived) payroll structure ${p0}.`,
    "structureTypeById": (p0) => `Structure type #${p0}`,
    "countryById": (p0) => `Country #${p0}`,
    "journalById": (p0) => `Journal #${p0}`,
    "payrollStructureStatus": "Payroll structure status",
    "deletePayrollStructure": (p0) => `Delete payroll structure ${p0}`,
    "noPayrollStructureMatchesSearch": "No payroll structures match the search criteria.",
    "invalidClockInFormat": "Invalid clock-in time. Enter in HH:mm format.",
    "cannotSaveAttendance": "Cannot save attendance",
    "cannotDeleteAttendance": "Cannot delete attendance",
    "clockInTime": "Clock-in time",
    "clockOutTime": "Clock-out time",
    "midShiftBreakHours": "Mid-shift break (hours)",
    "confirmDeleteLabel": "Confirm deletion",
    "missingClockInCannotChangeDailyStatus": "Some shifts are missing a clock-in time, so the daily attendance status cannot be changed.",
    "cannotChangeDailyAttendanceStatus": "Cannot change daily attendance status",
    "scheduledLeave": "Scheduled leave",
    "openShift": "Open shift",
    "erpApiHttpErrorConfig": (p0, p1, p2) => `ERP API returned HTTP ${p0} at ${p1}/api/config/${p2}`,
    "erpApiErrorConfig": (p0) => `ERP API error at /api/config/${p0}`,
    "erpApiHttpErrorAttendancesSearch": (p0, p1) => `ERP API returned HTTP ${p0} at ${p1}/hrm/hr/attendances/search`,
    "employeeByRecordId": (p0) => `Employee #${p0}`,
    "timeWindow": "Time window",
    "employeeById": (p0) => `Employee #${p0}`,
    "attendanceMonth": "Attendance month",
    "employeesOnSheet": "employees on sheet",
    "noActiveEmployees": "No employees are active.",
    "secondsDuration": (p0) => `${p0} seconds`,
    "minutesSecondsDuration": (p0, p1) => `${p0} minutes ${p1} seconds`,
    "backendHttpForPath": (p0, p1) => `Backend returned HTTP ${p0} for ${p1}`,
    "exceptionMessageCheckErpJavaVersion": (p0, p1) => `${p0}. Check whether the Java ERP at ${p1} is running the new version (restart the JVM to get this endpoint).`,
    "cannotReadRunStatus": "Cannot read run status",
    "runIdNotFound": "runId not found",
    "messageBackendRestartedDuringRun": (p0) => `${p0}. The backend may have restarted in the meantime, so this run can no longer be tracked via the UI — view the full log in the result block of the most recent run before running again.`,
    "messageStatusReadFailuresStoppedTracking": (p0, p1) => `${p0}. Tried to read the status ${p1} consecutive times without success — automatic tracking has stopped and the run buttons are unlocked; hard-refresh the page (F5) to track again from the start.`,
    "cannotStartTestRun": "Cannot start test run",
    "runningLabel": "Running…",
    "successLabel": "Successful",
    "failureLabel": "Failed",
    "finishedAtLabel": (p0) => `· Finished: ${p0}`,
    "passedLabel": "passed",
    "notPassedLabel": "not passed",
    "fullLogLabel": (p0) => `· Full log: ${p0}`,
    "loadingStepCatalog": "Loading step catalogue…",
    "filteredStepsCount": (p0, p1) => `${p0}/${p1} steps`,
    "runningStep": "Running step…",
    "runStep": (p0) => `Run step ${p0}`,
    "stepCatalogEmpty": "The step catalogue is empty.",
    "noStepsMatchSearch": "No steps match the search term.",
    "salesReturnInvoiceLabel": "Sales return invoice",
    "purchaseReturnInvoiceLabel": "Purchase return invoice",
    "noInvoiceSelectedYet": "No invoice selected yet.",
    "documentNoRelatedInvoiceAttached": "The document has no related invoice attached.",
    "amountStillOwed": (p0) => `· Still owed ${p0}`,
    "amountStillPayable": (p0) => `· Still payable ${p0}`,
    "amountRequiredLabel": "Amount *",
    "partnerTypeLabel": "Partner type",
    "documentStatusLabel": "Document status",
    "draftNewLabel": "Draft (new)",
    "noteWillContainPayslipNumber": "The note will contain the number of the paid payslip (filled in automatically by the backend on creation).",
    "noteWillContainInvoiceNumber": "The note will contain the number of the paid invoice (filled in automatically by the backend on creation).",
    "savePaymentDraft": "Save payment document draft",
    "paymentDocumentById": (p0) => `Payment document #${p0}`,
    "registerAndPostPayment": "Register and post payment",
    "postPaymentEntry": "Post payment entry",
    "deletePaymentEntry": "Delete payment entry",
    "payslipFragment": "payslip",
    "invoiceFragment": "invoice",
    "attachedPaymentEntryCancelled": "The attached payment entry is currently cancelled.",
    "cancelEntry2": "Cancel entry",
    "entryNoLongerReconciled": (p0) => `The entry is no longer reconciled with any related ${p0}, so it can be deleted.`,
    "deletingLabel2": "Deleting…",
    "deleteEntry2": "Delete entry",
    "partiallyReconciled": "Partially reconciled",
    "reconciliationRemoved": "Reconciliation removed",
    "notReconciled": "Not reconciled",
    "fromPaymentDate": "From payment date",
    "toPaymentDate": "To payment date",
    "deletePaymentEntryNamed": (p0) => `Delete payment entry ${p0}`,
    "noMatchingPaymentEntries": "No payment entries match the filter criteria.",
    "categoryNameRequired": "Category name is required.",
    "categorySaved": "Category saved.",
    "categoryIdLabel": (p0) => `Category #${p0}`,
    "categoryExample": "E.g.: Laptop, Goods…",
    "parentCategoryIdLabel": (p0) => `Category #${p0}`,
    "noMatchingCategories": "No categories match the search criteria.",
    "invoiceIdLabel": (p0) => `Invoice #${p0}`,
    "payslipIdLabel": (p0) => `Payslip #${p0}`,
    "selectOneDebitOneCredit": "Select exactly one debit line and one credit line.",
    "linesMustShareReceivablePayableAccount": "Both lines must use the same receivable/payable account.",
    "linesMustSharePartner": "Both lines must have the same partner.",
    "cannotReconcileSameEntryLines": "Cannot reconcile two lines from the same entry on this screen.",
    "paymentResidualExceedsInvoiceResidual": (p0, p1) => `Outstanding amount on the payment side (${p0}) exceeds the outstanding amount on the invoice side (${p1}) — cannot reconcile the excess amount.`,
    "reconciledAmountBetweenEntries": (p0, p1, p2) => `Reconciled ${p0} between ${p1} and ${p2}.`,
    "selectLine": "Select line",
    "selectEntryLine": (p0) => `Select entry line ${p0}`,
    "noOpenReceivablePayableLines": "No open receivable/payable lines remain.",
    "showingFirstLines": (p0) => `(showing first ${p0} rows — narrow with the search box)`,
    "andLabel": "and",
    "reconcilingLabel": "Reconciling…",
    "salesInvoiceFragment": "sales invoice",
    "purchaseInvoiceFragment": "purchase invoice",
    "searchByInvoiceNumberOrPartner": (p0) => `Search by invoice number or ${p0}`,
    "invoiceNumberExample": "E.g.: INV/2026/00001…, customer XYZ…",
    "billNumberExample": "E.g.: BILL/2026/08/0001…, supplier ABC…",
    "invoiceStatusLabel": (p0) => `${p0} status`,
    "noMatchingInvoices": (p0) => `No ${p0} matches the filter criteria.`,
    "profitAndLossReport": "Profit and Loss Report",
    "profitLossReportResolveFailed": (p0, p1, p2) => `Could not resolve the reportId of the Profit and Loss Report by xmlid '${p0}' (HTTP ${p1} at ${p2}/acc/report/resolve)`,
    "workScheduleNameRequired": "Work schedule name is required.",
    "workHoursLineLabel": (p0) => `Work hours line ${p0}`,
    "specificDateRequiredForDailySchedule": (p0) => `${p0}: a specific date is required for day-based schedules.`,
    "weekdayRequired": (p0) => `${p0}: a weekday is required.`,
    "durationHoursMustBePositive": (p0) => `${p0}: duration-based hours must be greater than 0.`,
    "endTimeMustBeAfterStartTime": (p0) => `${p0}: end time must be greater than start time.`,
    "workScheduleSaved": "Work schedule saved.",
    "companyIdLabel": (p0) => `Company #${p0}`,
    "hoursPerWeek2": "Hours per week",
    "autoCalculatedFromWorkHourLinesFixed": "Automatically calculated from work hour lines (fixed schedule)",
    "averageHoursPerDay": "Average hours per day",
    "autoCalculatedFromWorkHourLines": "Automatically calculated from work hour lines",
    "daysPerWeek2": "Days per week",
    "requiredFullTimeHours": "Required full-time hours",
    "calendarIdLabel": (p0) => `Calendar #${p0}`,
    "planIdLabel": (p0) => `Plan #${p0}`,
    "employeesUsingScheduleLabel": "Number of employees using this schedule",
    "workResourceCountLabel": "Number of work resources",
    "relatedHolidayCountLabel": "Number of related public holidays",
    "weekdayLabel": "Weekday",
    "typeIdLabel": (p0) => `Type #${p0}`,
    "averageHoursPerDaySuffix": (p0) => `(average ${p0} hours/day)`,
    "workingHoursLabel": "Working hours",
    "workScheduleDeleted": (p0) => `Work schedule ${p0} deleted (archived).`,
    "scheduleCompanyIdLabel": (p0) => `Company #${p0}`,
    "workScheduleStatus": "Work schedule status",
    "deleteWorkScheduleNamed": (p0) => `Delete work schedule ${p0}`,
    "noMatchingWorkSchedules": "No work schedules match the search criteria.",
    "employeeTypeNameRequired": "Employee type name is required.",
    "employeeTypeSaved": "Employee type saved.",
    "employeeTypeSaveFailed": "Failed to save employee type",
    "allCompaniesLabel": "(All companies)",
    "autoPostLabel": "Auto Post (automatically create & validate payslips when closing)",
    "employeesOfTypeCountLabel": "Number of employees of this type",
    "employeeTypeCountHint": "Count from current employees (View Employees button on the Odoo list) — read-only",
    "employeesOfTypeLabel": "Employees of this type",
    "countryCodeLabel": "Country code",
    "employeeExample": "E.g.: Employee…",
    "employeeTypeCountryIdLabel": (p0) => `Country #${p0}`,
    "employeeTypeCompanyIdLabel": (p0) => `Company #${p0}`,
    "noMatchingEmployeeTypes": "No employee types match the search criteria.",
    "timeTypeNameRequired": "Time type name is required.",
    "timeTypeCodeRequired": "Time type code is required.",
    "payRateMustBeNonNegative": "Pay rate must be a non-negative number.",
    "maxNegativeDaysHoursMustBeNonNegative": "Maximum negative days/hours must be a non-negative number.",
    "timeTypeSaved": "Time type saved.",
    "timeTypeGroupIdLabel": (p0) => `Group #${p0}`,
    "countryIdLabel": (p0) => `Country #${p0}`,
    "displayCodeLabel": "Display code",
    "timeTypeCodeExample": "E.g.: ATT, PTO, OT… (max 3 characters)",
    "sequenceLabel": "Order (sequence)",
    "selectableInWorkScheduleLabel": "Selectable in Work Schedule",
    "selectableWhenCreatingLeaveLabel": "Selectable when creating a leave request",
    "allocationCountLabel": "Number of allocations",
    "groupLeaveDaysLabel": "Group leave days",
    "maximumLeaveDaysLabel": "Maximum leave days",
    "leaveDaysTakenLabel": "Leave days taken",
    "remainingLeaveDaysLabel": "Remaining leave days",
    "isOvertimeHoursLabel": "Is overtime hours",
    "payRatePercentLabel": "Pay rate (%)",
    "payRateHint": "100% = full pay, 0% = no pay (Odoo stores as a fraction)",
    "showHoursOnPayslipLabel": "Show hours on payslip",
    "roundDaysLabel": "Round days",
    "optionalSalaryGroupLabel": "Optional salary group",
    "externalExportCodeLabel": "External data export code",
    "manualExportCodeLabel": "Code used in manual data export",
    "timeTypeDescriptionHint": "Description of when this time type is used",
    "leaveRequestApprovalLabel": "Leave request approval",
    "allocationRequestLabel": "Allocation request",
    "allowEmployeeRequestLabel": "Allow employees to request",
    "allocationApprovalLabel": "Allocation approval",
    "allowNegativeBeyondAllocationLabel": "Allow negative beyond allocated amount",
    "maxNegativeHoursLabel": "Maximum negative (hours)",
    "maxNegativeDaysLabel": "Maximum negative (days)",
    "calculateDaysByLabel": "Count days by",
    "includeHolidaysInDurationLabel": "Include public holidays in duration",
    "hideOnDashboardLabel": "Hide on dashboard",
    "requiresSupportingDocumentLabel": "Requires supporting document",
    "countedOnAccrualLabel": "Counted when accruing (accrual)",
    "allowOverlappingLeaveLabel": "Allow overlapping leave requests",
    "showLeaveOnCalendarLabel": "Show leave requests on Calendar",
    "timeTypeDeleted": (p0) => `Time type ${p0} deleted (archived).`,
    "timeTypeStatus": "Time type status",
    "deleteTimeTypeNamed": (p0) => `Delete time type ${p0}`,
    "noMatchingTimeTypes": "No time types match the search criteria.",
    "timeOffsSearchApiFailed": (p0, p1) => `ERP API returned HTTP ${p0} at ${p1}/hrm/hr/time-offs/search`,
    "leaveEmployeeIdLabel": (p0) => `Employee #${p0}`,
    "erpJavaNotRunningTimeOffsError": (p0, p1) => `${p0}. Check whether the Java ERP is running at ${p1} — the leave list endpoint (/hrm/hr/time-offs/search) requires the latest BE build and a JVM restart.`,
    "leaveWorkEntryTypeLabel": (p0) => `Type #${p0}`,
    "leaveMonthLabel": "Leave month",
    "hourlySpecificLabel": "By hour (specific)",
    "morningLabel": "Morning",
    "afternoonLabel": "Afternoon",
    "leaveRequestStatusLabel": "Leave request status",
    "leaveBalanceSummary": (p0, p1, p2, p3) => `Balance for ${p0}: ${p1} days remaining (allocated ${p2} · taken ${p3})`,
    "leaveTypeNotSelectedError": "Leave type not selected.",
    "leaveStartEndDateMissingError": "Missing leave start/end dates.",
    "leaveEndDateFromStartError": "The end date must be on or after the start date.",
    "halfDayLeaveSingleDayError": "Half-day leave applies to a single day only — select one day or leave it as a full day.",
    "hourlyLeaveHoursPositiveError": "Hourly leave requires hours greater than 0.",
    "byHourLabel": "By hour",
    "twoStepApprovalManagerHrLabel": "Two-step approval: manager + HR",
    "managerApprovalLabel": "Manager approval",
    "hrApprovalLabel": "HR approval",
    "noApprovalNeededLabel": "No approval required",
    "approveLabel": "Approve",
    "approveLeaveRequestLeaveIdLabel": (p0, p1) => `${p0} leave request ${p1}`,
    "returnLeaveRequestToPendingLeaveIdLabel": (p0) => `Return leave request ${p0} to pending approval`,
    "rejectLeaveRequestLeaveIdLabel": (p0) => `Reject leave request ${p0}`,
    "cancelLeaveRequestLeaveIdLabel": (p0) => `Cancel leave request ${p0}`,
    "editLeaveRequestLeaveIdLabel": (p0) => `Edit leave request ${p0}`,
    "deleteLeaveRequestLeaveIdLabel": (p0) => `Delete leave request ${p0}`,
    "leaveRequestsTodayLabel": "Requests today",
    "approvedTodayLabel": "Approved today",
    "todayApprovedDaysLabel": (p0) => `${p0} days`,
    "createNewLeaveRequestLabel": "Create new leave request",
    "editLeaveRequestLabel": "Edit leave request",
    "leaveTypeRequiredLabel": "Leave type *",
    "leaveTypeWetLabel": (p0) => `Type #${p0}`,
    "reasonOptionalLabel": "Reason (optional)",
    "fromDateRequiredLabel": "From date *",
    "toDateRequiredLabel": "To date *",
    "leaveHoursRequiredLabel": "Leave hours *",
    "createLeaveRequestLabel": "Create request",
    "employeeNotSelectedError": "Employee not selected.",
    "leaveDateRangeNotSelectedError": "Leave date range not selected.",
    "leaveEndDateAfterStartError": "The end date must be on or after the start date.",
    "morningAfternoonSingleDayError": "Morning/afternoon applies to a single day only.",
    "leaveHoursPositiveError": "Leave hours must be greater than 0.",
    "leaveRequestSavedPendingMessage": "Leave request saved (the request returns to pending approval).",
    "leaveRequestApprovedMessage": "Leave request approved.",
    "leaveRequestRejectedMessage": "Leave request rejected.",
    "leaveRequestCancelledMessage": "Leave request cancelled.",
    "leaveRequestReturnedToPendingMessage": "Request returned to pending approval.",
    "createNewLeaveDayLabel": "Create new leave",
    "cancelRequestLabel": "Cancel request",
    "noDescriptionLabel": "No description",
    "approvalTypeLabel": "Approval type",
    "leaveHoursLabel": "Leave hours",
    "computedDurationLabel": "Computed duration",
    "leaveDurationDaysHoursLabel": (p0, p1) => `${p0} days · ${p1}`,
    "cancelledLabel": "Cancelled",
    "erpJavaNotRunningSearchError": (p0, p1) => `${p0}. Check whether the Java ERP is running at ${p1} (the search endpoint requires a JVM restart with the latest build).`,
    "recordLeaveDaysLabel": (p0) => `${p0} days`,
    "recordWorkEntryTypeLabel": (p0) => `Type #${p0}`,
    "approveRecordLeaveRequestLabel": (p0, p1) => `${p0} leave request ${p1}`,
    "rejectRecordLeaveRequestLabel": (p0) => `Reject leave request ${p0}`,
    "noLeaveRequestsMatchMessage": "No leave requests match the search criteria.",
    "allocationStatusLabel": "Allocation status",
    "allocationDaysValueLabel": (p0) => `${p0} days`,
    "allocationQuantityHoursLabel": "Allocation quantity (hours)",
    "allocationQuantityDaysLabel": "Allocation quantity (days)",
    "erpJavaNotRunningAllocationError": (p0, p1) => `${p0}. Check whether the Java ERP is running at ${p1} (the allocation endpoint requires a JVM restart with the latest build).`,
    "allocationTypeNotSelectedError": "Allocation type not selected.",
    "allocationEffectiveStartNotSelectedError": "Effective start date not selected.",
    "allocationEffectiveEndAfterStartError": "The effective end date must be on or after the effective start date.",
    "allocationHoursPositiveError": "Allocated hours must be greater than 0.",
    "allocationDaysPositiveError": "Allocated days must be greater than 0.",
    "allocationSavedMessage": "Leave allocation saved.",
    "allocationRejectedMessage": "Allocation rejected.",
    "allocationStep1ApprovedMessage": "Allocation approved (step 1).",
    "allocationApprovedMessage": "Allocation approved.",
    "approvalLabel": "Approval",
    "validationLabel": "Validation",
    "createNewLeaveAllocationLabel": "Create new leave allocation",
    "annualLeaveExamplePlaceholder": "E.g.: Annual leave (from 01/01/2026 to 31/12/2026)",
    "allocationApprovalTypeLabel": "Allocation approval type",
    "departmentByIdLabel": (p0) => `Department #${p0}`,
    "effectiveStartDateLabel": "Effective start date",
    "effectiveEndDateUnlimitedLabel": "Effective end date (blank = unlimited)",
    "maxAllocatedQuantityLabel": "Maximum allocated quantity",
    "usedLabel": "Used",
    "savedAllocationQuantityLabel": "Saved allocation quantity",
    "reasonLabel": "Reason",
    "employeeByIdLabel": (p0) => `employee #${p0}`,
    "erpJavaNotRunningAllocationSearchError": (p0, p1) => `${p0}. Check whether the Java ERP is running at ${p1} (the allocation search endpoint requires a JVM restart with the latest build).`,
    "unlimitedLabel": "Unlimited",
    "approveAllocationRecordLabel": (p0, p1) => `${p0} allocation ${p1}`,
    "rejectAllocationRecordLabel": (p0) => `Reject allocation ${p0}`,
    "noAllocationsMatchMessage": "No allocations match the search criteria.",
    "singleMaritalStatusLabel": "Single",
    "marriedMaritalStatusLabel": "Married",
    "divorcedMaritalStatusLabel": "Divorced",
    "widowedMaritalStatusLabel": "Widowed",
    "checkedInLabel": "Checked in",
    "checkedOutLabel": "Checked out",
    "employeeFullNameRequiredError": "Employee full name is required.",
    "invalidSalaryError": "Invalid salary (must be a number of 0 or more).",
    "invalidHourlySalaryError": "Invalid hourly wage (must be a number of 0 or more).",
    "createEmployeeFailedMessage": "Failed to create new employee",
    "employeeUpdatedMessage": (p0, p1) => `Updated employee information #${p0} (${p1}).`,
    "partnerByIdLabel": (p0) => `Partner #${p0}`,
    "workPhoneLabel": "Work phone",
    "jobByIdLabel": (p0) => `Job #${p0}`,
    "workLocationLabel": "Work Location",
    "hrResponsibleLabel": "HR Responsible",
    "attendanceManagerLabel": "Attendance Manager",
    "leaveManagerLabel": "Leave Manager",
    "workContactAddressLabel": "Work contact address",
    "salaryLabel": "Salary",
    "hourlyWageLabel": "Hourly Wage",
    "workStartDateLabel": "Work start date",
    "contractStartDateLabel": "Contract start date",
    "contractEndDateOptionalLabel": "Contract end date (blank = indefinite)",
    "primarySalaryBankAccountLabel": "Primary salary bank account",
    "salaryStructureTypeLabel": "Salary structure type",
    "attendanceBasedSalaryLabel": "Attendance-based salary calculation",
    "inContractLabel": "In contract",
    "fullNameRequiredError": "Full name is required",
    "activeEmployeeLabel": "Working (active)",
    "dateOfBirthLabel": "Date of birth",
    "maritalStatusLabel": "Marital status",
    "numberOfChildrenLabel": "Number of children",
    "personalIdentificationNumberLabel": "Personal identification number (Identification)",
    "passportNumberLabel": "Passport number (Passport)",
    "placeOfBirthLabel": "Place of Birth",
    "countryCodeLabel2": "Country Code",
    "drivingLicenseLabel": "Driving License",
    "certificateLabel": "Certificate",
    "emergencyPhoneLabel": "Emergency Phone",
    "privateCountryLabel": "Country of Residence",
    "privateAddressStreetLabel": "Private Address — Street",
    "privateAddressCityLabel": "Private Address — City",
    "privateAddressPostalCodeLabel": "Private Address — Postal Code",
    "currentAttendanceStatusLabel": "Current Attendance Status",
    "currentLeaveStatusLabel": "Current Leave Status",
    "latestCheckInLabel": "Latest Check-in",
    "latestCheckOutLabel": "Latest Check-out",
    "lastAttendanceWorkedHoursLabel": "Hours Worked at Last Attendance",
    "lastAttendanceWorkedHoursValue": (p0) => `${p0} hours`,
    "leaveAllocationRemainingLabel": "Remaining Leave Balance",
    "leaveAllocationsLabel": "Leave Allocations",
    "totalHolidaysLabel": "Total Holidays",
    "employeeWorkingLabel": "Working",
    "employeeSuspendedLabel": "Suspended",
    "employeeDeletedArchivedMessage": (p0) => `Deleted (archived) employee ${p0}.`,
    "departmentHashLabel": (p0) => `Department #${p0}`,
    "employeeStatusLabel": "Employee Status",
    "deleteEmployeeLabel": (p0) => `Delete employee ${p0}`,
    "noEmployeesMatchSearchMessage": "No employees match the search criteria.",
    "salaryRuleGroupNameRequiredMessage": "Salary rule group name is required.",
    "salaryRuleGroupCodeRequiredMessage": "Salary rule group code is required.",
    "premiumAmountPercentNonNegativeMessage": "The premium amount/percentage must be a non-negative number.",
    "salaryRuleGroupSavedMessage": "Salary rule group saved.",
    "noParentRootGroupLabel": "(None — root group)",
    "descriptionNoteLabel": "Description (note)",
    "notUsedOnTimelineLabel": "Not used on timeline",
    "premiumPayValidGroupLabel": "Premium Pay (valid premium group)",
    "premiumAmountPerHourLabel": "Premium amount / hour",
    "premiumAmountPerDayLabel": "Premium amount / day",
    "hourlyRatePercentLabel": "% Hourly Wage (Hourly Rate)",
    "salaryRuleGroupRuleCountLabel": "Number of Rules in Group",
    "salaryRuleCountReadOnlyLabel": "Count from salary rule relation — read-only",
    "subcategoryLabel": "Subcategory",
    "salaryRuleGroupDeletedArchivedMessage": (p0) => `Deleted (archived) salary rule group ${p0}.`,
    "salaryRuleGroupExamplePlaceholder": "E.g.: BASIC, Allowance…",
    "parentGroupHashLabel": (p0) => `Group #${p0}`,
    "countryHashLabel": (p0) => `Country #${p0}`,
    "salaryRuleGroupStatusLabel": "Salary Rule Group Status",
    "deleteSalaryRuleGroupLabel": (p0) => `Delete salary rule group ${p0}`,
    "noSalaryRuleGroupsMatchSearchMessage": "No salary rule groups match the search criteria.",
    "erpApiHttpErrorAtUrlMessage": (p0, p1, p2) => `ERP API returned HTTP ${p0} at ${p1}. Check whether the Java ERP is running at ${p2}.`,
    "executedQuantityInvalidMessage": (p0) => `The executed quantity for “${p0}” is invalid.`,
    "executedQuantityExceedsRequestedMessage": (p0) => `The executed quantity for “${p0}” must not exceed the requested quantity.`,
    "trackedProductEnterSerialLotMessage": (p0, p1, p2) => `Product “${p0}” tracks ${p1} — enter the ${p2} for this line.`,
    "pickingConfirmedBackorderCreatedMessage": (p0) => `Picking confirmed. Backorder picking ${p0} created for the remainder.`,
    "pickingConfirmedMessage": "Picking confirmed.",
    "pickingCancelledMessage": "Picking cancelled.",
    "moveReservedQuantityLabel": (p0, p1, p2) => `${p0} reserved ${p1}/${p2}`,
    "reservationCheckedStillShortMessage": (p0) => `Reservation checked — still out of stock: ${p0}.`,
    "reservationCheckedFullyReservedMessage": "Reservation checked — picking fully reserved.",
    "returnQuantityRangeMessage": (p0, p1) => `The return quantity for “${p0}” must be between 0 and ${p1}.`,
    "returnPickingNeedsLineMessage": "The return picking needs at least one line with a return quantity greater than 0.",
    "returnPickingCreatedMessage": "Return picking created.",
    "purchaseOrderLabel": "Purchase Order",
    "salesOrderLabel": "Sales Order",
    "openOrderDetailsLabel": (p0) => `Open ${p0} details`,
    "originalPickingReturnedLabel": "Original Picking (returned)",
    "originalPickingBackorderLabel": "Original Picking (backorder)",
    "moveReservedLabel": (p0, p1, p2) => `${p0} (reserved ${p1}/${p2})`,
    "enterLotNumberPlaceholder": "Enter lot number…",
    "pickingNoMoveLinesMessage": "The picking has no move lines yet.",
    "deliveryDoneDefaultsToReservedMessage": "On delivery pickings, the done quantity defaults to the reserved quantity at the source warehouse — increasing it beyond the reserved amount will be blocked by the ERP as it exceeds available stock.",
    "pickingTypeLabel": "Picking Type",
    "returnOfOriginalPickingLabel": "Return of Original Picking",
    "regularOrBackorderPickingLabel": "Regular / Backorder Picking",
    "returnPickingLabel": "Return Picking",
    "backorderPickingLabel": "Backorder Picking",
    "checkReservationLabel": "Check Reservation",
    "confirmReturnPickingAnywayLabel": "Confirm Return Picking Anyway",
    "createReturnPickingLabel": "Create Return Picking",
    "reservationCheckedOpenPickingsCountMessage": (p0) => `Reservation checked for ${p0} open picking(s).`,
    "reservationCheckedOpenPickingsMessage": "Reservation checked for the open pickings.",
    "pickingLineProductQuantityMessage": "Each picking line must have a product selected and a quantity greater than 0.",
    "selectSourceDestinationWarehousesMessage": "Select source and destination warehouses for the internal transfer picking.",
    "sourceDestinationWarehousesDifferentMessage": "Source and destination warehouses must be different.",
    "createInternalTransferPickingLabel": "Create Internal Transfer Picking",
    "createManualPickingNotViaOrderMessage": (p0) => `Create ${p0} manually (not via an order)`,
    "createManualPickingLabel": "Create Picking Manually",
    "searchByPickingOrPartnerPlaceholder": (p0) => `Search by picking number or ${p0}`,
    "warehouseInExamplePlaceholder": "E.g.: WH/IN/00001…, company ABC…",
    "warehouseOutExamplePlaceholder": "E.g.: WH/OUT/00001…, customer XYZ…",
    "expectedDateFromLabel": "From Expected Date",
    "expectedDateToLabel": "To Expected Date",
    "openOriginDetailsLabel": (p0) => `Open ${p0} details`,
    "pickingStatusLabel": (p0) => `${p0} Status`,
    "noPickingMatchesFilterMessage": (p0) => `No ${p0} matches the filter criteria.`,
    "createManualPickingWithLabelMessage": (p0) => `Create ${p0} Manually`,
    "partnerOptionalLabel": (p0) => `${p0} (optional)`,
    "creatingLabel": "Creating…",
    "createPickingLabel": "Create Picking",
    "selectEmployeeMessage": "Please select an employee.",
    "payPeriodRequiredMessage": "Please enter the full pay period (from date – to date).",
    "payPeriodStartBeforeEndMessage": "The pay period start date must be before or equal to the end date.",
    "inputLinesValidAmountMessage": "Input lines must have a valid amount.",
    "inputLinePositiveIntegerIdMessage": "Each input line must have a positive integer Input Type ID.",
    "inputCodeLabel": "Input Code",
    "inputNameLabel": "Input Name",
    "reconciledPaymentWithPayslipMessage": (p0, p1) => `Reconciled ${p0} from ${p1} with this payslip.`,
    "erpApiPayslipReadRestartMessage": (p0) => `ERP API returned HTTP ${p0} (has the backend been restarted after adding the payslip reading API?)`,
    "erpApiPayslipLifecycleRestartMessage": (p0) => `ERP API returned HTTP ${p0} (has the backend been restarted after adding the payslip lifecycle API?)`,
    "payslipOperationFailedMessage": "Payslip operation failed",
    "payslipTitleLabel": (p0, p1, p2) => `Payslip - ${p0} - ${p1} - ${p2}`,
    "paidLabel": "Paid",
    "notPaidLabel": "Not Paid",
    "jobTitleLabel": "Job Title",
    "accountingDateLabel": "Accounting Date",
    "paidDateLabel": "Paid Date",
    "paymentStatusLabel2": "Payment Status",
    "salaryToPayLabel": "Salary Still to Pay",
    "salaryJournalLabel": "Salary Journal",
    "journalEntryLabel": "Journal Entry",
    "salaryVersionLabel": "Salary Version (Contract/Version)",
    "payRunLabel": "Pay Run",
    "currencyLabel": "Currency",
    "totalWorkdaysLabel": "Total Workdays",
    "totalWorkHoursLabel": "Total Work Hours",
    "viewPayslipAttendanceLabel": "View attendance for this payslip",
    "sumWorkedHoursLabel": (p0) => `· ${p0} hours`,
    "remainingSuffix": ", remaining",
    "cancelPayslipLabel": "Cancel Payslip",
    "deletePayslipLabel": "Delete Payslip",
    "paidDateDiscardedMessage": "The paid date will be discarded.",
    "erpApiPayslipsSearchRestartMessage": (p0, p1) => `ERP API returned HTTP ${p0} at ${p1}/hrm/hr/payslips/search (has the backend been restarted after adding the payslip reading API?)`,
    "paidSalaryForPayslipsMessage": (p0) => `Salary paid for ${p0} payslip(s).`,
    "selectPayslipLabel": "Select payslip",
    "payslipRefLabel": (p0) => `Payslip #${p0}`,
    "noPayslipsMatchSearch": "No payslips match the search criteria.",
    "referenceLabel": "Reference",
    "payingSalaryLabel": "Paying salary…",
    "confirmSalaryPaymentLabel": "Confirm salary payment",
    "departmentNameRequired": "Department name is required.",
    "departmentSavedMessage": "Department saved.",
    "rootDepartmentLabel": "(Root department)",
    "emptyParentDepartmentHint": "Leave empty as in Odoo form: department shared by all companies (BE falls back to the first company when created).",
    "employeeCountLabel": "Number of employees",
    "employeeCountHint": "Count from current employees in the department (stat button on Odoo form) — read-only",
    "membersLabel": "Members",
    "childDepartmentsLabel": "Child departments",
    "planCountLabel": "Number of plans",
    "departmentActivityPlansHint": "Activity plans linked to the department — read-only",
    "departmentDeletedMessage": (p0) => `Deleted (archived) department ${p0}.`,
    "departmentNameExample": "E.g.: Administration…",
    "parentDepartmentRefLabel": (p0) => `Department #${p0}`,
    "managerEmployeeRefLabel": (p0) => `Employee #${p0}`,
    "departmentCompanyRefLabel": (p0) => `Company #${p0}`,
    "departmentStatusLabel": "Department status",
    "deleteDepartmentLabel": (p0) => `Delete department ${p0}`,
    "noDepartmentsMatchSearch": "No departments match the search criteria.",
    "salaryRuleNameRequired": "Salary rule name is required.",
    "salaryRuleCodeRequired": "Salary rule code is required.",
    "salaryRuleStructureNotLoadedMessage": "Unable to load the rule's current structure/category/tag from ERP — reload the page before saving.",
    "salaryRuleStructureRequired": "Salary rule must belong to at least one salary structure.",
    "pythonConditionRequired": "Python condition is required when condition is based on a Python expression.",
    "percentageBaseRequired": "Percentage base is required when calculated by percentage.",
    "salaryPercentageMustBeNumber": "Salary percentage must be a number.",
    "fixedAmountMustBeNumber": "Fixed amount must be a number.",
    "payrollPythonCodeRequired": "Python salary computation code is required when calculated by Python code.",
    "quantityRequiredForComputation": "Quantity is required for this computation method.",
    "inputSectionRequired": "Input section is required for rules that take this input.",
    "salaryRuleSavedMessage": "Salary rule saved.",
    "basedOnConditionLabel": "Based on (condition)",
    "computationMethodLabel": "Computation method",
    "partnerCompanyPayableLabel": "Partner (company payable)",
    "salaryRuleSectionLabel": "Section",
    "noInputSectionsHint": "No input sections exist in the system — you can save with the section left empty.",
    "defaultSelectionLabel": "Default selection",
    "computedFieldReadonlyHint": "System-computed field (input_used_in_definition) — read-only",
    "showOnPayslipLabel": "Show on payslip",
    "showInPdfAdditionalInfoLabel": "Show in additional information section on PDF",
    "titleOnlyLabel": "Title only",
    "boldLabel": "Bold",
    "italicLabel": "Italic",
    "underlineLabel": "Underline",
    "indentedLabel": "Indented",
    "spaceAboveLabel": "Space above",
    "hideAmountLabel": "Hide amount",
    "debitAccountLabel": "Debit account",
    "noneLabel": "(None)",
    "creditAccountLabel": "Credit account",
    "debitLineVatTagLabel": "Debit line VAT tag",
    "creditLineVatTagLabel": "Credit line VAT tag",
    "splitOnNamesLabel": "Split on names",
    "excludedFromNetLabel": "Excluded from net",
    "employeeOnJournalLineLabel": "Put employee on journal entry line",
    "analyticAllocationPageHint": "Managed by the system via analytic allocation configuration — this page is display-only for reconciliation, kept unchanged on save",
    "salaryCategoriesLabel": "Salary categories",
    "employerCostLabel": "Counted in employer cost",
    "analyticAllocationDialogHint": "Managed by the system via analytic allocation configuration — this dialog is display-only for reconciliation, kept unchanged on save",
    "addNewSalaryRuleLabel": "Add new salary rule",
    "attachDetachStructureHint": "Attach/detach structures using the rules table on the salary structure page",
    "salaryRuleDeletedMessage": (p0) => `Deleted (archived) salary rule ${p0}.`,
    "salaryRuleNameExample": "E.g.: BASIC, Net salary…",
    "salaryStructureRefLabel": (p0) => `Structure #${p0}`,
    "salaryCategoryRefLabel": (p0) => `Category #${p0}`,
    "partnerRefLabel": (p0) => `Partner #${p0}`,
    "countryRefLabel": (p0) => `Country #${p0}`,
    "salaryRuleStatusLabel": "Salary rule status",
    "deleteSalaryRuleLabel": (p0) => `Delete salary rule ${p0}`,
    "noSalaryRulesMatchSearch": "No salary rules match the search criteria.",
    "openCreateProductFormLabel": "Open new product creation form",
    "productNameRequired": "Product name is required.",
    "invalidSalePriceMessage": "Invalid sale price (must be a number greater than or equal to 0).",
    "invalidCostPriceMessage": "Invalid cost price (must be a number greater than or equal to 0).",
    "createProductLabel": (p0) => `Create product ${p0}`,
    "productSavedMessage": "Product saved.",
    "taxRefLabel": (p0) => `Tax #${p0}`,
    "barcodeLabel": "Barcode",
    "displayedFromDataHint": "Displayed from data — not editable via this API",
    "uomRefLabel": (p0) => `Unit #${p0}`,
    "costPriceLabel": "Cost price",
    "canBeSoldLabel": "Can be sold",
    "canBePurchasedLabel": "Can be purchased",
    "notTrackedLabel": "Not tracked",
    "byLotLabel": "By lot",
    "bySerialNumberLabel": "By serial number",
    "lotValuationLabel": "Lot valuation",
    "forecastQuantityLabel": "Forecast quantity",
    "incomingLabel": "Incoming",
    "outgoingLabel": "Outgoing",
    "productDetailsLabel": "Product details",
    "inventoryLabel": "Inventory",
    "switchTabLabel": (p0) => `Switch tab ${p0}`,
    "openProductListLabel": "Open product list",
    "searchForKeywordLabel": (p0) => `Search “${p0}”`,
    "productDeletedMessage": (p0) => `Deleted (archived) product ${p0}.`,
    "archiveProductLabel": (p0) => `Archive product ${p0}`,
    "showArchivedProductsLabel": "Show archived products too",
    "hideArchivedProductsLabel": "Hide archived products",
    "productCategoryRefLabel": (p0) => `Category #${p0}`,
    "productStatusLabel": "Product status",
    "deleteProductLabel": (p0) => `Delete product ${p0}`,
    "noProductsMatchSearch": "No products match the search criteria.",
    "fromDateBeforeToDateMessage": "From date must be before or equal to To date.",
    "erpGeneralLedgerHttpErrorMessage": (p0, p1) => `ERP API returned HTTP ${p0} at ${p1}/acc/general-ledger`,
    "generalLedgerLabel": "General ledger",
    "openingBalanceLabel": "Opening balance",
    "noJournalEntriesInPeriod": "No journal entries in the selected period.",
    "generalLedgerTotalLabel": "General ledger total",
    "journalNameRequired": "Journal name is required.",
    "journalCodeRequired": "Journal code is required.",
    "invalidSequenceNumberMessage": "Invalid sequence number (must be an integer greater than or equal to 0).",
    "journalSavedMessage": "Journal saved.",
    "noDefaultAccountLabel": "(No default account set)",
    "separateRefundSequenceLabel": "Separate sequence for refunds",
    "separatePaymentSequenceLabel": "Separate sequence for payments",
    "journalDeletedMessage": (p0) => `Deleted (archived) journal ${p0}.`,
    "journalNameExample": "E.g.: BNK1, Bank…",
    "journalAccountRefLabel": (p0) => `Account #${p0}`,
    "journalStatusLabel": "Journal status",
    "deleteJournalLabel": (p0) => `Delete journal ${p0}`,
    "noJournalsMatchSearch": "No journals match the search criteria.",
    "accountCodeRequired": "Account code is required.",
    "accountNameRequired": "Account name is required.",
    "accountSavedMessage": "Account saved.",
    "allowReconcileLabel": "Allow reconciliation",
    "deferredAccountLabel": "Deferred account",
    "deletedAccountArchivedMsg": (p0) => `Deleted (archived) account ${p0}.`,
    "accountCodeExample": "E.g.: 111, Cash…",
    "accountStatusLabel": "Account status",
    "deleteAccountLabel": (p0) => `Delete account ${p0}`,
    "noAccountsMatchSearch": "No accounts match the search criteria.",
    "taxNameRequired": "Tax name is required.",
    "taxValueInvalid": "Invalid tax value (must be a number).",
    "taxSaved": "Tax saved.",
    "taxGroupLabel": (p0) => `Tax group #${p0}`,
    "taxValueLabel": "Tax value",
    "taxPercentHint": "As % with percentage type; empty = 0",
    "taxGroupByIdLabel": (p0) => `Tax group #${p0}`,
    "notSetKeepAllocationHint": "(Not set — keep existing allocation lines when editing)",
    "priceIncludesTaxLabel": "Price includes tax",
    "deletedTaxArchivedMsg": (p0) => `Deleted (archived) tax ${p0}.`,
    "taxGroupRefLabel": (p0) => `Tax group #${p0}`,
    "taxStatusLabel": "Tax status",
    "deleteTaxLabel": (p0) => `Delete tax ${p0}`,
    "noTaxesMatchSearch": "No taxes match the search criteria.",
    "currencyCodeRequired": "Currency code is required.",
    "currencyCodeMaxLength": "Currency code maximum 3 characters (ISO 4217 code).",
    "currencySymbolRequired": "Currency symbol is required.",
    "roundingInvalid": "Invalid rounding (must be a number greater than 0).",
    "numericIsoCodeInvalid": "Invalid numeric ISO code (must be an integer).",
    "currencySaved": "Currency saved.",
    "currencyCodeIsoLabel": "Currency code (ISO)",
    "currencyCodeMaxHint": "Maximum 3 characters, e.g. VND, USD",
    "roundingLabel": "Rounding",
    "roundingEmptyDefaultHint": "Leave empty = 0.01",
    "autoCalculatedFromRounding": "Auto-calculated from Rounding",
    "currencyUnitTextLabel": "Currency unit (text)",
    "minorCurrencyUnitLabel": "Minor currency unit (cents)",
    "numericIsoCodeLabel": "Numeric ISO code",
    "beforeAmountLabel": "Before amount",
    "afterAmountLabel": "After amount",
    "deletedCurrencyArchivedMsg": (p0) => `Deleted (archived) currency ${p0}.`,
    "currencyStatusLabel": "Currency status",
    "deleteCurrencyLabel": (p0) => `Delete currency ${p0}`,
    "noCurrenciesMatchSearch": "No currencies match the search criteria.",
    "jobPositionNameRequired": "Job position name is required.",
    "companyRequired": "Company is required.",
    "hiringTargetNonNegative": "Hiring target must be a non-negative number.",
    "jobPositionSaved": "Job position saved.",
    "jobPositionExample": "E.g.: Sales Manager",
    "recruiterLabel": "Recruiter",
    "hiringTargetEmployeesLabel": "Hiring target (employees)",
    "jobDescriptionLabel": "Job description",
    "keepRawHtmlHint": "Keep the raw HTML as in Odoo data (no rich text editor yet)",
    "requirementsLabel": "Requirements",
    "currentEmployeesCountHint": "Count of current employees by position — read-only",
    "expectedTotalLabel": "Expected total",
    "expectedTotalFormulaHint": "Current + hiring target as in Odoo's calculation — read-only",
    "companyCountryCodeLabel": "Company country code",
    "employeesInPositionLabel": "Employees in this position",
    "expectedSkillsLabel": "Expected skills",
    "jobSkillLinesReadOnlyHint": "hr.job.skill lines — read-only (skill lines cannot be edited on this page yet)",
    "deletedJobPositionArchivedMsg": (p0) => `Deleted (archived) job position ${p0}.`,
    "departmentRefLabel": (p0) => `Department #${p0}`,
    "employeeTypeRefLabel": (p0) => `Employee type #${p0}`,
    "jobPositionStatusLabel": "Job position status",
    "deleteJobPositionLabel": (p0) => `Delete job position ${p0}`,
    "noJobPositionsMatchSearch": "No job positions match the search criteria.",
    "nothingToPayLabel": "Nothing to pay",
    "awaitingBillLabel": "Awaiting bill",
    "fullyPaidLabel": "Fully paid",
    "goodsNotReceivedLabel": "Goods not received",
    "partiallyReceivedLabel": "Partially received",
    "fullyReceivedLabel": "Fully received",
    "approvalDateLabel": "Approval date",
    "receiptStatusLabel": "Receipt status",
    "requestForQuotationRefLabel": (p0) => `Request for Quotation #${p0}`,
    "sendRfqLabel": "Send RFQ",
    "rfqSentToVendorMsg": "RFQ sent to vendor.",
    "requestApprovalLabel": "Request approval",
    "purchaseApprovalRequestedMsg": "Purchase order approval requested.",
    "approveOrderLabel": "Approve order",
    "purchaseOrderApprovedConfirmedMsg": "Purchase order approved and confirmed.",
    "purchaseOrderConfirmedMsg": "Purchase order confirmed.",
    "cannotCreatePurchaseBillMsg": "Cannot create a purchase bill yet: all lines already match the balance by the product's invoicing method (by ordered or received quantity) — the remaining difference is only versus the total ordered quantity",
    "createPurchaseBillForDifference": "Create purchase bill / reversal document for order–bill difference",
    "cancelRfqLabel": "Cancel request for quotation",
    "backToRfqHint": "Back to request for quotation: adjust quantity against the purchase bill then confirm again (increase: generates a receipt for the increase; decrease below received: generates a return for the excess)",
    "backToRfqMsg": "Order sent back to request for quotation — adjust line quantities (increase or decrease) then click Confirm to generate a receipt for the increase or a return for the excess received.",
    "resetToDraftLabel": "Reset to draft",
    "rfqResetToDraftMsg": "Request for quotation reset to draft.",
    "confirmDeleteRfqPermanently": (p0) => `Are you sure you want to permanently delete ${p0}? This action cannot be undone.`,
    "confirmCancelRfq": (p0) => `Are you sure you want to cancel ${p0}? A cancelled order can be reset to draft or permanently deleted.`,
    "rfqCancelledMsg": "Request for quotation cancelled.",
    "deletedCancelledRfqMsg": (p0) => `Deleted cancelled request for quotation ${p0}.`,
    "draftRfqLabel": "Draft (RFQ)",
    "deleteRfqByNameLabel": (p0) => `Delete request for quotation ${p0}`,
    "noRfqsMatchFilter": "No requests for quotation match the filter criteria.",
    "hoursMinutesDuration": (p0, p1) => `${p0} hours ${p1} minutes`,
    "hoursDuration": (p0) => `${p0} hours`,
    "minutesDuration": (p0) => `${p0} minutes`,
    "sundayLabel": "Sunday",
    "mondayLabel": "Monday",
    "tuesdayLabel": "Tuesday",
    "wednesdayLabel": "Wednesday",
    "thursdayLabel": "Thursday",
    "fridayLabel": "Friday",
    "saturdayLabel": "Saturday",
    "httpErrorAtUrl": (p0, p1) => `HTTP ${p0} at ${p1}`,
    "hrLeaveApproverLabel": "HR in charge of approving leave",
    "managerLeaveApproverLabel": "Manager approves leave",
    "hrAndManagerTwoLevelApproval": "HR and manager both approve (2 levels)",
    "leaveDaysLabel": (p0) => `${p0} days`,
    "remainingLeaveDaysLabel2": (p0) => `${p0} days`,
    "warehouseReceiptLowerLabel": "warehouse receipt",
    "deliveryLabel": "Delivery",
    "deliverySlipLabel": "delivery slip",
    "internalTransferLabel": "Internal warehouse transfer",
    "warehouseFlowLabel": "Warehouse flow",
    "internalTransferSlipLabel": "internal transfer slip",
    "keepPartialLabel": "Keep part",
    "alwaysPresentLabel": "Always Present",
    "inputValueLabel": "Input Value",
    "domainLabel2": "Domain",
    "pythonExpressionLabel": "Python expression",
    "pythonCodeLabel2": "Python code",
    "alwaysVisibleLabel": "Always visible",
    "neverVisibleLabel": "Never visible",
    "ifResultNotZeroLabel": "If Result is not zero",
    "availableVariablesHint": "Available variables: payslip, employee, version, company, result_rules, categories, worked_days, inputs.",
    "conditionAndPayrollOutputHint": "Condition output: result (boolean). Payroll output: result (base amount), result_rate (default 100.0),",
    "payrollOutputFormulaHint": "result_qty (default 1), result_name; total = result * result_rate / 100 * result_qty.",
    "accountDetailsTitle": "Account details",
    "payrollStructureDetailsTitle": "Payroll structure details",
    "categoryDetailsTitle": "Category details",
    "workingScheduleDetailsTitle": "Working schedule details",
    "employeeTypeDetailsTitle": "Employee type details",
    "workEntryTypeDetailsTitle": "Work entry type details",
    "leaveDetailsTitle": "Leave details",
    "allocationDetailsTitle": "Allocation details",
    "employeeDetailsTitle": "Employee details",
    "salaryRuleGroupDetailsTitle": "Salary rule group details",
    "departmentDetailsTitle": "Department details",
    "salaryRuleDetailsTitle": "Salary rule details",
    "editSalaryRuleTitle": "Edit salary rule",
    "journalDetailsTitle": "Journal details",
    "taxDetailsTitle": "Tax details",
    "currencyDetailsTitle": "Currency details",
    "jobPositionDetailsTitle": "Job position details",
    "newPayrollStructureNote": (p0) => `The new payroll structure will be created via POST ${p0}/api/config/payroll-structures. Name, structure type and payroll journal are required.`,
    "newProductCategoryNote": (p0) => `The new category will be created via POST ${p0}/api/config/product-categories. Only the category name is required.`,
    "newWorkingScheduleNote": (p0) => `The new working schedule will be created via POST ${p0}/api/config/resource-calendars. Only the schedule name is required; enter the time lines on the Working Hours tab.`,
    "newWorkEntryTypeNote": (p0) => `The new work entry type will be created via POST ${p0}/api/config/work-entry-types. Name and code are required; the code is used as a reference in salary rules.`,
    "newEmployeeNote": (p0) => `The new employee will be created via POST ${p0}/api/config/employees. Only the full name is required.`,
    "newProductNote": (p0) => `The new product will be created via POST ${p0}/api/config/products (both the product template and its corresponding product variant). Only the product name is required.`,
    "newJournalNote": (p0) => `The new journal will be created via POST ${p0}/api/config/journals. Journal name and code are required; the code must not duplicate another journal’s.`,
    "newAccountNote": (p0) => `The new account will be created via POST ${p0}/api/config/accounts. Account code and name are required; the code must not duplicate another account’s.`,
    "newTaxNote": (p0) => `The new tax will be created via POST ${p0}/api/config/taxes. Only the tax name is required.`,
    "newCurrencyNote": (p0) => `The new currency will be created via POST ${p0}/api/config/currencies. Code (ISO, at most 3 characters) and symbol are required; decimals are derived automatically from Rounding.`,
    "deleteJournalEntryPrefix": "Are you sure you want to delete the cancelled journal entry",
    "deletePayrollStructurePrefix": "Are you sure you want to delete the payroll structure",
    "deleteWorkingSchedulePrefix": "Are you sure you want to delete the working schedule",
    "deleteWorkEntryTypePrefix": "Are you sure you want to delete the work entry type",
    "deleteLeaveRequestPrefix": "Are you sure you want to delete the leave request",
    "deleteAllocationPrefix": "Are you sure you want to delete the leave allocation",
    "deleteEmployeePrefix": "Are you sure you want to delete the employee",
    "deleteSalaryRuleGroupPrefix": "Are you sure you want to delete the salary rule group",
    "deleteDepartmentPrefix": "Are you sure you want to delete the department",
    "deleteSalaryRulePrefix": "Are you sure you want to delete the salary rule",
    "deleteProductPrefix": "Are you sure you want to delete the product",
    "deleteJournalPrefix": "Are you sure you want to delete the journal",
    "deleteAccountPrefix": "Are you sure you want to delete the account",
    "deleteTaxPrefix": "Are you sure you want to delete the tax",
    "deleteCurrencyPrefix": "Are you sure you want to delete the currency",
    "deleteJobPositionPrefix": "Are you sure you want to delete the job position",
    "deleteRfqCancelledPrefix": "Are you sure you want to delete the cancelled request for quotation",
    "cancelJournalEntryPrefix": "Are you sure you want to cancel the journal entry",
    "resetJournalEntryPrefix": "Are you sure you want to reset the journal entry",
    "resetJournalEntrySuffix": "to Draft?",
    "archivePayrollStructureNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/payroll-structures/{id}/archive and will no longer appear in the default list.",
    "archiveWorkingScheduleNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/resource-calendars/{id}/archive and will no longer appear in the default list.",
    "archiveWorkEntryTypeNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/work-entry-types/{id}/archive and will no longer appear in the default list.",
    "archiveEmployeeNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/employees/{id}/archive and will no longer appear in the default list.",
    "archiveSalaryRuleGroupNote": "The ERP does not hard-delete salary rule groups: the group will be archived (active = false) via POST /api/config/salary-rule-categories/{id}/archive and will no longer appear in the default list.",
    "archiveDepartmentNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/departments/{id}/archive and will no longer appear in the default list.",
    "archiveSalaryRuleNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/salary-rules/{id}/archive and will no longer appear in the default list.",
    "archiveProductNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/products/{id}/archive and will no longer appear in the default list. The associated product template will also be archived.",
    "archiveJournalNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/journals/{id}/archive and will no longer appear in the default list.",
    "archiveAccountNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/accounts/{id}/archive and will no longer appear in the default list.",
    "archiveTaxNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/taxes/{id}/archive and will no longer appear in the default list.",
    "archiveCurrencyNote": "The ERP does not hard-delete this record: it will be archived (active = false) via POST /api/config/currencies/{id}/archive and will no longer appear in the default list.",
    "archiveJobPositionNote": "The ERP does not hard-delete job positions: the position will be archived (active = false) via POST /api/config/jobs/{id}/archive and will no longer appear in the default list.",
    "accountSystemHeading": "Account system",
    "taxSystemHeading": "Tax system",
    "currencySystemHeading": "Currency system",
    "rfqHeading": "Request for quotation",
    "previousPeriodParen": (p0) => `Previous period (${p0})`,
    "thisQuotationName": "this quotation",
    "thisRfqName": "this request for quotation",
    "quotationDeleteDraftCancelledOnlyNote": "Only draft or cancelled quotations can be deleted (DELETE /acc/sale-orders/{id}); the BE blocks deletion of quotations with delivery pickings.",
    "rfqDeleteCancelledOnlyNote": "Only requests for quotation in the Cancelled state can be deleted (DELETE /acc/purchase-orders/{id}); the BE blocks deletion of orders that still have receipt pickings.",
    "journalEntryDeleteListNote": "Only journal entries in the Cancelled state can be deleted (DELETE /acc/journal-entries/{id}); a draft entry must be cancelled on the detail page first.",
    "journalLinesSaveNote": "Click Save line (floppy disk) or Post to have the system recalculate tax, totals, receivable/payable lines and warehouse valuation (COGS/152) from the lines above. Tax on existing lines is locked (cannot be edited/removed), and an invoice with lines cannot gain new product lines — to add a new product, add it on the origin order (reset to quotation → add line → confirm again) or create a new invoice from the order. Physical stock quantities only change via warehouse receipt/delivery pickings.",
    "journalCreateSaveFirstNote": "Click Save (floppy-disk icon in the header) to save the draft entry first; once saved, the Post button (lock icon) appears to post it (the document number is issued on posting).",
    "reconciledPaymentEntryEditNote": "Reconciled payment entry: changing the account, amount or date of a reconciled line and then saving removes the reconciliation with the related invoice/bill (the invoice falls back to unpaid or partial); editing only the label, partner or maturity date keeps the reconciliation.",
    "draftInvoiceLinesEditNote": "Draft invoice/bill/refund: edit product lines on the Invoice details tab, then click Save line (floppy disk) or Post to recalculate tax/totals/receivables. If quantities exceed the order family’s ordered total, open the origin order from the warning line, reset it to quotation, fix the quantities and confirm again (generating supplementary delivery/receipt pickings for the increase). Resetting a posted document to draft removes its reconciliations with related payment documents (the payment documents stay).",
    "journalResetToDraftNote": "Once reset to draft, the entry can be edited; to delete it, cancel it first. The issued document number is kept and reused at the next posting if the BE allows it.",
    "postedInvoiceResetToDraftNote": "For posted invoices/bills/refunds only: reconciliations with related payment documents are removed when resetting to draft (the payment documents stay, shown as unreconciled on the Payment documents page). After re-posting, use the Reconcile button to reconcile with the old payment if suitable, or create a new payment document.",
    "journalCancelNote": "After cancellation, the entry moves to Cancelled and the Delete button appears to delete it permanently; you can still reset it to draft with the Reset to draft button if you want to keep editing.",
    "journalDeleteNote": "This permanently deletes the cancelled entry via DELETE /acc/journal-entries/{id} and cannot be undone.",
    "allocatedAmountLabel": (p0) => `Allocated amount (${p0})`,
    "noJournalEntryYetNote": "No journal entry yet — the payment journal entry will be created when the document is posted.",
    "unreconciledPaymentAlert": (p0, p1) => `This document no longer reconciles with the related ${p0} (currently reconciled amount: ${p1}). If no longer needed, you can delete this document permanently with the trash button in the header — the attached payment journal entry and related invoice links will be deleted with it.`,
    "partlyReconciledPaymentAlert": (p0, p1, p2) => `This document has only reconciled ${p0} out of ${p1} — ${p2} remains unreconciled and can still be applied to invoices of the same customer in the “Unallocated credit” block on the invoice page or via the Reconciliation screen.`,
    "cancelledDocumentCannotPost": "A cancelled document can no longer be posted.",
    "deletePaymentDocSideEffects": "The attached payment journal entry and related invoice links will be deleted with it and cannot be restored.",
    "oneLineSelectedNote": "1 line selected — select another counterpart line (one Debit, one Credit, same receivable/payable account and partner).",
    "reconcileMinResidualNote": "(minimum of the two outstanding amounts).",
    "reconcileBetweenWord": "between",
    "reconcileCreatedNote": "The reconciliation is created from this action; the payment status of related invoices will be recalculated from their post-reconciliation outstanding amounts.",
    "attendanceDayTitle": (p0, p1) => `Attendance — ${p0} · ${p1}`,
    "normalWorkHoursValue": (p0) => `Normal work hours: ${p0}`,
    "overtimeHoursValue": (p0) => `Overtime: ${p0}`,
    "scheduledLeaveHoursValue": (p0) => `Scheduled leave: ${p0}`,
    "showingAttendanceOfPrefix": "Showing attendance for",
    "forPayslipFragment": "for payslip",
    "payslipPeriodRangeLabel": (p0, p1) => `· Period ${p0} → ${p1}`,
    "lockedPayslipAttendanceNote": "— only the attendance that generated this payslip; the month and employee are locked to the payslip.",
    "monthlyTotalLabel": (p0) => `Month total ${p0}`,
    "jobStartedDurationLine": (p0, p1) => `Started: ${p0} · Duration: ${p1}`,
    "gateCheckLine": (p0, p1) => `Gate check: ${p0} (${p1})`,
    "testRunIntroNote": "Run parallel ERP↔Odoo tests right from the UI: run core runs everything once, run extension runs each N(x) step individually. Only one run at a time — the page locks the other run buttons while running and updates results until completion or failure. Afterwards, compare the figures on the functional pages (Journal entries, Attendance, Payslips…) of the frontend.",
    "runStatusLoadFailed": (p0) => `Could not read the run status: ${p0}`,
    "coreRunDescription": "Runs the ERP’s whole core chain (comparing books/documents between the two systems, with the “ALL MATCH: true” conclusion gate; the BE runs the harness without a mode — the canonical chain always runs in mixed mode, and the server stops the process after 120 minutes itself). This run may take many minutes — other pages stay open while waiting for the result here.",
    "coreRunningLabel": (p0) => `Core run in progress… (${p0})`,
    "extensionRunDescription": "Pick an N(x) step and click its row’s run button: the BE runs only that step (with the harness background preparation, the “CHAIN ALL MATCH (every snapshot): true” gate, at most 60 minutes per step on the BE) and reports success/failure right on the row. Each step runs independently — no need to run the whole extension chain; the step catalog is looked up from the harness at runtime by the BE, so adding/removing steps in the harness makes them appear here automatically (click the reload button next to the search box if you just edited the harness).",
    "stepRunDetailsHeading": (p0, p1) => `Step run details ${p0} (${p1})`,
    "lineFallbackLabel": "a line",
    "serialNumberWord": "serial number",
    "lotNumberWord": "lot number",
    "trackedLotSerialNote": "Some products track lots/serials: the Lot/Serial fields are pre-filled with the lots/serials already reserved on delivery/internal-transfer pickings — edit them to change the delivered lot, or enter the lot number/serial numbers separated by commas/spaces on receipts.",
    "shortagesPrefix": "Out of stock: not yet reserved enough for",
    "reservationShortageSuffix": ". Incoming stock will be reserved additionally when you click Check reservation; confirming the picking delivers the reserved part and creates a backorder for the remainder if backorder creation is chosen.",
    "doneQtyEmptyNote": "A blank/0 done quantity means that line is not processed in this confirmation; the remainder will be on the backorder picking if you choose to create a backorder in the confirmation dialog.",
    "pickingAutoCreatedNote": "Pickings are generated automatically from confirmed purchase/sales orders: receipts increase stock and the received quantity on the purchase order; deliveries decrease stock and increase the delivered quantity on the sales order. To correct a completed picking, create a return picking instead of editing it directly.",
    "confirmPickingPrefix": (p0) => `Are you sure you want to confirm ${p0}`,
    "cancelPickingPrefix": (p0) => `Are you sure you want to cancel ${p0}`,
    "createReturnForPickingPrefix": (p0) => `Create a return picking for ${p0}`,
    "pickingStockUpdateSuffix": "? Stock will be updated from the done quantity on each line.",
    "pickingCancelledSuffix": "? A cancelled picking can no longer be confirmed; stock does not change.",
    "returnQtyNotExceedSuffix": "— the return quantity must not exceed the done quantity on each original line.",
    "internalTransferNeedsTwoWarehousesNote": (p0) => `The system currently has only ${p0} internal warehouse(s) — internal transfers need at least two different internal warehouses (create more warehouses in Configuration first).`,
    "payslipCreateAutoComputeNote": "After creation, the payslip automatically computes salary lines from the salary structure attached directly to the employee (not via a structure type). The backend requires every input line to have an Input Type ID — if the salary structure does not allow these input types, the ERP returns a clear error.",
    "noInputLinesNote": "No input lines — the payslip will consist only of worked days and salary lines from the salary structure.",
    "payslipAttendanceLoadFailedNote": "Could not load this payslip period’s attendance from the ERP — the attendance figures below may be incomplete.",
    "noAttendanceShiftsInPeriodNote": "The employee has no attendance shifts in this period. Employees paid by working schedule (not actual attendance) still get workday lines from the schedule’s standard hours — see the Workdays tab.",
    "noPayslipJournalEntryNote": "This payslip has no journal entry yet — the entry is generated when the payslip is computed from salary lines configured with Debit/Credit accounts; without that configuration, a line pair is posted for the net pay.",
    "payslipJournalEntryLoadFailed": (p0) => `Could not load journal entry #${p0} details from the ERP — only the payslip information is shown; open the journal entry to see everything.`,
    "paidInFullLabel": "Paid in full",
    "payslipComputeDialogNote": "The system recalculates workdays and salary lines of the draft payslip from current attendance/configuration, and generates a new draft journal entry replacing the old one. Input lines are kept as-is. Applies only to draft payslips whose journal entry is not yet posted and not reconciled with external documents.",
    "payslipValidateDialogNote": "The payslip moves to validated and the salary journal entry (if any) is posted. Confirming does not by itself mark the payslip Paid — the Paid state only arises on payment/reconciliation (the Pay or Reconcile buttons on this payslip take you to the payslip’s corresponding page, or manual registration/reconciliation). Salary lines stay as computed at creation (not recalculated).",
    "payslipDraftDialogNote": "The payslip returns to draft and the salary journal entry (if any) returns to draft. Reconciliations with related salary payment documents are removed — the payment documents are not deleted, stay linked to the payslip and can be reused when paying again after confirmation; the internal withholding reconciliation inside the salary journal entry is kept.",
    "payslipCancelDialogNote": "The payslip moves to cancel; the salary journal entry is cancelled and all reconciliations are removed. Related salary payment documents (if any) become unreconciled and can be deleted on the Payment documents page. A cancelled payslip is final — only permanent deletion remains.",
    "irreversibleActionNote": "This action cannot be undone.",
    "relatedPaymentsDeletedWithLabel": (p0, p1) => ` and ${p0} related payment document(s) (${p1}) will be deleted with it`,
    "paySelectedPayslipsLabel": (p0) => `Pay (${p0})`,
    "loadedPayslipsTotalLabel": (p0) => `Total (${p0} payslip(s) loaded)`,
    "payForPayslipsTitle": (p0) => `Pay ${p0} payslip(s)`,
    "leaveEditOnlyPendingNote": "Leave requests can only be edited while pending approval (like the Odoo form); in the current state the form is read-only, and the action buttons above still work according to the state.",
    "approvedLeaveCannotDeleteNote": "Approved leave requests cannot be deleted directly through this path; unapproved requests are permanently deleted from the system.",
    "fromWord": "from",
    "toWord": "to",
    "approvedLeaveOfEmployee": (p0) => `Approved leave request for ${p0}.`,
    "rejectedLeaveOfEmployee": (p0) => `Rejected leave request for ${p0}.`,
    "allocationEditBlockedNote": "Approved or refused allocations cannot be edited directly on this form (just like the Odoo allocation form); to delete one, refuse it first, then delete if needed.",
    "allocationDeleteOnlyPendingNote": "Only pending or refused allocations can be deleted; an approved allocation must be refused first.",
    "approvedAllocationOfEmployee": (p0) => `Approved allocation for ${p0}.`,
    "rejectedAllocationOfEmployee": (p0) => `Rejected allocation for ${p0}.`,
    "daysWord": "days",
    "currentAttendanceLabel": (p0) => `Current attendance: ${p0}`,
    "employeePersonalInfoCreateNote": "Other personal information will appear on this tab once the employee is created. Note: the employee configuration API does not yet accept personal-information fields, so this group is view-only.",
    "employeeAttendanceTabCreateNote": "Attendance and leave information will appear on this tab once the employee is created.",
    "workingScheduleAttendanceLinesNote": "This schedule’s working time ranges. Enable “By duration” for full-day lines counted in hours (like a 40-hour/week schedule), or disable it to enter start–end times per shift.",
    "workingScheduleLinesLoadFailedNote": "No working-time lines of this schedule could be loaded — saving now would replace all time lines with an empty list. Reload the page before saving if this schedule originally had time ranges.",
    "attendanceLinesTotalLabel": (p0, p1) => `Total: ${p0} hours over ${p1} day(s)`,
    "workEntryTypePayrollImpactNote": "How this work entry type’s definition affects payslips and payroll computation.",
    "salaryRuleGroupsLoadFailedNote": "Could not read the current salary rule groups from the ERP — the salary group fields are locked and will be kept as-is on save.",
    "workEntryTypeConfigNote": "Configure approval, allocation and leave-request management for this work entry type.",
    "payrollStructureSaveFirstNote": "Save the payroll structure first before attaching and editing salary rules (like the Odoo form).",
    "payrollStructureRulesLoadFailedNote": "Could not load the structure’s current rule list from the ERP — the attach/detach buttons are locked and saving will keep the currently attached rule set. Reload the page before changing rules.",
    "payrollStructureRulesTableNote": "The table is display-only — click a row to edit the rule in the dialog (designed like the Salary Rules detail page); changes apply to the table and are written to the ERP only when you click Save payroll structure. Detaching from the structure does not delete the rule record.",
    "applyRuleChangesToTableNote": "Apply changes to the rule row in the table — written to the ERP only when you click Save payroll structure.",
    "ruleGroupsTagsLoadFailedNote": "Could not load the rule’s current groups/tags from the ERP — the group/tag fields are locked and the old relations will be kept when saving the structure.",
    "viewProductActivity": (p0) => `View product ${p0}`,
    "saveProductChangesActivity": (p0) => `Save changes to ${p0}`,
    "openProductActivity": (p0) => `Open product ${p0}`,
    "currentTaxStringLabel": (p0) => `Current tax string on the product: ${p0}`,
    "groupTaxNote": "This is a group tax: the current child-tax list is kept in the DB; this form cannot edit the child taxes.",
    "deletePayslipPermanentlyLabel": (p0) => `Permanently delete this payslip and its associated journal entry${p0}`,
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
    "attendanceStatusAria": "Statut du pointage du jour",
    "erpApiHttpErrorTrialBalance": (p0, p1) => `L'API ERP a retourné HTTP ${p0} à ${p1}/acc/trial-balance`,
    "erpJavaNotRunningCheck": (p0, p1) => `${p0}. Vérifiez si l'ERP Java est en cours d'exécution à ${p1}.`,
    "erpApiUnreachable": "API ERP inaccessible",
    "erpApiHttpError": (p0) => `L'API ERP a retourné HTTP ${p0}`,
    "collapseLabel": "Réduire",
    "expandLabel": "Développer",
    "totalForCode": (p0) => `Total ${p0}`,
    "noAccountBalanceInPeriod": "Aucun compte ne présente de solde/mouvement sur la période sélectionnée.",
    "balancedLabel": "Équilibré",
    "unbalancedLabel": "Non équilibré",
    "balanceSheetLabel": "Bilan comptable",
    "balanceSheetReportIdResolveError": (p0, p1, p2) => `Impossible de résoudre le reportId du bilan comptable par xmlid '${p0}' (HTTP ${p1} à ${p2}/acc/report/resolve)`,
    "balanceSheetReportResolveError": "Impossible de résoudre un rapport de bilan depuis l'ERP",
    "erpApiHttpErrorReport": (p0, p1) => `L'API ERP a retourné HTTP ${p0} à ${p1}/acc/report`,
    "erpApiHttpErrorComparison": (p0) => `L'API ERP a retourné HTTP ${p0}`,
    "balanceDrillDownLabel": (p0) => `— Solde : ${p0}`,
    "noInvoiceToIssue": "Aucune facture à émettre",
    "invoiceToIssue": "Facture à émettre",
    "allInvoicesIssued": "Toutes les factures ont été émises",
    "upsellOpportunity": "Opportunité de vente additionnelle",
    "notDelivered": "Non livré",
    "startedLabel": "Commencé",
    "partiallyDelivered": "Livré partiellement",
    "fullyDelivered": "Entièrement livré",
    "payingLabel": "En cours de paiement",
    "partiallyPaidLabel": "Payé partiellement",
    "reversedLabel": "Extourné",
    "orderLinesLoadError": "Impossible de charger les lignes de commande depuis l'ERP — redémarrez la JVM du BE (version mise à jour) puis rechargez cette page.",
    "noProductLinesYet": "Aucune ligne de produit pour le moment.",
    "paymentRequestLabel": "Demande de paiement",
    "signatureRequestLabel": "Demande de signature",
    "deliveryStatusLabel": "Statut de livraison",
    "draftDocumentLabel": "(Document brouillon)",
    "openStockPickingDetail": "Ouvrir le détail de ce document d'entrepôt",
    "savingLabel": "Enregistrement…",
    "saveChangesLabel": "Enregistrer les modifications",
    "quotationNumberLabel": (p0) => `Devis n° ${p0}`,
    "sendQuotation": "Envoyer le devis",
    "quotationSentToCustomer": "Devis envoyé au client.",
    "confirmOrder": "Confirmer la commande",
    "salesOrderConfirmed": "Commande de vente confirmée.",
    "cannotCreateInvoiceMatched": "Impossible de créer une facture : toutes les lignes correspondent déjà au solde selon l'étape de la politique de facturation du produit (quantité commandée ou livrée) — l'écart restant ne concerne que la quantité totale commandée",
    "createInvoiceOrRefundByDifference": "Créer une facture de vente / un avoir selon l'écart commande–facture",
    "cancelQuotation": "Annuler le devis",
    "resetToQuotationHint": "Remettre en devis : ajustez les quantités selon la facture puis confirmez à nouveau (augmentation : génère un bon de livraison pour la quantité supplémentaire ; diminution sous le livré : génère un bon de retour pour l'excédent)",
    "orderResetToQuotationSuccess": "Commande remise en devis — ajustez les quantités des lignes (augmentation ou diminution) puis cliquez sur Confirmer pour générer un bon de livraison pour l'augmentation ou un bon de retour pour la quantité livrée en excédent.",
    "resetQuotation": "Réinitialiser le devis",
    "quotationResetToDraft": "Devis réinitialisé en brouillon.",
    "orderDetails": "Détail de la commande",
    "confirmDeleteQuotationForever": (p0) => `Voulez-vous vraiment supprimer définitivement ${p0} ? Cette action est irréversible.`,
    "confirmCancelQuotation": (p0) => `Voulez-vous vraiment annuler ${p0} ? Un devis annulé peut être remis en brouillon ou supprimé définitivement.`,
    "quotationCancelled": "Devis annulé.",
    "processingLabel": "Traitement…",
    "erpApiHttpErrorAtUrl": (p0, p1) => `L'API ERP a retourné HTTP ${p0} à ${p1}`,
    "erpApiError": "Erreur de l'API ERP",
    "quotationDeletedSuccess": (p0) => `Devis ${p0} supprimé.`,
    "deleteQuotationNamed": (p0) => `Supprimer le devis ${p0}`,
    "noQuotationMatchingFilter": "Aucun devis ne correspond aux critères de filtre.",
    "deletingLabel": "Suppression…",
    "sentRfqLabel": "RFQ envoyé",
    "paymentStatusLabel": (p0) => `Statut du paiement : ${p0}`,
    "refundOutstandingLabel": "Reste à rembourser",
    "stillToPayLabel": "Reste à payer",
    "stillToReceiveLabel": "Reste à encaisser",
    "invoiceReconciledWithPayment": (p0, p1) => `${p0} de ${p1} a été rapproché avec cette facture.`,
    "invoiceNeedsProductLine": "Une facture doit comporter au moins une ligne de produit.",
    "newProductLineNeedsProduct": "Chaque nouvelle ligne de produit doit sélectionner un produit.",
    "productLineQuantityPositive": "La quantité sur chaque ligne de produit doit être supérieure à 0.",
    "productLineUnitPriceNonNegative": "Le prix unitaire sur chaque ligne de produit doit être supérieur ou égal à 0.",
    "erpApiHttpErrorDetail": (p0) => `L'API ERP a retourné HTTP ${p0}`,
    "journalNotSelected": "Aucun journal sélectionné.",
    "paymentEntryJournalRestriction": "Les écritures de paiement ne peuvent utiliser qu'un journal de banque ou de caisse.",
    "manualEntryJournalRestriction": "Les écritures manuelles ne peuvent utiliser qu'un journal de type Général (general). Pour enregistrer de la trésorerie/caisse, créez un nouveau document de paiement.",
    "entryDateNotSelected": "Date d'écriture non sélectionnée.",
    "entryMinTwoLines": "Une écriture doit comporter au moins 2 lignes.",
    "lineAccountNotSelected": (p0) => `Ligne ${p0} sans compte sélectionné.`,
    "lineAmountNegative": (p0) => `Ligne ${p0} : le montant ne doit pas être négatif.`,
    "lineDebitCreditExclusive": (p0) => `Ligne ${p0} : un seul côté — Débit ou Crédit — doit être supérieur à 0.`,
    "debitCreditImbalance": (p0, p1) => `Total Débit (${p0}) n'est pas égal au Total Crédit (${p1}).`,
    "postingLabel": "Comptabilisation…",
    "saveEntry": "Enregistrer l'écriture",
    "relatedPurchaseOrderLabel": "Commande d'achat associée",
    "relatedOrderLabel": "Commande associée",
    "purchaseOrderNumberLabel": "N° de commande d'achat",
    "salesOrderNumberLabel": "N° de commande de vente",
    "goodsReturnEntryLabel": (p0) => `Écriture de retour de marchandises (${p0})`,
    "relatedRefundDocumentLabel": "Document de retour associé",
    "relatedReturnDeliveryLabel": "Bon de livraison de retour associé",
    "relatedReturnReceiptLabel": "Bon de réception de retour associé",
    "resizeDocumentNumberColumn": "Faites glisser pour redimensionner la colonne N° de document",
    "resizeDateColumn": "Faites glisser pour redimensionner la colonne Date",
    "resizeJournalColumn": "Faites glisser pour redimensionner la colonne Journal",
    "resizeEntryLinesColumn": "Faites glisser pour redimensionner la colonne Lignes d'écriture",
    "resizeTotalAmountColumn": "Faites glisser pour redimensionner la colonne Montant total",
    "resizeOutstandingColumn": "Faites glisser pour redimensionner la colonne Reste dû",
    "resizePaymentColumn": "Faites glisser pour redimensionner la colonne Paiement",
    "resizeStatusColumn": "Faites glisser pour redimensionner la colonne Statut",
    "debitLineSummary": (p0, p1) => `${p0} Débit ${p1}`,
    "creditLineSummary": (p0, p1) => `${p0} Crédit ${p1}`,
    "resizePaymentDocumentColumn": "Faites glisser pour redimensionner la colonne Document de paiement",
    "resizeRefundDocumentColumn": "Faites glisser pour redimensionner la colonne Document de retour",
    "resizeAmountColumn": "Faites glisser pour redimensionner la colonne Montant",
    "resizeReconciledWithRefundColumn": "Faites glisser pour redimensionner la colonne Rapproché avec le document de retour",
    "openPaymentDocumentDetail": "Ouvrir le détail de ce document de paiement",
    "journalNumberLabel": (p0) => `Journal n° ${p0}`,
    "exampleDocumentRefPlaceholder": "Ex. : HD-001, QĐ vay…",
    "resizeReconciledWithInvoiceColumn": "Faites glisser pour redimensionner la colonne Rapproché avec cette facture",
    "resizeRelatedOrderNumberColumn": (p0) => `Faites glisser pour redimensionner la colonne ${p0}`,
    "resizeOrderDateColumn": "Faites glisser pour redimensionner la colonne Date de commande",
    "resizeRelatedOrderPartnerColumn": (p0) => `Faites glisser pour redimensionner la colonne ${p0}`,
    "openRfqDetail": "Ouvrir le détail de la demande de devis",
    "openSalesOrderDetail": "Ouvrir le détail de la commande de vente",
    "noRelatedOrder": "Aucune commande associée.",
    "openRefundDocumentDetail": "Ouvrir le détail de ce document de retour",
    "resizeSlipNumberColumn": "Faites glisser pour redimensionner la colonne N° de bon",
    "resizeSourceSlipColumn": "Faites glisser pour redimensionner la colonne Bon source",
    "resizeCompletionDateColumn": "Faites glisser pour redimensionner la colonne Date de fin",
    "openReturnSlipDetail": "Ouvrir le détail de ce bon de retour",
    "openOriginalInvoiceDetail": "Ouvrir le détail de cette facture d'origine",
    "resizePayslipColumn": "Faites glisser pour redimensionner la colonne Bulletin de paie",
    "resizeEmployeeColumn": "Faites glisser pour redimensionner la colonne Employé",
    "resizePayrollPeriodColumn": "Faites glisser pour redimensionner la colonne Période de paie",
    "resizeNetPayColumn": "Faites glisser pour redimensionner la colonne Net à payer",
    "openPayslipDetail": "Ouvrir le détail de ce bulletin de paie",
    "resizeReconciledWithEntryColumn": "Faites glisser pour redimensionner la colonne Rapproché avec cette écriture",
    "resizeAccountColumn": "Faites glisser pour redimensionner la colonne Compte",
    "resizeDescriptionColumn": "Faites glisser pour redimensionner la colonne Libellé",
    "dragResizePartnerColumn": "Faites glisser pour redimensionner la colonne Partenaire",
    "dragResizeDebitColumn": "Faites glisser pour redimensionner la colonne Débit",
    "dragResizeCreditColumn": "Faites glisser pour redimensionner la colonne Crédit",
    "dragResizeReconciledColumn": "Faites glisser pour redimensionner la colonne Rapprochée",
    "openJournalEntryContainingLine": "Ouvrir l'écriture comptable contenant cette ligne",
    "vatTaxWithRate": (p0) => `TVA ${p0} :`,
    "vatTaxLabel": "TVA :",
    "dragResizeProductDescriptionColumn": "Faites glisser pour redimensionner la colonne Produit / Description",
    "dragResizeQuantityColumn": "Faites glisser pour redimensionner la colonne Quantité",
    "dragResizeUnitColumn": "Faites glisser pour redimensionner la colonne Unité",
    "dragResizeUnitPriceColumn": "Faites glisser pour redimensionner la colonne Prix unitaire",
    "dragResizeTaxColumn": "Faites glisser pour redimensionner la colonne Taxe",
    "dragResizeSubtotalExclTaxColumn": "Faites glisser pour redimensionner la colonne Sous-total (hors taxe)",
    "unallocatedDebitBalance": "Solde débiteur non affecté",
    "invoiceLineProduct": "Produit sur la ligne de facture",
    "invoiceLineDescription": "Description de la ligne de facture",
    "invoiceLineQuantity": "Quantité de la ligne de facture",
    "vendorPriceStandardPriceOnSave": "Prix fournisseur / prix standard à l'enregistrement",
    "invoiceLineUnitPrice": "Prix unitaire de la ligne de facture",
    "invoiceLineTax": "Taxe appliquée sur la ligne de facture",
    "invoiceHasLinesCannotAddNewLine": "La facture comporte déjà des lignes de produits, impossible d'en ajouter une nouvelle — ajoutez ce produit sur la commande d'origine (retour au devis → ajouter une ligne → Confirmer à nouveau) ou créez une nouvelle facture à partir de la commande",
    "addNewProductLine": "Ajouter une nouvelle ligne de produit",
    "preTaxAmountEstimated": "Montant hors taxe (estimé) :",
    "taxEstimated": "Taxe (estimée) :",
    "totalEstimated": "Total (estimé)",
    "dragResizeDueDateColumn": "Faites glisser pour redimensionner la colonne Date d'échéance",
    "dragResizeActionsColumn": "Faites glisser pour redimensionner la colonne Actions",
    "deleteLine2": (p0) => `Supprimer la ligne ${p0}`,
    "balancedTotalDebitEqualsCredit": (p0) => `Équilibré : Total Débit = Total Crédit = ${p0}.`,
    "differenceTotalDebitMinusCredit": (p0) => `Écart : ${p0} (Total Débit − Total Crédit). Chaque ligne requiert un compte et un seul côté, Débit ou Crédit.`,
    "journalEntryDetail": "Détails de l'écriture comptable",
    "unallocatedDebitForVendor": "Vous avez un solde débiteur non affecté pour ce fournisseur, indiqué ci-dessous.",
    "unallocatedCreditForCustomer": "Vous avez un solde créditeur non affecté pour ce client, indiqué ci-dessous.",
    "returningToDraft": "Retour au brouillon…",
    "cancelingLabel": "Annulation…",
    "deletedCancelledJournalEntry": (p0) => `Écriture comptable annulée ${p0} supprimée.`,
    "dragResizeReferenceColumn": "Faites glisser pour redimensionner la colonne Référence",
    "journalNumber": (p0) => `Journal #${p0}`,
    "deleteJournalEntry": (p0) => `Supprimer l'écriture comptable ${p0}`,
    "noJournalEntriesMatchFilter": "Aucune écriture comptable ne correspond aux critères de filtre.",
    "payrollStructureNameRequired": "Le nom de la structure salariale est obligatoire.",
    "payrollStructureTypeRequired": "Le type de structure salariale est obligatoire.",
    "payrollJournalRequired": "Le journal de paie est obligatoire.",
    "ruleLineNameCodeRequired": (p0) => `Ligne de règle ${p0} : le nom et le code de la règle sont obligatoires.`,
    "payrollStructureSaved": "Structure salariale enregistrée.",
    "itemByValue": (p0) => `Élément #${p0}`,
    "itemByOptionId": (p0) => `Élément #${p0}`,
    "exampleRegularSalary": "Ex. : Salaire normal",
    "notYetSelected": "(Non sélectionné)",
    "payslipTemplateReport": "Modèle de bulletin de salaire (report)",
    "payPeriod": "Période de paie",
    "monthlyPeriod": "Mensuel (monthly)",
    "useWorkdayDetails": "Utiliser le détail des jours travaillés",
    "ytdCalculation": "Calcul YTD",
    "hideBasicSalaryOnPdf": "Masquer le salaire de base sur le PDF",
    "payrollVersionProperties": "Définition des attributs de paie (version properties)",
    "readOnlyPreservedOnSave": "Lecture seule — conservé à l'enregistrement (définit les indemnités contractuelles utilisées sur le bulletin de salaire)",
    "ruleById": (p0) => `Règle #${p0}`,
    "removeFromThisStructure": "Retirer de cette structure",
    "deleteNewRuleLine": "Supprimer la nouvelle ligne de règle",
    "removeRuleFromStructure": "Retirer la règle de la structure",
    "saveStructureBeforeAttachingRules": "Enregistrez d'abord la structure, puis vous pourrez y rattacher des règles de paie.",
    "noRulesAttachedToStructure": "Aucune règle de paie n'est encore rattachée à cette structure.",
    "archivedLabel": "Archivé",
    "inUseLabel": "En utilisation",
    "deletedArchivedPayrollStructure": (p0) => `Structure salariale ${p0} supprimée (archivée).`,
    "structureTypeById": (p0) => `Type de structure #${p0}`,
    "countryById": (p0) => `Pays #${p0}`,
    "journalById": (p0) => `Journal #${p0}`,
    "payrollStructureStatus": "Statut de la structure salariale",
    "deletePayrollStructure": (p0) => `Supprimer la structure salariale ${p0}`,
    "noPayrollStructureMatchesSearch": "Aucune structure salariale ne correspond aux critères de recherche.",
    "invalidClockInFormat": "Heure d'arrivée invalide. Saisissez au format HH:mm.",
    "cannotSaveAttendance": "Impossible d'enregistrer le pointage",
    "cannotDeleteAttendance": "Impossible de supprimer le pointage",
    "clockInTime": "Heure d'arrivée",
    "clockOutTime": "Heure de départ",
    "midShiftBreakHours": "Pause pendant le poste (heures)",
    "confirmDeleteLabel": "Confirmer la suppression",
    "missingClockInCannotChangeDailyStatus": "Certains postes n'ont pas d'heure d'arrivée, le statut de présence du jour ne peut donc pas être modifié.",
    "cannotChangeDailyAttendanceStatus": "Impossible de modifier le statut de présence du jour",
    "scheduledLeave": "Congé selon le planning",
    "openShift": "Poste ouvert",
    "erpApiHttpErrorConfig": (p0, p1, p2) => `L'API ERP a renvoyé HTTP ${p0} à ${p1}/api/config/${p2}`,
    "erpApiErrorConfig": (p0) => `Erreur de l'API ERP à /api/config/${p0}`,
    "erpApiHttpErrorAttendancesSearch": (p0, p1) => `L'API ERP a renvoyé HTTP ${p0} à ${p1}/hrm/hr/attendances/search`,
    "employeeByRecordId": (p0) => `Employé #${p0}`,
    "timeWindow": "Fenêtre horaire",
    "employeeById": (p0) => `Employé #${p0}`,
    "attendanceMonth": "Mois de présence",
    "employeesOnSheet": "employés sur la fiche",
    "noActiveEmployees": "Aucun employé n'est actif.",
    "secondsDuration": (p0) => `${p0} secondes`,
    "minutesSecondsDuration": (p0, p1) => `${p0} minutes ${p1} secondes`,
    "backendHttpForPath": (p0, p1) => `Le backend a renvoyé HTTP ${p0} pour ${p1}`,
    "exceptionMessageCheckErpJavaVersion": (p0, p1) => `${p0}. Vérifiez si l'ERP Java à ${p1} exécute la nouvelle version (redémarrez la JVM pour obtenir cet endpoint).`,
    "cannotReadRunStatus": "Impossible de lire l'état du run",
    "runIdNotFound": "runId introuvable",
    "messageBackendRestartedDuringRun": (p0) => `${p0}. Le backend a peut-être redémarré entre-temps, ce run ne peut donc plus être suivi via l'interface — consultez le journal complet dans le bloc de résultats du run le plus récent avant de relancer.`,
    "messageStatusReadFailuresStoppedTracking": (p0, p1) => `${p0}. Tentatives de lecture du statut échouées ${p1} fois consécutives — le suivi automatique s'est arrêté et les boutons d'exécution sont déverrouillés ; forcez le rechargement de la page (F5) pour suivre à nouveau depuis le début.`,
    "cannotStartTestRun": "Impossible de démarrer le run de test",
    "runningLabel": "En cours d'exécution…",
    "successLabel": "Réussi",
    "failureLabel": "Échec",
    "finishedAtLabel": (p0) => `· Terminé : ${p0}`,
    "passedLabel": "réussi",
    "notPassedLabel": "non réussi",
    "fullLogLabel": (p0) => `· Journal complet : ${p0}`,
    "loadingStepCatalog": "Chargement du catalogue des étapes…",
    "filteredStepsCount": (p0, p1) => `${p0}/${p1} étapes`,
    "runningStep": "Étape en cours d'exécution…",
    "runStep": (p0) => `Exécuter l'étape ${p0}`,
    "stepCatalogEmpty": "Le catalogue des étapes est vide.",
    "noStepsMatchSearch": "Aucune étape ne correspond au terme recherché.",
    "salesReturnInvoiceLabel": "Facture de retour de vente",
    "purchaseReturnInvoiceLabel": "Facture de retour d'achat",
    "noInvoiceSelectedYet": "Aucune facture sélectionnée pour le moment.",
    "documentNoRelatedInvoiceAttached": "Aucune facture liée n'est rattachée à ce document.",
    "amountStillOwed": (p0) => `· Reste dû ${p0}`,
    "amountStillPayable": (p0) => `· Reste à payer ${p0}`,
    "amountRequiredLabel": "Montant *",
    "partnerTypeLabel": "Type de partenaire",
    "documentStatusLabel": "Statut du document",
    "draftNewLabel": "Brouillon (nouveau)",
    "noteWillContainPayslipNumber": "La note contiendra le numéro du bulletin de salaire payé (rempli automatiquement par le backend à la création).",
    "noteWillContainInvoiceNumber": "La note contiendra le numéro de la facture payée (rempli automatiquement par le backend à la création).",
    "savePaymentDraft": "Enregistrer le brouillon du document de paiement",
    "paymentDocumentById": (p0) => `Document de paiement #${p0}`,
    "registerAndPostPayment": "Enregistrer et comptabiliser le paiement",
    "postPaymentEntry": "Comptabiliser l'écriture de paiement",
    "deletePaymentEntry": "Supprimer l'écriture de paiement",
    "payslipFragment": "bulletin de paie",
    "invoiceFragment": "facture",
    "attachedPaymentEntryCancelled": "L'écriture de paiement associée est actuellement annulée.",
    "cancelEntry2": "Annuler l'écriture",
    "entryNoLongerReconciled": (p0) => `L'écriture n'est plus rapprochée d'aucun ${p0} associé, elle peut donc être supprimée.`,
    "deletingLabel2": "Suppression…",
    "deleteEntry2": "Supprimer l'écriture",
    "partiallyReconciled": "Partiellement rapprochée",
    "reconciliationRemoved": "Rapprochement supprimé",
    "notReconciled": "Non rapprochée",
    "fromPaymentDate": "À partir de la date de paiement",
    "toPaymentDate": "Jusqu'à la date de paiement",
    "deletePaymentEntryNamed": (p0) => `Supprimer l'écriture de paiement ${p0}`,
    "noMatchingPaymentEntries": "Aucune écriture de paiement ne correspond aux filtres.",
    "categoryNameRequired": "Le nom de la catégorie est obligatoire.",
    "categorySaved": "Catégorie enregistrée.",
    "categoryIdLabel": (p0) => `Catégorie #${p0}`,
    "categoryExample": "Ex. : Laptop, Marchandises…",
    "parentCategoryIdLabel": (p0) => `Catégorie #${p0}`,
    "noMatchingCategories": "Aucune catégorie ne correspond aux critères de recherche.",
    "invoiceIdLabel": (p0) => `Facture #${p0}`,
    "payslipIdLabel": (p0) => `Bulletin de paie #${p0}`,
    "selectOneDebitOneCredit": "Sélectionnez exactement une ligne débit et une ligne crédit.",
    "linesMustShareReceivablePayableAccount": "Les deux lignes doivent utiliser le même compte de tiers.",
    "linesMustSharePartner": "Les deux lignes doivent avoir le même partenaire.",
    "cannotReconcileSameEntryLines": "Impossible de rapprocher deux lignes d'une même écriture sur cet écran.",
    "paymentResidualExceedsInvoiceResidual": (p0, p1) => `Le montant restant dû côté paiement (${p0}) dépasse le montant restant dû côté facture (${p1}) — impossible de rapprocher le surplus.`,
    "reconciledAmountBetweenEntries": (p0, p1, p2) => `${p0} rapproché entre ${p1} et ${p2}.`,
    "selectLine": "Sélectionner la ligne",
    "selectEntryLine": (p0) => `Sélectionner la ligne d'écriture ${p0}`,
    "noOpenReceivablePayableLines": "Il ne reste aucune ligne de tiers ouverte.",
    "showingFirstLines": (p0) => `(affichage des ${p0} premières lignes — affiner avec le champ de recherche)`,
    "andLabel": "et",
    "reconcilingLabel": "Rapprochement…",
    "salesInvoiceFragment": "facture de vente",
    "purchaseInvoiceFragment": "facture d'achat",
    "searchByInvoiceNumberOrPartner": (p0) => `Rechercher par numéro de facture ou ${p0}`,
    "invoiceNumberExample": "Ex. : INV/2026/00001…, client XYZ…",
    "billNumberExample": "Ex. : BILL/2026/08/0001…, fournisseur ABC…",
    "invoiceStatusLabel": (p0) => `Statut ${p0}`,
    "noMatchingInvoices": (p0) => `Aucun ${p0} ne correspond aux critères de filtre.`,
    "profitAndLossReport": "Rapport de résultat d'exploitation",
    "profitLossReportResolveFailed": (p0, p1, p2) => `Impossible de résoudre le reportId du Rapport de résultat d'exploitation par xmlid '${p0}' (HTTP ${p1} à ${p2}/acc/report/resolve)`,
    "workScheduleNameRequired": "Le nom de l'horaire de travail est obligatoire.",
    "workHoursLineLabel": (p0) => `Ligne d'heures de travail ${p0}`,
    "specificDateRequiredForDailySchedule": (p0) => `${p0} : une date précise est obligatoire pour les horaires par jour.`,
    "weekdayRequired": (p0) => `${p0} : le jour de la semaine est obligatoire.`,
    "durationHoursMustBePositive": (p0) => `${p0} : le nombre d'heures selon la durée doit être supérieur à 0.`,
    "endTimeMustBeAfterStartTime": (p0) => `${p0} : l'heure de fin doit être supérieure à l'heure de début.`,
    "workScheduleSaved": "Horaire de travail enregistré.",
    "companyIdLabel": (p0) => `Société #${p0}`,
    "hoursPerWeek2": "Heures par semaine",
    "autoCalculatedFromWorkHourLinesFixed": "Calculé automatiquement à partir des lignes d'heures de travail (horaire fixe)",
    "averageHoursPerDay": "Heures moyennes par jour",
    "autoCalculatedFromWorkHourLines": "Calculé automatiquement à partir des lignes d'heures de travail",
    "daysPerWeek2": "Jours par semaine",
    "requiredFullTimeHours": "Heures obligatoires à temps plein",
    "calendarIdLabel": (p0) => `Calendrier #${p0}`,
    "planIdLabel": (p0) => `Plan #${p0}`,
    "employeesUsingScheduleLabel": "Nombre d'employés utilisant cet horaire",
    "workResourceCountLabel": "Nombre de ressources de travail",
    "relatedHolidayCountLabel": "Nombre de jours fériés associés",
    "weekdayLabel": "Jour de la semaine",
    "typeIdLabel": (p0) => `Type #${p0}`,
    "averageHoursPerDaySuffix": (p0) => `(moyenne ${p0} heures/jour)`,
    "workingHoursLabel": "Heures de travail",
    "workScheduleDeleted": (p0) => `Horaire de travail ${p0} supprimé (archivé).`,
    "scheduleCompanyIdLabel": (p0) => `Société #${p0}`,
    "workScheduleStatus": "Statut de l'horaire de travail",
    "deleteWorkScheduleNamed": (p0) => `Supprimer l'horaire de travail ${p0}`,
    "noMatchingWorkSchedules": "Aucun horaire de travail ne correspond aux critères de recherche.",
    "employeeTypeNameRequired": "Le nom du type d'employé est obligatoire.",
    "employeeTypeSaved": "Type d'employé enregistré.",
    "employeeTypeSaveFailed": "Échec de l'enregistrement du type d'employé",
    "allCompaniesLabel": "(Toutes les sociétés)",
    "autoPostLabel": "Auto Post (création et validation automatiques des bulletins de paie à la clôture)",
    "employeesOfTypeCountLabel": "Nombre d'employés de ce type",
    "employeeTypeCountHint": "Compté à partir des employés actuels (bouton View Employees sur la liste Odoo) — lecture seule",
    "employeesOfTypeLabel": "Employés de ce type",
    "countryCodeLabel": "Code pays",
    "employeeExample": "Ex. : Employé…",
    "employeeTypeCountryIdLabel": (p0) => `Pays #${p0}`,
    "employeeTypeCompanyIdLabel": (p0) => `Société #${p0}`,
    "noMatchingEmployeeTypes": "Aucun type d'employé ne correspond aux critères de recherche.",
    "timeTypeNameRequired": "Le nom du type de temps est obligatoire.",
    "timeTypeCodeRequired": "Le code du type de temps est obligatoire.",
    "payRateMustBeNonNegative": "Le taux de rémunération doit être un nombre positif ou nul.",
    "maxNegativeDaysHoursMustBeNonNegative": "Le maximum de jours/heures négatifs doit être un nombre positif ou nul.",
    "timeTypeSaved": "Type de temps enregistré.",
    "timeTypeGroupIdLabel": (p0) => `Groupe #${p0}`,
    "countryIdLabel": (p0) => `Pays #${p0}`,
    "displayCodeLabel": "Code d'affichage",
    "timeTypeCodeExample": "Ex. : ATT, PTO, OT… (3 caractères maximum)",
    "sequenceLabel": "Ordre (sequence)",
    "selectableInWorkScheduleLabel": "Sélectionnable dans l'horaire de travail",
    "selectableWhenCreatingLeaveLabel": "Sélectionnable lors de la création d'une demande de congé",
    "allocationCountLabel": "Nombre d'allocations",
    "groupLeaveDaysLabel": "Jours de congé du groupe",
    "maximumLeaveDaysLabel": "Jours de congé maximums",
    "leaveDaysTakenLabel": "Jours de congé pris",
    "remainingLeaveDaysLabel": "Jours de congé restants",
    "isOvertimeHoursLabel": "Est en heures supplémentaires",
    "payRatePercentLabel": "Taux de rémunération (%)",
    "payRateHint": "100 % = salaire complet, 0 % = aucun salaire (Odoo stocke en fraction)",
    "showHoursOnPayslipLabel": "Afficher les heures sur le bulletin de paie",
    "roundDaysLabel": "Arrondir les jours",
    "optionalSalaryGroupLabel": "Groupe de salaire facultatif",
    "externalExportCodeLabel": "Code d'exportation de données externe",
    "manualExportCodeLabel": "Code utilisé pour l'exportation manuelle de données",
    "timeTypeDescriptionHint": "Description des cas d'utilisation de ce type de temps",
    "leaveRequestApprovalLabel": "Approbation des demandes de congé",
    "allocationRequestLabel": "Demande d'allocation",
    "allowEmployeeRequestLabel": "Autoriser les employés à demander",
    "allocationApprovalLabel": "Approbation des allocations",
    "allowNegativeBeyondAllocationLabel": "Autoriser le négatif au-delà du montant alloué",
    "maxNegativeHoursLabel": "Maximum négatif (heures)",
    "maxNegativeDaysLabel": "Maximum négatif (jours)",
    "calculateDaysByLabel": "Calculer les jours selon",
    "includeHolidaysInDurationLabel": "Inclure les jours fériés dans la durée",
    "hideOnDashboardLabel": "Masquer sur le tableau de bord",
    "requiresSupportingDocumentLabel": "Nécessite un justificatif",
    "countedOnAccrualLabel": "Compté lors du cumul (accrual)",
    "allowOverlappingLeaveLabel": "Autoriser les congés chevauchants",
    "showLeaveOnCalendarLabel": "Afficher les congés sur le calendrier",
    "timeTypeDeleted": (p0) => `Type de temps ${p0} supprimé (archivé).`,
    "timeTypeStatus": "Statut du type de temps",
    "deleteTimeTypeNamed": (p0) => `Supprimer le type de temps ${p0}`,
    "noMatchingTimeTypes": "Aucun type de temps ne correspond aux critères de recherche.",
    "timeOffsSearchApiFailed": (p0, p1) => `L'API ERP a renvoyé HTTP ${p0} à ${p1}/hrm/hr/time-offs/search`,
    "leaveEmployeeIdLabel": (p0) => `Employé #${p0}`,
    "erpJavaNotRunningTimeOffsError": (p0, p1) => `${p0}. Vérifiez si l'ERP Java est en cours d'exécution à ${p1} — l'endpoint de la liste des congés (/hrm/hr/time-offs/search) nécessite la dernière version BE et un redémarrage de la JVM.`,
    "leaveWorkEntryTypeLabel": (p0) => `Type #${p0}`,
    "leaveMonthLabel": "Mois de congé",
    "hourlySpecificLabel": "Par heure (spécifique)",
    "morningLabel": "Matin",
    "afternoonLabel": "Après-midi",
    "leaveRequestStatusLabel": "Statut de la demande de congé",
    "leaveBalanceSummary": (p0, p1, p2, p3) => `Solde de ${p0} : ${p1} jours restants (alloués ${p2} · pris ${p3})`,
    "leaveTypeNotSelectedError": "Type de congé non sélectionné.",
    "leaveStartEndDateMissingError": "Dates de début/fin de congé manquantes.",
    "leaveEndDateFromStartError": "La date de fin doit être postérieure ou égale à la date de début.",
    "halfDayLeaveSingleDayError": "Le congé d'une demi-journée ne s'applique qu'à un seul jour — sélectionnez un jour ou laissez toute la journée.",
    "hourlyLeaveHoursPositiveError": "Le congé par heure nécessite un nombre d'heures supérieur à 0.",
    "byHourLabel": "Par heure",
    "twoStepApprovalManagerHrLabel": "Approbation en deux étapes : manager + RH",
    "managerApprovalLabel": "Approbation du manager",
    "hrApprovalLabel": "Approbation RH",
    "noApprovalNeededLabel": "Aucune approbation requise",
    "approveLabel": "Approuver",
    "approveLeaveRequestLeaveIdLabel": (p0, p1) => `${p0} de la demande de congé ${p1}`,
    "returnLeaveRequestToPendingLeaveIdLabel": (p0) => `Renvoyer la demande de congé ${p0} en attente d'approbation`,
    "rejectLeaveRequestLeaveIdLabel": (p0) => `Rejeter la demande de congé ${p0}`,
    "cancelLeaveRequestLeaveIdLabel": (p0) => `Annuler la demande de congé ${p0}`,
    "editLeaveRequestLeaveIdLabel": (p0) => `Modifier la demande de congé ${p0}`,
    "deleteLeaveRequestLeaveIdLabel": (p0) => `Supprimer la demande de congé ${p0}`,
    "leaveRequestsTodayLabel": "Demandes du jour",
    "approvedTodayLabel": "Approuvées aujourd'hui",
    "todayApprovedDaysLabel": (p0) => `${p0} jours`,
    "createNewLeaveRequestLabel": "Créer une demande de congé",
    "editLeaveRequestLabel": "Modifier la demande de congé",
    "leaveTypeRequiredLabel": "Type de congé *",
    "leaveTypeWetLabel": (p0) => `Type #${p0}`,
    "reasonOptionalLabel": "Motif (facultatif)",
    "fromDateRequiredLabel": "Date de début *",
    "toDateRequiredLabel": "Date de fin *",
    "leaveHoursRequiredLabel": "Heures de congé *",
    "createLeaveRequestLabel": "Créer la demande",
    "employeeNotSelectedError": "Employé non sélectionné.",
    "leaveDateRangeNotSelectedError": "Plage de dates de congé non sélectionnée.",
    "leaveEndDateAfterStartError": "La date de fin doit être postérieure ou égale à la date de début.",
    "morningAfternoonSingleDayError": "Matin/après-midi ne s'applique qu'à un seul jour.",
    "leaveHoursPositiveError": "Les heures de congé doivent être supérieures à 0.",
    "leaveRequestSavedPendingMessage": "Demande de congé enregistrée (la demande repasse en attente d'approbation).",
    "leaveRequestApprovedMessage": "Demande de congé approuvée.",
    "leaveRequestRejectedMessage": "Demande de congé rejetée.",
    "leaveRequestCancelledMessage": "Demande de congé annulée.",
    "leaveRequestReturnedToPendingMessage": "Demande renvoyée en attente d'approbation.",
    "createNewLeaveDayLabel": "Créer un nouveau congé",
    "cancelRequestLabel": "Annuler la demande",
    "noDescriptionLabel": "Aucune description",
    "approvalTypeLabel": "Type d'approbation",
    "leaveHoursLabel": "Heures de congé",
    "computedDurationLabel": "Durée calculée",
    "leaveDurationDaysHoursLabel": (p0, p1) => `${p0} jours · ${p1}`,
    "cancelledLabel": "Annulée",
    "erpJavaNotRunningSearchError": (p0, p1) => `${p0}. Vérifiez si l'ERP Java est en cours d'exécution à ${p1} (l'endpoint de recherche nécessite un redémarrage de la JVM avec la dernière version).`,
    "recordLeaveDaysLabel": (p0) => `${p0} jours`,
    "recordWorkEntryTypeLabel": (p0) => `Type #${p0}`,
    "approveRecordLeaveRequestLabel": (p0, p1) => `${p0} de la demande de congé ${p1}`,
    "rejectRecordLeaveRequestLabel": (p0) => `Rejeter la demande de congé ${p0}`,
    "noLeaveRequestsMatchMessage": "Aucune demande de congé ne correspond aux critères de recherche.",
    "allocationStatusLabel": "Statut de l'allocation",
    "allocationDaysValueLabel": (p0) => `${p0} jours`,
    "allocationQuantityHoursLabel": "Quantité allouée (heures)",
    "allocationQuantityDaysLabel": "Quantité allouée (jours)",
    "erpJavaNotRunningAllocationError": (p0, p1) => `${p0}. Vérifiez si l'ERP Java est en cours d'exécution à ${p1} (l'endpoint d'allocation nécessite un redémarrage de la JVM avec la dernière version).`,
    "allocationTypeNotSelectedError": "Type d'allocation non sélectionné.",
    "allocationEffectiveStartNotSelectedError": "Date de début d'effet non sélectionnée.",
    "allocationEffectiveEndAfterStartError": "La date de fin d'effet doit être postérieure ou égale à la date de début d'effet.",
    "allocationHoursPositiveError": "Les heures allouées doivent être supérieures à 0.",
    "allocationDaysPositiveError": "Les jours alloués doivent être supérieurs à 0.",
    "allocationSavedMessage": "Allocation de congé enregistrée.",
    "allocationRejectedMessage": "Allocation rejetée.",
    "allocationStep1ApprovedMessage": "Allocation approuvée (étape 1).",
    "allocationApprovedMessage": "Allocation approuvée.",
    "approvalLabel": "Approbation",
    "validationLabel": "Validation",
    "createNewLeaveAllocationLabel": "Créer une nouvelle allocation de congé",
    "annualLeaveExamplePlaceholder": "Ex. : Congé annuel (du 01/01/2026 au 31/12/2026)",
    "allocationApprovalTypeLabel": "Type d'approbation de l'allocation",
    "departmentByIdLabel": (p0) => `Département #${p0}`,
    "effectiveStartDateLabel": "Date de début d'effet",
    "effectiveEndDateUnlimitedLabel": "Date de fin d'effet (vide = illimitée)",
    "maxAllocatedQuantityLabel": "Quantité maximale allouée",
    "usedLabel": "Utilisée",
    "savedAllocationQuantityLabel": "Quantité d'allocation enregistrée",
    "reasonLabel": "Motif",
    "employeeByIdLabel": (p0) => `employé #${p0}`,
    "erpJavaNotRunningAllocationSearchError": (p0, p1) => `${p0}. Vérifiez si l'ERP Java est en cours d'exécution à ${p1} (l'endpoint de recherche d'allocations nécessite un redémarrage de la JVM avec la dernière version).`,
    "unlimitedLabel": "Illimitée",
    "approveAllocationRecordLabel": (p0, p1) => `${p0} de l'allocation ${p1}`,
    "rejectAllocationRecordLabel": (p0) => `Rejeter l'allocation ${p0}`,
    "noAllocationsMatchMessage": "Aucune allocation ne correspond aux critères de recherche.",
    "singleMaritalStatusLabel": "Célibataire",
    "marriedMaritalStatusLabel": "Marié(e)",
    "divorcedMaritalStatusLabel": "Divorcé(e)",
    "widowedMaritalStatusLabel": "Veuf/Veuve",
    "checkedInLabel": "Enregistré",
    "checkedOutLabel": "Désenregistré",
    "employeeFullNameRequiredError": "Le nom complet de l'employé est obligatoire.",
    "invalidSalaryError": "Salaire invalide (doit être un nombre supérieur ou égal à 0).",
    "invalidHourlySalaryError": "Salaire horaire invalide (doit être un nombre supérieur ou égal à 0).",
    "createEmployeeFailedMessage": "Échec de la création du nouvel employé",
    "employeeUpdatedMessage": (p0, p1) => `Informations de l'employé #${p0} (${p1}) mises à jour.`,
    "partnerByIdLabel": (p0) => `Partenaire #${p0}`,
    "workPhoneLabel": "Téléphone professionnel",
    "jobByIdLabel": (p0) => `Poste #${p0}`,
    "workLocationLabel": "Lieu de travail (Work Location)",
    "hrResponsibleLabel": "Responsable RH (HR Responsible)",
    "attendanceManagerLabel": "Responsable du pointage (Attendance Manager)",
    "leaveManagerLabel": "Responsable des congés (Leave Manager)",
    "workContactAddressLabel": "Adresse de contact professionnelle",
    "salaryLabel": "Salaire",
    "hourlyWageLabel": "Salaire horaire (Hourly Wage)",
    "workStartDateLabel": "Date de début de travail",
    "contractStartDateLabel": "Date de début du contrat",
    "contractEndDateOptionalLabel": "Date de fin du contrat (vide = durée indéterminée)",
    "primarySalaryBankAccountLabel": "Compte bancaire principal de versement du salaire",
    "salaryStructureTypeLabel": "Type de structure salariale",
    "attendanceBasedSalaryLabel": "Calcul du salaire selon le pointage (attendance-based)",
    "inContractLabel": "Sous contrat (in contract)",
    "fullNameRequiredError": "Le nom complet est obligatoire",
    "activeEmployeeLabel": "En poste (active)",
    "dateOfBirthLabel": "Date de naissance",
    "maritalStatusLabel": "Statut marital",
    "numberOfChildrenLabel": "Nombre d'enfants",
    "personalIdentificationNumberLabel": "Numéro d'identification personnel (Identification)",
    "passportNumberLabel": "Numéro de passeport (Passport)",
    "placeOfBirthLabel": "Lieu de naissance",
    "countryCodeLabel2": "Code pays (Country Code)",
    "drivingLicenseLabel": "Permis de conduire (Driving License)",
    "certificateLabel": "Certificat / Diplôme (Certificate)",
    "emergencyPhoneLabel": "Téléphone d'urgence",
    "privateCountryLabel": "Pays de résidence (Private Country)",
    "privateAddressStreetLabel": "Adresse privée — Rue",
    "privateAddressCityLabel": "Adresse privée — Ville",
    "privateAddressPostalCodeLabel": "Adresse privée — Code postal",
    "currentAttendanceStatusLabel": "Statut de pointage actuel",
    "currentLeaveStatusLabel": "Statut de congé actuel (Current Leave)",
    "latestCheckInLabel": "Dernier pointage d'entrée",
    "latestCheckOutLabel": "Dernier pointage de sortie",
    "lastAttendanceWorkedHoursLabel": "Heures travaillées au dernier pointage",
    "lastAttendanceWorkedHoursValue": (p0) => `${p0} heures`,
    "leaveAllocationRemainingLabel": "Solde de congé restant (Allocation Remaining)",
    "leaveAllocationsLabel": "Allocations de congé (Allocations)",
    "totalHolidaysLabel": "Total des jours fériés (Holidays)",
    "employeeWorkingLabel": "En activité",
    "employeeSuspendedLabel": "Suspendu",
    "employeeDeletedArchivedMessage": (p0) => `Employé ${p0} supprimé (archivé).`,
    "departmentHashLabel": (p0) => `Département #${p0}`,
    "employeeStatusLabel": "Statut de l'employé",
    "deleteEmployeeLabel": (p0) => `Supprimer l'employé ${p0}`,
    "noEmployeesMatchSearchMessage": "Aucun employé ne correspond aux critères de recherche.",
    "salaryRuleGroupNameRequiredMessage": "Le nom du groupe de règles salariales est obligatoire.",
    "salaryRuleGroupCodeRequiredMessage": "Le code du groupe de règles salariales est obligatoire.",
    "premiumAmountPercentNonNegativeMessage": "Le montant/pourcentage de la prime doit être un nombre positif ou nul.",
    "salaryRuleGroupSavedMessage": "Groupe de règles salariales enregistré.",
    "noParentRootGroupLabel": "(Aucun — groupe racine)",
    "descriptionNoteLabel": "Description (note)",
    "notUsedOnTimelineLabel": "Non utilisé sur la chronologie",
    "premiumPayValidGroupLabel": "Premium Pay (groupe de primes valide)",
    "premiumAmountPerHourLabel": "Montant de la prime / heure",
    "premiumAmountPerDayLabel": "Montant de la prime / jour",
    "hourlyRatePercentLabel": "% du salaire horaire (Hourly Rate)",
    "salaryRuleGroupRuleCountLabel": "Nombre de règles dans le groupe",
    "salaryRuleCountReadOnlyLabel": "Compté depuis la relation des règles salariales — lecture seule",
    "subcategoryLabel": "Sous-catégorie",
    "salaryRuleGroupDeletedArchivedMessage": (p0) => `Groupe de règles salariales ${p0} supprimé (archivé).`,
    "salaryRuleGroupExamplePlaceholder": "Ex. : BASIC, Indemnité…",
    "parentGroupHashLabel": (p0) => `Groupe #${p0}`,
    "countryHashLabel": (p0) => `Pays #${p0}`,
    "salaryRuleGroupStatusLabel": "Statut du groupe de règles salariales",
    "deleteSalaryRuleGroupLabel": (p0) => `Supprimer le groupe de règles salariales ${p0}`,
    "noSalaryRuleGroupsMatchSearchMessage": "Aucun groupe de règles salariales ne correspond aux critères de recherche.",
    "erpApiHttpErrorAtUrlMessage": (p0, p1, p2) => `L'API ERP a renvoyé HTTP ${p0} à ${p1}. Vérifiez si l'ERP Java est en cours d'exécution à ${p2}.`,
    "executedQuantityInvalidMessage": (p0) => `La quantité réalisée de “${p0}” n'est pas valide.`,
    "executedQuantityExceedsRequestedMessage": (p0) => `La quantité réalisée de “${p0}” ne doit pas dépasser la quantité demandée.`,
    "trackedProductEnterSerialLotMessage": (p0, p1, p2) => `Le produit “${p0}” suit ${p1} — saisissez le ${p2} pour cette ligne.`,
    "pickingConfirmedBackorderCreatedMessage": (p0) => `Bon confirmé. Bon en reliquat ${p0} créé pour le reste.`,
    "pickingConfirmedMessage": "Bon confirmé.",
    "pickingCancelledMessage": "Bon annulé.",
    "moveReservedQuantityLabel": (p0, p1, p2) => `${p0} réservé ${p1}/${p2}`,
    "reservationCheckedStillShortMessage": (p0) => `Réservation vérifiée — stock encore insuffisant : ${p0}.`,
    "reservationCheckedFullyReservedMessage": "Réservation vérifiée — bon entièrement réservé.",
    "returnQuantityRangeMessage": (p0, p1) => `La quantité retournée de “${p0}” doit être comprise entre 0 et ${p1}.`,
    "returnPickingNeedsLineMessage": "Le bon de retour doit comporter au moins une ligne avec une quantité retournée supérieure à 0.",
    "returnPickingCreatedMessage": "Bon de retour créé.",
    "purchaseOrderLabel": "Commande d'achat",
    "salesOrderLabel": "Commande de vente",
    "openOrderDetailsLabel": (p0) => `Ouvrir les détails de ${p0}`,
    "originalPickingReturnedLabel": "Bon d'origine (retourné)",
    "originalPickingBackorderLabel": "Bon d'origine (backorder)",
    "moveReservedLabel": (p0, p1, p2) => `${p0} (réservé ${p1}/${p2})`,
    "enterLotNumberPlaceholder": "Saisir le numéro de lot…",
    "pickingNoMoveLinesMessage": "Le bon n'a encore aucune ligne de mouvement.",
    "deliveryDoneDefaultsToReservedMessage": "Sur les bons de livraison, la quantité réalisée est par défaut égale à la quantité réservée dans l'entrepôt source — l'augmenter au-delà de la quantité réservée sera bloqué par l'ERP car elle dépasse le stock disponible.",
    "pickingTypeLabel": "Type de bon",
    "returnOfOriginalPickingLabel": "Retour du bon d'origine",
    "regularOrBackorderPickingLabel": "Bon normal / en reliquat",
    "returnPickingLabel": "Bon de retour",
    "backorderPickingLabel": "Bon en reliquat",
    "checkReservationLabel": "Vérifier la réservation",
    "confirmReturnPickingAnywayLabel": "Confirmer quand même le bon de retour",
    "createReturnPickingLabel": "Créer un bon de retour",
    "reservationCheckedOpenPickingsCountMessage": (p0) => `Réservation vérifiée pour ${p0} bon(s) ouvert(s).`,
    "reservationCheckedOpenPickingsMessage": "Réservation vérifiée pour les bons ouverts.",
    "pickingLineProductQuantityMessage": "Chaque ligne du bon doit avoir un produit sélectionné et une quantité supérieure à 0.",
    "selectSourceDestinationWarehousesMessage": "Sélectionnez les entrepôts source et destination pour le bon de transfert interne.",
    "sourceDestinationWarehousesDifferentMessage": "Les entrepôts source et destination doivent être différents.",
    "createInternalTransferPickingLabel": "Créer un bon de transfert interne",
    "createManualPickingNotViaOrderMessage": (p0) => `Créer manuellement ${p0} (hors commande)`,
    "createManualPickingLabel": "Créer un bon manuellement",
    "searchByPickingOrPartnerPlaceholder": (p0) => `Rechercher par numéro de bon ou ${p0}`,
    "warehouseInExamplePlaceholder": "Ex. : WH/IN/00001…, société ABC…",
    "warehouseOutExamplePlaceholder": "Ex. : WH/OUT/00001…, client XYZ…",
    "expectedDateFromLabel": "À partir de la date prévue",
    "expectedDateToLabel": "Jusqu'à la date prévue",
    "openOriginDetailsLabel": (p0) => `Ouvrir les détails de ${p0}`,
    "pickingStatusLabel": (p0) => `Statut de ${p0}`,
    "noPickingMatchesFilterMessage": (p0) => `Aucun ${p0} ne correspond aux critères de filtre.`,
    "createManualPickingWithLabelMessage": (p0) => `Créer ${p0} manuellement`,
    "partnerOptionalLabel": (p0) => `${p0} (facultatif)`,
    "creatingLabel": "Création…",
    "createPickingLabel": "Créer le bon",
    "selectEmployeeMessage": "Veuillez sélectionner un employé.",
    "payPeriodRequiredMessage": "Veuillez saisir la période complète (date de début – date de fin).",
    "payPeriodStartBeforeEndMessage": "La date de début de la période doit être antérieure ou égale à la date de fin.",
    "inputLinesValidAmountMessage": "Les lignes de saisie doivent avoir un montant valide.",
    "inputLinePositiveIntegerIdMessage": "Chaque ligne de saisie doit avoir un Input Type ID entier positif.",
    "inputCodeLabel": "Code de saisie (Code)",
    "inputNameLabel": "Nom de la saisie",
    "reconciledPaymentWithPayslipMessage": (p0, p1) => `${p0} rapproché de ${p1} avec cette fiche de paie.`,
    "erpApiPayslipReadRestartMessage": (p0) => `L'API ERP a renvoyé HTTP ${p0} (le backend a-t-il été redémarré après l'ajout de l'API de lecture des fiches de paie?)`,
    "erpApiPayslipLifecycleRestartMessage": (p0) => `L'API ERP a renvoyé HTTP ${p0} (le backend a-t-il été redémarré après l'ajout de l'API de cycle de vie des fiches de paie?)`,
    "payslipOperationFailedMessage": "Échec de l'opération de la fiche de paie",
    "payslipTitleLabel": (p0, p1, p2) => `Fiche de paie - ${p0} - ${p1} - ${p2}`,
    "paidLabel": "Payé",
    "notPaidLabel": "Non payé",
    "jobTitleLabel": "Poste (Job)",
    "accountingDateLabel": "Date comptable (Accounting Date)",
    "paidDateLabel": "Date de paiement (Paid Date)",
    "paymentStatusLabel2": "Statut de paiement",
    "salaryToPayLabel": "Salaire restant à payer",
    "salaryJournalLabel": "Journal salarial (Journal)",
    "journalEntryLabel": "Écriture comptable (Journal Entry)",
    "salaryVersionLabel": "Version salariale (Contract/Version)",
    "payRunLabel": "Campagne de paie (Pay Run)",
    "currencyLabel": "Devise (Currency)",
    "totalWorkdaysLabel": "Total des jours travaillés",
    "totalWorkHoursLabel": "Total des heures travaillées",
    "viewPayslipAttendanceLabel": "Voir le pointage de cette fiche de paie",
    "sumWorkedHoursLabel": (p0) => `· ${p0} heures`,
    "remainingSuffix": ", restant",
    "cancelPayslipLabel": "Annuler la fiche de paie",
    "deletePayslipLabel": "Supprimer la fiche de paie",
    "paidDateDiscardedMessage": "La date de paiement sera supprimée.",
    "erpApiPayslipsSearchRestartMessage": (p0, p1) => `L'API ERP a renvoyé HTTP ${p0} à ${p1}/hrm/hr/payslips/search (le backend a-t-il été redémarré après l'ajout de l'API de lecture des fiches de paie?)`,
    "paidSalaryForPayslipsMessage": (p0) => `Salaire payé pour ${p0} bulletin(s) de paie.`,
    "selectPayslipLabel": "Sélectionner le bulletin de paie",
    "payslipRefLabel": (p0) => `Bulletin de paie #${p0}`,
    "noPayslipsMatchSearch": "Aucun bulletin de paie ne correspond aux critères de recherche.",
    "referenceLabel": "Référence",
    "payingSalaryLabel": "Paiement du salaire…",
    "confirmSalaryPaymentLabel": "Confirmer le paiement du salaire",
    "departmentNameRequired": "Le nom du département est requis.",
    "departmentSavedMessage": "Département enregistré.",
    "rootDepartmentLabel": "(Département racine)",
    "emptyParentDepartmentHint": "Laisser vide comme dans le formulaire Odoo : département partagé par toutes les sociétés (le BE utilise la première société lors de la création).",
    "employeeCountLabel": "Nombre d'employés",
    "employeeCountHint": "Nombre calculé à partir des employés actuels du département (bouton statistique du formulaire Odoo) — lecture seule",
    "membersLabel": "Membres",
    "childDepartmentsLabel": "Sous-départements",
    "planCountLabel": "Nombre de plans",
    "departmentActivityPlansHint": "Plans d'activité liés au département — lecture seule",
    "departmentDeletedMessage": (p0) => `Département ${p0} supprimé (archivé).`,
    "departmentNameExample": "Ex. : Administration…",
    "parentDepartmentRefLabel": (p0) => `Département #${p0}`,
    "managerEmployeeRefLabel": (p0) => `Employé #${p0}`,
    "departmentCompanyRefLabel": (p0) => `Société #${p0}`,
    "departmentStatusLabel": "Statut du département",
    "deleteDepartmentLabel": (p0) => `Supprimer le département ${p0}`,
    "noDepartmentsMatchSearch": "Aucun département ne correspond aux critères de recherche.",
    "salaryRuleNameRequired": "Le nom de la règle salariale est requis.",
    "salaryRuleCodeRequired": "Le code de la règle salariale est requis.",
    "salaryRuleStructureNotLoadedMessage": "Impossible de charger la structure/catégorie/tag actuelle de la règle depuis l'ERP — rechargez la page avant d'enregistrer.",
    "salaryRuleStructureRequired": "La règle salariale doit appartenir à au moins une structure salariale.",
    "pythonConditionRequired": "La condition Python est requise lorsque la condition est basée sur une expression Python.",
    "percentageBaseRequired": "La base de calcul en pourcentage est requise lorsque le calcul est en pourcentage.",
    "salaryPercentageMustBeNumber": "Le pourcentage salarial doit être un nombre.",
    "fixedAmountMustBeNumber": "Le montant fixe doit être un nombre.",
    "payrollPythonCodeRequired": "Le code Python de calcul salarial est requis lorsque le calcul utilise du code Python.",
    "quantityRequiredForComputation": "La quantité est requise pour ce mode de calcul.",
    "inputSectionRequired": "La section d'entrée est requise pour les règles qui prennent cette entrée.",
    "salaryRuleSavedMessage": "Règle salariale enregistrée.",
    "basedOnConditionLabel": "Basé sur (condition)",
    "computationMethodLabel": "Mode de calcul",
    "partnerCompanyPayableLabel": "Partenaire (montant payable par la société)",
    "salaryRuleSectionLabel": "Section",
    "noInputSectionsHint": "Aucune section d'entrée dans le système — vous pouvez enregistrer avec la section vide.",
    "defaultSelectionLabel": "Sélection par défaut",
    "computedFieldReadonlyHint": "Champ calculé par le système (input_used_in_definition) — lecture seule",
    "showOnPayslipLabel": "Afficher sur le bulletin de paie",
    "showInPdfAdditionalInfoLabel": "Afficher dans la section d'informations supplémentaires du PDF",
    "titleOnlyLabel": "Titre uniquement",
    "boldLabel": "Gras",
    "italicLabel": "Italique",
    "underlineLabel": "Souligné",
    "indentedLabel": "Indenté",
    "spaceAboveLabel": "Espace au-dessus",
    "hideAmountLabel": "Masquer le montant",
    "debitAccountLabel": "Compte au débit",
    "noneLabel": "(Aucun)",
    "creditAccountLabel": "Compte au crédit",
    "debitLineVatTagLabel": "Tag TVA ligne débit",
    "creditLineVatTagLabel": "Tag TVA ligne crédit",
    "splitOnNamesLabel": "Ventilation par noms",
    "excludedFromNetLabel": "Exclu du net",
    "employeeOnJournalLineLabel": "Reporter l'employé sur la ligne d'écriture",
    "analyticAllocationPageHint": "Géré par le système via la configuration de répartition analytique — cette page est en lecture seule pour rapprochement, inchangée lors de l'enregistrement",
    "salaryCategoriesLabel": "Catégories salariales",
    "employerCostLabel": "Inclus dans le coût employeur",
    "analyticAllocationDialogHint": "Géré par le système via la configuration de répartition analytique — cette boîte de dialogue est en lecture seule pour rapprochement, inchangée lors de l'enregistrement",
    "addNewSalaryRuleLabel": "Ajouter une nouvelle règle salariale",
    "attachDetachStructureHint": "Attacher/détacher les structures via le tableau des règles sur la page des structures salariales",
    "salaryRuleDeletedMessage": (p0) => `Règle salariale ${p0} supprimée (archivée).`,
    "salaryRuleNameExample": "Ex. : BASIC, Salaire net…",
    "salaryStructureRefLabel": (p0) => `Structure #${p0}`,
    "salaryCategoryRefLabel": (p0) => `Catégorie #${p0}`,
    "partnerRefLabel": (p0) => `Partenaire #${p0}`,
    "countryRefLabel": (p0) => `Pays #${p0}`,
    "salaryRuleStatusLabel": "Statut de la règle salariale",
    "deleteSalaryRuleLabel": (p0) => `Supprimer la règle salariale ${p0}`,
    "noSalaryRulesMatchSearch": "Aucune règle salariale ne correspond aux critères de recherche.",
    "openCreateProductFormLabel": "Ouvrir le formulaire de création d'un nouveau produit",
    "productNameRequired": "Le nom du produit est requis.",
    "invalidSalePriceMessage": "Prix de vente invalide (doit être un nombre supérieur ou égal à 0).",
    "invalidCostPriceMessage": "Prix de revient invalide (doit être un nombre supérieur ou égal à 0).",
    "createProductLabel": (p0) => `Créer le produit ${p0}`,
    "productSavedMessage": "Produit enregistré.",
    "taxRefLabel": (p0) => `Taxe #${p0}`,
    "barcodeLabel": "Code-barres",
    "displayedFromDataHint": "Affiché depuis les données — non modifiable via cette API",
    "uomRefLabel": (p0) => `Unité #${p0}`,
    "costPriceLabel": "Prix de revient (coût)",
    "canBeSoldLabel": "Peut être vendu",
    "canBePurchasedLabel": "Peut être acheté",
    "notTrackedLabel": "Non suivi",
    "byLotLabel": "Par lot",
    "bySerialNumberLabel": "Par numéro de série",
    "lotValuationLabel": "Valorisation par lot",
    "forecastQuantityLabel": "Quantité prévisionnelle",
    "incomingLabel": "Entrant",
    "outgoingLabel": "Sortant",
    "productDetailsLabel": "Détails du produit",
    "inventoryLabel": "Stock",
    "switchTabLabel": (p0) => `Changer d'onglet ${p0}`,
    "openProductListLabel": "Ouvrir la liste des produits",
    "searchForKeywordLabel": (p0) => `Rechercher “${p0}”`,
    "productDeletedMessage": (p0) => `Produit ${p0} supprimé (archivé).`,
    "archiveProductLabel": (p0) => `Archiver le produit ${p0}`,
    "showArchivedProductsLabel": "Afficher aussi les produits archivés",
    "hideArchivedProductsLabel": "Masquer les produits archivés",
    "productCategoryRefLabel": (p0) => `Catégorie #${p0}`,
    "productStatusLabel": "Statut du produit",
    "deleteProductLabel": (p0) => `Supprimer le produit ${p0}`,
    "noProductsMatchSearch": "Aucun produit ne correspond aux critères de recherche.",
    "fromDateBeforeToDateMessage": "La date de début doit être antérieure ou égale à la date de fin.",
    "erpGeneralLedgerHttpErrorMessage": (p0, p1) => `L'API ERP a renvoyé HTTP ${p0} sur ${p1}/acc/general-ledger`,
    "generalLedgerLabel": "Grand livre",
    "openingBalanceLabel": "Solde d'ouverture",
    "noJournalEntriesInPeriod": "Aucune écriture sur la période sélectionnée.",
    "generalLedgerTotalLabel": "Total du grand livre",
    "journalNameRequired": "Le nom du journal est requis.",
    "journalCodeRequired": "Le code du journal est requis.",
    "invalidSequenceNumberMessage": "Numéro de séquence invalide (doit être un entier supérieur ou égal à 0).",
    "journalSavedMessage": "Journal enregistré.",
    "noDefaultAccountLabel": "(Aucun compte par défaut défini)",
    "separateRefundSequenceLabel": "Séquence distincte pour les remboursements",
    "separatePaymentSequenceLabel": "Séquence distincte pour les paiements",
    "journalDeletedMessage": (p0) => `Journal ${p0} supprimé (archivé).`,
    "journalNameExample": "Ex. : BNK1, Banque…",
    "journalAccountRefLabel": (p0) => `Compte #${p0}`,
    "journalStatusLabel": "Statut du journal",
    "deleteJournalLabel": (p0) => `Supprimer le journal ${p0}`,
    "noJournalsMatchSearch": "Aucun journal ne correspond aux critères de recherche.",
    "accountCodeRequired": "Le code du compte est requis.",
    "accountNameRequired": "Le nom du compte est requis.",
    "accountSavedMessage": "Compte enregistré.",
    "allowReconcileLabel": "Autoriser le rapprochement",
    "deferredAccountLabel": "Compte reporté",
    "deletedAccountArchivedMsg": (p0) => `Compte ${p0} supprimé (archivé).`,
    "accountCodeExample": "Ex. : 111, Espèces…",
    "accountStatusLabel": "Statut du compte",
    "deleteAccountLabel": (p0) => `Supprimer le compte ${p0}`,
    "noAccountsMatchSearch": "Aucun compte ne correspond aux critères de recherche.",
    "taxNameRequired": "Le nom de la taxe est requis.",
    "taxValueInvalid": "Valeur de taxe invalide (doit être un nombre).",
    "taxSaved": "Taxe enregistrée.",
    "taxGroupLabel": (p0) => `Groupe de taxes #${p0}`,
    "taxValueLabel": "Valeur de la taxe",
    "taxPercentHint": "En % avec le type pourcentage ; vide = 0",
    "taxGroupByIdLabel": (p0) => `Groupe de taxes #${p0}`,
    "notSetKeepAllocationHint": "(Non défini — conserver les lignes d'affectation existantes lors de la modification)",
    "priceIncludesTaxLabel": "Prix taxes incluses",
    "deletedTaxArchivedMsg": (p0) => `Taxe ${p0} supprimée (archivée).`,
    "taxGroupRefLabel": (p0) => `Groupe de taxes #${p0}`,
    "taxStatusLabel": "Statut de la taxe",
    "deleteTaxLabel": (p0) => `Supprimer la taxe ${p0}`,
    "noTaxesMatchSearch": "Aucune taxe ne correspond aux critères de recherche.",
    "currencyCodeRequired": "Le code de devise est requis.",
    "currencyCodeMaxLength": "Code de devise : 3 caractères maximum (code ISO 4217).",
    "currencySymbolRequired": "Le symbole de devise est requis.",
    "roundingInvalid": "Arrondi invalide (doit être un nombre supérieur à 0).",
    "numericIsoCodeInvalid": "Code ISO numérique invalide (doit être un entier).",
    "currencySaved": "Devise enregistrée.",
    "currencyCodeIsoLabel": "Code de devise (ISO)",
    "currencyCodeMaxHint": "3 caractères maximum, ex. VND, USD",
    "roundingLabel": "Arrondi",
    "roundingEmptyDefaultHint": "Laisser vide = 0.01",
    "autoCalculatedFromRounding": "Calculé automatiquement à partir de l'arrondi",
    "currencyUnitTextLabel": "Unité monétaire (texte)",
    "minorCurrencyUnitLabel": "Unité monétaire mineure (centimes)",
    "numericIsoCodeLabel": "Code ISO numérique",
    "beforeAmountLabel": "Avant le montant",
    "afterAmountLabel": "Après le montant",
    "deletedCurrencyArchivedMsg": (p0) => `Devise ${p0} supprimée (archivée).`,
    "currencyStatusLabel": "Statut de la devise",
    "deleteCurrencyLabel": (p0) => `Supprimer la devise ${p0}`,
    "noCurrenciesMatchSearch": "Aucune devise ne correspond aux critères de recherche.",
    "jobPositionNameRequired": "Le nom du poste est requis.",
    "companyRequired": "La société est requise.",
    "hiringTargetNonNegative": "L'objectif de recrutement doit être un nombre non négatif.",
    "jobPositionSaved": "Poste enregistré.",
    "jobPositionExample": "Ex. : Responsable des ventes",
    "recruiterLabel": "Recruteur",
    "hiringTargetEmployeesLabel": "Objectif de recrutement (employés)",
    "jobDescriptionLabel": "Description du poste",
    "keepRawHtmlHint": "Conserver le HTML brut comme dans les données Odoo (pas encore d'éditeur de texte riche)",
    "requirementsLabel": "Exigences",
    "currentEmployeesCountHint": "Nombre d'employés actuels par poste — lecture seule",
    "expectedTotalLabel": "Total prévu",
    "expectedTotalFormulaHint": "Actuel + objectif de recrutement comme dans le calcul Odoo — lecture seule",
    "companyCountryCodeLabel": "Code pays de la société",
    "employeesInPositionLabel": "Employés de ce poste",
    "expectedSkillsLabel": "Compétences attendues",
    "jobSkillLinesReadOnlyHint": "Lignes hr.job.skill — lecture seule (les lignes de compétences ne sont pas encore modifiables sur cette page)",
    "deletedJobPositionArchivedMsg": (p0) => `Poste ${p0} supprimé (archivé).`,
    "departmentRefLabel": (p0) => `Département #${p0}`,
    "employeeTypeRefLabel": (p0) => `Type d'employé #${p0}`,
    "jobPositionStatusLabel": "Statut du poste",
    "deleteJobPositionLabel": (p0) => `Supprimer le poste ${p0}`,
    "noJobPositionsMatchSearch": "Aucun poste ne correspond aux critères de recherche.",
    "nothingToPayLabel": "Rien à payer",
    "awaitingBillLabel": "En attente de facture",
    "fullyPaidLabel": "Entièrement payé",
    "goodsNotReceivedLabel": "Marchandises non reçues",
    "partiallyReceivedLabel": "Partiellement reçu",
    "fullyReceivedLabel": "Entièrement reçu",
    "approvalDateLabel": "Date d'approbation",
    "receiptStatusLabel": "Statut de réception",
    "requestForQuotationRefLabel": (p0) => `Demande de devis #${p0}`,
    "sendRfqLabel": "Envoyer une RFQ",
    "rfqSentToVendorMsg": "RFQ envoyée au fournisseur.",
    "requestApprovalLabel": "Demander une approbation",
    "purchaseApprovalRequestedMsg": "Demande d'approbation de la commande d'achat envoyée.",
    "approveOrderLabel": "Approuver la commande",
    "purchaseOrderApprovedConfirmedMsg": "Commande d'achat approuvée et confirmée.",
    "purchaseOrderConfirmedMsg": "Commande d'achat confirmée.",
    "cannotCreatePurchaseBillMsg": "Impossible de créer une facture d'achat : toutes les lignes correspondent déjà au solde selon la méthode de facturation du produit (quantité commandée ou reçue) — l'écart restant ne concerne que le total commandé",
    "createPurchaseBillForDifference": "Créer une facture d'achat / un document d'annulation pour l'écart commande–facture",
    "cancelRfqLabel": "Annuler la demande de devis",
    "backToRfqHint": "Retour à la demande de devis : ajuster la quantité par rapport à la facture d'achat puis confirmer à nouveau (augmentation : génère une réception pour l'augmentation ; diminution sous le reçu : génère un retour pour l'excédent)",
    "backToRfqMsg": "Commande renvoyée en demande de devis — ajustez les quantités des lignes (augmentation ou diminution) puis cliquez sur Confirmer pour générer une réception pour l'augmentation ou un retour pour l'excédent reçu.",
    "resetToDraftLabel": "Réinitialiser en brouillon",
    "rfqResetToDraftMsg": "Demande de devis réinitialisée en brouillon.",
    "confirmDeleteRfqPermanently": (p0) => `Voulez-vous vraiment supprimer définitivement ${p0} ? Cette action est irréversible.`,
    "confirmCancelRfq": (p0) => `Voulez-vous vraiment annuler ${p0} ? Une commande annulée peut être réinitialisée en brouillon ou supprimée définitivement.`,
    "rfqCancelledMsg": "Demande de devis annulée.",
    "deletedCancelledRfqMsg": (p0) => `Demande de devis annulée ${p0} supprimée.`,
    "draftRfqLabel": "Brouillon (RFQ)",
    "deleteRfqByNameLabel": (p0) => `Supprimer la demande de devis ${p0}`,
    "noRfqsMatchFilter": "Aucune demande de devis ne correspond aux critères de filtre.",
    "hoursMinutesDuration": (p0, p1) => `${p0} heures ${p1} minutes`,
    "hoursDuration": (p0) => `${p0} heures`,
    "minutesDuration": (p0) => `${p0} minutes`,
    "sundayLabel": "Dimanche",
    "mondayLabel": "Lundi",
    "tuesdayLabel": "Mardi",
    "wednesdayLabel": "Mercredi",
    "thursdayLabel": "Jeudi",
    "fridayLabel": "Vendredi",
    "saturdayLabel": "Samedi",
    "httpErrorAtUrl": (p0, p1) => `HTTP ${p0} sur ${p1}`,
    "hrLeaveApproverLabel": "RH chargé d'approuver les congés",
    "managerLeaveApproverLabel": "Le manager approuve les congés",
    "hrAndManagerTwoLevelApproval": "RH et manager approuvent tous les deux (2 niveaux)",
    "leaveDaysLabel": (p0) => `${p0} jours`,
    "remainingLeaveDaysLabel2": (p0) => `${p0} jours`,
    "warehouseReceiptLowerLabel": "bon de réception d'entrepôt",
    "deliveryLabel": "Livraison",
    "deliverySlipLabel": "bon de livraison",
    "internalTransferLabel": "Transfert interne d'entrepôt",
    "warehouseFlowLabel": "Flux d'entrepôt",
    "internalTransferSlipLabel": "bon de transfert interne",
    "keepPartialLabel": "Conserver une partie",
    "alwaysPresentLabel": "Toujours présent",
    "inputValueLabel": "Valeur d'entrée",
    "domainLabel2": "Domaine",
    "pythonExpressionLabel": "Expression Python",
    "pythonCodeLabel2": "Code Python",
    "alwaysVisibleLabel": "Toujours visible",
    "neverVisibleLabel": "Jamais visible",
    "ifResultNotZeroLabel": "Si le résultat est différent de 0",
    "availableVariablesHint": "Variables disponibles : payslip, employee, version, company, result_rules, categories, worked_days, inputs.",
    "conditionAndPayrollOutputHint": "Sortie conditionnelle : result (booléen). Sortie de paie : result (montant de base), result_rate (par défaut 100.0),",
    "payrollOutputFormulaHint": "result_qty (par défaut 1), result_name ; total = result * result_rate / 100 * result_qty.",
    "accountDetailsTitle": "Détails du compte",
    "payrollStructureDetailsTitle": "Détails de la structure salariale",
    "categoryDetailsTitle": "Détails de la catégorie",
    "workingScheduleDetailsTitle": "Détails du calendrier de travail",
    "employeeTypeDetailsTitle": "Détails du type d’employé",
    "workEntryTypeDetailsTitle": "Détails du type de temps",
    "leaveDetailsTitle": "Détails du congé",
    "allocationDetailsTitle": "Détails de l’allocation",
    "employeeDetailsTitle": "Détails de l’employé",
    "salaryRuleGroupDetailsTitle": "Détails du groupe de règles salariales",
    "departmentDetailsTitle": "Détails du département",
    "salaryRuleDetailsTitle": "Détails de la règle salariale",
    "editSalaryRuleTitle": "Modifier la règle salariale",
    "journalDetailsTitle": "Détails du journal",
    "taxDetailsTitle": "Détails de la taxe",
    "currencyDetailsTitle": "Détails de la devise",
    "jobPositionDetailsTitle": "Détails du poste de travail",
    "newPayrollStructureNote": (p0) => `La nouvelle structure salariale sera créée via POST ${p0}/api/config/payroll-structures. Le nom, le type de structure et le journal salarial sont obligatoires.`,
    "newProductCategoryNote": (p0) => `La nouvelle catégorie sera créée via POST ${p0}/api/config/product-categories. Seul le nom de la catégorie est obligatoire.`,
    "newWorkingScheduleNote": (p0) => `Le nouveau calendrier de travail sera créé via POST ${p0}/api/config/resource-calendars. Seul le nom du calendrier est obligatoire ; saisissez les lignes horaires dans l’onglet Heures de travail.`,
    "newWorkEntryTypeNote": (p0) => `Le nouveau type de temps sera créé via POST ${p0}/api/config/work-entry-types. Le nom et le code sont obligatoires ; le code sert de référence dans les règles salariales.`,
    "newEmployeeNote": (p0) => `Le nouvel employé sera créé via POST ${p0}/api/config/employees. Seul le nom complet est obligatoire.`,
    "newProductNote": (p0) => `Le nouveau produit sera créé via POST ${p0}/api/config/products (le modèle de produit et la variante correspondante). Seul le nom du produit est obligatoire.`,
    "newJournalNote": (p0) => `Le nouveau journal sera créé via POST ${p0}/api/config/journals. Le nom et le code du journal sont obligatoires ; le code ne doit pas dupliquer celui d’un autre journal.`,
    "newAccountNote": (p0) => `Le nouveau compte sera créé via POST ${p0}/api/config/accounts. Le code et le nom du compte sont obligatoires ; le code ne doit pas dupliquer celui d’un autre compte.`,
    "newTaxNote": (p0) => `La nouvelle taxe sera créée via POST ${p0}/api/config/taxes. Seul le nom de la taxe est obligatoire.`,
    "newCurrencyNote": (p0) => `La nouvelle devise sera créée via POST ${p0}/api/config/currencies. Le code (ISO, 3 caractères maximum) et le symbole sont obligatoires ; les décimales sont calculées automatiquement à partir de l’Arrondi.`,
    "deleteJournalEntryPrefix": "Voulez-vous vraiment supprimer l’écriture comptable annulée",
    "deletePayrollStructurePrefix": "Voulez-vous vraiment supprimer la structure salariale",
    "deleteWorkingSchedulePrefix": "Voulez-vous vraiment supprimer le calendrier de travail",
    "deleteWorkEntryTypePrefix": "Voulez-vous vraiment supprimer le type de temps",
    "deleteLeaveRequestPrefix": "Voulez-vous vraiment supprimer la demande de congé",
    "deleteAllocationPrefix": "Voulez-vous vraiment supprimer l’allocation de congé",
    "deleteEmployeePrefix": "Voulez-vous vraiment supprimer l’employé",
    "deleteSalaryRuleGroupPrefix": "Voulez-vous vraiment supprimer le groupe de règles salariales",
    "deleteDepartmentPrefix": "Voulez-vous vraiment supprimer le département",
    "deleteSalaryRulePrefix": "Voulez-vous vraiment supprimer la règle salariale",
    "deleteProductPrefix": "Voulez-vous vraiment supprimer le produit",
    "deleteJournalPrefix": "Voulez-vous vraiment supprimer le journal",
    "deleteAccountPrefix": "Voulez-vous vraiment supprimer le compte",
    "deleteTaxPrefix": "Voulez-vous vraiment supprimer la taxe",
    "deleteCurrencyPrefix": "Voulez-vous vraiment supprimer la devise",
    "deleteJobPositionPrefix": "Voulez-vous vraiment supprimer le poste de travail",
    "deleteRfqCancelledPrefix": "Voulez-vous vraiment supprimer la demande de devis annulée",
    "cancelJournalEntryPrefix": "Voulez-vous vraiment annuler l’écriture comptable",
    "resetJournalEntryPrefix": "Voulez-vous vraiment repasser l’écriture comptable",
    "resetJournalEntrySuffix": "en brouillon ?",
    "archivePayrollStructureNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/payroll-structures/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveWorkingScheduleNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/resource-calendars/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveWorkEntryTypeNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/work-entry-types/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveEmployeeNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/employees/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveSalaryRuleGroupNote": "L’ERP ne supprime pas définitivement les groupes de règles salariales : le groupe sera archivé (active = false) via POST /api/config/salary-rule-categories/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveDepartmentNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/departments/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveSalaryRuleNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/salary-rules/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveProductNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/products/{id}/archive et n’apparaîtra plus dans la liste par défaut. Le modèle de produit associé sera également archivé.",
    "archiveJournalNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/journals/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveAccountNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/accounts/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveTaxNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/taxes/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveCurrencyNote": "L’ERP ne supprime pas définitivement cet enregistrement : il sera archivé (active = false) via POST /api/config/currencies/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "archiveJobPositionNote": "L’ERP ne supprime pas définitivement les postes de travail : le poste sera archivé (active = false) via POST /api/config/jobs/{id}/archive et n’apparaîtra plus dans la liste par défaut.",
    "accountSystemHeading": "Système comptable",
    "taxSystemHeading": "Système fiscal",
    "currencySystemHeading": "Système de devises",
    "rfqHeading": "Demande de devis",
    "previousPeriodParen": (p0) => `Période précédente (${p0})`,
    "thisQuotationName": "ce devis",
    "thisRfqName": "cette demande de devis",
    "quotationDeleteDraftCancelledOnlyNote": "Seuls les devis en brouillon ou annulés peuvent être supprimés (DELETE /acc/sale-orders/{id}) ; le BE bloque la suppression des devis avec bons de livraison.",
    "rfqDeleteCancelledOnlyNote": "Seules les demandes de devis en état Annulé peuvent être supprimées (DELETE /acc/purchase-orders/{id}) ; le BE bloque la suppression des commandes ayant encore des bons de réception.",
    "journalEntryDeleteListNote": "Seules les écritures comptables en état Annulé peuvent être supprimées (DELETE /acc/journal-entries/{id}) ; une écriture en brouillon doit d’abord être annulée sur la page de détail.",
    "journalLinesSaveNote": "Cliquez sur Enregistrer la ligne (disquette) ou Comptabiliser pour que le système recalcule la taxe, les totaux, les lignes de tiers et la valorisation du stock (COGS/152) à partir des lignes ci-dessus. La taxe des lignes existantes est verrouillée (non modifiable/supprimable) et une facture avec des lignes ne peut pas recevoir de nouvelles lignes produits — pour ajouter un produit, ajoutez-le sur la commande d’origine (repasser en devis → ajouter une ligne → reconfirmer) ou créez une nouvelle facture depuis la commande. Les quantités physiques en stock ne changent que via les bons d’entrée/sortie d’entrepôt.",
    "journalCreateSaveFirstNote": "Cliquez sur Enregistrer (icône disquette dans l’en-tête) pour enregistrer d’abord l’écriture en brouillon ; une fois enregistrée, le bouton Comptabiliser (icône cadenas) apparaît pour la comptabiliser (le numéro de document est émis lors de la comptabilisation).",
    "reconciledPaymentEntryEditNote": "Écriture de paiement rapprochée : modifier le compte, le montant ou la date d’une ligne rapprochée puis enregistrer supprime le rapprochement avec la facture/le bill associé(e) (la facture repasse en impayée ou partielle) ; modifier uniquement le libellé, le partenaire ou la date d’échéance conserve le rapprochement.",
    "draftInvoiceLinesEditNote": "Facture/bill/avoir en brouillon : modifiez les lignes produits dans l’onglet Détails de la facture, puis cliquez sur Enregistrer la ligne (disquette) ou Comptabiliser pour recalculer taxe/totaux/tiers. Si les quantités dépassent le total commandé de la famille, ouvrez la commande d’origine depuis la ligne d’avertissement, repassez-la en devis, corrigez les quantités et reconfirmez (génération de bons de livraison/réception supplémentaires pour l’augmentation). Repasser un document comptabilisé en brouillon supprime ses rapprochements avec les documents de paiement associés (les documents de paiement restent).",
    "journalResetToDraftNote": "Une fois repassée en brouillon, l’écriture peut être modifiée ; pour la supprimer, annulez-la d’abord. Le numéro de document émis est conservé et réutilisé à la prochaine comptabilisation si le BE le permet.",
    "postedInvoiceResetToDraftNote": "Pour les factures/bills/avoirs comptabilisés uniquement : les rapprochements avec les documents de paiement associés sont supprimés lors du retour en brouillon (les documents de paiement restent, affichés comme non rapprochés sur la page Documents de paiement). Après recomptabilisation, utilisez le bouton Rapprocher pour rapprocher avec l’ancien paiement si pertinent, ou créez un nouveau document de paiement.",
    "journalCancelNote": "Après annulation, l’écriture passe en Annulé et le bouton Supprimer apparaît pour la supprimer définitivement ; vous pouvez toujours la repasser en brouillon avec le bouton Repasser en brouillon pour continuer à la modifier.",
    "journalDeleteNote": "Cette action supprime définitivement l’écriture annulée via DELETE /acc/journal-entries/{id} et est irréversible.",
    "allocatedAmountLabel": (p0) => `Montant alloué (${p0})`,
    "noJournalEntryYetNote": "Aucune écriture pour l’instant — l’écriture de paiement sera créée lors de la comptabilisation du document.",
    "unreconciledPaymentAlert": (p0, p1) => `Ce document n’est plus rapproché du/de la ${p0} associé(e) (montant rapproché actuel : ${p1}). Si vous n’en avez plus besoin, vous pouvez supprimer définitivement ce document avec le bouton corbeille dans l’en-tête — l’écriture de paiement associée et les liens avec les factures seront supprimés avec.`,
    "partlyReconciledPaymentAlert": (p0, p1, p2) => `Ce document n’a rapproché que ${p0} sur ${p1} — ${p2} reste non rapproché et peut encore être appliqué aux factures du même client dans le bloc « Crédit non alloué » sur la page des factures ou via l’écran de Rapprochement.`,
    "cancelledDocumentCannotPost": "Un document annulé ne peut plus être comptabilisé.",
    "deletePaymentDocSideEffects": "L’écriture de paiement associée et les liens avec les factures seront supprimés avec et ne pourront pas être restaurés.",
    "oneLineSelectedNote": "1 ligne sélectionnée — sélectionnez une autre ligne de contrepartie (un Débit, un Crédit, même compte de tiers et même partenaire).",
    "reconcileMinResidualNote": "(minimum des deux montants restants).",
    "reconcileBetweenWord": "entre",
    "reconcileCreatedNote": "Le rapprochement est créé à partir de cette action ; le statut de paiement des factures associées sera recalculé à partir de leurs montants restants après rapprochement.",
    "attendanceDayTitle": (p0, p1) => `Pointage — ${p0} · ${p1}`,
    "normalWorkHoursValue": (p0) => `Heures de travail normales : ${p0}`,
    "overtimeHoursValue": (p0) => `Heures supplémentaires : ${p0}`,
    "scheduledLeaveHoursValue": (p0) => `Congé planifié : ${p0}`,
    "showingAttendanceOfPrefix": "Affichage du pointage de",
    "forPayslipFragment": "pour la fiche de paie",
    "payslipPeriodRangeLabel": (p0, p1) => `· Période ${p0} → ${p1}`,
    "lockedPayslipAttendanceNote": "— seul le pointage ayant généré cette fiche de paie ; le mois et l’employé sont verrouillés sur la fiche.",
    "monthlyTotalLabel": (p0) => `Total du mois ${p0}`,
    "jobStartedDurationLine": (p0, p1) => `Début : ${p0} · Durée : ${p1}`,
    "gateCheckLine": (p0, p1) => `Contrôle de porte : ${p0} (${p1})`,
    "testRunIntroNote": "Lancez les tests parallèles ERP↔Odoo directement depuis l’interface : run core exécute tout en une fois, run extension exécute chaque étape N(x) séparément. Une seule exécution à la fois — la page verrouille les autres boutons pendant l’exécution et met à jour les résultats jusqu’à la fin ou l’échec. Ensuite, comparez les chiffres sur les pages fonctionnelles (Écritures comptables, Pointage, Fiches de paie…) du frontend.",
    "runStatusLoadFailed": (p0) => `Impossible de lire le statut de l’exécution : ${p0}`,
    "coreRunDescription": "Exécute toute la chaîne core de l’ERP (comparaison des livres/documents entre les deux systèmes, avec la porte de conclusion « ALL MATCH: true » ; le BE lance le harness sans mode — la chaîne canonique tourne toujours en mode mixed, et le serveur arrête le processus après 120 minutes). Cette exécution peut prendre plusieurs minutes — les autres pages restent ouvertes pendant l’attente du résultat ici.",
    "coreRunningLabel": (p0) => `Exécution core en cours… (${p0})`,
    "extensionRunDescription": "Choisissez une étape N(x) et cliquez sur le bouton d’exécution de sa ligne : le BE n’exécute que cette étape (avec la préparation de fond du harness, la porte « CHAIN ALL MATCH (every snapshot): true », 60 minutes maximum par étape côté BE) et signale le succès/l’échec directement sur la ligne. Chaque étape tourne indépendamment, sans besoin de lancer toute la chaîne extension ; le catalogue des étapes est lu dans le harness au runtime par le BE, donc ajouter/retirer des étapes dans le harness les fait apparaître ici automatiquement (cliquez sur le bouton de rechargement à côté de la recherche si vous venez de modifier le harness).",
    "stepRunDetailsHeading": (p0, p1) => `Détails de l’exécution de l’étape ${p0} (${p1})`,
    "lineFallbackLabel": "une ligne",
    "serialNumberWord": "numéro de série",
    "lotNumberWord": "numéro de lot",
    "trackedLotSerialNote": "Certains produits suivent les lots/numéros de série : les champs Lot/Numéro de série sont pré-remplis avec les lots/numéros déjà réservés sur les bons de livraison/transfert interne — modifiez-les pour changer le lot livré, ou saisissez le numéro de lot/les numéros de série séparés par des virgules/espaces sur les bons de réception.",
    "shortagesPrefix": "Rupture : réservation insuffisante pour",
    "reservationShortageSuffix": ". Le stock en entrée sera réservé en plus au clic sur Vérifier la réservation ; la confirmation du bon livrera la partie réservée et créera un reliquat pour le reste si la création de reliquat est choisie.",
    "doneQtyEmptyNote": "Une quantité réalisée vide/0 signifie que cette ligne n’est pas traitée dans cette confirmation ; le reste sera sur le bon en reliquat si vous choisissez de créer un reliquat dans la boîte de confirmation.",
    "pickingAutoCreatedNote": "Les bons sont générés automatiquement à partir des commandes d’achat/de vente confirmées : les réceptions augmentent le stock et la quantité reçue sur la commande d’achat ; les livraisons diminuent le stock et augmentent la quantité livrée sur la commande de vente. Pour corriger un bon terminé, créez un bon de retour plutôt que de le modifier directement.",
    "confirmPickingPrefix": (p0) => `Voulez-vous vraiment confirmer ${p0}`,
    "cancelPickingPrefix": (p0) => `Voulez-vous vraiment annuler ${p0}`,
    "createReturnForPickingPrefix": (p0) => `Créer un bon de retour pour ${p0}`,
    "pickingStockUpdateSuffix": "? Le stock sera mis à jour à partir de la quantité réalisée de chaque ligne.",
    "pickingCancelledSuffix": "? Un bon annulé ne peut plus être confirmé ; le stock ne change pas.",
    "returnQtyNotExceedSuffix": "— la quantité retournée ne doit pas dépasser la quantité réalisée de chaque ligne d’origine.",
    "internalTransferNeedsTwoWarehousesNote": (p0) => `Le système ne compte actuellement que ${p0} entrepôt(s) interne(s) — les transferts internes nécessitent au moins deux entrepôts internes différents (créez d’abord d’autres entrepôts dans la Configuration).`,
    "payslipCreateAutoComputeNote": "Après création, la fiche de paie calcule automatiquement les lignes salariales à partir de la structure salariale directement rattachée à l’employé (sans passer par un type de structure). Le backend exige un Input Type ID pour chaque ligne de saisie — si la structure salariale n’autorise pas ces types de saisie, l’ERP renvoie une erreur claire.",
    "noInputLinesNote": "Aucune ligne de saisie — la fiche ne comprendra que les jours travaillés et les lignes salariales de la structure salariale.",
    "payslipAttendanceLoadFailedNote": "Impossible de charger le pointage de la période de cette fiche depuis l’ERP — les chiffres de pointage ci-dessous peuvent être incomplets.",
    "noAttendanceShiftsInPeriodNote": "Aucun shift de pointage de l’employé sur cette période. Les employés payés selon le calendrier de travail (et non le pointage réel) ont toujours des lignes de jours travaillés issues des heures standard du calendrier — voir l’onglet Jours travaillés.",
    "noPayslipJournalEntryNote": "Cette fiche n’a pas encore d’écriture salariale — l’écriture est générée lors du calcul de la fiche à partir de lignes salariales configurées avec des comptes Débit/Crédit ; sans cette configuration, une paire de lignes est comptabilisée pour le net à payer.",
    "payslipJournalEntryLoadFailed": (p0) => `Impossible de charger les détails de l’écriture #${p0} depuis l’ERP — seules les informations de la fiche sont affichées ; ouvrez l’écriture pour tout voir.`,
    "paidInFullLabel": "Payé intégralement",
    "payslipComputeDialogNote": "Le système recalcule les jours travaillés et les lignes salariales de la fiche en brouillon à partir du pointage/de la configuration actuels, et génère une nouvelle écriture salariale en brouillon remplaçant l’ancienne. Les lignes de saisie sont conservées. Ne s’applique qu’aux fiches en brouillon dont l’écriture n’est pas encore comptabilisée ni rapprochée avec des documents externes.",
    "payslipValidateDialogNote": "La fiche passe en validated et l’écriture salariale (le cas échéant) est comptabilisée. La confirmation ne marque pas la fiche comme Payée — l’état Payé n’apparaît qu’au paiement/rapprochement (les boutons Payer ou Rapprocher de cette fiche mènent à la page correspondante de la fiche, ou l’enregistrement/rapprochement manuel). Les lignes salariales restent celles calculées à la création (non recalculées).",
    "payslipDraftDialogNote": "La fiche repasse en draft et l’écriture salariale (le cas échéant) repasse en brouillon. Les rapprochements avec les documents de paiement salarial associés sont supprimés — les documents de paiement ne sont pas supprimés, restent liés à la fiche et peuvent être réutilisés lors d’un nouveau paiement après confirmation ; le rapprochement des retenues internes dans l’écriture salariale est conservé.",
    "payslipCancelDialogNote": "La fiche passe en cancel ; l’écriture salariale est annulée et tous les rapprochements sont supprimés. Les documents de paiement salarial associés (le cas échéant) deviennent non rapprochés et peuvent être supprimés sur la page Documents de paiement. Une fiche annulée est définitive — seule la suppression définitive reste possible.",
    "irreversibleActionNote": "Cette action est irréversible.",
    "relatedPaymentsDeletedWithLabel": (p0, p1) => ` et ${p0} document(s) de paiement associé(s) (${p1}) seront supprimés avec`,
    "paySelectedPayslipsLabel": (p0) => `Payer (${p0})`,
    "loadedPayslipsTotalLabel": (p0) => `Total (${p0} fiche(s) de paie chargée(s))`,
    "payForPayslipsTitle": (p0) => `Payer ${p0} fiche(s) de paie`,
    "leaveEditOnlyPendingNote": "Les demandes de congé ne peuvent être modifiées qu’en attente d’approbation (comme le formulaire Odoo) ; dans l’état actuel le formulaire est en lecture seule, et les boutons d’action ci-dessus fonctionnent toujours selon l’état.",
    "approvedLeaveCannotDeleteNote": "Les demandes de congé approuvées ne peuvent pas être supprimées directement par ce biais ; les demandes non approuvées sont définitivement supprimées du système.",
    "fromWord": "du",
    "toWord": "au",
    "approvedLeaveOfEmployee": (p0) => `Demande de congé de ${p0} approuvée.`,
    "rejectedLeaveOfEmployee": (p0) => `Demande de congé de ${p0} rejetée.`,
    "allocationEditBlockedNote": "Les allocations approuvées ou refusées ne peuvent pas être modifiées directement sur ce formulaire (comme le formulaire d’allocation Odoo) ; pour en supprimer une, refusez-la d’abord, puis supprimez-la si nécessaire.",
    "allocationDeleteOnlyPendingNote": "Seules les allocations en attente ou refusées peuvent être supprimées ; une allocation approuvée doit d’abord être refusée.",
    "approvedAllocationOfEmployee": (p0) => `Allocation de ${p0} approuvée.`,
    "rejectedAllocationOfEmployee": (p0) => `Allocation de ${p0} rejetée.`,
    "daysWord": "jours",
    "currentAttendanceLabel": (p0) => `Pointage actuel : ${p0}`,
    "employeePersonalInfoCreateNote": "Les autres informations personnelles apparaîtront dans cet onglet une fois l’employé créé. Remarque : l’API de configuration des employés n’accepte pas encore les champs d’informations personnelles, ce groupe est donc en lecture seule.",
    "employeeAttendanceTabCreateNote": "Les informations de pointage et de congé apparaîtront dans cet onglet une fois l’employé créé.",
    "workingScheduleAttendanceLinesNote": "Les plages horaires de ce calendrier. Activez « Par durée » pour les lignes journée entière comptées en heures (comme un calendrier de 40 heures/semaine), ou désactivez-le pour saisir les heures de début–fin par shift.",
    "workingScheduleLinesLoadFailedNote": "Aucune ligne horaire de ce calendrier n’a pu être chargée — enregistrer maintenant remplacerait toutes les lignes horaires par une liste vide. Rechargez la page avant d’enregistrer si ce calendrier avait des plages horaires à l’origine.",
    "attendanceLinesTotalLabel": (p0, p1) => `Total : ${p0} heures sur ${p1} jour(s)`,
    "workEntryTypePayrollImpactNote": "Comment la définition de ce type de temps affecte les fiches de paie et le calcul salarial.",
    "salaryRuleGroupsLoadFailedNote": "Impossible de lire les groupes de règles salariales actuels depuis l’ERP — les champs de groupe salarial sont verrouillés et seront conservés tels quels à l’enregistrement.",
    "workEntryTypeConfigNote": "Configurez l’approbation, l’allocation et la gestion des demandes de congé pour ce type de temps.",
    "payrollStructureSaveFirstNote": "Enregistrez d’abord la structure salariale avant de rattacher et de modifier les règles salariales (comme le formulaire Odoo).",
    "payrollStructureRulesLoadFailedNote": "Impossible de charger la liste actuelle des règles de la structure depuis l’ERP — les boutons de rattachement/détachement sont verrouillés et l’enregistrement conservera l’ensemble de règles actuellement rattaché. Rechargez la page avant de modifier les règles.",
    "payrollStructureRulesTableNote": "Le tableau est en lecture seule — cliquez sur une ligne pour modifier la règle dans la boîte de dialogue (conçu comme la page de détail Règles salariales) ; les modifications s’appliquent au tableau et ne sont écrites dans l’ERP qu’au clic sur Enregistrer la structure salariale. Le détachement de la structure ne supprime pas l’enregistrement de la règle.",
    "applyRuleChangesToTableNote": "Appliquez les modifications à la ligne de règle du tableau — écrites dans l’ERP uniquement au clic sur Enregistrer la structure salariale.",
    "ruleGroupsTagsLoadFailedNote": "Impossible de charger les groupes/tags actuels de la règle depuis l’ERP — les champs groupe/tag sont verrouillés et les anciennes relations seront conservées à l’enregistrement de la structure.",
    "viewProductActivity": (p0) => `Voir le produit ${p0}`,
    "saveProductChangesActivity": (p0) => `Enregistrer les modifications de ${p0}`,
    "openProductActivity": (p0) => `Ouvrir le produit ${p0}`,
    "currentTaxStringLabel": (p0) => `Chaîne fiscale actuelle du produit : ${p0}`,
    "groupTaxNote": "Ceci est une taxe de groupe : la liste actuelle des taxes enfants est conservée en base ; ce formulaire ne peut pas modifier les taxes enfants.",
    "deletePayslipPermanentlyLabel": (p0) => `Supprimer définitivement cette fiche de paie et l’écriture salariale associée${p0}`,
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
    "attendanceStatusAria": "حالة حضور اليوم",
    "erpApiHttpErrorTrialBalance": (p0, p1) => `أعادت واجهة ERP HTTP ${p0} عند ${p1}/acc/trial-balance`,
    "erpJavaNotRunningCheck": (p0, p1) => `${p0}. تحقق مما إذا كان ERP Java يعمل عند ${p1}.`,
    "erpApiUnreachable": "تعذر الاتصال بواجهة ERP",
    "erpApiHttpError": (p0) => `أعادت واجهة ERP HTTP ${p0}`,
    "collapseLabel": "طيّ",
    "expandLabel": "توسيع",
    "totalForCode": (p0) => `الإجمالي ${p0}`,
    "noAccountBalanceInPeriod": "لا يوجد حساب لديه رصيد/حركة في الفترة المحددة.",
    "balancedLabel": "متوازن",
    "unbalancedLabel": "غير متوازن",
    "balanceSheetLabel": "الميزانية العمومية",
    "balanceSheetReportIdResolveError": (p0, p1, p2) => `تعذر حلّ reportId للميزانية العمومية بواسطة xmlid '${p0}' (HTTP ${p1} عند ${p2}/acc/report/resolve)`,
    "balanceSheetReportResolveError": "تعذر حلّ أي تقرير ميزانية عمومية من ERP",
    "erpApiHttpErrorReport": (p0, p1) => `أعادت واجهة ERP HTTP ${p0} عند ${p1}/acc/report`,
    "erpApiHttpErrorComparison": (p0) => `أعادت واجهة ERP HTTP ${p0}`,
    "balanceDrillDownLabel": (p0) => `— الرصيد: ${p0}`,
    "noInvoiceToIssue": "لا توجد فاتورة للإصدار",
    "invoiceToIssue": "يجب إصدار فاتورة",
    "allInvoicesIssued": "تم إصدار جميع الفواتير",
    "upsellOpportunity": "فرصة بيع إضافي",
    "notDelivered": "لم يُسلَّم بعد",
    "startedLabel": "بدأ",
    "partiallyDelivered": "تم التسليم جزئياً",
    "fullyDelivered": "تم التسليم بالكامل",
    "payingLabel": "قيد الدفع",
    "partiallyPaidLabel": "مدفوع جزئياً",
    "reversedLabel": "معكوس",
    "orderLinesLoadError": "تعذر تحميل بنود الطلب من ERP — أعد تشغيل JVM للخلفية (الإصدار المحدث) ثم أعد تحميل هذه الصفحة.",
    "noProductLinesYet": "لا توجد بنود منتجات بعد.",
    "paymentRequestLabel": "طلب الدفع",
    "signatureRequestLabel": "طلب التوقيع",
    "deliveryStatusLabel": "حالة التسليم",
    "draftDocumentLabel": "(مستند مسودة)",
    "openStockPickingDetail": "فتح تفاصيل مستند المستودع هذا",
    "savingLabel": "جارٍ الحفظ…",
    "saveChangesLabel": "حفظ التغييرات",
    "quotationNumberLabel": (p0) => `عرض السعر #${p0}`,
    "sendQuotation": "إرسال عرض السعر",
    "quotationSentToCustomer": "تم إرسال عرض السعر إلى العميل.",
    "confirmOrder": "تأكيد الطلب",
    "salesOrderConfirmed": "تم تأكيد طلب البيع.",
    "cannotCreateInvoiceMatched": "تعذر إنشاء فاتورة: جميع البنود مطابقة بالفعل للرصيد وفق مرحلة سياسة فوترة المنتج (الكمية المطلوبة أو المسلّمة) — الفرق المتبقي مقابل الكمية الإجمالية المطلوبة فقط",
    "createInvoiceOrRefundByDifference": "إنشاء فاتورة بيع / مستند إرجاع بناءً على فرق الطلب–الفاتورة",
    "cancelQuotation": "إلغاء عرض السعر",
    "resetToQuotationHint": "إعادة إلى عرض السعر: عدّل الكميات وفق الفاتورة ثم أكّد مرة أخرى (زيادة: يُنشئ سند تسليم للكمية الإضافية؛ نقصان دون المسلّم: يُنشئ سند استلام مرتجع للفائض)",
    "orderResetToQuotationSuccess": "تمت إعادة الطلب إلى عرض السعر — عدّل كميات البنود (زيادة أو نقصان) ثم انقر تأكيد لإنشاء سند تسليم للزيادة أو سند استلام مرتجع للكمية المسلّمة الفائضة.",
    "resetQuotation": "إعادة تعيين عرض السعر",
    "quotationResetToDraft": "تمت إعادة تعيين عرض السعر إلى مسودة.",
    "orderDetails": "تفاصيل الطلب",
    "confirmDeleteQuotationForever": (p0) => `هل أنت متأكد من حذف ${p0} نهائياً؟ لا يمكن التراجع عن هذا الإجراء.`,
    "confirmCancelQuotation": (p0) => `هل أنت متأكد من إلغاء ${p0}؟ يمكن إعادة عرض السعر الملغي إلى مسودة أو حذفه نهائياً.`,
    "quotationCancelled": "تم إلغاء عرض السعر.",
    "processingLabel": "جارٍ المعالجة…",
    "erpApiHttpErrorAtUrl": (p0, p1) => `أعادت واجهة ERP HTTP ${p0} عند ${p1}`,
    "erpApiError": "خطأ في واجهة ERP",
    "quotationDeletedSuccess": (p0) => `تم حذف عرض السعر ${p0}.`,
    "deleteQuotationNamed": (p0) => `حذف عرض السعر ${p0}`,
    "noQuotationMatchingFilter": "لا يطابق أي عرض سعر معايير التصفية.",
    "deletingLabel": "جارٍ الحذف…",
    "sentRfqLabel": "طلب عرض سعر مُرسَل",
    "paymentStatusLabel": (p0) => `حالة الدفع: ${p0}`,
    "refundOutstandingLabel": "المتبقي للاسترداد",
    "stillToPayLabel": "المتبقي للدفع",
    "stillToReceiveLabel": "المتبقي للتحصيل",
    "invoiceReconciledWithPayment": (p0, p1) => `تم تسوية ${p0} من ${p1} مع هذه الفاتورة.`,
    "invoiceNeedsProductLine": "يجب أن تحتوي الفاتورة على بند منتج واحد على الأقل.",
    "newProductLineNeedsProduct": "يجب اختيار منتج لكل بند منتج جديد.",
    "productLineQuantityPositive": "يجب أن تكون كمية كل بند منتج أكبر من 0.",
    "productLineUnitPriceNonNegative": "يجب أن يكون سعر الوحدة لكل بند منتج 0 أو أكثر.",
    "erpApiHttpErrorDetail": (p0) => `أعادت واجهة ERP HTTP ${p0}`,
    "journalNotSelected": "لم يتم اختيار دفتر يومية.",
    "paymentEntryJournalRestriction": "لا يمكن لبنود الدفع إلا استخدام دفتر بنكي أو نقدي.",
    "manualEntryJournalRestriction": "البنود اليدوية لا يمكنها إلا استخدام دفتر يومية من نوع عام (general). لتسجيل نقدي/بنكي، أنشئ مستند دفع جديداً.",
    "entryDateNotSelected": "لم يتم اختيار تاريخ البند.",
    "entryMinTwoLines": "يجب أن يحتوي البند على بندان على الأقل.",
    "lineAccountNotSelected": (p0) => `البند ${p0} لم يتم اختيار حساب له.`,
    "lineAmountNegative": (p0) => `البند ${p0}: لا يجوز أن يكون المبلغ سالباً.`,
    "lineDebitCreditExclusive": (p0) => `البند ${p0} يجب أن يكون له جهة واحدة فقط — مدين أو دائن — أكبر من 0.`,
    "debitCreditImbalance": (p0, p1) => `إجمالي المدين (${p0}) غير مساوٍ لإجمالي الدائن (${p1}).`,
    "postingLabel": "جارٍ الترحيل…",
    "saveEntry": "حفظ البند",
    "relatedPurchaseOrderLabel": "طلب الشراء المرتبط",
    "relatedOrderLabel": "الطلب المرتبط",
    "purchaseOrderNumberLabel": "رقم طلب الشراء",
    "salesOrderNumberLabel": "رقم طلب البيع",
    "goodsReturnEntryLabel": (p0) => `بند إرجاع البضائع (${p0})`,
    "relatedRefundDocumentLabel": "مستند الإرجاع المرتبط",
    "relatedReturnDeliveryLabel": "سند تسليم المرتجعات المرتبط",
    "relatedReturnReceiptLabel": "سند استلام المرتجعات المرتبط",
    "resizeDocumentNumberColumn": "اسحب لتغيير عرض عمود رقم المستند",
    "resizeDateColumn": "اسحب لتغيير عرض عمود التاريخ",
    "resizeJournalColumn": "اسحب لتغيير عرض عمود دفتر اليومية",
    "resizeEntryLinesColumn": "اسحب لتغيير عرض عمود بنود البند",
    "resizeTotalAmountColumn": "اسحب لتغيير عرض عمود المبلغ الإجمالي",
    "resizeOutstandingColumn": "اسحب لتغيير عرض عمود المستحق",
    "resizePaymentColumn": "اسحب لتغيير عرض عمود الدفع",
    "resizeStatusColumn": "اسحب لتغيير عرض عمود الحالة",
    "debitLineSummary": (p0, p1) => `${p0} مدين ${p1}`,
    "creditLineSummary": (p0, p1) => `${p0} دائن ${p1}`,
    "resizePaymentDocumentColumn": "اسحب لتغيير عرض عمود مستند الدفع",
    "resizeRefundDocumentColumn": "اسحب لتغيير عرض عمود مستند الإرجاع",
    "resizeAmountColumn": "اسحب لتغيير عرض عمود المبلغ",
    "resizeReconciledWithRefundColumn": "اسحب لتغيير عرض عمود تمت تسويته مع مستند الإرجاع",
    "openPaymentDocumentDetail": "فتح تفاصيل مستند الدفع هذا",
    "journalNumberLabel": (p0) => `دفتر #${p0}`,
    "exampleDocumentRefPlaceholder": "مثال: HD-001, QĐ vay…",
    "resizeReconciledWithInvoiceColumn": "اسحب لتغيير عرض عمود تمت تسويته مع هذه الفاتورة",
    "resizeRelatedOrderNumberColumn": (p0) => `اسحب لتغيير عرض عمود ${p0}`,
    "resizeOrderDateColumn": "اسحب لتغيير عرض عمود تاريخ الطلب",
    "resizeRelatedOrderPartnerColumn": (p0) => `اسحب لتغيير عرض عمود ${p0}`,
    "openRfqDetail": "فتح تفاصيل طلب عرض السعر",
    "openSalesOrderDetail": "فتح تفاصيل طلب البيع",
    "noRelatedOrder": "لا توجد طلبات مرتبطة.",
    "openRefundDocumentDetail": "فتح تفاصيل مستند الإرجاع هذا",
    "resizeSlipNumberColumn": "اسحب لتغيير عرض عمود رقم السند",
    "resizeSourceSlipColumn": "اسحب لتغيير عرض عمود السند الأصلي",
    "resizeCompletionDateColumn": "اسحب لتغيير عرض عمود تاريخ الإكمال",
    "openReturnSlipDetail": "فتح تفاصيل سند الإرجاع هذا",
    "openOriginalInvoiceDetail": "فتح تفاصيل هذه الفاتورة الأصلية",
    "resizePayslipColumn": "اسحب لتغيير عرض عمود قسيمة الراتب",
    "resizeEmployeeColumn": "اسحب لتغيير عرض عمود الموظف",
    "resizePayrollPeriodColumn": "اسحب لتغيير عرض عمود فترة الراتب",
    "resizeNetPayColumn": "اسحب لتغيير عرض عمود صافي الراتب",
    "openPayslipDetail": "فتح تفاصيل قسيمة الراتب هذه",
    "resizeReconciledWithEntryColumn": "اسحب لتغيير عرض عمود تمت تسويته مع هذا البند",
    "resizeAccountColumn": "اسحب لتغيير عرض عمود الحساب",
    "resizeDescriptionColumn": "اسحب لتغيير عرض عمود الوصف",
    "dragResizePartnerColumn": "اسحب لتغيير عرض عمود الشريك",
    "dragResizeDebitColumn": "اسحب لتغيير عرض عمود المدين",
    "dragResizeCreditColumn": "اسحب لتغيير عرض عمود الدائن",
    "dragResizeReconciledColumn": "اسحب لتغيير عرض عمود المطابق",
    "openJournalEntryContainingLine": "فتح القيد المحاسبي الذي يحتوي على هذا البند",
    "vatTaxWithRate": (p0) => `ضريبة القيمة المضافة ${p0}:`,
    "vatTaxLabel": "ضريبة القيمة المضافة:",
    "dragResizeProductDescriptionColumn": "اسحب لتغيير عرض عمود المنتج / الوصف",
    "dragResizeQuantityColumn": "اسحب لتغيير عرض عمود الكمية",
    "dragResizeUnitColumn": "اسحب لتغيير عرض عمود الوحدة",
    "dragResizeUnitPriceColumn": "اسحب لتغيير عرض عمود سعر الوحدة",
    "dragResizeTaxColumn": "اسحب لتغيير عرض عمود الضريبة",
    "dragResizeSubtotalExclTaxColumn": "اسحب لتغيير عرض عمود المجموع الفرعي (قبل الضريبة)",
    "unallocatedDebitBalance": "الرصيد المدين غير المخصص",
    "invoiceLineProduct": "المنتج في بند الفاتورة",
    "invoiceLineDescription": "وصف بند الفاتورة",
    "invoiceLineQuantity": "كمية بند الفاتورة",
    "vendorPriceStandardPriceOnSave": "سعر المورد / السعر القياسي عند الحفظ",
    "invoiceLineUnitPrice": "سعر وحدة بند الفاتورة",
    "invoiceLineTax": "الضريبة المطبقة على بند الفاتورة",
    "invoiceHasLinesCannotAddNewLine": "تحتوي الفاتورة على بنود منتجات بالفعل، لذا لا يمكن إضافة بند جديد — أضف ذلك المنتج في الطلب الأصلي (العودة إلى عرض الأسعار → إضافة بند → التأكيد مجددًا) أو أنشئ فاتورة جديدة من الطلب",
    "addNewProductLine": "إضافة بند منتج جديد",
    "preTaxAmountEstimated": "المبلغ قبل الضريبة (تقديري):",
    "taxEstimated": "الضريبة (تقديرية):",
    "totalEstimated": "الإجمالي (تقديري)",
    "dragResizeDueDateColumn": "اسحب لتغيير عرض عمود تاريخ الاستحقاق",
    "dragResizeActionsColumn": "اسحب لتغيير عرض عمود الإجراءات",
    "deleteLine2": (p0) => `حذف البند ${p0}`,
    "balancedTotalDebitEqualsCredit": (p0) => `متوازن: إجمالي المدين = إجمالي الدائن = ${p0}.`,
    "differenceTotalDebitMinusCredit": (p0) => `الفرق: ${p0} (إجمالي المدين − إجمالي الدائن). يحتاج كل بند إلى حساب وجانب واحد فقط، مدين أو دائن.`,
    "journalEntryDetail": "تفاصيل القيد المحاسبي",
    "unallocatedDebitForVendor": "لديك رصيد مدين غير مخصص لهذا المورد مدرج أدناه.",
    "unallocatedCreditForCustomer": "لديك رصيد دائن غير مخصص لهذا العميل مدرج أدناه.",
    "returningToDraft": "العودة إلى المسودة…",
    "cancelingLabel": "جارٍ الإلغاء…",
    "deletedCancelledJournalEntry": (p0) => `تم حذف القيد المحاسبي الملغي ${p0}.`,
    "dragResizeReferenceColumn": "اسحب لتغيير عرض عمود المرجع",
    "journalNumber": (p0) => `اليومية #${p0}`,
    "deleteJournalEntry": (p0) => `حذف القيد المحاسبي ${p0}`,
    "noJournalEntriesMatchFilter": "لا توجد قيود محاسبية مطابقة لمعايير التصفية.",
    "payrollStructureNameRequired": "اسم هيكل الرواتب مطلوب.",
    "payrollStructureTypeRequired": "نوع هيكل الرواتب مطلوب.",
    "payrollJournalRequired": "يومية الرواتب مطلوبة.",
    "ruleLineNameCodeRequired": (p0) => `بند القاعدة ${p0}: اسم القاعدة ورمزها مطلوبان.`,
    "payrollStructureSaved": "تم حفظ هيكل الرواتب.",
    "itemByValue": (p0) => `العنصر #${p0}`,
    "itemByOptionId": (p0) => `العنصر #${p0}`,
    "exampleRegularSalary": "مثال: الراتب العادي",
    "notYetSelected": "(غير محدد)",
    "payslipTemplateReport": "قالب كشف الرواتب (report)",
    "payPeriod": "فترة الدفع",
    "monthlyPeriod": "شهري (monthly)",
    "useWorkdayDetails": "استخدام تفاصيل أيام العمل",
    "ytdCalculation": "حساب YTD",
    "hideBasicSalaryOnPdf": "إخفاء الراتب الأساسي في PDF",
    "payrollVersionProperties": "تعريف خصائص الرواتب (version properties)",
    "readOnlyPreservedOnSave": "للقراءة فقط — يُحفظ عند الحفظ (يحدد البدلات التعاقدية المستخدمة في كشف الرواتب)",
    "ruleById": (p0) => `القاعدة #${p0}`,
    "removeFromThisStructure": "إزالة من هذا الهيكل",
    "deleteNewRuleLine": "حذف بند القاعدة الجديد",
    "removeRuleFromStructure": "إزالة القاعدة من الهيكل",
    "saveStructureBeforeAttachingRules": "احفظ الهيكل أولًا، ثم يمكن إرفاق قواعد الرواتب.",
    "noRulesAttachedToStructure": "لا توجد قواعد رواتب مرفقة بهذا الهيكل بعد.",
    "archivedLabel": "مؤرشف",
    "inUseLabel": "قيد الاستخدام",
    "deletedArchivedPayrollStructure": (p0) => `تم حذف (أرشفة) هيكل الرواتب ${p0}.`,
    "structureTypeById": (p0) => `نوع الهيكل #${p0}`,
    "countryById": (p0) => `الدولة #${p0}`,
    "journalById": (p0) => `اليومية #${p0}`,
    "payrollStructureStatus": "حالة هيكل الرواتب",
    "deletePayrollStructure": (p0) => `حذف هيكل الرواتب ${p0}`,
    "noPayrollStructureMatchesSearch": "لا توجد هياكل رواتب مطابقة لمعايير البحث.",
    "invalidClockInFormat": "وقت الحضور غير صالح. أدخله بصيغة HH:mm.",
    "cannotSaveAttendance": "لا يمكن حفظ الحضور",
    "cannotDeleteAttendance": "لا يمكن حذف الحضور",
    "clockInTime": "وقت الحضور",
    "clockOutTime": "وقت الانصراف",
    "midShiftBreakHours": "استراحة أثناء الوردية (ساعات)",
    "confirmDeleteLabel": "تأكيد الحذف",
    "missingClockInCannotChangeDailyStatus": "تنقص بعض الورديات وقت الحضور، لذا لا يمكن تغيير حالة الحضور اليومية.",
    "cannotChangeDailyAttendanceStatus": "لا يمكن تغيير حالة الحضور اليومية",
    "scheduledLeave": "إجازة حسب الجدول",
    "openShift": "وردية مفتوحة",
    "erpApiHttpErrorConfig": (p0, p1, p2) => `أعادت واجهة ERP HTTP ${p0} في ${p1}/api/config/${p2}`,
    "erpApiErrorConfig": (p0) => `خطأ في واجهة ERP في /api/config/${p0}`,
    "erpApiHttpErrorAttendancesSearch": (p0, p1) => `أعادت واجهة ERP HTTP ${p0} في ${p1}/hrm/hr/attendances/search`,
    "employeeByRecordId": (p0) => `الموظف #${p0}`,
    "timeWindow": "النافذة الزمنية",
    "employeeById": (p0) => `الموظف #${p0}`,
    "attendanceMonth": "شهر الحضور",
    "employeesOnSheet": "موظفين في السجل",
    "noActiveEmployees": "لا يوجد موظفون نشطون.",
    "secondsDuration": (p0) => `${p0} ثانية`,
    "minutesSecondsDuration": (p0, p1) => `${p0} دقيقة ${p1} ثانية`,
    "backendHttpForPath": (p0, p1) => `أعاد الخادم HTTP ${p0} لـ ${p1}`,
    "exceptionMessageCheckErpJavaVersion": (p0, p1) => `${p0}. تحقق مما إذا كان ERP Java يعمل بالإصدار الجديد في ${p1} (أعد تشغيل JVM للحصول على نقطة النهاية هذه).`,
    "cannotReadRunStatus": "لا يمكن قراءة حالة التشغيل",
    "runIdNotFound": "runId غير موجود",
    "messageBackendRestartedDuringRun": (p0) => `${p0}. ربما أُعيد تشغيل الخادم في هذه الأثناء، لذا لم يعد بالإمكان تتبع هذا التشغيل عبر الواجهة — اطّلع على السجل الكامل في كتلة نتائج آخر تشغيل قبل التشغيل مجددًا.`,
    "messageStatusReadFailuresStoppedTracking": (p0, p1) => `${p0}. تمت محاولة قراءة الحالة ${p1} مرات متتالية دون نجاح — توقف التتبع التلقائي وأصبحت أزرار التشغيل غير مقفلة؛ أعد تحميل الصفحة قسريًا (F5) للتتبع من جديد.`,
    "cannotStartTestRun": "لا يمكن بدء تشغيل الاختبار",
    "runningLabel": "جارٍ التشغيل…",
    "successLabel": "ناجح",
    "failureLabel": "فاشل",
    "finishedAtLabel": (p0) => `· انتهى: ${p0}`,
    "passedLabel": "ناجح",
    "notPassedLabel": "غير ناجح",
    "fullLogLabel": (p0) => `· السجل الكامل: ${p0}`,
    "loadingStepCatalog": "جارٍ تحميل كتالوج الخطوات…",
    "filteredStepsCount": (p0, p1) => `${p0}/${p1} خطوة`,
    "runningStep": "جارٍ تشغيل الخطوة…",
    "runStep": (p0) => `تشغيل الخطوة ${p0}`,
    "stepCatalogEmpty": "كتالوج الخطوات فارغ.",
    "noStepsMatchSearch": "لا توجد خطوات مطابقة لمصطلح البحث.",
    "salesReturnInvoiceLabel": "فاتورة مرتجع مبيعات",
    "purchaseReturnInvoiceLabel": "فاتورة مرتجع شراء",
    "noInvoiceSelectedYet": "لم يتم اختيار فاتورة بعد.",
    "documentNoRelatedInvoiceAttached": "لا توجد فاتورة مرتبطة مرفقة بهذا المستند.",
    "amountStillOwed": (p0) => `· ما زال مستحقًا ${p0}`,
    "amountStillPayable": (p0) => `· ما زال مستحق الدفع ${p0}`,
    "amountRequiredLabel": "المبلغ *",
    "partnerTypeLabel": "نوع الشريك",
    "documentStatusLabel": "حالة المستند",
    "draftNewLabel": "مسودة (جديد)",
    "noteWillContainPayslipNumber": "ستتضمن الملاحظة رقم كشف الرواتب المدفوع (يملؤه الخادم تلقائيًا عند الإنشاء).",
    "noteWillContainInvoiceNumber": "ستتضمن الملاحظة رقم الفاتورة المدفوعة (يملؤه الخادم تلقائيًا عند الإنشاء).",
    "savePaymentDraft": "حفظ مسودة مستند الدفع",
    "paymentDocumentById": (p0) => `مستند الدفع #${p0}`,
    "registerAndPostPayment": "تسجيل وقيد الدفع",
    "postPaymentEntry": "ترحيل قيد الدفع",
    "deletePaymentEntry": "حذف قيد الدفع",
    "payslipFragment": "كشف الرواتب",
    "invoiceFragment": "فاتورة",
    "attachedPaymentEntryCancelled": "قيد الدفع المرفق ملغى حاليًا.",
    "cancelEntry2": "إلغاء القيد",
    "entryNoLongerReconciled": (p0) => `لم يعد القيد مُطابَقًا مع أي ${p0} ذي صلة، لذا يمكن حذفه.`,
    "deletingLabel2": "جارٍ الحذف…",
    "deleteEntry2": "حذف القيد",
    "partiallyReconciled": "مُطابَق جزئيًا",
    "reconciliationRemoved": "أُزيلت المطابقة",
    "notReconciled": "غير مُطابَق",
    "fromPaymentDate": "من تاريخ الدفع",
    "toPaymentDate": "إلى تاريخ الدفع",
    "deletePaymentEntryNamed": (p0) => `حذف قيد الدفع ${p0}`,
    "noMatchingPaymentEntries": "لا توجد قيود دفع مطابقة لمعايير التصفية.",
    "categoryNameRequired": "اسم الفئة مطلوب.",
    "categorySaved": "تم حفظ الفئة.",
    "categoryIdLabel": (p0) => `الفئة #${p0}`,
    "categoryExample": "مثال: لابتوب، بضائع…",
    "parentCategoryIdLabel": (p0) => `الفئة #${p0}`,
    "noMatchingCategories": "لا توجد فئات مطابقة لمعايير البحث.",
    "invoiceIdLabel": (p0) => `الفاتورة #${p0}`,
    "payslipIdLabel": (p0) => `كشف الرواتب #${p0}`,
    "selectOneDebitOneCredit": "حدّد سطرًا واحدًا مدينًا وسطرًا واحدًا دائنًا بالضبط.",
    "linesMustShareReceivablePayableAccount": "يجب أن يستخدم السطران حساب الذمم/الدائنين نفسه.",
    "linesMustSharePartner": "يجب أن يكون للسطرين الشريك نفسه.",
    "cannotReconcileSameEntryLines": "لا يمكن مطابقة سطرين من القيد نفسه في هذه الشاشة.",
    "paymentResidualExceedsInvoiceResidual": (p0, p1) => `المبلغ المستحق في جانب الدفع (${p0}) يتجاوز المبلغ المستحق في جانب الفاتورة (${p1}) — لا يمكن مطابقة المبلغ الزائد.`,
    "reconciledAmountBetweenEntries": (p0, p1, p2) => `تمت مطابقة ${p0} بين ${p1} و${p2}.`,
    "selectLine": "تحديد السطر",
    "selectEntryLine": (p0) => `تحديد سطر القيد ${p0}`,
    "noOpenReceivablePayableLines": "لا توجد سطور ذمم/دائنين مفتوحة متبقية.",
    "showingFirstLines": (p0) => `(عرض أول ${p0} سطر — ضيّق باستخدام خانة البحث)`,
    "andLabel": "و",
    "reconcilingLabel": "جارٍ المطابقة…",
    "salesInvoiceFragment": "فاتورة مبيعات",
    "purchaseInvoiceFragment": "فاتورة مشتريات",
    "searchByInvoiceNumberOrPartner": (p0) => `ابحث برقم الفاتورة أو ${p0}`,
    "invoiceNumberExample": "مثال: INV/2026/00001…، العميل XYZ…",
    "billNumberExample": "مثال: BILL/2026/08/0001…، المورد ABC…",
    "invoiceStatusLabel": (p0) => `حالة ${p0}`,
    "noMatchingInvoices": (p0) => `لا يوجد ${p0} مطابق لمعايير التصفية.`,
    "profitAndLossReport": "تقرير الأرباح والخسائر",
    "profitLossReportResolveFailed": (p0, p1, p2) => `تعذّر حل reportId لتقرير الأرباح والخسائر حسب xmlid '${p0}' (HTTP ${p1} عند ${p2}/acc/report/resolve)`,
    "workScheduleNameRequired": "اسم جدول العمل مطلوب.",
    "workHoursLineLabel": (p0) => `سطر ساعات العمل ${p0}`,
    "specificDateRequiredForDailySchedule": (p0) => `${p0}: التاريخ المحدد مطلوب للجدول اليومي.`,
    "weekdayRequired": (p0) => `${p0}: يوم الأسبوع مطلوب.`,
    "durationHoursMustBePositive": (p0) => `${p0}: يجب أن تكون ساعات المدة أكبر من 0.`,
    "endTimeMustBeAfterStartTime": (p0) => `${p0}: يجب أن يكون وقت الانتهاء أكبر من وقت البدء.`,
    "workScheduleSaved": "تم حفظ جدول العمل.",
    "companyIdLabel": (p0) => `الشركة #${p0}`,
    "hoursPerWeek2": "الساعات في الأسبوع",
    "autoCalculatedFromWorkHourLinesFixed": "يُحسب تلقائيًا من سطور ساعات العمل (جدول ثابت)",
    "averageHoursPerDay": "متوسط الساعات في اليوم",
    "autoCalculatedFromWorkHourLines": "يُحسب تلقائيًا من سطور ساعات العمل",
    "daysPerWeek2": "الأيام في الأسبوع",
    "requiredFullTimeHours": "ساعات الدوام الكامل المطلوبة",
    "calendarIdLabel": (p0) => `التقويم #${p0}`,
    "planIdLabel": (p0) => `الخطة #${p0}`,
    "employeesUsingScheduleLabel": "عدد الموظفين الذين يستخدمون هذا الجدول",
    "workResourceCountLabel": "عدد موارد العمل",
    "relatedHolidayCountLabel": "عدد العطل الرسمية ذات الصلة",
    "weekdayLabel": "يوم الأسبوع",
    "typeIdLabel": (p0) => `النوع #${p0}`,
    "averageHoursPerDaySuffix": (p0) => `(متوسط ${p0} ساعة/يوم)`,
    "workingHoursLabel": "ساعات العمل",
    "workScheduleDeleted": (p0) => `تم حذف (أرشفة) جدول العمل ${p0}.`,
    "scheduleCompanyIdLabel": (p0) => `الشركة #${p0}`,
    "workScheduleStatus": "حالة جدول العمل",
    "deleteWorkScheduleNamed": (p0) => `حذف جدول العمل ${p0}`,
    "noMatchingWorkSchedules": "لا توجد جداول عمل مطابقة لمعايير البحث.",
    "employeeTypeNameRequired": "اسم نوع الموظف مطلوب.",
    "employeeTypeSaved": "تم حفظ نوع الموظف.",
    "employeeTypeSaveFailed": "فشل حفظ نوع الموظف",
    "allCompaniesLabel": "(جميع الشركات)",
    "autoPostLabel": "Auto Post (إنشاء كشوف الرواتب والتحقق منها تلقائيًا عند الإغلاق)",
    "employeesOfTypeCountLabel": "عدد الموظفين من هذا النوع",
    "employeeTypeCountHint": "يُحسب من الموظفين الحاليين (زر View Employees في قائمة Odoo) — للقراءة فقط",
    "employeesOfTypeLabel": "موظفو هذا النوع",
    "countryCodeLabel": "رمز الدولة",
    "employeeExample": "مثال: موظف…",
    "employeeTypeCountryIdLabel": (p0) => `الدولة #${p0}`,
    "employeeTypeCompanyIdLabel": (p0) => `الشركة #${p0}`,
    "noMatchingEmployeeTypes": "لا توجد أنواع موظفين مطابقة لمعايير البحث.",
    "timeTypeNameRequired": "اسم نوع الوقت مطلوب.",
    "timeTypeCodeRequired": "رمز نوع الوقت مطلوب.",
    "payRateMustBeNonNegative": "يجب أن يكون معدل الأجر رقمًا غير سالب.",
    "maxNegativeDaysHoursMustBeNonNegative": "يجب أن يكون الحد الأقصى للأيام/الساعات السالبة رقمًا غير سالب.",
    "timeTypeSaved": "تم حفظ نوع الوقت.",
    "timeTypeGroupIdLabel": (p0) => `المجموعة #${p0}`,
    "countryIdLabel": (p0) => `الدولة #${p0}`,
    "displayCodeLabel": "رمز العرض",
    "timeTypeCodeExample": "مثال: ATT، PTO، OT… (3 أحرف كحد أقصى)",
    "sequenceLabel": "الترتيب (sequence)",
    "selectableInWorkScheduleLabel": "قابل للتحديد في جدول العمل",
    "selectableWhenCreatingLeaveLabel": "قابل للتحديد عند إنشاء طلب إجازة",
    "allocationCountLabel": "عدد المخصصات",
    "groupLeaveDaysLabel": "أيام إجازة المجموعة",
    "maximumLeaveDaysLabel": "الحد الأقصى لأيام الإجازة",
    "leaveDaysTakenLabel": "أيام الإجازة المأخوذة",
    "remainingLeaveDaysLabel": "أيام الإجازة المتبقية",
    "isOvertimeHoursLabel": "هل هي ساعات عمل إضافي",
    "payRatePercentLabel": "معدل الأجر (%)",
    "payRateHint": "100% = أجر كامل، 0% = بلا أجر (يخزنه Odoo ككسر عشري)",
    "showHoursOnPayslipLabel": "إظهار الساعات في كشف الرواتب",
    "roundDaysLabel": "تقريب الأيام",
    "optionalSalaryGroupLabel": "مجموعة رواتب اختيارية",
    "externalExportCodeLabel": "رمز تصدير البيانات الخارجي",
    "manualExportCodeLabel": "الرمز المستخدم في التصدير اليدوي للبيانات",
    "timeTypeDescriptionHint": "وصف للحالات التي يُستخدم فيها نوع الوقت هذا",
    "leaveRequestApprovalLabel": "الموافقة على طلبات الإجازة",
    "allocationRequestLabel": "طلب التخصيص",
    "allowEmployeeRequestLabel": "السماح للموظفين بالطلب",
    "allocationApprovalLabel": "الموافقة على التخصيص",
    "allowNegativeBeyondAllocationLabel": "السماح بالسالب بما يتجاوز المخصص",
    "maxNegativeHoursLabel": "الحد الأقصى للسالب (ساعات)",
    "maxNegativeDaysLabel": "الحد الأقصى للسالب (أيام)",
    "calculateDaysByLabel": "حساب الأيام حسب",
    "includeHolidaysInDurationLabel": "تضمين العطل الرسمية في المدة",
    "hideOnDashboardLabel": "إخفاء على لوحة المعلومات",
    "requiresSupportingDocumentLabel": "يتطلب مستندًا داعمًا",
    "countedOnAccrualLabel": "يُحسب عند التراكم (accrual)",
    "allowOverlappingLeaveLabel": "السماح بطلبات إجازة متداخلة",
    "showLeaveOnCalendarLabel": "إظهار طلبات الإجازة على التقويم",
    "timeTypeDeleted": (p0) => `تم حذف (أرشفة) نوع الوقت ${p0}.`,
    "timeTypeStatus": "حالة نوع الوقت",
    "deleteTimeTypeNamed": (p0) => `حذف نوع الوقت ${p0}`,
    "noMatchingTimeTypes": "لا توجد أنواع وقت مطابقة لمعايير البحث.",
    "timeOffsSearchApiFailed": (p0, p1) => `ERP API أعاد HTTP ${p0} عند ${p1}/hrm/hr/time-offs/search`,
    "leaveEmployeeIdLabel": (p0) => `الموظف #${p0}`,
    "erpJavaNotRunningTimeOffsError": (p0, p1) => `${p0}. تحقق من أن ERP Java يعمل عند ${p1} — يتطلب endpoint قائمة الإجازات (/hrm/hr/time-offs/search) أحدث إصدار BE وإعادة تشغيل JVM.`,
    "leaveWorkEntryTypeLabel": (p0) => `النوع #${p0}`,
    "leaveMonthLabel": "شهر الإجازة",
    "hourlySpecificLabel": "بالساعة (محدد)",
    "morningLabel": "الصباح",
    "afternoonLabel": "بعد الظهر",
    "leaveRequestStatusLabel": "حالة طلب الإجازة",
    "leaveBalanceSummary": (p0, p1, p2, p3) => `رصيد ${p0}: المتبقي ${p1} أيام (تم تخصيص ${p2} · تم أخذ ${p3})`,
    "leaveTypeNotSelectedError": "لم يتم اختيار نوع الإجازة.",
    "leaveStartEndDateMissingError": "تاريخا بداية/نهاية الإجازة مفقودان.",
    "leaveEndDateFromStartError": "يجب أن يكون تاريخ الانتهاء في تاريخ البدء أو بعده.",
    "halfDayLeaveSingleDayError": "لا تنطبق إجازة نصف يوم إلا على يوم واحد — اختر يومًا واحدًا أو اتركه يومًا كاملًا.",
    "hourlyLeaveHoursPositiveError": "تتطلب الإجازة بالساعة عدد ساعات أكبر من 0.",
    "byHourLabel": "بالساعة",
    "twoStepApprovalManagerHrLabel": "موافقة من خطوتين: المدير + الموارد البشرية",
    "managerApprovalLabel": "موافقة المدير",
    "hrApprovalLabel": "موافقة الموارد البشرية",
    "noApprovalNeededLabel": "لا حاجة إلى موافقة",
    "approveLabel": "اعتماد",
    "approveLeaveRequestLeaveIdLabel": (p0, p1) => `${p0} طلب الإجازة ${p1}`,
    "returnLeaveRequestToPendingLeaveIdLabel": (p0) => `إعادة طلب الإجازة ${p0} إلى بانتظار الموافقة`,
    "rejectLeaveRequestLeaveIdLabel": (p0) => `رفض طلب الإجازة ${p0}`,
    "cancelLeaveRequestLeaveIdLabel": (p0) => `إلغاء طلب الإجازة ${p0}`,
    "editLeaveRequestLeaveIdLabel": (p0) => `تعديل طلب الإجازة ${p0}`,
    "deleteLeaveRequestLeaveIdLabel": (p0) => `حذف طلب الإجازة ${p0}`,
    "leaveRequestsTodayLabel": "طلبات اليوم",
    "approvedTodayLabel": "تم اعتمادها اليوم",
    "todayApprovedDaysLabel": (p0) => `${p0} أيام`,
    "createNewLeaveRequestLabel": "إنشاء طلب إجازة جديد",
    "editLeaveRequestLabel": "تعديل طلب الإجازة",
    "leaveTypeRequiredLabel": "نوع الإجازة *",
    "leaveTypeWetLabel": (p0) => `النوع #${p0}`,
    "reasonOptionalLabel": "السبب (اختياري)",
    "fromDateRequiredLabel": "من تاريخ *",
    "toDateRequiredLabel": "إلى تاريخ *",
    "leaveHoursRequiredLabel": "ساعات الإجازة *",
    "createLeaveRequestLabel": "إنشاء الطلب",
    "employeeNotSelectedError": "لم يتم اختيار الموظف.",
    "leaveDateRangeNotSelectedError": "لم يتم اختيار نطاق تواريخ الإجازة.",
    "leaveEndDateAfterStartError": "يجب أن يكون تاريخ الانتهاء في تاريخ البدء أو بعده.",
    "morningAfternoonSingleDayError": "لا ينطبق الصباح/بعد الظهر إلا على يوم واحد.",
    "leaveHoursPositiveError": "يجب أن تكون ساعات الإجازة أكبر من 0.",
    "leaveRequestSavedPendingMessage": "تم حفظ طلب الإجازة (يعود الطلب إلى بانتظار الموافقة).",
    "leaveRequestApprovedMessage": "تم اعتماد طلب الإجازة.",
    "leaveRequestRejectedMessage": "تم رفض طلب الإجازة.",
    "leaveRequestCancelledMessage": "تم إلغاء طلب الإجازة.",
    "leaveRequestReturnedToPendingMessage": "تمت إعادة الطلب إلى بانتظار الموافقة.",
    "createNewLeaveDayLabel": "إنشاء إجازة جديدة",
    "cancelRequestLabel": "إلغاء الطلب",
    "noDescriptionLabel": "لا يوجد وصف",
    "approvalTypeLabel": "نوع الموافقة",
    "leaveHoursLabel": "ساعات الإجازة",
    "computedDurationLabel": "المدة المحسوبة",
    "leaveDurationDaysHoursLabel": (p0, p1) => `${p0} أيام · ${p1}`,
    "cancelledLabel": "ملغي",
    "erpJavaNotRunningSearchError": (p0, p1) => `${p0}. تحقق من أن ERP Java يعمل عند ${p1} (تتطلب نقطة نهاية البحث إعادة تشغيل JVM بأحدث إصدار).`,
    "recordLeaveDaysLabel": (p0) => `${p0} أيام`,
    "recordWorkEntryTypeLabel": (p0) => `النوع #${p0}`,
    "approveRecordLeaveRequestLabel": (p0, p1) => `${p0} طلب الإجازة ${p1}`,
    "rejectRecordLeaveRequestLabel": (p0) => `رفض طلب الإجازة ${p0}`,
    "noLeaveRequestsMatchMessage": "لا توجد طلبات إجازة مطابقة لمعايير البحث.",
    "allocationStatusLabel": "حالة التخصيص",
    "allocationDaysValueLabel": (p0) => `${p0} أيام`,
    "allocationQuantityHoursLabel": "كمية التخصيص (ساعات)",
    "allocationQuantityDaysLabel": "كمية التخصيص (أيام)",
    "erpJavaNotRunningAllocationError": (p0, p1) => `${p0}. تحقق من أن ERP Java يعمل عند ${p1} (تتطلب نقطة نهاية التخصيص إعادة تشغيل JVM بأحدث إصدار).`,
    "allocationTypeNotSelectedError": "لم يتم اختيار نوع التخصيص.",
    "allocationEffectiveStartNotSelectedError": "لم يتم اختيار تاريخ بدء السريان.",
    "allocationEffectiveEndAfterStartError": "يجب أن يكون تاريخ انتهاء السريان في تاريخ بدء السريان أو بعده.",
    "allocationHoursPositiveError": "يجب أن تكون ساعات التخصيص أكبر من 0.",
    "allocationDaysPositiveError": "يجب أن تكون أيام التخصيص أكبر من 0.",
    "allocationSavedMessage": "تم حفظ تخصيص الإجازة.",
    "allocationRejectedMessage": "تم رفض التخصيص.",
    "allocationStep1ApprovedMessage": "تم اعتماد التخصيص (الخطوة 1).",
    "allocationApprovedMessage": "تم اعتماد التخصيص.",
    "approvalLabel": "اعتماد",
    "validationLabel": "التحقق",
    "createNewLeaveAllocationLabel": "إنشاء تخصيص إجازة جديد",
    "annualLeaveExamplePlaceholder": "مثال: إجازة سنوية (من 01/01/2026 إلى 31/12/2026)",
    "allocationApprovalTypeLabel": "نوع موافقة التخصيص",
    "departmentByIdLabel": (p0) => `القسم #${p0}`,
    "effectiveStartDateLabel": "تاريخ بدء السريان",
    "effectiveEndDateUnlimitedLabel": "تاريخ انتهاء السريان (فارغ = غير محدود)",
    "maxAllocatedQuantityLabel": "الكمية القصوى المخصصة",
    "usedLabel": "المستخدم",
    "savedAllocationQuantityLabel": "كمية التخصيص المحفوظة",
    "reasonLabel": "السبب",
    "employeeByIdLabel": (p0) => `الموظف #${p0}`,
    "erpJavaNotRunningAllocationSearchError": (p0, p1) => `${p0}. تحقق من أن ERP Java يعمل عند ${p1} (تتطلب نقطة نهاية بحث التخصيصات إعادة تشغيل JVM بأحدث إصدار).`,
    "unlimitedLabel": "غير محدود",
    "approveAllocationRecordLabel": (p0, p1) => `${p0} التخصيص ${p1}`,
    "rejectAllocationRecordLabel": (p0) => `رفض التخصيص ${p0}`,
    "noAllocationsMatchMessage": "لا توجد تخصيصات مطابقة لمعايير البحث.",
    "singleMaritalStatusLabel": "أعزب",
    "marriedMaritalStatusLabel": "متزوج",
    "divorcedMaritalStatusLabel": "مطلق",
    "widowedMaritalStatusLabel": "أرمل",
    "checkedInLabel": "تم تسجيل الحضور",
    "checkedOutLabel": "تم تسجيل الانصراف",
    "employeeFullNameRequiredError": "اسم الموظف الكامل مطلوب.",
    "invalidSalaryError": "الراتب غير صالح (يجب أن يكون رقمًا 0 أو أكثر).",
    "invalidHourlySalaryError": "الراتب بالساعة غير صالح (يجب أن يكون رقمًا 0 أو أكثر).",
    "createEmployeeFailedMessage": "فشل إنشاء موظف جديد",
    "employeeUpdatedMessage": (p0, p1) => `تم تحديث معلومات الموظف #${p0} (${p1}).`,
    "partnerByIdLabel": (p0) => `الشريك #${p0}`,
    "workPhoneLabel": "هاتف العمل",
    "jobByIdLabel": (p0) => `الوظيفة #${p0}`,
    "workLocationLabel": "مكان العمل (Work Location)",
    "hrResponsibleLabel": "مسؤول الموارد البشرية (HR Responsible)",
    "attendanceManagerLabel": "مدير الحضور (Attendance Manager)",
    "leaveManagerLabel": "مدير الإجازات (Leave Manager)",
    "workContactAddressLabel": "عنوان اتصال العمل",
    "salaryLabel": "الراتب",
    "hourlyWageLabel": "الراتب بالساعة (Hourly Wage)",
    "workStartDateLabel": "تاريخ بدء العمل",
    "contractStartDateLabel": "تاريخ بدء العقد",
    "contractEndDateOptionalLabel": "تاريخ انتهاء العقد (فارغ = غير محدد المدة)",
    "primarySalaryBankAccountLabel": "الحساب البنكي الرئيسي لصرف الراتب",
    "salaryStructureTypeLabel": "نوع هيكل الراتب",
    "attendanceBasedSalaryLabel": "حساب الراتب حسب الحضور (attendance-based)",
    "inContractLabel": "لديه عقد عمل (in contract)",
    "fullNameRequiredError": "الاسم الكامل مطلوب",
    "activeEmployeeLabel": "يعمل (active)",
    "dateOfBirthLabel": "تاريخ الميلاد",
    "maritalStatusLabel": "الحالة الاجتماعية",
    "numberOfChildrenLabel": "عدد الأطفال",
    "personalIdentificationNumberLabel": "رقم التعريف الشخصي (Identification)",
    "passportNumberLabel": "رقم جواز السفر (Passport)",
    "placeOfBirthLabel": "مكان الولادة",
    "countryCodeLabel2": "رمز الدولة (Country Code)",
    "drivingLicenseLabel": "رخصة القيادة (Driving License)",
    "certificateLabel": "شهادة / مؤهل (Certificate)",
    "emergencyPhoneLabel": "هاتف الطوارئ",
    "privateCountryLabel": "بلد الإقامة (Private Country)",
    "privateAddressStreetLabel": "العنوان الخاص — الشارع",
    "privateAddressCityLabel": "العنوان الخاص — المدينة",
    "privateAddressPostalCodeLabel": "العنوان الخاص — الرمز البريدي",
    "currentAttendanceStatusLabel": "حالة الحضور الحالية",
    "currentLeaveStatusLabel": "حالة الإجازة الحالية (Current Leave)",
    "latestCheckInLabel": "آخر تسجيل دخول",
    "latestCheckOutLabel": "آخر تسجيل خروج",
    "lastAttendanceWorkedHoursLabel": "ساعات العمل عند آخر حضور",
    "lastAttendanceWorkedHoursValue": (p0) => `${p0} ساعة`,
    "leaveAllocationRemainingLabel": "رصيد الإجازة المتبقي (Allocation Remaining)",
    "leaveAllocationsLabel": "مخصصات الإجازة (Allocations)",
    "totalHolidaysLabel": "إجمالي أيام العطل (Holidays)",
    "employeeWorkingLabel": "قيد العمل",
    "employeeSuspendedLabel": "موقوف",
    "employeeDeletedArchivedMessage": (p0) => `تم حذف (أرشفة) الموظف ${p0}.`,
    "departmentHashLabel": (p0) => `القسم #${p0}`,
    "employeeStatusLabel": "حالة الموظف",
    "deleteEmployeeLabel": (p0) => `حذف الموظف ${p0}`,
    "noEmployeesMatchSearchMessage": "لا يوجد موظفون يطابقون معايير البحث.",
    "salaryRuleGroupNameRequiredMessage": "اسم مجموعة قواعد الراتب مطلوب.",
    "salaryRuleGroupCodeRequiredMessage": "رمز مجموعة قواعد الراتب مطلوب.",
    "premiumAmountPercentNonNegativeMessage": "يجب أن يكون مبلغ/نسبة المكافأة رقمًا غير سالب.",
    "salaryRuleGroupSavedMessage": "تم حفظ مجموعة قواعد الراتب.",
    "noParentRootGroupLabel": "(لا يوجد — المجموعة الجذر)",
    "descriptionNoteLabel": "الوصف (note)",
    "notUsedOnTimelineLabel": "غير مستخدم في المخطط الزمني",
    "premiumPayValidGroupLabel": "Premium Pay (مجموعة المكافآت الصالحة)",
    "premiumAmountPerHourLabel": "مبلغ المكافأة / ساعة",
    "premiumAmountPerDayLabel": "مبلغ المكافأة / يوم",
    "hourlyRatePercentLabel": "% من الأجر بالساعة (Hourly Rate)",
    "salaryRuleGroupRuleCountLabel": "عدد القواعد في المجموعة",
    "salaryRuleCountReadOnlyLabel": "العدد من علاقة قواعد الراتب — للقراءة فقط",
    "subcategoryLabel": "فئة فرعية",
    "salaryRuleGroupDeletedArchivedMessage": (p0) => `تم حذف (أرشفة) مجموعة قواعد الراتب ${p0}.`,
    "salaryRuleGroupExamplePlaceholder": "مثال: BASIC، بدل…",
    "parentGroupHashLabel": (p0) => `المجموعة #${p0}`,
    "countryHashLabel": (p0) => `البلد #${p0}`,
    "salaryRuleGroupStatusLabel": "حالة مجموعة قواعد الراتب",
    "deleteSalaryRuleGroupLabel": (p0) => `حذف مجموعة قواعد الراتب ${p0}`,
    "noSalaryRuleGroupsMatchSearchMessage": "لا توجد مجموعات قواعد راتب تطابق معايير البحث.",
    "erpApiHttpErrorAtUrlMessage": (p0, p1, p2) => `أعادت واجهة ERP API خطأ HTTP ${p0} عند ${p1}. تحقق مما إذا كان ERP Java يعمل عند ${p2}.`,
    "executedQuantityInvalidMessage": (p0) => `كمية التنفيذ لـ “${p0}” غير صالحة.`,
    "executedQuantityExceedsRequestedMessage": (p0) => `يجب ألا تتجاوز كمية تنفيذ “${p0}” الكمية المطلوبة.`,
    "trackedProductEnterSerialLotMessage": (p0, p1, p2) => `المنتج “${p0}” يتتبع ${p1} — أدخل ${p2} لهذا السطر.`,
    "pickingConfirmedBackorderCreatedMessage": (p0) => `تم تأكيد المستند. تم إنشاء مستند backorder ${p0} للباقي.`,
    "pickingConfirmedMessage": "تم تأكيد المستند.",
    "pickingCancelledMessage": "تم إلغاء المستند.",
    "moveReservedQuantityLabel": (p0, p1, p2) => `${p0} محجوز ${p1}/${p2}`,
    "reservationCheckedStillShortMessage": (p0) => `تم التحقق من الحجز — ما زال المخزون غير كافٍ: ${p0}.`,
    "reservationCheckedFullyReservedMessage": "تم التحقق من الحجز — تم حجز المستند بالكامل.",
    "returnQuantityRangeMessage": (p0, p1) => `يجب أن تكون كمية إرجاع “${p0}” بين 0 و${p1}.`,
    "returnPickingNeedsLineMessage": "يحتاج مستند الإرجاع إلى سطر واحد على الأقل بكمية إرجاع أكبر من 0.",
    "returnPickingCreatedMessage": "تم إنشاء مستند الإرجاع.",
    "purchaseOrderLabel": "أمر الشراء",
    "salesOrderLabel": "أمر البيع",
    "openOrderDetailsLabel": (p0) => `فتح تفاصيل ${p0}`,
    "originalPickingReturnedLabel": "المستند الأصلي (المرتجع)",
    "originalPickingBackorderLabel": "المستند الأصلي (backorder)",
    "moveReservedLabel": (p0, p1, p2) => `${p0} (محجوز ${p1}/${p2})`,
    "enterLotNumberPlaceholder": "أدخل رقم الدفعة…",
    "pickingNoMoveLinesMessage": "لا يحتوي المستند على أي أسطر حركة بعد.",
    "deliveryDoneDefaultsToReservedMessage": "في مستندات التسليم، تكون الكمية المنفذة افتراضيًا مساوية للكمية المحجوزة في المستودع المصدر — ستؤدي زيادتها فوق الكمية المحجوزة إلى حظر ERP لأنها تتجاوز المخزون المتاح.",
    "pickingTypeLabel": "نوع المستند",
    "returnOfOriginalPickingLabel": "إرجاع المستند الأصلي",
    "regularOrBackorderPickingLabel": "مستند عادي / backorder",
    "returnPickingLabel": "مستند الإرجاع",
    "backorderPickingLabel": "مستند backorder",
    "checkReservationLabel": "التحقق من الحجز",
    "confirmReturnPickingAnywayLabel": "تأكيد مستند الإرجاع على أي حال",
    "createReturnPickingLabel": "إنشاء مستند إرجاع",
    "reservationCheckedOpenPickingsCountMessage": (p0) => `تم التحقق من الحجز لـ ${p0} مستند مفتوح.`,
    "reservationCheckedOpenPickingsMessage": "تم التحقق من الحجز للمستندات المفتوحة.",
    "pickingLineProductQuantityMessage": "يجب أن يحتوي كل سطر في المستند على منتج محدد وكمية أكبر من 0.",
    "selectSourceDestinationWarehousesMessage": "حدد المستودعين المصدر والوجهة لمستند التحويل الداخلي.",
    "sourceDestinationWarehousesDifferentMessage": "يجب أن يكون مستودعا المصدر والوجهة مختلفين.",
    "createInternalTransferPickingLabel": "إنشاء مستند تحويل داخلي",
    "createManualPickingNotViaOrderMessage": (p0) => `إنشاء ${p0} يدويًا (بدون أمر)`,
    "createManualPickingLabel": "إنشاء مستند يدويًا",
    "searchByPickingOrPartnerPlaceholder": (p0) => `البحث برقم المستند أو ${p0}`,
    "warehouseInExamplePlaceholder": "مثال: WH/IN/00001…، شركة ABC…",
    "warehouseOutExamplePlaceholder": "مثال: WH/OUT/00001…، عميل XYZ…",
    "expectedDateFromLabel": "من التاريخ المتوقع",
    "expectedDateToLabel": "إلى التاريخ المتوقع",
    "openOriginDetailsLabel": (p0) => `فتح تفاصيل ${p0}`,
    "pickingStatusLabel": (p0) => `حالة ${p0}`,
    "noPickingMatchesFilterMessage": (p0) => `لا يوجد ${p0} يطابق معايير التصفية.`,
    "createManualPickingWithLabelMessage": (p0) => `إنشاء ${p0} يدويًا`,
    "partnerOptionalLabel": (p0) => `${p0} (اختياري)`,
    "creatingLabel": "جارٍ الإنشاء…",
    "createPickingLabel": "إنشاء المستند",
    "selectEmployeeMessage": "يرجى اختيار موظف.",
    "payPeriodRequiredMessage": "يرجى إدخال فترة الراتب كاملة (من التاريخ – إلى التاريخ).",
    "payPeriodStartBeforeEndMessage": "يجب أن يكون تاريخ بدء فترة الراتب قبل تاريخ الانتهاء أو مساويًا له.",
    "inputLinesValidAmountMessage": "يجب أن تحتوي أسطر الإدخال على مبلغ صالح.",
    "inputLinePositiveIntegerIdMessage": "يجب أن يحتوي كل سطر إدخال على Input Type ID صحيح موجب.",
    "inputCodeLabel": "رمز الإدخال (Code)",
    "inputNameLabel": "اسم الإدخال",
    "reconciledPaymentWithPayslipMessage": (p0, p1) => `تمت مطابقة ${p0} من ${p1} مع كشف الراتب هذا.`,
    "erpApiPayslipReadRestartMessage": (p0) => `أعادت واجهة ERP API خطأ HTTP ${p0} (هل أُعيد تشغيل الخادم بعد إضافة واجهة قراءة كشوف الرواتب؟)`,
    "erpApiPayslipLifecycleRestartMessage": (p0) => `أعادت واجهة ERP API خطأ HTTP ${p0} (هل أُعيد تشغيل الخادم بعد إضافة واجهة دورة حياة كشوف الرواتب؟)`,
    "payslipOperationFailedMessage": "فشلت عملية كشف الراتب",
    "payslipTitleLabel": (p0, p1, p2) => `كشف الراتب - ${p0} - ${p1} - ${p2}`,
    "paidLabel": "مدفوع",
    "notPaidLabel": "غير مدفوع",
    "jobTitleLabel": "المسمى الوظيفي (Job)",
    "accountingDateLabel": "تاريخ القيد المحاسبي (Accounting Date)",
    "paidDateLabel": "تاريخ دفع الراتب (Paid Date)",
    "paymentStatusLabel2": "حالة الدفع",
    "salaryToPayLabel": "الراتب لا يزال مستحق الدفع",
    "salaryJournalLabel": "دفتر يومية الراتب (Journal)",
    "journalEntryLabel": "القيد المحاسبي (Journal Entry)",
    "salaryVersionLabel": "إصدار الراتب (Contract/Version)",
    "payRunLabel": "دفعة الراتب (Pay Run)",
    "currencyLabel": "العملة (Currency)",
    "totalWorkdaysLabel": "إجمالي أيام العمل",
    "totalWorkHoursLabel": "إجمالي ساعات العمل",
    "viewPayslipAttendanceLabel": "عرض حضور كشف الراتب هذا",
    "sumWorkedHoursLabel": (p0) => `· ${p0} ساعة`,
    "remainingSuffix": "، المتبقي",
    "cancelPayslipLabel": "إلغاء كشف الراتب",
    "deletePayslipLabel": "حذف كشف الراتب",
    "paidDateDiscardedMessage": "سيتم تجاهل تاريخ دفع الراتب.",
    "erpApiPayslipsSearchRestartMessage": (p0, p1) => `أعادت واجهة ERP API خطأ HTTP ${p0} عند ${p1}/hrm/hr/payslips/search (هل أُعيد تشغيل الخادم بعد إضافة واجهة قراءة كشوف الرواتب؟)`,
    "paidSalaryForPayslipsMessage": (p0) => `تم صرف الراتب لـ ${p0} من قسائم الرواتب.`,
    "selectPayslipLabel": "اختر قسيمة الراتب",
    "payslipRefLabel": (p0) => `قسيمة راتب #${p0}`,
    "noPayslipsMatchSearch": "لا توجد كشوف رواتب مطابقة لمعايير البحث.",
    "referenceLabel": "المرجع",
    "payingSalaryLabel": "جارٍ دفع الراتب…",
    "confirmSalaryPaymentLabel": "تأكيد دفع الراتب",
    "departmentNameRequired": "اسم القسم مطلوب.",
    "departmentSavedMessage": "تم حفظ القسم.",
    "rootDepartmentLabel": "(القسم الجذري)",
    "emptyParentDepartmentHint": "اتركه فارغًا كما في نموذج Odoo: قسم مشترك لجميع الشركات (يرجع نظام الخلفية إلى الشركة الأولى عند الإنشاء).",
    "employeeCountLabel": "عدد الموظفين",
    "employeeCountHint": "يُحسب من الموظفين الحاليين في القسم (زر الإحصائيات في نموذج Odoo) — للقراءة فقط",
    "membersLabel": "الأعضاء",
    "childDepartmentsLabel": "الأقسام الفرعية",
    "planCountLabel": "عدد الخطط",
    "departmentActivityPlansHint": "خطط النشاط المرتبطة بالقسم — للقراءة فقط",
    "departmentDeletedMessage": (p0) => `تم حذف (أرشفة) القسم ${p0}.`,
    "departmentNameExample": "مثال: الإدارة…",
    "parentDepartmentRefLabel": (p0) => `القسم #${p0}`,
    "managerEmployeeRefLabel": (p0) => `الموظف #${p0}`,
    "departmentCompanyRefLabel": (p0) => `الشركة #${p0}`,
    "departmentStatusLabel": "حالة القسم",
    "deleteDepartmentLabel": (p0) => `حذف القسم ${p0}`,
    "noDepartmentsMatchSearch": "لا توجد أقسام مطابقة لمعايير البحث.",
    "salaryRuleNameRequired": "اسم قاعدة الراتب مطلوب.",
    "salaryRuleCodeRequired": "رمز قاعدة الراتب مطلوب.",
    "salaryRuleStructureNotLoadedMessage": "تعذّر تحميل البنية/الفئة/الوسم الحالية للقاعدة من ERP — أعد تحميل الصفحة قبل الحفظ.",
    "salaryRuleStructureRequired": "يجب أن تنتمي قاعدة الراتب إلى بنية راتب واحدة على الأقل.",
    "pythonConditionRequired": "شرط Python مطلوب عندما يعتمد الشرط على تعبير Python.",
    "percentageBaseRequired": "أساس النسبة المئوية مطلوب عند الحساب بالنسبة المئوية.",
    "salaryPercentageMustBeNumber": "يجب أن تكون نسبة الراتب رقمًا.",
    "fixedAmountMustBeNumber": "يجب أن يكون المبلغ الثابت رقمًا.",
    "payrollPythonCodeRequired": "رمز Python لحساب الراتب مطلوب عند الحساب برمز Python.",
    "quantityRequiredForComputation": "الكمية مطلوبة لطريقة الحساب هذه.",
    "inputSectionRequired": "قسم الإدخال مطلوب لقواعد الإدخال هذه.",
    "salaryRuleSavedMessage": "تم حفظ قاعدة الراتب.",
    "basedOnConditionLabel": "يعتمد على (الشرط)",
    "computationMethodLabel": "طريقة الحساب",
    "partnerCompanyPayableLabel": "الشريك (المبلغ المستحق على الشركة)",
    "salaryRuleSectionLabel": "القسم",
    "noInputSectionsHint": "لا توجد أقسام إدخال في النظام — يمكنك الحفظ مع ترك القسم فارغًا.",
    "defaultSelectionLabel": "الاختيار الافتراضي",
    "computedFieldReadonlyHint": "حقل يحسبه النظام (input_used_in_definition) — للقراءة فقط",
    "showOnPayslipLabel": "يُعرض في قسيمة الراتب",
    "showInPdfAdditionalInfoLabel": "يُعرض في قسم المعلومات الإضافية في PDF",
    "titleOnlyLabel": "العنوان فقط",
    "boldLabel": "عريض",
    "italicLabel": "مائل",
    "underlineLabel": "تسطير",
    "indentedLabel": "بمسافة بادئة",
    "spaceAboveLabel": "مسافة أعلاه",
    "hideAmountLabel": "إخفاء المبلغ",
    "debitAccountLabel": "حساب المدين",
    "noneLabel": "(لا شيء)",
    "creditAccountLabel": "حساب الدائن",
    "debitLineVatTagLabel": "وسم ضريبة القيمة المضافة لسطر المدين",
    "creditLineVatTagLabel": "وسم ضريبة القيمة المضافة لسطر الدائن",
    "splitOnNamesLabel": "التقسيم حسب الأسماء",
    "excludedFromNetLabel": "مستبعد من الصافي",
    "employeeOnJournalLineLabel": "وضع الموظف في سطر القيد",
    "analyticAllocationPageHint": "يُدار بواسطة النظام وفق تكوين التوزيع التحليلي — هذه الصفحة للعرض فقط للمطابقة، وتظل دون تغيير عند الحفظ",
    "salaryCategoriesLabel": "فئات الراتب",
    "employerCostLabel": "يُحسب ضمن تكلفة صاحب العمل",
    "analyticAllocationDialogHint": "يُدار بواسطة النظام وفق تكوين التوزيع التحليلي — هذا الحوار للعرض فقط للمطابقة، ويظل دون تغيير عند الحفظ",
    "addNewSalaryRuleLabel": "إضافة قاعدة راتب جديدة",
    "attachDetachStructureHint": "إرفاق/فصل البنى باستخدام جدول القواعد في صفحة بنية الراتب",
    "salaryRuleDeletedMessage": (p0) => `تم حذف (أرشفة) قاعدة الراتب ${p0}.`,
    "salaryRuleNameExample": "مثال: BASIC, صافي الراتب…",
    "salaryStructureRefLabel": (p0) => `البنية #${p0}`,
    "salaryCategoryRefLabel": (p0) => `الفئة #${p0}`,
    "partnerRefLabel": (p0) => `الشريك #${p0}`,
    "countryRefLabel": (p0) => `الدولة #${p0}`,
    "salaryRuleStatusLabel": "حالة قاعدة الراتب",
    "deleteSalaryRuleLabel": (p0) => `حذف قاعدة الراتب ${p0}`,
    "noSalaryRulesMatchSearch": "لا توجد قواعد راتب مطابقة لمعايير البحث.",
    "openCreateProductFormLabel": "فتح نموذج إنشاء منتج جديد",
    "productNameRequired": "اسم المنتج مطلوب.",
    "invalidSalePriceMessage": "سعر البيع غير صالح (يجب أن يكون رقمًا أكبر من أو يساوي 0).",
    "invalidCostPriceMessage": "سعر التكلفة غير صالح (يجب أن يكون رقمًا أكبر من أو يساوي 0).",
    "createProductLabel": (p0) => `إنشاء المنتج ${p0}`,
    "productSavedMessage": "تم حفظ المنتج.",
    "taxRefLabel": (p0) => `الضريبة #${p0}`,
    "barcodeLabel": "الباركود",
    "displayedFromDataHint": "يُعرض من البيانات — غير قابل للتعديل عبر واجهة API هذه",
    "uomRefLabel": (p0) => `الوحدة #${p0}`,
    "costPriceLabel": "سعر التكلفة",
    "canBeSoldLabel": "يمكن بيعه",
    "canBePurchasedLabel": "يمكن شراؤه",
    "notTrackedLabel": "غير متعقب",
    "byLotLabel": "حسب الدفعة",
    "bySerialNumberLabel": "حسب الرقم التسلسلي",
    "lotValuationLabel": "تقييم الدفعة",
    "forecastQuantityLabel": "الكمية المتوقعة",
    "incomingLabel": "وارد",
    "outgoingLabel": "صادر",
    "productDetailsLabel": "تفاصيل المنتج",
    "inventoryLabel": "المخزون",
    "switchTabLabel": (p0) => `التبديل إلى علامة التبويب ${p0}`,
    "openProductListLabel": "فتح قائمة المنتجات",
    "searchForKeywordLabel": (p0) => `بحث عن “${p0}”`,
    "productDeletedMessage": (p0) => `تم حذف (أرشفة) المنتج ${p0}.`,
    "archiveProductLabel": (p0) => `أرشفة المنتج ${p0}`,
    "showArchivedProductsLabel": "إظهار المنتجات المؤرشفة أيضًا",
    "hideArchivedProductsLabel": "إخفاء المنتجات المؤرشفة",
    "productCategoryRefLabel": (p0) => `الفئة #${p0}`,
    "productStatusLabel": "حالة المنتج",
    "deleteProductLabel": (p0) => `حذف المنتج ${p0}`,
    "noProductsMatchSearch": "لا توجد منتجات مطابقة لمعايير البحث.",
    "fromDateBeforeToDateMessage": "يجب أن يكون تاريخ البدء قبل تاريخ الانتهاء أو مساويًا له.",
    "erpGeneralLedgerHttpErrorMessage": (p0, p1) => `أعادت واجهة ERP رمز HTTP ${p0} عند ${p1}/acc/general-ledger`,
    "generalLedgerLabel": "دفتر الأستاذ العام",
    "openingBalanceLabel": "الرصيد الافتتاحي",
    "noJournalEntriesInPeriod": "لا توجد قيود في الفترة المحددة.",
    "generalLedgerTotalLabel": "إجمالي دفتر الأستاذ العام",
    "journalNameRequired": "اسم اليومية مطلوب.",
    "journalCodeRequired": "رمز اليومية مطلوب.",
    "invalidSequenceNumberMessage": "رقم التسلسل غير صالح (يجب أن يكون عددًا صحيحًا أكبر من أو يساوي 0).",
    "journalSavedMessage": "تم حفظ اليومية.",
    "noDefaultAccountLabel": "(لم يتم تعيين حساب افتراضي)",
    "separateRefundSequenceLabel": "تسلسل منفصل لعمليات الاسترداد",
    "separatePaymentSequenceLabel": "تسلسل منفصل للمدفوعات",
    "journalDeletedMessage": (p0) => `تم حذف (أرشفة) اليومية ${p0}.`,
    "journalNameExample": "مثال: BNK1, البنك…",
    "journalAccountRefLabel": (p0) => `الحساب #${p0}`,
    "journalStatusLabel": "حالة اليومية",
    "deleteJournalLabel": (p0) => `حذف اليومية ${p0}`,
    "noJournalsMatchSearch": "لا توجد يوميات مطابقة لمعايير البحث.",
    "accountCodeRequired": "رمز الحساب مطلوب.",
    "accountNameRequired": "اسم الحساب مطلوب.",
    "accountSavedMessage": "تم حفظ الحساب.",
    "allowReconcileLabel": "السماح بالمطابقة",
    "deferredAccountLabel": "حساب مؤجل",
    "deletedAccountArchivedMsg": (p0) => `تم حذف (أرشفة) الحساب ${p0}.`,
    "accountCodeExample": "مثال: 111، نقد…",
    "accountStatusLabel": "حالة الحساب",
    "deleteAccountLabel": (p0) => `حذف الحساب ${p0}`,
    "noAccountsMatchSearch": "لا توجد حسابات مطابقة لمعايير البحث.",
    "taxNameRequired": "اسم الضريبة مطلوب.",
    "taxValueInvalid": "قيمة ضريبة غير صالحة (يجب أن تكون رقمًا).",
    "taxSaved": "تم حفظ الضريبة.",
    "taxGroupLabel": (p0) => `مجموعة الضرائب #${p0}`,
    "taxValueLabel": "قيمة الضريبة",
    "taxPercentHint": "كنسبة % مع نوع النسبة المئوية؛ فارغ = 0",
    "taxGroupByIdLabel": (p0) => `مجموعة الضرائب #${p0}`,
    "notSetKeepAllocationHint": "(غير مضبوط — الاحتفاظ بأسطر التخصيص الحالية عند التعديل)",
    "priceIncludesTaxLabel": "السعر شامل الضريبة",
    "deletedTaxArchivedMsg": (p0) => `تم حذف (أرشفة) الضريبة ${p0}.`,
    "taxGroupRefLabel": (p0) => `مجموعة الضرائب #${p0}`,
    "taxStatusLabel": "حالة الضريبة",
    "deleteTaxLabel": (p0) => `حذف الضريبة ${p0}`,
    "noTaxesMatchSearch": "لا توجد ضرائب مطابقة لمعايير البحث.",
    "currencyCodeRequired": "رمز العملة مطلوب.",
    "currencyCodeMaxLength": "رمز العملة بحد أقصى 3 أحرف (رمز ISO 4217).",
    "currencySymbolRequired": "رمز العملة الرمزي مطلوب.",
    "roundingInvalid": "تقريب غير صالح (يجب أن يكون رقمًا أكبر من 0).",
    "numericIsoCodeInvalid": "رمز ISO الرقمي غير صالح (يجب أن يكون عددًا صحيحًا).",
    "currencySaved": "تم حفظ العملة.",
    "currencyCodeIsoLabel": "رمز العملة (ISO)",
    "currencyCodeMaxHint": "بحد أقصى 3 أحرف، مثال VND، USD",
    "roundingLabel": "التقريب",
    "roundingEmptyDefaultHint": "اتركه فارغًا = 0.01",
    "autoCalculatedFromRounding": "محسوب تلقائيًا من التقريب",
    "currencyUnitTextLabel": "وحدة العملة (نص)",
    "minorCurrencyUnitLabel": "وحدة العملة الفرعية (سنتات)",
    "numericIsoCodeLabel": "رمز ISO الرقمي",
    "beforeAmountLabel": "قبل المبلغ",
    "afterAmountLabel": "بعد المبلغ",
    "deletedCurrencyArchivedMsg": (p0) => `تم حذف (أرشفة) العملة ${p0}.`,
    "currencyStatusLabel": "حالة العملة",
    "deleteCurrencyLabel": (p0) => `حذف العملة ${p0}`,
    "noCurrenciesMatchSearch": "لا توجد عملات مطابقة لمعايير البحث.",
    "jobPositionNameRequired": "اسم المنصب الوظيفي مطلوب.",
    "companyRequired": "الشركة مطلوبة.",
    "hiringTargetNonNegative": "يجب أن يكون هدف التوظيف عددًا غير سالب.",
    "jobPositionSaved": "تم حفظ المنصب الوظيفي.",
    "jobPositionExample": "مثال: مدير المبيعات",
    "recruiterLabel": "مسؤول التوظيف",
    "hiringTargetEmployeesLabel": "هدف التوظيف (الموظفون)",
    "jobDescriptionLabel": "الوصف الوظيفي",
    "keepRawHtmlHint": "الاحتفاظ بـ HTML الخام كما في بيانات Odoo (لا يوجد محرر نصوص منسق بعد)",
    "requirementsLabel": "المتطلبات",
    "currentEmployeesCountHint": "عدد الموظفين الحاليين حسب المنصب — للقراءة فقط",
    "expectedTotalLabel": "المجموع المتوقع",
    "expectedTotalFormulaHint": "الحالي + هدف التوظيف كما في حساب Odoo — للقراءة فقط",
    "companyCountryCodeLabel": "رمز دولة الشركة",
    "employeesInPositionLabel": "الموظفون في هذا المنصب",
    "expectedSkillsLabel": "المهارات المتوقعة",
    "jobSkillLinesReadOnlyHint": "أسطر hr.job.skill — للقراءة فقط (لا يمكن تعديل أسطر المهارات في هذه الصفحة بعد)",
    "deletedJobPositionArchivedMsg": (p0) => `تم حذف (أرشفة) المنصب الوظيفي ${p0}.`,
    "departmentRefLabel": (p0) => `القسم #${p0}`,
    "employeeTypeRefLabel": (p0) => `نوع الموظف #${p0}`,
    "jobPositionStatusLabel": "حالة المنصب الوظيفي",
    "deleteJobPositionLabel": (p0) => `حذف المنصب الوظيفي ${p0}`,
    "noJobPositionsMatchSearch": "لا توجد مناصب وظيفية مطابقة لمعايير البحث.",
    "nothingToPayLabel": "لا شيء للدفع",
    "awaitingBillLabel": "بانتظار الفاتورة",
    "fullyPaidLabel": "مدفوع بالكامل",
    "goodsNotReceivedLabel": "لم يتم استلام البضائع",
    "partiallyReceivedLabel": "تم الاستلام جزئيًا",
    "fullyReceivedLabel": "تم الاستلام بالكامل",
    "approvalDateLabel": "تاريخ الموافقة",
    "receiptStatusLabel": "حالة الاستلام",
    "requestForQuotationRefLabel": (p0) => `طلب عرض السعر #${p0}`,
    "sendRfqLabel": "إرسال طلب عرض السعر",
    "rfqSentToVendorMsg": "تم إرسال طلب عرض السعر إلى المورد.",
    "requestApprovalLabel": "طلب الموافقة",
    "purchaseApprovalRequestedMsg": "تم إرسال طلب الموافقة على أمر الشراء.",
    "approveOrderLabel": "الموافقة على الأمر",
    "purchaseOrderApprovedConfirmedMsg": "تمت الموافقة على أمر الشراء وتأكيده.",
    "purchaseOrderConfirmedMsg": "تم تأكيد أمر الشراء.",
    "cannotCreatePurchaseBillMsg": "لا يمكن إنشاء فاتورة شراء بعد: جميع الأسطر مطابقة بالفعل للرصيد وفق طريقة فوترة المنتج (حسب الكمية المطلوبة أو المستلمة) — الفرق المتبقي مقابل إجمالي الكمية المطلوبة فقط",
    "createPurchaseBillForDifference": "إنشاء فاتورة شراء / مستند عكسي لفرق الأمر–الفاتورة",
    "cancelRfqLabel": "إلغاء طلب عرض السعر",
    "backToRfqHint": "العودة إلى طلب عرض السعر: عدّل الكمية وفق فاتورة الشراء ثم أكّد مرة أخرى (زيادة: يُنشئ إيصال استلام للإضافة؛ نقصان دون المستلم: يُنشئ إرجاعًا للفائض)",
    "backToRfqMsg": "تمت إعادة الأمر إلى طلب عرض السعر — عدّل كميات الأسطر (زيادة أو نقصان) ثم انقر تأكيد لإنشاء إيصال استلام للإضافة أو إرجاع للفائض المستلم.",
    "resetToDraftLabel": "إعادة تعيين إلى مسودة",
    "rfqResetToDraftMsg": "تمت إعادة طلب عرض السعر إلى مسودة.",
    "confirmDeleteRfqPermanently": (p0) => `هل أنت متأكد من حذف ${p0} نهائيًا؟ لا يمكن التراجع عن هذا الإجراء.`,
    "confirmCancelRfq": (p0) => `هل أنت متأكد من إلغاء ${p0}؟ يمكن إعادة الأمر الملغي إلى مسودة أو حذفه نهائيًا.`,
    "rfqCancelledMsg": "تم إلغاء طلب عرض السعر.",
    "deletedCancelledRfqMsg": (p0) => `تم حذف طلب عرض السعر الملغي ${p0}.`,
    "draftRfqLabel": "مسودة (RFQ)",
    "deleteRfqByNameLabel": (p0) => `حذف طلب عرض السعر ${p0}`,
    "noRfqsMatchFilter": "لا توجد طلبات عروض سعر مطابقة لمعايير التصفية.",
    "hoursMinutesDuration": (p0, p1) => `${p0} ساعة ${p1} دقيقة`,
    "hoursDuration": (p0) => `${p0} ساعة`,
    "minutesDuration": (p0) => `${p0} دقيقة`,
    "sundayLabel": "الأحد",
    "mondayLabel": "الاثنين",
    "tuesdayLabel": "الثلاثاء",
    "wednesdayLabel": "الأربعاء",
    "thursdayLabel": "الخميس",
    "fridayLabel": "الجمعة",
    "saturdayLabel": "السبت",
    "httpErrorAtUrl": (p0, p1) => `HTTP ${p0} عند ${p1}`,
    "hrLeaveApproverLabel": "الموارد البشرية المسؤولة عن الموافقة على الإجازات",
    "managerLeaveApproverLabel": "المدير يوافق على الإجازات",
    "hrAndManagerTwoLevelApproval": "الموارد البشرية والمدير يوافقان معًا (مستويان)",
    "leaveDaysLabel": (p0) => `${p0} يوم`,
    "remainingLeaveDaysLabel2": (p0) => `${p0} يوم`,
    "warehouseReceiptLowerLabel": "إيصال استلام المستودع",
    "deliveryLabel": "التسليم",
    "deliverySlipLabel": "إيصال التسليم",
    "internalTransferLabel": "تحويل داخلي بين المستودعات",
    "warehouseFlowLabel": "تدفق المستودع",
    "internalTransferSlipLabel": "إيصال تحويل داخلي",
    "keepPartialLabel": "الاحتفاظ بجزء",
    "alwaysPresentLabel": "موجود دائمًا",
    "inputValueLabel": "قيمة الإدخال",
    "domainLabel2": "المجال",
    "pythonExpressionLabel": "تعبير Python",
    "pythonCodeLabel2": "كود Python",
    "alwaysVisibleLabel": "مرئي دائمًا",
    "neverVisibleLabel": "غير مرئي أبدًا",
    "ifResultNotZeroLabel": "إذا لم تكن النتيجة صفرًا",
    "availableVariablesHint": "المتغيرات المتاحة: payslip, employee, version, company, result_rules, categories, worked_days, inputs.",
    "conditionAndPayrollOutputHint": "مخرجات الشرط: result (منطقي). مخرجات الراتب: result (المبلغ الأساسي)، result_rate (الافتراضي 100.0)،",
    "payrollOutputFormulaHint": "result_qty (الافتراضي 1)، result_name؛ المجموع = result * result_rate / 100 * result_qty.",
    "accountDetailsTitle": "تفاصيل الحساب",
    "payrollStructureDetailsTitle": "تفاصيل هيكل الراتب",
    "categoryDetailsTitle": "تفاصيل الفئة",
    "workingScheduleDetailsTitle": "تفاصيل جدول العمل",
    "employeeTypeDetailsTitle": "تفاصيل نوع الموظف",
    "workEntryTypeDetailsTitle": "تفاصيل نوع الوقت",
    "leaveDetailsTitle": "تفاصيل الإجازة",
    "allocationDetailsTitle": "تفاصيل التخصيص",
    "employeeDetailsTitle": "تفاصيل الموظف",
    "salaryRuleGroupDetailsTitle": "تفاصيل مجموعة قواعد الراتب",
    "departmentDetailsTitle": "تفاصيل القسم",
    "salaryRuleDetailsTitle": "تفاصيل قاعدة الراتب",
    "editSalaryRuleTitle": "تعديل قاعدة الراتب",
    "journalDetailsTitle": "تفاصيل دفتر اليومية",
    "taxDetailsTitle": "تفاصيل الضريبة",
    "currencyDetailsTitle": "تفاصيل العملة",
    "jobPositionDetailsTitle": "تفاصيل المنصب الوظيفي",
    "newPayrollStructureNote": (p0) => `سيتم إنشاء هيكل الراتب الجديد عبر POST ${p0}/api/config/payroll-structures. الاسم ونوع الهيكل ودفتر يومية الراتب مطلوبة.`,
    "newProductCategoryNote": (p0) => `سيتم إنشاء الفئة الجديدة عبر POST ${p0}/api/config/product-categories. اسم الفئة فقط مطلوب.`,
    "newWorkingScheduleNote": (p0) => `سيتم إنشاء جدول العمل الجديد عبر POST ${p0}/api/config/resource-calendars. اسم الجدول فقط مطلوب؛ أدخل سطور الوقت في علامة تبويب ساعات العمل.`,
    "newWorkEntryTypeNote": (p0) => `سيتم إنشاء نوع الوقت الجديد عبر POST ${p0}/api/config/work-entry-types. الاسم والرمز مطلوبان؛ يُستخدم الرمز كمرجع في قواعد الراتب.`,
    "newEmployeeNote": (p0) => `سيتم إنشاء الموظف الجديد عبر POST ${p0}/api/config/employees. الاسم الكامل فقط مطلوب.`,
    "newProductNote": (p0) => `سيتم إنشاء المنتج الجديد عبر POST ${p0}/api/config/products (قالب المنتج والمتغير المقابل). اسم المنتج فقط مطلوب.`,
    "newJournalNote": (p0) => `سيتم إنشاء دفتر اليومية الجديد عبر POST ${p0}/api/config/journals. اسم دفتر اليومية ورمزه مطلوبان؛ يجب ألا يطابق الرمز دفتر يومية آخر.`,
    "newAccountNote": (p0) => `سيتم إنشاء الحساب الجديد عبر POST ${p0}/api/config/accounts. رمز الحساب واسمه مطلوبان؛ يجب ألا يطابق الرمز حسابًا آخر.`,
    "newTaxNote": (p0) => `سيتم إنشاء الضريبة الجديدة عبر POST ${p0}/api/config/taxes. اسم الضريبة فقط مطلوب.`,
    "newCurrencyNote": (p0) => `سيتم إنشاء العملة الجديدة عبر POST ${p0}/api/config/currencies. الرمز (ISO، 3 أحرف كحد أقصى) والرمز مطلوبان؛ تُحسب الكسور العشرية تلقائيًا من التقريب.`,
    "deleteJournalEntryPrefix": "هل أنت متأكد من حذف القيد المحاسبي الملغي",
    "deletePayrollStructurePrefix": "هل أنت متأكد من حذف هيكل الراتب",
    "deleteWorkingSchedulePrefix": "هل أنت متأكد من حذف جدول العمل",
    "deleteWorkEntryTypePrefix": "هل أنت متأكد من حذف نوع الوقت",
    "deleteLeaveRequestPrefix": "هل أنت متأكد من حذف طلب الإجازة",
    "deleteAllocationPrefix": "هل أنت متأكد من حذف تخصيص الإجازة",
    "deleteEmployeePrefix": "هل أنت متأكد من حذف الموظف",
    "deleteSalaryRuleGroupPrefix": "هل أنت متأكد من حذف مجموعة قواعد الراتب",
    "deleteDepartmentPrefix": "هل أنت متأكد من حذف القسم",
    "deleteSalaryRulePrefix": "هل أنت متأكد من حذف قاعدة الراتب",
    "deleteProductPrefix": "هل أنت متأكد من حذف المنتج",
    "deleteJournalPrefix": "هل أنت متأكد من حذف دفتر اليومية",
    "deleteAccountPrefix": "هل أنت متأكد من حذف الحساب",
    "deleteTaxPrefix": "هل أنت متأكد من حذف الضريبة",
    "deleteCurrencyPrefix": "هل أنت متأكد من حذف العملة",
    "deleteJobPositionPrefix": "هل أنت متأكد من حذف المنصب الوظيفي",
    "deleteRfqCancelledPrefix": "هل أنت متأكد من حذف طلب عرض الأسعار الملغي",
    "cancelJournalEntryPrefix": "هل أنت متأكد من إلغاء القيد المحاسبي",
    "resetJournalEntryPrefix": "هل أنت متأكد من إعادة القيد المحاسبي",
    "resetJournalEntrySuffix": "إلى المسودة؟",
    "archivePayrollStructureNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/payroll-structures/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveWorkingScheduleNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/resource-calendars/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveWorkEntryTypeNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/work-entry-types/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveEmployeeNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/employees/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveSalaryRuleGroupNote": "لا يحذف ERP مجموعات قواعد الراتب نهائيًا: سيتم أرشفة المجموعة (active = false) عبر POST /api/config/salary-rule-categories/{id}/archive ولن تظهر بعد في القائمة الافتراضية.",
    "archiveDepartmentNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/departments/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveSalaryRuleNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/salary-rules/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveProductNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/products/{id}/archive ولن يظهر بعد في القائمة الافتراضية. سيتم أيضًا أرشفة قالب المنتج المرتبط.",
    "archiveJournalNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/journals/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveAccountNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/accounts/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveTaxNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/taxes/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveCurrencyNote": "لا يحذف ERP هذا السجل نهائيًا: سيتم أرشفته (active = false) عبر POST /api/config/currencies/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "archiveJobPositionNote": "لا يحذف ERP المناصب الوظيفية نهائيًا: سيتم أرشفة المنصب (active = false) عبر POST /api/config/jobs/{id}/archive ولن يظهر بعد في القائمة الافتراضية.",
    "accountSystemHeading": "نظام الحسابات",
    "taxSystemHeading": "نظام الضرائب",
    "currencySystemHeading": "نظام العملات",
    "rfqHeading": "طلب عرض الأسعار",
    "previousPeriodParen": (p0) => `الفترة السابقة (${p0})`,
    "thisQuotationName": "عرض الأسعار هذا",
    "thisRfqName": "طلب عرض الأسعار هذا",
    "quotationDeleteDraftCancelledOnlyNote": "لا يمكن حذف عروض الأسعار في المسودة أو الملغاة إلا (DELETE /acc/sale-orders/{id})؛ يمنع BE حذف عروض الأسعار التي لها مستندات تسليم.",
    "rfqDeleteCancelledOnlyNote": "لا يمكن حذف طلبات عروض الأسعار في حالة الملغاة إلا (DELETE /acc/purchase-orders/{id})؛ يمنع BE حذف الطلبات التي لا تزال لها مستندات استلام.",
    "journalEntryDeleteListNote": "لا يمكن حذف القيود المحاسبية في حالة الملغاة إلا (DELETE /acc/journal-entries/{id})؛ يجب إلغاء قيد المسودة أولاً في صفحة التفاصيل.",
    "journalLinesSaveNote": "انقر على حفظ السطر (القرص المرن) أو ترحيل ليقوم النظام بإعادة حساب الضريبة والإجماليات وسطور المستحقات/الالتزامات وتقييم المخزون (COGS/152) من السطور أعلاه. ضريبة السطور القائمة مقفلة (لا يمكن تعديلها/إزالتها)، ولا يمكن إضافة سطور منتجات جديدة إلى فاتورة بها سطور — لإضافة منتج جديد، أضِفه إلى الأمر الأصلي (إعادة إلى عرض السعر ← إضافة سطر ← تأكيد مرة أخرى) أو أنشئ فاتورة جديدة من الأمر. تتغير كميات المخزون الفعلية فقط عبر مستندات إدخال/صرف المستودع.",
    "journalCreateSaveFirstNote": "انقر على حفظ (أيقونة القرص المرن في الرأس) لحفظ القيد في المسودة أولاً؛ بعد الحفظ يظهر زر الترحيل (أيقونة القفل) لترحيله (يُمنح رقم المستند عند الترحيل).",
    "reconciledPaymentEntryEditNote": "قيد الدفع المُطابَق: تغيير حساب أو مبلغ أو تاريخ سطر مُطابَق ثم الحفظ يزيل المطابقة مع الفاتورة المرتبطة (تعود الفاتورة إلى غير مدفوعة أو جزئية)؛ تعديل الوصف أو الشريك أو تاريخ الاستحقاق فقط يحافظ على المطابقة.",
    "draftInvoiceLinesEditNote": "فاتورة/فاتورة/مستند إرجاع في المسودة: عدّل سطور المنتجات في علامة تبويب تفاصيل الفاتورة ثم انقر على حفظ السطر (القرص المرن) أو ترحيل لإعادة حساب الضريبة/الإجماليات/المستحقات. إذا تجاوزت الكميات إجمالي كمية عائلة الأمر المطلوبة، افتح الأمر الأصلي من سطر التحذير، أعده إلى عرض السعر، صحح الكميات ثم أكّد مرة أخرى (ينشئ مستندات تسليم/استلام إضافية للزيادة). إعادة مستند مُرحَّل إلى المسودة تزيل مطابقاته مع مستندات الدفع ذات الصلة (تبقى مستندات الدفع).",
    "journalResetToDraftNote": "بعد الإعادة إلى المسودة يمكن تعديل القيد؛ للحذف يجب إلغاؤه أولاً. يُحتفظ برقم المستند الممنوح ويُعاد استخدامه عند الترحيل التالي إذا سمح BE بذلك.",
    "postedInvoiceResetToDraftNote": "للفواتير/الفواتير/مستندات الإرجاع المُرحَّلة فقط: تُزال المطابقات مع مستندات الدفع ذات الصلة عند الإعادة إلى المسودة (تبقى مستندات الدفع، وتظهر كمُزال مطابقتها في صفحة مستندات الدفع). بعد إعادة الترحيل، استخدم زر المطابقة للمطابقة مع الدفع القديم إذا كان مناسبًا، أو أنشئ مستند دفع جديدًا.",
    "journalCancelNote": "بعد الإلغاء، ينتقل القيد إلى ملغي ويظهر زر الحذف لحذفه نهائيًا؛ لا يزال بإمكانك إعادته إلى المسودة بزر الإعادة إلى المسودة إذا أردت متابعة التعديل.",
    "journalDeleteNote": "يحذف هذا الإجراء القيد الملغي نهائيًا عبر DELETE /acc/journal-entries/{id} ولا يمكن التراجع عنه.",
    "allocatedAmountLabel": (p0) => `المبلغ المخصص (${p0})`,
    "noJournalEntryYetNote": "لا يوجد قيد بعد — سيتم إنشاء قيد الدفع عند ترحيل المستند.",
    "unreconciledPaymentAlert": (p0, p1) => `هذا المستند لم يعد يُطابَق مع ${p0} ذي الصلة (المبلغ المطابَق حاليًا: ${p1}). إذا لم تعد بحاجة إليه، يمكنك حذفه نهائيًا بزر سلة المهملات في الرأس — سيتم حذف قيد الدفع المرفق وروابط الفواتير ذات الصلة معه.`,
    "partlyReconciledPaymentAlert": (p0, p1, p2) => `هذا المستند طابَق ${p0} فقط من ${p1} — لا يزال ${p2} غير مُطابَق ويمكن تطبيقه على فواتير نفس العميل في كتلة «الرصيد الدائن غير المخصص» في صفحة الفواتير أو عبر شاشة المطابقة.`,
    "cancelledDocumentCannotPost": "لا يمكن ترحيل مستند ملغي بعد الآن.",
    "deletePaymentDocSideEffects": "سيتم حذف قيد الدفع المرفق وروابط الفواتير ذات الصلة معه ولا يمكن استعادتها.",
    "oneLineSelectedNote": "تم اختيار سطر واحد — اختر سطرًا مقابلًا آخر (مدين واحد ودائن واحد، نفس حساب المستحقات/الالتزامات والشريك).",
    "reconcileMinResidualNote": "(الحد الأدنى للمبلغين المتبقيين).",
    "reconcileBetweenWord": "بين",
    "reconcileCreatedNote": "يتم إنشاء المطابقة من هذا الإجراء؛ سيتم إعادة حساب حالة دفع الفواتير ذات الصلة من المبالغ المتبقية بعد المطابقة.",
    "attendanceDayTitle": (p0, p1) => `الحضور — ${p0} · ${p1}`,
    "normalWorkHoursValue": (p0) => `ساعات العمل العادية: ${p0}`,
    "overtimeHoursValue": (p0) => `عمل إضافي: ${p0}`,
    "scheduledLeaveHoursValue": (p0) => `إجازة مجدولة: ${p0}`,
    "showingAttendanceOfPrefix": "عرض حضور",
    "forPayslipFragment": "لكشف الراتب",
    "payslipPeriodRangeLabel": (p0, p1) => `· الفترة ${p0} → ${p1}`,
    "lockedPayslipAttendanceNote": "— فقط الحضور الذي أنشأ كشف الراتب هذا؛ الشهر والموظف مقفلان على الكشف.",
    "monthlyTotalLabel": (p0) => `إجمالي الشهر ${p0}`,
    "jobStartedDurationLine": (p0, p1) => `البدء: ${p0} · المدة: ${p1}`,
    "gateCheckLine": (p0, p1) => `فحص البوابة: ${p0} (${p1})`,
    "testRunIntroNote": "شغّل اختبارات ERP↔Odoo المتوازية من الواجهة مباشرة: run core يشغّل كل شيء مرة واحدة، وrun extension يشغّل كل خطوة N(x) على حدة. تشغيل واحد فقط في كل مرة — تقفل الصفحة أزرار التشغيل الأخرى أثناء التشغيل وتحدّث النتائج حتى الاكتمال أو الفشل. بعد ذلك، قارن الأرقام في الصفحات الوظيفية (القيود المحاسبية، الحضور، كشوف الرواتب…) في الواجهة الأمامية.",
    "runStatusLoadFailed": (p0) => `تعذر قراءة حالة التشغيل: ${p0}`,
    "coreRunDescription": "يشغّل سلسلة core الكاملة في ERP (مقارنة الدفاتر/المستندات بين النظامين، مع بوابة استنتاج «ALL MATCH: true»؛ يشغّل BE أداة harness بدون وضع — تعمل السلسلة القياسية دائمًا في وضع mixed، ويوقف الخادم العملية بعد 120 دقيقة تلقائيًا). قد يستغرق هذا التشغيل دقائق كثيرة — تبقى الصفحات الأخرى مفتوحة أثناء انتظار النتيجة هنا.",
    "coreRunningLabel": (p0) => `تشغيل core قيد التقدم… (${p0})`,
    "extensionRunDescription": "اختر خطوة N(x) وانقر على زر تشغيل صفها: يشغّل BE تلك الخطوة فقط (مع التحضير الخلفي لأداة harness، وبوابة «CHAIN ALL MATCH (every snapshot): true»، وبحد أقصى 60 دقيقة لكل خطوة في BE) ويبلّغ عن النجاح/الفشل في الصف نفسه. تعمل كل خطوة بشكل مستقل — لا حاجة لتشغيل سلسلة extension كاملة؛ يبحث BE في كتالوج الخطوات من harness عند التشغيل، لذا فإن إضافة/إزالة خطوات في harness يجعلها تظهر هنا تلقائيًا (انقر على زر إعادة التحميل بجانب مربع البحث إذا عدّلت harness للتو).",
    "stepRunDetailsHeading": (p0, p1) => `تفاصيل تشغيل الخطوة ${p0} (${p1})`,
    "lineFallbackLabel": "سطر",
    "serialNumberWord": "الرقم التسلسلي",
    "lotNumberWord": "رقم الدفعة",
    "trackedLotSerialNote": "بعض المنتجات تتتبع الدفعات/الأرقام التسلسلية: حقول الدفعة/الرقم التسلسلي معبأة مسبقًا بالدفعات/الأرقام المحجوزة بالفعل في مستندات التسليم/التحويل الداخلي — عدّلها لتغيير دفعة التسليم، أو أدخل رقم الدفعة/الأرقام التسلسلية مفصولة بفواصل/مسافات في مستندات الاستلام.",
    "shortagesPrefix": "نفاد المخزون: لم يتم الحجز الكافي لـ",
    "reservationShortageSuffix": ". سيتم حجز المخزون الوارد إضافيًا عند النقر على التحقق من الحجز؛ تأكيد المستند يسلّم الجزء المحجوز وينشئ backorder للباقي إذا اخترت إنشاء backorder.",
    "doneQtyEmptyNote": "كمية منفذة فارغة/0 تعني أن هذا السطر لم تتم معالجته في هذا التأكيد؛ سيكون الباقي في مستند backorder إذا اخترت إنشاء backorder في مربع التأكيد.",
    "pickingAutoCreatedNote": "تُنشأ مستندات المستودع تلقائيًا من أوامر الشراء/البيع المؤكدة: الاستلامات تزيد المخزون وكمية الاستلام في أمر الشراء؛ التسليمات تنقص المخزون وتزيد كمية التسليم في أمر البيع. لتصحيح مستند مكتمل، أنشئ مستند إرجاع بدلاً من تعديله مباشرة.",
    "confirmPickingPrefix": (p0) => `هل أنت متأكد من تأكيد ${p0}`,
    "cancelPickingPrefix": (p0) => `هل أنت متأكد من إلغاء ${p0}`,
    "createReturnForPickingPrefix": (p0) => `إنشاء مستند إرجاع لـ ${p0}`,
    "pickingStockUpdateSuffix": "؟ سيتم تحديث المخزون من الكمية المنفذة في كل سطر.",
    "pickingCancelledSuffix": "؟ لا يمكن تأكيد مستند ملغي بعد الآن؛ لا يتغير المخزون.",
    "returnQtyNotExceedSuffix": "— يجب ألا تتجاوز كمية الإرجاع الكمية المنفذة في كل سطر أصلي.",
    "internalTransferNeedsTwoWarehousesNote": (p0) => `يحتوي النظام حاليًا على ${p0} مستودع داخلي فقط — تتطلب التحويلات الداخلية مستودعين داخليين مختلفين على الأقل (أنشئ المزيد من المستودعات في الإعدادات أولاً).`,
    "payslipCreateAutoComputeNote": "بعد الإنشاء، يحسب كشف الراتب تلقائيًا سطور الراتب من هيكل الراتب المرتبط مباشرة بالموظف (ليس عبر نوع هيكل). يتطلب الخادم أن يكون لكل سطر إدخال Input Type ID — إذا لم يسمح هيكل الراتب بأنواع الإدخال هذه، سيعيد ERP خطأ واضحًا.",
    "noInputLinesNote": "لا توجد سطور إدخال — سيتكون الكشف فقط من أيام العمل وسطور الراتب من هيكل الراتب.",
    "payslipAttendanceLoadFailedNote": "تعذر تحميل حضور فترة هذا الكشف من ERP — قد تكون أرقام الحضور أدناه ناقصة.",
    "noAttendanceShiftsInPeriodNote": "لا توجد نوبات حضور للموظف في هذه الفترة. الموظفون الذين يُحسب راتبهم حسب جدول العمل (وليس الحضور الفعلي) لديهم دائمًا سطور أيام عمل من ساعات الجدول القياسية — انظر علامة تبويب أيام العمل.",
    "noPayslipJournalEntryNote": "لا يوجد لهذا الكشف قيد محاسبي بعد — يُنشأ القيد عند حساب الكشف من سطور راتب مهيأة بحسابات مدين/دائن؛ بدون تلك التهيئة، يُرحَّل زوج سطور للصافي المستحق.",
    "payslipJournalEntryLoadFailed": (p0) => `تعذر تحميل تفاصيل القيد المحاسبي #${p0} من ERP — تظهر فقط معلومات الكشف؛ افتح القيد لرؤية كل شيء.`,
    "paidInFullLabel": "تم الدفع بالكامل",
    "payslipComputeDialogNote": "يعيد النظام حساب أيام العمل وسطور الراتب في كشف المسودة من الحضور/التهيئة الحالية، وينشئ قيد راتب جديدًا في المسودة محل القديم. تبقى سطور الإدخال كما هي. ينطبق فقط على كشوف المسودة التي لم يُرحَّل قيدها بعد ولم تُطابَق مع مستندات خارجية.",
    "payslipValidateDialogNote": "ينتقل الكشف إلى validated ويتم ترحيل قيد الراتب (إن وجد). التأكيد لا يجعل الكشف مدفوعًا بحد ذاته — حالة المدفوع تنشأ فقط عند الدفع/المطابقة (أزرار الدفع أو المطابقة في هذا الكشف تنقلك إلى صفحة الكشف المقابلة، أو التسجيل/المطابقة اليدوية). تبقى سطور الراتب كما حُسبت عند الإنشاء (غير معاد حسابها).",
    "payslipDraftDialogNote": "يعود الكشف إلى draft ويعود قيد الراتب (إن وجد) إلى المسودة. تُزال المطابقات مع مستندات دفع الراتب ذات الصلة — لا تُحذف مستندات الدفع، وتبقى مرتبطة بالكشف ويمكن إعادة استخدامها عند الدفع مرة أخرى بعد التأكيد؛ تبقى مطابقة الاستقطاعات الداخلية داخل قيد الراتب.",
    "payslipCancelDialogNote": "ينتقل الكشف إلى cancel؛ يتم إلغاء قيد الراتب وإزالة كل المطابقات. تصبح مستندات دفع الراتب ذات الصلة (إن وجدت) غير مُطابَقة ويمكن حذفها من صفحة مستندات الدفع. الكشف الملغي نهائي — يتبقى الحذف النهائي فقط.",
    "irreversibleActionNote": "لا يمكن التراجع عن هذا الإجراء.",
    "relatedPaymentsDeletedWithLabel": (p0, p1) => ` و${p0} مستند دفع ذي صلة (${p1}) سيتم حذفه معه`,
    "paySelectedPayslipsLabel": (p0) => `دفع (${p0})`,
    "loadedPayslipsTotalLabel": (p0) => `الإجمالي (${p0} كشف راتب تم تحميله)`,
    "payForPayslipsTitle": (p0) => `دفع ${p0} كشف راتب`,
    "leaveEditOnlyPendingNote": "لا يمكن تعديل طلبات الإجازة إلا أثناء انتظار الموافقة (مثل نموذج Odoo)؛ في الحالة الحالية النموذج للقراءة فقط، ولا تزال أزرار الإجراءات أعلاه تعمل حسب الحالة.",
    "approvedLeaveCannotDeleteNote": "لا يمكن حذف طلبات الإجازة المعتمدة مباشرة عبر هذا المسار؛ تُحذف الطلبات غير المعتمدة نهائيًا من النظام.",
    "fromWord": "من",
    "toWord": "إلى",
    "approvedLeaveOfEmployee": (p0) => `تم اعتماد إجازة ${p0}.`,
    "rejectedLeaveOfEmployee": (p0) => `تم رفض إجازة ${p0}.`,
    "allocationEditBlockedNote": "لا يمكن تعديل التخصيصات المعتمدة أو المرفوضة مباشرة في هذا النموذج (مثل نموذج تخصيص Odoo)؛ للحذف، ارفضها أولاً ثم احذفها عند الحاجة.",
    "allocationDeleteOnlyPendingNote": "لا يمكن حذف التخصيصات المنتظرة أو المرفوضة إلا؛ يجب رفض التخصيص المعتمد أولاً.",
    "approvedAllocationOfEmployee": (p0) => `تم اعتماد تخصيص ${p0}.`,
    "rejectedAllocationOfEmployee": (p0) => `تم رفض تخصيص ${p0}.`,
    "daysWord": "أيام",
    "currentAttendanceLabel": (p0) => `الحضور الحالي: ${p0}`,
    "employeePersonalInfoCreateNote": "ستظهر المعلومات الشخصية الأخرى في علامة التبويب هذه بعد إنشاء الموظف. ملحوظة: واجهة تهيئة الموظفين لا تقبل بعد حقول المعلومات الشخصية، لذا هذه المجموعة للقراءة فقط.",
    "employeeAttendanceTabCreateNote": "ستظهر معلومات الحضور والإجازة في علامة التبويب هذه بعد إنشاء الموظف.",
    "workingScheduleAttendanceLinesNote": "النطاقات الزمنية لجدول العمل هذا. فعّل «حسب المدة» للسطور كاملة اليوم المحسوبة بالساعات (مثل جدول 40 ساعة/أسبوع)، أو عطّله لإدخال أوقات البدء–الانتهاء لكل نوبة.",
    "workingScheduleLinesLoadFailedNote": "تعذر تحميل أي سطر وقت عمل من هذا الجدول — الحفظ الآن سيستبدل كل سطور الوقت بقائمة فارغة. أعد تحميل الصفحة قبل الحفظ إذا كان لهذا الجدول نطاقات زمنية أصلاً.",
    "attendanceLinesTotalLabel": (p0, p1) => `الإجمالي: ${p0} ساعات في ${p1} أيام`,
    "workEntryTypePayrollImpactNote": "كيف يؤثر تعريف نوع الوقت هذا في كشوف الرواتب وحساب الراتب.",
    "salaryRuleGroupsLoadFailedNote": "تعذر قراءة مجموعات قواعد الراتب الحالية من ERP — حقول مجموعة الراتب مقفلة وستبقى كما هي عند الحفظ.",
    "workEntryTypeConfigNote": "هيّئ الموافقة والتخصيص وإدارة طلبات الإجازة لنوع الوقت هذا.",
    "payrollStructureSaveFirstNote": "احفظ هيكل الراتب أولاً قبل ربط قواعد الراتب وتعديلها (مثل نموذج Odoo).",
    "payrollStructureRulesLoadFailedNote": "تعذر تحميل قائمة قواعد الهيكل الحالية من ERP — أزرار الربط/الفك مقفلة وسيحتفظ الحفظ بمجموعة القواعد المربوطة حاليًا. أعد تحميل الصفحة قبل تغيير القواعد.",
    "payrollStructureRulesTableNote": "الجدول للعرض فقط — انقر على صف لتعديل القاعدة في الحوار (مصمم مثل صفحة تفاصيل قواعد الراتب)؛ تنطبق التغييرات على الجدول ولا تُكتب في ERP إلا عند النقر على حفظ هيكل الراتب. فك الربط من الهيكل لا يحذف سجل القاعدة.",
    "applyRuleChangesToTableNote": "طبّق التغييرات على صف القاعدة في الجدول — تُكتب في ERP فقط عند النقر على حفظ هيكل الراتب.",
    "ruleGroupsTagsLoadFailedNote": "تعذر تحميل مجموعات/وسوم القاعدة الحالية من ERP — حقول المجموعة/الوسم مقفلة وستبقى العلاقات القديمة عند حفظ الهيكل.",
    "viewProductActivity": (p0) => `عرض المنتج ${p0}`,
    "saveProductChangesActivity": (p0) => `حفظ تغييرات ${p0}`,
    "openProductActivity": (p0) => `فتح المنتج ${p0}`,
    "currentTaxStringLabel": (p0) => `سلسلة الضريبة الحالية على المنتج: ${p0}`,
    "groupTaxNote": "هذه ضريبة مجموعة: تبقى قائمة الضرائب الفرعية الحالية في قاعدة البيانات؛ لا يمكن لهذا النموذج تعديل الضرائب الفرعية.",
    "deletePayslipPermanentlyLabel": (p0) => `حذف كشف الراتب هذا نهائيًا مع قيده المحاسبي المرتبط${p0}`,
  }
}
