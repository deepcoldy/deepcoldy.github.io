"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["0o"],{ut(e,s,d){d.N(s);var r=d.r("A"),c=d.r("R");function n(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"macos-桌面版",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#macos-桌面版",children:"#"}),"macOS 桌面版"]}),`
`,(0,r.jsxs)(s.p,{children:["Botmux Desktop 是基于原生 Swift + WKWebView 的 Mac App。它内置独立的 ",(0,r.jsx)(s.code,{children:"botmux"})," 单文件运行时，",(0,r.jsxs)(s.strong,{children:["不用装 Node、也不用先装全局 ",(0,r.jsx)(s.code,{children:"botmux"})," 命令"]}),"，双击就能完成首次机器人配置、启动后台服务、打开 Dashboard 和查看日志。"]}),`
`,(0,r.jsx)(s.p,{children:"适合这些情况："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"你在 Mac 上用 botmux，想要一个轻量原生窗口与菜单栏入口，而不是记命令。"}),`
`,(0,r.jsx)(s.li,{children:"你不想在电脑上折腾 Node 版本或手动维护多份全局 CLI。"}),`
`,(0,r.jsx)(s.li,{children:"你希望登录 Mac 后 botmux 自动在后台跑起来，同时保持运行时自动更新。"}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["系统要求：",(0,r.jsx)(s.strong,{children:"macOS 13.0 (Ventura) 及以上"}),"（支持 Apple Silicon ",(0,r.jsx)(s.code,{children:"arm64"})," 与 Intel ",(0,r.jsx)(s.code,{children:"x64"}),"）。在 Linux 服务器或开发机上部署，请继续使用 ",(0,r.jsx)(s.a,{href:"/quickstart.html",children:"快速接入"})," 里的命令行安装。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"和命令行版是什么关系",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#和命令行版是什么关系",children:"#"}),"和命令行版是什么关系"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{}),(0,r.jsxs)(s.th,{children:["桌面版（原生 ",(0,r.jsx)(s.code,{children:"Botmux.app"}),"）"]}),(0,r.jsx)(s.th,{children:"命令行版（curl / npm 安装）"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"运行环境"}),(0,r.jsxs)(s.td,{children:["App 内嵌种子二进制，自动植入并运行于 ",(0,r.jsx)(s.code,{children:"~/.botmux/app-runtime/botmux"}),"（支持独立自更新）"]}),(0,r.jsxs)(s.td,{children:["你安装的 ",(0,r.jsx)(s.code,{children:"botmux"})," 程序"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"配置、会话、日志"}),(0,r.jsxs)(s.td,{children:["都在 ",(0,r.jsx)(s.code,{children:"~/.botmux"})]}),(0,r.jsxs)(s.td,{children:["都在 ",(0,r.jsx)(s.code,{children:"~/.botmux"}),"（",(0,r.jsx)(s.strong,{children:"同一份"}),"）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"终端 / Agent CLI"}),(0,r.jsxs)(s.td,{children:["缺失或失效时自动写入 ",(0,r.jsx)(s.code,{children:"~/.botmux/bin/botmux"})," shim（不覆盖正常工作的已有 CLI）"]}),(0,r.jsx)(s.td,{children:"已有全局命令"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"机器人进程"}),(0,r.jsx)(s.td,{children:"由 App 运行时启动，或与外部 CLI 协同管理"}),(0,r.jsxs)(s.td,{children:["由 ",(0,r.jsx)(s.code,{children:"botmux start"})," 启动"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["两边读写的是",(0,r.jsxs)(s.strong,{children:["同一个 ",(0,r.jsx)(s.code,{children:"~/.botmux"})]}),"：机器人配置（",(0,r.jsx)(s.code,{children:"bots.json"}),"）、会话、日志、后台进程记录完全共用。从命令行版切到桌面版不用重新配置机器人，桌面版安装后也会让 Agent 会话和终端开箱即可调用 ",(0,r.jsx)(s.code,{children:"botmux"})," 命令。"]}),`
`,(0,r.jsxs)(s.p,{children:["但",(0,r.jsx)(s.strong,{children:"同一时间只能有一方在管这批机器人"}),"。桌面版打开时会先识别正在运行的是哪一种安装：能定位到的更旧打包 CLI 会在首次打开时对齐到 App 运行时；源码 checkout 或更新版本的 CLI 则继续跟随；启动方式无法定位的运行时需要手动对齐接管，详见下面的 ",(0,r.jsx)(s.a,{href:"#%E6%89%93%E5%BC%80-app-%E6%97%B6%E4%BC%9A%E5%8F%91%E7%94%9F%E4%BB%80%E4%B9%88%E7%89%88%E6%9C%AC%E5%AF%B9%E9%BD%90%E4%B8%8E-cli-%E5%85%B1%E5%AD%98",children:"打开 App 时会发生什么"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"安装",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装",children:"#"}),"安装"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["打开 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/releases",rel:"noopener noreferrer",target:"_blank",children:"GitHub Releases"}),"，找到最新的正式版。"]}),`
`,(0,r.jsxs)(s.li,{children:["按你的 Mac 芯片架构下载对应安装包（",(0,r.jsx)(s.code,{children:".dmg"})," 或同名的 ",(0,r.jsx)(s.code,{children:".zip"}),`）：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Apple Silicon（M1 / M2 / M3 / M4 等）"}),"：",(0,r.jsx)(s.code,{children:"Botmux-<版本号>-mac-arm64.dmg"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Intel Mac"}),"：",(0,r.jsx)(s.code,{children:"Botmux-<版本号>-mac-x64.dmg"})]}),`
`,(0,r.jsxs)(s.li,{children:["安装包与内嵌 CLI 均经过 Apple Developer ID 签名与公证，双击打开不会被 Gatekeeper 拦截，且内嵌 CLI 固定签名身份 ",(0,r.jsx)(s.code,{children:"com.botmux.cli"}),"，自更新后无需重复授予系统权限。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["打开 DMG，把 ",(0,r.jsx)(s.strong,{children:"Botmux"})," 拖进「应用程序」文件夹。"]}),`
`,(0,r.jsx)(s.li,{children:"从「应用程序」或启动台打开 Botmux（内置单实例保护，重复打开会直接唤起已有窗口）。"}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["只有正式版带桌面安装包。",(0,r.jsx)(s.code,{children:"-canary"}),"、",(0,r.jsx)(s.code,{children:"-beta"})," 这类预览版只有命令行版。另外，桌面包在正式版发布后异步挂载，刚发版的几分钟里可能还看不到。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"开始前"}),"：你要用的 AI CLI（如 ",(0,r.jsx)(s.code,{children:"claude"}),"、",(0,r.jsx)(s.code,{children:"codex"}),"）仍然要先在终端里装好、登录好，默认还需要 tmux，见 ",(0,r.jsx)(s.a,{href:"/prerequisites.html",children:"前置要求"}),"。App 会探测你登录 shell 配置（zsh / bash / fish）里的 PATH，所以终端里能找到的命令，App 启动的机器人也能找到。"]}),`
`,(0,r.jsxs)(s.h2,{id:"第一次使用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第一次使用",children:"#"}),"第一次使用"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"完全没配过机器人"}),"：直接双击打开 App 即可，不需要先装命令行或打开终端。App 会自动在仅本机可访问的地址（",(0,r.jsx)(s.code,{children:"127.0.0.1"}),"）启动本地引导控制台并打开「添加机器人」向导："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"飞书扫码自动创建"}),"（推荐）：手机飞书扫一次码，自动创建应用、配置权限并保存上线。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"手动填入 App ID / Secret"}),"：如果已有飞书或 Lark 开放平台应用，切换到「手动填入 App ID / Secret」填写凭证与管理员即可。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"仅本地模式"}),"：不需要飞书应用时，也可以创建仅本机使用的机器人。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"保存第一个机器人后，服务会自动将其拉起并切换为运行中，无需重启 App。如果没配置任何机器人就退出 App，引导阶段拉起的后台服务也会一并干净关闭。后续再添加更多机器人，随时点顶栏「添加机器人」即可。"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"以前用过命令行版"}),"：直接打开 App 即可。它会读取 ",(0,r.jsx)(s.code,{children:"~/.botmux"})," 里已有的机器人配置与运行记录，并按下面的版本对齐规则自动对齐或跟随。"]}),`
`,(0,r.jsxs)(s.h2,{id:"日常使用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日常使用",children:"#"}),"日常使用"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"服务运行中"}),"：窗口直接展示完整的 Web Dashboard（包含总览、会话、群组、定时、Bot 配置、设置、文件/配置导出下载及中 / EN 切换），与浏览器体验完全一致，见 ",(0,r.jsx)(s.a,{href:"/dashboard.html",children:"Dashboard 管控面"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"服务未运行 / 未配置 / 需处理"}),"：窗口展示轻量原生状态页，提供启动 / 重启 / 对齐版本 / 更新运行时 / 查看日志 / 打开日志目录 / 开机启动开关与中 / EN 语言切换。若检测到旧版命令行自启（",(0,r.jsx)(s.code,{children:"~/Library/LaunchAgents/com.botmux.daemon.plist"}),"），状态页和菜单栏都会提示运行 ",(0,r.jsx)(s.code,{children:"botmux autostart disable"})," 以避免登录后重复拉起。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"常见操作："}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"想做什么"}),(0,r.jsx)(s.th,{children:"怎么做"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"启动 / 停止 / 重启所有机器人"}),(0,r.jsx)(s.td,{children:"菜单栏图标的「启动 Botmux / 停止 / 重启」，或状态页按钮"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"看日志"}),(0,r.jsxs)(s.td,{children:["菜单栏「打开日志目录」（打开 ",(0,r.jsx)(s.code,{children:"~/.botmux/logs"}),"），或在状态页点「查看日志」"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"登录 Mac 后自动运行"}),(0,r.jsxs)(s.td,{children:["在菜单栏或状态页打开「开机启动」（使用 macOS 原生 ",(0,r.jsx)(s.code,{children:"SMAppService"})," 登录项），登录后静默驻留菜单栏并自动拉起服务"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"关掉窗口"}),(0,r.jsxs)(s.td,{children:["点红色关闭按钮只是",(0,r.jsx)(s.strong,{children:"隐藏窗口"}),"，机器人继续在后台跑。点菜单栏图标或再次点击 Dock / App 图标即可唤回"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"切换界面语言"}),(0,r.jsx)(s.td,{children:"在状态页右上角点「EN / 中文」可同时切换原生菜单栏与主菜单语言（默认跟随 macOS 系统语言）"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"菜单栏图标菜单（随系统或 App 语言自动显示中文 / 英文）："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"Botmux · 运行中（N/M 在线）"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"App 运行时 <版本号>"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"──────────────────────────"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"检查更新 / 更新运行时到 <新版本> / 下载 Botmux.app <新版本>…"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"──────────────────────────"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"显示控制台"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"启动 Botmux / 停止 / 重启"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"──────────────────────────"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"开机启动"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"打开日志目录"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"打开 ~/.botmux"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"──────────────────────────"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"退出 Botmux (⌘Q)"})})]})})}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["「退出 Botmux」只退出桌面外壳窗口，",(0,r.jsx)(s.strong,{children:"不会停止已配置机器人的后台服务"}),"（就像关闭终端窗口不会停掉 ",(0,r.jsx)(s.code,{children:"botmux start"})," 起的 daemon 一样）。想让机器人也停下来，先点「停止」再退出。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"打开-app-时会发生什么版本对齐与-cli-共存",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开-app-时会发生什么版本对齐与-cli-共存",children:"#"}),"打开 App 时会发生什么（版本对齐与 CLI 共存）"]}),`
`,(0,r.jsxs)(s.p,{children:["App 启动时会检查 ",(0,r.jsx)(s.code,{children:"~/.botmux/app-runtime/botmux"})," 与当前正在运行的 fleet，并尽量沿用能定位到的启动方式："]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"当前情况"}),(0,r.jsx)(s.th,{children:"App 的动作"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"没有在跑"}),(0,r.jsxs)(s.td,{children:["用 ",(0,r.jsx)(s.code,{children:"~/.botmux/app-runtime/botmux"})," 启动（0-bot 时进入本地引导模式）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"已经是 App 运行时在跑"}),(0,r.jsx)(s.td,{children:"直接展示 Dashboard；若刚覆盖安装了新版 App，则自动平滑重启到新运行时"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["由",(0,r.jsx)(s.strong,{children:"更旧的、可定位的打包 CLI"}),"（curl 装在 ",(0,r.jsx)(s.code,{children:"~/.botmux/bin/botmux"})," 的独立二进制、npm/pnpm 全局安装）在跑，且已有配置机器人或在线 daemon"]}),(0,r.jsx)(s.td,{children:"首次打开 App 时自动对齐到 App 运行时（正常交接，会话自动恢复、配置不受影响）；对齐后由 App 运行时管理"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["由",(0,r.jsx)(s.strong,{children:"源码 git checkout"})," 或",(0,r.jsx)(s.strong,{children:"更新版本的 CLI"})," 在跑"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"不会静默抢占或降级"}),"，继续跟随该安装，启动 / 停止 / 重启走它自己的程序，并在菜单栏 / 状态页给出手动对齐或更新提示"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"有 botmux 进程在跑但启动方式无法定位（例如启动器文件已被删除）"}),(0,r.jsx)(s.td,{children:"不自动接管；菜单栏菜单会出现「切换到 App 运行时（重启 fleet）」入口，可手动用自带运行时恢复（已有配置机器人或在线 daemon 时）。状态页的「对齐」按钮对应上一行的更旧可定位 CLI"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["对齐或接管是",(0,r.jsx)(s.strong,{children:"正常的交接"}),"，不是命令行版被破坏了："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["不会删除或改动 ",(0,r.jsx)(s.code,{children:"~/.botmux"})," 里的配置。"]}),`
`,(0,r.jsxs)(s.li,{children:["和平时 ",(0,r.jsx)(s.code,{children:"botmux restart"})," 一样，进行中的会话会在重启后自动恢复。"]}),`
`,(0,r.jsx)(s.li,{children:"只替换 botmux 自己的核心进程，插件服务不受影响。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["自动对齐只在已有配置机器人或在线 daemon 时触发；极端的 0 机器人引导记录（",(0,r.jsx)(s.code,{children:"bots.json"})," 为空、只有 dashboard 进程）不满足触发条件，可在终端执行 ",(0,r.jsx)(s.code,{children:"botmux stop"})," 清理运行记录后重新打开 App，再按「添加机器人」向导配置。"]}),`
`,(0,r.jsxs)(s.p,{children:["关于 CLI shim（",(0,r.jsx)(s.code,{children:"~/.botmux/bin/botmux"}),"）："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["首次在纯 App 环境打开时，会自动把 ",(0,r.jsx)(s.code,{children:"~/.botmux/bin/botmux"})," 指向 ",(0,r.jsx)(s.code,{children:"~/.botmux/app-runtime/botmux"}),"；若登录 shell 的 PATH 中尚无 ",(0,r.jsx)(s.code,{children:"botmux"}),"，只会自动追加一次 PATH 配置（如果用户手动删掉不会反复重写）。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果你机器上本来就装着正常工作的命令行版 ",(0,r.jsx)(s.code,{children:"botmux"}),"，App 不会覆盖它；只有在目标缺失或指向已删除路径（悬空）时才自动修复。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["另外，",(0,r.jsx)(s.strong,{children:"App 开着的时候"}),"，如果你又在终端里跑了 ",(0,r.jsx)(s.code,{children:"botmux restart"})," / ",(0,r.jsx)(s.code,{children:"botmux start"}),"：能定位的安装会在几秒内被重新识别——源码 checkout 或更新版本继续跟随；更旧的打包 CLI 按上面的对齐规则处理。这样可以避免两个版本同时连着同一批机器人。"]}),`
`,(0,r.jsxs)(s.h2,{id:"升级与运行时自更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#升级与运行时自更新",children:"#"}),"升级与运行时自更新"]}),`
`,(0,r.jsxs)(s.p,{children:["桌面版的",(0,r.jsx)(s.strong,{children:"运行时"}),"与",(0,r.jsx)(s.strong,{children:"原生外壳"}),"解耦更新："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"运行时自动更新 / 应用内更新"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["复用 ",(0,r.jsx)(s.code,{children:"maintenance.autoUpdate"}),"（在 Dashboard 设置或 ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"})," 中配置）：开启时由 daemon 按计划更新（或当 fleet 非 App 运行时由 App 自动更新）；关闭时在菜单栏显示 ",(0,r.jsx)(s.code,{children:"●"})," 徽标与系统通知提醒，点「更新运行时」或「检查更新」即可一键升级 ",(0,r.jsx)(s.code,{children:"~/.botmux/app-runtime/botmux"}),"，",(0,r.jsx)(s.strong,{children:"无需每次重新下载 DMG"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["每次自更新都会执行强校验（npm 镜像包校验 SHA-512，GitHub Release 强制校验 ",(0,r.jsx)(s.code,{children:".sha256"}),"，缺失即拒绝），置换前保留 ",(0,r.jsx)(s.code,{children:"botmux.prev"})," 备份；如果新二进制探针或重启 fleet 失败，会自动回滚到上一可用版本。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"App 外壳更新"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["当新版本发布了新版 ",(0,r.jsx)(s.code,{children:"Botmux.app"})," 外壳时，菜单栏和系统通知会提示「下载 Botmux.app ",(0,r.jsx)(s.code,{children:"<版本号>"}),"…」。下载对应架构（",(0,r.jsx)(s.code,{children:"arm64"})," 或 ",(0,r.jsx)(s.code,{children:"x64"}),"）的新 DMG 拖进「应用程序」覆盖即可。"]}),`
`,(0,r.jsxs)(s.li,{children:["覆盖安装后重新打开 App：若 fleet 由 App 运行时管理，App 会把新种子植入 ",(0,r.jsx)(s.code,{children:"~/.botmux/app-runtime"})," 并平滑重启到新运行时（进行中的会话自动恢复）；若 App 正在跟随一个命令行版安装，升级外壳不会替换那个 CLI——命令行版要靠 ",(0,r.jsx)(s.code,{children:"botmux update"})," 或重跑 curl 安装脚本单独升级，两边版本可以不同。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"切回命令行版",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切回命令行版",children:"#"}),"切回命令行版"]}),`
`,(0,r.jsxs)(s.p,{children:["想改回由终端里的 ",(0,r.jsx)(s.code,{children:"botmux"})," 单独管理："]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"在 App 菜单栏点「停止」（可选，可减少一次重启）。"}),`
`,(0,r.jsx)(s.li,{children:"关掉菜单栏或状态页的「开机启动」。"}),`
`,(0,r.jsx)(s.li,{children:"选择「退出 Botmux」（或按 ⌘Q）。"}),`
`,(0,r.jsxs)(s.li,{children:["在终端执行 ",(0,r.jsx)(s.code,{children:"botmux start"}),"（之前点过停止）或 ",(0,r.jsx)(s.code,{children:"botmux restart"}),"（未停止）。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"只要 App 没开，命令行版就会一直管着机器人；哪天再打开 App，它会按上面的规则识别、跟随或对齐。"}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["如果同时开启了 App 的「开机启动」和命令行的 ",(0,r.jsx)(s.code,{children:"botmux autostart enable"}),"，登录后命令行版会先拉起机器人；新版 App 能识别能定位的命令行安装（源码 checkout / 更新版本继续跟随，更旧打包 CLI 按规则对齐），通常不再有多余重启。建议只保留一个自启，避免两个外壳同时驻留：用桌面版请执行 ",(0,r.jsx)(s.code,{children:"botmux autostart disable"}),"；用命令行版请关闭 App 的「开机启动」。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"常见问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"App 一直显示「需要处理」，控制台打不开？"}),`
先在状态页点「查看日志」或菜单栏「打开日志目录」排查。常见原因：`,(0,r.jsx)(s.code,{children:"~/.botmux/bots.json"})," 格式错误，或端口冲突；如果 App 正在识别外部 fleet 或执行对齐交接，稍等几秒。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["机器人提示找不到 ",(0,r.jsx)(s.code,{children:"claude"})," / ",(0,r.jsx)(s.code,{children:"codex"}),"？"]}),`
App 会读取登录 shell 的 PATH。先在新终端确认 `,(0,r.jsx)(s.code,{children:"which claude"})," 可用；若是在 App 打开后才安装 CLI 或修改 shell 配置，先退出 App（⌘Q）再重新打开，然后点「重启」让后台服务加载新 PATH。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"退出 App 后机器人还在回消息？"}),`
正常设计。退出外壳不会停掉后台服务；需要停机请先点「停止」。`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"我能同时用桌面版和命令行版吗？"}),`
可以。两边共用 `,(0,r.jsx)(s.code,{children:"~/.botmux"}),"，纯查看命令（如 ",(0,r.jsx)(s.code,{children:"botmux status"}),"、",(0,r.jsx)(s.code,{children:"botmux logs"}),"）随时可用；App 也会自动为终端与 Agent 维护 ",(0,r.jsx)(s.code,{children:"~/.botmux/bin/botmux"}),"。App 打开时会识别正在运行的安装：能定位的源码 checkout 或更新 CLI 会被跟随（界面上的启动 / 停止 / 重启实际调用该 CLI 的程序，核心进程仍由它管理）；更旧的打包 CLI 在首次打开时按规则对齐到 App 运行时；启动方式无法定位时可手动对齐接管。App 退出后，命令行版照常管理。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...c.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fdesktop.md"]={toc:[{id:"和命令行版是什么关系",text:"和命令行版是什么关系",depth:2},{id:"安装",text:"安装",depth:2},{id:"第一次使用",text:"第一次使用",depth:2},{id:"日常使用",text:"日常使用",depth:2},{id:"打开-app-时会发生什么版本对齐与-cli-共存",text:"打开 App 时会发生什么（版本对齐与 CLI 共存）",depth:2},{id:"升级与运行时自更新",text:"升级与运行时自更新",depth:2},{id:"切回命令行版",text:"切回命令行版",depth:2},{id:"常见问题",text:"常见问题",depth:2}],title:"macOS 桌面版",headingTitle:"macOS 桌面版",frontmatter:{}},d.d(s,{},{default:l})}}]);