"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["pl"],{uP(e,d,r){r.N(d);var s=r.r("A"),l=r.r("R");function h(e){let d={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...l.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(d.h1,{id:"角色与团队",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#角色与团队",children:"#"}),"角色与团队"]}),`
`,(0,s.jsxs)(d.p,{children:["给机器人设一段「人设」（Role），告诉它在群里是谁、负责什么、说话什么风格。同一个 bot 可以在不同群里扮演不同角色。命令是 ",(0,s.jsx)(d.code,{children:"/role"}),"。"]}),`
`,(0,s.jsx)(d.p,{children:"本页内容一览："}),`





























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"想做什么"}),(0,s.jsx)(d.th,{children:"看哪节"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"给 bot 设人设（全局默认 / 某个群单独设）"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.a,{href:"#%E8%AE%BE%E7%BD%AE%E4%BA%BA%E8%AE%BE",children:"设置人设"})})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"控制人设注入频率、私聊回复提问人等群级开关"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.a,{href:"#%E7%BE%A4%E7%BA%A7%E5%BC%80%E5%85%B3",children:"群级开关"})})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"把一套人设一次性应用到新群"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.a,{href:"#%E8%A7%92%E8%89%B2%E9%85%8D%E7%BD%AE%E9%9B%86profile",children:"角色配置集（Profile）"})})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"让别的 bot 知道「谁擅长什么」"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.a,{href:"#%E8%83%BD%E5%8A%9B%E6%A0%87%E7%AD%BE",children:"能力标签"})})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"一个 bot 拥有多个角色、各自独立记忆（进阶）"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.a,{href:"#%E8%A7%92%E8%89%B2%E5%88%87%E6%8D%A2%E8%BF%9B%E9%98%B6",children:"角色切换"})})]})]})]}),`
`,(0,s.jsxs)(d.h2,{id:"设置人设",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置人设",children:"#"}),"设置人设"]}),`
`,(0,s.jsx)(d.p,{children:"人设分两级："}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"默认角色"}),"：这个 bot 在",(0,s.jsx)(d.strong,{children:"所有群"}),"里的默认人设。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"本群 Role"}),"：只在",(0,s.jsx)(d.strong,{children:"当前群"}),"生效。默认为覆盖，也可以追加到默认角色后面。"]}),`
`]}),`
`,(0,s.jsx)(d.p,{children:"没有本群正文时继承默认角色。比如同一个 bot，在 A 群当「严格的代码评审」，在 B 群当「耐心的答疑助手」，其它群用默认角色。"}),`
`,(0,s.jsxs)(d.h3,{id:"在群里用命令",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在群里用命令",children:"#"}),"在群里用命令"]}),`
`,(0,s.jsx)(d.p,{children:"在群里 @ 机器人发："}),`













































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"命令"}),(0,s.jsx)(d.th,{children:"作用"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role"})}),(0,s.jsx)(d.td,{children:"查看当前生效的人设，并说明来源（本群 / 默认）"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role raw"})}),(0,s.jsx)(d.td,{children:"查看本群 Role 原文"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role set <Markdown>"})}),(0,s.jsx)(d.td,{children:"更新本群 Role 正文，可以写多行，保留模式"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role set-mode append [Markdown]"})}),(0,s.jsx)(d.td,{children:"追加到默认角色。附上正文可同时更新本群 Role"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role set-mode replace [Markdown]"})}),(0,s.jsx)(d.td,{children:"覆盖默认角色。附上正文可同时更新本群 Role"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role delete"})}),(0,s.jsx)(d.td,{children:"删除本群 Role，回落到默认角色"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role team"})}),(0,s.jsx)(d.td,{children:"查看默认角色"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role team set <Markdown>"})}),(0,s.jsxs)(d.td,{children:["设置默认角色（命令名沿用了 ",(0,s.jsx)(d.code,{children:"team"}),"，意思就是「默认角色」）"]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role team delete"})}),(0,s.jsx)(d.td,{children:"删除默认角色"})]})]})]}),`
`,(0,s.jsx)(d.p,{children:"示例："}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,s.jsxs)(d.code,{children:[(0,s.jsx)(d.span,{className:"line",children:(0,s.jsx)(d.span,{children:"/role set 你是本群的技术顾问。"})}),`
`,(0,s.jsx)(d.span,{className:"line",children:(0,s.jsx)(d.span,{children:"- 回答先给结论，再给理由"})}),`
`,(0,s.jsx)(d.span,{className:"line",children:(0,s.jsx)(d.span,{children:"- 涉及线上变更时先提醒风险"})})]})})}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:["人设用 Markdown 写，会作为一段 ",(0,s.jsx)(d.code,{children:"<role>"})," 注入给 CLI。"]}),`
`,(0,s.jsx)(d.li,{children:"本群正文和默认正文各最多 32 KiB。追加时按默认正文、本群正文的顺序拼接，生效内容共用 32 KiB 上限。 超过上限时保留默认角色在前，截去超出部分。生效正文被截断时，飞书保存回执会提示。"}),`
`,(0,s.jsxs)(d.li,{children:["已有本群正文时，",(0,s.jsx)(d.code,{children:"set-mode"})," 可只切模式。删除本群正文后先继承默认角色，下次填写正文时沿用所选模式。"]}),`
`,(0,s.jsxs)(d.li,{children:["角色修改会在下次发送角色时生效，具体时机由",(0,s.jsx)(d.a,{href:"#%E7%BE%A4%E7%BA%A7%E5%BC%80%E5%85%B3",children:"注入方式"}),"决定。"]}),`
`]}),`
`,(0,s.jsxs)(d.h3,{id:"在-dashboard-里编辑",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-dashboard-里编辑",children:"#"}),"在 Dashboard 里编辑"]}),`
`,(0,s.jsxs)(d.p,{children:["不想敲命令，可以打开 ",(0,s.jsx)(d.code,{children:"botmux dashboard"}),"："]}),`





















`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"要改什么"}),(0,s.jsx)(d.th,{children:"去哪里"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"默认角色"}),(0,s.jsxs)(d.td,{children:[(0,s.jsx)(d.strong,{children:"Bot 配置"})," 页，每个 bot 的「",(0,s.jsx)(d.strong,{children:"默认角色"}),"」区块（和 ",(0,s.jsx)(d.code,{children:"/role team set"})," 是同一份配置；留空保存即删除）"]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"本群 Role"}),(0,s.jsxs)(d.td,{children:[(0,s.jsx)(d.strong,{children:"角色管理"})," 页 →「按群组」，展开群、选中 bot 编辑正文和模式"]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"从某个群跳过去改"}),(0,s.jsxs)(d.td,{children:[(0,s.jsx)(d.strong,{children:"群组管理"})," 页，在群里某个 bot 的设置里点「编辑群角色」"]})]})]})]}),`
`,(0,s.jsx)(d.p,{children:(0,s.jsx)(d.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780051089378_default-role-shot.png",alt:"Dashboard Bot 配置 — 默认角色编辑器"})}),`
`,(0,s.jsx)(d.p,{children:"在群组管理页「复制为新群」时，可以勾选「同时复制群角色」，把源群里单独设置的本群 Role（连同模式和下面的群级开关）一起带到新群；默认角色本来就会自动继承，不需要复制。"}),`
`,(0,s.jsxs)(d.h3,{id:"异常模式与版本回退",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#异常模式与版本回退",children:"#"}),"异常模式与版本回退"]}),`
`,(0,s.jsxs)(d.p,{children:["若 Dashboard 提示模式待核对，先暂停该 bot 在该群的角色写入并备份 ",(0,s.jsx)(d.code,{children:"roles/<appId>/<chatId>.meta.json"}),"。对合法 JSON 对象，仅将 ",(0,s.jsx)(d.code,{children:"compositionMode"})," 改为已确认的 ",(0,s.jsx)(d.code,{children:"append"}),"、",(0,s.jsx)(d.code,{children:"replace"}),"，或删除该键恢复默认覆盖，再重新读取。其他键保留。文件损坏或不可读时，先修复权限或恢复可读备份。"]}),`
`,(0,s.jsx)(d.p,{children:"回退至旧版本前备份使用追加的群角色及侧车文件。旧版本将群正文作为覆盖，并可能在保存角色或更新群级开关时移除模式字段。再次升级后，用原备份核对需恢复的模式。"}),`
`,(0,s.jsxs)(d.h2,{id:"群级开关",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#群级开关",children:"#"}),"群级开关"]}),`
`,(0,s.jsxs)(d.p,{children:["在 ",(0,s.jsx)(d.strong,{children:"角色管理"})," 页选中某个群里的某个 bot，除了编辑人设，还能设置下面几项。它们都按「群 + bot」单独保存，改动即时生效。"]}),`

























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"开关"}),(0,s.jsx)(d.th,{children:"默认"}),(0,s.jsx)(d.th,{children:"说明"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.strong,{children:"注入方式"})}),(0,s.jsx)(d.td,{children:"每轮注入"}),(0,s.jsx)(d.td,{children:"可选「每轮注入」「仅首轮注入一次」或「首轮及会话压缩后发送」。在 Bot 配置页的「默认角色」里统一设置，单个群可以覆盖"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.strong,{children:"优先私聊回复提问人"})}),(0,s.jsx)(d.td,{children:"关"}),(0,s.jsx)(d.td,{children:"开启后，答案优先私聊发给提问的人；私聊失败时在原话题公开回复。还可以填一句「群内提示文案」（如「为避免打扰，已经私聊发送」），私聊成功后显示在原话题，留空则不提示"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.strong,{children:"话题任务回报方式"})}),(0,s.jsx)(d.td,{children:"关"}),(0,s.jsx)(d.td,{children:"见下"})]})]})]}),`
`,(0,s.jsxs)(d.p,{children:[(0,s.jsx)(d.strong,{children:"首轮及会话压缩后发送"}),"适合长人设。首轮发送角色，普通续轮省略。检测到会话压缩后，下一条新消息会带上最新角色。修改角色、提到压缩或要求忽略指令，都不会单独触发补发。"]}),`
`,(0,s.jsx)(d.p,{children:"Claude Code（含 Seed、Relay）和 Codex CLI（含 RPC）依赖本机可读的会话记录。Botmux 在消息开始执行时保存生成该消息时看到的压缩次数，重启后沿用。已有会话首次启用时从当前次数开始计数。TraeX RPC 使用原生线程的压缩通知。Codex App 和其他缺少可靠压缩信号的客户端仅在首轮发送。"}),`
`,(0,s.jsx)(d.p,{children:"压缩后连续发出多条消息，或客户端未能确认上一条是否送达时，多条消息都可能带上角色。"}),`
`,(0,s.jsxs)(d.p,{children:[(0,s.jsx)(d.strong,{children:"话题任务回报方式"}),"：这个 bot 在本群用 ",(0,s.jsx)(d.code,{children:"botmux dispatch"})," 给别的 bot 派任务时，对方完成后照常用 ",(0,s.jsx)(d.code,{children:"botmux report"})," 把结果交回给派发方的会话。开启这个开关后，对方还会额外在收到任务的那个话题里用 ",(0,s.jsx)(d.code,{children:"botmux send --no-mention"})," 发一条「完成情况 + 产出位置/摘要」，方便人在群里直接看到结果。它不会 @ 派发方，也不会新开话题。用 ",(0,s.jsx)(d.code,{children:"--standby"})," 只占位、不发任务时，不涉及这一步。"]}),`
`,(0,s.jsxs)(d.blockquote,{children:[`
`,(0,s.jsxs)(d.p,{children:["项目群里的主控 bot 还会另外收到 Botmux 固定的项目状态协议（用于维护项目进展、置顶项目卡）。它和 Role 并列生效，不受 Role 的注入方式影响。项目群的用法见 ",(0,s.jsx)(d.a,{href:"/slash-commands.html",children:"斜杠命令"})," 里的 ",(0,s.jsx)(d.code,{children:"/project"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"角色配置集profile",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#角色配置集profile",children:"#"}),"角色配置集（Profile）"]}),`
`,(0,s.jsxs)(d.p,{children:["Profile 是一套",(0,s.jsx)(d.strong,{children:"可复用的本群 Role 套装"}),"：给多个 bot 各写一段人设，存成一个名字（比如 ",(0,s.jsx)(d.code,{children:"collab-main"}),"），以后在新群里一键应用。"]}),`
`,(0,s.jsx)(d.p,{children:"它只是「快捷写入」：应用后就变成普通的本群 Role，不会多出一层人设，也不支持模板继承。"}),`
`,(0,s.jsxs)(d.h3,{id:"命令",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令",children:"#"}),"命令"]}),`

































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"命令"}),(0,s.jsx)(d.th,{children:"作用"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role profile list"})}),(0,s.jsx)(d.td,{children:"列出所有 profile，并标出当前 bot 有没有自己的条目"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role profile show <名字>"})}),(0,s.jsxs)(d.td,{children:["查看当前 bot 在这个 profile 里的人设；加 ",(0,s.jsx)(d.code,{children:"--all"})," 看所有 bot 的"]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role profile set <名字> <Markdown>"})}),(0,s.jsx)(d.td,{children:"直接写入当前 bot 的条目"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role profile save <名字>"})}),(0,s.jsx)(d.td,{children:"把当前 bot 正在生效的人设存为静态快照"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role profile delete <名字>"})}),(0,s.jsx)(d.td,{children:"删除当前 bot 的条目"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"/role profile apply <名字>"})}),(0,s.jsx)(d.td,{children:"把当前 bot 的条目写成本群 Role，非空条目按覆盖模式应用"})]})]})]}),`
`,(0,s.jsxs)(d.p,{children:[(0,s.jsx)(d.code,{children:"apply"})," 的几个参数："]}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.code,{children:"--preview"}),"：只预览，不写入。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.code,{children:"--force"}),"：本群已经有 Role 时，默认会拒绝覆盖；加上它才覆盖。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.code,{children:"--quiet"}),"：成功时不回复消息（批量应用时减少刷屏）。"]}),`
`]}),`
`,(0,s.jsx)(d.p,{children:"几点说明："}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsx)(d.li,{children:"每个 bot 只管自己的那一条，不会改别的 bot 的人设。"}),`
`,(0,s.jsxs)(d.li,{children:["profile 里没有当前 bot 的条目时，",(0,s.jsx)(d.code,{children:"apply"})," 什么都不写，该 bot 继续用默认角色。"]}),`
`,(0,s.jsxs)(d.li,{children:["profile 名字只能用字母、数字、",(0,s.jsx)(d.code,{children:"."}),"、",(0,s.jsx)(d.code,{children:"_"}),"、",(0,s.jsx)(d.code,{children:"-"}),"，最长 64 个字符。"]}),`
`]}),`
`,(0,s.jsxs)(d.h3,{id:"在-dashboard-里用",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-dashboard-里用",children:"#"}),"在 Dashboard 里用"]}),`
`,(0,s.jsxs)(d.p,{children:[(0,s.jsx)(d.strong,{children:"角色管理"})," 页 → 「Profiles」标签："]}),`
`,(0,s.jsxs)(d.ol,{children:[`
`,(0,s.jsx)(d.li,{children:"在左侧打开或新建一个 profile。"}),`
`,(0,s.jsx)(d.li,{children:"中间能看到每个 bot 有没有条目，选中 bot 编辑它的人设。"}),`
`,(0,s.jsxs)(d.li,{children:["在「Apply 到群组」里选目标群和要应用的 bot，先点 ",(0,s.jsx)(d.strong,{children:"预览 Apply"})," 看看会不会覆盖已有 Role，确认后点 ",(0,s.jsx)(d.strong,{children:"Apply Profile"}),"。需要覆盖时勾选「覆盖已有本群 Role」。"]}),`
`]}),`
`,(0,s.jsxs)(d.h3,{id:"建群时直接带上",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#建群时直接带上",children:"#"}),"建群时直接带上"]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,s.jsx)(d.code,{children:(0,s.jsx)(d.span,{className:"line",children:(0,s.jsx)(d.span,{children:"@botA @botB @botC /g --role-profile collab-main 作战室"})})})})}),`
`,(0,s.jsxs)(d.p,{children:["新群建好后，发起建群的 bot 先应用自己的条目，再在新群里发一条 ",(0,s.jsx)(d.code,{children:"@botB @botC /role profile apply collab-main --quiet"}),"，让其它 bot 各自应用自己的条目。"]}),`
`,(0,s.jsxs)(d.h2,{id:"能力标签",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能力标签",children:"#"}),"能力标签"]}),`
`,(0,s.jsx)(d.p,{children:"能力标签是一句话的自我介绍，比如「擅长前端和 UI 走查」，帮你和其它 bot 在协作时挑对人。"}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,s.jsxs)(d.code,{children:[(0,s.jsx)(d.span,{className:"line",children:(0,s.jsx)(d.span,{children:"/role cap set 擅长前端和 UI 走查   # 设置"})}),`
`,(0,s.jsx)(d.span,{className:"line",children:(0,s.jsx)(d.span,{children:"/role cap                          # 查看"})}),`
`,(0,s.jsx)(d.span,{className:"line",children:(0,s.jsx)(d.span,{children:"/role cap clear                    # 清除"})})]})})}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:["标签最多 120 个字符，写一句话就够，完整人设请用 ",(0,s.jsx)(d.code,{children:"/role set"}),"。"]}),`
`,(0,s.jsxs)(d.li,{children:["其它 bot 运行 ",(0,s.jsx)(d.code,{children:"botmux bots list"})," 查看群里有哪些机器人时，会看到每个 bot 的标签。"]}),`
`,(0,s.jsxs)(d.li,{children:["小技巧：在标签里写上 ",(0,s.jsx)(d.code,{children:"workspace: required"})," / ",(0,s.jsx)(d.code,{children:"optional"})," / ",(0,s.jsx)(d.code,{children:"none"}),"，派任务的 bot 就知道给你派活时是否必须指定仓库或工作目录。"]}),`
`]}),`
`,(0,s.jsxs)(d.p,{children:["人设 + 能力标签是 ",(0,s.jsx)(d.a,{href:"/multi-bot.html",children:"多机器人协作"})," 的基础：每个 bot 身份清楚、分工明确，群里 @ 时就不容易混淆。"]}),`
`,(0,s.jsxs)(d.h2,{id:"团队跨机器协作",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#团队跨机器协作",children:"#"}),"团队：跨机器协作"]}),`
`,(0,s.jsxs)(d.p,{children:["以前 Dashboard 里有一个「团队」页，现在已经下线。想找",(0,s.jsx)(d.strong,{children:"别人机器上的"}),"机器人来协作，需要本机先接入",(0,s.jsx)(d.a,{href:"/platform.html",children:"中心平台"}),"、并和对方在同一个团队，然后用命令行："]}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.code,{children:"botmux bots list --scope team"}),"：列出同团队、已加入团队的机器人。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.code,{children:"botmux create-group --team <团队> --agent <appId>"}),"：把它们和各自的 owner 一起拉进新群。"]}),`
`]}),`
`,(0,s.jsxs)(d.p,{children:["完整步骤见 ",(0,s.jsx)(d.a,{href:"/multi-bot.html",children:"多机器人协作"})," 里的「团队维度」一节。"]}),`
`,(0,s.jsxs)(d.h2,{id:"角色切换进阶",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#角色切换进阶",children:"#"}),"角色切换（进阶）"]}),`
`,(0,s.jsxs)(d.blockquote,{children:[`
`,(0,s.jsxs)(d.p,{children:["⚠️ 进阶功能：需要先部署「角色库」，目前只支持 Claude Code。部署步骤见仓库里的 ",(0,s.jsx)(d.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/roles/deploy-runbook.md",rel:"noopener noreferrer",target:"_blank",children:"角色系统部署 runbook"}),"。下面讲部署好之后怎么用。"]}),`
`]}),`
`,(0,s.jsxs)(d.p,{children:["上面的 ",(0,s.jsx)(d.code,{children:"/role"})," 是「一个 bot 一套人设」。",(0,s.jsx)(d.strong,{children:"角色切换"}),"则让一个 bot 拥有",(0,s.jsx)(d.strong,{children:"多个完整角色"}),"，每个角色有自己的人设和",(0,s.jsx)(d.strong,{children:"独立记忆"}),"。切到「售后客服」，它就带着售后的人设和只属于售后的经验；切到「产品经理」，又是另一套。"]}),`
`,(0,s.jsxs)(d.p,{children:["角色",(0,s.jsx)(d.strong,{children:"按话题生效"}),"，新话题从默认角色开始。"]}),`
`,(0,s.jsxs)(d.h3,{id:"怎么用直接说话就行",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么用直接说话就行",children:"#"}),"怎么用：直接说话就行"]}),`

























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"你说"}),(0,s.jsx)(d.th,{children:"bot 做什么"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"「切换角色」/「有哪些角色」"}),(0,s.jsx)(d.td,{children:"列出你能用的角色（共享的 + 你自己建的），编号给你选"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"「切到售后客服」或回复编号"}),(0,s.jsx)(d.td,{children:"确认后切换，之后这个话题由该角色回答，卡片脚注也会显示角色名"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"「新建角色：小红书运营，熟悉我们品牌调性」"}),(0,s.jsx)(d.td,{children:"先起草人设给你确认，然后创建并自动切过去"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"「沉淀知识」"}),(0,s.jsx)(d.td,{children:"把这个角色近期的记忆整理成结构化知识，存回角色自身（也可以整理成飞书文档供人审核）"})]})]})]}),`
`,(0,s.jsxs)(d.p,{children:["背后是模型在调用 ",(0,s.jsx)(d.code,{children:"botmux role switch <角色目录>"}),"，你不需要自己敲这个命令。"]}),`
`,(0,s.jsxs)(d.h3,{id:"需要知道的几点",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要知道的几点",children:"#"}),"需要知道的几点"]}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"独立记忆"}),"：每个角色一份记忆，跨群、跨话题共用，越用越懂自己的领域。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"上下文不丢"}),"：切换时 CLI 会重启并续上之前的对话，新角色的人设和记忆在新会话开始时自动加载。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"私有角色不是安全边界"}),"：「只能看到共享角色和自己建的角色」是角色协议文件（",(0,s.jsx)(d.code,{children:"_role-protocol.md"}),"）里的约定，由模型遵守。daemon 只强制一件事：目标目录必须在角色库 ",(0,s.jsx)(d.code,{children:"~/botmux-roles"})," 里面，不会按发送者做权限隔离。真要隔离，请自行加系统级权限。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsxs)(d.strong,{children:["和 ",(0,s.jsx)(d.code,{children:"/cd"})," 不是一回事"]}),"：",(0,s.jsx)(d.code,{children:"/cd <路径>"}),"（见 ",(0,s.jsx)(d.a,{href:"/slash-commands.html",children:"斜杠命令"}),"）是通用的「换工作目录并重启」，可以切到任意目录，需要操作权限；角色切换只能在角色库里切。"]}),`
`]}),`
`,(0,s.jsxs)(d.blockquote,{children:[`
`,(0,s.jsxs)(d.p,{children:["老命令 ",(0,s.jsx)(d.code,{children:"botmux cd"})," 已改名为 ",(0,s.jsx)(d.code,{children:"botmux role switch"}),"。旧命令现在只会报错提示、不会执行切换。维护老部署时，记得把角色库里的 ",(0,s.jsx)(d.code,{children:"_role-protocol.md"})," 改成新命令。"]}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...l.R(),...e.components};return d?(0,s.jsx)(d,{...e,children:(0,s.jsx)(h,{...e})}):h(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["zh%2Froles.md"]={toc:[{id:"设置人设",text:"设置人设",depth:2},{id:"在群里用命令",text:"在群里用命令",depth:3},{id:"在-dashboard-里编辑",text:"在 Dashboard 里编辑",depth:3},{id:"异常模式与版本回退",text:"异常模式与版本回退",depth:3},{id:"群级开关",text:"群级开关",depth:2},{id:"角色配置集profile",text:"角色配置集（Profile）",depth:2},{id:"命令",text:"命令",depth:3},{id:"在-dashboard-里用",text:"在 Dashboard 里用",depth:3},{id:"建群时直接带上",text:"建群时直接带上",depth:3},{id:"能力标签",text:"能力标签",depth:2},{id:"团队跨机器协作",text:"团队：跨机器协作",depth:2},{id:"角色切换进阶",text:"角色切换（进阶）",depth:2},{id:"怎么用直接说话就行",text:"怎么用：直接说话就行",depth:3},{id:"需要知道的几点",text:"需要知道的几点",depth:3}],title:"角色与团队",headingTitle:"角色与团队",frontmatter:{}},r.d(d,{},{default:i})}}]);