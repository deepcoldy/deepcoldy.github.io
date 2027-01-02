"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["n5"],{dA(e,s,r){r.N(s),r.d(s,{default:()=>l});var d=r.r("A"),n=r.r("R"),i=r.p+"static/media/video-v3-adopt-relay.b453e1dbcf.mp4";function c(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"会话接入adopt",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话接入adopt",children:"#"}),"会话接入（Adopt）"]}),`
`,(0,d.jsxs)(s.p,{children:["电脑上的 CLI 正跑到一半，人要走了？在飞书里发一条 ",(0,d.jsx)(s.code,{children:"/adopt"}),"，就能把这个",(0,d.jsx)(s.strong,{children:"已经在跑"}),"的 CLI 接进当前话题：手机上看进度、接着发消息，回到电脑前一切照旧。"]}),`
`,(0,d.jsxs)(s.p,{children:["支持接入的终端：",(0,d.jsx)(s.strong,{children:"tmux、Zellij、Herdr、Orca（实验性）"}),"。同一张卡片里还能挑本 Bot 同类 CLI 的",(0,d.jsx)(s.strong,{children:"历史会话"}),"，恢复到当前话题继续聊。"]}),`
`,(0,d.jsx)("video",{src:i,controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}}),`
`,(0,d.jsxs)(s.h2,{id:"快速上手",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快速上手",children:"#"}),"快速上手"]}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsx)(s.li,{children:"在本机 tmux / Zellij / Herdr 里正常启动 CLI（比如 Claude Code）。"}),`
`,(0,d.jsxs)(s.li,{children:["在飞书里对",(0,d.jsx)(s.strong,{children:"绑定同一种 CLI 的 Bot"})," 发 ",(0,d.jsx)(s.code,{children:"/adopt"}),"。"]}),`
`,(0,d.jsx)(s.li,{children:"弹出「📡 选择要接入的 CLI 会话」卡片：点一条会话选中，再点下方的确认按钮。"}),`
`,(0,d.jsx)(s.li,{children:"收到「📡 已接入 …」后，在话题里发的消息就会直接输入到那个终端；终端里的输出和回答也会同步回飞书。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"不想弹卡片，也可以直接指定目标："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,d.jsxs)(s.code,{children:[(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:"/adopt                 # 扫描并弹出选择卡片"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:"/adopt 0:2.0           # 直接接入 tmux pane（session:window.pane）"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:"/adopt mysess:3        # 直接接入 Zellij pane（session:paneId，也可写成 session/paneId）"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:"/adopt <Herdr pane ID> # 直接接入 Herdr pane"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:"/adopt orca:term_xxx   # 直接接入 Orca 终端（实验性）"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:"/adopt <会话 ID>        # 直接恢复一条历史会话（CLI 自己的会话 ID）"})})]})})}),`
`,(0,d.jsxs)(s.h2,{id:"选择卡片里有什么",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择卡片里有什么",children:"#"}),"选择卡片里有什么"]}),`
`,(0,d.jsx)(s.p,{children:"卡片把两类候选放在一起，支持搜索（标题 / 项目 / 路径）和翻页："}),`
`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"来源"}),(0,d.jsx)(s.th,{children:"是什么"}),(0,d.jsx)(s.th,{children:"确认按钮"}),(0,d.jsx)(s.th,{children:"结果"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"🟢 运行中"}),(0,d.jsxs)(s.td,{children:["tmux / Zellij / Herdr / Orca 里",(0,d.jsx)(s.strong,{children:"正在跑"}),"的本机 CLI"]}),(0,d.jsx)(s.td,{children:"确认接管到本话题"}),(0,d.jsx)(s.td,{children:"桥接到原终端，原进程照常运行"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"🕘 历史"}),(0,d.jsx)(s.td,{children:"本 Bot 同类 CLI 存在磁盘上、可以 resume 的会话"}),(0,d.jsx)(s.td,{children:"确认恢复到本话题"}),(0,d.jsxs)(s.td,{children:["Botmux 用 ",(0,d.jsx)(s.code,{children:"--resume"})," 重新拉起 CLI，变成普通 Botmux 会话"]})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"每条候选会显示 CLI、路径、已运行时长（或最近活动时间）和「位置」。tmux、Zellij、Herdr 的标题是工作区或标签页名，「位置」里是 session / pane 标识；Orca 的标题直接用终端或 CLI 会话标题。"}),`
`,(0,d.jsx)(s.p,{children:"几条筛选规则："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"只列本 Bot 绑定的 CLI"}),"：Pi Bot 不会列出 Codex 或 TRAE 的 pane，避免接入后 Bot 背后的 CLI 被悄悄换掉。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"不列 Botmux 自己的会话"}),"：",(0,d.jsx)(s.code,{children:"bmx-*"})," 开头的常驻会话、Botmux 已经管理（不管是否已关闭）的会话都不会出现。自己关掉的 Botmux 会话请用会话卡片上的「恢复会话」。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"运行中的不会重复出现在历史里"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"历史最多列最近 20 条"}),"。要恢复更早的 Codex 终端会话，发送 ",(0,d.jsx)(s.code,{children:"/adopt <完整会话 ID>"}),"。Botmux 会在当前机器人的 Codex 历史目录里查找。卡片上选过的会话即使被新记录挤出列表，仍可点击确认恢复。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"卡片只有发起人能点"}),"。别人想用，自己发一条 ",(0,d.jsx)(s.code,{children:"/adopt"}),"。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"支持「历史」的 CLI：Claude Code、Codex、TRAE CLI、Grok、OpenCode / OpenCode 2、Antigravity、Genius。其它 CLI 的卡片只显示运行中的会话。"}),`
`,(0,d.jsxs)(s.h2,{id:"接入后是桥接不是接管",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接入后是桥接不是接管",children:"#"}),"接入后：是「桥接」，不是接管"]}),`
`,(0,d.jsxs)(s.p,{children:["接入运行中的会话时，Botmux 只在旁边看、往目标终端定向输入，",(0,d.jsx)(s.strong,{children:"不改原终端的焦点、布局和尺寸"}),"。"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"两边同步"}),"：飞书里发的消息直接输进终端；终端里的输出实时显示在流式卡片上。接入时会先补一张「📜 /adopt 前最后一轮」，让你知道接手前聊到哪了；你在电脑终端里直接打的对话，也会以「🖥️ 终端本地对话」同步到飞书。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"随时断开"}),"：点流式卡片上的「⏏ 断开」，或发 ",(0,d.jsx)(s.code,{children:"/detach"}),"（同义 ",(0,d.jsx)(s.code,{children:"/disconnect"}),"；在接入的话题里发 ",(0,d.jsx)(s.code,{children:"/close"})," 效果也一样）。Botmux 只撤掉自己这一侧，",(0,d.jsx)(s.strong,{children:"不会结束你的 CLI"}),"，原进程继续在本地跑。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"一个话题只接一个"}),"：话题已经接入了某个会话时再发 ",(0,d.jsx)(s.code,{children:"/adopt"}),"，会提示先断开再切换。"]}),`
`]}),`
`,(0,d.jsxs)(s.blockquote,{children:[`
`,(0,d.jsx)(s.p,{children:"卡片上旧的「🔄 接管」按钮已停用：新卡片不再显示，历史卡片上点了也没有效果。当前 adopt 只有「共享桥接」这一种形态。"}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"查看当前-bot-的连接",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看当前-bot-的连接",children:"#"}),"查看当前 Bot 的连接"]}),`
`,(0,d.jsxs)(s.p,{children:["Bot 所有者可以在与该 Bot 的",(0,d.jsx)(s.strong,{children:"私聊"}),"中发送 ",(0,d.jsx)(s.code,{children:"/connections"}),"，无需先接入会话。列表涵盖该 Bot 在各个聊天和话题中的终端桥接和 Codex App 共享连接，包括休眠中的连接。Bot 检测到话题有已启用的定时任务时，会在列表中标记该话题。"]}),`
`,(0,d.jsx)(s.p,{children:"每次查询都用当前根消息定位话题。解析失败时只提供「打开聊天」，不会使用迁移前缓存的话题 ID。读取调度数据失败时，连接列表仍可查看，每张卡片会提示「定时任务状态未知」。此时即使没有时钟标记，也请先核实任务再断开。"}),`
`,(0,d.jsxs)(s.p,{children:["点击「打开话题」只会跳转。已恢复的连接（包括正常休眠的连接）可以在原聊天或话题发送 ",(0,d.jsx)(s.code,{children:"/detach"})," 断开。断开可能影响依赖该连接的定时任务。仅有存储记录、尚未恢复的连接标为「未恢复，暂不可断开」，仅供查看。"]}),`
`,(0,d.jsxs)(s.p,{children:["多副本 ",(0,d.jsx)(s.code,{children:"primary"})," 模式暂不支持 ",(0,d.jsx)(s.code,{children:"/connections"}),"，不会返回单个副本的局部列表。"]}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.img,{src:"/img/adopt-connections.png",alt:"共享连接列表中标出了有定时任务的话题"})}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.img,{src:"/img/adopt-connections-unknown.png",alt:"定时任务状态未知时仍可查看共享连接"})}),`
`,(0,d.jsxs)(s.h2,{id:"恢复历史会话",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恢复历史会话",children:"#"}),"恢复历史会话"]}),`
`,(0,d.jsxs)(s.p,{children:["在卡片里选「🕘 历史」，或者 ",(0,d.jsx)(s.code,{children:"/adopt <会话 ID>"}),"，Botmux 会在原工作目录用 ",(0,d.jsx)(s.code,{children:"--resume"})," 重新启动 CLI，回到那段对话。和桥接不同，",(0,d.jsx)(s.strong,{children:"这时 CLI 由 Botmux 启动和管理"}),"，跟平时新开的会话一样（可以重启、关闭会结束进程）。"]}),`
`,(0,d.jsx)(s.p,{children:"如果填的 ID 是一条 Botmux 自己的会话："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["属于",(0,d.jsx)(s.strong,{children:"当前话题"})," → 直接恢复它。"]}),`
`,(0,d.jsxs)(s.li,{children:["属于",(0,d.jsx)(s.strong,{children:"别的话题"})," → 不会搬过来，提示你去原话题点「恢复会话」，或在本机运行 ",(0,d.jsx)(s.code,{children:"botmux resume <id>"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"codex-用户注意",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-用户注意",children:"#"}),"Codex 用户注意"]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsxs)(s.strong,{children:["显式指定 Codex 的 ",(0,d.jsx)(s.code,{children:"/adopt"})," 历史目录。"]})," 飞书 Codex CLI Bot 可在 Dashboard 的「模型与目录 → 大脑与模型 → 高级与兼容设置」填写「/adopt 历史目录」（",(0,d.jsx)(s.code,{children:"codexAdoptHistoryDir"}),"）。填包含 ",(0,d.jsx)(s.code,{children:"sessions"})," 的 Codex 主目录，不要填 ",(0,d.jsx)(s.code,{children:"sessions"})," 本身。留空或清空时沿用原有的启动身份解析：按当前话题实际生效的启动目录发现历史；没有可用启动目录时沿用既有 CLI 默认位置。"]}),`
`,(0,d.jsxs)(s.p,{children:["填写后，这个目录会成为该 Bot 的 ",(0,d.jsx)(s.code,{children:"/adopt"})," 历史发现来源，但不会改变运行中的终端、模型、账号或话题启动配置。手动指定历史目录时，只有当前话题的实际 Codex 启动目录与它一致才允许恢复；不一致会提示并拒绝，不会自动切换账号或启动环境。如果在选择期间改过配置或目录，请重新发送 ",(0,d.jsx)(s.code,{children:"/adopt"}),"。"]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.strong,{children:"输入框里有草稿时不会写入。"})," 接入的 Codex 终端里如果有还没提交的本地草稿，Botmux 会保留草稿、不把飞书消息拼上去，并提示你先在终端提交或清空，再重发。Orca 终端同理；Orca 连不上、无法确认输入框是否为空时，也会先停下。"]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.strong,{children:"Codex 用共享后台时"}),"，Botmux 仍然往原 tmux pane 输入。建议在 Codex 的 ",(0,d.jsx)(s.code,{children:"/statusline"})," 里打开 ",(0,d.jsx)(s.code,{children:"thread-id"}),"（旧名 ",(0,d.jsx)(s.code,{children:"session-id"}),"）并保证完整 ID 可见，Botmux 能借此确认消息落在哪条会话上，也能跟上你在终端里 ",(0,d.jsx)(s.code,{children:"/new"}),"、",(0,d.jsx)(s.code,{children:"/resume"})," 切换会话。"]}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.strong,{children:"Codex App 对话。"})," 如果 Bot 的 CLI 是 ",(0,d.jsx)(s.code,{children:"codex-app"}),"，",(0,d.jsx)(s.code,{children:"/adopt"})," 会改为列出 Codex App 的已有对话（「📱 选择要继续的 Codex App 对话」），选中后在话题里继续这条 thread；也可以 ",(0,d.jsx)(s.code,{children:"/adopt <threadId>"}),"（写 ID 前缀也行）。"]}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.strong,{children:"按项目和对话名选择"})}),`
`,(0,d.jsxs)(s.p,{children:["在飞书发送 ",(0,d.jsx)(s.code,{children:"/adopt 项目名 对话名"}),"。项目名含空格时使用双引号，对话名可以包含空格。"]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,d.jsxs)(s.code,{children:[(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:"/adopt demo 搜索"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{children:'/adopt "mobile team" Checkout review'})})]})})}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.img,{src:"/img/codex-adopt-by-project.png",alt:"在 demo 项目中查找“搜索”时的卡片与两个候选项"})}),`
`,(0,d.jsxs)(s.p,{children:["项目名对应开发机上的完整工作目录。在 ",(0,d.jsx)(s.code,{children:"~/.botmux/codex-projects.json"})," 中维护映射，修改后下次查询生效。新建项目、重命名或移动目录后需要同步这份文件。"]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,d.jsxs)(s.code,{children:[(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"name"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "demo"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "path"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/absolute/path/to/demo"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"name"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mobile team"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "path"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/absolute/path/to/mobile"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,d.jsx)(s.p,{children:"项目名必须唯一。只查该目录下未归档的 Codex 对话，按对话标题匹配，忽略大小写。完整标题优先，找不到时再按连续文字匹配。匹配唯一时直接接入，重名时用下拉卡片选择，超过 50 个候选时需补充标题。卡片仅供发起人使用，重启后请重新查询。群内的其他成员可能看到候选标题和接入后的新对话，建议先用私聊。"}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.strong,{children:"共享接入开发机上的 Codex App（实验性）。"})," 想让飞书和桌面 Codex App 同时连着开发机上",(0,d.jsx)(s.strong,{children:"同一个"})," App Server、同一条 thread，可以给 ",(0,d.jsx)(s.code,{children:"cliId"})," 为 ",(0,d.jsx)(s.code,{children:"codex"})," 或 ",(0,d.jsx)(s.code,{children:"codex-app"})," 的 Bot 配上："]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,d.jsxs)(s.code,{children:[(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "existingAppServer"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"endpoint"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "unix:///绝对路径/app-server.sock"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.code,{children:"endpoint"})," 只接受本机地址：",(0,d.jsx)(s.code,{children:"unix://"})," 绝对路径的 socket，或 ",(0,d.jsx)(s.code,{children:"ws://127.0.0.1:<端口>"}),"。之后 ",(0,d.jsx)(s.code,{children:"/adopt"})," 选一条对话即可共享接入。Botmux 不会新建或停掉 App Server；",(0,d.jsx)(s.code,{children:"/detach"})," 只断开飞书这一侧，App Server 和 Codex App 会话继续运行。请避免两边同时提交不同任务。远程终端第一次出现 “Hooks need review” 时，在 Web Terminal 里选 “Continue without trusting”，Botmux 不会替你信任全部 Hook。这个模式不能和 ",(0,d.jsx)(s.code,{children:"codexBrowser"}),"、",(0,d.jsx)(s.code,{children:"codexRpcInput"}),"、",(0,d.jsx)(s.code,{children:"wrapperCli"})," 一起用。"]}),`
`,(0,d.jsxs)(s.h2,{id:"orca实验性",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#orca实验性",children:"#"}),"Orca（实验性）"]}),`
`,(0,d.jsx)(s.p,{children:"Orca 支持两种模式："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"server 模式"}),"：Linux 上常驻的 orcad，CLI 在 ",(0,d.jsx)(s.code,{children:"~/.orca/cli/bin/orca"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"SSH relay 模式"}),"：Botmux 和 SSH 终端在",(0,d.jsx)(s.strong,{children:"同一台"})," Linux 主机时，会直连本机持有原 PTY 的 relay，这条路不依赖桌面客户端——合上 Mac 后也能新发 ",(0,d.jsx)(s.code,{children:"/adopt"})," 接回原会话。",(0,d.jsx)(s.strong,{children:"跨主机"}),"的 relay 仍走桌面端，需要桌面保持在线。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"注意事项："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"接入前会核对终端身份（handle、PTY incarnation、工作区、本机进程归属）。拿不到稳定身份的终端不会列出，也不会被恢复，避免终端 handle 被复用后写进别的终端。旧版 relay 没有 incarnation 信息时不开放直连。"}),`
`,(0,d.jsxs)(s.li,{children:["以前通过桌面 relay 接入的会话，要重新 ",(0,d.jsx)(s.code,{children:"/adopt"})," 一次才会走本机直连。"]}),`
`,(0,d.jsx)(s.li,{children:"Web Terminal 里看到的是文本画面：能看能输入，但不保留原终端的颜色、精确光标和鼠标模式。桌面断开后画面从保留的输出重建，如果正好从一次重绘中间开始，画面可能不完整。"}),`
`,(0,d.jsx)(s.li,{children:"Orca/relay 版本、终端重绘方式和各 CLI 的记录格式都会影响兼容性。升级后如果发现列不出会话、画面或回复异常，请重新接入，并附上版本信息反馈。"}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"各-cli-的回复效果",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#各-cli-的回复效果",children:"#"}),"各 CLI 的回复效果"]}),`
`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"CLI"}),(0,d.jsx)(s.th,{children:"能用什么"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"Claude Code、Codex、TRAE"}),(0,d.jsx)(s.td,{children:"终端输入输出 + 正式回复 + 从对话记录重建的可滚动历史"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"Antigravity（agy）"}),(0,d.jsx)(s.td,{children:"终端输入输出 + 飞书发起回合的正式回复（需能从进程确认对话记录归属）"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"MTR、Hermes 及其它未验证 CLI"}),(0,d.jsx)(s.td,{children:"只保证基础终端接入：实时画面、飞书输入、Web Terminal 可用；不保证正式回复和可滚动历史"})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"最后一行不是终端读写的问题，而是 Botmux 没法可靠证明「哪份对话记录属于这个终端」：MTR 在同一目录有多个会话时会分不清，外部启动的 Hermes 没有 Botmux 的会话标记。Botmux 不会按「同目录最近一条」去猜，否则可能把另一个终端的对话发到飞书。"}),`
`,(0,d.jsxs)(s.h2,{id:"限制",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,d.jsxs)(s.p,{children:["接入的进程跑在",(0,d.jsx)(s.strong,{children:"你的机器上"}),"，生命周期不归 Botmux 管，所以有这些边界："]}),`
`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"操作"}),(0,d.jsx)(s.th,{children:"结果"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"/relay"})," 接力到别的群"]}),(0,d.jsx)(s.td,{children:"不支持。要换群继续，开新会话再做交接"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"fork、重启、resume 接入的会话"}),(0,d.jsx)(s.td,{children:"不支持，Botmux 不会动你的 tmux pane 或 CLI 进程"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"CLI 自己退出"}),(0,d.jsx)(s.td,{children:"会话随之结束（提示「⏏ /adopt的 CLI 会话已断开」），不会自动重开"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["开了文件沙盒的 Bot 发 ",(0,d.jsx)(s.code,{children:"/adopt"})]}),(0,d.jsx)(s.td,{children:"被拒绝。沙盒只能在启动时套上，套不到已在跑的进程；直接发消息会以沙盒方式新开一个会话"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"话题正在等你选仓库"}),(0,d.jsxs)(s.td,{children:["先点卡片上的「关闭会话」，再重新 ",(0,d.jsx)(s.code,{children:"/adopt"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["群里有 adopt 会话时 ",(0,d.jsx)(s.code,{children:"/dismiss"})]}),(0,d.jsxs)(s.td,{children:["不解散群。先在对应话题 ",(0,d.jsx)(s.code,{children:"/detach"}),"，再 ",(0,d.jsx)(s.code,{children:"/dismiss"})]})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"daemon 重启后，Botmux 会先确认被接入的 CLI 还在不在："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"确认已经退出 → 关闭这个会话。"}),`
`,(0,d.jsx)(s.li,{children:"还在 → 自动重新接上，不额外发恢复卡片。"}),`
`,(0,d.jsxs)(s.li,{children:["一时判断不了（比如探测临时失败）→ 会话不关，但先挂起不接；等",(0,d.jsx)(s.strong,{children:"下一次 daemon 重启"}),"时再验证，不会在你发下一条消息时自动重试。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"典型用法",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#典型用法",children:"#"}),"典型用法"]}),`
`,(0,d.jsxs)(s.p,{children:["公司电脑的 tmux 里跑着 Claude Code，写到一半要走：手机飞书发 ",(0,d.jsx)(s.code,{children:"/adopt"})," → 选会话 → 确认，马上同步。路上用手机继续盯和发；回到电脑前点「⏏ 断开」，终端里接着用。这不是远程控制，而是同一个会话在多个设备上共享。"]}),`
`,(0,d.jsxs)(s.p,{children:["相关页面：",(0,d.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"}),"、",(0,d.jsx)(s.a,{href:"/relay.html",children:"接力 Relay"}),"、",(0,d.jsx)(s.a,{href:"/sandbox.html",children:"文件沙盒"}),"、",(0,d.jsx)(s.a,{href:"/tmux.html",children:"tmux"}),"。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(c,{...e})}):c(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fadopt.mdx"]={toc:[{id:"快速上手",text:"快速上手",depth:2},{id:"选择卡片里有什么",text:"选择卡片里有什么",depth:2},{id:"接入后是桥接不是接管",text:"接入后：是「桥接」，不是接管",depth:2},{id:"查看当前-bot-的连接",text:"查看当前 Bot 的连接",depth:2},{id:"恢复历史会话",text:"恢复历史会话",depth:2},{id:"codex-用户注意",text:"Codex 用户注意",depth:2},{id:"orca实验性",text:"Orca（实验性）",depth:2},{id:"各-cli-的回复效果",text:"各 CLI 的回复效果",depth:2},{id:"限制",text:"限制",depth:2},{id:"典型用法",text:"典型用法",depth:2}],title:"会话接入（Adopt）",headingTitle:"会话接入（Adopt）",frontmatter:{}}}}]);