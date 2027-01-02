"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["tz"],{cE(s,e,r){r.N(e);var n=r.r("A"),i=r.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"项目进度卡botmux-project",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#项目进度卡botmux-project",children:"#"}),"项目进度卡（botmux project）"]}),`
`,(0,n.jsxs)(e.p,{children:["在普通群里推进一个多步骤项目时，主控 Bot 可以用 ",(0,n.jsx)(e.code,{children:"botmux project"})," 维护一张",(0,n.jsx)(e.strong,{children:"置顶的项目进度卡"}),"：目标、当前在做什么、待办、阻塞、里程碑、各子任务的状态，都集中在这一张卡上，并且",(0,n.jsx)(e.strong,{children:"原地更新"}),"，不会刷屏。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"项目状态存在本机，不依赖聊天记录。卡片被撤回了，下一次更新会重新发一张并置顶。"}),`
`,(0,n.jsxs)(e.li,{children:["主控用 ",(0,n.jsx)(e.code,{children:"botmux dispatch"})," 派出去的子任务会",(0,n.jsx)(e.strong,{children:"自动登记"}),"到卡上；子任务 Bot 用 ",(0,n.jsx)(e.code,{children:"botmux report"})," 回报的进展也会",(0,n.jsx)(e.strong,{children:"自动同步"}),"到同一张卡。"]}),`
`,(0,n.jsx)(e.li,{children:"一个群只有一个项目、一张卡。"}),`
`]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"这些命令通常由 AI 自己调用。你在群里跟主控 Bot 说「启动 ×× 项目」「把阻塞记一下」，它就会去执行对应命令。下面的命令说明主要帮你看懂它在做什么，需要时也可以直接让它执行某条。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"什么时候用它",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么时候用它",children:"#"}),"什么时候用它"]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"你的需求"}),(0,n.jsx)(e.th,{children:"用什么"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"一个项目要推进好几天、拆给多个 Bot，想让群里所有人一眼看到进度"}),(0,n.jsx)(e.td,{children:"项目进度卡（本页）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"只想把大任务拆成子话题并行做，进度看飞书任务清单就够了"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/multi-topic.html",children:"多话题协作"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"有边界的多步任务，跑完出一份交付物"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"/workflow.html",children:"Workflow"})})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"两者可以叠加：群里已经有项目时，多话题协作派出去的子任务会同时出现在进度卡的「子任务状态」里。"}),`
`,(0,n.jsxs)(e.h2,{id:"一分钟上手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一分钟上手",children:"#"}),"一分钟上手"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在普通群的",(0,n.jsx)(e.strong,{children:"群消息顶层"}),"（不是某个话题里）@ 你想让它当主控的 Bot："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"@机器人 /project enable"})})})})}),`
`,(0,n.jsxs)(e.p,{children:["这个 Bot 成为",(0,n.jsx)(e.strong,{children:"主控"}),"，群里其它由本机 botmux 管理的 Bot 自动成为 ",(0,n.jsx)(e.strong,{children:"Worker"}),"（可被派活的 Bot）。群里会置顶一张「项目群已就绪」的指引卡。只有 Bot 的 owner / ",(0,n.jsx)(e.code,{children:"allowedUsers"})," 能执行这条命令。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"还是在群顶层 @ 主控，说你想做什么："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"@机器人 启动「官网改版」项目，目标是两周内上线新首页，请拆解并推进。"})})})})}),`
`,(0,n.jsx)(e.p,{children:"目标还不清楚也没关系，可以先说「我想讨论……，先帮我澄清问题和下一步」。讨论本身就是项目的一个阶段。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["主控立项后，会在当前位置发一张新的",(0,n.jsx)(e.strong,{children:"项目进度卡"}),"并置顶，原来的指引卡改成「项目已启动」并取消置顶。之后所有进展都更新在这张卡上。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["不启用项目群模式也能用 ",(0,n.jsx)(e.code,{children:"botmux project"}),"，只要是在普通群顶层的会话里（用 ",(0,n.jsx)(e.code,{children:"/project disable"})," 退出过、或在 Dashboard 设成「普通群」的群除外）。启用后多了两件事：主控每一轮都会收到「维护项目状态」的固定规则（读状态 → 有变化就更新 → 汇报前核对卡片），以及派活范围被限制在 Worker 名单内（见下文「项目群模式下的派活规则」）。",(0,n.jsx)(e.code,{children:"/project"})," 的完整用法见 ",(0,n.jsx)(e.a,{href:"/slash-commands.html",children:"斜杠命令"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"卡片上有什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡片上有什么",children:"#"}),"卡片上有什么"]}),`


















































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"区域"}),(0,n.jsx)(e.th,{children:"内容"}),(0,n.jsx)(e.th,{children:"来自哪里"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"标题栏"}),(0,n.jsx)(e.td,{children:"项目名 + 状态标签：进行中 / 已完成"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"init --title"}),"、",(0,n.jsx)(e.code,{children:"close"}),"、",(0,n.jsx)(e.code,{children:"resume"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"目标"}),(0,n.jsx)(e.td,{children:"项目目标"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"init --goal"})," / ",(0,n.jsx)(e.code,{children:"update --goal"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"当前推进"}),(0,n.jsx)(e.td,{children:"主控此刻在做什么"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--focus"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"推进概况"}),(0,n.jsx)(e.td,{children:"例如「1 项阻塞 · 2 项进行中 · 3 项已完成」"}),(0,n.jsx)(e.td,{children:"由子任务状态自动算"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"进行中 / 待办计划 / 完成记录"}),(0,n.jsxs)(e.td,{children:["子任务分组列出，带「进入话题」链接；待办里也会列出 ",(0,n.jsx)(e.code,{children:"--remaining"})," 写的事项"]}),(0,n.jsxs)(e.td,{children:["子任务 + ",(0,n.jsx)(e.code,{children:"--remaining"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"待决策 / 阻塞"}),(0,n.jsx)(e.td,{children:"编号列出所有阻塞"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"--blocker"}),"，以及子任务回报为阻塞时的内容"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"子任务状态"}),(0,n.jsx)(e.td,{children:"每个子任务的名称、说明、负责人、状态、话题入口"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"botmux dispatch"})," / ",(0,n.jsx)(e.code,{children:"botmux report"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"最近里程碑"}),(0,n.jsx)(e.td,{children:"最近 3 条里程碑和「下一节点」，默认折叠"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"--milestone"}),"、",(0,n.jsx)(e.code,{children:"--next-milestone"})]})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"子任务状态有五种：未开始、进行中、阻塞、已完成、失败。卡片上阻塞的排最前，已完成的排最后。"}),`
`,(0,n.jsx)(e.p,{children:"上表是默认的「状态看板」模板。换成「紧凑清单」模板后（见下文「在 Dashboard 调整」），中间几块会合并成一行摘要（推进概况 · 阶段 · 下一步），子任务改成一行一个的清单。"}),`
`,(0,n.jsxs)(e.h2,{id:"常用操作想做-x--这样做",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常用操作想做-x--这样做",children:"#"}),"常用操作：想做 X → 这样做"]}),`





















































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"想做什么"}),(0,n.jsx)(e.th,{children:"命令"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"建项目"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project init --title "官网改版" --goal "两周内上线新首页"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"看当前状态"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux project status"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"改阶段 / 当前焦点"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project update --phase "开发" --focus "联调首页接口"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"记一个整体完成度"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux project update --progress 40"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"写下还剩哪些事"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project update --remaining "接口联调；移动端适配；上线检查"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"记一个阻塞"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project update --blocker "等设计确认首屏配色"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"阻塞解决了"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux project update --clear-blockers"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"记一个里程碑"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project update --milestone "首页设计稿定稿"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"写下一个节点"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project update --next-milestone "周五提测"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"项目完成"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project close --milestone "新首页已上线"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"完成后又要继续"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux project resume --phase "二期" --focus "补齐埋点"'})})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"完整示例从立项到收尾",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完整示例从立项到收尾",children:"#"}),"完整示例：从立项到收尾"]}),`
`,(0,n.jsx)(e.p,{children:"下面是主控 Bot 在一个项目里会依次执行的命令（你只需要在群里跟它说话）："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. 立项：只有标题和目标是必填的"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" init"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "官网改版"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --goal"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "两周内上线新首页"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --phase"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "规划"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --focus"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "拆解需求并派发首批子任务"'})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. 派活：每个子任务开一个子话题，并自动登记到进度卡（标题必须具体，最多 24 个字）"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dispatch"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ..."}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 例如派给前端 Bot「首页前端开发」、派给测试 Bot「首页回归测试」"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. 推进中：阶段变了、有了新阻塞，及时更新"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --phase"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "开发"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --focus"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "联调首页接口"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --remaining"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "移动端适配；上线检查"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --blocker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "等设计确认首屏配色"'})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 4. 子任务 Bot 在自己的话题里回报，进度卡自动同步"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" report"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "首页前端开发完成，预览地址见话题"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --status"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" completed"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 5. 阻塞解决、到达里程碑"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --clear-blockers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --milestone"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "首页开发完成"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --next-milestone"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "周五上线"'})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 6. 收尾"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" close"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --milestone"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "新首页已上线"'})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"close"})," 之后卡片变成绿色「已完成」：整体完成度记为 100，阶段写成「已完成」，阻塞清空，待办写成「无」。如果后来还要接着做，",(0,n.jsx)(e.code,{children:"resume"})," 会把状态改回「进行中」。"]}),`
`,(0,n.jsxs)(e.h2,{id:"命令参考",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令参考",children:"#"}),"命令参考"]}),`
`,(0,n.jsxs)(e.p,{children:["细节以 ",(0,n.jsx)(e.code,{children:"botmux project --help"})," 为准。"]}),`
`,(0,n.jsxs)(e.h3,{id:"init建项目",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#init建项目",children:"#"}),"init：建项目"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" init"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"项目"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"名"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --goal"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"目"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"标"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--phase "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"阶"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"段"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--focus "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"当前焦"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"点"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--title"}),"、",(0,n.jsx)(e.code,{children:"--goal"})," 必填。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--phase"})," 不写默认是「规划」，",(0,n.jsx)(e.code,{children:"--focus"})," 不写默认是「拆解并派发首批子任务」。"]}),`
`,(0,n.jsxs)(e.li,{children:["一个群只能有一个项目。已经建过再 ",(0,n.jsx)(e.code,{children:"init"})," 会报错，要继续推进请用 ",(0,n.jsx)(e.code,{children:"update"})," 或 ",(0,n.jsx)(e.code,{children:"resume"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"status查看状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#status查看状态",children:"#"}),"status：查看状态"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"输出项目的完整状态（JSON），包括目标、阶段、阻塞、里程碑和每个子任务。"}),`
`,(0,n.jsxs)(e.h3,{id:"update更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#update更新",children:"#"}),"update：更新"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [选项…]"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"至少要带一个选项："}),`

















































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"选项"}),(0,n.jsx)(e.th,{children:"作用"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--goal <目标>"})}),(0,n.jsx)(e.td,{children:"改目标"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--phase <阶段>"})}),(0,n.jsx)(e.td,{children:"改阶段，例如「规划」「开发」「验收」"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--focus <当前焦点>"})}),(0,n.jsx)(e.td,{children:"改「当前推进」"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--progress <0-100>"})}),(0,n.jsxs)(e.td,{children:["记录整体完成度，必须是 0–100 的整数。这个数字只记在项目状态里（",(0,n.jsx)(e.code,{children:"status"})," 能看到），卡片上目前不显示"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--remaining <待完成>"})}),(0,n.jsxs)(e.td,{children:["写下还剩哪些事，",(0,n.jsx)(e.strong,{children:"覆盖"}),"上一次写的内容。用 ",(0,n.jsx)(e.code,{children:"；"})," ",(0,n.jsx)(e.code,{children:";"})," ",(0,n.jsx)(e.code,{children:"·"})," 或换行分隔多项，只取前 5 项放进卡片「待办计划」"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--blocker <阻塞>"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"追加"}),"一条阻塞（重复的不会加两次）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--clear-blockers"})}),(0,n.jsx)(e.td,{children:"清空所有阻塞"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--milestone <里程碑>"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"追加"}),"一条已完成的里程碑"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--next-milestone <下一节点>"})}),(0,n.jsx)(e.td,{children:"设置下一个节点，显示在里程碑栏标题上"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--clear-next-milestone"})}),(0,n.jsx)(e.td,{children:"清掉下一个节点"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"--clear-blockers"})," 和 ",(0,n.jsx)(e.code,{children:"--blocker"})," 可以一起用：先清空，再记新的。"]}),`
`,(0,n.jsxs)(e.h3,{id:"close收尾",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#close收尾",children:"#"}),"close：收尾"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" close"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--milestone "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"完成说"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"明"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["不写 ",(0,n.jsx)(e.code,{children:"--milestone"})," 时记一条「项目完成」。"]}),`
`,(0,n.jsxs)(e.h3,{id:"resume重新开始推进",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resume重新开始推进",children:"#"}),"resume：重新开始推进"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" resume"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--phase "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"阶"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"段"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [--focus "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"当前焦"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"点"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"状态改回「进行中」。不写时阶段默认「继续推进」，焦点默认「恢复项目推进」。"}),`
`,(0,n.jsxs)(e.h3,{id:"通用选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用选项",children:"#"}),"通用选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--json"}),"：输出完整状态，而不是简短结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--session-id <id>"}),"：指定主控会话。在会话里运行时会自动识别，一般不用写。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"子任务怎么同步到卡上",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#子任务怎么同步到卡上",children:"#"}),"子任务怎么同步到卡上"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"主控 botmux dispatch ──► 开子话题、派给 Worker ──► 卡上新增一行子任务"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"                                                     │"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Worker 在子话题里 botmux report --status ... ────────► 这一行更新状态 / 回报内容"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"dispatch"}),"：每派一个子任务，卡上就多一行，带子话题的「进入话题」链接和负责的 Bot。Worker 已接单就是「进行中」，只是待命（还没发任务）是「未开始」，派发没被接收会标成「阻塞」。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"report"}),"：Worker 回报时可以带上这些选项，同步到对应那一行："]}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"选项"}),(0,n.jsx)(e.th,{children:"作用"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--status"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"pending"}),"（未开始）/ ",(0,n.jsx)(e.code,{children:"in_progress"}),"（进行中）/ ",(0,n.jsx)(e.code,{children:"blocked"}),"（阻塞）/ ",(0,n.jsx)(e.code,{children:"completed"}),"（已完成）/ ",(0,n.jsx)(e.code,{children:"failed"}),"（失败）。不写默认算「进行中」"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--progress <0-100>"})}),(0,n.jsx)(e.td,{children:"这个子任务的完成度"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--remaining <text>"})}),(0,n.jsx)(e.td,{children:"这个子任务还剩什么"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--milestone <text>"})}),(0,n.jsx)(e.td,{children:"给项目追加一条里程碑"})]})]})]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["回报 ",(0,n.jsx)(e.code,{children:"--status blocked"})," 时，回报内容会自动进入卡上的「待决策 / 阻塞」；之后再回报成别的状态，这条阻塞会自动移除。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["子任务做完要明确带上 ",(0,n.jsx)(e.code,{children:"--status completed"}),"，卡片不会根据回报内容自己猜是否完成。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"dispatch"})," / ",(0,n.jsx)(e.code,{children:"report"})," 的完整用法见 ",(0,n.jsx)(e.a,{href:"/multi-topic.html",children:"多话题协作"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"项目群模式下的派活规则",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#项目群模式下的派活规则",children:"#"}),"项目群模式下的派活规则"]}),`
`,(0,n.jsxs)(e.p,{children:["启用 ",(0,n.jsx)(e.code,{children:"/project enable"})," 后，为了让卡片和实际分工保持一致，派活有几条限制："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"只有主控 Bot 能派活，而且只能在本群顶层的会话里派。"}),`
`,(0,n.jsx)(e.li,{children:"只能派给本群的 Worker，不能派到别的群。"}),`
`,(0,n.jsx)(e.li,{children:"每个新子任务都要有具体标题，最多 24 个字，不能只叫「子任务」「子项目」。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"Worker 名单默认「自动纳入新 Bot」：之后新进群、由同一个 botmux 管理的 Bot 会自动成为 Worker。想严格控制名单，可以在 Dashboard 关掉这个开关。"}),`
`,(0,n.jsxs)(e.h2,{id:"在-dashboard-调整",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-dashboard-调整",children:"#"}),"在 Dashboard 调整"]}),`
`,(0,n.jsxs)(e.p,{children:["打开 Dashboard → 群组管理 → 某个群的「管理」→「协作模式」（见 ",(0,n.jsx)(e.a,{href:"/dashboard.html",children:"Dashboard"}),"）："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"切换普通群 / 项目群，选择主控 Bot 和可派发的 Worker。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"进度卡展示"}),"：选模板「状态看板」（带子任务表，适合持续盯）或「紧凑清单」（纵向摘要，适合手机看）；勾选要显示的模块（目标、阻塞 / 决策、子任务与话题入口、里程碑）；设置里程碑默认是否展开。保存后当前卡片会立即刷新。"]}),`
`,(0,n.jsx)(e.li,{children:"「当前项目（只读）」显示项目状态和子任务完成数。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这里只管卡片",(0,n.jsx)(e.strong,{children:"怎么展示"}),"，目标、进度这些内容还是在群里由主控维护。各 Agent 在群里的职责可以用 ",(0,n.jsx)(e.code,{children:"@机器人 /project roles"})," 或 ",(0,n.jsx)(e.a,{href:"/roles.html",children:"角色"})," 配置。"]}),`
`,(0,n.jsxs)(e.h2,{id:"常见问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"提示「project 模式只能在普通群的 chat-scope 主控会话中使用」"}),`
`,(0,n.jsx)(e.code,{children:"botmux project"})," 只在",(0,n.jsx)(e.strong,{children:"普通群顶层"}),"的会话里可用。私聊、话题群、普通群里的某个子话题都不行。请回到群消息顶层 @ 主控。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["提示 ",(0,n.jsx)(e.code,{children:"project_mode_disabled"})]}),`
这个群被明确设成了「普通群」：在 Dashboard 里选了普通群，或者执行过 `,(0,n.jsx)(e.code,{children:"/project disable"}),"。项目命令因此被关掉。在 Dashboard 改回「项目群」，或发 ",(0,n.jsx)(e.code,{children:"@机器人 /project enable"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["提示 ",(0,n.jsx)(e.code,{children:"project_coordinator_required"})]}),`
这个群的主控是另一个 Bot。请 @ 正确的主控，或由原主控先 `,(0,n.jsx)(e.code,{children:"/project disable"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["提示 ",(0,n.jsx)(e.code,{children:"project_already_exists"})]}),`
本群已经有项目了。用 `,(0,n.jsx)(e.code,{children:"update"})," 继续推进；项目已关闭的话用 ",(0,n.jsx)(e.code,{children:"resume"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"有人把进度卡撤回了"}),`
项目数据不会丢。下一次 `,(0,n.jsx)(e.code,{children:"update"}),"（或子任务回报）时会重新发一张卡并置顶。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"退出项目群模式，项目还在吗？"}),`
在。`,(0,n.jsx)(e.code,{children:"/project disable"})," 只会退出模式，项目状态和进度卡都会保留。不过退出后 ",(0,n.jsx)(e.code,{children:"botmux project"})," 命令会被拒绝（报 ",(0,n.jsx)(e.code,{children:"project_mode_disabled"}),"），卡片也不再更新；用同一个主控重新 ",(0,n.jsx)(e.code,{children:"/project enable"})," 后就能接着用。"]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["zh%2Fproject-card.md"]={toc:[{id:"什么时候用它",text:"什么时候用它",depth:2},{id:"一分钟上手",text:"一分钟上手",depth:2},{id:"卡片上有什么",text:"卡片上有什么",depth:2},{id:"常用操作想做-x--这样做",text:"常用操作：想做 X → 这样做",depth:2},{id:"完整示例从立项到收尾",text:"完整示例：从立项到收尾",depth:2},{id:"命令参考",text:"命令参考",depth:2},{id:"init建项目",text:"init：建项目",depth:3},{id:"status查看状态",text:"status：查看状态",depth:3},{id:"update更新",text:"update：更新",depth:3},{id:"close收尾",text:"close：收尾",depth:3},{id:"resume重新开始推进",text:"resume：重新开始推进",depth:3},{id:"通用选项",text:"通用选项",depth:3},{id:"子任务怎么同步到卡上",text:"子任务怎么同步到卡上",depth:2},{id:"项目群模式下的派活规则",text:"项目群模式下的派活规则",depth:2},{id:"在-dashboard-调整",text:"在 Dashboard 调整",depth:2},{id:"常见问题",text:"常见问题",depth:2}],title:"项目进度卡（botmux project）",headingTitle:"项目进度卡（botmux project）",frontmatter:{}},r.d(e,{},{default:d})}}]);