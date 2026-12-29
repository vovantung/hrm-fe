'use client'

// React Imports
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

// Next Imports
import Image from 'next/image'

// Third-party Imports
import styled from '@emotion/styled'

// Type Imports
import type { VerticalNavContextProps } from '@menu/contexts/verticalNavContext'

// Component Imports
// import VuexyLogo from '@core/svg/Logo'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { useSettings } from '@core/hooks/useSettings'

type LogoTextProps = {
  isHovered?: VerticalNavContextProps['isHovered']
  isCollapsed?: VerticalNavContextProps['isCollapsed']
  transitionDuration?: VerticalNavContextProps['transitionDuration']
  isBreakpointReached?: VerticalNavContextProps['isBreakpointReached']
  color?: CSSProperties['color']
  rainbow?: boolean
  rainbowEffect?: number
}

// VI: Chu trình hiệu ứng cầu vồng cho chữ TXUYEN ERP đầu menu dọc/ngang: 6 hiệu ứng xoay vòng, mỗi hiệu ứng giữ 60 giây
//     rồi chuyển tiếp (hết vòng quay lại hiệu ứng đầu): 0 = cầu vồng trượt ngang như trước; 1 = hào quang lan
//     tỏa từ trung tâm (halo kiểu hào quang trên đầu Phật — vòng sáng nở dần từ tâm); 2 = cực quang chảy chéo;
//     3 = xoáy conic xoay quanh tâm; 4 = hoàng hôn với dải sáng quét qua; 5 = neon đổi sắc hue-rotate. Mọi
//     hiệu ứng chỉ đổi nền/position/size/filter của gradient tô chữ (background-clip:text) nên không xê dịch
//     bố cục; prefers-reduced-motion tắt cả hoạt ảnh lõi lẫn chu trình chuyển hiệu ứng ở component Logo bên dưới.
// EN: Rainbow-effect cycle for the TXUYEN ERP wordmark at the top of the vertical/horizontal menus: 6 effects rotating round, each
//     held for 60 seconds before the next (looping back to the first): 0 = the previous horizontal rainbow
//     slide; 1 = a halo radiating from the center (Buddha-halo style — rings of light expanding from the
//     middle); 2 = flowing aurora; 3 = a rotating conic swirl; 4 = sunset with a bright band sweeping
//     across; 5 = neon hue-rotate cycling. Every effect only animates the text gradient's
//     background/position/size/filter (background-clip:text), so layout never shifts; prefers-reduced-motion
//     stops both the in-effect animation and the effect cycle in the Logo component below.
const RAINBOW_EFFECT_INTERVAL_MS = 60_000
const RAINBOW_EFFECT_COUNT = 6

const RAINBOW_EFFECT_COMMON_CSS = `
  font-family: 'SFProDisplay', 'Public Sans', sans-serif;
  font-weight: 900;
  font-style: normal;
  font-size: 1.375rem;
  letter-spacing: 0.02em;
  color: transparent;
  -webkit-text-fill-color: transparent;
  -webkit-background-clip: text;
  background-clip: text;

  @keyframes txuq-rainbow-shift {
    to {
      background-position: 200% center;
    }
  }

  @keyframes txuq-halo-radiate {
    from {
      background-size: 150% 150%;
    }
    to {
      background-size: 300% 300%;
    }
  }

  @keyframes txuq-aurora-flow {
    to {
      background-position: 200% 50%;
    }
  }

  @keyframes txuq-conic-spin {
    to {
      --txuq-angle: 360deg;
    }
  }

  @keyframes txuq-sunset-sweep {
    from {
      background-position: 0% 50%;
    }
    to {
      background-position: 100% 50%;
    }
  }

  @keyframes txuq-neon-hue {
    from {
      filter: hue-rotate(0deg);
    }
    to {
      filter: hue-rotate(360deg);
    }
  }
`

