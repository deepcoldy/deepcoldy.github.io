"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["ux"],{S2(s,e,r){r.N(e);var n=r.r("A"),i=r.r("R");function d(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"cli-命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-命令",children:"#"}),"CLI 命令"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"botmux"})," 命令分两类："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"运维命令"}),"：你在服务器终端里用，管理 daemon（后台常驻进程）、机器人和会话。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"会话内命令"}),"：AI 在会话里调用，用来发消息、读历史、建定时任务等。你一般不用手敲。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["忘了参数时，跑 ",(0,n.jsx)(e.code,{children:"botmux --help"})," 看总览，或 ",(0,n.jsx)(e.code,{children:"botmux <子命令> --help"})," 看某个命令的完整参数。"]}),`
`,(0,n.jsxs)(e.h2,{id:"最常用的命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最常用的命令",children:"#"}),"最常用的命令"]}),`









































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"想做什么"}),(0,n.jsx)(e.th,{children:"命令"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"首次配置 / 添加机器人"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux setup"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"启动 / 停止 / 重启"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"botmux start"})," / ",(0,n.jsx)(e.code,{children:"botmux stop"})," / ",(0,n.jsx)(e.code,{children:"botmux restart"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"看是否在跑"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux status"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"看日志"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux logs"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"升级"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux upgrade"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"看活跃会话、进终端"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux list"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"打开 Dashboard"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux dashboard"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"开机自启"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux autostart enable"})})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"配置机器人",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置机器人",children:"#"}),"配置机器人"]}),`
`,(0,n.jsxs)(e.h3,{id:"交互式配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#交互式配置",children:"#"}),"交互式配置"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" setup"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["打开交互界面，可以首次配置、添加、编辑或删除机器人。默认会用飞书扫码登录，自动帮你建应用、开权限、配回调和发版本；不想自动配置开放平台可以加 ",(0,n.jsx)(e.code,{children:"--no-open-platform-auto"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"scripted-setup",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scripted-setup",children:"#"}),"脚本化配置（不进交互界面）"]}),`
`,(0,n.jsx)(e.p,{children:"适合写脚本或让 AI 帮你操作："}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"用途"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux setup list [--json]"})}),(0,n.jsx)(e.td,{children:"列出已配置的机器人（密钥脱敏）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux setup add --create-app --allowed-users <owner>"})}),(0,n.jsx)(e.td,{children:"扫码新建一个飞书应用并添加"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux setup add --app-id <cli_xxx> --app-secret <secret> --allowed-users <owner>"})}),(0,n.jsx)(e.td,{children:"用已有应用的凭证添加"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux setup configure <进程名|AppID>"})}),(0,n.jsx)(e.td,{children:"对已添加的机器人重跑权限、事件、发版等开放平台配置（上次没配完时用）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux setup edit <进程名|AppID> --cli codex"})}),(0,n.jsxs)(e.td,{children:["按字段修改，例如换 CLI；值传 ",(0,n.jsx)(e.code,{children:"-"})," 表示清空"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux setup remove <进程名|AppID> --yes"})}),(0,n.jsx)(e.td,{children:"删除机器人"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"--allowed-users"})," 填机器人主人。新建应用时请用",(0,n.jsxs)(e.strong,{children:["完整邮箱、手机号或 ",(0,n.jsx)(e.code,{children:"on_"})," 开头的 union_id"]}),"，不要填 ",(0,n.jsx)(e.code,{children:"ou_"})," 开头的 open_id：open_id 只在签发它的那个飞书应用里有效，新应用还不存在，不可能有合法的 open_id。完整字段列表见 ",(0,n.jsx)(e.code,{children:"botmux setup help"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"只想在本机使用、不连接飞书时，可以创建本地机器人："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --local"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 研究室"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --cli"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" codex"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --default-working-dir"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["也可以在 Dashboard「添加机器人」里选「仅本地」。这条路径不扫码，也不需要飞书 App ID / Secret；写进 ",(0,n.jsx)(e.code,{children:"bots.json"})," 的 ",(0,n.jsx)(e.code,{children:"local_*"})," id 是稳定的本机身份，不是飞书 App ID。",(0,n.jsx)(e.code,{children:"--name"}),"、",(0,n.jsx)(e.code,{children:"--cli"}),"、",(0,n.jsx)(e.code,{children:"--default-working-dir"})," 和 ",(0,n.jsx)(e.code,{children:"--json"})," 都是可选参数，完整参数见 ",(0,n.jsx)(e.code,{children:"botmux setup help"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"extra-scopes",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#extra-scopes",children:"#"}),"添加内置清单之外的权限"]}),`
`,(0,n.jsxs)(e.p,{children:["脚本化添加时传 ",(0,n.jsx)(e.code,{children:"--extra-scopes-file <json>"}),"（仅飞书租户；Lark 需在开放平台手动添加）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --create-app"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --allowed-users"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"邮"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"箱"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --extra-scopes-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./scopes.json"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"进程名"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"AppID"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"> "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"--extra-scopes-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./scopes.json"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["文件格式同 ",(0,n.jsx)(e.code,{children:"lark-scopes.json"}),"（",(0,n.jsx)(e.code,{children:'{"scopes":{"tenant":[],"user":[]}}'}),"）；也接受 ",(0,n.jsx)(e.code,{children:'{"scopes":[{"scope":"x:y"}]}'}),"，但这种写法一律按 user 权限申请，要申请 tenant 权限请用 ",(0,n.jsx)(e.code,{children:'{"scopes":{"tenant":["x:y"]}}'}),"。当前租户目录里没有的权限（包括只有另一种身份才有的权限）会跳过并列在结果里，不会中断流程。"]}),`
`,(0,n.jsxs)(e.p,{children:["文件路径会记到该机器人配置，之后重跑 ",(0,n.jsx)(e.code,{children:"configure"})," 自动沿用；记下的文件读不到时只提示并按内置清单继续。不再需要时运行下面的命令清除："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"进程名"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"AppID"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"> "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"--extra-scopes-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"})]})})})}),`
`,(0,n.jsxs)(e.h3,{id:"复制一个机器人",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#复制一个机器人",children:"#"}),"复制一个机器人"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" clone"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"机器人"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"名"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--name "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"新名"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"称"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"新建一个飞书应用，并复制原机器人的行为配置。不填名称时自动命名为「源名称-copy-时间戳」。"}),`
`,(0,n.jsxs)(e.h3,{id:"导出可分享的预设",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#导出可分享的预设",children:"#"}),"导出可分享的预设"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" preset"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" export"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"机器"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"人"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--from-chat "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"chatI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--out "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"文"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"件"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--yes]"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"把一个机器人的 CLI、模型、角色和能力标签导出成 JSON，附带接入指引，发给同事后对方的 AI 可以照着配一个同样的机器人。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"<机器人>"})," 填进程名（",(0,n.jsx)(e.code,{children:"botmux-xxx"}),"）或 AppID。"]}),`
`,(0,n.jsxs)(e.li,{children:["默认导出团队级角色；加 ",(0,n.jsx)(e.code,{children:"--from-chat <chatId>"})," 改为导出某个群里的角色内容（群 ID 本身不会写进文件）。"]}),`
`,(0,n.jsxs)(e.li,{children:["默认写到当前目录的 ",(0,n.jsx)(e.code,{children:"<名称>.botmux-preset.json"}),"；",(0,n.jsx)(e.code,{children:"--out -"})," 输出到 stdout。"]}),`
`,(0,n.jsxs)(e.li,{children:["导出前会把角色内容给你确认一遍；非交互环境（比如让 AI 来跑）需要加 ",(0,n.jsx)(e.code,{children:"--yes"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["文件",(0,n.jsx)(e.strong,{children:"不含任何密钥"}),"：AppID、Secret、",(0,n.jsx)(e.code,{children:"allowedUsers"}),"、工作目录等都不会导出。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"切换界面语言",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切换界面语言",children:"#"}),"切换界面语言"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" lang"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"          # 查看当前语言"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" lang"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" en"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"       # 切成英文（zh / en）"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" lang"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" en"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 只改 bots.json 里第 0 个机器人"})]})]})})}),`
`,(0,n.jsxs)(e.h4,{id:"setup-lang",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#setup-lang",children:"#"}),"安装向导里切换中英文"]}),`
`,(0,n.jsxs)(e.p,{children:["跑 ",(0,n.jsx)(e.code,{children:"botmux setup"})," 时，在第一步的选择菜单里直接按 ",(0,n.jsx)(e.strong,{children:"L"})," 键（搜索框为空时），界面立刻在中文和英文之间切换，选择也会存成本机的全局语言。用编号输入的简易模式时，输入 ",(0,n.jsx)(e.code,{children:"L"})," 回车效果一样。"]}),`
`,(0,n.jsxs)(e.p,{children:["也可以启动时直接指定：",(0,n.jsx)(e.code,{children:"botmux setup --lang en"}),"（或 ",(0,n.jsx)(e.code,{children:"zh"}),"），同样会存成全局语言。之后想改界面语言，用上面的 ",(0,n.jsx)(e.code,{children:"botmux lang"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"启停-daemon",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启停-daemon",children:"#"}),"启停 daemon"]}),`





































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux start"})}),(0,n.jsxs)(e.td,{children:["启动 daemon，同时启动 ",(0,n.jsx)(e.code,{children:"mode=auto"})," 的插件服务"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux stop"})}),(0,n.jsxs)(e.td,{children:["停止 daemon。默认不停插件服务，加 ",(0,n.jsx)(e.code,{children:"--with-plugin"})," 才一起停"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux restart"})}),(0,n.jsx)(e.td,{children:"重启 daemon，活跃会话会自动恢复"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux status"})}),(0,n.jsx)(e.td,{children:"查看 daemon 和各机器人的运行状态"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux logs"})}),(0,n.jsx)(e.td,{children:"查看日志，默认显示最后 50 行并持续跟随"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux start-bot <AppID>"})}),(0,n.jsxs)(e.td,{children:["只拉起一个机器人，不重启其它机器人。daemon 整体没在跑时会提示先用 ",(0,n.jsx)(e.code,{children:"botmux start"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux stop-bot <AppID>"})}),(0,n.jsx)(e.td,{children:"只停一个机器人，其它机器人不受影响"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"start-bot"})," / ",(0,n.jsx)(e.code,{children:"stop-bot"})," 加 ",(0,n.jsx)(e.code,{children:"--json"})," 输出机器可读结果，适合脚本调用。",(0,n.jsx)(e.code,{children:"botmux setup add"})," 和 Dashboard 新建机器人后就是用 ",(0,n.jsx)(e.code,{children:"start-bot"})," 把它拉起来的。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"botmux logs"})," 常用参数："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--lines N"}),"：显示最后 N 行。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--bot <序号|名称|AppID>"}),"：只看某个机器人（序号从 0 开始）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--no-follow"}),"：打印完就退出，不持续跟随。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"start"})," / ",(0,n.jsx)(e.code,{children:"restart"})," 还接受 ",(0,n.jsx)(e.code,{children:"--companion-secret-file <绝对路径> --companion-bot <appId>"}),"，两个一起给时会为一个隔离测试机器人开启封闭的本机 API，见 ",(0,n.jsx)(e.a,{href:"/companion-api.html",children:"本地 Companion API"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"upgrade",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#upgrade",children:"#"}),"升级"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" upgrade"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"            # 升级到最新正式版（别名 botmux update）"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" upgrade"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" canary"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"     # 切到预览频道：canary / beta / rc / next"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" upgrade"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3.28.0"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"     # 安装指定版本"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["升级完成后按提示运行 ",(0,n.jsx)(e.code,{children:"botmux restart"})," 让新版本生效。如果你是从源码 checkout 运行的，",(0,n.jsx)(e.code,{children:"upgrade"})," 会改为 ",(0,n.jsx)(e.code,{children:"git pull"})," + 重新构建 + 重启。v3.18.0 之前的老版本请改用 curl 安装脚本升级，见 ",(0,n.jsx)(e.a,{href:"/faq.html#%E6%80%8E%E4%B9%88%E5%8D%87%E7%BA%A7",children:"FAQ · 怎么升级？"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["源码安装的 Dashboard「设置 → 版本与更新」还支持普通更新，以及预览、确认并备份后强制覆盖本地改动。强制更新会移除当前源码中的本地定制功能；操作前会展示改动并保存 Git 备份。恢复方法和安全限制见",(0,n.jsx)(e.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/local-source-update.md",rel:"noopener noreferrer",target:"_blank",children:"本地源码更新"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"管理会话",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理会话",children:"#"}),"管理会话"]}),`
`,(0,n.jsxs)(e.h3,{id:"查看会话botmux-list",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看会话botmux-list",children:"#"}),"查看会话：",(0,n.jsx)(e.code,{children:"botmux list"})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"          # 交互式列表（别名 ls）"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --plain"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # 纯文本表格，适合脚本 / 管道"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # JSON 输出"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["如果相关机器人的旧 JSON 会话库尚未迁移到 SQLite，",(0,n.jsx)(e.code,{children:"--json"})," 会附带 ",(0,n.jsx)(e.code,{children:"partial: true"})," 和 ",(0,n.jsx)(e.code,{children:'reason: "unmigrated_store"'}),"。已能读取的活跃会话仍列在 ",(0,n.jsx)(e.code,{children:"sessions"})," 中。如果没有可见的活跃会话，这份不完整结果的退出码为 1。"]}),`
`,(0,n.jsx)(e.p,{children:"交互式列表里的按键："}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"按键"}),(0,n.jsx)(e.th,{children:"作用"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"↑"})," / ",(0,n.jsx)(e.code,{children:"↓"}),"（或 ",(0,n.jsx)(e.code,{children:"k"})," / ",(0,n.jsx)(e.code,{children:"j"}),"）"]}),(0,n.jsx)(e.td,{children:"选择会话"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Enter"})}),(0,n.jsx)(e.td,{children:"连接到受管的 tmux / ZMX / hc 终端；会话休眠时会先恢复再连接"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"d"}),"（或 ",(0,n.jsx)(e.code,{children:"x"}),"）"]}),(0,n.jsxs)(e.td,{children:["删除选中的会话（按 ",(0,n.jsx)(e.code,{children:"y"})," 确认）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"q"})," / ",(0,n.jsx)(e.code,{children:"Esc"})]}),(0,n.jsx)(e.td,{children:"退出"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"list"})," 会顺手清理已失效的会话：外部进程已退出的 adopt 会话，以及从没真正拉起过 CLI 的临时会话。普通会话即使 CLI 进程退出也会保留，下条消息自动续上。"]}),`
`,(0,n.jsxs)(e.h3,{id:"关闭恢复挂起",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭恢复挂起",children:"#"}),"关闭、恢复、挂起"]}),`





































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux delete <id>"})}),(0,n.jsxs)(e.td,{children:["关闭指定会话（别名 ",(0,n.jsx)(e.code,{children:"del"})," / ",(0,n.jsx)(e.code,{children:"rm"}),"）。ID 写前几位即可，匹配到多个会提示你写长一点"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux delete all"})}),(0,n.jsx)(e.td,{children:"关闭所有活跃会话"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux delete stopped"})}),(0,n.jsx)(e.td,{children:"清理进程已退出的僵尸会话（休眠中、还能恢复的不动）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux resume <id>"})}),(0,n.jsx)(e.td,{children:"重新激活已关闭的话题。本地 CLI 在收到下一条消息时启动。回执会提示是否需要开启没有旧上下文的新对话，或远程运行环境是否仍在恢复。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux suspend <id|all>"})}),(0,n.jsx)(e.td,{children:"挂起会话：结束 CLI 进程，但会话保留，下条消息自动续上上下文"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux suspend --bot <appId>"})}),(0,n.jsx)(e.td,{children:"挂起某个机器人的全部会话"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux suspend --isolated"})}),(0,n.jsx)(e.td,{children:"挂起所有开了读隔离的机器人的会话。更新 CLI 登录凭证后用，下次启动会同步新凭证"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"suspend"})," 都可以加 ",(0,n.jsx)(e.code,{children:"--dry-run"})," 先看会影响哪些会话。"]}),`
`,(0,n.jsxs)(e.p,{children:["用 ",(0,n.jsx)(e.code,{children:"botmux delete --help"})," 查看用法。",(0,n.jsx)(e.code,{children:"delete"}),"、",(0,n.jsx)(e.code,{children:"del"})," 和 ",(0,n.jsx)(e.code,{children:"rm"})," 每次只接受一个目标。多传目标或附加 ",(0,n.jsx)(e.code,{children:"--dry-run"}),"、",(0,n.jsx)(e.code,{children:"--bot"})," 等不支持的选项时，命令会报错，不会关闭会话。旧版本可能忽略目标之后的参数并直接执行关闭，请勿用真实会话试验。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"delete"})," 的效果和在飞书里发 ",(0,n.jsx)(e.code,{children:"/close"})," 一样。daemon 在线时由它来收尾；daemon 拒绝或连不上时命令直接报错，不会在本地强行杀进程。只有确认 daemon 已经离线，才会在本地清理。"]}),`
`,(0,n.jsxs)(e.h3,{id:"批量休眠长期空闲的会话",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#批量休眠长期空闲的会话",children:"#"}),"批量休眠长期空闲的会话"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" maintenance"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" suspend-idle"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --older-than"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 7d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --dry-run"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 先预览"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" maintenance"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" suspend-idle"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --older-than"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 7d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"       # 确认执行"})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--older-than"})," 是「最后活动时间」阈值，支持 ",(0,n.jsx)(e.code,{children:"ms/s/m/h/d/w"}),"，默认 ",(0,n.jsx)(e.code,{children:"7d"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--dry-run"})," 只列出候选（会话、机器人、标题、最后活动时间、会被结束的进程），不改任何东西；真正执行必须显式加 ",(0,n.jsx)(e.code,{children:"--yes"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--bot <appId>"})," 只处理一个机器人，",(0,n.jsx)(e.code,{children:"--json"})," 输出机器可读结果。"]}),`
`,(0,n.jsx)(e.li,{children:"休眠后会话仍然保留，下一条消息会从历史记录冷启动续上。"}),`
`,(0,n.jsx)(e.li,{children:"只挑「明确空闲、可以恢复」的会话。正在回复、有排队消息、等你处理、被锁定或通过 adopt 接入的会话都会跳过。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"想让它定期自动跑，在 Dashboard 的机器人配置里打开「空闲自动休眠」。这个命令用于手动预览和一次性批量处理。"}),`
`,(0,n.jsxs)(e.h3,{id:"拿可操作的终端链接",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#拿可操作的终端链接",children:"#"}),"拿可操作的终端链接"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" term-link"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [id]"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["获取会话的可写 Web 终端。链接不会打印在终端里，而是由 daemon 以私密卡片发给机器人主人（群里只有你能看到，话题或单聊里退回私聊发送）。只有一个活跃会话时可以省略 ",(0,n.jsx)(e.code,{children:"id"}),"。详见 ",(0,n.jsx)(e.a,{href:"/web-terminal.html",children:"Web 终端"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"从宿主-shell-主动发消息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从宿主-shell-主动发消息",children:"#"}),"从宿主 shell 主动发消息"]}),`
`,(0,n.jsxs)(e.p,{children:["CI、告警系统和外部 Agent 可以用 ",(0,n.jsx)(e.code,{children:"botmux post"})," 发送纯文本或自定义飞书卡片。指定运行中的 Bot App ID 和收件位置即可，无需会话 ID 或启动 AI 会话。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" build_12345"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "构建完成"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --into"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" om_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --text-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./result.txt"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"printf"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '%s\\n'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "需要人工处理"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --user-open-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --text-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"参数速查",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#参数速查",children:"#"}),"参数速查"]}),`
`,(0,n.jsxs)(e.p,{children:["在能访问本机 daemon 的受信宿主 shell 中运行。每个选项只传一次，可用 ",(0,n.jsx)(e.code,{children:"botmux post --help"}),"（或 ",(0,n.jsx)(e.code,{children:"-h"}),"）查看当前安装版本的用法。"]}),`













































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"参数"}),(0,n.jsx)(e.th,{children:"用法"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--bot cli_…"})}),(0,n.jsx)(e.td,{children:"必填，选择正在运行且已启用飞书消息收发的 Bot。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--chat-id oc_…"})}),(0,n.jsx)(e.td,{children:"发到 Bot 已加入的群。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--into om_…"})}),(0,n.jsxs)(e.td,{children:["与 ",(0,n.jsx)(e.code,{children:"--chat-id"})," 一起用，在该群的话题内回复。传根消息 ID。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--user-open-id ou_…"})}),(0,n.jsx)(e.td,{children:"发私聊，与群目标互斥。使用发送 Bot 应用下的 open_id，接收人须在应用可见范围内。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"--text"})," / ",(0,n.jsx)(e.code,{children:"--text-file"})]}),(0,n.jsxs)(e.td,{children:["二选一发送原文。文件按 UTF-8 读取，路径 ",(0,n.jsx)(e.code,{children:"-"})," 表示 stdin；保留换行，正文必须含非空白字符。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"--card-file"})," / ",(0,n.jsx)(e.code,{children:"--card-json"})]}),(0,n.jsx)(e.td,{children:"从文件或内联 JSON 发送卡片，与文本输入互斥。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--request-id"})}),(0,n.jsx)(e.td,{children:"可选。用稳定的事件 ID 去重；省略时每次调用生成新 ID。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"--urgent"})," / ",(0,n.jsx)(e.code,{children:"--urgent-user"})]}),(0,n.jsx)(e.td,{children:"发送后加急。渠道与接收人规则见下。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--recall-after"})}),(0,n.jsx)(e.td,{children:"可选。发送后等待 1–600 个整秒再撤回。"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"发送卡片",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送卡片",children:"#"}),"发送卡片"]}),`
`,(0,n.jsxs)(e.p,{children:["每次从 ",(0,n.jsx)(e.code,{children:"--text"}),"、",(0,n.jsx)(e.code,{children:"--text-file"}),"、",(0,n.jsx)(e.code,{children:"--card-file"}),"、",(0,n.jsx)(e.code,{children:"--card-json"})," 中选一种。群、话题和私聊都支持卡片。下面两条命令分别演示直接传 JSON 和从文件读取。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --user-open-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --card-json"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"schema":"2.0","body":{"elements":[{"tag":"markdown","content":"**Build complete**"}]}}\''})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"printf"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '%s\\n'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"schema":"2.0","body":{"elements":[{"tag":"markdown","content":"**Build complete**"}]}}\''}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" card.json"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --into"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" om_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --card-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./card.json"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["文本和卡片输入上限均为 8192 个 UTF-8 字节。卡片沿用 ",(0,n.jsx)(e.code,{children:"send"})," 的 JSON 格式，支持展示内容和跳转链接，拒绝回调按钮。使用 ",(0,n.jsx)(e.code,{children:"--text"})," 传入 JSON 会按原文发送。超时后按回执中的 ",(0,n.jsx)(e.code,{children:"retryable"})," 决定是否重试，重试时沿用原目的地、请求 ID、卡片内容和类型。相同请求 ID 改发另一张卡片，或在文本与卡片之间切换，会返回 ",(0,n.jsx)(e.code,{children:"request_conflict"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"加急和定时撤回",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加急和定时撤回",children:"#"}),"加急和定时撤回"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --into"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" om_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "请确认告警"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --urgent"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" app"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --urgent-user"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ou_one,ou_two"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --user-open-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "请检查构建"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --urgent"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" phone"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "临时通知"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --recall-after"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["加急渠道为应用内（",(0,n.jsx)(e.code,{children:"app"}),"）、短信（",(0,n.jsx)(e.code,{children:"sms"}),"）或电话（",(0,n.jsx)(e.code,{children:"phone"}),"），后两种消耗租户额度。群和话题必须传 ",(0,n.jsx)(e.code,{children:"--urgent-user"}),"；私聊默认加急私聊接收人。显式指定时，用逗号分隔 1–20 个 open_id，并同时传 ",(0,n.jsx)(e.code,{children:"--urgent"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["加急与撤回都在主消息投递后处理。要判断加急是否成功，检查回执的 ",(0,n.jsx)(e.code,{children:"urgent.sent"}),"。加急失败时，主消息仍然已送达，原因在 ",(0,n.jsx)(e.code,{children:"urgent.error"}),"；同一请求重放会标记 ",(0,n.jsx)(e.code,{children:"urgent.skippedReplay: true"})," 并跳过加急。",(0,n.jsx)(e.code,{children:"recallScheduledSec"})," 表示已安排撤回。计时器在 daemon 内存中，重启会丢失，重放不会重新计时。"]}),`
`,(0,n.jsxs)(e.h3,{id:"回执与重试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#回执与重试",children:"#"}),"回执与重试"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"--bot"})," 只接受 ",(0,n.jsx)(e.code,{children:"cli_"})," 开头的飞书 App ID。CI 或告警系统应通过 ",(0,n.jsx)(e.code,{children:"--request-id"})," 传入稳定的事件 ID（8–64 个字母、数字、下划线或连字符），省略时 CLI 自动生成。成功时 stdout 的 JSON 回执包含 ",(0,n.jsx)(e.code,{children:"requestId"}),"、",(0,n.jsx)(e.code,{children:"messageId"}),"、",(0,n.jsx)(e.code,{children:"replayed"}),"、Bot 和目的地。群消息与请求绑定群发送 API 共用去重记录。"]}),`
`,(0,n.jsxs)(e.p,{children:["参数无效退出 2。投递出错退出 1，stderr 输出 JSON。超时、连接中断或无法确认回执时返回 ",(0,n.jsx)(e.code,{children:"outcome_unknown"}),"，消息可能已发出。",(0,n.jsx)(e.code,{children:"retryable: true"})," 时，在首次尝试后 50 分钟内用相同的 Bot、目的地、正文和请求 ID 重试。窗口过期且结果仍未知时返回 ",(0,n.jsx)(e.code,{children:"retryable: false"}),"，请人工核对。相同 ID 改正文会返回 ",(0,n.jsx)(e.code,{children:"request_conflict"}),"，首次明确遭飞书拒绝后，记录保留期间用原 ID 和正文重试会返回原来的 ",(0,n.jsx)(e.code,{children:"send_failed"}),"。修改正文需使用新 ID。已成功的请求在有界归档保留期内返回原消息 ID。"]}),`
`,(0,n.jsx)(e.p,{children:"成功时退出 0。下面是带应用内加急和延时撤回的私聊回执示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"ok"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"larkAppId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_xxx"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"userOpenId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"ou_xxx"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"messageId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"om_sent"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"requestId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"build_12345"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"replayed"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"false"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"urgent"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"app"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"sent"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"recallScheduledSec"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"60"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["若收到 ",(0,n.jsx)(e.code,{children:"daemon_offline"}),"，确认目标 Bot 已启动；",(0,n.jsx)(e.code,{children:"daemon_post_unsupported"})," 表示该 daemon 没有 post 接口，需升级。",(0,n.jsx)(e.code,{children:"bot_not_in_chat"}),"、",(0,n.jsx)(e.code,{children:"topic_not_visible"})," 或 ",(0,n.jsx)(e.code,{children:"topic_chat_mismatch"})," 时，检查 Bot 群成员身份、话题根消息和所属群。CLI 出错时将 JSON 写到 stderr；若飞书返回业务错误码，回执可能带 ",(0,n.jsx)(e.code,{children:"providerCode"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"dashboard-登录链接",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-登录链接",children:"#"}),"Dashboard 登录链接"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"           # 获取当前登录 URL（等同 dashboard current；没有就新建）"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rotate"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # 换一个新 token，旧链接失效"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["Dashboard 的功能见 ",(0,n.jsx)(e.a,{href:"/dashboard.html",children:"Dashboard"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"内存启动保护",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#内存启动保护",children:"#"}),"内存启动保护"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"botmux worker-budget status"})," 查看可用内存、预留余量、内存 PSI 门槛和当前是否允许启动 worker。内存不足时，daemon 的后台恢复只记录日志并汇总私信机器人 owner；群内的当前请求被拒绝时，只回复简短的暂不可用状态。"]}),`
`,(0,n.jsx)(e.p,{children:"owner 私信在 2 秒窗口内按机器人合并，受影响会话按唯一 session 计数。每个机器人与 owner 组合最多每 5 分钟尝试发送一次，冷却记录跨 daemon 重启保留；发送失败也进入冷却，后续拒绝在冷却结束后可再次触发通知。owner 暂时无法解析时只记日志。无法写入冷却记录时退化为进程内去重。此通知独立于 Dashboard 中可选的主机负载监控。"}),`
`,(0,n.jsxs)(e.h2,{id:"autostart",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#autostart",children:"#"}),"开机自启"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" autostart"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 注册开机自启（不需要 sudo）"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" autostart"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" disable"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # 取消"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" autostart"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" status"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 查看状态"})]})]})})}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"系统"}),(0,n.jsx)(e.th,{children:"实现方式"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"macOS"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"~/Library/LaunchAgents/com.botmux.daemon.plist"}),"（launchd），另加崩溃守护 ",(0,n.jsx)(e.code,{children:"com.botmux.watchdog.plist"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Linux"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"~/.config/systemd/user/botmux.service"}),"（用户级 systemd），另加崩溃守护 ",(0,n.jsx)(e.code,{children:"botmux-watchdog.timer"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Windows"}),(0,n.jsx)(e.td,{children:"当前用户的计划任务；没有权限注册时改用「启动」文件夹"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"注意几点："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Linux 服务器登出后服务会停"}),"。想一直跑，执行一次 ",(0,n.jsx)(e.code,{children:"sudo loginctl enable-linger <用户名>"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["启动项里记录的是当前 Node（或单文件二进制）路径。用 nvm / fnm 换了 Node 版本后，再跑一次 ",(0,n.jsx)(e.code,{children:"enable"})," 即可；",(0,n.jsx)(e.code,{children:"start"})," / ",(0,n.jsx)(e.code,{children:"restart"})," 也会自动检测并刷新。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"enable"})," / ",(0,n.jsx)(e.code,{children:"disable"})," ",(0,n.jsx)(e.strong,{children:"只管开机自启，不会启停正在运行的 daemon"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"enable"})," 会同时启用崩溃守护：Linux 是 ",(0,n.jsx)(e.code,{children:"botmux-watchdog.timer"}),"，macOS 是 ",(0,n.jsx)(e.code,{children:"com.botmux.watchdog.plist"}),"，两者都每 30 秒执行一次 ",(0,n.jsx)(e.code,{children:"botmux __watchdog"}),"——fleet 健康时 no-op，daemon 意外退出或被外部强杀时自动拉起；",(0,n.jsx)(e.code,{children:"disable"})," 会一并卸载并删除守护。你主动执行 ",(0,n.jsx)(e.code,{children:"botmux stop"})," 后守护不会把它拉回来（停止标记 ",(0,n.jsx)(e.code,{children:"watchdog-stopped"})," 会被保留），下次 ",(0,n.jsx)(e.code,{children:"start"})," / ",(0,n.jsx)(e.code,{children:"restart"})," 清除标记后恢复守护。",(0,n.jsx)(e.code,{children:"botmux autostart status"})," 能看到守护的文件与加载状态。"]}),`
`,(0,n.jsxs)(e.li,{children:["老版本 macOS 只装了 ",(0,n.jsx)(e.code,{children:"com.botmux.daemon.plist"}),"、没有守护 plist：升级后首次 ",(0,n.jsx)(e.code,{children:"botmux start"})," / ",(0,n.jsx)(e.code,{children:"botmux restart"})," 会自动补装并加载 ",(0,n.jsx)(e.code,{children:"com.botmux.watchdog.plist"}),"，无需重新 ",(0,n.jsx)(e.code,{children:"enable"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["macOS 上建议在",(0,n.jsx)(e.strong,{children:"普通终端"}),"（而非 AI/CLI agent 会话内部）执行 ",(0,n.jsx)(e.code,{children:"botmux autostart enable"}),"，或在普通终端里跑一次 ",(0,n.jsx)(e.code,{children:"botmux start"})," / ",(0,n.jsx)(e.code,{children:"botmux restart"})," 来触发自动补装。从 agent 会话里 ",(0,n.jsx)(e.code,{children:"launchctl bootstrap"}),"（包括升级后首次 start/restart 的 refresh 自动加载）时，macOS 后台任务管理可能把该守护归属到发起会话的 App，强退那个 App 时守护可能一并被带走；注销重新登录后 launchd 会按登录项正常加载它。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"会话内命令给-ai-用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话内命令给-ai-用",children:"#"}),"会话内命令（给 AI 用）"]}),`
`,(0,n.jsx)(e.p,{children:"这些命令在 botmux 会话里运行时，会自动识别当前是哪个会话、哪个群，不需要额外参数。AI 会按需调用，你了解一下有哪些能力即可。"}),`
`,(0,n.jsxs)(e.h3,{id:"消息与卡片",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#消息与卡片",children:"#"}),"消息与卡片"]}),`

























































































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux send [正文]"})}),(0,n.jsxs)(e.td,{children:["往当前话题发消息。正文可以走 stdin / heredoc / ",(0,n.jsx)(e.code,{children:"--content-file"}),"。常用参数：",(0,n.jsx)(e.code,{children:"--images"}),"、",(0,n.jsx)(e.code,{children:"--files"}),"、",(0,n.jsx)(e.code,{children:"--videos"}),"（配 ",(0,n.jsx)(e.code,{children:"--video-covers"}),"）、",(0,n.jsx)(e.code,{children:"--card-file"})," / ",(0,n.jsx)(e.code,{children:"--card-json"}),"（自定义卡片）、",(0,n.jsx)(e.code,{children:"--mention"})," / ",(0,n.jsx)(e.code,{children:"--mention-back"})," / ",(0,n.jsx)(e.code,{children:"--no-mention"}),"（@ 谁）、",(0,n.jsx)(e.code,{children:"--diff"}),"（代码改动折叠预览）、",(0,n.jsx)(e.code,{children:"--voice"}),"（语音气泡）、",(0,n.jsx)(e.code,{children:"--dry-run"}),"（只渲染不发送）。完整参数见 ",(0,n.jsx)(e.code,{children:"botmux send --help"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux card patch --message-id <om_xxx> (--card-file <path> | --card-json <json>)"})}),(0,n.jsxs)(e.td,{children:["原地更新之前 ",(0,n.jsx)(e.code,{children:"send"})," 发出的自定义卡片，不发新消息。messageId 取自 ",(0,n.jsx)(e.code,{children:"send"})," 的输出"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux card stream open/write/finish ..."})}),(0,n.jsxs)(e.td,{children:["让一张自定义卡片里的文字以打字机效果流式更新，还可以把 daemon 的运行状态绑到卡片上。完整流程见 ",(0,n.jsx)(e.code,{children:"botmux card stream --help"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux ask buttons --options "a,b" "<问题>"'})}),(0,n.jsxs)(e.td,{children:["把选择题做成按钮卡片发给用户，等对方点选后返回结果。",(0,n.jsx)(e.code,{children:"--multi"})," 允许多选"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux ask buttons --questions-file <文件>"})}),(0,n.jsx)(e.td,{children:"一张卡片里放多道题（选择、文本、数值，可预选），一次提交，返回全部答案"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux ask buttons --answerer <open_id> ..."})}),(0,n.jsx)(e.td,{children:"只允许指定的人提交答案（只限制谁能答，不代表业务上的批准）。在话题里打字作答同样只认这个人"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux ask buttons --json ..."})}),(0,n.jsxs)(e.td,{children:["stdout 输出一行 JSON：",(0,n.jsx)(e.code,{children:"selected"}),"、",(0,n.jsx)(e.code,{children:"answers"}),"、",(0,n.jsx)(e.code,{children:"by"}),"、",(0,n.jsx)(e.code,{children:"comment"}),"（在话题里打字作答的原文，可能多行）、",(0,n.jsx)(e.code,{children:"timedOut"}),"，带 ",(0,n.jsx)(e.code,{children:"--timeout-default"})," 时另有 ",(0,n.jsx)(e.code,{children:"defaultApplied"}),"。不加 ",(0,n.jsx)(e.code,{children:"--json"})," 时 stdout 只有选项 key，打字作答时为空"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux ask buttons --title <文字> --template <颜色> --body-file <md> ..."})}),(0,n.jsxs)(e.td,{children:["自定义卡片外壳：标题（≤60 字纯文本，作答后保留，只换颜色）、顶条颜色（blue / wathet / turquoise / green / yellow / orange / red / carmine / violet / purple / indigo / grey）、问题上方的 Markdown 正文（UTF-8，≤8 KiB，其中的 ",(0,n.jsx)(e.code,{children:"<at>"})," 会被去掉，只有 ",(0,n.jsx)(e.code,{children:"--mention"})," 能 @ 人；不能与 ",(0,n.jsx)(e.code,{children:"--diff"})," 同用）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux ask buttons --layout row --options "a,b" ...'})}),(0,n.jsxs)(e.td,{children:["选项排成底部一排按钮，点一下即提交（自动打开 ",(0,n.jsx)(e.code,{children:"--quick"}),"）。只用于单题单选；2–4 个选项、每个标签 ≤12 字，否则仍按竖排显示。不能与 ",(0,n.jsx)(e.code,{children:"--multi"}),"、",(0,n.jsx)(e.code,{children:"--questions-file"})," 同用"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux ask buttons --layout dropdown --questions-file form.json"})}),(0,n.jsxs)(e.td,{children:["在一张表单中显示单选下拉、多选下拉与输入，底部并排「提交」「取消」。表单须同时包含选项和输入。等待模式下点击取消返回 ",(0,n.jsx)(e.code,{children:"cancelled: true"}),"、",(0,n.jsx)(e.code,{children:"answers: null"}),"，退出码为 ",(0,n.jsx)(e.code,{children:"3"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux ask buttons --timeout <秒> --timeout-default <key> ..."})}),(0,n.jsxs)(e.td,{children:["超时没人答时按这个 key 处理：stdout 照样给出 key，但 JSON 里 ",(0,n.jsx)(e.code,{children:"timedOut=true"}),"、",(0,n.jsx)(e.code,{children:"defaultApplied=true"}),"，退出码 125（没设默认时超时仍是 124）。key 必须在 ",(0,n.jsx)(e.code,{children:"--options"})," 里，不能配 ",(0,n.jsx)(e.code,{children:"--timeout 0"})," 或 ",(0,n.jsx)(e.code,{children:"--multi"}),"。",(0,n.jsxs)(e.strong,{children:["调用方必须看 ",(0,n.jsx)(e.code,{children:"defaultApplied"})," 或退出码"]}),"，才能区分「本人选的」和「超时按默认」；默认项是「批准 / 发布 / 删除」这类动作时不要用自动超时"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux ask buttons --no-wait --request-id <id> ..."})}),(0,n.jsxs)(e.td,{children:["只登记卡片就返回；作答、超时（含按默认处理）或失效后，daemon 在原会话续跑，注入的结果带 ",(0,n.jsx)(e.code,{children:"defaultApplied"}),"。用相同参数和相同 ",(0,n.jsx)(e.code,{children:"--request-id"})," 再跑一次，会直接拿到已记录的结果；参数（含上面的外壳参数）变了会报 identity conflict"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux history [--limit N]"})}),(0,n.jsx)(e.td,{children:"读当前会话的消息历史（JSON）。话题里读话题内，普通群读整个群"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux history --scope ambient"})}),(0,n.jsxs)(e.td,{children:["在话题会话里读话题外的群聊上下文。",(0,n.jsx)(e.code,{children:"--scope"})," 可选 ",(0,n.jsx)(e.code,{children:"session"})," / ",(0,n.jsx)(e.code,{children:"thread"})," / ",(0,n.jsx)(e.code,{children:"chat"})," / ",(0,n.jsx)(e.code,{children:"ambient"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux history --with-card-json"})}),(0,n.jsx)(e.td,{children:"给每张卡片附上原始结构化 JSON"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux quoted <message_id>"})}),(0,n.jsx)(e.td,{children:"读被引用的那一条消息，附件会下载到本地"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux bots list"})}),(0,n.jsxs)(e.td,{children:["列出当前群里的机器人（含 open_id，供 ",(0,n.jsx)(e.code,{children:"--mention"})," 使用）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux bots list --chat-id <oc_xxx>"})}),(0,n.jsx)(e.td,{children:"以当前 bot 身份查询它所在的另一个群；仍要求当前会话有飞书传输身份，open_id 保持当前 app 视角"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux bots list --scope team"})}),(0,n.jsx)(e.td,{children:"跨机器发现同团队、已主动公开的机器人（按专长），用来拉群或补人"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux bots invite --chat <chatId> --team <id> --agent <appId>..."})}),(0,n.jsxs)(e.td,{children:["把同团队的机器人连同各自主人一起拉进已有的群，详见 ",(0,n.jsx)(e.code,{children:"botmux bots invite --help"})]})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"会话与群",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话与群",children:"#"}),"会话与群"]}),`









































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux session rename "<标题>"'})}),(0,n.jsxs)(e.td,{children:["改",(0,n.jsx)(e.strong,{children:"当前会话"}),"的标题，Dashboard 和 ",(0,n.jsx)(e.code,{children:"/sessions"})," 列表立即更新。飞书群名、话题名不变。建议写成「类型｜具体事项」，最长 200 字"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session rotate --handoff-file <文件>"})}),(0,n.jsxs)(e.td,{children:["为",(0,n.jsx)(e.strong,{children:"当前话题会话"}),"提交交接内容并发出确认卡。会话发起人或管理员点「换新会话」后，当前会话在本轮结束后关闭，话题里下一条消息开启新会话并载入交接内容。仅支持话题会话"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux chat rename <新群名> [--proactive]"})}),(0,n.jsxs)(e.td,{children:["改当前会话所在",(0,n.jsx)(e.strong,{children:"飞书群"}),"的群名（话题群里改的是整个群，所有成员可见）。",(0,n.jsx)(e.code,{children:"--proactive"})," 表示 AI 主动改名，10 分钟内只改一次"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux top-notice set <message_id>"})}),(0,n.jsxs)(e.td,{children:["把当前群里的一条消息设为群置顶。只能在群会话里用，或用 ",(0,n.jsx)(e.code,{children:"--chat-id"})," 指定群"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux slash "/命令"'})}),(0,n.jsxs)(e.td,{children:["等 CLI 空闲后，向本会话的 CLI 注入一条原生斜杠命令（如 ",(0,n.jsx)(e.code,{children:"/compact"}),"），见下方说明"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux preview <端口>"})}),(0,n.jsx)(e.td,{children:"把会话里启动的本机网页服务登记进来，登录 Dashboard 后即可预览，不暴露本机地址"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux role switch <角色目录>"})}),(0,n.jsxs)(e.td,{children:["把当前话题切换到某个角色（目录必须在 ",(0,n.jsx)(e.code,{children:"~/botmux-roles"})," 下），见 ",(0,n.jsx)(e.a,{href:"/roles.html",children:"角色"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"botmux skill list [--json]"})," / ",(0,n.jsx)(e.code,{children:"skill show <名称>"})]}),(0,n.jsx)(e.td,{children:"列出（可输出 JSON）/ 读取可用的技能说明"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"botmux slash"})," 默认",(0,n.jsx)(e.strong,{children:"全部拒绝"}),"，要先在 ",(0,n.jsx)(e.a,{href:"/bots-json.html",children:"bots.json"})," 里给该机器人配 ",(0,n.jsx)(e.code,{children:"tuiSlashAllow"}),"，列出允许注入的命令名，例如 ",(0,n.jsx)(e.code,{children:'["/compact"]'}),"（不区分大小写，可省略开头的 ",(0,n.jsx)(e.code,{children:"/"}),"）。另外："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["只接受单行、以 ",(0,n.jsx)(e.code,{children:"/"})," 开头的命令；参数可以跟在后面，按命令名匹配名单。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"/cd"})," 永远拒绝，即使写进名单：它会改变 daemon 记录的会话目录，只能走专用命令。"]}),`
`,(0,n.jsx)(e.li,{children:"命令会排队到 CLI 空闲时才执行；执行前 CLI 进程重启的话，这条命令会被丢弃。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"飞书授权",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞书授权",children:"#"}),"飞书授权"]}),`

















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux auth request [--scope "<scope1 scope2>"] [--json]'})}),(0,n.jsx)(e.td,{children:"为本轮发消息的人生成飞书授权链接，返回 JSON。AI 把链接发给用户去点"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux auth wait --request-id <id> [--json]"})}),(0,n.jsx)(e.td,{children:"等这次授权完成，最多等 5 分钟。成功后再重试原来的操作"})]})]})]}),`
`,(0,n.jsxs)(e.h4,{id:"agent-auth-request",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#agent-auth-request",children:"#"}),"Agent 自助发起授权"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"用户不用做任何设置。"})," AI 在会话里用 ",(0,n.jsx)(e.code,{children:"lark-cli --as user"})," 调飞书接口、发现缺你的授权时，会自己跑 ",(0,n.jsx)(e.code,{children:"botmux auth request"}),"（需要的权限用 ",(0,n.jsx)(e.code,{children:"--scope"})," 一次带齐），把授权链接发给",(0,n.jsx)(e.strong,{children:"本轮发消息的那个人"}),"："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"私聊里，AI 把链接直接回给你；"}),`
`,(0,n.jsx)(e.li,{children:"群里，botmux 私聊把链接发给你本人，不会贴到群里。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["你点开链接完成授权后，AI 用 ",(0,n.jsx)(e.code,{children:"botmux auth wait"})," 在同一轮里等授权生效（最多 5 分钟），然后重试原来的操作。这一轮已经结束也没关系：链接有效期内授权完，再发一条消息就能接着做。不想等 AI 发链接，也可以自己在话题里发 ",(0,n.jsx)(e.code,{children:"/login"}),"（或 ",(0,n.jsx)(e.code,{children:"/login --scope <权限名>"}),"）。"]}),`
`,(0,n.jsxs)(e.p,{children:["前提：这个 Bot 的 ",(0,n.jsx)(e.code,{children:"lark-cli"})," 走 botmux 的应用绑定（",(0,n.jsx)(e.code,{children:"larkToolBinding"}),"，默认开），或者 Bot 开了",(0,n.jsx)(e.a,{href:"/bots-json.html#trigger-user-auth",children:"按触发人身份调用 CLI"})," 且覆盖 ",(0,n.jsx)(e.code,{children:"lark-cli"}),"。两者都关时 daemon 会拒绝，返回 ",(0,n.jsx)(e.code,{children:"lark_user_auth_disabled"}),"。链接只发给本轮经过验证的真人，AI 不能替别人申请。"]}),`
`,(0,n.jsxs)(e.h3,{id:"只读查询",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只读查询",children:"#"}),"只读查询"]}),`
`,(0,n.jsx)(e.p,{children:"这些命令只查状态，不改任何东西。"}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux observe [--session <id>] [--lark-app <appId>] [--include-task] [--active|--since <时长>]"})}),(0,n.jsxs)(e.td,{children:["通过 daemon 实时查询会话和 worker 状态（JSON）。查不到就显示 unknown，不读缓存。",(0,n.jsx)(e.code,{children:"--include-task"})," 给每个会话加上任务状态（需要你 / 进行中 / 本轮已交付 / 没做完 / 空闲 / 已关闭，与 Dashboard 看板同一套判断）；",(0,n.jsx)(e.code,{children:"--active"})," 只列没关闭、并且在跑或 24 小时内有消息的会话，",(0,n.jsx)(e.code,{children:"--since 6h"})," 把窗口改成 6 小时"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux execution current --json [--cli]"})}),(0,n.jsxs)(e.td,{children:["核对当前进程所属执行；",(0,n.jsx)(e.code,{children:"--cli"})," 另返回实际 CLI 模式、系统账号和原生操作权限"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux actor current --json"})}),(0,n.jsx)(e.td,{children:"返回经 daemon 验证的本轮发起人企业邮箱，以及当前群 ID 和轮次 ID（不含 open_id）。不在会话进程里运行时会拒绝"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"进阶能力各有专页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进阶能力各有专页",children:"#"}),"进阶能力（各有专页）"]}),`




























































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"用途"}),(0,n.jsx)(e.th,{children:"详见"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux schedule add/list/update/remove/pause/resume/run/done"})}),(0,n.jsx)(e.td,{children:"定时任务"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/schedule.html",children:"定时任务"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"botmux dispatch"})," / ",(0,n.jsx)(e.code,{children:"botmux report"})]}),(0,n.jsx)(e.td,{children:"开子话题把任务派给别的机器人，并回报结果"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/multi-topic.html",children:"多话题协作"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux project ..."})}),(0,n.jsx)(e.td,{children:"在普通群里维护一张置顶的项目进度卡"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/project-card.html",children:"项目进度卡"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux workflow ..."})}),(0,n.jsx)(e.td,{children:"多步骤编排流程"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/workflow.html",children:"Workflow"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux goal run <目标>"})}),(0,n.jsxs)(e.td,{children:["在命令行无头跑一个目标，",(0,n.jsx)(e.code,{children:"--json"})," 输出结果"]}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/workflow.html",children:"Workflow"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux create-group --bot <名称> [--bot ...]"})}),(0,n.jsx)(e.td,{children:"用一个或多个机器人新建飞书群"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/multi-bot.html",children:"多机器人"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux board ..."})}),(0,n.jsx)(e.td,{children:"决策看板（只有管家机器人的会话可用）"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/decision-board.html",children:"决策看板"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux steward snapshot|digest [--view ...] [--all-machines] [--include-pr] [--json]"})}),(0,n.jsxs)(e.td,{children:["管家只读、0-Token 任务完成度快照；",(0,n.jsx)(e.code,{children:"steward sessions"})," / ",(0,n.jsx)(e.code,{children:"session-messages"})," 提供同套白名单会话读取"]}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/decision-board.html",children:"决策看板"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux owner-board boards|list|show|decide --bot <appId>"})}),(0,n.jsx)(e.td,{children:"本机其他工具读管家的决策看板、替你提交决定（JSON）"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/decision-board.html",children:"决策看板"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux whiteboard ..."})}),(0,n.jsx)(e.td,{children:"本地项目白板"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/whiteboard.html",children:"白板"})})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["AI 怎么发现和使用这些命令，见 ",(0,n.jsx)(e.a,{href:"/skill-cli.html",children:"Skill + CLI 交互"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"create-group",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#create-group",children:"#"}),"建群后自动开工、直接建话题群"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"botmux create-group"})," 在宿主终端或会话里都能跑，不用额外开关。普通多 Bot 群由 creator 点名目标："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" create-group"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" reviewer-a"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" reviewer-b"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "PR #123 评审"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --chat-mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" topic"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --kickoff-bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" reviewer-b"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --kickoff-prompt"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "请 review PR #123"'})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"管家需要新建独立任务群、隔离 worktree 并投递长任务书时，用原生一条命令（单 Bot 群自动选择唯一目标）："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" create-group"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"接活Bo"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<任务>"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --worktree"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"仓库路"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"径"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --kickoff-prompt-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"任务文"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"件"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --kickoff-as-owner"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json-status"})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--bot"}),"：至少一个，可重复。推荐写 Bot 显示名或完整 AppID。",(0,n.jsx)(e.strong,{children:"第一个是建群人（creator）"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--chat-mode topic"}),"：直接建成话题群（每条顶层消息自成一个话题）；",(0,n.jsx)(e.code,{children:"group"})," 或不写就是普通群。群形态只在建群那一刻能定，之后改不了。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--kickoff-bot"})," + ",(0,n.jsx)(e.code,{children:"--kickoff-prompt"}),"：建群成功后，由 creator @ 这个 Bot 发出正文。目标可用显示名、cliId、open_id 或 larkAppId，解析规则与 ",(0,n.jsx)(e.code,{children:"--bot"})," 一致；只有一个本机 Bot 时可省略。creator 不能靠自发唤醒自己，这种单 Bot 任务群要加 ",(0,n.jsx)(e.code,{children:"--kickoff-as-owner"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--kickoff-prompt-file <路径|->"}),"：读取 UTF-8 长任务文件，",(0,n.jsx)(e.code,{children:"-"})," 表示 stdin；与 ",(0,n.jsx)(e.code,{children:"--kickoff-prompt"})," 互斥，空、非 UTF-8 或超长输入在建群前拒绝。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--kickoff-as-owner"}),"：在具备能力的管家会话里以 owner 身份发送，建群前通过真实 credential grant 预检 ",(0,n.jsx)(e.code,{children:"im:message.send_as_user"})," 与安全 ",(0,n.jsx)(e.code,{children:"@"})," 所需的 ",(0,n.jsx)(e.code,{children:"im:chat.members:read"}),"，并把认证 session owner 的 union_id 转换为 creator 视角 open_id；只有该 owner 入群并成功受让群主后才发送。回读确认单 Bot 时不带 ",(0,n.jsx)(e.code,{children:"@"}),"，多 Bot 或成员数不确定时使用目标 app 自身 ",(0,n.jsx)(e.code,{children:"/bot/v3/info"})," 的实时显示名 ",(0,n.jsx)(e.code,{children:"@"}),"（缓存名只作发现提示，发送前名字变化会停止发送）；失败不会降级成 creator 自发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--working-dir <路径>"}),"：把新群给所有入群本机 Bot 绑定到这个目录，开话题时不再弹选仓卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--worktree <仓库路径>"}),"：新建、登记并绑定隔离 worktree，只绑定 kickoff 目标（无 kickoff 时为 creator）；与 ",(0,n.jsx)(e.code,{children:"--working-dir"})," / ",(0,n.jsx)(e.code,{children:"--cwd"})," / ",(0,n.jsx)(e.code,{children:"--dir"})," 互斥。可用 ",(0,n.jsx)(e.code,{children:"--worktree-branch"})," 和 ",(0,n.jsx)(e.code,{children:"--worktree-base"})," 指定分支与基点。未产生 chatId 的建群失败会回滚干净 worktree；回滚 claim 阶段持久记录在 ownership 账本，进程崩溃后可恢复且不会按路径删除人工替换目录。已有 chatId 则保留 worktree。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--json-status"}),"：在输出的 chatId 后追加一行结构化状态；使用 ",(0,n.jsx)(e.code,{children:"--worktree"})," 时含 ",(0,n.jsx)(e.code,{children:"worktreePath"})," / ",(0,n.jsx)(e.code,{children:"worktreeBranch"})," / ",(0,n.jsx)(e.code,{children:"worktreeBound"})," / ",(0,n.jsx)(e.code,{children:"worktreeBindingError"}),"，否则这些字段缺省。目标 worktree 绑定失败时不发送 kickoff，",(0,n.jsx)(e.code,{children:"success:false"})," 并非零退出；已有 chatId 时必须复用该群，不能重建。指定 kickoff 但没发出去同样非零退出。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["完整参数见 ",(0,n.jsx)(e.code,{children:"botmux create-group --help"}),"，跨机器的团队建群（",(0,n.jsx)(e.code,{children:"--team"})," / ",(0,n.jsx)(e.code,{children:"--agent"}),"）也在里面。"]}),`
`,(0,n.jsxs)(e.h2,{id:"其它配置命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其它配置命令",children:"#"}),"其它配置命令"]}),`























































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"用途"}),(0,n.jsx)(e.th,{children:"详见"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux voice"})}),(0,n.jsx)(e.td,{children:"配置语音总结与语音识别"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/voice.html",children:"语音"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session-tmp status|root|idle-max-days"})}),(0,n.jsx)(e.td,{children:"配置会话临时目录及默认关闭的休眠回收阈值"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/global-settings.html#session-tmp",children:"全局设置"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux plugin ..."})}),(0,n.jsx)(e.td,{children:"创建、安装、启用插件"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/plugins.html",children:"插件"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux sandbox-network-policy ..."})}),(0,n.jsx)(e.td,{children:"配置 Linux 本地会话的网络访问策略"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/sandbox.html",children:"沙盒"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux env-policy get|set|unset"})}),(0,n.jsx)(e.td,{children:"配置机器人进程继承哪些环境变量"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/bots-json.html",children:"bots.json"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux worker-budget status|set|unset"})}),(0,n.jsx)(e.td,{children:"查看或调整会话启动前的内存检查"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/global-settings.html",children:"全局设置"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux feedback storage ..."})}),(0,n.jsx)(e.td,{children:"查看或切换反馈数据的存储（SQLite / PostgreSQL）"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/feedback-storage.html",children:"反馈数据存储与迁移"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"botmux session start/send/publish ..."})," / ",(0,n.jsx)(e.code,{children:"botmux headless ..."})]}),(0,n.jsx)(e.td,{children:"脚本、CI 不进飞书群也能起会话、取结果"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/headless-session.html",children:"无群自动化会话"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux model-proxy serve"})}),(0,n.jsx)(e.td,{children:"在本机起 OpenAI 协议兼容入口（实验）"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/model-proxy.html",children:"模型协议代理"})})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"进阶多副本部署primary-模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进阶多副本部署primary-模式",children:"#"}),"进阶：多副本部署（primary 模式）"]}),`
`,(0,n.jsx)(e.p,{children:"普通单机部署可以跳过这一节。"}),`
`,(0,n.jsxs)(e.p,{children:["设置 ",(0,n.jsx)(e.code,{children:"BOTMUX_COORDINATION_MODE=primary"})," 后，会话状态以 PostgreSQL 里的记录为准，多台机器（副本）共享。这时："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["本地的 ",(0,n.jsx)(e.code,{children:"delete"}),"、",(0,n.jsx)(e.code,{children:"resume"}),"、",(0,n.jsx)(e.code,{children:"suspend"}),"（",(0,n.jsx)(e.code,{children:"--dry-run"})," 除外）、",(0,n.jsx)(e.code,{children:"maintenance suspend-idle"}),"，以及 ",(0,n.jsx)(e.code,{children:"list"})," 里的删除 / 恢复都会被拒绝。请到原话题用会话卡片关闭或恢复，保证操作经过统一的会话控制通道。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"list"})," 仍可用，但只做展示，不会自动清理本地会话。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"会话只在持有它的那台副本上运行，飞书回调和浏览器请求却可能落到任意副本："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"「显示 / 隐藏输出」按钮"}),"：由持有会话的副本执行并更新原卡片。只有有权操作该会话的人点击才生效；点到旧卡片或没有权限时，会提示改用最新卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Web 终端跨副本访问"}),`：请求落到别的副本时，会转发一跳到持有会话的副本。需要配置：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"BOTMUX_TERMINAL_ROUTE_HOST"}),"：其它副本能访问到本副本的 IP（如 Pod IP），必须是 IP。不设置则不参与转发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"BOTMUX_TERMINAL_ROUTE_PORT"}),"：其它副本访问本 Dashboard 用的端口（如 NodePort），默认取 ",(0,n.jsx)(e.code,{children:"BOTMUX_DASHBOARD_PORT"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"转发时不会带上 Cookie、Authorization 等登录凭据。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"哪些能跨副本"}),"：只有飞书卡片里自带凭据的终端链接能跨副本打开。Dashboard 里内嵌的终端、触屏动态链接、需要写权限的接管，都必须直接访问持有会话的副本（例如让负载均衡按会话粘滞），否则会返回 403。"]}),`
`,(0,n.jsx)(e.li,{children:"没开 primary 的部署不受以上影响。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"历史取证先索引再详情",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#历史取证先索引再详情",children:"#"}),"历史取证：先索引，再详情"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" history"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --scope"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --view"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" index"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --limit"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" history"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --view"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" index"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --query"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "queue"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" text,interactive"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --since"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-11-14T00:00:00+08:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" quoted"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" om_example_one"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" om_example_two"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --no-download"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" quoted"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" om_example_one"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --raw"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["默认 full 输出和单消息 quoted 的 JSON 形状保持兼容。index 不展开卡片/转发，返回最多 240 字符的预览和资源数量；指定消息详情仍保留全文和资源编号。",(0,n.jsx)(e.code,{children:"--no-download"})," 只跳过附件字节下载，默认 quoted 仍自动下载附件。"]}),`
`,(0,n.jsxs)(e.p,{children:["筛选仅覆盖 ",(0,n.jsx)(e.code,{children:"--limit"})," 读取的最近消息窗口，不能据此断言全群没有匹配。",(0,n.jsx)(e.code,{children:"--since"})," 包含边界，",(0,n.jsx)(e.code,{children:"--until"})," 不包含边界；时间推荐带时区。",(0,n.jsx)(e.code,{children:"retrieval"})," 报告读取窗口、筛选数量、详情失败和待展开 id。index 中 ",(0,n.jsx)(e.code,{children:"queryMatch=deferred"})," 表示卡片/转发内容未核验，应按 id 读详情；index 与 ",(0,n.jsx)(e.code,{children:"--with-card-json"})," 互斥。"]}),`
`,(0,n.jsxs)(e.p,{children:["批量 quoted 返回 ",(0,n.jsx)(e.code,{children:"messages"})," 和 ",(0,n.jsx)(e.code,{children:"errors"}),"；重复 id 去重，成功消息保持输入顺序，部分失败退出码 1 并保留已成功结果。请求缓存只在单次命令内生效，区分应用和卡片表示形式；下一次命令重新读取。两个命令均支持 ",(0,n.jsx)(e.code,{children:"--help"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"后台恢复诊断",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后台恢复诊断",children:"#"}),"后台恢复诊断"]}),`
`,(0,n.jsx)(e.p,{children:"后台恢复遇到执行进程启动、DNS/执行环境准备失败时，诊断会汇总私信机器人当前 owner；当前请求只收到简短暂不可用状态。Pi 检测到安装版本变化也汇总通知 owner，并继续在当前任务结束后休眠、下次输入使用新版本启动。启动、安装变化和内存告警各自按 2 秒窗口聚合、5 分钟冷却，避免不同问题互相抑制。"}),`
`,(0,n.jsx)(e.p,{children:"Mojo 的旧谱系隔离和历史配置提示保留为待交付状态。空白恢复及仅通知 owner 的历史输入重放都不会消费该状态；有明确 turn 的非空新输入接纳后，提示才投递到该输入的会话。输入拒绝或提示投递失败时保留待交付标记，后续输入可重试。静默任务、会议接收和无飞书通道仍遵循原有输出限制。"})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fcli-commands.md"]={toc:[{id:"最常用的命令",text:"最常用的命令",depth:2},{id:"配置机器人",text:"配置机器人",depth:2},{id:"交互式配置",text:"交互式配置",depth:3},{id:"scripted-setup",text:"脚本化配置（不进交互界面）",depth:3},{id:"extra-scopes",text:"添加内置清单之外的权限",depth:4},{id:"复制一个机器人",text:"复制一个机器人",depth:3},{id:"导出可分享的预设",text:"导出可分享的预设",depth:3},{id:"切换界面语言",text:"切换界面语言",depth:3},{id:"setup-lang",text:"安装向导里切换中英文",depth:4},{id:"启停-daemon",text:"启停 daemon",depth:2},{id:"upgrade",text:"升级",depth:2},{id:"管理会话",text:"管理会话",depth:2},{id:"查看会话botmux-list",text:"查看会话：`botmux list`",depth:3},{id:"关闭恢复挂起",text:"关闭、恢复、挂起",depth:3},{id:"批量休眠长期空闲的会话",text:"批量休眠长期空闲的会话",depth:3},{id:"拿可操作的终端链接",text:"拿可操作的终端链接",depth:3},{id:"从宿主-shell-主动发消息",text:"从宿主 shell 主动发消息",depth:2},{id:"参数速查",text:"参数速查",depth:3},{id:"发送卡片",text:"发送卡片",depth:3},{id:"加急和定时撤回",text:"加急和定时撤回",depth:3},{id:"回执与重试",text:"回执与重试",depth:3},{id:"dashboard-登录链接",text:"Dashboard 登录链接",depth:2},{id:"内存启动保护",text:"内存启动保护",depth:2},{id:"autostart",text:"开机自启",depth:2},{id:"会话内命令给-ai-用",text:"会话内命令（给 AI 用）",depth:2},{id:"消息与卡片",text:"消息与卡片",depth:3},{id:"会话与群",text:"会话与群",depth:3},{id:"飞书授权",text:"飞书授权",depth:3},{id:"agent-auth-request",text:"Agent 自助发起授权",depth:4},{id:"只读查询",text:"只读查询",depth:3},{id:"进阶能力各有专页",text:"进阶能力（各有专页）",depth:3},{id:"create-group",text:"建群后自动开工、直接建话题群",depth:3},{id:"其它配置命令",text:"其它配置命令",depth:2},{id:"进阶多副本部署primary-模式",text:"进阶：多副本部署（primary 模式）",depth:2},{id:"历史取证先索引再详情",text:"历史取证：先索引，再详情",depth:2},{id:"后台恢复诊断",text:"后台恢复诊断",depth:2}],title:"CLI 命令",headingTitle:"CLI 命令",frontmatter:{}},r.d(e,{},{default:l})}}]);