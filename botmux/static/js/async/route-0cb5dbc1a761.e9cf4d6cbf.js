"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["9r"],{itu(s,e,r){r.N(e);var n=r.r("A"),i=r.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"决策看板与管家",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#决策看板与管家",children:"#"}),"决策看板与管家"]}),`
`,(0,n.jsxs)(e.p,{children:["把一个机器人设成",(0,n.jsx)(e.strong,{children:"管家"}),"：你把任务交给它，它去各个群里推进；遇到要你拍板的事，就写到",(0,n.jsx)(e.strong,{children:"决策看板"}),"上。你在看板上一项项写决定（可以贴图），写完点一次「提交」，这一批决定会合成",(0,n.jsx)(e.strong,{children:"一条消息"}),"送给管家，管家逐项执行，再把结果写回看板。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"你在管家群交代任务 ──▶ 管家建项、去相关群推进"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                           │"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                           ▼  遇到要你定的事"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                    看板「待你拍板」"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                           │  你写决定、贴图（自动存草稿）"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                           ▼  点「提交 N 项决定」"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                    一条消息送进管家会话 ──▶ 管家逐项执行，写回看板"})})]})})}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"默认关闭。没开管家的 Bot 不会多任何文件、页面或提示词。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"三步开启",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#三步开启",children:"#"}),"三步开启"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["打开 Dashboard → ",(0,n.jsx)(e.strong,{children:"Bot 配置"})," → 选中要当管家的 Bot → 「会话」分类里的 ",(0,n.jsx)(e.strong,{children:"管家"})," 分组。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开 ",(0,n.jsx)(e.strong,{children:"设为管家"}),"，在 ",(0,n.jsx)(e.strong,{children:"管家所在群"})," 里选一个群。建议选只有你和管家两个成员的普通群；选了话题群也能用，但每批决定会作为一个新话题发出。"]}),`
`,(0,n.jsxs)(e.li,{children:["侧边栏出现「",(0,n.jsx)(e.strong,{children:"决策看板"}),"」。之后在管家群里给管家交代任务就行。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"只开了「设为管家」、没选群时，看板照样能看、能写草稿，但提交的决定送不出去，页面会提示你去选群。"}),`
`,(0,n.jsx)(e.p,{children:"管家分组里的几个设置："}),`













































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"设置"}),(0,n.jsx)(e.th,{children:"作用"}),(0,n.jsx)(e.th,{children:"默认"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"设为管家"}),(0,n.jsxs)(e.td,{children:["这个 Bot 的会话可以用 ",(0,n.jsx)(e.code,{children:"botmux board"})," 维护看板"]}),(0,n.jsx)(e.td,{children:"关"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"管家所在群"}),(0,n.jsx)(e.td,{children:"你在这里交代任务，提交的决定也送进这个群的会话"}),(0,n.jsx)(e.td,{children:"未选"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"飞书卡片拍板"}),(0,n.jsx)(e.td,{children:"见下文「在飞书卡片上拍板」"}),(0,n.jsx)(e.td,{children:"开"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"拉新群时带上管家"}),(0,n.jsx)(e.td,{children:"见下文「拉新群时带上管家」"}),(0,n.jsx)(e.td,{children:"开"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"只有你和一个 Bot 的群也带上管家"}),(0,n.jsx)(e.td,{children:"同上"}),(0,n.jsx)(e.td,{children:"关"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"自动发现可以关的项"}),(0,n.jsx)(e.td,{children:"见下文「自动发现可以关的项」"}),(0,n.jsx)(e.td,{children:"关"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"提示词"}),(0,n.jsxs)(e.td,{children:["预置规则只读展示；你可以在后面",(0,n.jsx)(e.strong,{children:"追加"}),"自己的规则（比如推进标准、合码标准文件路径），也可以",(0,n.jsx)(e.strong,{children:"整段替换"})]}),(0,n.jsx)(e.td,{children:"追加"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["也可以在飞书里用 ",(0,n.jsx)(e.code,{children:"/botconfig"})," 设置："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…"}'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…","guideMode":"append","guideText":"推进标准：…"}'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…","decisionCards":false}   # 不发拍板卡片'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"/botconfig unset steward          # 关掉管家，看板数据保留"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"guideMode"})," 取 ",(0,n.jsx)(e.code,{children:"append"}),"（追加在预置后）或 ",(0,n.jsx)(e.code,{children:"replace"}),"（替换预置，此时 ",(0,n.jsx)(e.code,{children:"guideText"})," 必填）。"]}),`
`,(0,n.jsxs)(e.h2,{id:"管家怎么干活",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管家怎么干活",children:"#"}),"管家怎么干活"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"规则按需读"}),"：管家群里每轮只多一行系统提示，告诉它有看板、规则用 ",(0,n.jsx)(e.code,{children:"botmux board guide"})," 读。规则正文不常驻在上下文里。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"用自己的身份推进"}),"：管家默认以自己的 Bot 身份到相关群发消息（",(0,n.jsx)(e.code,{children:"botmux send"}),"）。对方 Bot 要能收到它的消息：在飞书开放平台开启「获取群组中其他机器人 @ 当前机器人的消息」，并在 botmux 里给管家 Bot 对话授权。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"拿不准的交给你"}),"：不能自己定的、不可逆的事，管家写成「待拍板」，附上两三个选项、各自后果和它的推荐。没写推进标准时，它只汇报和催办，不替你合并、关闭、发版、部署或删除。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不当工作流节点"}),"：开了管家的 Bot 不会被分配去执行",(0,n.jsx)(e.a,{href:"/workflow.html",children:"工作流"}),"的节点，也不能当编排 Bot。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"通用任务快照只读0-token",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用任务快照只读0-token",children:"#"}),"通用任务快照（只读、0-Token）"]}),`
`,(0,n.jsxs)(e.p,{children:["管家在自己的会话里运行 ",(0,n.jsx)(e.code,{children:"botmux steward snapshot"}),"（",(0,n.jsx)(e.code,{children:"botmux steward digest"})," 是同一命令的友好别名），即可拿到当前看板未结案事项和关联 Bot 会话的一页事实快照。它只读本地看板与既有 steward 只读接口，不调用模型，也不要求任何插件："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" snapshot"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" snapshot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --view"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" active"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --stale-hours"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 48"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" snapshot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --all-machines"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --message-preview-chars"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 160"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" snapshot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --include-pr"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]})]})})}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"参数"}),(0,n.jsx)(e.th,{children:"含义"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--view all|active|waiting|decide|accept"})}),(0,n.jsxs)(e.td,{children:["默认 ",(0,n.jsx)(e.code,{children:"all"}),"：全部未结案项，不含 done/closed；其余值按该状态精确过滤，",(0,n.jsx)(e.code,{children:"active"})," 不夹带 waiting，",(0,n.jsx)(e.code,{children:"decide"})," 不夹带 accept"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--stale-hours <N>"})}),(0,n.jsxs)(e.td,{children:["超过 N 小时没有本项进展就标 ",(0,n.jsx)(e.code,{children:"stale"}),"，默认 72"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--all-machines"})}),(0,n.jsxs)(e.td,{children:["复用 ",(0,n.jsx)(e.code,{children:"steward sessions"})," 的同 owner 跨机只读聚合；旧平台不支持时明确标记为本机降级结果，不拿本机冒充远端"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--include-pr"})}),(0,n.jsxs)(e.td,{children:["默认关闭。只有显式传入且事项自身挂了 ",(0,n.jsx)(e.code,{children:"pr=owner/repo#N"})," 时才只读查询对应 PR；其他事项与未传开关时完全不访问 GitHub"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--message-preview-chars <N>"})}),(0,n.jsxs)(e.td,{children:["每个已匹配会话最多保留一条经标准 history 脱敏、白名单投影后的最新消息预览，默认 160；",(0,n.jsx)(e.code,{children:"0"})," 表示完全不读取消息"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--json"})}),(0,n.jsx)(e.td,{children:"输出稳定结构化 JSON；不加时输出紧凑纯文本"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["概览含 decide / accept / active / waiting、待执行决定批次、过复查时间和停滞项计数；逐项含阶段、等待对象、步骤进度、空闲时长、主群及关联会话的实时 ",(0,n.jsx)(e.code,{children:"turnState"}),"。输出有事项数、每事项会话数、消息读取数、PR 查询数和总字节上限，降级、未匹配、查询失败与被上限省略都会明确标注。idle、closed、stale 只是客观事实，不会被快照自行解释成“任务已完成”。"]}),`
`,(0,n.jsxs)(e.h3,{id:"定时巡检快照--你的自定义规则",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定时巡检快照--你的自定义规则",children:"#"}),"定时巡检：快照 + 你的自定义规则"]}),`
`,(0,n.jsxs)(e.p,{children:["巡检严格拆成两层：上面的 ",(0,n.jsx)(e.code,{children:"steward snapshot"})," 只负责通用事实，",(0,n.jsx)(e.strong,{children:"看哪些任务、满足什么条件推进或通知、何时静默、多久跑一次，全部由你用自己的话定义"}),"。研发评审、文档/调研、数据分析、运营反馈、多 Agent 项目和个人多任务都可以使用，不内置任何团队或个人的 PR 评审模板。"]}),`
`,(0,n.jsxs)(e.p,{children:["直接在管家群告诉管家你的规则与频率。管家会先确认或沿用这些规则，用 ",(0,n.jsx)(e.a,{href:"/schedule.html",children:"定时任务"})," 落成一条或多条静默任务；每次先运行一次 ",(0,n.jsx)(e.code,{children:"botmux steward snapshot --json"}),"，再按该条规则只报增量。可用 ",(0,n.jsx)(e.code,{children:"botmux schedule list"})," 查看，用 ",(0,n.jsx)(e.code,{children:"schedule update / pause / resume / remove"})," 修改、暂停、恢复或删除；不同主题、不同频率可以并存。"]}),`
`,(0,n.jsx)(e.p,{children:"三个自定义示例（它们只是你的规则示例，不是产品内置模板）："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 研发：这条规则明确需要 PR 状态，所以显式加 --include-pr"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "30 9 * * 1-5"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "【研发巡检】先运行 botmux steward snapshot --include-pr --json。只看已关联的研发任务；PR 已合入且结果已交付才建议收口，新 CI 失败或新待拍板才通知；其他情况与无增量保持静默"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --silent"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 产品 / 调研：不查 GitHub，只看文档、调研群和会话是否已有交付"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "每日10:00"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "【调研巡检】先运行 botmux steward snapshot --json。只跟踪文档与调研事项；关联会话已交付且目标已达到时更新进展并转为待验收，仍在工作的不催；只有新待验收或新阻塞才通知，无增量保持静默"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --silent"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 个人多任务：只看超过 24 小时未推进和有新结果的事项"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "every 2h"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "【个人任务巡检】先运行 botmux steward snapshot --stale-hours 24 --json。汇总多个群的停滞项和已完成待跟进结果；同一事项没有新变化不重复提醒，无增量保持静默"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --silent"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["同一个去重键（",(0,n.jsx)(e.code,{children:"--key"}),"）再 ",(0,n.jsx)(e.code,{children:"botmux board add"})," 等于更新那一项；但那一项已经完成或关闭时会被拒绝，免得巡检把旧事翻回来。确实要重开，用 ",(0,n.jsx)(e.code,{children:"botmux board set"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"自动发现可以关的项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动发现可以关的项",children:"#"}),"自动发现可以关的项"]}),`
`,(0,n.jsxs)(e.p,{children:["PR 早就合了、依赖的事早就办完了，看板上却还挂着「进行中」——打开 ",(0,n.jsx)(e.strong,{children:"管家 → 自动发现可以关的项"}),"（或 ",(0,n.jsx)(e.code,{children:'"closeHints":true'}),"）后，daemon 每 5 分钟检查一次看板（不调模型）："]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"情况"}),(0,n.jsx)(e.th,{children:"看板上标"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["挂的 PR 全部合入（没写关闭条件时的默认判断），或 ",(0,n.jsx)(e.code,{children:"--close-when"})," 写的条件满足"]}),(0,n.jsx)(e.td,{children:"建议关闭"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"--depends-on"})," 写的事项都结束了；或判断关闭用的 PR 没合入就关掉了"]}),(0,n.jsx)(e.td,{children:"建议推进"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["过了 ",(0,n.jsx)(e.code,{children:"--next-check"})," 的复查时间，那之后这一项没有更新"]}),(0,n.jsx)(e.td,{children:"该看一眼"})]})]})]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"只提示，不改状态"}),"：标记出现在汇总行和详情页，历史里记一条；管家核对后自己改状态。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"通知管家"}),"：一轮里新出现的提示合成",(0,n.jsx)(e.strong,{children:"一条"}),"消息发到管家群、送进管家会话；同一条提示只发一次。投递失败下一轮重发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"收起"}),"：管家改了这一项的状态，或 ",(0,n.jsx)(e.code,{children:"botmux board set <编号> --dismiss-hint"}),"，提示收起，同一条不再出现。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"没写条件的项不受影响"}),"：没挂 PR、没写依赖和复查时间的事项，巡检什么都不做。"]}),`
`,(0,n.jsxs)(e.li,{children:["查 PR 用本机的 GitHub 凭据（",(0,n.jsx)(e.code,{children:"GITHUB_TOKEN"})," / ",(0,n.jsx)(e.code,{children:"GH_TOKEN"}),"、",(0,n.jsx)(e.code,{children:"~/.botmux/.env"}),"，或 ",(0,n.jsx)(e.code,{children:"gh auth login"}),"），没有时匿名查（每小时 60 次，整机共用）。开着或已关闭的 PR 每 10 分钟最多查一次（关掉的 PR 还可能重开，所以照常复查）；只有已合入是终态，合入后不再查。查不到的（不是 GitHub 上的仓库、没权限、频控）这一轮不下结论。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"用看板拍板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用看板拍板",children:"#"}),"用看板拍板"]}),`
`,(0,n.jsxs)(e.h3,{id:"汇总页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#汇总页",children:"#"}),"汇总页"]}),`
`,(0,n.jsxs)(e.p,{children:["三个视图：",(0,n.jsx)(e.strong,{children:"待你拍板"}),"（含「待验收」）/ ",(0,n.jsx)(e.strong,{children:"进行中"})," / ",(0,n.jsx)(e.strong,{children:"全部"}),"，顶部可以按标题、仓库、编号搜索。"]}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"标记"}),(0,n.jsx)(e.th,{children:"意思"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"●"}),(0,n.jsx)(e.td,{children:"你上次看过之后，管家有新进展或新回复"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"✎"}),(0,n.jsx)(e.td,{children:"你有没提交的草稿"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"进群"}),(0,n.jsx)(e.td,{children:"在飞书里打开这件事的主群；挂了几个群时标题下显示「+N 个群」"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"无群：（原因）"}),(0,n.jsx)(e.td,{children:"这件事确实没有群，管家写了原因"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"⚠ 缺群"}),(0,n.jsx)(e.td,{children:"既没关联群，也没写原因"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"💡 建议关闭 / 建议推进 / 该看一眼"}),(0,n.jsx)(e.td,{children:"巡检发现的提示（见「自动发现可以关的项」），后面跟着原因"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"详情页",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#详情页",children:"#"}),"详情页"]}),`
`,(0,n.jsx)(e.p,{children:"从上到下依次是："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"群聊"}),"：这件事的全部群，主群在最前、标「主群」，每个群一个「进群」按钮；写入时没能核实的群标「未核实」。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"一句话"}),"说明和",(0,n.jsx)(e.strong,{children:"当前进展"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"图文说明"}),"（管家附了才有）：说明页直接嵌在页面里，可以「全屏查看」或「新标签页打开」；视频在页内播放，能拖进度条。说明页是管家生成的，按不可信内容显示：不跑脚本、不加载任何外链，只显示内嵌的图片和样式，读不到 Dashboard 的登录态和接口。汇总页和飞书卡片上会标出哪些事项附了图文说明。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"要你定"}),"：问题、选项，管家推荐的那项会标出来，并写上推荐理由。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"你的决定"}),"：选一个选项，写说明，可以粘贴或拖入图片（png / jpg / gif / webp，单张不超过 10MB，每项最多 8 张）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"历史"}),"时间线，以及关联的 PR / 会话 / 提交。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["顶部和决定框下方有「",(0,n.jsx)(e.strong,{children:"上一项 / 下一项"}),"」，顺序就是你进来时的那个列表（从「待你拍板」进来，就只在待拍板里切）；从飞书链接直接打开时，按这一项所在的视图切。切换前会先把这一项的草稿存好。"]}),`
`,(0,n.jsxs)(e.h3,{id:"草稿和提交",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#草稿和提交",children:"#"}),"草稿和提交"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"草稿自动存"}),"在服务端，不会自己发给管家。电脑上和飞书侧栏里看到的是同一份。"]}),`
`,(0,n.jsx)(e.li,{children:"写草稿后管家又改过这一项时，会提示「提交前再看一眼」。"}),`
`,(0,n.jsxs)(e.li,{children:["点「",(0,n.jsx)(e.strong,{children:"提交 N 项决定"}),"」（详情页里是「提交本项决定」或「提交（本项 + 另外 N 项草稿）」），弹窗里列出要提交的草稿；取消勾选的继续留作草稿。"]}),`
`,(0,n.jsxs)(e.li,{children:["勾选的草稿合成一个批次，作为管家会话的",(0,n.jsx)(e.strong,{children:"一个回合"}),"送达；管家正忙时排在当前回合后面。"]}),`
`,(0,n.jsx)(e.li,{children:"投递失败时，页面「最近提交」里显示原因，可以点「重新投递」；daemon 重启后会自动补投没送到的批次。"}),`
`,(0,n.jsx)(e.li,{children:"提交的内容也会原样发到管家群：每项的编号、标题、主群链接、选的选项和说明原文，附图跟在后面。内容太长时拆成几条消息，不删减。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"在飞书卡片上拍板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在飞书卡片上拍板",children:"#"}),"在飞书卡片上拍板"]}),`
`,(0,n.jsx)(e.p,{children:"管家把一项改成「待拍板」或改了它的选项时，管家群里会出现这一项的拍板卡片，不用打开看板也能定："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"卡片上有标题、一句话现状、要你定的问题，每个选项一个按钮，管家推荐的那个标「推荐」并高亮；上面的说明框可以写几句，随选项一起提交，也可以点「只交说明」；最下面是「去看板细看」。"}),`
`,(0,n.jsx)(e.li,{children:"只有你（管家 Bot 的 owner）能点，别人点了会提示没有权限。"}),`
`,(0,n.jsx)(e.li,{children:"点了之后和在看板上提交一样：这一项单独成一个批次送给管家，看板的时间线和「最近提交」里都看得到。卡片随即显示「已选 X，正在交给管家」，送达后变成「已交给管家」；送不到时显示原因，到看板上重新投递，或在卡片上再点一次同一个选项。"}),`
`,(0,n.jsx)(e.li,{children:"同一项只有一张卡片：之后管家改选项、你在网页上提交、管家处理完、事项关闭，都在这张卡上原地更新，不会重复发。"}),`
`,(0,n.jsxs)(e.li,{children:["卡片和网页都对同一项提交了时，",(0,n.jsx)(e.strong,{children:"以后提交的为准"}),"，卡片上会写明「覆盖了某批次的决定」或「随后又提交了某批次」。较早那批还没送到管家时直接作废，不再算待执行；已经送到的，管家可能已经在做，所以仍留在待执行里，新批次会提醒管家先如实标记那一条、再按新的决定执行。只在网页上连续提交的几批仍按原来的规则逐批执行。"]}),`
`,(0,n.jsx)(e.li,{children:"网页上那份草稿如果写在管家改选项之前（选的选项已经不在），或事项已不在待拍板，提交后照常送到管家，但不覆盖卡片上的决定。"}),`
`,(0,n.jsx)(e.li,{children:"选项超过 6 个、内容太长放不下，或事项已经不在待拍板（含关闭、完成）时，卡片只显示现状和看板链接。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"不想要卡片时，在 Bot 配置的「管家」分组里关掉「飞书卡片拍板」。只对开了管家、选了管家群的 Bot 生效，其他群不受影响。"}),`
`,(0,n.jsxs)(e.h3,{id:"状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态",children:"#"}),"状态"]}),`
`,(0,n.jsx)(e.p,{children:"只有 6 个：待拍板、待验收、进行中、等待中、已完成、已关闭。更细的流程词（在审、在修、可合、等作者……）写在「阶段」里。"}),`
`,(0,n.jsxs)(e.h2,{id:"事项关联的群",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事项关联的群",children:"#"}),"事项关联的群"]}),`
`,(0,n.jsx)(e.p,{children:"每个事项都要关联它所在的飞书群，这样在看板上点一下就能进群。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"建项必须带群或话题"}),"：群级任务用 ",(0,n.jsx)(e.code,{children:"botmux board add ... --link chat=oc_…"}),"；具体话题里的任务用 ",(0,n.jsx)(e.code,{children:"--link thread=oc_…/omt_…"}),"，看板只聚合 ",(0,n.jsx)(e.code,{children:"larkThreadId"})," 相同的会话，避免同群多个话题串状态。没有群级或话题关联时直接拒绝；确实没有群（只有 issue、还没开工、管家自己处理），用 ",(0,n.jsx)(e.code,{children:'--no-chat "<原因>"'})," 写明原因，之后补上关联会自动清掉。",(0,n.jsx)(e.code,{children:"board set"})," 不强制，老事项不迁移；",(0,n.jsx)(e.code,{children:"board list"})," 会把没关联又没写原因的项标成「缺群」，方便管家补。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"写入时核实群"}),"：",(0,n.jsx)(e.code,{children:"chat="})," 和 ",(0,n.jsx)(e.code,{children:"thread="}),` 都按所属 chat 核实；daemon 用本机 Bot 的凭据查一下这个群。先用管家自己，查不到再依次试本机其他 Bot（只用和管家同一个 owner、同品牌、有飞书凭据的；多人共用一台机器时不借别人的 Bot；管家关了「信任同 owner 的同机 Bot」时只用管家自己）。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"查到了：群名当默认标签（管家给了标签就用管家的）。"}),`
`,(0,n.jsxs)(e.li,{children:["都查不到：拒绝写入，报错里列出各个 Bot 查不到的原因。确实要先写上，加 ",(0,n.jsx)(e.code,{children:"--allow-unverified-chat"}),"，看板上标「未核实」。"]}),`
`,(0,n.jsx)(e.li,{children:"凭据只在本机 daemon 进程里用，不落盘、不打印。"}),`
`,(0,n.jsxs)(e.li,{children:["对已有的群再 ",(0,n.jsx)(e.code,{children:"--link"})," 一遍会重新核实：刷新群名和核实状态，不动管家起的标签。老关联可以这样补上群名。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"主群"}),"：一项挂多个群时（任务群加几个 PR 评审群），第一个是主群，汇总页的「进群」打开它；用 ",(0,n.jsx)(e.code,{children:"--primary-chat oc_…"})," 换主群。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"私聊任务看板卡片",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#私聊任务看板卡片",children:"#"}),"私聊任务看板卡片"]}),`
`,(0,n.jsx)(e.p,{children:"可以把一个 bot 当作需求入口：你只在和它的私聊里提需求，它到派活群里建话题、交给接活 bot 去做，并在私聊最下面常驻一张「未完成任务」卡片。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"前提"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"这个 bot 能认出你是 owner：配置了 owner，或者白名单里的第一个人就是你。"}),`
`,(0,n.jsx)(e.li,{children:"这个 bot 和接活 bot 都在派活群里。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"配置"}),"：在 Dashboard 打开「Bot 配置」，选中这个 bot，进入「管家」分组。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"打开「设为管家」和「未完成任务看板卡片」。"}),`
`,(0,n.jsx)(e.li,{children:"「管家会话」保持「与你的私聊（默认）」，不用选。管家规则只在这个会话里生效，看板卡片也只发到这里。"}),`
`,(0,n.jsx)(e.li,{children:"「派活群」选新任务建话题的群。"}),`
`,(0,n.jsx)(e.li,{children:"「接活 bot」选新任务默认交给的本机 bot。"}),`
`,(0,n.jsx)(e.li,{children:"在飞书里私聊这个 bot 一次。从这一轮起，规则开始生效，卡片会出现在私聊最下面。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["也可以通过 ",(0,n.jsx)(e.code,{children:"/botconfig set steward"})," 设置 ",(0,n.jsx)(e.code,{children:"enabled: true"}),"、",(0,n.jsx)(e.code,{children:"taskBoardCard: true"}),"、",(0,n.jsx)(e.code,{children:"dispatchChatId"})," 和 ",(0,n.jsx)(e.code,{children:"workerBot"}),"，不需要填 ",(0,n.jsx)(e.code,{children:"chatId"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"看板在哪里"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"飞书：在你和这个 bot 的私聊里，最下面那张「未完成任务」卡片。派活群里不会出现看板卡片。"}),`
`,(0,n.jsx)(e.li,{children:"网页：Dashboard 里的决策看板。管家分组底部有「打开决策看板」的入口。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["「管家会话」也可以手动改成某个群，这样规则和卡片都会换到那个群；选回「与你的私聊（默认）」就能恢复。",(0,n.jsx)(e.code,{children:"taskBoardCard"})," 默认关闭。关闭它或关闭管家后，已经发出的卡片会在下次同步时显示停用状态。"]}),`
`,(0,n.jsx)(e.p,{children:"卡片列出最多 8 条未完成事项，按创建时间从早到晚排序，并显示编号、标题和已进行时长；关联了话题的标题可直接打开话题。还有更多事项时会显示数量，「全部」链接可打开看板。owner 点击「完成」会把事项标为完成并记入历史，不创建批次；其他人不能操作。"}),`
`,(0,n.jsxs)(e.p,{children:["账本变化时卡片会更新。私聊一轮结束并有最终回复时，卡片后面有新消息就发送新卡并收起旧卡；没有新消息则原地刷新。没有最终回复的回合不会触发这一步，所以仅发进度等消息时卡片可能暂时不在最下面，直到下一次同步。要让发出的回复触发位置更新，可以使用 ",(0,n.jsx)(e.code,{children:"botmux send --response-kind final"}),"。卡片发送或更新失败不会阻止账本写入。"]}),`
`,(0,n.jsxs)(e.h3,{id:"规则变量",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#规则变量",children:"#"}),"规则变量"]}),`
`,(0,n.jsxs)(e.p,{children:["管家提示词支持 ",(0,n.jsx)(e.code,{children:"{{变量名}}"}),"，可在 Dashboard 管家分组的「变量」编辑区维护，也可在 ",(0,n.jsx)(e.code,{children:"/botconfig set steward"})," 的 JSON 中设置，例如 ",(0,n.jsx)(e.code,{children:'"vars":{"派活群":"oc_…","owner":"负责人"}'}),"。",(0,n.jsx)(e.code,{children:"{{派活群}}"}),"、",(0,n.jsx)(e.code,{children:"{{接活bot}}"})," 和 ",(0,n.jsx)(e.code,{children:"{{owner}}"})," 分别优先取派活群、接活 bot 的 App ID 和该 bot 视角的 owner open_id；对应来源没有值时才使用 ",(0,n.jsx)(e.code,{children:"vars"})," 中的同名项，都没有则按未设置处理。键限 1–32 个汉字、字母、数字或下划线；最多 20 个键，每个值不超过 2000 字符。读取规则时只替换已设置的变量，未设置的合法变量会原样保留并提示先问 owner；变量值不会再次展开。"]}),`
`,(0,n.jsxs)(e.h2,{id:"拉新群时带上管家",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#拉新群时带上管家",children:"#"}),"拉新群时带上管家"]}),`
`,(0,n.jsxs)(e.p,{children:["管家要用自己的身份在群里发消息，得先在群里。所以开了管家后，botmux 每次建新群（",(0,n.jsx)(e.code,{children:"/group"}),"、私聊转出的会话群、",(0,n.jsx)(e.code,{children:"/fork --create"}),"、",(0,n.jsx)(e.code,{children:"/relay --create"}),"、Dashboard 建群、",(0,n.jsx)(e.code,{children:"botmux create-group"})," 等所有入口），只要新群成员或发起人里有管家的 owner，建群的 Bot 就会顺手把管家拉进去。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"默认开启"}),"。不需要时（比如管家改用 owner 本人的身份发消息）在 ",(0,n.jsx)(e.strong,{children:"管家 → 拉新群时带上管家"})," 关掉，或 ",(0,n.jsx)(e.code,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…","autoJoinNewGroups":false}'}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"进群不打扰"}),"：管家进群不发言、不开会话。不跑它的入群命令、入群钩子和「被拉进新群自动开工」，不拉 owner，也不参与 oncall 绑定、角色套装和 kickoff。之后有人 @ 它，才按平常的规则回应。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"只带对应的管家"}),"：同一台机器上几个人各有管家时，只带 owner 在新群里的那个。owner 按 union_id 认；管家没配 owner（",(0,n.jsx)(e.code,{children:"allowedUsers"})," 为空），或它的 daemon 还没拿到 owner 的 union_id（刚启动、缺通讯录权限）时，不带。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"一人一 Bot 的群默认不带"}),"：比如私聊转出的会话群、在私聊里用 ",(0,n.jsx)(e.code,{children:"/group"})," 或 ",(0,n.jsx)(e.code,{children:"/fork --create"})," 建的群、会议监听群。这类群不用 @ 就能接着聊，带上管家就成了两个 Bot，原来那个 Bot 要 @ 才回。按实际进群的人和 Bot 数判断。确实要带，打开 ",(0,n.jsx)(e.strong,{children:"只有你和一个 Bot 的群也带上管家"}),"（需要上一项开着），或设 ",(0,n.jsx)(e.code,{children:'"autoJoinSoloGroups":true'}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["管家本来就在要拉的 Bot 里时不重复加。拉管家失败（应用可见范围、权限等）不影响建群，只记日志；Dashboard 建群和 ",(0,n.jsx)(e.code,{children:"botmux create-group"})," 会提示原因。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在飞书里打开看板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在飞书里打开看板",children:"#"}),"在飞书里打开看板"]}),`
`,(0,n.jsxs)(e.p,{children:["管家给出的事项链接，在飞书电脑端点开会在",(0,n.jsx)(e.strong,{children:"会话右侧栏"}),"里打开，手机端在飞书客户端内打开。链接本身不带任何凭证，打开后怎么登录取决于部署方式："]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"部署"}),(0,n.jsx)(e.th,{children:"打开后怎么登录"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"绑定了中心平台并开启远程访问"}),(0,n.jsx)(e.td,{children:"平台飞书 SSO 自动登录；只有机器 owner 和协管者能进"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["配置了 Dashboard 飞书 H5 免登（",(0,n.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_*"}),"）"]}),(0,n.jsx)(e.td,{children:"飞书内免登，只放行名单里的人；H5 身份只额外放开看板接口"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"都没配"}),(0,n.jsx)(e.td,{children:"进入 Dashboard 登录页，登录一次后飞书会记住"})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"管家用的命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管家用的命令",children:"#"}),"管家用的命令"]}),`
`,(0,n.jsx)(e.p,{children:"这些命令由管家在会话里自己调用，一般不用你手动敲。了解一下有助于写自定义规则："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" snapshot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--view "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"all"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"active"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"waiting"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"decide"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"accept]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--stale-hours "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"72]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--json]  "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 通用任务快照"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" snapshot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --all-machines"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --message-preview-chars"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 160"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"                         # 跨机会话与脱敏预览"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" sessions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--all-machines] [--json]                                           "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 本机 / 跨机 Bot 会话"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" steward"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session-messages"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --session-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"会"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"话"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --limit"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"                       # 标准有界消息读取"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" guide"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"                                    # 管家规则（预置 + 自定义）"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pending"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"                                  # 已提交、还没执行的决定"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--view "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"decide"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"active"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"all]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"          # 列事项，每行带飞书里打开的链接"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" show"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"标"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"题"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pr:owner/repo#12"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" chat=oc_…"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pr=owner/repo#12"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"标"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"题"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --no-chat"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "只有 issue，还没开工"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"            # 确实没有群时写明原因"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" chat=oc_…"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --primary-chat"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" oc_…"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # 补群 / 换主群"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --state"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" decide"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --ask"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "要你定的问题"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --option"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "A=做法 → 结果和风险"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --option"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "B=…"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --recommend"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" A"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --reason"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "理由"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --unlink"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" doc=https://旧链接"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "doc=https://新链接|看板文档"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 删掉 / 替换关联"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" history"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "做了什么、结果"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --handled"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # --handled：这项最近一批决定已执行"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" attach"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" shot.png"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --note"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "复现截图"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" attach"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" explainer.html"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" demo.mp4"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --note"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "改前改后对比"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 图文说明"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --close-when"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "item:66 done"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --depends-on"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 66,70"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --next-check"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" +2d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 什么时候能收"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --dismiss-hint"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"                   # 收起巡检提示"})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--link kind=ref|标签"}),"：最后一个 ",(0,n.jsx)(e.code,{children:"|"})," 之后是标签（网址里本身有 ",(0,n.jsx)(e.code,{children:"|"})," 时写成 ",(0,n.jsx)(e.code,{children:"%7C"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--link"})," 只追加；填错的用 ",(0,n.jsx)(e.code,{children:"set <编号> --unlink kind=ref"})," 删掉。"]}),`
`,(0,n.jsxs)(e.li,{children:["群查不到又确实要写，加 ",(0,n.jsx)(e.code,{children:"--allow-unverified-chat"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--close-when"}),"：",(0,n.jsx)(e.code,{children:'"pr:owner/repo#12 merged"'}),"、",(0,n.jsx)(e.code,{children:'"item:66 done"'}),"、",(0,n.jsx)(e.code,{children:"manual"}),"（只由管家判断，挂了 PR 也不按默认规则提示）、",(0,n.jsx)(e.code,{children:"auto"}),"（去掉，回到默认）。",(0,n.jsx)(e.code,{children:"--depends-on"})," 整组替换，",(0,n.jsx)(e.code,{children:"none"})," 清空。",(0,n.jsx)(e.code,{children:"--next-check"})," 写 ",(0,n.jsx)(e.code,{children:"+2h"})," / ",(0,n.jsx)(e.code,{children:"+3d"})," / ",(0,n.jsx)(e.code,{children:"+1w"})," 或带时区的时间（",(0,n.jsx)(e.code,{children:"2026-11-10T09:30+08:00"}),"），",(0,n.jsx)(e.code,{children:"none"})," 清空。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"attach"})," 附图文说明：",(0,n.jsx)(e.code,{children:".html"})," 说明页是单个文件（图片内嵌成 data URL，UTF-8，不超过 10MB）；",(0,n.jsx)(e.code,{children:".mp4"})," / ",(0,n.jsx)(e.code,{children:".webm"})," 视频不超过 50MB，mp4 用 H.264 并加 ",(0,n.jsx)(e.code,{children:"-movflags +faststart"}),"。一次最多 4 个，可以和截图一起附。管家规则里有说明页的写法和最小模板（",(0,n.jsx)(e.code,{children:"botmux board guide"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["完整参数见 ",(0,n.jsx)(e.code,{children:"botmux board --help"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"从本机其他工具读看板提交决定",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从本机其他工具读看板提交决定",children:"#"}),"从本机其他工具读看板、提交决定"]}),`
`,(0,n.jsxs)(e.p,{children:["本机的其他工具（比如自己的脚本、本地飞书客户端）可以用 ",(0,n.jsx)(e.code,{children:"botmux owner-board"})," 读管家的看板，替你提交决定。输出都是 JSON："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" boards"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"                                      # 本机在线、开着管家的 Bot"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"管家"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" appI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--state "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"decide,accept]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--query "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"关键词]"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" show"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"管家"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" appI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" decide"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"管家"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" appI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"编"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"号"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --ask-key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"askKe"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"y"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  [--choice "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"A]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--text "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"说明"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"list"})," 默认列「待拍板 + 待验收」；",(0,n.jsx)(e.code,{children:"--state"})," 写 ",(0,n.jsx)(e.code,{children:"decide"})," / ",(0,n.jsx)(e.code,{children:"accept"})," / ",(0,n.jsx)(e.code,{children:"active"})," / ",(0,n.jsx)(e.code,{children:"waiting"})," / ",(0,n.jsx)(e.code,{children:"done"})," / ",(0,n.jsx)(e.code,{children:"closed"})," 的逗号组合，或 ",(0,n.jsx)(e.code,{children:"all"}),"。每项带问题、选项、推荐、主群、关联链接、更新时间和飞书侧栏链接。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"decide"})," 只接受待拍板、待验收的项，和在卡片上点选项一样：这一项单独成一个批次送给管家，看板时间线和管家群的卡片上都写明来自「本机客户端」。",(0,n.jsx)(e.code,{children:"--ask-key"})," 取 ",(0,n.jsx)(e.code,{children:"list"})," / ",(0,n.jsx)(e.code,{children:"show"})," 里这一项的 ",(0,n.jsx)(e.code,{children:"askKey"}),"，管家之后改过问题、选项或状态就拒绝，刷新后再提交。",(0,n.jsx)(e.code,{children:"--request-id"})," 由调用方生成，同一个 id 带同样的内容重试不会重复提交，上次没送到时会顺带重投；同一个 id 换了事项或内容会被拒绝。"]}),`
`,(0,n.jsxs)(e.li,{children:["和卡片一样",(0,n.jsx)(e.strong,{children:"以后提交的为准"}),"：同一项较早、还没送到管家的决定（网页、卡片或本机客户端提交的都算）直接作废，已经送到的提醒管家先如实标记那一条；待验收的说明不互相作废，逐条交给管家。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 botmux 会话里（继承了 ",(0,n.jsx)(e.code,{children:"BOTMUX_SESSION_ID"}),"）运行 ",(0,n.jsx)(e.code,{children:"decide"})," 会被拒绝：决定只能由 owner 自己的工具提交，不能由会话里的 Agent 代拍板。"]}),`
`,(0,n.jsxs)(e.li,{children:["鉴权用宿主机 daemon 的本机凭证（和 ",(0,n.jsx)(e.code,{children:"botmux observe"})," 相同，",(0,n.jsx)(e.code,{children:"~/.botmux/.dashboard-secret"}),"），只连 ",(0,n.jsx)(e.code,{children:"127.0.0.1"}),"。沙箱会话读不到这个凭证，所以会话里的 Agent 用不了；Dashboard 的登录和接口都不变。"]}),`
`,(0,n.jsxs)(e.li,{children:["不需要额外配置，daemon 升级重启后就能用。完整字段见 ",(0,n.jsx)(e.code,{children:"botmux owner-board --help"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据存在哪",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据存在哪",children:"#"}),"数据存在哪"]}),`
`,(0,n.jsxs)(e.p,{children:["看板存在 ",(0,n.jsx)(e.code,{children:"<数据目录>/decision-board.sqlite"}),"（整机一个文件，按管家 Bot 分开），截图和图文说明存在 ",(0,n.jsx)(e.code,{children:"<数据目录>/decision-board/<app_id>/files/"}),"（上传后还没附上的说明页 / 视频在同级的 ",(0,n.jsx)(e.code,{children:"staging/"}),"，1 小时后清掉）。第一次用看板时才创建。关闭管家不会删除看板数据。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["zh%2Fdecision-board.md"]={toc:[{id:"三步开启",text:"三步开启",depth:2},{id:"管家怎么干活",text:"管家怎么干活",depth:2},{id:"通用任务快照只读0-token",text:"通用任务快照（只读、0-Token）",depth:3},{id:"定时巡检快照--你的自定义规则",text:"定时巡检：快照 + 你的自定义规则",depth:3},{id:"自动发现可以关的项",text:"自动发现可以关的项",depth:3},{id:"用看板拍板",text:"用看板拍板",depth:2},{id:"汇总页",text:"汇总页",depth:3},{id:"详情页",text:"详情页",depth:3},{id:"草稿和提交",text:"草稿和提交",depth:3},{id:"在飞书卡片上拍板",text:"在飞书卡片上拍板",depth:3},{id:"状态",text:"状态",depth:3},{id:"事项关联的群",text:"事项关联的群",depth:2},{id:"私聊任务看板卡片",text:"私聊任务看板卡片",depth:2},{id:"规则变量",text:"规则变量",depth:3},{id:"拉新群时带上管家",text:"拉新群时带上管家",depth:2},{id:"在飞书里打开看板",text:"在飞书里打开看板",depth:2},{id:"管家用的命令",text:"管家用的命令",depth:2},{id:"从本机其他工具读看板提交决定",text:"从本机其他工具读看板、提交决定",depth:2},{id:"数据存在哪",text:"数据存在哪",depth:2}],title:"决策看板与管家",headingTitle:"决策看板与管家",frontmatter:{}},r.d(e,{},{default:o})}}]);