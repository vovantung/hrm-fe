'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

// Third-party Imports
import { useSelector } from 'react-redux'

// Util Imports
import { commonLayoutClasses } from '@layouts/utils/layoutClasses'
import { UserHistoryToggleButton } from '@components/layout/shared/UserHistoryPanel'

// VI: Một bước kiểm thử extension N(x) từ BE (GET /acc/test-runs/extension-steps) — danh mục do BE
//     tra từ chính harness ext_chain_harness.js tại runtime, không hardcode ở FE.
// EN: One extension test step N(x) from the BE (GET /acc/test-runs/extension-steps) — the catalog
//     is resolved by the BE from ext_chain_harness.js at runtime, never hardcoded in the FE.
type ExtensionStepType = {
  id: string
  nLabel: string
  title: string
}

// VI: Trạng thái một lần chạy kiểm thử từ BE (POST /acc/test-runs/core,
//     POST /acc/test-runs/extensions/steps/{key}, GET /acc/test-runs/{runId}).
// EN: One test-run status from the BE (POST /acc/test-runs/core,
//     POST /acc/test-runs/extensions/steps/{key}, GET /acc/test-runs/{runId}).
type TestRunJobType = {
  runId: string
  kind: string
  stepKey?: string | null
  stepLabel?: string | null
  status: string
  startedAt?: string | null
  finishedAt?: string | null
  durationMs?: number
  exitCode?: number | null
  gateText?: string
  gateFound?: boolean
  message?: string
  tail?: string[]
  logFile?: string
}

// VI: Thời lượng ms sang chữ tiếng Việt gọn (giây dưới 1 phút, phút+giây trên 1 phút).
// EN: Duration in ms to compact Vietnamese wording (seconds under a minute, minutes+seconds above).
const formatDurationMs = (ms?: number | null) => {
  if (ms == null || !Number.isFinite(Number(ms))) return '—'

  const totalSeconds = Math.round(Number(ms) / 1000)

  if (totalSeconds < 60) return `${totalSeconds} giây`

  return `${Math.floor(totalSeconds / 60)} phút ${totalSeconds % 60} giây`
}

// VI: ISO timestamp của BE sang dd/mm/yyyy, hh:mm:ss theo vi-VN.
// EN: BE ISO timestamp to dd/mm/yyyy, hh:mm:ss in vi-VN.
const formatDateTime = (value?: string | null) => {
  if (!value) return '—'

  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('vi-VN')
}

/**
 * VI: Trang Chạy kiểm thử (menu Tài liệu) — điểm gọi hai đường chạy kiểm thử song song ERP↔Odoo
 *     phía BE ở chế độ nền, tách hai phần thao tác riêng như yêu cầu:
 *     (1) Run core: chạy TOÀN BỘ harness core bằng một nút, poll trạng thái tới khi hoàn thành/
 *         thất bại rồi đối chiếu số liệu trên các trang nghiệp vụ của FE.
 *     (2) Run extension: chọn MỘT bước N(x) trong danh mục (BE tra từ harness) để chạy lẻ bước đó.
 *     Chỉ một run chạy tại một thời điểm (BE chặn run thứ hai) — các nút chạy đều khóa trong lúc
 *     đang có run; kết quả từng bước hiện ngay trên hàng của bước đó và chi tiết log ở dưới bảng.
 * EN: Test Runs page (Documentation menu) — the single entry point for the two background
 *     ERP↔Odoo parallel-test paths on the BE, kept as two separate operating sections as requested:
 *     (1) Core run: the WHOLE core harness behind one button, polled to completion/failure so the
 *         figures can then be checked on the FE business pages.
 *     (2) Extension run: pick ONE step N(x) from the catalog (resolved by the BE from the harness)
 *         and run just that step.
 *     Only one run at a time (the BE rejects a second) — every run button locks while one is
 *     active; each step's latest result shows on its own row with log detail below the table.
 */
