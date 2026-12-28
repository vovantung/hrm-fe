'use client'

// VI: Trang tài liệu hướng dẫn sử dụng ERP (/demo/tailieu) theo cấu trúc trang tài liệu của Odoo
//     (ví dụ trang Taxes): thanh header riêng của trang tài liệu, sidebar cây mục lục thu/mở được,
//     breadcrumb + điều hướng previous/next, tiêu đề cấp 1/2/3 có dấu ¶ permalink, quy trình thao tác
//     đánh số kiểu "Vào <Menu> ‣ <Mục> …", hộp ghi chú Note/Tip cho quy tắc và giới hạn, mục
//     "Xem thêm" (See also) liên kết chéo. Trang nằm trong (blank-layout-pages) nên KHÔNG dùng
//     layout dashboard chung (không sidebar/topbar của ứng dụng, không AuthGuard của khu vực private);
//     header tài liệu không có nút In trang hay nút "Mở ứng dụng ERP" (bỏ theo yêu cầu người dùng
//     2026-12-17) — muốn mở màn hình nghiệp vụ, bấm liên kết "Mở <chức năng> ↗" trong từng mục hướng dẫn
//     (luôn mở ở tab mới). Nội dung thuần dữ liệu từ docsData.ts; component này lo trình bày + tìm/lọc
//     + điều hướng neo.
// EN: ERP user-guide documentation page (/demo/tailieu) following the structure of Odoo documentation
//     pages (e.g. Taxes): its own docs header bar, a collapsible tree sidebar, breadcrumb + previous/next
//     navigation, H1/H2/H3 headings with ¶ permalinks, numbered procedures ("Go to <Menu> ‣ <Item> …"),
//     Note/Tip admonitions for rules and limits, and cross-linked "See also" references. The page lives in
//     (blank-layout-pages), so it does NOT use the shared dashboard layout (no app sidebar/topbar, no
//     private-area AuthGuard); the docs header carries no Print button and no "Open ERP app" button
//     (removed at the user's request on 2026-12-17) — to open a business screen, use the "Open <function> ↗"
//     link inside each guide section (always in a new tab). Content is pure data from docsData.ts; this
//     component handles presentation + search/filter + anchors.

import { useEffect, useId, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { useParams } from 'next/navigation'

import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Collapse from '@mui/material/Collapse'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'

import { getDocumentTitleLabel } from '@/utils/userHistory'

import {
  DOC_FUNCTIONS,
  DOC_WORKFLOWS,
  FAQS,
  GLOSSARY,
  MODULE_GROUPS,
  SETUP_STEPS,
  STATUS_CODE_GUIDE,
  SYSTEM_MAP,
  SYSTEM_MAP_NOTE,
  SYSTEM_SCOPE_GROUPS,
  TROUBLESHOOTING,
  type DocDiagramNode,
  type DocFunction
} from './docsData'
import { DOC_TECH } from './docsTechData'

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const functionByCode = new Map(DOC_FUNCTIONS.map(fn => [fn.code, fn] as const))

const groupTitleByFunctionCode = new Map<string, string>()
const groupAnchorByFunctionCode = new Map<string, string>()

MODULE_GROUPS.forEach(group => {
  group.codes.forEach(code => {
    groupTitleByFunctionCode.set(code, group.title)
    groupAnchorByFunctionCode.set(code, `nhom-${group.codes[0].toLowerCase()}`)
  })
})

// VI: Hộp ghi chú kiểu Note/Tip của Sphinx trong tài liệu Odoo.
// EN: Sphinx-style Note/Tip admonition box from the Odoo documentation.
const DocNote = ({ title, tone = 'info', children }: { title: string; tone?: 'info' | 'warning'; children: ReactNode }) => {
  const theme = useTheme()
  const color = tone === 'warning' ? theme.palette.warning.main : theme.palette.info.main

  return (
    <Box
      sx={{
        borderLeft: `4px solid ${color}`,
        bgcolor: tone === 'warning' ? 'warning.lighter' : 'info.lighter',
        borderRadius: '0 8px 8px 0',
        px: 2.5,
        py: 2,
        my: 2.5
      }}
    >
      <Typography variant='body2' sx={{ fontWeight: 800, color, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: 0.6, mb: 0.75 }}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}

// VI: Dấu ¶ permalink hiện khi rê chuột trên tiêu đề — kiểu Sphinx của Odoo.
// EN: The ¶ permalink shown on heading hover — Sphinx style from Odoo docs.
const Permalink = ({ id }: { id: string }) => (
  <Box
    component='a'
    id={id}
    href={`#${id}`}
    onClick={e => {
      e.preventDefault()
      scrollToId(id)
    }}
    sx={{
      opacity: 0,
      ml: 1,
      fontSize: '0.7em',
      color: 'primary.main',
      textDecoration: 'none',
      transition: 'opacity .15s ease',
      '.doc-heading:hover &': { opacity: 1 }
    }}
  >
    ¶
  </Box>
)

// VI: Chuỗi điều hướng menu kiểu Odoo: "Kế toán ‣ Nghiệp vụ ‣ Bút toán".
// EN: Odoo-style menu navigation path: "Accounting ‣ Operations ‣ Journal Entries".
const MenuPath = ({ path }: { path: string }) => (
  <Typography component='span' sx={{ fontWeight: 600 }}>
    {path.split('→').map((part, index, arr) => (
      <Box component='span' key={index}>
        {index > 0 && (
          <Box component='span' sx={{ color: 'text.secondary', mx: 0.5 }}>
            ‣
          </Box>
        )}
        {part.trim()}
        {index === arr.length - 1 && '.'}
      </Box>
    ))}
  </Typography>
)

// VI: Sơ đồ nghiệp vụ dạng chuỗi nút đánh số theo thứ tự xử lý (mũi tên phải giữa các nút; nút tự xuống
//     dòng ở màn hình hẹp nên số thứ tự trong nút giữ đúng mạch đọc). Nhánh phụ hiện nhỏ dưới nhãn nút.
//     Thuần trình bày từ dữ liệu (docsData) — không thêm thư viện vẽ sơ đồ.
// EN: Business diagram as a numbered node chain in processing order (right arrows between nodes; nodes wrap
//     on narrow screens so the number badge keeps the reading order). Side branches show small under the
//     node label. Pure presentation from docsData — no diagram library added.
const BusinessDiagram = ({ nodes }: { nodes: DocDiagramNode[] }) => {
  const theme = useTheme()

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', gap: 1.25, mt: 1.25 }}>
      {nodes.map((node, index) => (
        <Box key={`${node.title}-${index}`} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flex: '1 1 180px', minWidth: 0 }}>
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              border: '1px solid',
              borderColor: index === nodes.length - 1 ? 'success.main' : 'divider',
              bgcolor: index === nodes.length - 1 ? 'success.lighter' : 'action.hover',
              borderRadius: 2,
              p: 1.25
            }}
          >
            <Stack direction='row' spacing={0.75} alignItems='center'>
              <Box
                component='span'
                sx={{
                  flexShrink: 0,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  bgcolor: theme.palette.primary.main,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 800
                }}
              >
                {index + 1}
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.45, color: 'text.primary' }}>{node.title}</Typography>
            </Stack>
            {node.caption && (
              <Typography sx={{ mt: 0.75, fontSize: '0.86rem', lineHeight: 1.55, color: 'text.primary' }}>{node.caption}</Typography>
            )}
            {node.branch && (
              <Typography sx={{ mt: 0.5, fontSize: '0.82rem', lineHeight: 1.5, fontStyle: 'italic', color: 'text.secondary' }}>
                ↳ {node.branch}
              </Typography>
            )}
          </Box>
          {index < nodes.length - 1 && (
            <i className='tabler-arrow-right' style={{ fontSize: 18, flexShrink: 0, color: theme.palette.primary.main }} />
          )}
        </Box>
      ))}
    </Box>
  )
}

// VI: Sơ đồ xử lý (khối kỹ thuật, Phần A mục 6) vẽ lại bằng MUI từ nguyên văn Mermaid trong docsTechData:
//     sơ đồ tuần tự thành luồng dọc người gửi → mũi tên (đi/về/tự) → nội dung (chip method GET/POST… khi có),
//     khối loop/alt/opt/else thành hàng nhãn thụt cấp; sơ đồ trạng thái thành chuỗi chuyển trạng thái.
//     Nguyên văn Mermaid vẫn xem được trong mục thu gọn bên dưới để đối chiếu nguyên bản của đặc tả.
// EN: Processing diagram (technical block, Part A item 6) re-rendered with MUI from the raw Mermaid text in
//     docsTechData: sequence diagrams become a vertical sender → arrow → content flow (method chips, loop/alt/opt
//     blocks as indented label rows); the state diagram becomes a transition chain. The raw Mermaid stays
//     available in a collapsed section below for reference.
type ProcessRow =
  | { kind: 'msg'; from: string; to: string; text: string; dashed: boolean; depth: number }
  | { kind: 'block'; text: string; depth: number }
  | { kind: 'transition'; from: string; to: string; text: string }

const parseProcessDiagram = (source: string): { rows: ProcessRow[]; participants: string[]; labels: Record<string, string> } | null => {
  const lines = source.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  const participants: string[] = []
  const labels: Record<string, string> = {}

  const ensure = (alias: string, label?: string) => {
    if (!participants.includes(alias)) participants.push(alias)
    if (label && !labels[alias]) labels[alias] = label
  }

  if (lines[0]?.startsWith('stateDiagram')) {
    const rows: ProcessRow[] = []

    lines.slice(1).forEach(line => {
      const match = line.match(/^(\[\*\]|\S+)\s*-->\s*(\[\*\]|\S+)(?:\s*:\s*(.+))?$/)

      if (match) rows.push({ kind: 'transition', from: match[1], to: match[2], text: match[3] ?? '' })
    })

    return rows.length > 0 ? { rows, participants, labels } : null
  }

  if (!lines[0]?.startsWith('sequenceDiagram')) return null

  const rows: ProcessRow[] = []
  let depth = 0

  lines.slice(1).forEach(line => {
    const participant = line.match(/^participant\s+(\S+)(?:\s+as\s+(.+))?$/)

    if (participant) {
      ensure(participant[1], participant[2])

      return
    }

    const block = line.match(/^(loop|alt|opt)\s+(.+)$/)

    if (block) {
      const prefix = block[1] === 'loop' ? 'Lặp lại' : block[1] === 'alt' ? 'Trường hợp' : 'Tuỳ chọn'

      rows.push({ kind: 'block', text: `${prefix}: ${block[2]}`, depth })
      depth += 1

      return
    }

    const otherwise = line.match(/^else\b\s*(.*)$/)

    if (otherwise) {
      rows.push({ kind: 'block', text: `Hoặc: ${otherwise[1]}`, depth: Math.max(0, depth - 1) })

      return
    }

    if (line === 'end') {
      depth = Math.max(0, depth - 1)

      return
    }

    const message = line.match(/^([A-Za-z0-9_]+)\s*(-->>|->>)\s*([A-Za-z0-9_]+)\s*:\s*(.+)$/)

    if (message) {
      ensure(message[1])
      ensure(message[3])
      rows.push({ kind: 'msg', from: message[1], to: message[3], text: message[4], dashed: message[2] === '-->>', depth })
    }
  })

  return rows.some(row => row.kind === 'msg') ? { rows, participants, labels } : null
}

