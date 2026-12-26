"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["gfd"],{IJ(e,s,r){r.N(s);var d=r.r("A"),l=r.r("R");function n(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...l.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"会话接力relay",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话接力relay",children:"#"}),"会话接力（Relay）"]}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.video,{src:"img/video-v3-adopt-relay.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.code,{children:"/relay"})," 能把一个",(0,d.jsx)(s.strong,{children:"正在跑的 AI 会话"}),"搬到另一个群、另一个话题或单聊里接着聊。"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["搬过去的是",(0,d.jsx)(s.strong,{children:"同一个 CLI 进程、同一份 AI 记忆"}),"，不是复制一份重新开始。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"飞书里的聊天记录留在原处"}),"，新位置看不到旧消息，但 AI 记得之前聊过什么。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"典型场景：先在和机器人的单聊里把方案调通，再一条命令搬进团队群，大家顺着这份上下文继续。"}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780419243529_relay.png",alt:"会话接力 Relay"})}),`
`,(0,d.jsxs)(s.blockquote,{children:[`
`,(0,d.jsxs)(s.p,{children:["和 ",(0,d.jsx)(s.a,{href:"/adopt.html",children:"Adopt"})," 的区别：Adopt 是把你电脑上 tmux 里的 CLI 接进飞书；Relay 是把已经在 botmux 里跑的会话从 A 处搬到 B 处。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"两种用法一览",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#两种用法一览",children:"#"}),"两种用法一览"]}),`




















`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"我想…"}),(0,d.jsx)(s.th,{children:"在哪发"}),(0,d.jsx)(s.th,{children:"发什么"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["把别处的会话",(0,d.jsx)(s.strong,{children:"拉到这里"})]}),(0,d.jsx)(s.td,{children:"目标群 / 话题 / 单聊"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"/relay"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["把当前会话",(0,d.jsx)(s.strong,{children:"搬进一个新群"})]}),(0,d.jsx)(s.td,{children:"当前会话里"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"@机器人A @机器人B /relay --create [群名]"})})]})]})]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsxs)(s.code,{children:[(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/relay"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                  # 在目标位置：从菜单里挑一个会话拉过来"})]}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /relay"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --create"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 方案评审"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 新建群「方案评审」，把当前会话和协作机器人一起搬过去"})]}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/relay"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --create"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                         # 在单聊里发：新建一个只有你和本机器人的群"})]})]})})}),`
`,(0,d.jsxs)(s.h2,{id:"用法一relay-把会话拉过来",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法一relay-把会话拉过来",children:"#"}),"用法一：",(0,d.jsx)(s.code,{children:"/relay"})," 把会话拉过来"]}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsxs)(s.li,{children:["去你想让会话",(0,d.jsx)(s.strong,{children:"落到"}),"的地方（普通群、话题群、某个话题里、或机器人单聊）发 ",(0,d.jsx)(s.code,{children:"/relay"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:["机器人回一张选择卡片，列出",(0,d.jsx)(s.strong,{children:"同一个机器人下、你自己的活跃会话"}),"，最近活跃的排在前面。"]}),`
`,(0,d.jsx)(s.li,{children:"点一下要搬的会话选中它，再点「确认接力到本群」（单聊里是「确认接力到本单聊」）。"}),`
`,(0,d.jsx)(s.li,{children:"成功后卡片消失，提示「✅ 已接力到本群」。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"卡片上能看到的信息："}),`





























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"项目"}),(0,d.jsx)(s.th,{children:"说明"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"类型 / 位置"}),(0,d.jsx)(s.td,{children:"普通群、话题群或单聊，以及所在群名"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"状态"}),(0,d.jsx)(s.td,{children:"🟢 运行中 / ⚪ 空闲"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"活跃"}),(0,d.jsx)(s.td,{children:"最近一次有消息的时间"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"搜索框"}),(0,d.jsx)(s.td,{children:"按标题、群名、路径搜；搜「单聊」能找到私聊里的会话"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"翻页"}),(0,d.jsx)(s.td,{children:"每页 5 个，用「← 上一页 / 下一页 →」翻"})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"几个细节："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"同一个群的其它话题也会列出来"}),"，所以可以在同群话题之间搬会话。只有「已经在当前位置」的那个会话不会出现。"]}),`
`,(0,d.jsxs)(s.li,{children:["在",(0,d.jsx)(s.strong,{children:"普通群（非话题模式）"}),"里，这张卡片",(0,d.jsx)(s.strong,{children:"只有你自己看得到"}),"，不会把你的会话列表露给全群；在话题里则作为话题内的普通回复显示。"]}),`
`,(0,d.jsx)(s.li,{children:"卡片是谁召唤的谁才能用。别人点会提示「请自己发 /relay 召唤一张」。"}),`
`,(0,d.jsx)(s.li,{children:"正在处理中的会话，确认按钮会变成「会话运行中，暂不可迁移」。等它空闲后再点一下该会话刷新，就能确认了。"}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"用法二relay---create-搬进新群",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法二relay---create-搬进新群",children:"#"}),"用法二：",(0,d.jsx)(s.code,{children:"/relay --create"})," 搬进新群"]}),`
`,(0,d.jsxs)(s.p,{children:["在当前会话里发 ",(0,d.jsx)(s.code,{children:"@机器人A @机器人B /relay --create [群名]"}),"："]}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsx)(s.li,{children:"自动新建一个群，把你和被 @ 的机器人都拉进去。"}),`
`,(0,d.jsxs)(s.li,{children:["把当前会话，以及被 @ 的机器人在",(0,d.jsx)(s.strong,{children:"本话题里"}),"的会话，一起搬进新群。"]}),`
`,(0,d.jsx)(s.li,{children:"原会话里回一条结果：新群链接 + 每个机器人是否搬成功。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"补充说明："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"群名可选"}),"。不写时默认叫「会话接力 月/日 时:分」，超过 50 个字会被截断。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"在群里必须 @ 至少一个机器人"}),"。由第一个被 @ 的机器人负责建群，其他机器人不会重复建。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"在单聊里不用 @"}),"（单聊里也 @ 不到别的机器人），直接发 ",(0,d.jsx)(s.code,{children:"/relay --create"}),"，新群里就是你和这个机器人。"]}),`
`,(0,d.jsxs)(s.li,{children:["某个机器人没搬成（例如它的会话不属于你、它所在的服务离线），会在结果里标成「跳过」或「未能迁移」。新群照样建好，到新群里发 ",(0,d.jsx)(s.code,{children:"/relay"})," 再把它的会话拉过来就行。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"接力后会看到什么",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接力后会看到什么",children:"#"}),"接力后会看到什么"]}),`
`,(0,d.jsx)(s.p,{children:"新位置会收到一条提示："}),`
`,(0,d.jsxs)(s.blockquote,{children:[`
`,(0,d.jsx)(s.p,{children:`📋 已从「源群」接力会话过来。
⚠️ 飞书消息历史留在源群，AI 记忆已接续。
@ 对应机器人继续对话即可。`}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"如果搬进的是单聊，最后一句是「直接发消息继续对话即可」。"}),`
`,(0,d.jsx)(s.p,{children:"原来那张流式卡片会冻结成存档，状态显示「🔄 会话已搬迁」，按钮全部移除，避免误点影响新位置里还在跑的会话。"}),`
`,(0,d.jsxs)(s.h2,{id:"会落到哪里",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会落到哪里",children:"#"}),"会落到哪里"]}),`

































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.th,{children:["在哪发 ",(0,d.jsx)(s.code,{children:"/relay"})]}),(0,d.jsx)(s.th,{children:"会话落点"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"某个话题里"}),(0,d.jsx)(s.td,{children:"就是这个话题"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"话题群的顶层"}),(0,d.jsxs)(s.td,{children:["以这条 ",(0,d.jsx)(s.code,{children:"/relay"})," 消息为起点开一个新话题"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"普通群（默认的扁平模式）"}),(0,d.jsx)(s.td,{children:"接进整个群"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["普通群（设成了每次 @ 开新话题，或 ",(0,d.jsx)(s.code,{children:"shared"}),"）"]}),(0,d.jsxs)(s.td,{children:["以这条 ",(0,d.jsx)(s.code,{children:"/relay"})," 消息为起点开一个新话题"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["单聊（默认的连续模式 ",(0,d.jsx)(s.code,{children:"chat"}),"）"]}),(0,d.jsx)(s.td,{children:"接进整段单聊"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["单聊（",(0,d.jsx)(s.code,{children:"topic"})," 或 ",(0,d.jsx)(s.code,{children:"group"})," 模式）"]}),(0,d.jsxs)(s.td,{children:["以这条 ",(0,d.jsx)(s.code,{children:"/relay"})," 消息为起点开一个新话题"]})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["群和单聊的模式用 ",(0,d.jsx)(s.code,{children:"/reply-mode"})," 切换，见 ",(0,d.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"}),"；几种群形态的区别见 ",(0,d.jsx)(s.a,{href:"/session-model.html",children:"会话模型"}),"。"]}),`
`,(0,d.jsxs)(s.h2,{id:"什么时候接力不了",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么时候接力不了",children:"#"}),"什么时候接力不了"]}),`

































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"情况"}),(0,d.jsx)(s.th,{children:"怎么办"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"你不是会话发起人（owner）"}),(0,d.jsx)(s.td,{children:"只有发起人能搬自己的会话，请发起人来操作"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"会话正在处理中"}),(0,d.jsx)(s.td,{children:"等这一轮结束、变成空闲后再试"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"会话还没选仓库，CLI 没起来"}),(0,d.jsx)(s.td,{children:"回原会话先把仓库选了"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["会话是 ",(0,d.jsx)(s.code,{children:"/adopt"})," 接进来的"]}),(0,d.jsx)(s.td,{children:"不支持。CLI 在你电脑上跑，botmux 管不了它的生命周期"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"目标位置已经有这个机器人的活跃会话"}),(0,d.jsxs)(s.td,{children:["先在目标位置 ",(0,d.jsx)(s.code,{children:"/close"})," 关掉它，再接力"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"会话已关闭"}),(0,d.jsx)(s.td,{children:"已关闭的会话不会出现在菜单里，无法接力"})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"「目标位置已有会话」按落点判断：接进整个群或整段单聊时看整个群；接进话题时只看那个话题，同一个群的不同话题互不冲突。"}),`
`,(0,d.jsxs)(s.p,{children:["接力超时或失败时，会话",(0,d.jsx)(s.strong,{children:"不会丢"}),"，聊天记录和 AI 记忆都还在原处，稍后再点一次「确认接力」重试即可。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...l.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(n,{...e})}):n(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["zh%2Frelay.md"]={toc:[{id:"两种用法一览",text:"两种用法一览",depth:2},{id:"用法一relay-把会话拉过来",text:"用法一：`/relay` 把会话拉过来",depth:2},{id:"用法二relay---create-搬进新群",text:"用法二：`/relay --create` 搬进新群",depth:2},{id:"接力后会看到什么",text:"接力后会看到什么",depth:2},{id:"会落到哪里",text:"会落到哪里",depth:2},{id:"什么时候接力不了",text:"什么时候接力不了",depth:2}],title:"会话接力（Relay）",headingTitle:"会话接力（Relay）",frontmatter:{}},r.d(s,{},{default:i})}}]);