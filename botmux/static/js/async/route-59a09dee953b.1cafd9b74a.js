"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["gk"],{OEa(e,s,r){r.N(s);var d=r.r("A"),i=r.r("R");function n(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"本地白板whiteboard",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地白板whiteboard",children:"#"}),"本地白板（Whiteboard）"]}),`
`,(0,d.jsx)(s.p,{children:"白板是一份存在本机的 markdown 笔记，同一个飞书群里的机器人和会话共用一块。它记录的是项目「现在是什么状态」：目标、分工、方案、进展、下一步。"}),`
`,(0,d.jsx)(s.p,{children:"新会话或换了一个 bot 接手时，agent 先读一下白板就能跟上，不用翻聊天记录。适合多 agent 协作、长任务断点续做、跨话题交接。"}),`
`,(0,d.jsxs)(s.p,{children:["白板是",(0,d.jsx)(s.strong,{children:"快照，不是日志"}),"：每次更新都整篇重写成最新状态，旧内容不保留。"]}),`
`,(0,d.jsxs)(s.blockquote,{children:[`
`,(0,d.jsx)(s.p,{children:"默认关闭。不开启时不会建白板、不会绑定会话、不会往 prompt 里加任何东西，agent 的读写命令也会被拒绝。"}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"快速开始",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快速开始",children:"#"}),"快速开始"]}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsxs)(s.li,{children:[`打开白板能力（任选一种）：
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["命令行：",(0,d.jsx)(s.code,{children:"botmux whiteboard enable"})]}),`
`,(0,d.jsxs)(s.li,{children:["Dashboard：",(0,d.jsx)(s.strong,{children:"设置 → 本地白板 → 启用项目白板"})]}),`
`]}),`
`]}),`
`,(0,d.jsx)(s.li,{children:"在群里正常开一个话题和 bot 聊。会话启动（或开关打开后的下一轮对话）时会自动为这个群建好白板并绑定上。"}),`
`,(0,d.jsx)(s.li,{children:"想让 agent 记点东西，直接说「更新一下白板」「把当前进展写到白板」；想让它恢复上下文，说「看看白板」。"}),`
`,(0,d.jsxs)(s.li,{children:["在 Dashboard 的 ",(0,d.jsx)(s.strong,{children:"白板"})," 页查看内容。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"开关不用重启 daemon，新会话和后续对话轮次会按新状态处理。打开开关本身不会建板，要等某个会话第一次用到时才创建。"}),`
`,(0,d.jsxs)(s.h2,{id:"白板按什么共享",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#白板按什么共享",children:"#"}),"白板按什么共享"]}),`





















`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"场景"}),(0,d.jsx)(s.th,{children:"用哪块白板"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"在飞书群里的会话"}),(0,d.jsx)(s.td,{children:"每个群一块默认白板。群里不同机器人、不同工作目录都共用它"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"不在群里（比如本地终端直接跑命令）"}),(0,d.jsx)(s.td,{children:"按工作目录分，每个目录一块"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["接管的本地会话（",(0,d.jsx)(s.code,{children:"/adopt"}),"）"]}),(0,d.jsx)(s.td,{children:"不自动绑定白板"})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"一个会话绑定好白板后会一直用它。如果白板被删了，这个会话下一轮对话时会自动再建一块新的。"}),`
`,(0,d.jsx)(s.p,{children:"新白板自带一个模板，引导 agent 按这几节写："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"markdown",children:(0,d.jsxs)(s.code,{children:[(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"# 当前状态"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 项目目标"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 组织方式"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 核心方案"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 关键进展"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 下一步"})})]})})}),`
`,(0,d.jsxs)(s.h2,{id:"agent-怎么读写",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#agent-怎么读写",children:"#"}),"agent 怎么读写"]}),`
`,(0,d.jsxs)(s.p,{children:["开启后，每轮对话 botmux 都会给绑定了白板的会话附上一段 ",(0,d.jsx)(s.code,{children:"<whiteboard>"})," 提示，告诉 agent 白板 id 和读写命令。提示里",(0,d.jsx)(s.strong,{children:"只有 id 和命令，不带白板正文，也不带本地文件路径"}),"，并提醒 agent 不要写密钥和隐私信息。"]}),`
`,(0,d.jsxs)(s.p,{children:["同时会给支持 Skill 的 CLI 装上 ",(0,d.jsx)(s.code,{children:"botmux-whiteboard"})," Skill，用户说「白板」「项目上下文」「交接」之类的话就会触发。"]}),`
`,(0,d.jsx)(s.p,{children:"推荐的写法是「先读、融合、再整篇写回」："}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsx)(s.p,{children:"读出内容和版本号："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsxs)(s.code,{children:[(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" whiteboard"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" read"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --id"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# { "id": "wb_...", "updatedAt": "2026-...", "content": "..." }'})})]})})}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsx)(s.p,{children:"把新信息融合进去，整篇重写成一份完整的当前状态（不是只追加本轮内容）。"}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsx)(s.p,{children:"带上刚才读到的版本号写回："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsx)(s.code,{children:(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" whiteboard"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --id"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --expected-updated-at"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"updatedA"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "新的完整内容"'})]})})})}),`
`,(0,d.jsxs)(s.p,{children:["内容也可以用管道（",(0,d.jsx)(s.code,{children:"cat note.md | botmux whiteboard update --id <id>"}),"）或 ",(0,d.jsx)(s.code,{children:"--content-file <路径>"})," 传入，长内容更方便。"]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["如果这期间别的 agent 改过白板，第 3 步会失败并提示 ",(0,d.jsx)(s.code,{children:"whiteboard_cas_mismatch"}),"（退出码 2）。重新执行第 1 步拿最新内容，再融合一次就好。"]}),`
`,(0,d.jsxs)(s.p,{children:["在会话里跑命令时，",(0,d.jsx)(s.code,{children:"--id"})," 可以省略，会自动用当前会话绑定的白板；",(0,d.jsx)(s.code,{children:"update"})," 找不到白板时还会按上面的共享规则自动建一块。"]}),`
`,(0,d.jsxs)(s.h2,{id:"防止写坏",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防止写坏",children:"#"}),"防止写坏"]}),`

























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"保护"}),(0,d.jsx)(s.th,{children:"作用"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"版本号检查"}),(0,d.jsxs)(s.td,{children:["带 ",(0,d.jsx)(s.code,{children:"--expected-updated-at"})," 时，白板在你读过之后被改过就拒绝写入，避免悄悄覆盖别人的更新。不带则直接覆盖"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"写锁"}),(0,d.jsx)(s.td,{children:"两个 agent 同时写会排队，不会写出半截文件。持锁进程被杀掉，锁会自动释放"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"拒绝空内容"}),(0,d.jsx)(s.td,{children:"内容为空或全是空白时拒绝写入，防止误清空共享白板"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"write"})," 需确认"]}),(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"write"})," 是强制覆盖，必须加 ",(0,d.jsx)(s.code,{children:"--yes"}),"。日常更新请用 ",(0,d.jsx)(s.code,{children:"update"})]})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"白板没有历史版本，被覆盖的内容找不回来。重要内容请另外留档。"}),`
`,(0,d.jsxs)(s.h2,{id:"dashboard-白板页",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-白板页",children:"#"}),"Dashboard 白板页"]}),`
`,(0,d.jsxs)(s.p,{children:["Dashboard 左侧导航的 ",(0,d.jsx)(s.strong,{children:"白板"})," 页按群列出所有白板："]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["左边按群分组，选中一块后右边显示所属群、范围、最近更新时间、来源目录，以及 ",(0,d.jsx)(s.code,{children:"board.md"})," 的只读预览。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"删除白板"}),"：会删掉白板文件，并解除群和会话上的绑定。删除需要已登录 Dashboard，且不可恢复。"]}),`
`,(0,d.jsx)(s.li,{children:"匿名只读访客看不到白板列表和内容。"}),`
`,(0,d.jsx)(s.li,{children:"白板能力关闭时，页面顶部会提示「白板能力当前关闭」。已有白板仍可只读查看和删除。"}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.code,{children:"<whiteboard>"})," 提示的措辞可以在 Dashboard 的 ",(0,d.jsx)(s.strong,{children:"自定义"})," 页改写（搜索「白板」）。"]}),`
`,(0,d.jsxs)(s.h2,{id:"命令一览",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令一览",children:"#"}),"命令一览"]}),`













































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"命令"}),(0,d.jsx)(s.th,{children:"说明"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard status"})}),(0,d.jsx)(s.td,{children:"看开关状态和白板数量"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"botmux whiteboard enable"})," / ",(0,d.jsx)(s.code,{children:"disable"})]}),(0,d.jsx)(s.td,{children:"打开 / 关闭能力。关闭后已有白板保留在磁盘上"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard list"})}),(0,d.jsx)(s.td,{children:"列出本机所有白板（关闭时也能用）"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard current [--create]"})}),(0,d.jsxs)(s.td,{children:["看当前会话的白板；加 ",(0,d.jsx)(s.code,{children:"--create"})," 时没有就建一块"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard read [--id <id>] [--json]"})}),(0,d.jsxs)(s.td,{children:["读内容；",(0,d.jsx)(s.code,{children:"--json"})," 输出 ",(0,d.jsx)(s.code,{children:"{ id, updatedAt, content }"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard update [--id <id>] [--expected-updated-at <ts>] <内容>"})}),(0,d.jsxs)(s.td,{children:["整篇覆盖为最新状态（内容可走参数 / 管道 / ",(0,d.jsx)(s.code,{children:"--content-file"}),"）"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard write --yes [--id <id>] <内容>"})}),(0,d.jsxs)(s.td,{children:["强制覆盖，必须加 ",(0,d.jsx)(s.code,{children:"--yes"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard create [--id <id>] [--title <标题>]"})}),(0,d.jsx)(s.td,{children:"手动新建一块白板"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux whiteboard path [--id <id>]"})}),(0,d.jsx)(s.td,{children:"打印白板在本机的文件位置"})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["不在会话里运行时，可以用 ",(0,d.jsx)(s.code,{children:"--session-id"}),"、",(0,d.jsx)(s.code,{children:"--chat-id"}),"、",(0,d.jsx)(s.code,{children:"--working-dir"})," 指定上下文。白板关闭时，",(0,d.jsx)(s.code,{children:"current"})," / ",(0,d.jsx)(s.code,{children:"create"})," / ",(0,d.jsx)(s.code,{children:"read"})," / ",(0,d.jsx)(s.code,{children:"update"})," / ",(0,d.jsx)(s.code,{children:"write"})," 会报错退出（退出码 2）。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(n,{...e})}):n(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fwhiteboard.md"]={toc:[{id:"快速开始",text:"快速开始",depth:2},{id:"白板按什么共享",text:"白板按什么共享",depth:2},{id:"agent-怎么读写",text:"agent 怎么读写",depth:2},{id:"防止写坏",text:"防止写坏",depth:2},{id:"dashboard-白板页",text:"Dashboard 白板页",depth:2},{id:"命令一览",text:"命令一览",depth:2}],title:"本地白板（Whiteboard）",headingTitle:"本地白板（Whiteboard）",frontmatter:{}},r.d(s,{},{default:l})}}]);