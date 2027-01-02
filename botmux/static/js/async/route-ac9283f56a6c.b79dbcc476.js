"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["c"],{Kd(e,d,s){s.N(d);var r=s.r("A"),h=s.r("R");function c(e){let d={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(d.h1,{id:"会话与话题模型",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话与话题模型",children:"#"}),"会话与话题模型"]}),`
`,(0,r.jsxs)(d.p,{children:["在 botmux 里，",(0,r.jsx)(d.strong,{children:"一个会话 = 一个正在运行的 AI 编程 CLI 进程（如 Claude Code、Codex）+ 它的上下文"}),"。你发的每条消息都会落进某个会话。"]}),`
`,(0,r.jsx)(d.p,{children:"「为什么每次 @ 都像重新开始」「新群怎么拿不到之前的聊天」这类问题，根子都在「消息落到了哪个会话」。这一页讲清楚这件事，以及怎么新开、复用、找回会话。"}),`
`,(0,r.jsxs)(d.h2,{id:"一眼看懂消息落到哪个会话",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一眼看懂消息落到哪个会话",children:"#"}),"一眼看懂：消息落到哪个会话"]}),`



































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"你在哪儿聊"}),(0,r.jsx)(d.th,{children:"默认怎么分会话"}),(0,r.jsx)(d.th,{children:"想改怎么办"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"话题群"})}),(0,r.jsx)(d.td,{children:"每个话题一个会话，话题之间互不影响"}),(0,r.jsx)(d.td,{children:"不用设置，最推荐"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"普通群"})}),(0,r.jsx)(d.td,{children:"群里顶层 @ 机器人的消息共用一个会话；群里开出来的话题各自一个会话"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/reply-mode"}),"，见下文「普通群」"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"私聊"})}),(0,r.jsx)(d.td,{children:"和机器人的整个私聊是一个连续会话"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/reply-mode"}),"，见下文「私聊」"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsxs)(d.strong,{children:[(0,r.jsx)(d.code,{children:"/g"})," 建的会话群"]})}),(0,r.jsx)(d.td,{children:"整个群一个会话"}),(0,r.jsxs)(d.td,{children:["见 ",(0,r.jsx)(d.a,{href:"/group.html",children:"一键新建会话群"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"Oncall 群"})}),(0,r.jsx)(d.td,{children:"绑定到一个项目目录，群里所有人 @ 就能问"}),(0,r.jsxs)(d.td,{children:["见 ",(0,r.jsx)(d.a,{href:"/oncall.html",children:"Oncall 模式"})]})]})]})]}),`
`,(0,r.jsxs)(d.blockquote,{children:[`
`,(0,r.jsxs)(d.p,{children:["会话是",(0,r.jsx)(d.strong,{children:"按机器人分开的"}),"。同一个话题里 @ 了两个机器人，就是两个各自独立的会话，上下文不共享。"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"话题群",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#话题群",children:"#"}),"话题群"]}),`
`,(0,r.jsx)(d.p,{children:"每发一个新话题，就开一个新会话；在话题里回复，就是在同一个会话里接着聊。不同话题完全隔离，适合同时推进好几件事。"}),`
`,(0,r.jsxs)(d.h2,{id:"普通群",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#普通群",children:"#"}),"普通群"]}),`
`,(0,r.jsxs)(d.p,{children:["普通群里怎么分会话，由「回复模式」决定。每个机器人有一个默认值，单个群可以用 ",(0,r.jsx)(d.code,{children:"/reply-mode"})," 覆盖："]}),`

























`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"模式"}),(0,r.jsx)(d.th,{children:"效果"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"chat-topic"}),"（默认）"]}),(0,r.jsx)(d.td,{children:"顶层 @ 都进同一个会话；群里开出来的话题各自是独立会话"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"chat"})}),(0,r.jsx)(d.td,{children:"整个群一个会话，话题里的消息也并进来"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"new-topic"})}),(0,r.jsx)(d.td,{children:"每次 @ 都新开一个话题和一个新会话"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"topic"}),"（也叫 ",(0,r.jsx)(d.code,{children:"shared"}),"）"]}),(0,r.jsx)(d.td,{children:"回复显示在话题里，但所有话题共用同一个会话"})]})]})]}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["查看当前模式：",(0,r.jsx)(d.code,{children:"/reply-mode"}),"；恢复跟随机器人默认：",(0,r.jsx)(d.code,{children:"/reply-mode inherit"}),"。"]}),`
`,(0,r.jsxs)(d.li,{children:["机器人默认值在 Dashboard「Bot 配置」里改，或写 ",(0,r.jsx)(d.code,{children:"bots.json"})," 的 ",(0,r.jsx)(d.code,{children:"regularGroupReplyMode"}),"（见 ",(0,r.jsx)(d.a,{href:"/bots-json.html",children:"bots.json"}),"）。"]}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"想在普通群里专门开一个话题做事"}),"，用 ",(0,r.jsx)(d.code,{children:"/t"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(d.code,{children:(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"修登录页 bug /t /repo my-app 登录按钮点了没反应，帮我查一下"})})})})}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"/t"})," 前面是话题标题，后面可以跟 ",(0,r.jsx)(d.code,{children:"/repo"}),"（选仓库）、",(0,r.jsx)(d.code,{children:"/model"}),"（选模型）和首轮任务。"]}),`
`,(0,r.jsxs)(d.li,{children:["只发 ",(0,r.jsx)(d.code,{children:"/t"}),"：先把话题建起来。需要选仓库时会弹出选仓卡；不需要时等你在话题里发下一条任务或 ",(0,r.jsx)(d.code,{children:"/repo"}),"，不会空跑一个会话。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"/th"})," 在当前群会话的工作目录里开话题；",(0,r.jsx)(d.code,{children:"/tw"})," 先建一个 worktree 再开话题。"]}),`
`,(0,r.jsxs)(d.li,{children:["完整写法见 ",(0,r.jsx)(d.a,{href:"/slash-commands.html",children:"斜杠命令"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(d.blockquote,{children:[`
`,(0,r.jsxs)(d.p,{children:["关掉「任务执行时显示状态卡片」后，",(0,r.jsx)(d.code,{children:"/t <内容>"})," 仍会先回一条可见消息，让飞书马上展开话题；表情回应只是进度提示。"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"私聊",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#私聊",children:"#"}),"私聊"]}),`
`,(0,r.jsx)(d.p,{children:"默认整个私聊是一个连续会话，聊什么都接着上文。每个人和机器人的私聊各自独立。想换成别的方式："}),`





















`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"效果"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/reply-mode chat"}),"（默认）"]}),(0,r.jsx)(d.td,{children:"整个私聊一个连续会话"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode topic"})}),(0,r.jsx)(d.td,{children:"每条顶层私聊消息开一个独立会话；在某条消息的话题里回复，接着那个会话聊"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode group"})}),(0,r.jsxs)(d.td,{children:["每条顶层私聊消息自动建一个「你 + 机器人」的专属群，会话放在群里，详见 ",(0,r.jsx)(d.a,{href:"/group.html",children:"一键新建会话群"})]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["私聊模式对这个机器人的",(0,r.jsx)(d.strong,{children:"所有私聊"}),"生效，对应 ",(0,r.jsx)(d.code,{children:"bots.json"})," 的 ",(0,r.jsx)(d.code,{children:"p2pMode"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"常用操作新开接着聊找回",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常用操作新开接着聊找回",children:"#"}),"常用操作：新开、接着聊、找回"]}),`

































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"想做什么"}),(0,r.jsx)(d.th,{children:"怎么做"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"接着上次聊"}),(0,r.jsxs)(d.td,{children:["在",(0,r.jsx)(d.strong,{children:"同一个话题"}),"里回复（话题群）；或回到对应的群 / 私聊"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"开一个新会话"}),(0,r.jsxs)(d.td,{children:["话题群里发新话题；普通群用 ",(0,r.jsx)(d.code,{children:"/t"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"带着当前上下文并行做另一件事"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/fork <任务>"}),"，开一个继承完整上下文的分身话题"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"找回本群还开着的话题"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/sessions"}),"，点「回到话题」直接跳过去"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"结束会话"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/close"}),"。之后再发消息会开新会话"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"恢复关掉的会话"}),(0,r.jsxs)(d.td,{children:["点关闭卡上的「▶️ 恢复会话」，或发 ",(0,r.jsx)(d.code,{children:"/resume"})]})]})]})]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.img,{src:"/img/sessions-command-card.png",alt:"/sessions 卡片：列出本群还开着的话题会话"})}),`
`,(0,r.jsxs)(d.h2,{id:"会话的一生",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话的一生",children:"#"}),"会话的一生"]}),`

































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"阶段"}),(0,r.jsx)(d.th,{children:"发生了什么"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"启动中"}),(0,r.jsx)(d.td,{children:"收到第一条消息，机器人正在拉起 CLI"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"工作中"}),(0,r.jsx)(d.td,{children:"CLI 在思考、执行，状态卡实时刷新"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"模型排队中（需开启排队通知）"}),(0,r.jsx)(d.td,{children:"TRAE CLI 明确报告模型容量排队，开始响应后恢复工作中；新话题首轮和收起输出时也支持"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"等待输入"}),(0,r.jsx)(d.td,{children:"这一轮做完了，可以接着发"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"休眠"}),(0,r.jsx)(d.td,{children:"长时间没用或常驻会话太多时，CLI 进程会退出、释放内存。话题还在，下一条消息会自动恢复上下文"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"已关闭"}),(0,r.jsxs)(d.td,{children:["发了 ",(0,r.jsx)(d.code,{children:"/close"})," 或点了关闭按钮。再发消息会开新会话，要接着原来的就恢复它"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["每一轮都会出一张新的状态卡，上一轮的卡停在最后的状态，方便回看。卡片颜色和按钮见 ",(0,r.jsx)(d.a,{href:"/cards.html",children:"实时流式卡片"}),"；休眠的触发条件和 daemon 重启会不会丢上下文，见 ",(0,r.jsx)(d.a,{href:"/faq.html",children:"FAQ"}),"。"]}),`
`,(0,r.jsxs)(d.p,{children:["「设置 → 飞书卡片 → 排队通知」默认关闭，对本机所有 Bot 生效，对应全局配置 ",(0,r.jsx)(d.code,{children:"dashboard.modelQueueNotify"}),"。保存后随状态卡刷新生效；关闭时保留普通执行状态和执行时长。排队提示只使用明确的容量排队证据，等待下一轮输入或长时间没有输出不会单独触发提示。"]}),`
`,(0,r.jsxs)(d.h2,{id:"会话的四个名字",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话的四个名字",children:"#"}),"会话的四个名字"]}),`
`,(0,r.jsx)(d.p,{children:"「改了名，飞书里怎么没变？」因为一个会话同时有四层名字，各管各的："}),`






























`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"名字"}),(0,r.jsx)(d.th,{children:"显示在哪儿"}),(0,r.jsx)(d.th,{children:"怎么改"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"飞书群名"})}),(0,r.jsx)(d.td,{children:"群本身的名字，群里所有人都看得到"}),(0,r.jsxs)(d.td,{children:["在会话里让 agent 执行 ",(0,r.jsx)(d.code,{children:'botmux chat rename "新群名"'}),"。改的是",(0,r.jsx)(d.strong,{children:"整个群"}),"，话题群里所有话题都会看到"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"飞书话题名"})}),(0,r.jsx)(d.td,{children:"飞书话题列表"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.strong,{children:"改不了"}),"。飞书没有提供改话题标题的接口，话题列表总是显示话题的第一条消息。所以想要好看的标题，就在 ",(0,r.jsx)(d.code,{children:"/t"})," 前面写好"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"botmux 会话标题"})}),(0,r.jsxs)(d.td,{children:["Dashboard、",(0,r.jsx)(d.code,{children:"/sessions"})," 列表"]}),(0,r.jsxs)(d.td,{children:["在群里发 ",(0,r.jsx)(d.code,{children:"/rename <标题>"}),"；或让 agent 在会话里执行 ",(0,r.jsx)(d.code,{children:'botmux session rename "<标题>"'}),"。最长 200 字"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"CLI 自己的会话名"})}),(0,r.jsx)(d.td,{children:"Claude Code、Codex 等 CLI 的 resume 列表"}),(0,r.jsx)(d.td,{children:"改 botmux 标题时会顺手同步；CLI 不在线或不支持时就不同步，不影响 botmux 标题"})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["关于 ",(0,r.jsx)(d.code,{children:"botmux session rename"}),"："]}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsx)(d.li,{children:"只能在会话里用，自动识别当前会话，不接受指定其他会话的参数，所以改不了别人的会话。"}),`
`,(0,r.jsxs)(d.li,{children:["标题建议写成「类型｜具体事项」，比如 ",(0,r.jsx)(d.code,{children:"排障｜支付链路超时"}),"。"]}),`
`,(0,r.jsx)(d.li,{children:"它只改 botmux 标题，不改飞书群名。"}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:["agent 因为任务阶段变化主动改群名时，会加 ",(0,r.jsx)(d.code,{children:"--proactive"}),"，10 分钟内不会反复改。"]}),`
`,(0,r.jsxs)(d.h2,{id:"谁能做什么权限三层",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#谁能做什么权限三层",children:"#"}),"谁能做什么（权限三层）"]}),`

























`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"层级"}),(0,r.jsx)(d.th,{children:"能做什么"}),(0,r.jsx)(d.th,{children:"谁有"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"对话权"})}),(0,r.jsx)(d.td,{children:"提问、让它查日志、读代码"}),(0,r.jsxs)(d.td,{children:["管理员（",(0,r.jsx)(d.code,{children:"allowedUsers"}),"）、白名单群里的所有人（",(0,r.jsx)(d.code,{children:"allowedChatGroups"}),"）、被授权的访客（",(0,r.jsx)(d.code,{children:"/grant"}),"）、Oncall 群成员等；",(0,r.jsx)(d.code,{children:"blockedUsers"})," 里的人一律不行"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"操作权"})}),(0,r.jsxs)(d.td,{children:["botmux 的斜杠命令（如 ",(0,r.jsx)(d.code,{children:"/cd"}),"、",(0,r.jsx)(d.code,{children:"/restart"}),"、",(0,r.jsx)(d.code,{children:"/close"}),"、",(0,r.jsx)(d.code,{children:"/rename"}),"、",(0,r.jsx)(d.code,{children:"/card"}),"）和卡片按钮"]}),(0,r.jsxs)(d.td,{children:["管理员（",(0,r.jsx)(d.code,{children:"allowedUsers"}),"）。没配任何白名单时人人都有。按话题划分的会话（含私聊）的发起人另可关闭自己发起的会话（卡片上的「❌ 关闭会话」）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"管理"})}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/grant"}),"、",(0,r.jsx)(d.code,{children:"/revoke"})," 给别人授权，开关 Oncall 等"]}),(0,r.jsx)(d.td,{children:"机器人主人和管理员"})]})]})]}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["botmux 命令默认都要操作权。少数命令只要对话权，比如 ",(0,r.jsx)(d.code,{children:"/resume"}),"。"]}),`
`,(0,r.jsxs)(d.li,{children:["想让有对话权的人也能用某几个命令，把命令加进 ",(0,r.jsx)(d.code,{children:"bots.json"})," 的 ",(0,r.jsx)(d.code,{children:"canTalkDaemonCommands"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:["这样分层，你就能放心把机器人拉进值班群：大家都能问，会话状态默认只有管理员能改，别人误点按钮也不会把会话搞乱；唯一的例外是话题发起人能关掉自己发起的话题（见上表「操作权」一行，",(0,r.jsx)(d.code,{children:"/close"})," 命令仍需操作权）。完整规则（额度、有效期、入群不等于授权、黑名单、授权申请卡）见 ",(0,r.jsx)(d.a,{href:"/permissions.html",children:"权限与授权"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"常见困惑",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见困惑",children:"#"}),"常见困惑"]}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"每次 @ 都像重新开始"}),"：在话题群里，新开一个话题就是新会话。想接着聊，请在",(0,r.jsx)(d.strong,{children:"同一个话题"}),"里回复。普通群里如果设成了 ",(0,r.jsx)(d.code,{children:"new-topic"}),"，每次 @ 也会开新会话，可以用 ",(0,r.jsx)(d.code,{children:"/reply-mode"})," 查看。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"新会话不知道群里之前聊过什么"}),"：新会话从空白开始。",(0,r.jsx)(d.code,{children:"/context-sharing on"})," 默认只提示新增条数和最早时间，不补入原文。请直接提供必要背景，见",(0,r.jsx)(d.a,{href:"/multi-bot.html",children:"多机器人协作"}),"。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"想换一种 CLI 但保留上下文"}),"：做不到。各家 CLI 的会话记录不通用，没法无损切换。要换 CLI 就开一个新机器人或新会话，让原来的机器人先写一份交接摘要。",(0,r.jsx)(d.a,{href:"/relay.html",children:(0,r.jsx)(d.code,{children:"/relay"})})," 是把同一个会话搬到另一个群，",(0,r.jsx)(d.a,{href:"/adopt.html",children:(0,r.jsx)(d.code,{children:"/adopt"})})," 是把本机已有的 CLI 会话接进飞书，两者都不换 CLI。"]}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"下一步"}),"：",(0,r.jsx)(d.a,{href:"/permissions.html",children:"权限与授权"})," · ",(0,r.jsx)(d.a,{href:"/mention-mode.html",children:"@ 策略"})," · ",(0,r.jsx)(d.a,{href:"/slash-commands.html",children:"斜杠命令"})," · ",(0,r.jsx)(d.a,{href:"/relay.html",children:"会话接力"})]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...h.R(),...e.components};return d?(0,r.jsx)(d,{...e,children:(0,r.jsx)(c,{...e})}):c(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["zh%2Fsession-model.md"]={toc:[{id:"一眼看懂消息落到哪个会话",text:"一眼看懂：消息落到哪个会话",depth:2},{id:"话题群",text:"话题群",depth:2},{id:"普通群",text:"普通群",depth:2},{id:"私聊",text:"私聊",depth:2},{id:"常用操作新开接着聊找回",text:"常用操作：新开、接着聊、找回",depth:2},{id:"会话的一生",text:"会话的一生",depth:2},{id:"会话的四个名字",text:"会话的四个名字",depth:2},{id:"谁能做什么权限三层",text:"谁能做什么（权限三层）",depth:2},{id:"常见困惑",text:"常见困惑",depth:2}],title:"会话与话题模型",headingTitle:"会话与话题模型",frontmatter:{}},s.d(d,{},{default:n})}}]);