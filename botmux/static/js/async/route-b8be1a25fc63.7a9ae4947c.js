"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["b"],{Iy(e,s,d){d.N(s);var r=d.r("A"),c=d.r("R");function n(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"飞书文档评论监听watch-comment",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞书文档评论监听watch-comment",children:"#"}),"飞书文档评论监听（/watch-comment）"]}),`
`,(0,r.jsxs)(s.p,{children:["让机器人「住进」一篇飞书云文档：你在文档评论里提问或提要求，AI 读文档、干活，然后把答复直接回到",(0,r.jsx)(s.strong,{children:"这条评论的讨论串"}),"里。不用离开文档，也不用切到群里。"]}),`
`,(0,r.jsx)(s.p,{children:"适合这些场景："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"边看设计文档边问「这一段和代码实现一致吗？」"}),`
`,(0,r.jsx)(s.li,{children:"让 AI 帮你改写、补充、检查文档里的某一段"}),`
`,(0,r.jsx)(s.li,{children:"开会前把文档交给 AI 预读，会上大家在评论里直接问"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"最快上手在评论里-机器人",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最快上手在评论里-机器人",children:"#"}),"最快上手：在评论里 @机器人"]}),`
`,(0,r.jsxs)(s.p,{children:["什么命令都不用发。打开任意一篇机器人能访问的飞书文档，在评论里 ",(0,r.jsx)(s.code,{children:"@机器人"})," 写上你的问题即可。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"机器人收到后，会在你的评论上加一个「Typing」表情表示正在处理，答复发出后自动撤掉。"}),`
`,(0,r.jsxs)(s.li,{children:["答复以",(0,r.jsx)(s.strong,{children:"机器人身份"}),"发在原评论的讨论串里，并 ",(0,r.jsx)(s.code,{children:"@"})," 回提问的人。"]}),`
`,(0,r.jsxs)(s.li,{children:["这篇文档会自动登记为「仅 @ 机器人才回复」的监听，之后在这篇文档里继续 ",(0,r.jsx)(s.code,{children:"@机器人"})," 都会被处理。"]}),`
`,(0,r.jsxs)(s.li,{children:["文档里",(0,r.jsx)(s.strong,{children:"每条评论串各自一个独立会话"}),"，互不串话。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["如果 ",(0,r.jsx)(s.code,{children:"@机器人"})," 的不是 bot owner（机器人的主人），机器人同样会",(0,r.jsx)(s.strong,{children:"立即回复"}),"，但前提是它能先私信 owner 一条通知：谁在哪篇文档 ",(0,r.jsx)(s.code,{children:"@"})," 了它。通知发不出去（或 bot 没配 owner）时，这次不回复，自动登记也会撤销。这是「通知，不需要审批」：owner 总会知道，但回复不用等 owner 点头。不想再在某篇文档里回复，owner 发 ",(0,r.jsx)(s.code,{children:"/watch-comment off <文档链接>"}),` 即可。
如果不想收到这类私信打扰，可在 `,(0,r.jsx)(s.strong,{children:"Dashboard → Bot 配置 → 权限与安全 → 文档评论"})," 中关闭「非主人评论 @ 本 bot 时私信通知主人」（或设 ",(0,r.jsx)(s.code,{children:"bots.json"})," 的 ",(0,r.jsx)(s.code,{children:'"docCommentNotifyOwner": false'}),"），即时生效。"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["这条「零命令」路径依赖飞书把评论事件推给机器人。如果第一次 ",(0,r.jsx)(s.code,{children:"@"})," 没反应，请先检查下面的「一次性准备」，或改用 ",(0,r.jsx)(s.code,{children:"/watch-comment"})," 显式登记。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"让-bot-直接改文档",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#让-bot-直接改文档",children:"#"}),"让 bot 直接改文档"]}),`
`,(0,r.jsx)(s.p,{children:"先把文档以「可编辑」共享给 bot，并确保 bot 所在环境安装了 lark-cli。默认情况下只有 bot owner 在评论里 @ 这个 bot 并明确要求修改时，bot 才会直接修改正文；普通问题和其他人的评论只回答；评论没有 @ 本 bot 时也不会直接修改。"}),`
`,(0,r.jsxs)(s.p,{children:["如需向更多成员放开评论改文档权限，可在 ",(0,r.jsx)(s.strong,{children:"Dashboard → Bot 配置 → 权限与安全 → 文档评论"}),"（或 ",(0,r.jsx)(s.code,{children:"bots.json"})," 的 ",(0,r.jsx)(s.code,{children:"docCommentEditPolicy"})," 字段）调整策略，即时生效："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"owner"}),"（",(0,r.jsx)(s.strong,{children:"Owner"}),"，默认）：仅 bot owner 在评论里 ",(0,r.jsx)(s.code,{children:"@bot"})," 时允许修改。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"allowed-users"}),"（",(0,r.jsx)(s.strong,{children:"Allowed Users"}),"）：本 bot 的 ",(0,r.jsx)(s.code,{children:"allowedUsers"})," 允许名单成员（含 owner）在评论里 ",(0,r.jsx)(s.code,{children:"@bot"})," 时允许修改。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"doc-editors"}),"（",(0,r.jsx)(s.strong,{children:"Doc Editors"}),"）：核实评论人拥有该文档的飞书编辑权限且 ",(0,r.jsx)(s.code,{children:"@bot"})," 时允许修改（无法核实或确认无编辑权限时默认拒绝）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"always"}),"（",(0,r.jsx)(s.strong,{children:"Always Allow"}),"）：任何人在评论里 ",(0,r.jsx)(s.code,{children:"@bot"})," 时均允许修改（即使其本人仅有评论权限，仅建议在受控团队环境使用）。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["bot 只修改当前文档中要求的位置，使用局部修改，不删除或解决评论。在同一评论串里接着 @ 它会保留上下文；如果希望整篇文档共用一个会话，可以用 ",(0,r.jsx)(s.code,{children:"/watch-comment"})," 将文档绑到话题。"]}),`
`,(0,r.jsxs)(s.h2,{id:"绑定到某个话题watch-comment",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#绑定到某个话题watch-comment",children:"#"}),"绑定到某个话题：/watch-comment"]}),`
`,(0,r.jsx)(s.p,{children:"想让评论和某个飞书话题共用同一个 AI 会话（比如这个话题已经在聊这个项目），在该话题里发："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/watch-comment <飞书文档链接> [--dir <本地项目路径>] [--all | --mentions-only | --owner-mentions]"})})})})}),`
`,(0,r.jsx)(s.p,{children:"发完之后："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"话题里如果还没有 AI 会话，会立即创建并启动 CLI；"}),`
`,(0,r.jsx)(s.li,{children:"AI 先读一遍文档、建立上下文，然后进入「等评论」状态；"}),`
`,(0,r.jsx)(s.li,{children:"之后文档里符合条件的评论都会喂进这个会话，答复回到原评论串；"}),`
`,(0,r.jsx)(s.li,{children:"状态卡、终端链接等卡片仍发在这个话题里。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["想结合本地代码回答，用 ",(0,r.jsx)(s.code,{children:"--dir"})," 指定项目目录；不写时沿用话题会话当前的工作目录。都没有时 AI 只根据文档内容回答，回执里会提示你可以 ",(0,r.jsx)(s.code,{children:"/cd <项目目录>"})," 补上。"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"/watch-comment"})," 的所有用法（登记、",(0,r.jsx)(s.code,{children:"list"}),"、",(0,r.jsx)(s.code,{children:"off"}),"）都只有 ",(0,r.jsx)(s.strong,{children:"bot owner"})," 能用。其他人只能在文档里 ",(0,r.jsx)(s.code,{children:"@机器人"})," 触发回复。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"命令一览",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令一览",children:"#"}),"命令一览"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"命令"}),(0,r.jsx)(s.th,{children:"作用"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/watch-comment <文档链接> [--dir <路径>] [模式]"})}),(0,r.jsx)(s.td,{children:"登记监听，并绑定到当前话题会话"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/watch-comment list"})}),(0,r.jsx)(s.td,{children:"在会话里：看当前会话监听的文档；没有会话时：看本 bot 的全部文档监听"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/watch-comment off <文档链接>"})}),(0,r.jsx)(s.td,{children:"停止监听这一篇"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/watch-comment off"})," 或 ",(0,r.jsx)(s.code,{children:"off all"})]}),(0,r.jsx)(s.td,{children:"停止当前范围（当前会话 / 本 bot）的全部监听"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"支持飞书云文档（docx）和知识库（wiki）链接。"}),`
`,(0,r.jsxs)(s.h2,{id:"哪些评论会触发三种模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪些评论会触发三种模式",children:"#"}),"哪些评论会触发：三种模式"]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"模式"}),(0,r.jsx)(s.th,{children:"命令参数"}),(0,r.jsx)(s.th,{children:"谁会触发 AI"}),(0,r.jsx)(s.th,{children:"适合"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"仅 @ 机器人（默认）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--mentions-only"})}),(0,r.jsxs)(s.td,{children:["评论里 ",(0,r.jsx)(s.code,{children:"@机器人"})]}),(0,r.jsx)(s.td,{children:"大多数文档，最安静"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"@ 负责人才回复（替身）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--owner-mentions"})}),(0,r.jsxs)(s.td,{children:["评论里 ",(0,r.jsx)(s.code,{children:"@"})," 了监听负责人（发 ",(0,r.jsx)(s.code,{children:"/watch-comment"})," 的人）或 ",(0,r.jsx)(s.code,{children:"@机器人"})]}),(0,r.jsxs)(s.td,{children:["让机器人替你回答别人 ",(0,r.jsx)(s.code,{children:"@"})," 你的问题"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"所有新评论"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--all"})}),(0,r.jsxs)(s.td,{children:["文档下任何新评论，不需要 ",(0,r.jsx)(s.code,{children:"@"})]}),(0,r.jsx)(s.td,{children:"机器人专用文档"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"几点说明："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["「替身」和「所有新评论」两种模式靠机器人",(0,r.jsx)(s.strong,{children:"每 5 秒左右读一次评论列表"}),"发现新评论，所以可能有几秒延迟；真正 ",(0,r.jsx)(s.code,{children:"@机器人"})," 的评论仍会即时送达，两条路不会重复处理。"]}),`
`,(0,r.jsxs)(s.li,{children:["切到这两种模式时，机器人只处理",(0,r.jsx)(s.strong,{children:"之后"}),"的新评论，不会把旧评论翻出来重答。"]}),`
`,(0,r.jsxs)(s.li,{children:["自动登记（零命令路径）总是「仅 @ 机器人」。想换模式，重新发一次 ",(0,r.jsx)(s.code,{children:"/watch-comment <链接> --all"}),"（或别的参数），或在 Dashboard 里改。Dashboard 里只能选「仅 @ 机器人」和「所有新评论」，替身模式只能用命令设置。"]}),`
`,(0,r.jsx)(s.li,{children:"三个模式参数只能选一个，同时写多个会报错。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"设置默认模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置默认模式",children:"#"}),"设置默认模式"]}),`
`,(0,r.jsxs)(s.p,{children:["新登记的监听默认用哪个模式，可以按机器人设置：",(0,r.jsx)(s.strong,{children:"Dashboard → Bot 配置"}),"里的「文档订阅触发范围（默认）」，可选「仅评论 @ 本机器人才触发」或「所有新评论都触发」。"]}),`
`,(0,r.jsxs)(s.p,{children:["对应 ",(0,r.jsx)(s.code,{children:"bots.json"})," 字段 ",(0,r.jsx)(s.code,{children:"docSubscribeDefaultMode"}),"：写 ",(0,r.jsx)(s.code,{children:'"all"'})," 表示所有新评论，不写就是仅 @ 机器人。"]}),`
`,(0,r.jsxs)(s.h3,{id:"给文档固定项目目录",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#给文档固定项目目录",children:"#"}),"给文档固定项目目录"]}),`
`,(0,r.jsxs)(s.p,{children:["希望某篇文档一触发就在固定项目目录里干活，可以在 ",(0,r.jsx)(s.code,{children:"bots.json"})," 里配 ",(0,r.jsx)(s.code,{children:"docRepoMap"}),"，键是文档 token，值是本地绝对路径："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "docRepoMap"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "<文档 token>"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/home/me/my-repo"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"docRepoMap"})," 只对",(0,r.jsx)(s.strong,{children:"没绑话题"}),"的监听生效（零命令自动登记、Dashboard 里登记的）。绑在话题上的监听用的是话题会话的工作目录，想换目录就用 ",(0,r.jsx)(s.code,{children:"--dir"})," 或在话题里 ",(0,r.jsx)(s.code,{children:"/cd"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"在-dashboard-里管理",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-dashboard-里管理",children:"#"}),"在 Dashboard 里管理"]}),`
`,(0,r.jsxs)(s.p,{children:["Dashboard 左侧导航有一个 ",(0,r.jsx)(s.strong,{children:"「文档监听」"})," 页，可以不用命令就完成管理："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"看列表"}),"：每篇被监听的文档、所属机器人、工作目录、触发模式；"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"看运行情况"}),"：最近活动时间、最近投递时间、累计投递次数，以及「最近一条评论为什么没被回复」；"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"改模式 / 停止监听"}),"：直接在卡片上切换触发范围（「@ 本机器人才回复」或「所有新评论」），或点「停止监听」；"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"新登记"}),"：粘贴文档链接（或 token），选机器人和触发范围，可选填工作目录，点「开始监听」。新文档不绑任何话题，第一条符合条件的评论到来时才创建会话；已经绑在某个话题上的文档，这里只更新模式和工作目录，评论仍回到原话题；"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"认出来源"}),"：由别人在文档里 ",(0,r.jsx)(s.code,{children:"@"})," 出来的自动登记会有标记，方便 owner 审查。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["当有评论没处理成功时，Dashboard 的总览页和会话页顶部会出现「文档评论失败记录」，展开可看原因并跳到「文档监听」页。在评论区里，机器人没能处理的 ",(0,r.jsx)(s.code,{children:"@"})," 也会留下一个错误表情，方便提问的人知道要重试。"]}),`
`,(0,r.jsxs)(s.h2,{id:"ai-能看到什么",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-能看到什么",children:"#"}),"AI 能看到什么"]}),`
`,(0,r.jsx)(s.p,{children:"每条评论喂给 AI 时，会一起带上："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"文档链接；"}),`
`,(0,r.jsx)(s.li,{children:"局部评论（选中一段文字发的评论）对应的原文；"}),`
`,(0,r.jsx)(s.li,{children:"这条评论串里之前的讨论。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"问题需要看完整正文时，AI 会被要求先用可用的飞书文档工具读文档，而不是凭空猜。"}),`
`,(0,r.jsxs)(s.h2,{id:"答复怎么回到文档",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#答复怎么回到文档",children:"#"}),"答复怎么回到文档"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["默认以",(0,r.jsx)(s.strong,{children:"机器人身份"}),"回复在原评论串里，第一段 ",(0,r.jsx)(s.code,{children:"@"})," 回提问的人；"]}),`
`,(0,r.jsx)(s.li,{children:"超长答复会自动拆成多条评论；"}),`
`,(0,r.jsxs)(s.li,{children:["少数评论（比如已解决、或文档设置不允许回复）不能挂回复，机器人会改为",(0,r.jsx)(s.strong,{children:"新建一条全文评论"}),"作为答复，保证答案总能落到评论区；"]}),`
`,(0,r.jsx)(s.li,{children:"如果机器人自己没有这篇文档的访问权限，会退回用授权用户的身份发表。想让答复始终显示为机器人，请把文档共享给机器人；"}),`
`,(0,r.jsx)(s.li,{children:"文档评论只是纯文本通道，按钮、卡片、终端链接等仍走飞书话题（零命令自动创建的文档会话不发卡片，只在评论里回复）。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"一次性准备飞书开放平台",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一次性准备飞书开放平台",children:"#"}),"一次性准备（飞书开放平台）"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"/watch-comment"})," 不需要 User Token。机器人用应用身份读评论、发回复，只需要在",(0,r.jsx)(s.strong,{children:"飞书开放平台后台"}),"给应用做两件事："]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"权限管理"}),"：开通 ",(0,r.jsx)(s.code,{children:"docs:document.comment:read"}),"（读评论）、",(0,r.jsx)(s.code,{children:"docs:document.comment:create"}),"（发评论/回复），监听知识库文档还要 ",(0,r.jsx)(s.code,{children:"wiki:wiki:readonly"}),"，然后发布版本；"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件订阅"}),"：添加 ",(0,r.jsx)(s.code,{children:"drive.notice.comment_add_v1"}),"（云文档新增评论）事件，订阅方式选长连接。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"机器人已有文档监听时，启动自检会检查这些权限，缺了会私信管理员。事件订阅飞书没法自动检测，自检只会提醒你去确认。"}),`
`,(0,r.jsxs)(s.h2,{id:"生命周期",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生命周期",children:"#"}),"生命周期"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["在话题里 ",(0,r.jsx)(s.code,{children:"/close"})," 关闭会话时，绑定在它上面的文档监听会一起移除；"]}),`
`,(0,r.jsx)(s.li,{children:"daemon 重启后，监听和「所有新评论 / 替身」模式的读取进度都会自动恢复，不会重答旧评论；"}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"一篇文档同一时间只绑一个会话"}),"：在另一个话题里对同一篇文档再发 ",(0,r.jsx)(s.code,{children:"/watch-comment"}),"，会把它改绑过去，回执会提示你；"]}),`
`,(0,r.jsx)(s.li,{children:"一个会话可以同时监听多篇文档。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"旧命令-subscribe-lark-doc",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#旧命令-subscribe-lark-doc",children:"#"}),"旧命令 /subscribe-lark-doc"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"/subscribe-lark-doc"})," 是早期的方式，保留给需要它的人：它要求文档权限的 ",(0,r.jsx)(s.strong,{children:"User Token"}),"，调用飞书的「逐文件订阅」接口，再把订阅绑到当前会话。缺 Token 时命令会给出授权链接，授权后重试即可。"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"命令"}),(0,r.jsx)(s.th,{children:"作用"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/subscribe-lark-doc <文档链接>"})}),(0,r.jsx)(s.td,{children:"用 User Token 订阅这篇文档，并绑定当前会话"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/subscribe-lark-doc list"})}),(0,r.jsx)(s.td,{children:"查看本会话已订阅的文档"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/subscribe-lark-doc off"})}),(0,r.jsx)(s.td,{children:"退订本会话的所有文档"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["新用法优先用 ",(0,r.jsx)(s.code,{children:"/watch-comment"}),"。只有在零命令路径收不到事件、又需要强制走飞书逐文件订阅时，才需要 ",(0,r.jsx)(s.code,{children:"/subscribe-lark-doc"}),"。用它订阅的文档在 ",(0,r.jsx)(s.code,{children:"/close"})," 时会调用飞书接口退订。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...c.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["zh%2Fdoc-comment.md"]={toc:[{id:"最快上手在评论里-机器人",text:"最快上手：在评论里 @机器人",depth:2},{id:"让-bot-直接改文档",text:"让 bot 直接改文档",depth:2},{id:"绑定到某个话题watch-comment",text:"绑定到某个话题：/watch-comment",depth:2},{id:"命令一览",text:"命令一览",depth:3},{id:"哪些评论会触发三种模式",text:"哪些评论会触发：三种模式",depth:2},{id:"设置默认模式",text:"设置默认模式",depth:3},{id:"给文档固定项目目录",text:"给文档固定项目目录",depth:3},{id:"在-dashboard-里管理",text:"在 Dashboard 里管理",depth:2},{id:"ai-能看到什么",text:"AI 能看到什么",depth:2},{id:"答复怎么回到文档",text:"答复怎么回到文档",depth:2},{id:"一次性准备飞书开放平台",text:"一次性准备（飞书开放平台）",depth:2},{id:"生命周期",text:"生命周期",depth:2},{id:"旧命令-subscribe-lark-doc",text:"旧命令 /subscribe-lark-doc",depth:2}],title:"飞书文档评论监听（/watch-comment）",headingTitle:"飞书文档评论监听（/watch-comment）",frontmatter:{}},d.d(s,{},{default:i})}}]);