const RAINBOW_EFFECT_STYLES: Record<number, string> = {
  // VI: 0 — Cầu vồng trượt ngang (hiệu ứng gốc trước đây).
  // EN: 0 — Horizontal rainbow slide (the original effect).
  0: `
    background-image: linear-gradient(
      90deg,
      #ff3b30 0%,
      #ff9500 14%,
      #ffcc00 28%,
      #34c759 42%,
      #0a84ff 57%,
      #bf5af2 71%,
      #ff375f 85%,
      #ff3b30 100%
    );
    background-size: 200% auto;
    animation: txuq-rainbow-shift 6s linear infinite;
  `,

  // VI: 1 — Hào quang lan tỏa từ trung tâm: các vòng sáng trắng-vàng ở tâm nở dần ra các vành cam/hồng/tím/xanh.
  // EN: 1 — Radiating halo: bright white-gold center rings expanding outward through orange/pink/violet/blue.
  1: `
    background-image: radial-gradient(
      circle at 50% 50%,
      #fff3b0 0%,
      #ffd54d 12%,
      #ff9f43 26%,
      #ff6b81 42%,
      #bf5af2 58%,
      #0a84ff 74%,
      #34c759 88%,
      #ff3b30 100%
    );
    background-size: 220% 220%;
    background-position: 50% 50%;
    background-repeat: no-repeat;
    animation: txuq-halo-radiate 5s ease-in-out infinite alternate;
  `,

  // VI: 2 — Cực quang: dải màu chéo chảy liên tục theo đường chéo.
  // EN: 2 — Aurora: colored bands flowing diagonally without a break.
  2: `
    background-image: linear-gradient(
      115deg,
      #4158d0 0%,
      #6a5cff 18%,
      #00c6ff 36%,
      #2ee6a8 54%,
      #ffe259 72%,
      #ff7eb3 88%,
      #4158d0 100%
    );
    background-size: 260% 260%;
    animation: txuq-aurora-flow 9s linear infinite;
  `,

  // VI: 3 — Xoáy conic: cầu vồng hình quạt xoay tròn quanh tâm chữ (góc đăng ký bằng @property ở globals.css).
  // EN: 3 — Conic swirl: the rainbow fan rotating around the text center (angle registered via @property in
  //     globals.css).
  3: `
    background-image: conic-gradient(
      from var(--txuq-angle) at 50% 50%,
      #ff3b30,
      #ff9500,
      #ffcc00,
      #34c759,
      #0a84ff,
      #bf5af2,
      #ff375f,
      #ff3b30
    );
    background-size: 100% 100%;
    background-repeat: no-repeat;
    animation: txuq-conic-spin 8s linear infinite;
  `,

  // VI: 4 — Hoàng hôn quét sáng: dải sáng trắng-vàng quét qua lại trên nền cam-tím như ánh nắng lướt.
  // EN: 4 — Sunset sweep: a bright white-gold band sweeping back and forth over an orange-violet base.
  4: `
    background-image: linear-gradient(
      100deg,
      #ff512f 0%,
      #f09819 35%,
      #fff3b0 50%,
      #ff512f 65%,
      #8e2de2 100%
    );
    background-size: 220% auto;
    background-repeat: no-repeat;
    animation: txuq-sunset-sweep 4s ease-in-out infinite alternate;
  `,

  // VI: 5 — Neon đổi sắc: cầu vồng trượt ngang như hiệu ứng 0 nhưng toàn bộ dải màu xoay vòng hue liên tục.
  // EN: 5 — Neon hue cycle: the effect-0 rainbow slide with the whole band continuously hue-rotating.
  5: `
    background-image: linear-gradient(
      90deg,
      #ff3b30 0%,
      #ff9500 14%,
      #ffcc00 28%,
      #34c759 42%,
      #0a84ff 57%,
      #bf5af2 71%,
      #ff375f 85%,
      #ff3b30 100%
    );
    background-size: 200% auto;
    animation:
      txuq-rainbow-shift 6s linear infinite,
      txuq-neon-hue 10s linear infinite;
  `
}

