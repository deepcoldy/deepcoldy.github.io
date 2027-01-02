"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["8jg"],{ey(s,e,r){r.N(e);var n=r.r("A"),i=r.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"core-onlyapionlyapi-控制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#core-onlyapionlyapi-控制",children:"#"}),"Core-only（apiOnly）API 控制"]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"想把 botmux 嵌进自己的系统，用 HTTP 驱动 CLI 跑任务，又不想接飞书？用 core-only。"}),`
`,(0,n.jsxs)(e.p,{children:["它是一个",(0,n.jsxs)(e.strong,{children:["单进程、固定端口、只监听 ",(0,n.jsx)(e.code,{children:"127.0.0.1"})]})," 的 botmux：不需要飞书凭证，不读 ",(0,n.jsx)(e.code,{children:"bots.json"}),"，也不起 supervisor 和 dashboard。你的编排器（任务 runner、CI、后端服务、沙箱）通过 HTTP 让它跑 CLI（codex / claude-code 等），轮询结果，需要时再拿一个 Web 终端看现场。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这篇写给",(0,n.jsx)(e.strong,{children:"把 botmux 嵌进自己产品"}),"的集成方，比如在沙箱里放一个 botmux 跑 codex。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你只是想让外部系统触发一个",(0,n.jsx)(e.strong,{children:"已经在飞书群里运行的普通机器人"}),"，请看 ",(0,n.jsx)(e.a,{href:"/api-task-trigger.html",children:"API 编程式触发任务"}),"。两篇是互补的：请求体、幂等、轮询状态这些契约在 core-only 下完全一样，本文只讲 core-only 自己的部分：启动、就绪、中断、Web 终端、鉴权和安全边界。"]}),`
`,(0,n.jsxs)(e.p,{children:["另外两个相关入口：只想在本机脚本或 CI 里起会话、取结果，用 ",(0,n.jsx)(e.a,{href:"/headless-session.html",children:"无群自动化会话"}),"；想让 OpenAI 协议的工具复用 CLI 的模型登录，用 ",(0,n.jsx)(e.a,{href:"/model-proxy.html",children:"模型协议代理"}),"（它底下跑的就是一个 core-only 实例）。"]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"一图看懂",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一图看懂",children:"#"}),"一图看懂"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"你的编排器                                botmux serve --api-only（127.0.0.1:8930）"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"───────────                               ─────────────────────────────────────────"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"1. 启动进程，等 GET /healthz → 200   ──▶  绑定端口 → 恢复旧会话 → 打印 ready line"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"2. POST /api/trigger（异步）         ──▶  起 CLI（codex / claude-code …）跑任务"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                                     ◀──  { sessionId, triggerId }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"3. GET  …/trigger-result 轮询        ──▶  running → completed / failed / interrupted"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"   （可选）POST …/turns/<triggerId>/interrupt  只停这一轮，会话保留"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"4. （可选）GET …/write-link（需签名）──▶  返回可输入的 Web 终端 URL"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"日常集成只用到第 1～3 步，都不需要签名。"}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"1-它和普通-botmux-有什么不同",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-它和普通-botmux-有什么不同",children:"#"}),"1. 它和普通 botmux 有什么不同"]}),`








































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{}),(0,n.jsxs)(e.th,{children:["普通 ",(0,n.jsx)(e.code,{children:"botmux start"}),"（fleet）"]}),(0,n.jsxs)(e.th,{children:[(0,n.jsx)(e.code,{children:"botmux serve --api-only"}),"（core-only）"]})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"进程"}),(0,n.jsx)(e.td,{children:"supervisor + dashboard + 每个机器人一个 daemon"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"单进程"}),"，前台运行，进程在服务就在"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"飞书凭证"}),(0,n.jsxs)(e.td,{children:["必须有 ",(0,n.jsx)(e.code,{children:"larkAppSecret"})]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"完全不需要"}),"，也不连飞书"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"机器人配置"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"~/.botmux/bots.json"})," / ",(0,n.jsx)(e.code,{children:"BOTS_CONFIG"})]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"忽略这两者"}),"，自动生成唯一一个 apiOnly 机器人（仍会读全局 ",(0,n.jsx)(e.code,{children:"~/.botmux/.env"})," 和全局配置）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"结果去哪"}),(0,n.jsx)(e.td,{children:"回复发到飞书话题"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"不往飞书发任何消息"}),"，结果只能通过 HTTP 取"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"端口"}),(0,n.jsx)(e.td,{children:"被占用时自动往上找"}),(0,n.jsxs)(e.td,{children:["固定端口，只绑 ",(0,n.jsx)(e.code,{children:"127.0.0.1"}),"，",(0,n.jsx)(e.strong,{children:"绑不上就直接退出"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"数据目录"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"~/.botmux/data"})}),(0,n.jsxs)(e.td,{children:["独立的 ",(0,n.jsx)(e.code,{children:"~/.botmux/core-only/<botId>/data"})]})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["一句话：core-only 是一个",(0,n.jsx)(e.strong,{children:"无界面、单租户、只走本机回环"}),"的 botmux。它保留了完整的 daemon HTTP 接口，只是去掉了飞书那一侧。"]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"2-启动",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-启动",children:"#"}),"2. 启动"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 推荐：CLI 子命令。前台运行、继承 stdout，方便 launcher 盯 ready line"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"BOTMUX_API_PORT"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"8930"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --api-only"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 也可以用参数写"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --api-only"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 8930"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --cli"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" codex"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --working-dir"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /path/to/repo"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# npm 安装时也能直接跑入口文件（嵌入式 spawn 用；单文件二进制版没有 dist/，请用上面的子命令）"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"BOTMUX_API_PORT"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"8930"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" node"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"pk"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"/dist/index-core-only.js"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"参数和环境变量（两者都给时，参数优先）："}),`



























































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"参数"}),(0,n.jsx)(e.th,{children:"环境变量"}),(0,n.jsx)(e.th,{children:"默认值"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--port"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_API_PORT"})}),(0,n.jsxs)(e.td,{children:["无，",(0,n.jsx)(e.strong,{children:"必填"})]}),(0,n.jsx)(e.td,{children:"监听端口，绑不上就退出"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--bot"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_API_ONLY_BOT"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"local_riff"})}),(0,n.jsxs)(e.td,{children:["机器人 id，必须形如 ",(0,n.jsx)(e.code,{children:"local_<名字>"}),"（字母、数字、",(0,n.jsx)(e.code,{children:"."}),"、",(0,n.jsx)(e.code,{children:"_"}),"、",(0,n.jsx)(e.code,{children:"-"}),"）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--cli"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_CORE_CLI"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"codex-app"})}),(0,n.jsxs)(e.td,{children:["跑哪个 CLI，如 ",(0,n.jsx)(e.code,{children:"codex"}),"、",(0,n.jsx)(e.code,{children:"claude-code"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--working-dir"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_CORE_WORKING_DIR"})}),(0,n.jsx)(e.td,{children:"当前目录"}),(0,n.jsx)(e.td,{children:"CLI 的工作目录"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--state-dir"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_CORE_STATE_DIR"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"~/.botmux/core-only/<botId>/data"})}),(0,n.jsx)(e.td,{children:"会话数据放哪"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--backend"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_CORE_BACKEND"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"tmux"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"tmux"})," 或 ",(0,n.jsx)(e.code,{children:"pty"}),"。宿主起不了可靠的 tmux 时再选 ",(0,n.jsx)(e.code,{children:"pty"}),"；",(0,n.jsx)(e.code,{children:"pty"})," 在 daemon 重启后接不回原来的终端"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"无"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_CORE_MODEL"})}),(0,n.jsx)(e.td,{children:"未设置"}),(0,n.jsx)(e.td,{children:"覆盖默认模型"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"无"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BOTMUX_CORE_CODEX_AUTH_SYNC"})}),(0,n.jsx)(e.td,{children:"未设置（共享）"}),(0,n.jsxs)(e.td,{children:["设为 ",(0,n.jsx)(e.code,{children:"isolated"})," 时，Codex 只用这个机器人自己的 ",(0,n.jsx)(e.code,{children:"CODEX_HOME"}),"，不读也不复制机器上的全局登录"]})]})]})]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"选哪个 CLI？"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"codex-app"}),"（默认）：走 app-server，结果是结构化的，",(0,n.jsx)(e.strong,{children:"没有可视终端"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"codex"}),"、",(0,n.jsx)(e.code,{children:"claude-code"})," 等：在 tmux 里跑真正的 TUI，可以通过 Web 终端围观或接手（见第 4 节）。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"什么时候算起好了",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么时候算起好了",children:"#"}),"什么时候算「起好了」"]}),`
`,(0,n.jsxs)(e.p,{children:["daemon 是",(0,n.jsx)(e.strong,{children:"先绑端口、再恢复旧会话"}),"的。端口能连上不代表能接任务，要等就绪："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"stdout 的 ready line"}),"（格式固定，可用正则 ",(0,n.jsx)(e.code,{children:"^\\[core-only\\] listening on "}),` 匹配），恢复完成后才打印：
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"[core-only] listening on 127.0.0.1:8930 (bot local_riff, cli codex-app)"})})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"GET /healthz"})}),`（无需签名）：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["还没好 → ",(0,n.jsx)(e.code,{children:'503 {"ok":false,"status":"starting"}'})]}),`
`,(0,n.jsxs)(e.li,{children:["好了 → ",(0,n.jsx)(e.code,{children:'200 {"ok":true}'})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["没就绪时，",(0,n.jsx)(e.code,{children:"/api/trigger"}),"、",(0,n.jsx)(e.code,{children:"trigger-result"}),"、",(0,n.jsx)(e.code,{children:"insight"}),"、",(0,n.jsx)(e.code,{children:"host-facts"})," 和中断接口也都会直接返回 ",(0,n.jsx)(e.code,{children:"503 starting"}),"，所以即使你跳过探针，也不会把任务发进正在恢复的会话。推荐做法仍然是：",(0,n.jsxs)(e.strong,{children:["先轮询 ",(0,n.jsx)(e.code,{children:"/healthz"})," 到 200，再发第一条任务"]}),"。"]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"/__health"})," 也是公开的，但它",(0,n.jsx)(e.strong,{children:"永远返回 200"}),"，只能说明进程活着，不能用来判断能不能接任务。"]}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"3-跑任务触发轮询中断",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-跑任务触发轮询中断",children:"#"}),"3. 跑任务：触发、轮询、中断"]}),`
`,(0,n.jsxs)(e.p,{children:["请求体、幂等键、轮询状态的完整说明见 ",(0,n.jsx)(e.a,{href:"/api-task-trigger.html",children:"API 编程式触发任务"}),"。core-only 下多了几条规则："]}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"规则"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"必须指定 HTTP 应答方式"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"options.waitForFinalOutput"}),"（同步等结果）或 ",(0,n.jsx)(e.code,{children:"options.asyncReturnSessionId"}),"（异步拿 sessionId），二选一。都不传 → ",(0,n.jsx)(e.code,{children:"400 bad_request"}),"，因为没有飞书群可以回复"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"不能指向飞书"}),(0,n.jsxs)(e.td,{children:["传真实的飞书 ",(0,n.jsx)(e.code,{children:"chatId"})," 或 ",(0,n.jsx)(e.code,{children:"rootMessageId"})," → ",(0,n.jsx)(e.code,{children:"400"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"可以续接自己的会话"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"target.sessionId"})," 只能是本服务自己的会话，用来在同一会话里追加一轮"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["指令放顶层 ",(0,n.jsx)(e.code,{children:"instruction"})]}),(0,n.jsxs)(e.td,{children:["不是 ",(0,n.jsx)(e.code,{children:"prompt"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"轮询用完整 sessionId"}),(0,n.jsxs)(e.td,{children:["是 UUID，不是日志里 ",(0,n.jsx)(e.code,{children:"[worker:xxxxxxxx]"})," 那种短 tag，用短 tag 会得到 ",(0,n.jsx)(e.code,{children:"session_not_found"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"options.model"})," / ",(0,n.jsx)(e.code,{children:"options.reasoningEffort"})]}),(0,n.jsx)(e.td,{children:"只对支持切换模型/思考强度的 CLI 生效，且只作用于新建会话，细节见触发文档"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"触发和轮询",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发和轮询",children:"#"}),"触发和轮询"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 触发（异步）：无需签名"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" http://127.0.0.1:8930/api/trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "source": {"type": "webhook"},'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "target": {"kind": "turn", "botId": "local_riff"},'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "envelope": {"format": "text", "sourceName": "my-runner", "trusted": false},'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "instruction": "跑一下测试并报告结果",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "options": {"asyncReturnSessionId": true}'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"}'"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:'# → {"ok":true, "triggerId":"trg_...", "async":{"sessionId":"<uuid>", ...}}'})}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 轮询：无需签名"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<uuid>/trigger-result"'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# → state: running / completed / failed / not_found，被中断的轮次是 interrupted"})})]})})}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["请使用 ",(0,n.jsx)(e.strong,{children:"v3.9.0 及以上"}),"版本。更早的版本里，core-only 跑 claude-code 时首轮可能一直停在 ",(0,n.jsx)(e.code,{children:"running"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"只停这一轮会话不关",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只停这一轮会话不关",children:"#"}),"只停这一轮（会话不关）"]}),`
`,(0,n.jsx)(e.p,{children:"任务跑偏了、想停下来但保留会话继续聊，用中断接口（无需签名）："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<uuid>/turns/<triggerId>/interrupt"'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:'# → {"ok":true, "action":"interrupted", "sessionId":"<uuid>", "triggerId":"trg_..."}'})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["只会停",(0,n.jsx)(e.strong,{children:"你指定的那一轮"}),"。botmux 会先确认 CLI 当前跑的确实是这一轮，才发送中断；确认不了就拒绝，绝不会误停别的轮次。"]}),`
`,(0,n.jsxs)(e.li,{children:["之后轮询这一轮会得到 ",(0,n.jsx)(e.code,{children:'state: "interrupted"'}),"。会话仍然开着，可以用 ",(0,n.jsx)(e.code,{children:"target.sessionId"})," 再发下一轮。"]}),`
`,(0,n.jsxs)(e.li,{children:["重复中断同一轮会直接返回成功（带 ",(0,n.jsx)(e.code,{children:"idempotent: true"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["可能的失败：",(0,n.jsx)(e.code,{children:"404"}),"（会话不存在或已关闭，或这个会话里没有这一轮）、",(0,n.jsx)(e.code,{children:"409"}),"（这一轮已经结束、不在当前 daemon 进程里跑，或 CLI 当前跑的已不是这一轮）、",(0,n.jsx)(e.code,{children:"503"}),"（中断没送达，可以稍后重试）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["想",(0,n.jsx)(e.strong,{children:"连会话一起关掉"}),"，用 ",(0,n.jsx)(e.code,{children:"POST /api/sessions/:id/close"}),"，它需要签名，见 ",(0,n.jsx)(e.a,{href:"/api-task-trigger.html",children:"API 编程式触发任务"})," 的「关闭整个会话」一节。"]}),`
`,(0,n.jsxs)(e.h3,{id:"读取会话宿主信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#读取会话宿主信息",children:"#"}),"读取会话宿主信息"]}),`
`,(0,n.jsx)(e.p,{children:"如果你把 botmux 当成 CLI 会话的宿主，需要知道「这个会话还在不在」，可以读："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<uuid>/host-facts"'})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["返回 ",(0,n.jsx)(e.code,{children:"{ ok: true, facts: {...} }"}),"，里面有："]}),`





























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"字段"}),(0,n.jsx)(e.th,{children:"含义"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"sessionId"})," / ",(0,n.jsx)(e.code,{children:"cli"})," / ",(0,n.jsx)(e.code,{children:"backend"})," / ",(0,n.jsx)(e.code,{children:"sessionStatus"})]}),(0,n.jsxs)(e.td,{children:["会话 id、CLI、后端（tmux/pty）、会话是 ",(0,n.jsx)(e.code,{children:"active"})," 还是 ",(0,n.jsx)(e.code,{children:"closed"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"liveness"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"exists"})," / ",(0,n.jsx)(e.code,{children:"missing"})," / ",(0,n.jsx)(e.code,{children:"unknown"})," 三种"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"worker.present"})," / ",(0,n.jsx)(e.code,{children:"ready"})," / ",(0,n.jsx)(e.code,{children:"generation"})]}),(0,n.jsx)(e.td,{children:"worker 是否在、是否就绪、第几代"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"native.sessionId"})}),(0,n.jsx)(e.td,{children:"CLI 自己的 session/thread id"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"native.activeTurnId"})}),(0,n.jsx)(e.td,{children:"botmux 当前这一轮的 id（不是 CLI 内部的 turn id）"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["它",(0,n.jsx)(e.strong,{children:"不会"}),"返回 tmux socket、PID、worker token、环境变量或终端写入权限。"]}),`
`,(0,n.jsx)(e.p,{children:"两点注意："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"unknown"})," 不等于 ",(0,n.jsx)(e.code,{children:"missing"}),"，不要据此另起一个替代会话。"]}),`
`,(0,n.jsx)(e.li,{children:"CLI 这一轮结束了，不代表你的业务完成了。编排器仍要自己校验结果、保存证据，再推进自己的状态。"}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"4-web-终端",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-web-终端",children:"#"}),"4. Web 终端"]}),`
`,(0,n.jsxs)(e.p,{children:["用可视 CLI（",(0,n.jsx)(e.code,{children:"--cli codex"}),"、",(0,n.jsx)(e.code,{children:"claude-code"})," 等）时，可以在浏览器里看 CLI 的实时画面，甚至直接输入。"]}),`
`,(0,n.jsxs)(e.h3,{id:"只读轮询结果里自带",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只读轮询结果里自带",children:"#"}),"只读：轮询结果里自带"]}),`
`,(0,n.jsxs)(e.p,{children:["只要会话的 worker 还活着，",(0,n.jsx)(e.code,{children:"trigger-result"})," 的响应会额外带上 ",(0,n.jsx)(e.code,{children:"readOnlyUrl"})," 和 ",(0,n.jsx)(e.code,{children:"viewToken"}),"。打开 ",(0,n.jsx)(e.code,{children:"readOnlyUrl"})," 就能看画面，但不能输入。"]}),`
`,(0,n.jsx)(e.p,{children:"会话已关闭、或者重启后还没有活着的 worker 时，不会带这两个字段，所以拿到的链接总是能连上的。这是 core-only 独有的；普通 fleet 的轮询响应里没有它们。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"viewToken"})," 跟着 worker 走：worker 重启后会换一个新的，旧链接随之失效。所以只读链接请以最近一次轮询返回的为准，不要长期缓存。"]}),`
`,(0,n.jsxs)(e.h3,{id:"可输入调用-write-link需签名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可输入调用-write-link需签名",children:"#"}),"可输入：调用 ",(0,n.jsx)(e.code,{children:"write-link"}),"（需签名）"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# write-link 要带第 6 节的签名头"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<sid>/write-link"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "X-Botmux-Cli-Ts: ..."'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "X-Botmux-Cli-Nonce: ..."'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "X-Botmux-Cli-Auth: ..."'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:'# → {"ok":true, "url":"http://127.0.0.1:<proxyPort>/s/<sid>?token=<写token>"}'})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["返回的 URL 带写 token，打开就是可以输入的终端。写 token ",(0,n.jsx)(e.strong,{children:"只能"}),"从这里拿，不会出现在轮询结果里。"]}),`
`,(0,n.jsxs)(e.li,{children:["常见错误：",(0,n.jsx)(e.code,{children:"401"}),"（签名不对）、",(0,n.jsx)(e.code,{children:"404 session_not_active"}),"（会话不在运行）、",(0,n.jsx)(e.code,{children:"409 terminal_unavailable"}),"（worker 终端暂时不可用）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"建议每次「打开终端」时现取 URL，只保存 sessionId。"})," 同一个会话的写 token 在 worker 换代、daemon 重启后都不变，但 URL 里的端口、主机以及 worker 是否在线可能会变。现取一次很轻（本机请求 + 签名），拿到的总是当前能连上的地址。"]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"单个 core-only 会话不会因为空闲被回收（默认最多 30 个活跃 worker，且默认没有空闲超时），所以正常情况下终端一直可用。"}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"5-哪些接口要签名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-哪些接口要签名",children:"#"}),"5. 哪些接口要签名"]}),`
`,(0,n.jsxs)(e.p,{children:["core-only 的接口分三层。",(0,n.jsx)(e.strong,{children:"集成方只需要第一层"}),"，后两层帮你理解安全边界。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"第一层：公开接口（无需签名）"}),"，只有这几条："]}),`








































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"接口"}),(0,n.jsx)(e.th,{children:"方法"}),(0,n.jsx)(e.th,{children:"用途"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/healthz"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"就绪探针"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/trigger"})}),(0,n.jsx)(e.td,{children:"POST"}),(0,n.jsx)(e.td,{children:"发起一轮任务"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/trigger-result"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"轮询结果"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/insight"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"轮询对话和进度"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/host-facts"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"读取会话宿主信息"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/turns/:triggerId/interrupt"})}),(0,n.jsx)(e.td,{children:"POST"}),(0,n.jsx)(e.td,{children:"只中断指定的一轮"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["另外 ",(0,n.jsx)(e.code,{children:"/__health"})," 在任何模式下都公开，但它只表示进程活着。"]}),`
`,(0,n.jsxs)(e.p,{children:["这份名单是刻意收窄的：同机的其他进程（包括模型自己跑的命令）也能访问 ",(0,n.jsx)(e.code,{children:"127.0.0.1"}),"，所以只放开「驱动自己的任务、读自己的结果」这几条。比如回答 AskUserQuestion 的 ",(0,n.jsx)(e.code,{children:"/api/asks/answer"})," 就",(0,n.jsx)(e.strong,{children:"不在"}),"名单里，因为它不绑定会话，放开会让别的进程替你回答。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"第二层：会话内部接口（由 CLI 自己证明身份）"}),"。例如 ",(0,n.jsx)(e.code,{children:"POST /api/session-ready"}),"、",(0,n.jsx)(e.code,{children:"POST /api/asks"}),"、",(0,n.jsx)(e.code,{children:"POST /api/sessions/:id/{slash,cd,close,…}"}),"、",(0,n.jsx)(e.code,{children:"POST /api/hooks/emit"}),"。调用方是会话里的 CLI 本身，用的是每轮轮换、绑定会话的凭证，只能操作自己的会话。集成方一般不会直接调。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"第三层：宿主 / 运维接口（需要第 6 节的签名）"}),"。除上面两层外的所有接口，比如 ",(0,n.jsx)(e.code,{children:"GET /api/sessions/:id/write-link"}),"、",(0,n.jsx)(e.code,{children:"GET /api/sessions/:id"}),"（会话详情）、",(0,n.jsx)(e.code,{children:"POST /api/sessions/:id/close"}),"。"]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"close"})," 比较特殊：外部调用要签名，会话内的 CLI 也能用第二层凭证关闭自己。"]}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"6-签名怎么算最容易错的是-bind",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#6-签名怎么算最容易错的是-bind",children:"#"}),"6. 签名怎么算（最容易错的是 bind）"]}),`
`,(0,n.jsx)(e.p,{children:"需要签名的请求带三个请求头："}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"请求头"}),(0,n.jsx)(e.th,{children:"值"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"X-Botmux-Cli-Ts"})}),(0,n.jsxs)(e.td,{children:["Unix 时间戳，单位是",(0,n.jsx)(e.strong,{children:"秒"}),"，允许误差 ±30 秒"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"X-Botmux-Cli-Nonce"})}),(0,n.jsx)(e.td,{children:"随机 hex 字符串，60 秒内不能重复"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"X-Botmux-Cli-Auth"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"HMAC_SHA256(secret, msg)"}),"，用 ",(0,n.jsx)(e.strong,{children:"base64url"})," 编码"]})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"secret"})," 是 ",(0,n.jsx)(e.code,{children:"~/.botmux/.dashboard-secret"})," 里那串 43 个字符的 base64url 文本，",(0,n.jsx)(e.strong,{children:"原样当作 key，不要先 base64 解码"}),"。请求必须从本机回环地址发出。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"msg"})," 里必须带上 bind，把签名绑定到「方法 + 路径 + 端口」，防止被拿去重放到别的接口："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'bind = `${METHOD} ${pathname} ${port}`     // 例："GET /api/sessions/<sid>/write-link 8930"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"msg  = `${ts}:${nonce}:${bind}`"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"三个常见错误："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"port"})," 是服务",(0,n.jsx)(e.strong,{children:"实际监听的端口"}),"（如 ",(0,n.jsx)(e.code,{children:"8930"}),"），不是 Host 头里的值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"pathname"})," ",(0,n.jsx)(e.strong,{children:"不带查询串"}),"（用 ",(0,n.jsx)(e.code,{children:"new URL(...).pathname"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"secret"})," 直接用原始字符串，不要解码。"]}),`
`]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["只签了 ",(0,n.jsx)(e.code,{children:"ts:nonce"}),"、漏了 bind，会得到 ",(0,n.jsx)(e.code,{children:'401 {"reason":"sig_mismatch"}'}),"。因为公开接口不验签，这个问题往往在",(0,n.jsx)(e.strong,{children:"第一次调 write-link"})," 时才暴露，很容易误以为是密钥或时间不对。其他 ",(0,n.jsx)(e.code,{children:"reason"}),"：",(0,n.jsx)(e.code,{children:"ts_window"}),"（时间差超过 30 秒）、",(0,n.jsx)(e.code,{children:"replay"}),"（nonce 重复）、",(0,n.jsx)(e.code,{children:"missing_headers"}),"（缺请求头）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["参考实现（逻辑与仓库里 ",(0,n.jsx)(e.code,{children:"src/core/daemon-ipc-auth.ts"})," 的 ",(0,n.jsx)(e.code,{children:"daemonIpcAuthHeaders()"})," 一致）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { createHmac"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" randomBytes } "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'node:crypto'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"function"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" coreOnlyAuthHeaders"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(secret"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" method"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" path"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" port) {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" pathname"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" new"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" URL"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(path"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `http://127.0.0.1:"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:").pathname; "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"// 去掉查询串"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" ts"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" Math"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".floor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"Date"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".now"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"() "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"/"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".toString"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" nonce"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" randomBytes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"8"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".toString"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'hex'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" bind"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"method"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".toUpperCase"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"()"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ${"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"pathname"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ${"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" sig"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" createHmac"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sha256'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" secret)          "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"// secret = 原始 base64url 字符串"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    .update"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"ts"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"nonce"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"bind"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    .digest"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'base64url'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  return"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    'X-Botmux-Cli-Ts'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ts"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    'X-Botmux-Cli-Nonce'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" nonce"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    'X-Botmux-Cli-Auth'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" sig"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  };"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"7-安全边界",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#7-安全边界",children:"#"}),"7. 安全边界"]}),`
`,(0,n.jsx)(e.p,{children:"core-only 不连飞书、只服务一个租户、只走本机回环。围绕这一点，它默认做了这些隔离："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不连飞书"}),"：不创建飞书客户端，也不把 ",(0,n.jsx)(e.code,{children:"larkAppSecret"})," 交给 CLI 子进程。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不读真实机器人配置"}),"：忽略 ",(0,n.jsx)(e.code,{children:"~/.botmux/bots.json"}),"，并从环境里删掉 ",(0,n.jsx)(e.code,{children:"BOTS_CONFIG"}),"，CLI 读不到同机其他机器人的凭证。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"数据目录独立"}),"：会话数据固定放在 ",(0,n.jsx)(e.code,{children:"~/.botmux/core-only/<botId>/data"}),"（或你指定的 ",(0,n.jsx)(e.code,{children:"--state-dir"}),"），不会因为继承了父进程的 ",(0,n.jsx)(e.code,{children:"SESSION_DATA_DIR"})," 去读写正式 fleet 的数据。任务回报用的内部签名密钥也单独放在这个目录里，不和同机 fleet 共用。（第 6 节外部签名用的 ",(0,n.jsx)(e.code,{children:"~/.botmux/.dashboard-secret"})," 不在此列。）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"只监听本机"}),"：worker 的 Web 服务和对外广告的终端地址都固定为 ",(0,n.jsx)(e.code,{children:"127.0.0.1"}),"，不会暴露到其他网卡。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不碰宿主安装"}),"：不跑自动更新、自动重启和 ",(0,n.jsx)(e.code,{children:"botmux restart"}),"；给 CLI 用的 ",(0,n.jsx)(e.code,{children:"botmux"})," 命令包装放在自己数据目录下的 ",(0,n.jsx)(e.code,{children:"bin/"}),"，不会覆盖同机的 ",(0,n.jsx)(e.code,{children:"~/.botmux/bin"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"本机回环不等于可信"}),"：同机进程（包括默认共享网络的沙箱）也能访问 ",(0,n.jsx)(e.code,{children:"127.0.0.1"}),"，所以除第一层公开接口外，其余接口一律要鉴权。"]}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"附接口速查",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附接口速查",children:"#"}),"附：接口速查"]}),`

































































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"接口"}),(0,n.jsx)(e.th,{children:"方法"}),(0,n.jsx)(e.th,{children:"鉴权"}),(0,n.jsx)(e.th,{children:"用途"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/healthz"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"公开"}),(0,n.jsx)(e.td,{children:"就绪探针（503 starting / 200 ok）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/trigger"})}),(0,n.jsx)(e.td,{children:"POST"}),(0,n.jsx)(e.td,{children:"公开"}),(0,n.jsx)(e.td,{children:"发起一轮任务（必须指定 HTTP 应答方式）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/trigger-result"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"公开"}),(0,n.jsxs)(e.td,{children:["轮询结果；worker 活着时附带 ",(0,n.jsx)(e.code,{children:"readOnlyUrl"})," + ",(0,n.jsx)(e.code,{children:"viewToken"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/insight"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"公开"}),(0,n.jsx)(e.td,{children:"轮询对话和进度"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/host-facts"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:"公开"}),(0,n.jsx)(e.td,{children:"会话、CLI、后端与存活状态"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/turns/:triggerId/interrupt"})}),(0,n.jsx)(e.td,{children:"POST"}),(0,n.jsx)(e.td,{children:"公开"}),(0,n.jsx)(e.td,{children:"只中断指定一轮，会话保留"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/write-link"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.strong,{children:"签名"})}),(0,n.jsx)(e.td,{children:"可输入的 Web 终端 URL（建议打开时现取）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id"})}),(0,n.jsx)(e.td,{children:"GET"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.strong,{children:"签名"})}),(0,n.jsx)(e.td,{children:"会话详情"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/api/sessions/:id/close"})}),(0,n.jsx)(e.td,{children:"POST"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"签名"}),"，或会话内 CLI 自己的凭证"]}),(0,n.jsx)(e.td,{children:"关闭会话"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["请求体字段、错误码、轮询状态的含义和重启后的行为，见 ",(0,n.jsx)(e.a,{href:"/api-task-trigger.html",children:"API 编程式触发任务"}),"。"]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["zh%2Fapi-core-only.md"]={toc:[{id:"一图看懂",text:"一图看懂",depth:2},{id:"1-它和普通-botmux-有什么不同",text:"1. 它和普通 botmux 有什么不同",depth:2},{id:"2-启动",text:"2. 启动",depth:2},{id:"什么时候算起好了",text:"什么时候算「起好了」",depth:3},{id:"3-跑任务触发轮询中断",text:"3. 跑任务：触发、轮询、中断",depth:2},{id:"触发和轮询",text:"触发和轮询",depth:3},{id:"只停这一轮会话不关",text:"只停这一轮（会话不关）",depth:3},{id:"读取会话宿主信息",text:"读取会话宿主信息",depth:3},{id:"4-web-终端",text:"4. Web 终端",depth:2},{id:"只读轮询结果里自带",text:"只读：轮询结果里自带",depth:3},{id:"可输入调用-write-link需签名",text:"可输入：调用 `write-link`（需签名）",depth:3},{id:"5-哪些接口要签名",text:"5. 哪些接口要签名",depth:2},{id:"6-签名怎么算最容易错的是-bind",text:"6. 签名怎么算（最容易错的是 bind）",depth:2},{id:"7-安全边界",text:"7. 安全边界",depth:2},{id:"附接口速查",text:"附：接口速查",depth:2}],title:"Core-only（apiOnly）API 控制",headingTitle:"Core-only（apiOnly）API 控制",frontmatter:{}},r.d(e,{},{default:d})}}]);