const ChayKiemThu = () => {
  const globalVariables = useSelector((state: any) => state.globalVariablesReducer)
  const erpUrl = (globalVariables?.url_erp ?? 'http://localhost:8080') as string

  const [steps, setSteps] = useState<ExtensionStepType[]>([])
  const [stepsLoading, setStepsLoading] = useState(false)
  const [stepsError, setStepsError] = useState('')
  const [stepsReload, setStepsReload] = useState(0)
  const [stepSearch, setStepSearch] = useState('')

  const [coreJob, setCoreJob] = useState<TestRunJobType | null>(null)
  const [stepJobs, setStepJobs] = useState<Record<string, TestRunJobType>>({})
  const [lastStepKey, setLastStepKey] = useState<string | null>(null)
  const [activeRunId, setActiveRunId] = useState<string | null>(null)
  const [starting, setStarting] = useState<string | null>(null)
  const [startError, setStartError] = useState('')
  const [pollError, setPollError] = useState('')

  // VI: Đọc JSON từ BE test-runs (response thô, không envelope như các endpoint /hrm của BE):
  //     lỗi HTTP/BusinessException hiện nguyên thông điệp BE trả về.
  // EN: Reads JSON from the BE test-runs endpoints (raw response, no envelope like the BE /hrm
  //     endpoints): HTTP/BusinessException errors surface the BE message verbatim.
  const fetchJson = async (path: string, init?: RequestInit) => {
    const response = await fetch(`${erpUrl}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init
    })

    const json = await response.json().catch(() => null)

    if (!response.ok || json?.success === false) {
      throw new Error(
        json?.message || json?.error?.message || json?.error || `BE trả HTTP ${response.status} cho ${path}`
      )
    }

    return json
  }

  // VI: Tải danh mục bước extension từ BE khi mở trang (BE tra từ harness tại runtime).
  // EN: Loads the extension-step catalog from the BE when the page opens (resolved by the BE
  //     from the harness at runtime).
  useEffect(() => {
    let cancelled = false

    const loadSteps = async () => {
      setStepsLoading(true)
      setStepsError('')

      try {
        const data = (await fetchJson('/acc/test-runs/extension-steps')) as
          | ExtensionStepType[]
          | { data?: ExtensionStepType[] }

        // VI: BE trả mảng trần hiện tại; chấp nhận cả dạng bọc {data} nếu BE đổi envelope sau này.
        // EN: The BE returns a raw array today; also accept a wrapped {data} shape if it changes.
        const payload = Array.isArray(data) ? data : data?.data

        if (!cancelled) setSteps(Array.isArray(payload) ? payload : [])
      } catch (exception) {
        if (!cancelled) {
          setStepsError(
            exception instanceof Error
              ? `${exception.message}. Kiểm tra ERP Java đã chạy bản mới tại ${erpUrl} chưa (cần restart JVM để có endpoint này).`
              : 'Không gọi được ERP API'
          )
        }
      } finally {
        if (!cancelled) setStepsLoading(false)
      }
    }

    loadSteps()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [erpUrl, stepsReload])

  // VI: Poll trạng thái run đang chạy mỗi 3 giây tới khi kết thúc (SUCCESS/FAILED) — cập nhật
  //     đúng phần core hoặc đúng hàng bước tương ứng, không đụng kết quả các bước khác.
  // EN: Polls the running job every 3 seconds until it finishes (SUCCESS/FAILED) — updating only
  //     the core section or the matching step row, never other steps' results.
  useEffect(() => {
    if (!activeRunId) return

    let cancelled = false
    let consecutiveFailures = 0

    const tick = async () => {
      try {
        const job = (await fetchJson(`/acc/test-runs/${encodeURIComponent(activeRunId)}`)) as TestRunJobType

        if (cancelled) return
        consecutiveFailures = 0
        setPollError('')

        if (job.kind === 'CORE') {
          setCoreJob(job)
        } else if (job.stepKey) {
          const stepKey = job.stepKey

          setStepJobs(previous => ({ ...previous, [stepKey]: job }))
        }

        if (job.status !== 'RUNNING') setActiveRunId(null)
      } catch (exception) {
        if (cancelled) return

        consecutiveFailures++
        const message = exception instanceof Error ? exception.message : 'Không đọc được trạng thái run'

        // VI: Lịch sử run chỉ sống trong bộ nhớ tiến trình BE (TestRunService) — BE khởi động lại
        //     giữa chừng thì GET theo runId trả 400 "Không tìm thấy runId" mãi mãi. Trường hợp đó
        //     (và lỗi poll liên tiếp 10 lần) phải dừng poll + mở khóa nút chạy thay vì khóa trang vô hạn.
        // EN: Run history lives only in the BE process memory — a BE restart mid-run makes the poll
        //     400 "runId not found" forever. That case (and 10 straight poll failures) must stop
        //     polling and unlock the run buttons instead of locking the page indefinitely.
        if (message.includes('Không tìm thấy runId')) {
          setPollError(
            `${message}. BE có thể đã khởi động lại giữa chừng nên lần chạy này không còn theo dõi qua giao diện được nữa — xem log đầy đủ trong khối kết quả của lần chạy gần nhất rồi mới chạy tiếp.`
          )
          setActiveRunId(null)
        } else if (consecutiveFailures >= 10) {
          setPollError(
            `${message}. Đã thử đọc trạng thái ${consecutiveFailures} lần liên tiếp không được — tự động theo dõi đã dừng và các nút chạy đã mở khóa; tải cứng trang (F5) để theo dõi lại từ đầu.`
          )
          setActiveRunId(null)
        } else {
          setPollError(message)
        }
      }
    }

    tick()
    const timer = setInterval(tick, 3000)

    return () => {
      cancelled = true
      clearInterval(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeRunId, erpUrl])

  const startRun = async (path: string, startingKey: string) => {
    setStarting(startingKey)
    setStartError('')

    try {
      const job = (await fetchJson(path, { method: 'POST' })) as TestRunJobType

      if (job.kind === 'CORE') {
        setCoreJob(job)
      } else if (job.stepKey) {
        const stepKey = job.stepKey

        setStepJobs(previous => ({ ...previous, [stepKey]: job }))
        setLastStepKey(stepKey)
      }

      setActiveRunId(job.runId)
    } catch (exception) {
      setStartError(
        exception instanceof Error
          ? exception.message
          : 'Không khởi động được lần chạy kiểm thử'
      )
    } finally {
      setStarting(null)
    }
  }

  const busy = activeRunId !== null || starting !== null

  const filteredSteps = steps.filter(step => {
    const query = stepSearch.trim().toLowerCase()

    return !query || `${step.nLabel} ${step.id} ${step.title}`.toLowerCase().includes(query)
  })

  const lastStepJob = lastStepKey ? stepJobs[lastStepKey] ?? null : null

  // VI: Chip trạng thái một lần chạy: Đang chạy (info) / Thành công (xanh) / Thất bại (đỏ).
  // EN: Status chip of one run: Running (info) / Succeeded (green) / Failed (red).
  const renderStatusChip = (job: TestRunJobType) => {
    if (job.status === 'RUNNING') return <Chip size='small' color='info' label='Đang chạy…' />
    if (job.status === 'SUCCESS') return <Chip size='small' color='success' label='Thành công' />

    return <Chip size='small' color='error' label='Thất bại' />
  }

  // VI: Khối kết quả một lần chạy: Alert kết luận theo trạng thái + dòng số liệu chạy + đuôi log cuộn.
  // EN: One run's result block: verdict Alert by status + run figures + scrollable log tail.
  const renderJobDetail = (job: TestRunJobType) => (
    <Box sx={{ mt: 2 }}>
      <Alert severity={job.status === 'SUCCESS' ? 'success' : job.status === 'RUNNING' ? 'info' : 'error'}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          {renderStatusChip(job)}
          <Typography variant='body2' sx={{ fontWeight: 600 }}>
            {job.message || '—'}
          </Typography>
        </Box>
        <Typography variant='body2' sx={{ mt: 1 }}>
          Bắt đầu: {formatDateTime(job.startedAt)} · Thời lượng: {formatDurationMs(job.durationMs)}
          {job.finishedAt ? ` · Kết thúc: ${formatDateTime(job.finishedAt)}` : ''}
        </Typography>
        <Typography variant='body2'>
          Cổng kiểm: {job.gateFound ? 'đạt' : 'chưa đạt'} ({job.gateText || '—'})
          {job.exitCode != null ? ` · Exit: ${job.exitCode}` : ''}
          {job.logFile ? ` · Log đầy đủ: ${job.logFile}` : ''}
        </Typography>
      </Alert>
      {Array.isArray(job.tail) && job.tail.length > 0 && (
        <Box
          component='pre'
          sx={{
            mt: 2,
            mb: 0,
            p: 2,
            maxHeight: 260,
            overflow: 'auto',
            bgcolor: 'action.hover',
            borderRadius: 1,
            fontSize: '0.72rem',
            lineHeight: 1.5,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word'
          }}
        >
          {job.tail.join('\n')}
        </Box>
      )}
    </Box>
  )

  return (
    <Card
      className={commonLayoutClasses.contentHeightFixed}
      sx={{
        p: 6,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        flexGrow: 1,
        minWidth: 0,
        '& .MuiInputBase-root, & .MuiInputLabel-root': {
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, "Noto Sans", Arial, "Odoo Unicode Support Noto", sans-serif',
          fontSize: '0.85rem'
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 3, flexWrap: 'wrap' }}>
        <Typography variant='h5' sx={{ fontWeight: 600 }}>
          Chạy kiểm thử
        </Typography>
        {/* VI: Nút bật/tắt panel lịch sử bên phải của trang này đặt ở góc phải trên cùng, cùng hàng tiêu đề. */}
        {/* EN: Toggle for this page's own right history panel at the top-right, on the title row. */}
        <UserHistoryToggleButton />
      </Box>

      <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
        Chạy kiểm thử song song ERP↔Odoo ngay từ giao diện: run core chạy toàn bộ một lần, run extension
        chạy từng bước N(x) riêng lẻ. Chỉ một lần chạy tại một thời điểm — trang tự khóa các nút chạy còn
        lại trong lúc đang chạy và tự cập nhật kết quả tới khi hoàn thành hoặc thất bại. Xong xuôi, đối
        chiếu số liệu trên các trang nghiệp vụ (Bút toán, Chấm công, Phiếu lương…) của frontend.
      </Typography>

      {startError && (
        <Alert severity='error' sx={{ mt: 3 }}>
          {startError}
        </Alert>
      )}
      {pollError && (
        <Alert severity='error' sx={{ mt: 3 }}>
          Không đọc được trạng thái lần chạy: {pollError}
        </Alert>
      )}

      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', mt: 3 }}>
        {/* VI: Phần 1 — Run core: một nút chạy toàn bộ harness core phía BE (có thể mất nhiều phút như
            một chân trong all_runs.js), kết quả báo rõ thành công/thất bại kèm đuôi log.
            EN: Section 1 — Core run: one button runs the whole BE core harness (can take many minutes
            like one leg of all_runs.js); the result reports success/failure with the log tail. */}
        <Typography variant='subtitle1' sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
          <i className='tabler-flask-2' /> Run core — kiểm thử toàn bộ ERP ↔ Odoo
        </Typography>
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
          Chạy toàn bộ core chain của ERP (đối chiếu sổ sách/chứng từ hai hệ, cổng kết luận “ALL MATCH:
          true”; BE chạy harness không truyền mode — chuỗi canonical luôn ở chế độ mixed, phía máy chủ tự
          dừng tiến trình sau 120 phút). Lần chạy này có thể mất nhiều phút — trang vẫn mở được các trang
          khác trong lúc chờ kết quả ở đây.
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2, flexWrap: 'wrap' }}>
          <Button
            variant='contained'
            size='small'
            disabled={busy}
            onClick={() => startRun('/acc/test-runs/core', 'CORE')}
            startIcon={
              starting === 'CORE' ? <CircularProgress size={16} color='inherit' /> : <i className='tabler-player-play' />
            }
            sx={{ height: 32 }}
          >
            Chạy run core
          </Button>
          {coreJob?.status === 'RUNNING' && (
            <Typography variant='body2' sx={{ color: 'info.main' }}>
              Run core đang chạy… ({formatDurationMs(coreJob.durationMs)})
            </Typography>
          )}
        </Box>
        {coreJob ? (
          renderJobDetail(coreJob)
        ) : (
          <Typography variant='body2' sx={{ color: 'text.secondary', mt: 2 }}>
            Chưa chạy run core lần nào trong phiên này.
          </Typography>
        )}

        <Divider sx={{ my: 4 }} />

        {/* VI: Phần 2 — Run extension: danh mục bước BE tra từ harness, mỗi hàng một nút chạy riêng
            bước N(x) đó; kết quả lần cuối của từng bước hiện ngay trên hàng, chi tiết log của bước
            vừa chạy nhất hiện dưới bảng. Chạy lẻ vẫn ghi artifact riêng của harness, không đụng
            bằng chứng của chu kỳ toàn bộ.
            EN: Section 2 — Extension run: the BE-resolved step catalog from the harness, one run
            button per row for that step N(x) alone; each step's latest result shows on its row with
            the most recently run step's log detail below the table. Single-step runs write their own
            harness artifact, never the full-cycle evidence. */}
        <Typography variant='subtitle1' sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
          <i className='tabler-list-check' /> Run extension — chạy từng bước N(x)
        </Typography>
        <Typography variant='body2' sx={{ color: 'text.secondary', mt: 1 }}>
          Chọn một bước N(x) rồi bấm nút chạy ở hàng của bước đó: BE chỉ chạy bước đó (kèm chuẩn bị nền
          của harness, cổng “CHAIN ALL MATCH (every snapshot): true”, tối đa 60 phút một bước phía BE) và
          báo thành công/thất bại ngay trên hàng. Mỗi bước chạy độc lập, không cần chạy cả chuỗi extension;
          danh mục bước do BE tra từ harness tại runtime nên thêm/bớt bước ở harness là tự có ở đây (bấm
          nút tải lại cạnh ô tìm nếu vừa sửa harness).
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 3, mb: 2, flexWrap: 'wrap' }}>
          <TextField
            size='small'
            sx={{ minWidth: 320, flexGrow: 1, maxWidth: 480 }}
            label='Tìm bước theo mã N(x), khóa bước hoặc mô tả'
            placeholder='VD: N41, quotation_sent, payroll…'
            value={stepSearch}
            onChange={event => setStepSearch(event.target.value)}
          />
          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
            {stepsLoading ? 'Đang tải danh mục bước…' : `${filteredSteps.length}/${steps.length} bước`}
          </Typography>
          {/* VI: Tải lại danh mục từ BE (BE tra runtime từ harness, cache theo thời điểm sửa file) —
              harness thêm/bớt bước là danh mục ở đây tự cập nhật, không cần sửa code FE/BE.
              EN: Reloads the catalog from the BE (resolved at runtime from the harness, cached by file
              mtime) — harness step changes show up here with no FE/BE code change. */}
          <Tooltip title='Tải lại danh mục bước từ BE'>
            <span>
              <IconButton
                size='small'
                disabled={stepsLoading}
                onClick={() => setStepsReload(value => value + 1)}
                aria-label='Tải lại danh mục bước'
                sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
              >
                {stepsLoading ? <CircularProgress size={16} color='inherit' /> : <i className='tabler-refresh' />}
              </IconButton>
            </span>
          </Tooltip>
        </Box>

        {stepsLoading && <LinearProgress sx={{ mb: 2 }} />}
        {stepsError && (
          <Alert severity='error' sx={{ mb: 2 }}>
            {stepsError}
          </Alert>
        )}

        {!stepsLoading && !stepsError && (
          <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Table
              size='small'
              stickyHeader
              sx={theme => ({
                // VI: Định dạng cột/dòng như bảng Bút toán: gạch trên cùng solid divider, nét chấm dọc alpha 0.08
                //     giữa các cột (nhạt hơn đường kẻ dòng).
                // EN: Column/row format like the journal tables: solid divider top rule, alpha-0.08 dotted vertical
                //     separators between columns (lighter than the row lines).
                borderCollapse: 'separate',
                borderSpacing: 0,
                borderTop: `1px solid ${theme.palette.divider}`,
                '& .MuiTableCell-root:not(:last-of-type)': {
                  borderRight: `1px dotted ${theme.palette.mode === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`
                }
              })}
            >
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, width: 90 }}>Bước</TableCell>
                  <TableCell sx={{ fontWeight: 600, width: 220 }}>Mã bước</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Mô tả</TableCell>
                  <TableCell sx={{ fontWeight: 600, width: 170 }}>Kết quả lần cuối</TableCell>
                  <TableCell sx={{ fontWeight: 600, width: 90 }} align='center'>
                    Chạy
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredSteps.map(step => {
                  const job = stepJobs[step.id]
                  const runningThisStep = job?.status === 'RUNNING'

                  return (
                    <TableRow key={step.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{step.nLabel || '—'}</TableCell>
                      <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{step.id}</TableCell>
                      <TableCell>{step.title}</TableCell>
                      <TableCell>
                        {job ? (
                          renderStatusChip(job)
                        ) : (
                          <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                            Chưa chạy
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell align='center'>
                        <Tooltip title={runningThisStep ? 'Bước đang chạy…' : `Chạy bước ${step.nLabel || step.id}`}>
                          <span>
                            <IconButton
                              size='small'
                              disabled={busy}
                              onClick={() =>
                                startRun(`/acc/test-runs/extensions/steps/${encodeURIComponent(step.id)}`, step.id)
                              }
                              aria-label={`Chạy bước ${step.nLabel || step.id}`}
                              sx={{ border: 1, borderColor: 'divider', width: 32, height: 32 }}
                            >
                              {starting === step.id || runningThisStep ? (
                                <CircularProgress size={16} color='inherit' />
                              ) : (
                                <i className='tabler-player-play' />
                              )}
                            </IconButton>
                          </span>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  )
                })}
                {filteredSteps.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align='center' sx={{ py: 4, color: 'text.secondary' }}>
                      {steps.length === 0 ? 'Danh mục bước đang trống.' : 'Không có bước nào khớp từ tìm kiếm.'}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {lastStepJob && (
          <Box sx={{ mt: 3 }}>
            <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
              Chi tiết lần chạy bước {lastStepJob.stepLabel || lastStepKey} ({lastStepKey})
            </Typography>
            {renderJobDetail(lastStepJob)}
          </Box>
        )}
      </Box>
    </Card>
  )
}

export default ChayKiemThu