const LogoText = styled.span<LogoTextProps>`
  color: ${({ color }) => color ?? 'var(--mui-palette-text-primary)'};
  font-size: 1.375rem;
  line-height: 1.09091;
  font-weight: 700;
  letter-spacing: 0.25px;
  transition: ${({ transitionDuration }) =>
    `margin-inline-start ${transitionDuration}ms ease-in-out, opacity ${transitionDuration}ms ease-in-out`};

  ${({ isHovered, isCollapsed, isBreakpointReached }) =>
    !isBreakpointReached && isCollapsed && !isHovered
      ? 'opacity: 0; margin-inline-start: 0;'
      : 'opacity: 1; margin-inline-start: 12px;'}

  // VI: Font hiển thị SF Pro Display bản Black (file local /font/SF-Pro-Display-Black.otf, khai báo
  //     @font-face ở đầu globals.css đúng nét 900 thường) cho chữ TXUYEN ERP ở đầu menu dọc và menu ngang
  //     (biến thể showIcon) kèm chu trình hiệu ứng cầu vồng theo thời gian (6 hiệu ứng, mỗi hiệu ứng 60 giây,
  //     xem hằng RAINBOW_EFFECT_* phía trên): gradient tô chữ bằng background-clip:text, hiệu ứng đang chọn
  //     theo prop rainbowEffect do component Logo luân phiên truyền vào; tôn trọng prefers-reduced-motion
  //     bằng cách tắt chuyển động. Chữ dùng đúng nét đậm thiết kế sẵn của file (font-weight 900 +
  //     font-style normal, không tổng hợp đậm thêm). Font lỗi/không tải được sẽ rơi về font theme.
  // EN: SF Pro Display Black display font (the local /font/SF-Pro-Display-Black.otf file, declared via
  //     @font-face at the top of globals.css at the file's own 900 normal cut) for the TXUYEN ERP wordmark
  //     at the top of the vertical and horizontal menus (the showIcon variant) plus the timed rainbow-effect
  //     cycle (6 effects, 60 seconds each, see the RAINBOW_EFFECT_* constants above): the gradient fills
  //     the text via background-clip:text, the active effect comes from the rainbowEffect prop rotated by
  //     the Logo component; respects prefers-reduced-motion by stopping. The text uses the file's designed
  //     black cut as-is (font-weight 900 + font-style normal, no synthesized extra weight). Falls back to
  //     the theme font if the font fails to load.
  ${({ rainbow, rainbowEffect }) =>
    rainbow &&
    `
      ${RAINBOW_EFFECT_COMMON_CSS}
      ${RAINBOW_EFFECT_STYLES[rainbowEffect ?? 0] ?? RAINBOW_EFFECT_STYLES[0]}

      @media (prefers-reduced-motion: reduce) {
        animation: none;
      }
    `}
`