const METHOD_COLORS: Record<string, 'success' | 'primary' | 'warning' | 'error' | 'info'> = {
  GET: 'success',
  POST: 'primary',
  PUT: 'warning',
  DELETE: 'error',
  PATCH: 'info'
}

const ProcessDiagramFallbackView = ({ diagram }: { diagram: string }) => {
  const theme = useTheme()
  const parsed = useMemo(() => parseProcessDiagram(diagram), [diagram])

  const rawPreSx = {
    m: 0,
    mt: 1,
    p: 2,
    bgcolor: 'action.hover',
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: 2,
    fontFamily: 'monospace',
    fontSize: '0.82rem',
    lineHeight: 1.65,
    overflowX: 'auto',
    whiteSpace: 'pre',
    color: 'text.primary',
    textAlign: 'left'
  } as const

  if (!parsed) {
    return (
      <Box component='pre' sx={rawPreSx}>
        {diagram}
      </Box>
    )
  }

  const colorOf = (alias: string) => {
    if (alias === 'FE') return theme.palette.primary.main
    if (alias === 'BE') return theme.palette.success.main
    if (alias === '[*]') return theme.palette.text.secondary

    return [theme.palette.warning.main, theme.palette.info.main, theme.palette.secondary.main][
      Math.max(0, parsed.participants.indexOf(alias)) % 3
    ]
  }

  const ParticipantChip = ({ alias, side }: { alias: string; side?: 'target' }) => (
    <Box
      title={parsed.labels[alias] ?? alias}
      sx={{
        flexShrink: 0,
        display: { xs: side === 'target' ? 'none' : 'flex', md: 'flex' },
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0.5,
        width: { xs: 72, sm: 104 },
        minWidth: 0,
        px: 0.75,
        py: 0.5,
        border: '1px solid',
        borderColor: colorOf(alias),
        borderRadius: 1.5,
        bgcolor: 'background.paper'
      }}
    >
      <Box component='span' sx={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', bgcolor: colorOf(alias) }} />
      <Typography
        sx={{ fontSize: '0.78rem', fontWeight: 700, lineHeight: 1.3, color: 'text.primary', textAlign: 'center', overflowWrap: 'anywhere' }}
      >
        {alias === '[*]' ? (side === 'target' ? 'Kết thúc' : 'Bắt đầu') : alias}
      </Typography>
    </Box>
  )

  return (
    <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: { xs: 1.25, sm: 1.75 }, mt: 1.25, bgcolor: 'background.paper' }}>
      {parsed.participants.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1.25 }}>
          {parsed.participants.map(alias => (
            <ParticipantChip key={alias} alias={alias} />
          ))}
          <Typography sx={{ alignSelf: 'center', fontSize: '0.8rem', color: 'text.secondary' }}>
            — mũi tên liền là lời gọi đi, mũi tên đứt/rẽ trái là kết quả trả về
          </Typography>
        </Box>
      )}
      <Stack spacing={0.25}>
        {parsed.rows.map((row, index) => {
          if (row.kind === 'block') {
            return (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                  ml: row.depth * 2,
                  mt: index > 0 ? 0.5 : 0,
                  px: 1,
                  py: 0.6,
                  borderLeft: '3px dashed',
                  borderColor: 'primary.main',
                  bgcolor: 'action.hover',
                  borderRadius: '0 6px 6px 0'
                }}
              >
                <i className='tabler-repeat' style={{ fontSize: 15, color: theme.palette.primary.main, flexShrink: 0 }} />
                <Typography sx={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'text.secondary', overflowWrap: 'anywhere' }}>{row.text}</Typography>
              </Box>
            )
          }

          if (row.kind === 'transition') {
            return (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, py: 0.35 }}>
                <ParticipantChip alias={row.from} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0, color: 'primary.main' }}>
                  <i className='tabler-arrow-right' style={{ fontSize: 17 }} />
                </Box>
                <Typography sx={{ flex: 1, minWidth: 0, fontSize: '0.88rem', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{row.text}</Typography>
                <ParticipantChip alias={row.to} side='target' />
              </Box>
            )
          }

          const fromIndex = parsed.participants.indexOf(row.from)
          const toIndex = parsed.participants.indexOf(row.to)
          const self = row.from === row.to
          const methodMatch = row.text.match(/^(GET|POST|PUT|DELETE|PATCH)\s+(.*)$/)

          return (
            <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, py: 0.35, ml: row.depth * 2 }}>
              <ParticipantChip alias={row.from} />
              <Box
                component='i'
                className={self ? 'tabler-refresh' : toIndex >= fromIndex ? 'tabler-arrow-right' : 'tabler-arrow-left'}
                style={{
                  fontSize: 17,
                  flexShrink: 0,
                  color: colorOf(row.from),
                  opacity: row.dashed ? 0.65 : 1
                }}
              />
              <Typography sx={{ flex: 1, minWidth: 0, fontSize: '0.88rem', lineHeight: 1.55, overflowWrap: 'anywhere' }}>
                {methodMatch ? (
                  <>
                    {/* VI: Nhãn method dùng span inline thay Chip (Chip render div — div trong Typography/p gây lỗi hydration).
                        EN: Method label is an inline span instead of Chip (Chip renders a div — div inside Typography/p breaks hydration). */}
                    <Box
                      component='span'
                      sx={{
                        display: 'inline-block',
                        px: 0.75,
                        py: 0.15,
                        mr: 0.75,
                        borderRadius: 1,
                        bgcolor: `${METHOD_COLORS[methodMatch[1]]}.main`,
                        color: `${METHOD_COLORS[methodMatch[1]]}.contrastText`,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        lineHeight: 1.4,
                        verticalAlign: 'middle'
                      }}
                    >
                      {methodMatch[1]}
                    </Box>
                    {methodMatch[2]}
                  </>
                ) : (
                  row.text
                )}
              </Typography>
              <ParticipantChip alias={row.to} side='target' />
            </Box>
          )
        })}
      </Stack>
      <Box component='details' sx={{ mt: 1.25 }}>
        <Box component='summary' sx={{ cursor: 'pointer', fontSize: '0.85rem', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
          Xem nguyên văn Mermaid
        </Box>
        <Box component='pre' sx={rawPreSx}>
          {diagram}
        </Box>
      </Box>
    </Box>
  )
}

// VI: Sơ đồ xử lý vẽ thật bằng thư viện Mermaid (SVG: trục lifeline của từng participant, mũi tên, khung loop/alt),
//     nạp động khi gắn component; vẽ quá 10 giây hoặc lỗi (nội dung đặc biệt Mermaid không parse được) thì rơi về
//     ProcessDiagramFallbackView bên trên thay vì treo. Nguyên văn vẫn ở mục thu gọn dưới sơ đồ.
// EN: Processing diagram truly rendered with the Mermaid library (SVG lifelines, arrows, loop/alt frames), dynamically
//     imported on mount; renders slower than 10s or failures fall back to ProcessDiagramFallbackView above instead of
//     hanging. The raw text remains in the collapsed section below.
let mermaidReadyMode = ''

