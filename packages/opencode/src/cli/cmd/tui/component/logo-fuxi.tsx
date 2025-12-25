import { TextAttributes } from "@opentui/core"
import { For } from "solid-js"
import { useTheme } from "@tui/context/theme"

// FUXICLI logo - 与原版 logo.tsx 完全相同的结构
// 左侧 FUXI (18字符), 右侧 CLI (11字符)
const LOGO_LEFT = [
  `                  `,
  `█▀▀▀ █  █ ▀▄▀ ▀█▀ `,
  `█▀▀  █  █ ▄▀▄  █  `,
  `▀    ▀▀▀▀ ▀ ▀ ▀▀▀ `,
]

const LOGO_RIGHT = [
  `         ▄  `,
  `█▀▀ █   ▀█▀`,
  `█   █    █ `,
  `▀▀▀ ▀▀▀ ▀▀▀`,
]

export function Logo() {
  const { theme } = useTheme()
  return (
    <box height={4} flexShrink={0}>
      <For each={LOGO_LEFT}>
        {(line, index) => (
          <box flexDirection="row" gap={1}>
            <text fg={theme.textMuted} selectable={false}>
              {line}
            </text>
            <text fg={theme.text} attributes={TextAttributes.BOLD} selectable={false}>
              {LOGO_RIGHT[index()]}
            </text>
          </box>
        )}
      </For>
    </box>
  )
}