// VI: showIcon bật ở đầu menu trái của layout dọc (Navigation), ngăn kéo của layout ngang
//     (VerticalNavContent) và thanh top bar của layout ngang (NavbarContent): hiện icon erp.png bên trái chữ
//     tên ứng dụng kèm hiệu ứng cầu vồng; các chỗ dùng Logo khác (đăng nhập, front-page, preview…) giữ nguyên
//     chỉ chữ như trước.
// EN: showIcon is enabled at the top of the left menu in the vertical layout (Navigation), in the horizontal
//     layout's drawer (VerticalNavContent) and on the horizontal layout's top bar (NavbarContent): it shows
//     the erp.png icon left of the app name with the rainbow effect; other Logo usages (auth, front pages,
//     previews…) keep the text-only form as before.
const Logo = ({ color, showIcon = false }: { color?: CSSProperties['color']; showIcon?: boolean }) => {
  // Refs
  const logoTextRef = useRef<HTMLSpanElement>(null)

  // Hooks
  const { isHovered, transitionDuration, isBreakpointReached } = useVerticalNav()
  const { settings } = useSettings()

  // Vars
  const { layout } = settings

  // VI: Luân phiên hiệu ứng cầu vồng của chữ TXUYEN ERP mỗi 60 giây (chỉ biến thể showIcon: menu dọc, ngăn kéo và
  //     thanh top bar của menu ngang): hết chu trình quay lại hiệu ứng trượt ngang đầu tiên; người dùng bật
  //     giảm chuyển động thì đứng yên ở hiệu ứng đầu, không tự chuyển.
  // EN: Rotate the TXUYEN ERP rainbow effect every 60 seconds (showIcon variant: vertical menu, horizontal drawer
  //     and horizontal top bar):
  //     after the last effect the cycle returns to the first slide; with reduced motion preferred it stays
  //     on the first effect and never auto-advances.
  const [rainbowEffect, setRainbowEffect] = useState(0)

  useEffect(() => {
    if (!showIcon) {
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const timer = window.setInterval(() => {
      setRainbowEffect(previous => (previous + 1) % RAINBOW_EFFECT_COUNT)
    }, RAINBOW_EFFECT_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [showIcon])

  useEffect(() => {
    if (layout !== 'collapsed') {
      return
    }

    if (logoTextRef && logoTextRef.current) {
      if (!isBreakpointReached && layout === 'collapsed' && !isHovered) {
        logoTextRef.current?.classList.add('hidden')
      } else {
        logoTextRef.current.classList.remove('hidden')
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered, layout, isBreakpointReached])

  // VI: Đúng điều kiện LogoText ẩn chữ khi thu gọn (xem styled LogoText ở trên) để khoảng cách icon–chữ trả về
  //     0px trong trạng thái chữ đang ẩn, không xê dịch icon một mình ở đầu menu thu gọn.
  // EN: Mirrors the condition under which LogoText hides the text when collapsed (see the styled LogoText
  //     above) so the icon–text gap returns to 0px while the text is hidden, without shifting the lone icon
  //     at the top of the collapsed menu.
  const logoTextHiddenWhenCollapsed = layout === 'collapsed' && !isBreakpointReached && !isHovered

  return (
    <div className='flex items-center'>
      {/* <VuexyLogo className='text-2xl text-primary' /> */}
      {showIcon && (
        <Image
          src='/images/icons/erp.png'
          alt=''
          width={28}
          height={28}
          style={{ width: 28, height: 28, objectFit: 'contain', flexShrink: 0 }}
        />
      )}
      <LogoText

        // VI: Khoảng cách giữa icon erp.png và chữ tên ứng dụng ở biến thể showIcon (đầu menu dọc/ngang) tăng lên
        //     khoảng 5px theo yêu cầu (trước đây 0px; vẫn ghi đè nhịp margin-inline-start 12px của LogoText bằng
        //     inline style tường minh); chữ đang ẩn khi thu gọn và các chỗ dùng Logo không icon giữ 0px.
        // EN: The gap between the erp.png icon and the app name in the showIcon variant (top of the vertical/
        //     horizontal menus) rises to about 5px as requested (previously 0px; still explicitly overriding
        //     LogoText's 12px margin-inline-start rhythm); the hidden-when-collapsed text and the icon-less
        //     Logo usages keep 0px.
        style={{ marginInlineStart: showIcon && !logoTextHiddenWhenCollapsed ? '5px' : '0px' }}
        rainbow={showIcon}
        rainbowEffect={rainbowEffect}
        color={color}
        ref={logoTextRef}
        isHovered={isHovered}
        isCollapsed={layout === 'collapsed'}
        transitionDuration={transitionDuration}
        isBreakpointReached={isBreakpointReached}
      >
        {/* VI: Biến thể showIcon (menu dọc + menu ngang) hiện TXUYEN ERP; các chỗ khác giữ templateName. */}
        {/* EN: The showIcon variant (vertical + horizontal menus) shows TXUYEN ERP; other usages keep templateName. */}
        {showIcon ? 'TXUYEN ERP' : themeConfig.templateName}
      </LogoText>
    </div>
  )
}

export default Logo