const ProcessDiagramView = ({ diagram }: { diagram: string }) => {
  const theme = useTheme()
  const reactId = useId().replace(/[^A-Za-z0-9]/g, '')
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)
  const mode = theme.palette.mode

  useEffect(() => {
    let cancelled = false

    ;(async () => {
      try {
        const mod = await import('mermaid')
        const mermaid = mod.default ?? mod

        if (mermaidReadyMode !== mode) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: 'strict',
            theme: mode === 'dark' ? 'dark' : 'default',
            themeVariables: { fontFamily: theme.typography.fontFamily }
          })
          mermaidReadyMode = mode
        }

        const rendered = await Promise.race([
          mermaid.render(`mmd-${reactId}`, diagram),
          new Promise<never>((_, reject) => setTimeout(() => reject(new Error('mermaid render timeout')), 10000))
        ])

        if (!cancelled) setSvg(rendered.svg)
      } catch {
        if (!cancelled) setFailed(true)
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  if (failed) return <ProcessDiagramFallbackView diagram={diagram} />

  const rawPreSx = {
    m: 0,
    mt: 1,
    p: 2,
    bgcolor: 'action.hover',
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: 2,
    fontFamily: 'monospace',
    fontSize: '0.82rem',
    lineHeight: 1.65,
    overflowX: 'auto',
    whiteSpace: 'pre',
    color: 'text.primary',
    textAlign: 'left'
  } as const

  return (
    <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: { xs: 1.25, sm: 1.75 }, mt: 1.25, bgcolor: 'background.paper' }}>
      {svg ? (
        <Box
          sx={{
            overflowX: 'auto',
            textAlign: 'center',
            '& svg': { maxWidth: 'none', minWidth: 560, height: 'auto' }
          }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <Box sx={{ minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary' }}>Đang vẽ sơ đồ…</Typography>
        </Box>
      )}
      <Box component='details' sx={{ mt: 1.25 }}>
        <Box component='summary' sx={{ cursor: 'pointer', fontSize: '0.85rem', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
          Xem nguyên văn Mermaid
        </Box>
        <Box component='pre' sx={rawPreSx}>
          {diagram}
        </Box>
      </Box>
    </Box>
  )
}

const TaiLieu = () => {
  const theme = useTheme()
  const params = useParams()
  const locale = (params?.lang as string) || 'vi'

  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string>('tong-quan')

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(MODULE_GROUPS.map(g => [g.title, true]))
  )

  const normalizedQuery = query.trim().toLowerCase()

  const visibleFunctions = useMemo(() => {
    if (!normalizedQuery) return DOC_FUNCTIONS

    return DOC_FUNCTIONS.filter(fn => {
      const tech = DOC_TECH[fn.code]

      const haystack = [
        fn.code,
        fn.title,
        fn.purpose,
        fn.menuPath,
        ...(fn.prerequisites ?? []),
        fn.outcome ?? '',

        // VI: Liên kết xuống các chức năng khác + ví dụ minh họa đều nằm trong nội dung tìm kiếm.
        // EN: Downstream impacts on other functions and the illustrative scenario are part of the search text.
        ...(fn.impacts ?? []),
        fn.scenario ?? '',
        ...fn.when,
        ...fn.rules,
        ...(fn.examples ?? []),
        ...(fn.actions ?? []).flatMap(a => [a.status, a.actions]),
        ...(fn.fields ?? []).flatMap(f => [f.name, f.detail]),
        ...fn.steps.flatMap(s => [s.title, s.detail]),

        // VI: Khối chi tiết kỹ thuật (Phần A) cũng nằm trong từ khoá tìm kiếm — gõ tên endpoint/file là tìm thấy chức năng.
        // EN: The Part-A technical block is searchable too — typing an endpoint or file name finds the function.
        ...(tech?.screens ?? []),
        tech?.wireframe ?? '',
        ...(tech?.processDiagrams ?? []),
        ...(tech?.api ?? []).flatMap(r => [r.method, r.path, r.params, r.response]),
        ...(tech?.files ?? []),
        tech?.quickCheck ?? ''
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(normalizedQuery)
    })
  }, [normalizedQuery])

  const searching = normalizedQuery.length > 0
  const visibleCodes = useMemo(() => new Set(visibleFunctions.map(fn => fn.code)), [visibleFunctions])

  // VI: Trang tài liệu nằm ngoài dashboard layout nên HistoryPanelSplit (nơi gắn tiêu đề tab cho các trang
  //     chức năng) không mount — tự đặt document.title tại đây theo cùng chuẩn "Txuq - <tên trang>".
  // EN: This page lives outside the dashboard layout, so HistoryPanelSplit (which sets tab titles for the
  //     functional pages) never mounts — set document.title here following the same "Txuq - <page>" standard.
  useEffect(() => {
    const label = getDocumentTitleLabel(window.location.pathname)

    if (label) document.title = `Txuq - ${label}`
  }, [])

  // VI: Thứ tự đọc phẳng của toàn bộ trang (dùng cho breadcrumb + previous/next kiểu Odoo).
  // EN: The flat reading order of the whole page (drives the breadcrumb + Odoo-style previous/next).
  const readingOrder = useMemo(() => {
    const items: { id: string; label: string; parent?: string; parentId?: string }[] = [
      { id: 'tong-quan', label: 'Tổng quan hệ thống' },
      { id: 'bat-dau-nhanh', label: 'Bắt đầu nhanh' },
      { id: 'quy-uoc-chung', label: 'Quy ước dùng chung' },
      ...DOC_WORKFLOWS.map(w => ({ id: w.anchor, label: w.title, parent: 'Luồng nghiệp vụ' })),
      ...MODULE_GROUPS.flatMap(g =>
        g.codes.map(code => {
          const fn = functionByCode.get(code)!

          return {
            id: fn.anchor,
            label: `${fn.code} — ${fn.title}`,
            parent: g.title,
            parentId: `nhom-${g.codes[0].toLowerCase()}`
          }
        })
      ),
      { id: 'pham-vi-he-thong', label: 'Phạm vi: chưa có trên giao diện' },
      { id: 'thuat-ngu', label: 'Thuật ngữ nghiệp vụ' },
      { id: 'xu-ly-su-co', label: 'Xử lý sự cố thường gặp' },
      { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' }
    ]

    return items
  }, [])

  const activeIndex = Math.max(
    0,
    readingOrder.findIndex(item => item.id === activeId)
  )

  const prevItem = activeIndex > 0 ? readingOrder[activeIndex - 1] : undefined
  const nextItem = activeIndex < readingOrder.length - 1 ? readingOrder[activeIndex + 1] : undefined
  const activeItem = readingOrder[activeIndex]

  // VI: Đánh dấu mục đang đọc trong sidebar bằng IntersectionObserver trên mọi section + từng chức năng.
  // EN: Highlight the section being read in the sidebar via IntersectionObserver over sections + functions.
  useEffect(() => {
    const ids = [
      'tong-quan',
      'bat-dau-nhanh',
      'quy-uoc-chung',
      ...DOC_WORKFLOWS.map(w => w.anchor),
      ...DOC_FUNCTIONS.map(fn => fn.anchor),
      'pham-vi-he-thong',
      'thuat-ngu',
      'xu-ly-su-co',
      'cau-hoi-thuong-gap'
    ]

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )

    ids.forEach(id => {
      const el = document.getElementById(id)

      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [visibleFunctions.length])

  const primary = theme.palette.primary.main

  const h2Sx = {
    display: 'flex',
    alignItems: 'baseline',
    fontWeight: 800,
    color: 'text.primary',
    fontSize: '1.55rem',
    mt: 6,
    mb: 1.75,
    scrollMarginTop: 88,
    pb: 1,
    borderBottom: '1px solid',
    borderColor: 'divider'
  } as const

  const h3Sx = {
    display: 'flex',
    alignItems: 'baseline',
    fontWeight: 800,
    color: 'text.primary',
    fontSize: '1.22rem',
    mt: 4,
    mb: 1.25,
    scrollMarginTop: 88
  } as const

  // VI: Thân bài của trang tài liệu dùng cỡ lớn hơn chuẩn toàn cục (0.85rem) và màu chữ đậm hơn
  //     (text.primary thay vì text.secondary) theo yêu cầu người dùng — chỉ áp trong trang này.
  // EN: Docs body text uses a larger size than the global standard (0.85rem) and a darker color
  //     (text.primary instead of text.secondary) per the user's request — scoped to this page only.
  const bodySx = { lineHeight: 1.8, fontSize: '0.94rem', color: 'text.primary' } as const

  const sidebarLinkSx = (isActive: boolean, depth = 0) =>
    ({
      display: 'flex',
      alignItems: 'center',
      gap: 0.75,
      px: 1.5,
      py: '5px',
      pl: 1.5 + depth * 1.75,
      borderRadius: 1.25,
      cursor: 'pointer',
      fontSize: '0.9rem',
      lineHeight: 1.5,
      fontWeight: isActive ? 700 : 500,
      color: isActive ? primary : 'text.primary',
      bgcolor: isActive ? `${primary}14` : 'transparent',
      '&:hover': { bgcolor: 'action.hover', color: 'text.primary' }
    }) as const

  // VI: Khối "Chi tiết kỹ thuật" theo khung Phần A của FE_FUNCTIONAL_SPEC.md cho từng chức năng
  //     (mục 2 điều hướng/màn hình, mục 3 giao diện/wireframe, mục 6 sơ đồ xử lý Mermaid,
  //     mục 7 bảng API, mục 8 thành phần & file chính, mục 9 kiểm chứng nhanh). Các mục nghiệp vụ
  //     còn lại của Phần A (tổng quan/cách thao tác/quy tắc/giới hạn đã có ở các khối phía trên của
  //     bài viết). Sơ đồ Mermaid được vẽ lại bằng MUI (ProcessDiagramView) từ nguyên văn đặc tả —
  //     không thêm thư viện vẽ sơ đồ; nguyên văn vẫn xem được trong mục thu gọn dưới mỗi sơ đồ.
  // EN: The "Technical details" block following Phần A of FE_FUNCTIONAL_SPEC.md per function
  //     (section 2 navigation/screens, 3 wireframe, 6 Mermaid diagrams, 7 API table, 8 main files,
  //     9 quick check). The remaining Phần A business sections (overview/steps/rules/limits) already
  //     appear in the blocks above. Mermaid diagrams are re-rendered with MUI (ProcessDiagramView) from
  //     the spec text — no diagram library is added; the raw text stays in a collapsed section per diagram.
  const renderTechSection = (fn: DocFunction) => {
    const tech = DOC_TECH[fn.code]

    if (!tech) return null

    const subHeadSx = {
      display: 'flex',
      alignItems: 'baseline',
      fontWeight: 800,
      color: 'text.primary',
      fontSize: '1.04rem',
      mt: 3,
      mb: 0.75,
      scrollMarginTop: 88
    } as const

    const codeBlockSx = {
      m: 0,
      mt: 1,
      p: 2,
      bgcolor: 'action.hover',
      border: '1px solid',
      borderColor: 'divider',
      borderRadius: 2,
      fontFamily: 'monospace',
      fontSize: '0.82rem',
      lineHeight: 1.65,
      overflowX: 'auto',
      whiteSpace: 'pre',
      color: 'text.primary',
      textAlign: 'left'
    } as const

    const subHead = (label: string, suffix: string) => (
      <Typography component='h4' className='doc-heading' sx={subHeadSx}>
        {label}
        <Permalink id={`${fn.anchor}-${suffix}`} />
      </Typography>
    )

    return (
      <>
        <Typography component='h3' className='doc-heading' sx={h3Sx}>
          Chi tiết kỹ thuật
          <Permalink id={`${fn.anchor}-chi-tiet-ky-thuat`} />
        </Typography>
        <Typography sx={bodySx}>
          Phần dưới trình bày theo chuẩn tài liệu kỹ thuật (Phần A của đặc tả chức năng) để đối chiếu với màn hình
          thật khi cần: đường dẫn các màn hình, sơ đồ bố cục giao diện, sơ đồ luồng xử lý, các API hệ thống gọi tới,
          thành phần/file chính và cách kiểm chứng nhanh.
        </Typography>

        {tech.screens.length > 0 && (
          <>
            {subHead('Điều hướng & màn hình', 'dieu-huong')}
            <Typography sx={bodySx}>
              Vào <MenuPath path={fn.menuPath} /> Các màn hình của chức năng này (kèm tiền tố ngôn ngữ đang xem):
            </Typography>
            <Box component='ul' sx={{ m: 0, mt: 0.75, pl: 3 }}>
              {tech.screens.map(screen => (
                <Box component='li' key={screen} sx={{ ...bodySx, pl: 0.5, mb: 0.5 }}>
                  <Box
                    component='code'
                    sx={{ fontFamily: 'monospace', fontSize: '0.92rem', bgcolor: 'action.hover', px: 0.75, py: 0.25, borderRadius: 1 }}
                  >
                    /{locale}
                    {screen}
                  </Box>
                </Box>
              ))}
            </Box>
          </>
        )}

        {tech.wireframe && (
          <>
            {subHead('Giao diện', 'giao-dien')}
            <Box component='pre' sx={codeBlockSx}>
              {tech.wireframe}
            </Box>
          </>
        )}

        {tech.processDiagrams.length > 0 && (
          <>
            {subHead('Sơ đồ xử lý', 'so-do-xu-ly')}
            <Typography sx={bodySx}>Sơ đồ luồng xử lý với hệ thống nền:</Typography>
            {tech.processDiagrams.map((diagram, index) => (
              <ProcessDiagramView key={index} diagram={diagram} />
            ))}
          </>
        )}

        {tech.api.length > 0 && (
          <>
            {subHead('API sử dụng', 'api-su-dung')}
            {/* VI: Bảng API dùng tableLayout cố định theo tỷ lệ cột 27%/33%/40% (Method+Đường dẫn gộp một cột,
                chip method nằm trên đường dẫn) để cột nào cũng có bề ngang tự nhiên theo nội dung — trước đây bốn
                cột tự co theo nội dung và đường dẫn bị break-all ép hẹp khiến mỗi dòng kéo dọc rất dài. overflowWrap
                anywhere chỉ bẻ các chuỗi dài không có khoảng trắng (DTO/path) khi thật sự cần, không bẻ từng ký tự
                ở bề ngang bình thường. minWidth 640 chỉ giữ cho màn hình hẹp cuộn ngang thay vì ép cột.
                EN: The API table uses a fixed layout at 27%/33%/40% (Method+Path merged into one column, method chip
                above the path) so every column gets a natural width — previously four auto columns squeezed the path
                with break-all, stretching each row very tall. overflowWrap anywhere only breaks long unspaced strings
                (DTOs/paths) when genuinely needed. minWidth 640 only keeps narrow screens scrolling sideways. */}
            <Box sx={{ overflowX: 'auto', mt: 1 }}>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', tableLayout: 'fixed', width: '100%', minWidth: 640 }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: 'text.primary', width: '27%', p: 1.25 }}>Method · Đường dẫn</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.primary', width: '33%', p: 1.25 }}>Tham số chính</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.primary', width: '40%', p: 1.25 }}>Phản hồi / cách màn hình dùng</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tech.api.map((row, index) => (
                    <TableRow key={`${row.method}-${row.path}-${index}`}>
                      <TableCell sx={{ verticalAlign: 'top', p: 1.25 }}>
                        <Stack spacing={0.75} alignItems='flex-start'>
                          <Chip
                            label={row.method}
                            size='small'
                            variant='outlined'
                            sx={{ fontFamily: 'monospace', fontSize: '0.76rem', fontWeight: 700 }}
                          />
                          <Box
                            component='span'
                            sx={{
                              fontFamily: 'monospace',
                              fontSize: '0.86rem',
                              lineHeight: 1.55,
                              color: 'text.primary',
                              overflowWrap: 'anywhere'
                            }}
                          >
                            {row.path}
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.9rem', lineHeight: 1.6, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>
                        {row.params}
                      </TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.9rem', lineHeight: 1.6, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>
                        {row.response}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </>
        )}

        {tech.files.length > 0 && (
          <>
            {subHead('Thành phần & file chính', 'thanh-phan-file')}
            <Stack direction='row' spacing={0.75} flexWrap='wrap' useFlexGap sx={{ mt: 0.5 }}>
              {tech.files.map(file => (
                <Chip key={file} label={file} size='small' variant='outlined' sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }} />
              ))}
            </Stack>
          </>
        )}

        {tech.quickCheck && (
          <>
            {subHead('Kiểm chứng nhanh', 'kiem-chung-nhanh')}
            <Typography sx={bodySx}>{tech.quickCheck}</Typography>
          </>
        )}
      </>
    )
  }

  const renderFunctionArticle = (fn: DocFunction) => (
    <Box key={fn.code} id={fn.anchor} sx={{ scrollMarginTop: 88 }}>
      <Typography component='h2' className='doc-heading' sx={h2Sx}>
        <Box component='span' sx={{ color: 'text.secondary', fontWeight: 700 }}>
          {fn.code}
        </Box>{' '}
        — {fn.title}
        <Permalink id={fn.anchor} />
      </Typography>

      <Typography sx={bodySx}>{fn.purpose}</Typography>

      <Typography sx={{ ...bodySx, mt: 1.75 }}>
        Để mở chức năng, vào <MenuPath path={fn.menuPath} /> Hoặc bấm{' '}
        {/* VI: Liên kết tới màn hình chức năng thật luôn mở ở tab trình duyệt mới để người dùng đọc tài liệu
            liên tục mà không rời trang hướng dẫn (theo yêu cầu người dùng 2026-12-17).
            EN: Links to the real functional screens always open in a new browser tab so the guide stays open
            while the reader tries the function (user request, 2026-12-17). */}
        <Box
          component='a'
          href={`/${locale}${fn.route}`}
          target='_blank'
          rel='noopener noreferrer'
          sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
        >
          Mở {fn.title.toLowerCase()} ↗
        </Box>{' '}
        (mở ở tab mới).
      </Typography>

      {fn.prerequisites && fn.prerequisites.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Cần chuẩn bị trước
            <Permalink id={`${fn.anchor}-chuan-bi-truoc`} />
          </Typography>
          <Box component='ul' sx={{ m: 0, pl: 3 }}>
            {fn.prerequisites.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        </>
      )}

      {fn.lifecycle && fn.lifecycle.length > 0 && (
        <Stack direction='row' spacing={0.75} alignItems='center' flexWrap='wrap' useFlexGap sx={{ mt: 2 }}>
          <Typography variant='body2' sx={{ fontWeight: 700, fontSize: '0.92rem', color: 'text.primary' }}>
            Vòng đời:
          </Typography>
          {fn.lifecycle.map((state, index) => (
            <Stack key={state} direction='row' spacing={0.75} alignItems='center'>
              {index > 0 && <i className='tabler-arrow-right text-textSecondary' style={{ fontSize: 15 }} />}
              <Chip
                label={state}
                size='small'
                color={index === fn.lifecycle!.length - 1 ? 'primary' : 'default'}
                variant={index === fn.lifecycle!.length - 1 ? 'filled' : 'outlined'}
                sx={{ fontWeight: 600 }}
              />
            </Stack>
          ))}
        </Stack>
      )}

      {fn.actions && fn.actions.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Nút bấm theo trạng thái
            <Permalink id={`${fn.anchor}-nut-theo-trang-thai`} />
          </Typography>
          <Typography sx={bodySx}>
            Nút chỉ xuất hiện khi chứng từ đang ở trạng thái cho phép thao tác đó — vì vậy nút “biến mất” là bình
            thường, không phải lỗi. Rê chuột lên nút để xem chữ đầy đủ; nút đang khoá vẫn đọc được lý do qua dòng
            chú thích hiện khi rê chuột.
          </Typography>
          <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1.5, tableLayout: 'fixed', width: '100%' }}>
            <TableBody>
              {fn.actions.map(row => (
                <TableRow key={row.status}>
                  <TableCell sx={{ width: '27%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{row.status}</TableCell>
                  <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{row.actions}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}

      <Typography component='h3' className='doc-heading' sx={h3Sx}>
        Cách thao tác
        <Permalink id={`${fn.anchor}-cach-thao-tac`} />
      </Typography>
      <Box component='ol' sx={{ m: 0, pl: 3.25 }}>
        {fn.steps.map((step, index) => (
          <Box component='li' key={`${fn.code}-step-${index}`} sx={{ ...bodySx, pl: 0.75, mb: 1.1, '&::marker': { fontWeight: 700, color: 'text.primary' } }}>
            <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
              {step.title}.
            </Box>{' '}
            {step.detail}
          </Box>
        ))}
      </Box>

      {fn.fields && fn.fields.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Các trường quan trọng — sửa được hay chỉ xem
            <Permalink id={`${fn.anchor}-cac-truong-quan-trong`} />
          </Typography>
          <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 0.5, tableLayout: 'fixed', width: '100%' }}>
            <TableBody>
              {fn.fields.map(field => (
                <TableRow key={field.name}>
                  <TableCell sx={{ width: '27%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{field.name}</TableCell>
                  <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{field.detail}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}

      <Typography component='h3' className='doc-heading' sx={h3Sx}>
        Khi nào dùng
        <Permalink id={`${fn.anchor}-khi-nao-dung`} />
      </Typography>
      <Box component='ul' sx={{ m: 0, pl: 3 }}>
        {fn.when.map(item => (
          <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
            {item}
          </Box>
        ))}
      </Box>

      {fn.outcome && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Làm xong sẽ thấy gì
            <Permalink id={`${fn.anchor}-lam-xong-se-thay-gi`} />
          </Typography>
          <Typography sx={bodySx}>{fn.outcome}</Typography>
        </>
      )}

      {/* VI: Liên kết xuống — chức năng này là dữ liệu nền/đầu vào của những chức năng nào và đổi dữ liệu ở đây
          sẽ làm thay đổi gì ở các màn hình đó (thiếu mục này thì tài liệu chỉ mô tả từng chức năng đứng lẻ).
          EN: Downstream links — which other functions consume this one as background/input data, and what
          changes there when data here changes (without this section each function reads as standalone). */}
      {fn.impacts && fn.impacts.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Chức năng này ảnh hưởng tới đâu
            <Permalink id={`${fn.anchor}-anh-huong-toi-dau`} />
          </Typography>
          <Box component='ul' sx={{ m: 0, pl: 3 }}>
            {fn.impacts.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        </>
      )}

      {/* VI: Ví dụ minh họa một tình huống nghiệp vụ cụ thể đi xuyên qua nhiều chức năng liên quan.
          EN: One concrete business scenario walking across the related functions. */}
      {fn.scenario && (
        <DocNote title='Ví dụ minh họa'>
          <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.94rem', color: 'text.primary' }}>
            {fn.scenario}
          </Typography>
        </DocNote>
      )}

      {fn.examples && fn.examples.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Tình huống thường gặp
            <Permalink id={`${fn.anchor}-tinh-huong-thuong-gap`} />
          </Typography>
          <Box component='ul' sx={{ m: 0, pl: 3 }}>
            {fn.examples.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        </>
      )}

      <DocNote title='Lưu ý — quy tắc cần nhớ'>
        <Box component='ul' sx={{ m: 0, pl: 2.25 }}>
          {fn.rules.map(item => (
            <Typography component='li' key={item} variant='body2' sx={{ lineHeight: 1.7, mb: 0.5, fontSize: '0.92rem', color: 'text.primary' }}>
              {item}
            </Typography>
          ))}
        </Box>
      </DocNote>

      {fn.limits.length > 0 && (
        <DocNote title='Giới hạn hiện tại' tone='warning'>
          <Box component='ul' sx={{ m: 0, pl: 2.25 }}>
            {fn.limits.map(item => (
              <Typography component='li' key={item} variant='body2' sx={{ lineHeight: 1.7, mb: 0.5, fontSize: '0.92rem', color: 'text.primary' }}>
                {item}
              </Typography>
            ))}
          </Box>
        </DocNote>
      )}

      {/* VI: Khối chi tiết kỹ thuật theo chuẩn Phần A (điều hướng/giao diện/sơ đồ/API/file/kiểm chứng) — xem renderTechSection.
          EN: Part-A technical block (navigation/wireframe/diagrams/API/files/quick check) — see renderTechSection. */}
      {renderTechSection(fn)}

      {fn.related && fn.related.length > 0 && (
        <Typography variant='body2' sx={{ mt: 2, color: 'text.primary', fontSize: '0.92rem', lineHeight: 1.7 }}>
          <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
            Xem thêm:
          </Box>{' '}
          {fn.related.map((code, index) => {
            const target = functionByCode.get(code)

            return target ? (
              <Box component='span' key={code}>
                {index > 0 && ', '}
                <Box
                  component='a'
                  href={`#${target.anchor}`}
                  onClick={e => {
                    e.preventDefault()
                    scrollToId(target.anchor)
                  }}
                  sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                >
                  {target.title}
                </Box>
              </Box>
            ) : null
          })}
          .
        </Typography>
      )}
    </Box>
  )

  const renderSidebarTree = () => (
    <Stack spacing={0.25}>
      {[
        { id: 'tong-quan', label: 'Tổng quan hệ thống' },
        { id: 'bat-dau-nhanh', label: 'Bắt đầu nhanh' },
        { id: 'quy-uoc-chung', label: 'Quy ước dùng chung' }
      ].map(item => (
        <Box key={item.id} sx={sidebarLinkSx(activeId === item.id)} onClick={() => scrollToId(item.id)}>
          {item.label}
        </Box>
      ))}

      <Box sx={{ px: 1.5, pt: 1.75, pb: 0.5, fontSize: '0.72rem', fontWeight: 800, letterSpacing: 0.8, color: 'text.disabled', textTransform: 'uppercase' }}>
        Luồng nghiệp vụ
      </Box>
      {DOC_WORKFLOWS.map(w => (
        <Box key={w.anchor} sx={sidebarLinkSx(activeId === w.anchor, 1)} onClick={() => scrollToId(w.anchor)}>
          <i className={w.icon} style={{ fontSize: 16 }} />
          {w.title.replace(/^Luồng [A-Z] — /, '')}
        </Box>
      ))}

      {MODULE_GROUPS.map(group => {
        const expanded = expandedGroups[group.title] ?? true

        const groupFns = group.codes
          .map(code => functionByCode.get(code))
          .filter(Boolean)
          .filter(fn => visibleCodes.has(fn!.code))

        if (searching && groupFns.length === 0) return null

        return (
          <Box key={group.title} sx={{ mt: 0.75 }}>
            <Stack
              direction='row'
              alignItems='center'
              spacing={0.5}
              sx={{ ...sidebarLinkSx(false), fontWeight: 700, color: 'text.primary' }}
              onClick={() => setExpandedGroups(prev => ({ ...prev, [group.title]: !prev[group.title] }))}
            >
              <Box
                component='i'
                className='tabler-chevron-right'
                sx={{ fontSize: 15, transition: 'transform .15s ease', transform: expanded ? 'rotate(90deg)' : 'none' }}
              />
              <i className={group.icon} style={{ fontSize: 16, color: primary }} />
              <Box sx={{ flex: 1 }}>{group.title}</Box>
              <Box
                component='a'
                onClick={e => {
                  e.stopPropagation()
                  scrollToId(`nhom-${group.codes[0].toLowerCase()}`)
                }}
                sx={{ color: 'primary.main', fontSize: '0.78rem', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Mở mục
              </Box>
            </Stack>
            <Collapse in={expanded} timeout={180}>
              <Stack spacing={0.25} sx={{ mt: 0.25 }}>
                {groupFns.map(fn => (
                  <Box
                    key={fn!.code}
                    sx={sidebarLinkSx(activeId === fn!.anchor, 1)}
                    onClick={() => scrollToId(fn!.anchor)}
                  >
                    <Box component='span' sx={{ fontWeight: activeId === fn!.anchor ? 700 : 600 }}>
                      {fn!.code}
                    </Box>{' '}
                    {fn!.title}
                  </Box>
                ))}
              </Stack>
            </Collapse>
          </Box>
        )
      })}

      <Divider sx={{ my: 1.75 }} />
      {[
        { id: 'pham-vi-he-thong', label: 'Phạm vi: chưa có trên giao diện' },
        { id: 'thuat-ngu', label: 'Thuật ngữ nghiệp vụ' },
        { id: 'xu-ly-su-co', label: 'Xử lý sự cố thường gặp' },
        { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' }
      ].map(item => (
        <Box key={item.id} sx={sidebarLinkSx(activeId === item.id)} onClick={() => scrollToId(item.id)}>
          {item.label}
        </Box>
      ))}

      <Box sx={{ px: 1.5, pt: 2.25 }}>
        <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.88rem', color: 'text.primary' }}>
          Mẹo: gõ từ khoá vào ô tìm kiếm trên thanh header để lọc nhanh các mục chức năng, rồi bấm vào mục trong
          cây này để nhảy tới.
        </Typography>
      </Box>
    </Stack>
  )

  const prevNextHeader = (
    <Stack direction='row' spacing={1} alignItems='center' sx={{ fontSize: '0.88rem', fontWeight: 600, color: 'text.primary' }}>
      {prevItem && (
        <>
          <Box
            component='a'
            onClick={() => scrollToId(prevItem.id)}
            sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
          >
            ← {prevItem.label}
          </Box>
          <Box component='span'>|</Box>
        </>
      )}
      {nextItem && (
        <Box
          component='a'
          onClick={() => scrollToId(nextItem.id)}
          sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
        >
          {nextItem.label} →
        </Box>
      )}
    </Stack>
  )

  return (
    <Box sx={{ bgcolor: 'background.paper', color: 'text.primary', minHeight: '100vh' }}>
      {/* Header riêng của trang tài liệu (kiểu header Odoo docs) */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}
      >
        <Stack
          direction='row'
          spacing={2}
          alignItems='center'
          justifyContent='space-between'
          sx={{ height: 64, px: { xs: 2, md: 3.5 }, maxWidth: 1330, mx: 'auto' }}
        >
          <Stack direction='row' spacing={1.25} alignItems='center' sx={{ flexShrink: 0 }}>
            <Box
              component='img'
              src='/images/icons/erp.png'
              alt='Txuq'
              sx={{ width: 30, height: 30, borderRadius: 1, objectFit: 'contain' }}
            />
            <Typography sx={{ fontWeight: 800, fontSize: '1.08rem' }}>
              Txuq <Box component='span' sx={{ color: 'text.secondary', fontWeight: 500 }}>docs</Box>
            </Typography>
            <Chip label='Hướng dẫn sử dụng ERP' size='small' variant='outlined' sx={{ fontWeight: 600, display: { xs: 'none', md: 'flex' } }} />
          </Stack>

          {/* VI: Ô tìm kiếm canh phải ở cuối hàng header (justifyContent space-between trên hàng thay cho mx auto
              canh giữa trước đây — theo yêu cầu người dùng 2026-12-19; không dùng ml auto vì margin trái 16px do
              spacing của Stack áp cho phần tử con đè mất auto margin): vẫn giãn tối đa 460px như cũ nhưng mép
              phải ghim sát mép phải hàng header, thẳng hàng với mép phải của khối nội dung bên dưới.
              EN: Search box right-aligned at the end of the header row (justifyContent space-between on the row
              instead of the previous centered mx auto — per user request on 2026-12-19; ml auto is not used
              because the Stack's spacing margin-left on children overrides it): still flexes up to 460px, but its
              right edge pins to the header row's right edge, in line with the content block below. */}
          <TextField
            size='small'
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='Tìm trong tài liệu… (đối soát, nhập kho, trả lương…)'
            sx={{ flex: 1, maxWidth: 460, display: { xs: 'none', sm: 'flex' } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <i className='tabler-search' />
                </InputAdornment>
              ),
              endAdornment: query ? (
                <InputAdornment position='end'>
                  <IconButton size='small' onClick={() => setQuery('')} aria-label='Xoá tìm kiếm'>
                    <i className='tabler-x' style={{ fontSize: 16 }} />
                  </IconButton>
                </InputAdornment>
              ) : undefined
            }}
          />

          {/* VI: Header tài liệu không còn nút In trang và nút "Mở ứng dụng ERP" (bỏ theo yêu cầu người dùng
              2026-12-17) — liên kết tới màn hình chức năng thật trong nội dung vẫn mở ở tab mới tại chỗ từng chức năng.
              EN: The docs header no longer carries a Print button or an "Open ERP app" button (removed at the user's
              request on 2026-12-17) — links to the real functional screens inside the guide still open in a new tab
              at each function section. */}
        </Stack>
        {/* Ô tìm kiếm riêng cho màn hình hẹp */}
        <Box sx={{ display: { xs: 'block', sm: 'none' }, px: 2, pb: 1.5 }}>
          <TextField
            size='small'
            fullWidth
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='Tìm trong tài liệu…'
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <i className='tabler-search' />
                </InputAdornment>
              )
            }}
          />
        </Box>
      </Box>

      {/* VI: Panel trái (350px) + content (tối đa 980px) là MỘT khối chung bề ngang 1330px và được canh giữa
          trang như một khối duy nhất (mx auto ở container này), không phải chỉ content tự canh giữa trong cột
          của nó. Hàng header phía trên cũng dùng cùng bề ngang 1330px canh giữa để thẳng hàng với khối. (Số đo
          từ 2026-12-19: panel trái +20px thành 350px, cột nội dung −20px thành tối đa 980px theo yêu cầu người dùng —
          khối chung giữ nguyên 1330px.)
          EN: The left panel (350px) + content (max 980px) form ONE combined 1330px-wide block centered on the
          page as a single unit (mx auto on this container), not content centered alone inside its column. The
          header row above uses the same centered 1330px width to align with the block. (Sizes since 2026-12-19:
          left panel +20px to 350px, content column −20px to max 980px per user request — the combined block
          stays 1330px.) */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '350px minmax(0, 1fr)' },
          maxWidth: 1330,
          mx: 'auto',
          alignItems: 'start'
        }}
      >
        {/* Sidebar cây mục lục */}
        <Box
          sx={{
            display: { xs: 'none', lg: 'block' },
            position: 'sticky',
            top: 64,
            height: 'calc(100vh - 64px)',
            overflowY: 'auto',
            borderRight: '1px solid',
            borderColor: 'divider',

            // VI: Padding trái của panel tăng thêm 5px (14px -> 19px) so với padding phải giữ nguyên 14px,
            //     để text trong panel cách mép trái khối cân hơn với lề phải của content (15px).
            // EN: Panel left padding grows by 5px (14px -> 19px) while right padding stays 14px, so panel text
            //     sits relative to the block's left edge in better balance with content's 15px right edge.
            pl: '19px',
            pr: 1.75,
            py: 3
          }}
        >
          <Typography variant='overline' sx={{ px: 1.5, fontWeight: 800, color: 'text.secondary', letterSpacing: 0.8 }}>
            Tài liệu người dùng
          </Typography>
          <Box sx={{ mt: 1.25 }}>{renderSidebarTree()}</Box>
        </Box>

        {/* Cột nội dung */}
        <Box
          sx={{
            minWidth: 0,

            // VI: Trên desktop (từ lg, khi hiện panel trái 350px), text content cách mép phải của panel trái
            //     khoảng 15px (pl 15px + bỏ canh giữa mx auto ở lg để khoảng cách luôn đúng 15px ở mọi bề rộng);
            //     padding phải cũng giảm xuống 15px ở lg cho cân với phía trái (panel cách mép trái khối ~14px,
            //     text cách panel 15px) thay vì 48px như trước. Dưới lg không có panel nên giữ padding ngang
            //     20px (xs) / 48px (md) như cũ.
            // EN: On desktop (lg and up, with the 350px left panel shown), content text sits about 15px from
            //     the panel's right edge (pl 15px + mx auto disabled at lg so the gap stays 15px at any width);
            //     right padding also drops to 15px at lg to balance the left side (panel text ~14px from the
            //     block's left edge, content text 15px from the panel) instead of the previous 48px. Below lg
            //     there is no panel, so the previous 20px (xs) / 48px (md) side padding is kept.
            pl: { xs: 2.5, md: 6, lg: '15px' },
            pr: { xs: 2.5, md: 6, lg: '15px' },
            py: 3.5,
            maxWidth: 980,
            width: '100%',
            mx: { xs: 'auto', lg: 0 },

            // VI: Canh đều hai bên (justify) cho thân bài trong cột nội dung: mọi đoạn văn (<p>) và dòng
            //     danh sách/bước thao tác (<li>) dàn đều sát mép trái lẫn mép phải cột chữ. Tiêu đề (h1–h3),
            //     sidebar, breadcrumb và các ô bảng không nằm trong selector này nên giữ nguyên canh trái.
            // EN: Justify body text in the content column: every paragraph (<p>) and list/step item (<li>)
            //     spreads flush to both the left and right text edges. Headings (h1–h3), the sidebar,
            //     breadcrumb and table cells are outside this selector and stay left-aligned.
            '& p, & li': { textAlign: 'justify' }
          }}
        >
          {/* Breadcrumb + previous/next */}
          <Stack direction='row' justifyContent='space-between' alignItems='flex-start' flexWrap='wrap' gap={1.5} sx={{ mb: 1 }}>
            <Typography variant='body2' sx={{ fontSize: '0.88rem', color: 'text.primary' }}>
              <Box
                component='a'
                onClick={() => scrollToId('tong-quan')}
                sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
              >
                Txuq docs
              </Box>{' '}
              » Tài liệu người dùng
              {activeItem?.parent && (
                <>
                  {' '}
                  »{' '}
                  <Box
                    component='a'
                    onClick={() => {
                      if (activeId.startsWith('nhom-')) return
                      const code = DOC_FUNCTIONS.find(fn => fn.anchor === activeId)?.code
                      const gid = code ? groupAnchorByFunctionCode.get(code) : undefined

                      if (gid) scrollToId(gid)
                    }}
                    sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                  >
                    {activeItem.parent}
                  </Box>
                </>
              )}{' '}
              » <Box component='span' sx={{ color: 'text.primary', fontWeight: 600 }}>{activeItem?.label}</Box>
            </Typography>
            {prevNextHeader}
          </Stack>

          {searching && (
            <DocNote title={`Kết quả tìm kiếm “${query.trim()}”`}>
              <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                Tìm thấy {visibleFunctions.length}/{DOC_FUNCTIONS.length} chức năng. Các mục không khớp đã được ẩn
                khỏi nội dung và cây mục lục —{' '}
                <Box
                  component='a'
                  onClick={() => setQuery('')}
                  sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                >
                  xoá bộ lọc
                </Box>{' '}
                để xem toàn bộ tài liệu.
              </Typography>
            </DocNote>
          )}

          {/* Mục lục dạng cuộn ngang cho màn hình hẹp / tablet */}
          <Stack
            direction='row'
            spacing={1}
            sx={{ display: { xs: 'flex', lg: 'none' }, overflowX: 'auto', pb: 1.25, mb: 1, maxWidth: '100%' }}
            useFlexGap
          >
            {[
              { id: 'tong-quan', label: 'Tổng quan' },
              { id: 'bat-dau-nhanh', label: 'Bắt đầu nhanh' },
              { id: 'quy-uoc-chung', label: 'Quy ước chung' },
              ...DOC_WORKFLOWS.map(w => ({ id: w.anchor, label: w.title.replace(/^Luồng [A-Z] — /, '') })),
              ...MODULE_GROUPS.map(g => ({ id: `nhom-${g.codes[0].toLowerCase()}`, label: g.title })),
              { id: 'pham-vi-he-thong', label: 'Phạm vi' },
              { id: 'thuat-ngu', label: 'Thuật ngữ' },
              { id: 'xu-ly-su-co', label: 'Xử lý sự cố' },
              { id: 'cau-hoi-thuong-gap', label: 'FAQ' }
            ].map(item => (
              <Chip
                key={item.id}
                label={item.label}
                size='small'
                clickable
                color={activeId === item.id ? 'primary' : 'default'}
                variant={activeId === item.id ? 'filled' : 'outlined'}
                onClick={() => scrollToId(item.id)}
                sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}
              />
            ))}
          </Stack>

          <Stack spacing={0}>
            {/* ── Tổng quan ─────────────────────────────────────────────────── */}
            <Box id='tong-quan' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h1' className='doc-heading' sx={{ fontWeight: 800, color: 'text.primary', fontSize: '2.15rem', lineHeight: 1.25, mt: 0.5 }}>
                Hướng dẫn sử dụng hệ thống ERP Txuq
                <Permalink id='tong-quan' />
              </Typography>
              <Typography sx={{ ...bodySx, fontSize: '1.06rem', mt: 1.5 }}>
                Hệ thống hoạch định nguồn lực doanh nghiệp (ERP) gồm các phân hệ kế toán, mua hàng, bán hàng,
                kho bãi, nhân sự, bảng lương và bộ báo cáo kế toán trên một nền tảng thống nhất. Tài liệu này giới
                thiệu từng chức năng và hướng dẫn thao tác cụ thể trên giao diện: tổng quan hệ thống, thiết lập
                nền ban đầu, quy ước dùng chung, quy trình thao tác từng bước, các luồng nghiệp vụ đầu-cuối và
                cách xử lý sự cố thường gặp.
              </Typography>

              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Tổng quan hệ thống
                <Permalink id='tong-quan-he-thong' />
              </Typography>
              <Typography sx={bodySx}>
                Toàn bộ dữ liệu của doanh nghiệp nằm trên một hệ thống chung: hồ sơ nhân viên, đơn hàng, phiếu
                kho, hoá đơn, chứng từ thanh toán và sổ sách kế toán đều nhìn thấy nhau. Vì vậy một nghiệp vụ chỉ
                ghi nhận đúng một lần ở nơi phát sinh, rồi các phân hệ khác dùng lại chứng từ đó cho việc tiếp
                theo — đơn mua sinh phiếu nhập kho và hoá đơn mua, đơn bán sinh phiếu giao và hoá đơn bán, phiếu
                lương trả tiền qua sổ nhật ký, chứng từ thanh toán mới gắn được vào hoá đơn đã ghi sổ. Mọi thao
                tác đều được kiểm tra quy tắc trước khi ghi (bút toán có cân bằng không, còn tồn kho không, chứng
                từ đang ở trạng thái nào, ngày có thuộc kỳ đã khoá không…) nên khi bị chặn, hệ thống luôn hiện lý
                do cụ thể ngay dưới tiêu đề trang để sửa đúng điểm.
              </Typography>
              <Typography sx={{ ...bodySx, mt: 1.25 }}>
                Ba nguyên tắc xuyên suốt giúp đọc cả hệ thống:
              </Typography>
              <Box component='ul' sx={{ m: 0, mt: 1, pl: 3 }}>
                {[
                  'Chứng từ tự sinh, người dùng không tạo tay: xác nhận/phê duyệt một đơn mua sẽ tự sinh phiếu nhập nháp, xác nhận một đơn bán tự sinh phiếu giao nháp, lập hoá đơn chỉ lấy phần hàng đã nhận/đã giao và chưa lập hoá đơn, trả lương tự sinh chứng từ thanh toán cho từng dòng phải trả. Đừng tự nhập bút toán thay cho các bước này vì sẽ làm lệch liên kết giữa đơn, kho và sổ.',
                  'Tiền và hàng tách bạch: giao/nhập hàng xong là tồn kho đổi, nhưng hoá đơn phải lập riêng từ đơn; tiền thu/chi xong phải đối soát với hoá đơn thì hoá đơn mới hết nợ. Có hàng về kho chưa chắc đã có hoá đơn, có tiền về ngân hàng chưa chắc hoá đơn đã hết nợ — hai việc này không tự thay nhau.',
                  'Sửa sai có đường riêng theo trạng thái: chứng từ nháp sửa trực tiếp (hoá đơn nháp sửa dòng hàng ngay ở tab “Chi tiết hoá đơn”); chứng từ đã ghi sổ phải đưa về nháp trước — riêng hoá đơn và phiếu lương, đối soát với chứng từ thanh toán bị gỡ khi về nháp (chứng từ thanh toán giữ nguyên) và chỉ gắn lại được sau khi ghi sổ/xác nhận lại bằng Đối soát hoặc Thanh toán, không tự về Đã thanh toán/Đã trả (xem Luồng H); phiếu kho đã hoàn thành sửa bằng phiếu trả ngược. Mỗi trang chức năng đều có bảng “Nút bấm theo trạng thái” cho biết lúc nào làm được việc gì.'
                ].map(item => (
                  <Box component='li' key={item} sx={{ ...bodySx, mb: 0.75, pl: 0.5 }}>
                    {item}
                  </Box>
                ))}
              </Box>
              <Typography sx={{ ...bodySx, mt: 1.25 }}>
                Tài liệu này đi theo đúng thứ tự menu trên ứng dụng. Mỗi chức năng gồm: cần chuẩn bị gì, mở ở
                đâu, nút bấm theo từng trạng thái, cách thao tác từng bước, các trường sửa được hay chỉ xem, làm
                xong sẽ thấy gì kèm chứng từ nào tự sinh ra, và các tình huống thường gặp.
              </Typography>
              <Typography sx={{ ...bodySx, mt: 1.25 }}>
                Hệ thống hiện có <strong>{DOC_FUNCTIONS.length} chức năng</strong> trên giao diện, chia thành{' '}
                {MODULE_GROUPS.length} phân hệ:
              </Typography>
              <Box component='ul' sx={{ m: 0, mt: 1, pl: 3 }}>
                {MODULE_GROUPS.map(group => (
                  <Box component='li' key={group.title} sx={{ ...bodySx, mb: 0.75, pl: 0.5 }}>
                    <Box
                      component='a'
                      onClick={() => scrollToId(`nhom-${group.codes[0].toLowerCase()}`)}
                      sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      {group.title}
                    </Box>{' '}
                    — {group.note} ({group.codes.join(', ')}).
                  </Box>
                ))}
              </Box>

              {/* VI: Bản đồ hệ thống trực quan — chuỗi giá trị từ dữ liệu nền tới sổ sách, hai nhánh
                  mua–bán–kho và nhân sự–lương hội tụ ở chứng từ tiền (dữ liệu SYSTEM_MAP trong docsData).
                  EN: Visual system map — the value chain from foundation data to books, with the
                  purchase–sales–warehouse and HR–payroll branches converging at payment documents. */}
              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Bản đồ hệ thống — một nghiệp vụ chảy qua các phân hệ như thế nào
                <Permalink id='ban-do-he-thong' />
              </Typography>
              <Typography sx={bodySx}>
                Sơ đồ dưới đây là khung xương của toàn bộ tài liệu: đọc từ trái sang phải để thấy chứng từ nào sinh ra
                chứng từ nào (các luồng A–I ở mục sau là bản chi tiết của từng đoạn trên bản đồ này).
              </Typography>
              <BusinessDiagram nodes={SYSTEM_MAP} />
              <Typography sx={{ ...bodySx, mt: 1.25 }}>{SYSTEM_MAP_NOTE}</Typography>
            </Box>

            {/* ── Bắt đầu nhanh ─────────────────────────────────────────────── */}
            <Box id='bat-dau-nhanh' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Bắt đầu nhanh
                <Permalink id='bat-dau-nhanh' />
              </Typography>
              <Typography sx={bodySx}>
                Trước khi phát sinh chứng từ đầu tiên, hãy thiết lập dữ liệu nền theo đúng thứ tự dưới đây. Bỏ qua
                bước nền là nguyên nhân phổ biến nhất của lỗi “không có dữ liệu để chọn” trên các form sau này.
              </Typography>
              <Box component='ol' sx={{ m: 0, mt: 1.5, pl: 3.25 }}>
                {SETUP_STEPS.map(step => (
                  <Box component='li' key={step.title} sx={{ ...bodySx, pl: 0.75, mb: 1.1, '&::marker': { fontWeight: 700, color: 'text.primary' } }}>
                    <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {step.title.replace(/^Bước \d+ — /, '')}.
                    </Box>{' '}
                    {step.detail}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ── Quy ước dùng chung ────────────────────────────────────────── */}
            <Box id='quy-uoc-chung' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Quy ước dùng chung
                <Permalink id='quy-uoc-chung' />
              </Typography>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Đọc danh sách chuẩn
                <Permalink id='doc-danh-sach' />
              </Typography>
              <Box component='ul' sx={{ m: 0, pl: 3 }}>
                {[
                  'Thanh công cụ luôn theo thứ tự: nút Tải lại → nút Tạo mới (ở các trang có tạo mới) → ô tìm kiếm → bộ lọc phụ (trạng thái, ngày…). Gõ tìm kiếm, hệ thống chờ một nhịp ngắn rồi mới tìm theo từ khoá mới nhất và đưa về trang đầu.',
                  'Chuyển trang diễn ra mượt mà: dữ liệu cũ mờ đi kèm vạch tiến trình nhỏ trong lúc tải trang mới. STT đếm liên tục qua các trang (trang 2 bắt đầu từ số tiếp theo), không phải mã của bản ghi. Cỡ trang thường là 20 dòng; Nhân viên 3 dòng/trang; Phiếu lương 3 phiếu mỗi trang trên tối đa 100 phiếu mới nhất (ngoại lệ riêng của trang này); Đối soát không phân trang mà tải tối đa 200 dòng còn mở mỗi lần. Nếu xoá/lưu trữ hết dòng cuối của một trang, hệ thống tự lùi về trang hợp lệ cuối cùng thay vì để bảng trống.',
                  'Bấm vào một dòng của bảng để mở chi tiết; sửa xong bấm Lưu (icon đĩa mềm ở đầu trang chi tiết). Ở các trang danh mục có công tắc “Hiển thị đã lưu trữ”: tắt là chỉ hiện bản ghi đang dùng, bật là hiện cả bản ghi đã ngừng dùng. Thùng rác ở trang danh mục là lưu trữ (ngưng dùng, giữ lịch sử), không phải xoá hẳn.',
                  'Cột Trạng thái ở danh sách là một khối nhỏ ôm sát chữ canh giữa cột, hiện đúng chữ hệ thống cấp cho dòng đó nhưng đã ép về chữ thường (ví dụ draft, posted, purchase, done) — ở trang danh mục nó hiện true (đang dùng) hoặc false (đã lưu trữ). Đây là mã ngắn gọn, không phải câu tiếng Việt; bảng dịch ở mục ngay dưới giúp đọc nhanh. Ở trang chi tiết, cùng trạng thái được trình bày bằng thanh nhiều đoạn tiếng Việt dễ đọc hơn (ví dụ Nháp → Đã ghi sổ → Đã huỷ). Riêng trang Hoá đơn có thêm cột Thanh toán đã dịch sẵn tiếng Việt — đừng nhầm hai cột này.',
                  'Ẩn/hiện cột trên bảng: nút “Chọn cột hiển thị” (icon cột bảng) ở ô cuối hàng tiêu đề của mọi bảng danh sách/bảng dòng — bấm để tick/bỏ tick các cột muốn xem (cột khoá như STT luôn tick sẵn và không tắt được; lựa chọn chỉ có hiệu lực trong phiên trang hiện tại). Nút này canh phải sát mép phải của bảng, cách lề ngoài bằng với các nút ở header của trang. Ẩn cột chỉ ẩn hiển thị — dữ liệu cột ẩn vẫn được gửi đi khi lưu và vẫn tham gia tính toán (ví dụ cân bằng bút toán vẫn tính trên mọi cột đã ẩn).'
                ].map(item => (
                  <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                    {item}
                  </Box>
                ))}
              </Box>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Cách hệ thống tính số — ai tính, trang nào cho ra kết quả
                <Permalink id='cach-he-thong-tinh-so' />
              </Typography>
              <Box component='ul' sx={{ m: 0, pl: 3 }}>
                {[
                  'Giao diện chỉ trình bày và thu thập dữ liệu nhập; mọi phép tính giá trị (thuế, tổng tiền, số dư, ngày công, dòng lương…) đều do hệ thống nền tính khi lưu/ghi sổ/đọc dữ liệu. Vì vậy sửa một con số trên màn hình chi tiết (ví dụ tổng đơn hàng) thường không có tác dụng — hãy sửa dữ liệu đầu vào (số lượng, đơn giá, thuế, quy tắc…) rồi lưu lại để hệ thống tính lại.',
                  'Chấm công (F-02) là ngoại lệ dễ hiểu nhầm: giờ thường/tăng ca trên lưới do hệ thống nền phân loại theo quy tắc thời gian ngay khi đọc dữ liệu (chạy thử để tính, không ghi lại ca), nên mở trang là thấy số đã phân loại theo từng loại công và đoạn cửa sổ giờ (ca đêm) — không cần bấm nút “tính lại” nào. Lưới cố ý không hiện giờ thiếu của ngày; xem giải thích ở bài Chấm công.',
                  'Tiền không tự hết nợ và hàng không tự thành hoá đơn: phiếu kho xác nhận xong chỉ đổi tồn kho và cột đã nhận/đã giao trên đơn; hoá đơn phải lập riêng từ đơn (phần đã nhận/giao), và công nợ chỉ giảm khi chứng từ thanh toán đã đối soát thật với hoá đơn. Đây là nguyên tắc xuyên suốt các luồng A và B.',
                  'Không trang nào tự sửa chứng từ ở trạng thái đã khoá: sửa sai luôn đi theo vòng đời — đưa về nháp (hoặc đặt lại/huỷ) ở chính chứng từ đó, sửa dữ liệu nguồn ở trang nền, hoặc lập chứng từ bù (phiếu trả hàng/chứng từ hoàn trả) tuỳ loại. Phiếu lương đã lập là chỉ đọc; muốn đổi kỳ lương thì sửa ở nguồn (chấm công đã xác nhận, đơn nghỉ đã duyệt, quy tắc lương) rồi lập lại phiếu của kỳ chưa trả lương.',
                  'Khối “Chi tiết kỹ thuật” ở cuối mỗi bài dùng các từ kỹ thuật (API, envelope, payload, DTO, Mermaid, dryRun…). Đọc nhanh như sau: API là đường gọi dữ liệu giữa giao diện và hệ thống nền; envelope là cách hệ thống nền gói kết quả trả về (có khi bọc trong một lớp “data”, có khi trả thẳng mảng/danh sách — trang kỹ thuật luôn ghi rõ từng endpoint); payload là gói dữ liệu giao diện gửi đi khi lưu; dryRun là chế độ chạy thử không ghi dữ liệu; Mermaid là cú pháp vẽ sơ đồ xử lý dạng văn bản. Người dùng cuối không cần thuộc các từ này để thao tác — chỉ cần đọc các mục thao tác/quy tắc phía trên khối kỹ thuật.'
                ].map(item => (
                  <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                    {item}
                  </Box>
                ))}
              </Box>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Đọc mã trạng thái ở danh sách
                <Permalink id='doc-ma-trang-thai' />
              </Typography>
              <Typography sx={bodySx}>
                Cột Trạng thái ở danh sách hiện mã ngắn gọn bằng chữ thường. Bảng dưới đây dịch các mã thường gặp;
                ở trang chi tiết bạn sẽ thấy các trạng thái này được viết đầy đủ bằng tiếng Việt trên thanh trạng thái.
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1.5, tableLayout: 'fixed', width: '100%' }}>
                <TableBody>
                  {STATUS_CODE_GUIDE.map(item => (
                    <TableRow key={item.code}>
                      <TableCell sx={{ width: '14%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{item.code}</TableCell>
                      <TableCell sx={{ width: '48%', ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{item.meaning}</TableCell>
                      <TableCell sx={{ width: '38%', ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', color: 'text.secondary', overflowWrap: 'anywhere', p: 1.25 }}>{item.where}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Ý nghĩa các nút
                <Permalink id='y-nghia-nut' />
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', tableLayout: 'fixed', width: '100%' }}>
                <TableBody>
                  {[
                    { icon: 'tabler-device-floppy', text: 'Lưu — ghi dữ liệu đang nhập (một số trang còn có Ghi sổ riêng bằng icon ổ khoá).' },
                    { icon: 'tabler-lock', text: 'Ghi sổ — khoá chứng từ thành sổ chính thức và cấp số chứng từ.' },
                    { icon: 'tabler-arrow-back-up', text: 'Đưa về nháp / Đặt lại — mở lại chứng từ để sửa, đối soát cũ vẫn giữ tới khi sửa số liệu nhạy cảm.' },
                    { icon: 'tabler-ban', text: 'Huỷ — chuyển chứng từ sang đã huỷ (thường có hộp thoại xác nhận).' },
                    { icon: 'tabler-trash', text: 'Xoá hẳn (chứng từ đã huỷ) hoặc Lưu trữ ngừng dùng (danh mục) tuỳ ngữ cảnh.' },
                    { icon: 'tabler-refresh', text: 'Tải lại — tải lại dữ liệu mới nhất của trang hiện tại.' },
                    { icon: 'tabler-send', text: 'Gửi — gửi yêu cầu báo giá/báo giá cho đối tác (chuyển sang trạng thái Đã gửi).' },
                    { icon: 'tabler-check', text: 'Xác nhận — xác nhận đơn hàng, xác nhận phiếu kho, phê duyệt, hoặc ghi sổ chứng từ thanh toán (tuỳ trang).' },
                    { icon: 'tabler-clock', text: 'Yêu cầu phê duyệt — chuyển đơn mua sang chờ cấp duyệt.' },
                    { icon: 'tabler-user-check', text: 'Phê duyệt — cấp duyệt đồng ý, đơn mua được xác nhận luôn.' },
                    { icon: 'tabler-file-invoice', text: 'Tạo hoá đơn — lập hoá đơn bán/mua từ đơn đã xác nhận.' },
                    { icon: 'tabler-plus', text: 'Tạo mới — mở form trống để lập chứng từ/hồ sơ mới.' },
                    { icon: 'tabler-arrow-left', text: 'Quay lại — về đúng danh sách đã mở chi tiết này.' }
                  ].map(item => (
                    <TableRow key={item.icon}>
                      <TableCell sx={{ width: 64, textAlign: 'center' }}>
                        <i className={item.icon} style={{ fontSize: 19 }} />
                      </TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, overflowWrap: 'anywhere', p: 1.25 }}>{item.text}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <DocNote title='Lưu ý'>
                <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                  Mọi nút icon đều có tooltip khi rê chuột và nhãn trợ năng tường minh. Panel “Lịch sử trên trang” ở
                  bên phải các màn hình chức năng ghi lại thao tác của bạn ngay trên trang đó trong phiên trình
                  duyệt — kéo viền dọc để chỉnh độ rộng (240–640px), đóng/mở bằng nút ở góc phải trên cùng hàng
                  tiêu đề. Nút này luôn đứng đúng một vị trí ở cả danh sách lẫn màn hình chi tiết/tạo mới khi
                  chuyển qua lại (ghim ở góc phải trên cùng, không nhảy theo cụm nút hành động). Riêng bốn trang
                  Bốn trang Báo cáo không có panel này.
                </Typography>
              </DocNote>
            </Box>

            {/* ── Luồng nghiệp vụ ───────────────────────────────────────────── */}
            {DOC_WORKFLOWS.map(workflow => (
              <Box key={workflow.anchor} id={workflow.anchor} sx={{ scrollMarginTop: 88 }}>
                <Typography component='h2' className='doc-heading' sx={h2Sx}>
                  {workflow.title}
                  <Permalink id={workflow.anchor} />
                </Typography>
                <Typography sx={bodySx}>{workflow.summary}</Typography>
                {workflow.diagram && workflow.diagram.length > 0 && (
                  <>
                    <Typography component='h3' className='doc-heading' sx={h3Sx}>
                      Sơ đồ nghiệp vụ
                      <Permalink id={`${workflow.anchor}-so-do-nghiep-vu`} />
                    </Typography>
                    <Typography sx={bodySx}>
                      Nhìn nhanh toàn bộ chuỗi chứng từ/trạng thái của luồng theo thứ tự xử lý (số trong nút là thứ tự
                      các bước chi tiết ngay dưới sơ đồ; dòng nhỏ bắt đầu bằng ↳ là nhánh phụ hay gặp như backorder,
                      thanh toán một phần):
                    </Typography>
                    <BusinessDiagram nodes={workflow.diagram} />
                    {workflow.diagramNote && <Typography sx={{ ...bodySx, mt: 1.25 }}>{workflow.diagramNote}</Typography>}
                  </>
                )}
                {workflow.image && (
                  <Box sx={{ mt: 2 }}>
                    <Box
                      component='img'
                      src={workflow.image.src}
                      alt={workflow.image.caption}
                      sx={{ display: 'block', maxWidth: '100%', height: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: '2px' }}
                    />
                    <Typography sx={{ ...bodySx, mt: 0.75, color: 'text.secondary', fontStyle: 'italic' }}>
                      {workflow.image.caption}
                    </Typography>
                  </Box>
                )}
                <Box component='ol' sx={{ m: 0, mt: 1.5, pl: 3.25 }}>
                  {workflow.steps.map(step => (
                    <Box component='li' key={step.title} sx={{ ...bodySx, pl: 0.75, mb: 1.1, '&::marker': { fontWeight: 700, color: 'text.primary' } }}>
                      <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {step.title.replace(/^\d+\.\s*/, '')}.
                      </Box>{' '}
                      {step.detail}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}

            {/* ── Từng chức năng theo nhóm ──────────────────────────────────── */}
            {MODULE_GROUPS.map(group => {
              const fns = group.codes
                .map(code => functionByCode.get(code))
                .filter((fn): fn is DocFunction => Boolean(fn))
                .filter(fn => visibleCodes.has(fn.code))

              if (searching && fns.length === 0) return null

              return (
                <Box key={group.title} id={`nhom-${group.codes[0].toLowerCase()}`} sx={{ scrollMarginTop: 88 }}>
                  <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 7 }}>
                    {group.title}
                    <Permalink id={`nhom-${group.codes[0].toLowerCase()}`} />
                  </Typography>
                  <Typography sx={bodySx}>{group.note}</Typography>
                  <Stack spacing={0}>{fns.map(renderFunctionArticle)}</Stack>
                </Box>
              )
            })}

            {searching && visibleFunctions.length === 0 && (
              <DocNote title='Không có kết quả phù hợp' tone='warning'>
                <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                  Không tìm thấy chức năng nào khớp “{query.trim()}”. Thử từ khoá khác (ví dụ: “kho”, “lương”, “hoá
                  đơn”) hoặc xoá bộ lọc để xem toàn bộ tài liệu.
                </Typography>
              </DocNote>
            )}

            {/* ── Phạm vi hệ thống ──────────────────────────────────────────── */}
            <Box id='pham-vi-he-thong' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Phạm vi hệ thống — phần chưa có trên giao diện
                <Permalink id='pham-vi-he-thong' />
              </Typography>
              <Typography sx={bodySx}>
                Hệ thống đã có sẵn nhiều năng lực nghiệp vụ dưới đây ở tầng xử lý dữ liệu nền, nhưng giao diện
                hiện tại chưa mở màn hình/nút riêng cho chúng để bạn tự thao tác. Khi gặp các nghiệp vụ này, hãy
                hiểu là “chưa thao tác được trên giao diện hiện tại” chứ không phải “hệ thống không có chức
                năng” — và đừng cố thực hiện bằng các nút khác trên màn hình (ví dụ tự nhập bút toán thay cho
                phiếu phân bổ chi phí mua hàng) vì có thể làm lệch số liệu kho/sổ. Những việc này cần quản trị
                hệ thống xử lý hoặc chờ bổ sung màn hình.
              </Typography>
              {SYSTEM_SCOPE_GROUPS.map((group, groupIndex) => (
                <Box key={group.title}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {group.title}
                    <Permalink id={`pham-vi-${groupIndex + 1}`} />
                  </Typography>
                  <Box component='ul' sx={{ m: 0, pl: 3 }}>
                    {group.items.map(item => (
                      <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                        {item}
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>

            {/* ── Thuật ngữ ─────────────────────────────────────────────────── */}
            <Box id='thuat-ngu' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Thuật ngữ nghiệp vụ
                <Permalink id='thuat-ngu' />
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1, tableLayout: 'fixed', width: '100%' }}>
                <TableBody>
                  {GLOSSARY.map(item => (
                    <TableRow key={item.term}>
                      <TableCell sx={{ width: '24%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{item.term}</TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{item.meaning}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>

            {/* ── Xử lý sự cố ───────────────────────────────────────────────── */}
            <Box id='xu-ly-su-co' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Xử lý sự cố thường gặp
                <Permalink id='xu-ly-su-co' />
              </Typography>
              {TROUBLESHOOTING.map((item, index) => (
                <Box key={item.question} id={`su-co-${index + 1}`} sx={{ scrollMarginTop: 88 }}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {item.question}
                    <Permalink id={`su-co-${index + 1}`} />
                  </Typography>
                  <Typography sx={bodySx}>{item.answer}</Typography>
                </Box>
              ))}
            </Box>

            {/* ── FAQ ───────────────────────────────────────────────────────── */}
            <Box id='cau-hoi-thuong-gap' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Câu hỏi thường gặp
                <Permalink id='cau-hoi-thuong-gap' />
              </Typography>
              {FAQS.map((item, index) => (
                <Box key={item.question} id={`faq-${index + 1}`} sx={{ scrollMarginTop: 88 }}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {item.question}
                    <Permalink id={`faq-${index + 1}`} />
                  </Typography>
                  <Typography sx={bodySx}>{item.answer}</Typography>
                </Box>
              ))}
              <DocNote title='Cần hỗ trợ thêm?'>
                <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                  Chưa tìm thấy câu trả lời? Hãy ghi rõ màn hình, thao tác đã làm và dòng thông báo lỗi (nếu có) khi
                  liên hệ bộ phận hỗ trợ — các thông tin này giúp chẩn đoán chính xác và nhanh nhất.
                </Typography>
              </DocNote>
            </Box>

            {/* Footer kiểu Odoo: previous/next hai đầu */}
            <Divider sx={{ mt: 7, mb: 3 }} />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent='space-between'>
              {prevItem ? (
                <Box
                  onClick={() => scrollToId(prevItem.id)}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: 2,
                    flex: 1,
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                  }}
                >
                  <Typography variant='overline' sx={{ color: 'text.secondary', fontWeight: 700 }}>
                    ← Trước
                  </Typography>
                  <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>{prevItem.label}</Typography>
                </Box>
              ) : (
                <Box sx={{ flex: 1 }} />
              )}
              {nextItem ? (
                <Box
                  onClick={() => scrollToId(nextItem.id)}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: 2,
                    flex: 1,
                    textAlign: 'right',
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                  }}
                >
                  <Typography variant='overline' sx={{ color: 'text.secondary', fontWeight: 700 }}>
                    Tiếp →
                  </Typography>
                  <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>{nextItem.label}</Typography>
                </Box>
              ) : (
                <Box
                  onClick={() => scrollToId('tong-quan')}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: 2,
                    flex: 1,
                    textAlign: 'right',
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                  }}
                >
                  <Typography variant='overline' sx={{ color: 'text.secondary', fontWeight: 700 }}>
                    Về đầu trang
                  </Typography>
                  <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>Tổng quan hệ thống ↑</Typography>
                </Box>
              )}
            </Stack>
            <Typography variant='body2' sx={{ mt: 3.5, textAlign: 'center', fontSize: '0.88rem', color: 'text.primary' }}>
              Txuq ERP — Tài liệu hướng dẫn sử dụng · Nội dung bám theo các màn hình và nghiệp vụ hiện đang vận hành trên hệ thống.
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}

export default TaiLieu
