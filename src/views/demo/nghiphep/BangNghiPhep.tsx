'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableFooter from '@mui/material/TableFooter'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'
import { format, isValid, parse, parseISO } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'
import { alpha } from '@mui/material/styles'

// Component Imports
import LeaveDayDialog from './LeaveDayDialog'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'
import {
  formatDateDmY,
  formatLeaveDays,
  getAdjustedStandardHours,
  getMonthDays,
  leaveSegmentForDay,
  leaveStateLabel,
  leaveStatePriority,
  shiftMonth,
  shortLeaveTypeLabel,
  type CalendarAttendanceLineType,
  type CalendarLeaveType,
  type EmployeeRowType,
  type TimeOffRecordType,
  type WorkEntryTypeRowType
} from './timeOffUtils'
import { useUiText, useUiLocale } from '@/hooks/useUiText'

const ODOO_FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif'

// VI: Trang Ngày nghỉ theo định dạng lưới tháng của trang Chấm công (cùng mẫu gantt tháng của Odoo:
//     hàng nhân viên, cột từng ngày, ngày nghỉ theo lịch tô mờ, hôm nay nền cam nhạt, hover từng ô,
//     tổng chân bảng). Mỗi ô ngày hiện nhãn ngắn của đơn nghỉ phủ ngày đó (mã loại công + phân đoạn
//     buổi sáng/chiều/theo giờ) với nền theo trạng thái duyệt; bấm ô (kể cả ô trống) mở cửa sổ ngày
//     để xem/tạo/sửa/duyệt đơn nghỉ. Dữ liệu đơn qua endpoint search mới của BE
//     (/hrm/hr/time-offs/search, vòng lặp limit=200 tới hết totalCount như chấm công).
// EN: Time Off page following the Attendance page's month-grid format (the same Odoo monthly gantt
//     pattern: employee rows, one column per day, scheduled days off shaded, today in light orange,
//     per-cell hover, footer totals). Each day cell shows the short label of a leave covering that
//     day (type code + morning/afternoon/hours segment) tinted by approval state; clicking a cell
//     (including empty ones) opens the day window to view/create/edit/approve leaves. Leave data
//     comes from the BE's new search endpoint (/hrm/hr/time-offs/search, 200-per-call loop until
//     totalCount is reached, like attendances).
const BangNghiPhep = () => {
  const t = useUiText()
  const locale = useUiLocale()
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const today = new Date().toISOString().slice(0, 10)

  const [month, setMonth] = useState<string>(today.slice(0, 7))
  const [employees, setEmployees] = useState<EmployeeRowType[]>([])
  const [leaves, setLeaves] = useState<TimeOffRecordType[]>([])
  const [workEntryTypes, setWorkEntryTypes] = useState<WorkEntryTypeRowType[]>([])
  const [calendarLines, setCalendarLines] = useState<CalendarAttendanceLineType[]>([])
  const [calendarLeaves, setCalendarLeaves] = useState<CalendarLeaveType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  // VI: Ô ngày đang mở trong cửa sổ chi tiết (nhân viên + ngày); null = cửa sổ đang đóng.
  // EN: The day cell currently open in the detail window (employee + date); null = window closed.
  const [activeDay, setActiveDay] = useState<{ employeeId: number; date: string } | null>(null)

  // VI: Bộ đếm lần tải để các lần tải cũ về muộn không ghi đè tháng mới hơn (đổi tháng nhanh).
  // EN: Fetch sequence counter so late stale loads cannot overwrite a newer month (fast month switching).
  const requestSeqRef = useRef(0)

  const days = getMonthDays(locale, month)

  // VI: Khoảng ngày của tháng được chọn: từ ngày 01 tới ngày cuối tháng.
  // EN: Date range of the selected month: the 1st through the last day of the month.
  const monthRange = (value: string) => {
    const [year, monthIdx] = value.split('-').map(Number)
    const lastDay = new Date(Date.UTC(year, monthIdx, 0)).getUTCDate()

    return { dateFrom: `${value}-01`, dateTo: `${value}-${String(lastDay).padStart(2, '0')}` }
  }

  // VI: Tải TOÀN BỘ một danh mục qua endpoint chung theo từng trang 500 (như BangChamCong).
  // EN: Load a whole catalog via the common endpoint in 500-record pages (like BangChamCong).
  async function fetchAllMasterData<T>(model: string, params: Record<string, string> = {}): Promise<T[]> {
    const all: T[] = []
    let offset = 0
    let total = Number.POSITIVE_INFINITY

    while (all.length < total) {
      const query = new URLSearchParams({ limit: '500', offset: String(offset), ...params })
      const res = await fetch(`${erpUrl}/api/config/${model}?${query.toString()}`, { method: 'GET' })

      if (!res.ok) {
        throw new Error(t.erpApiHttpErrorConfig(res.status, erpUrl, model))
      }

      const json = await res.json().catch(() => null)

      if (json?.success === false) {
        throw new Error(json?.message || t.erpApiErrorConfig(model))
      }

      const items = (json?.data?.items ?? []) as T[]

      total = Number(json?.data?.total ?? items.length)

      if (items.length === 0) break
      all.push(...items)
      offset += items.length
    }

    return all
  }

  // VI: Tải TOÀN BỘ đơn nghỉ chồng lấp tháng qua endpoint search mới (PageResponse trần {items,totalCount},
  //     trần 200/lần gọi) theo từng trang tới khi hết totalCount; chấp nhận cả dạng bọc data nếu BE đổi.
  // EN: Load ALL leaves overlapping the month via the new search endpoint (bare PageResponse
  //     {items,totalCount}, 200/call cap) page by page until totalCount is reached; a data-wrapped
  //     shape is also accepted if the BE changes.
  async function fetchAllTimeOffs(dateFrom: string, dateTo: string): Promise<TimeOffRecordType[]> {
    const all: TimeOffRecordType[] = []
    let offset = 0
    let total = Number.POSITIVE_INFINITY

    while (all.length < total) {
      const query = new URLSearchParams({ dateFrom, dateTo, limit: '200', offset: String(offset) })
      const res = await fetch(`${erpUrl}/hrm/hr/time-offs/search?${query.toString()}`, { method: 'GET' })

      if (!res.ok) {
        throw new Error(t.timeOffsSearchApiFailed(res.status, erpUrl))
      }

      const json = await res.json().catch(() => null)
      const items = (Array.isArray(json) ? json : (json?.items ?? json?.data?.items ?? json?.data ?? [])) as TimeOffRecordType[]

      total = Number(json?.totalCount ?? json?.total ?? json?.data?.total ?? items.length)

      if (items.length === 0) break
      all.push(...items)
      offset += items.length
    }

    return all
  }

  async function loadMonth(targetMonth: string = month) {
    if (!targetMonth) return

    const requestSeq = ++requestSeqRef.current

    setLoading(true)
    setError('')

    try {
      const { dateFrom, dateTo } = monthRange(targetMonth)

      // VI: Lịch làm việc/dòng nghỉ lịch/loại công là dữ liệu phụ (tô mờ ngày nghỉ, nhãn loại trong ô,
      //     danh sách loại cho form): tải lỗi thì bỏ qua như BangChamCong; nhân viên/đơn nghỉ là dữ liệu
      //     chính, lỗi thì báo rõ (kèm gợi ý khởi động lại JVM BE khi thiếu endpoint search mới).
      // EN: Schedule lines/calendar leaves/work entry types are supporting data (day-off shading, cell
      //     type labels, form type list): failures are skipped like BangChamCong; employees/leaves are
      //     primary and their failure is reported clearly (with a hint to restart the BE JVM when the
      //     new search endpoint is missing).
      const [employeeRows, leaveRecords, wetRows, calendarLineRows, calendarLeaveRows] = await Promise.all([
        fetchAllMasterData<EmployeeRowType>('employees', { active: 'true' }),
        fetchAllTimeOffs(dateFrom, dateTo),
        fetchAllMasterData<WorkEntryTypeRowType>('work-entry-types').catch(() => [] as WorkEntryTypeRowType[]),
        fetchAllMasterData<CalendarAttendanceLineType>('resource-calendar-attendances').catch(() => [] as CalendarAttendanceLineType[]),
        fetchAllMasterData<CalendarLeaveType>('resource-calendar-leaves').catch(() => [] as CalendarLeaveType[])
      ])

      if (requestSeq !== requestSeqRef.current) return

      // VI: Nhân viên có đơn nghỉ trong tháng nhưng không có trong danh sách đang active (vd đã lưu trữ)
      //     vẫn được thêm hàng để đơn nghỉ không bị mất khỏi lưới; sắp xếp hàng theo tên nhân viên.
      // EN: Employees with leaves this month but absent from the active roster (e.g. archived) still get
      //     a row so no leave is lost from the grid; rows are ordered by employee name.
      const employeeById = new Map<number, EmployeeRowType>()

      for (const employee of employeeRows) {
        employeeById.set(employee.id, employee)
      }

      for (const leave of leaveRecords) {
        if (leave.employeeId != null && !employeeById.has(leave.employeeId)) {
          employeeById.set(leave.employeeId, {
            id: leave.employeeId,
            name: leave.employeeName ?? t.leaveEmployeeIdLabel(leave.employeeId),
            resource_calendar_id: null
          })
        }
      }

      const sortedEmployees = [...employeeById.values()].sort((a, b) =>
        String(a.name ?? '').localeCompare(String(b.name ?? ''), 'vi')
      )

      setEmployees(sortedEmployees)
      setLeaves(leaveRecords)
      setWorkEntryTypes(wetRows)
      setCalendarLines(calendarLineRows)
      setCalendarLeaves(calendarLeaveRows)
    } catch (exception) {
      if (requestSeq !== requestSeqRef.current) return

      setError(
        exception instanceof Error
          ? t.erpJavaNotRunningTimeOffsError(exception.message, erpUrl)
          : t.erpApiUnreachable
      )
    } finally {
      if (requestSeq === requestSeqRef.current) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    // VI: Đổi tháng thì đóng cửa sổ chi tiết đang mở — ô ngày của tháng cũ không còn trên lưới.
    // EN: Changing the month closes the open detail window — the old month's day cell is no longer on the grid.
    setActiveDay(null)
    loadMonth(month)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month])

  // VI: Gom dòng lịch làm việc theo calendar_id để tính giờ chuẩn từng ngày như BangChamCong.
  // EN: Group schedule lines by calendar_id to compute daily standard hours like BangChamCong.
  const linesByCalendar = new Map<number, CalendarAttendanceLineType[]>()

  for (const line of calendarLines) {
    if (line.calendar_id == null) continue

    const calendarId = Number(line.calendar_id)

    if (!linesByCalendar.has(calendarId)) {
      linesByCalendar.set(calendarId, [])
    }

    ;(linesByCalendar.get(calendarId) as CalendarAttendanceLineType[]).push(line)
  }

  // VI: Loại công theo id để bổ sung tên/mã cho đơn nghỉ khi response search chưa kịp có (BE cũ):
  //     nhãn ô và cửa sổ ngày tra theo thứ tự code từ BE -> tên từ danh mục -> tên từ BE.
  // EN: Work entry types by id to backfill names/codes for leaves when the search response lacks
  //     them (older BE): cell/dialog labels resolve code BE -> catalog name -> BE name.
  const wetById = new Map<number, WorkEntryTypeRowType>()

  for (const wet of workEntryTypes) {
    wetById.set(wet.id, wet)
  }

  const leaveTypeLabel = (leave: TimeOffRecordType): string => {
    const wet = wetById.get(leave.workEntryTypeId)

    return (
      leave.workEntryTypeCode ??
      wet?.code ??
      leave.workEntryTypeName ??
      wet?.name ??
      t.leaveWorkEntryTypeLabel(leave.workEntryTypeId)
    )
  }

  const leaveTypeName = (leave: TimeOffRecordType): string => {
    const wet = wetById.get(leave.workEntryTypeId)

    return leave.workEntryTypeName ?? wet?.name ?? leaveTypeLabel(leave)
  }

  // VI: Gom đơn nghỉ theo nhân viên × ngày: một đơn phủ mọi ngày từ request_date_from tới request_date_to
  //     (chồng lấp tháng đã lọc ở BE), nên khóa theo từng ngày trong khoảng giao với tháng đang xem.
  // EN: Group leaves by employee × day: one leave covers every day from request_date_from to
  //     request_date_to (month overlap already filtered by the BE), keyed per day inside the view month.
  const leavesByEmployeeDay = new Map<number, Map<string, TimeOffRecordType[]>>()

  for (const leave of leaves) {
    if (leave.employeeId == null) continue

    const fromDate = (leave.requestDateFrom ?? '').slice(0, 10)
    const toDate = (leave.requestDateTo ?? '').slice(0, 10)

    if (!fromDate || !toDate) continue

    if (!leavesByEmployeeDay.has(leave.employeeId)) {
      leavesByEmployeeDay.set(leave.employeeId, new Map())
    }

    const byDay = leavesByEmployeeDay.get(leave.employeeId) as Map<string, TimeOffRecordType[]>

    for (const day of days) {
      if (day.dateStr < fromDate || day.dateStr > toDate) continue

      const dayLeaves = byDay.get(day.dateStr) ?? []

      dayLeaves.push(leave)
      byDay.set(day.dateStr, dayLeaves)
    }
  }

  for (const byDay of leavesByEmployeeDay.values()) {
    for (const dayLeaves of byDay.values()) {
      dayLeaves.sort(
        (a, b) =>
          leaveStatePriority(b.state) - leaveStatePriority(a.state) ||
          String(a.requestDateFrom ?? '').localeCompare(String(b.requestDateFrom ?? ''))
      )
    }
  }

  // VI: Tooltip chi tiết một ô: từng đơn phủ ngày (loại, thời lượng, trạng thái) — chữ trắng tường minh
  //     trên nền tooltip tối như BangChamCong.
  // EN: One cell's detail tooltip: each covering leave (type, duration, state) — explicit white text
  //     on the dark tooltip background like BangChamCong.
  const renderDayTooltip = (employee: EmployeeRowType, dateStr: string, dayLeaves: TimeOffRecordType[]) => (
    <Box sx={{ color: '#ffffff' }}>
      <Typography variant='body2' sx={{ fontWeight: 700, color: '#ffffff' }}>
        {employee.name ?? t.employeeById(employee.id)} — {formatDateDmY(locale, dateStr)}
      </Typography>
      {dayLeaves.map(leave => {
        const segment = leaveSegmentForDay(locale, leave, dateStr)

        return (
          <Typography key={leave.id} variant='body2' sx={{ color: '#ffffff' }}>
            {leaveTypeName(leave)} ({leaveTypeLabel(leave)}): {formatLeaveDays(locale, leave.numberOfDays)} {t.daysWord}
            {segment && segment.kind !== 'full' ? ` · ${segment.label}` : ''} — {leaveStateLabel(locale, leave.state).toLowerCase()}
          </Typography>
        )
      })}
      <Typography variant='body2' sx={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.7rem', mt: 0.5 }}>{t.viewLeaveShort}</Typography>
    </Box>
  )

  // VI: Dòng tổng chân bảng: số đơn ĐÃ DUYỆT phủ từng ngày; tổng phải của mỗi nhân viên cộng ở thân bảng.
  // EN: Footer totals: validated leaves covering each day; each employee's row total accumulates in the body.
  const dayValidatedCounts = days.map(day => {
    let count = 0

    for (const employee of employees) {
      const dayLeaves = leavesByEmployeeDay.get(employee.id)?.get(day.dateStr) ?? []

      count += dayLeaves.filter(leave => (leave.state ?? '').trim().toLowerCase() === 'validate').length
    }

    return count
  })

  const grandValidated = dayValidatedCounts.reduce((sum, count) => sum + count, 0)

  // VI: Bề rộng cột tên nhân viên như BangChamCong: tối thiểu 240px, mở rộng theo tên dài nhất tới đa 360px.
  // EN: Employee-name column width like BangChamCong: at least 240px, expanding with the longest name up to 360px.
  const employeeColumnWidth = Math.min(
    360,
    Math.max(
      240,
      employees.reduce(
        (max, employee) => Math.max(max, (employee.name ?? t.employeeById(employee.id)).length),
        0
      ) *
        7.5 +
        24
    )
  )

  // VI: Các ngày được coi là ngày nghỉ ở hàng tiêu đề cột: cuối tuần hoặc lễ chung toàn công ty
  //     (giống hệt BangChamCong — header dùng chung mọi nhân viên).
  // EN: Dates treated as days off in the column header: weekends or company-wide public holidays
  //     (identical to BangChamCong — the header is shared by all employees).
  const headerOffDayDates = new Set<string>()

  for (const day of days) {
    if (day.odooDayOfWeek >= 5) {
      headerOffDayDates.add(day.dateStr)
    }
  }

  for (const leave of calendarLeaves) {
    if (leave.resource_id != null || leave.calendar_id != null) continue
    if ((leave.count_as ?? 'leave') === 'work') continue
    if (!leave.date_from || !leave.date_to) continue

    const fromMs = Date.parse(leave.date_from)
    const toMs = Date.parse(leave.date_to)

    if (Number.isNaN(fromMs) || Number.isNaN(toMs)) continue

    for (const day of days) {
      const dayStartMs = Date.parse(`${day.dateStr}T00:00:00`)

      if (fromMs < dayStartMs + 24 * 60 * 60 * 1000 && toMs > dayStartMs) {
        headerOffDayDates.add(day.dateStr)
      }
    }
  }

  // VI: Nền ô ngày theo trạng thái đơn chính (theo thứ tự ưu tiên đã sắp xếp): đã duyệt đậm nhất,
  //     duyệt bước 1/chờ duyệt theo sắc warning/info như decoration của gantt Odoo, từ chối/huỷ phủ mờ.
  // EN: Day-cell background by the primary leave's state (priority order): validated strongest, first
  //     approval/pending in warning/info tints like the Odoo gantt decorations, refused/cancelled muted.
  const stateCellBg = (stateKey: string, mode: 'light' | 'dark') => {
    switch (stateKey) {
      case 'validate':
        return alpha('#2e7d32', mode === 'light' ? 0.2 : 0.32)
      case 'validate1':
        return alpha('#ed6c02', mode === 'light' ? 0.22 : 0.34)
      case 'confirm':
        return alpha('#0288d1', mode === 'light' ? 0.18 : 0.3)
      case 'refuse':
        return alpha('#d32f2f', mode === 'light' ? 0.14 : 0.26)
      case 'cancel':
        return alpha('#616161', mode === 'light' ? 0.14 : 0.26)
      default:
        return undefined
    }
  }

  // VI: Dữ liệu cho cửa sổ ngày đang mở — nhân viên và các đơn phủ đúng ngày đã bấm.
  // EN: Data for the open day window — the employee and the leaves covering the clicked day.
  const activeEmployee = activeDay ? (employees.find(employee => employee.id === activeDay.employeeId) ?? null) : null

  const activeLeaves = activeDay
    ? (leavesByEmployeeDay.get(activeDay.employeeId)?.get(activeDay.date) ?? [])
    : []

  return (
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        p: 4,

        // VI: Bo góc 2px — để chuỗi '2px' vì số nguyên trong MUI bị nhân với shape.borderRadius (4) thành 16px.
        // EN: 2px corner radius — use the string '2px' because numeric MUI radius is multiplied by shape.borderRadius (4) into 16px.
        borderRadius: '2px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
        <Typography variant='h5' sx={{ fontWeight: 600 }}>{t.leaveOverview}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <IconButton
            size='small'
            onClick={() => setMonth(shiftMonth(month, -1))}
            disabled={loading}
            aria-label={t.previousMonth}
            sx={{ border: 1, borderColor: 'divider' }}
          >
            <i className='tabler-chevron-left' />
          </IconButton>
          {/* VI: Ô tháng rộng 100% trong wrapper flex tự co của cụm nút chuyển tháng (không min/max) — đặt width trực tiếp trên cụm sẽ đẩy các nút sang hàng dưới.
              EN: The month field is 100% wide inside its own auto flex wrapper in the month-stepper cluster (no min/max) — width directly on the cluster would push the buttons onto lower rows. */}
          <Box sx={{ flex: '1 1 auto' }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label={t.leaveMonthLabel}
                views={['year', 'month']}
                format='yyyy-MM'
                value={month ? parseISO(`${month}-01`) : null}
                onChange={value => {
                  setMonth(value && isValid(value) ? format(value, 'yyyy-MM') : '')
                }}
                slotProps={{ textField: { size: 'small', fullWidth: true } }}
                sx={{ width: '100%' }}
              />
            </LocalizationProvider>
          </Box>
          <IconButton
            size='small'
            onClick={() => setMonth(shiftMonth(month, 1))}
            disabled={loading}
            aria-label={t.nextMonth}
            sx={{ border: 1, borderColor: 'divider' }}
          >
            <i className='tabler-chevron-right' />
          </IconButton>
          {/* VI: Nút tải lại icon viền divider như BangChamCong; nhãn đầy đủ ở tooltip/aria-label.
              EN: Reload as a bordered icon button like BangChamCong; full label in tooltip/aria-label. */}
          <IconButton
            size='small'
            onClick={() => loadMonth(month)}
            disabled={loading}
            aria-label={t.reload}
            title={t.reload}
            sx={{ border: 1, borderColor: 'divider' }}
          >
            <i className='tabler-refresh' />
          </IconButton>
          {/* VI: Nút bật/tắt panel lịch sử của trang này cuối cụm điều khiển tháng như trang Chấm công. */}
          {/* EN: Toggle for this page's own history panel at the end of the month controls, like Attendance. */}
          {/* VI: Dấu ngắt dọc giữa cụm nút hành động và nút đóng/mở panel lịch sử. */}
          {/* EN: Vertical divider separating the action buttons from the history-panel toggle. */}
          <Divider orientation='vertical' flexItem sx={{ height: 20, alignSelf: 'center', borderColor: 'divider' }} />
          <UserHistoryToggleButton />
        </Box>
      </Box>

      {error && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {error}
        </Alert>
      )}

      {/* VI: Chỉ spinner toàn bảng khi chưa có dữ liệu (lần tải đầu); đổi tháng giữ lưới cũ mờ đi như BangChamCong.
          EN: Full-table spinner only with no data yet (first load); month changes keep the old grid dimmed like BangChamCong. */}
      {loading && employees.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={{ height: 4, mb: 2, mt: 2 }}>{loading && <LinearProgress sx={{ height: 4 }} />}</Box>
          <TableContainer
            sx={{
              flex: 1,
              minHeight: 0,
              minWidth: 0,
              overflowY: 'auto',
              overflowX: 'auto',
              opacity: loading ? 0.55 : 1,
              transition: 'opacity 0.15s ease-in-out',
              pointerEvents: loading ? 'none' : 'auto'
            }}
          >
            <Table
              size='small'
              sx={theme => ({
                // VI: Cùng khung bảng với BangChamCong: borderCollapse separate cho nét chấm dọc, đường bao
                //     trái/phải/trên trên chính Table, layout cố định để cột ngày giãn đều hoặc cuộn ngang khi hẹp.
                // EN: Same table frame as BangChamCong: separate borders for dotted verticals, surround border
                //     on the Table itself, fixed layout so day columns widen evenly or scroll horizontally.
                borderCollapse: 'separate',
                borderSpacing: 0,
                borderTop: 1,
                borderLeft: 1,
                borderRight: 1,
                borderColor: 'divider',
                tableLayout: 'fixed',
                width: '100%',
                minWidth: employeeColumnWidth + days.length * 40 + 64,
                '& .MuiTableCell-root': {
                  py: 1.2,
                  px: 0.75,
                  fontSize: '0.85rem',
                  fontFamily: ODOO_FONT_FAMILY,
                  color: theme.palette.mode === 'light' ? '#000000' : '#ffffff',
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.38)' : 'rgba(255,255,255,0.38)'}`
                },
                '& .MuiTableCell-root:last-of-type': {
                  borderRight: 'none'
                },
                '& .MuiTableCell-root:first-of-type': {
                  paddingLeft: 2
                },
                '& .MuiTableFooter-root .MuiTableCell-root': {
                  borderTop: 2,
                  borderTopColor: 'divider'
                }
              })}
            >
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={theme => ({
                      position: 'sticky',
                      left: 0,
                      zIndex: 3,
                      width: employeeColumnWidth,
                      minWidth: employeeColumnWidth,
                      fontWeight: 700,
                      bgcolor: theme.palette.mode === 'light' ? '#f5f5f5' : '#2a2a2a'
                    })}
                  >{t.employee}</TableCell>
                  {days.map(day => (
                    <TableCell
                      key={day.dateStr}
                      align='center'
                      sx={theme => ({
                        minWidth: 40,
                        fontWeight: 700,
                        ...(headerOffDayDates.has(day.dateStr)
                          ? { bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.1 : 0.2) }
                          : {}),
                        ...(day.isToday
                          ? {
                              bgcolor: alpha(
                                theme.palette.warning.main,
                                theme.palette.mode === 'light' ? 0.18 : 0.28
                              )
                            }
                          : {})
                      })}
                    >
                      <Box sx={{ fontSize: '0.65rem', lineHeight: 1.2, color: 'text.secondary', fontWeight: 400 }}>
                        {day.weekdayLabel}
                      </Box>
                      <Box
                        sx={{
                          lineHeight: 1.2,
                          color: headerOffDayDates.has(day.dateStr) ? 'text.secondary' : undefined
                        }}
                      >
                        {day.day}
                      </Box>
                    </TableCell>
                  ))}
                  <TableCell align='center' sx={{ minWidth: 64, fontWeight: 700 }}>{t.total}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map(employee => {
                  let rowValidatedDays = 0

                  return (
                    <TableRow key={employee.id}>
                      <TableCell
                        sx={theme => ({
                          position: 'sticky',
                          left: 0,
                          zIndex: 2,
                          fontWeight: 600,
                          bgcolor: theme.palette.mode === 'light' ? '#ffffff' : '#191919'
                        })}
                      >
                        {employee.name ?? t.employeeById(employee.id)}
                      </TableCell>
                      {days.map(day => {
                        const dayLeaves = leavesByEmployeeDay.get(employee.id)?.get(day.dateStr) ?? []
                        const primaryLeave = dayLeaves[0]
                        const adjustedHours = getAdjustedStandardHours(employee, day, linesByCalendar, calendarLeaves)
                        const isNonWorking = adjustedHours <= 0
                        const primarySegment = primaryLeave ? leaveSegmentForDay(locale, primaryLeave, day.dateStr, adjustedHours) : null
                        const primaryState = (primaryLeave?.state ?? '').trim().toLowerCase()

                        // VI: Tổng ngày đã duyệt của nhân viên cộng phân đoạn của MỌI đơn đã duyệt phủ ngày
                        //     (cả ngày = 1, nửa ngày = nửa giờ chuẩn ngày đó / 8); cộng ở đây vì render đi theo từng ô.
                        // EN: The employee's validated total adds segments of EVERY validated leave covering
                        //     the day (full = 1, half = that day's standard half over 8); summed here since rendering walks cells.
                        for (const coveringLeave of dayLeaves) {
                          if ((coveringLeave.state ?? '').trim().toLowerCase() !== 'validate') continue

                          rowValidatedDays += leaveSegmentForDay(locale, coveringLeave, day.dateStr, adjustedHours)?.fraction ?? 1
                        }

                        // VI: Nội dung ô: dòng 1 mã/loại ngắn của đơn chính; dòng 2 phân đoạn (½S/½C/giờ)
                        //     hoặc "+n" khi ngày có thêm đơn khác. Từ chối/huỷ gạch ngang như is_striked của Odoo.
                        // EN: Cell content: line 1 the primary leave's short type; line 2 its segment
                        //     (½S/½C/hours) or "+n" when more leaves cover the day. Refused/cancelled are
                        //     struck through like Odoo's is_striked.
                        const content = primaryLeave ? (
                          <Box
                            sx={{
                              fontWeight: 600,
                              lineHeight: 1.25,
                              fontSize: '0.72rem',
                              textDecoration: primaryState === 'refuse' || primaryState === 'cancel' ? 'line-through' : undefined
                            }}
                          >
                            <Box>{shortLeaveTypeLabel(primaryLeave)}</Box>
                            {(primarySegment?.label || dayLeaves.length > 1) && (
                              <Box sx={{ fontSize: '0.62rem', color: 'text.secondary', fontWeight: 500 }}>
                                {dayLeaves.length > 1 ? `+${dayLeaves.length - 1}` : primarySegment?.label}
                              </Box>
                            )}
                          </Box>
                        ) : null

                        return (
                          <TableCell
                            key={day.dateStr}
                            align='center'
                            onClick={() => setActiveDay({ employeeId: employee.id, date: day.dateStr })}
                            sx={theme => ({
                              // VI: Mọi ô ngày đều bấm được để mở cửa sổ ngày (xem đơn phủ ngày hoặc tạo đơn mới
                              //     bắt đầu từ ngày đó) — khác Chấm công chỉ mở khi ô có ca.
                              // EN: Every day cell opens the day window (view covering leaves or create one
                              //     starting that day) — unlike Attendance, which only opens cells with shifts.
                              cursor: 'pointer',
                              ...(isNonWorking
                                ? {
                                    bgcolor: alpha(
                                      theme.palette.primary.main,
                                      theme.palette.mode === 'light' ? 0.1 : 0.22
                                    )
                                  }
                                : {}),
                              ...(day.isToday
                                ? {
                                    bgcolor: alpha(
                                      theme.palette.warning.main,
                                      theme.palette.mode === 'light' ? 0.18 : 0.28
                                    )
                                  }
                                : {}),

                              // VI: Nền trạng thái đơn chính đặt SAU cùng để đơn nghỉ luôn nhìn thấy kể cả hôm nay/ngày nghỉ lịch.
                              // EN: The primary leave's state tint comes last so a leave stays visible even on today/scheduled offs.
                              ...(primaryLeave && stateCellBg(primaryState, theme.palette.mode)
                                ? { bgcolor: stateCellBg(primaryState, theme.palette.mode) }
                                : {}),
                              '&:hover': {
                                bgcolor: alpha(
                                  theme.palette.primary.main,
                                  theme.palette.mode === 'light' ? 0.14 : 0.28
                                ),
                                color:
                                  theme.palette.mode === 'light' ? theme.palette.primary.light : '#ffffff'
                              }
                            })}
                          >
                            {primaryLeave ? (
                              <Tooltip title={renderDayTooltip(employee, day.dateStr, dayLeaves)} arrow>
                                <Box>{content}</Box>
                              </Tooltip>
                            ) : (
                              content
                            )}
                          </TableCell>
                        )
                      })}
                      <TableCell align='center' sx={{ fontWeight: 700 }}>
                        {rowValidatedDays > 0 ? formatLeaveDays(locale, rowValidatedDays) : '—'}
                      </TableCell>
                    </TableRow>
                  )
                })}
                {employees.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={days.length + 2} align='center' sx={{ py: 6, color: 'text.secondary' }}>
                      {error ? t.erpDataLoadFailed : t.noActiveEmployees}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              {employees.length > 0 && (
                <TableFooter>
                  <TableRow>
                    <TableCell
                      sx={theme => ({
                        position: 'sticky',
                        left: 0,
                        zIndex: 2,
                        fontWeight: 700,
                        bgcolor: theme.palette.mode === 'light' ? '#ffffff' : '#191919'
                      })}
                    >
                      {t.monthlyTotalLabel(month)}
                    </TableCell>
                    {dayValidatedCounts.map((count, index) => (
                      <TableCell key={days[index].dateStr} align='center' sx={{ fontWeight: 700 }}>
                        {count > 0 ? count : '—'}
                      </TableCell>
                    ))}
                    <TableCell align='center' sx={{ fontWeight: 700 }}>
                      {grandValidated > 0 ? grandValidated : '—'}
                    </TableCell>
                  </TableRow>
                </TableFooter>
              )}
            </Table>
          </TableContainer>
        </>
      )}

      {/* VI: Cửa sổ nổi của ô ngày: xem/tạo/sửa/duyệt các đơn nghỉ phủ ngày đã bấm; thao tác xong tải lại
          tháng để lưới cập nhật ngay.
          EN: Floating day-cell window: view/create/edit/approve leaves covering the clicked day; after
          any action the month reloads so the grid refreshes immediately. */}
      <LeaveDayDialog
        open={activeDay != null}
        onClose={() => setActiveDay(null)}
        erpUrl={erpUrl}
        employee={activeEmployee ? { id: activeEmployee.id, name: activeEmployee.name } : null}
        date={activeDay?.date ?? ''}
        leaves={activeLeaves}
        workEntryTypes={workEntryTypes}
        onChanged={() => loadMonth(month)}
      />
    </Card>
  )
}

export default BangNghiPhep
