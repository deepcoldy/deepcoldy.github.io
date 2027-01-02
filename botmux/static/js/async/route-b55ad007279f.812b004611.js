"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["m"],{pf(d,e,r){r.N(e);var s=r.r("A"),h=r.r("R");function i(d){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...h.R(),...d.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(e.h1,{id:"驾驶舱agent-工作台",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#驾驶舱agent-工作台",children:"#"}),"驾驶舱（Agent 工作台）"]}),`
`,(0,s.jsx)(e.p,{children:(0,s.jsx)(e.video,{src:"img/video-v7-dashboard.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,s.jsxs)(e.p,{children:["驾驶舱是 ",(0,s.jsx)(e.a,{href:"/dashboard.html",children:"Dashboard"})," 里专门用来",(0,s.jsx)(e.strong,{children:"同时盯多个 AI 会话"}),"的界面：左边是这台机器上所有会话的列表，右边是选中会话的终端。哪个会话干完活了、哪个卡住等你处理，一眼就能看到。"]}),`
`,(0,s.jsxs)(e.p,{children:["飞书 ",(0,s.jsx)(e.code,{children:"/dashboard"})," 卡片上的「打开工作台」按钮、",(0,s.jsx)(e.code,{children:"botmux dashboard"})," 打印的 ",(0,s.jsx)(e.code,{children:"工作台: …"})," 链接，打开的都是它。"]}),`
`,(0,s.jsx)(e.p,{children:(0,s.jsx)(e.img,{src:"/img/workbench-overview.png",alt:"驾驶舱全貌：左侧会话列表，右侧终端"})}),`
`,(0,s.jsx)(e.p,{children:"适合这些场景："}),`
`,(0,s.jsxs)(e.ul,{children:[`
`,(0,s.jsxs)(e.li,{children:["同时开着好几个话题，想知道",(0,s.jsx)(e.strong,{children:"谁回完了、谁在等你"}),"，不用挨个翻飞书群。"]}),`
`,(0,s.jsxs)(e.li,{children:["想看某个会话的",(0,s.jsx)(e.strong,{children:"实时终端"}),"，必要时直接在终端里敲键盘。"]}),`
`,(0,s.jsx)(e.li,{children:"在手机上随手看一眼进度。"}),`
`]}),`
`,(0,s.jsxs)(e.h2,{id:"在会话历史中私聊",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在会话历史中私聊",children:"#"}),"在会话历史中私聊"]}),`
`,(0,s.jsx)(e.p,{children:"在 Dashboard 的「会话控制」里按群名、群 ID 或会话标题搜索。打开 Codex App、Codex CLI、Claude Code、Pi、TraeX 或 Grok 的飞书群会话，选择「更多 → 会话历史」。在输入框里补充文字、粘贴截图或添加文件。会话忙时，输入等当前轮结束后按队列处理。后台发起的轮次答复留在后台，飞书发起的轮次沿用原回复位置。"}),`
`,(0,s.jsxs)(e.p,{children:["后台按原会话的能力选择引导方式。Codex App 支持原生 ",(0,s.jsx)(e.code,{children:"turn/steer"}),"。点队列旁的 ↑，会按顺序把符合条件的消息交给正在运行的一轮。飞书轮次只接收飞书消息，答复沿用原来的飞书回复位置。后台轮次只接收后台消息，答复留在后台。队首的消息归属和当前轮不同时，消息继续排队。其他适配器和配置了群聊串行输入的会话由 Botmux 自动添加显式 ",(0,s.jsx)(e.code,{children:"@steer"}),"，把补充作为对原任务的纠正提交到同一个会话。此时如果会话忙，补充会排队。输入框只需填写补充内容。授权代发的消息会单独执行。"]}),`
`,(0,s.jsx)(e.p,{children:"要向飞书发送内容，可以："}),`
`,(0,s.jsxs)(e.ul,{children:[`
`,(0,s.jsx)(e.li,{children:"在选定的助手回答旁点「发到原群」或「发到原话题」。原机器人发送这条回答，收到飞书回执后页面标记为已发送。"}),`
`,(0,s.jsxs)(e.li,{children:["勾选「允许本轮代发到原群或话题」，再告诉助手要发什么。助手用 ",(0,s.jsx)(e.code,{children:"botmux send --response-kind auxiliary --no-mention"})," 将指定文字发到原群或原话题，再在后台报告发送结果。发送授权只用于这一轮。"]}),`
`]}),`
`,(0,s.jsx)(e.p,{children:"生成失败或中断后，原输入仍留在历史中，可直接复制。处理过后台输入的会话会停止公开展示终端截图。"}),`
`,(0,s.jsxs)(e.h2,{id:"值班会话",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值班会话",children:"#"}),"值班会话"]}),`
`,(0,s.jsx)(e.p,{children:"在驾驶舱点「值班会话」，按群名或飞书群 ID 找到问题。页面展示原问题和最近的对话。后台管理身份可以操作，飞书 H5 登录者还需属于该机器人的管理员名单。"}),`
`,(0,s.jsx)(e.p,{children:"在输入框按回车可补充线索，Shift + 回车换行。内部答复留在值班页面。准备好公开草稿后，可以点「让 AI 回复」发到原会话。"}),`
`,(0,s.jsxs)(e.h2,{id:"怎么打开",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么打开",children:"#"}),"怎么打开"]}),`






























`,(0,s.jsxs)(e.table,{children:[(0,s.jsx)(e.thead,{children:(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.th,{children:"入口"}),(0,s.jsx)(e.th,{children:"怎么做"}),(0,s.jsx)(e.th,{children:"说明"})]})}),(0,s.jsxs)(e.tbody,{children:[(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"Dashboard 侧边栏"}),(0,s.jsx)(e.td,{children:"点「驾驶舱」"}),(0,s.jsx)(e.td,{children:"带 Dashboard 的顶栏和侧边栏"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"飞书卡片"}),(0,s.jsxs)(e.td,{children:["管理员在飞书里发 ",(0,s.jsx)(e.code,{children:"/dashboard"}),"，机器人私信你一张总览卡，点「打开工作台」"]}),(0,s.jsx)(e.td,{children:"电脑上在飞书里开一个标签页（可右键固定），手机上打开网页"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"命令行"}),(0,s.jsxs)(e.td,{children:["在机器上跑 ",(0,s.jsx)(e.code,{children:"botmux dashboard"}),"，复制 ",(0,s.jsx)(e.code,{children:"工作台: …"})," 那一行"]}),(0,s.jsx)(e.td,{children:"适合收藏成书签"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"常驻链接"}),(0,s.jsx)(e.td,{children:"在驾驶舱的外观菜单里点「常驻链接」，复制"}),(0,s.jsx)(e.td,{children:"见下文「长期入口」"})]})]})]}),`
`,(0,s.jsxs)(e.p,{children:["从卡片、命令行、常驻链接这类",(0,s.jsx)(e.strong,{children:"直达入口"}),"打开时，驾驶舱是整屏显示的，不带 Dashboard 的侧边栏。"]}),`
`,(0,s.jsxs)(e.h2,{id:"看会话列表",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#看会话列表",children:"#"}),"看会话列表"]}),`
`,(0,s.jsx)(e.p,{children:"列表默认按状态分三组："}),`





















`,(0,s.jsxs)(e.table,{children:[(0,s.jsx)(e.thead,{children:(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.th,{children:"分组"}),(0,s.jsx)(e.th,{children:"里面是什么"})]})}),(0,s.jsxs)(e.tbody,{children:[(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"待你处理"}),(0,s.jsx)(e.td,{children:"需要你动手的会话（见下表），以及机器人刚回完、你还没点开看的会话（标「有新回复」）"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"进行中"}),(0,s.jsx)(e.td,{children:"还活着的会话"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"最近"}),(0,s.jsx)(e.td,{children:"已经结束或休眠的会话"})]})]})]}),`
`,(0,s.jsx)(e.p,{children:"「待你处理」的常见原因："}),`

































`,(0,s.jsxs)(e.table,{children:[(0,s.jsx)(e.thead,{children:(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.th,{children:"行上显示"}),(0,s.jsx)(e.th,{children:"意思"})]})}),(0,s.jsxs)(e.tbody,{children:[(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"有新回复"}),(0,s.jsx)(e.td,{children:"机器人干完活了，你还没看"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"Agent 请求协助"}),(0,s.jsx)(e.td,{children:"AI 主动喊你"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"需要选择仓库"}),(0,s.jsx)(e.td,{children:"会话还没选工作目录"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"终端有待确认的提示"}),(0,s.jsx)(e.td,{children:"CLI 弹出了确认框，等你选"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"待启动"}),(0,s.jsx)(e.td,{children:"在排队，还没真正启动"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"用量已达上限"}),(0,s.jsx)(e.td,{children:"CLI 额度用完了"})]})]})]}),`
`,(0,s.jsx)(e.p,{children:"点开一个会话就算看过，「有新回复」随之消失。"}),`
`,(0,s.jsx)(e.p,{children:"常用操作："}),`
`,(0,s.jsxs)(e.ul,{children:[`
`,(0,s.jsxs)(e.li,{children:[(0,s.jsx)(e.strong,{children:"换分组方式"}),"：列表顶部的下拉框，可选状态、机器人、会话位置、类型、CLI、活跃时间、Worktree。选过之后会记住。"]}),`
`,(0,s.jsxs)(e.li,{children:[(0,s.jsx)(e.strong,{children:"搜索"}),"：按 ",(0,s.jsx)(e.code,{children:"/"})," 跳到搜索框。"]}),`
`,(0,s.jsxs)(e.li,{children:[(0,s.jsx)(e.strong,{children:"键盘上下选"}),"：",(0,s.jsx)(e.code,{children:"j"})," / ",(0,s.jsx)(e.code,{children:"k"})," 或方向键。"]}),`
`,(0,s.jsxs)(e.li,{children:[(0,s.jsx)(e.strong,{children:"调宽度 / 收起列表"}),"：拖动列表右边的竖条调宽度，点 ",(0,s.jsx)(e.code,{children:"«"})," 收起。"]}),`
`]}),`
`,(0,s.jsx)(e.p,{children:"每一行右侧有几个快捷按钮："}),`

























`,(0,s.jsxs)(e.table,{children:[(0,s.jsx)(e.thead,{children:(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.th,{children:"按钮"}),(0,s.jsx)(e.th,{children:"作用"})]})}),(0,s.jsxs)(e.tbody,{children:[(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"聊天"}),(0,s.jsx)(e.td,{children:"在飞书里打开这个会话所在的聊天"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"定位"}),(0,s.jsx)(e.td,{children:"只有话题会话有。让机器人在原话题里 @ 你一下，点飞书通知就能回到话题。发一次后 30 秒内不能再点"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"跳转"}),(0,s.jsx)(e.td,{children:"只有话题会话、且能拿到原话题链接时才出现。直接跳到飞书里的原话题"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"终端"}),(0,s.jsx)(e.td,{children:"在右侧打开这个会话的终端（一般是只读打开，见下文）"})]})]})]}),`
`,(0,s.jsxs)(e.h2,{id:"看终端直接输入",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#看终端直接输入",children:"#"}),"看终端、直接输入"]}),`
`,(0,s.jsxs)(e.p,{children:["点会话行的「终端」，右侧就是这个会话的实时终端，和 ",(0,s.jsx)(e.a,{href:"/web-terminal.html",children:"Web 终端"})," 看到的是同一个画面。"]}),`
`,(0,s.jsxs)(e.ul,{children:[`
`,(0,s.jsxs)(e.li,{children:["默认是",(0,s.jsx)(e.strong,{children:"只读"}),"：只能看，不会误输入。"]}),`
`,(0,s.jsx)(e.li,{children:"想在终端里打字：点终端标题栏的「接管输入」。接管后标题栏会显示到期时间，用完点「释放输入」还回去。"}),`
`,(0,s.jsx)(e.li,{children:"有的身份没有接管权限，这时不会显示「接管输入」按钮，提示里会写「当前身份不可接管输入」。"}),`
`,(0,s.jsx)(e.li,{children:"通过中心化平台以所有者身份登录时，终端打开就能直接输入，提示里会写「可直接输入」，不用再接管。"}),`
`,(0,s.jsx)(e.li,{children:"「新标签页打开」可以把终端单独开在一个浏览器标签里。"}),`
`,(0,s.jsx)(e.li,{children:"「关闭终端 ✕」收起终端面板。"}),`
`]}),`
`,(0,s.jsx)(e.p,{children:"想像在飞书里那样和 AI 聊天，点会话行的「聊天」回到飞书即可。驾驶舱本身不重复做一个聊天框。"}),`
`,(0,s.jsxs)(e.h2,{id:"在手机上用",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在手机上用",children:"#"}),"在手机上用"]}),`
`,(0,s.jsxs)(e.p,{children:["屏幕较窄时（比如手机），驾驶舱会变成",(0,s.jsx)(e.strong,{children:"一页一页"}),"的形式："]}),`
`,(0,s.jsxs)(e.ol,{children:[`
`,(0,s.jsx)(e.li,{children:"先看到会话列表。"}),`
`,(0,s.jsxs)(e.li,{children:["点一个会话，进入它的详情页，顶部能切换「终端」「信息」；会话用 ",(0,s.jsx)(e.code,{children:"botmux preview <端口>"})," 登记过网页预览的，还会多一个「网页」。"]}),`
`,(0,s.jsx)(e.li,{children:"左上角「‹ 会话列表」返回。"}),`
`]}),`
`,(0,s.jsx)(e.p,{children:(0,s.jsx)(e.img,{src:"/img/workbench-mobile-list.png",alt:"手机上的会话列表"})}),`
`,(0,s.jsx)(e.p,{children:"手机上的终端默认是只读视图，要输入请在电脑上操作（个别身份在手机上也能直接输入，终端提示里会写明）。"}),`
`,(0,s.jsx)(e.p,{children:"想把驾驶舱放到手机桌面：用手机浏览器打开后，选「添加到主屏幕」，之后从桌面图标直接进入会话列表。"}),`
`,(0,s.jsxs)(e.h3,{id:"会话坞精简版",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话坞精简版",children:"#"}),"会话坞（精简版）"]}),`
`,(0,s.jsxs)(e.p,{children:["会话坞是驾驶舱的窄条版本，适合嵌在侧边栏这类窄位置，地址是 ",(0,s.jsx)(e.code,{children:"<你的 Dashboard 地址>/workbench/dock"}),"。它只有会话列表，加上「打开完整工作台」「打开聊天」「终端链接」「网页链接」几个按钮，终端和网页要到完整工作台或新标签里看。"]}),`
`,(0,s.jsxs)(e.h2,{id:"外观",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#外观",children:"#"}),"外观"]}),`
`,(0,s.jsxs)(e.p,{children:["电脑上点右上角的 ",(0,s.jsx)(e.code,{children:"⋯"})," →「外观」；手机上点列表顶部的 ",(0,s.jsx)(e.code,{children:"◐"}),"。"]}),`
`,(0,s.jsx)(e.p,{children:(0,s.jsx)(e.img,{src:"/img/workbench-appearance-menu.png",alt:"外观菜单"})}),`

























`,(0,s.jsxs)(e.table,{children:[(0,s.jsx)(e.thead,{children:(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.th,{children:"选项"}),(0,s.jsx)(e.th,{children:"可选值"}),(0,s.jsx)(e.th,{children:"说明"})]})}),(0,s.jsxs)(e.tbody,{children:[(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"主题"}),(0,s.jsx)(e.td,{children:"墨黑、蓝灰、石墨、冷白"}),(0,s.jsx)(e.td,{children:"墨黑 / 蓝灰 / 石墨是三套深色；冷白是浅色"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"明暗模式"}),(0,s.jsx)(e.td,{children:"跟随系统、浅色、深色"}),(0,s.jsx)(e.td,{children:"选浅色时总是用冷白；选深色时用你挑的那套深色主题；跟随系统时两者之间自动切"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"终端渲染"}),(0,s.jsx)(e.td,{children:"阅读、经典"}),(0,s.jsx)(e.td,{children:"阅读：颜色更柔和、行距更大，久看不累；经典：终端原本的样子"})]})]})]}),`
`,(0,s.jsx)(e.p,{children:"默认是蓝灰 + 经典。终端标题栏上也有「阅读 / 经典」切换，就近可点。"}),`
`,(0,s.jsx)(e.p,{children:"外观设置保存在当前浏览器里，换一台设备或换一个浏览器要重新选。第一次打开驾驶舱时，明暗模式沿用 Dashboard 的设置。"}),`
`,(0,s.jsxs)(e.h2,{id:"长期入口常驻链接",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#长期入口常驻链接",children:"#"}),"长期入口：常驻链接"]}),`
`,(0,s.jsxs)(e.p,{children:["想要一条",(0,s.jsx)(e.strong,{children:"收藏进书签、一直能用"}),"的驾驶舱链接："]}),`
`,(0,s.jsxs)(e.ol,{children:[`
`,(0,s.jsxs)(e.li,{children:["用 ",(0,s.jsx)(e.code,{children:"botmux dashboard"})," 打印的链接登录 Dashboard（这是本机管理员身份）。"]}),`
`,(0,s.jsxs)(e.li,{children:["打开驾驶舱，点 ",(0,s.jsx)(e.code,{children:"⋯"})," →「常驻链接」（手机上在 ",(0,s.jsx)(e.code,{children:"◐"})," 弹出的面板里）。"]}),`
`,(0,s.jsx)(e.li,{children:"点「复制」，收藏到浏览器书签。"}),`
`]}),`
`,(0,s.jsx)(e.p,{children:"几点说明："}),`
`,(0,s.jsxs)(e.ul,{children:[`
`,(0,s.jsxs)(e.li,{children:["「常驻链接」",(0,s.jsx)(e.strong,{children:"只对本机管理员显示"}),"。通过中心化平台或飞书免登进来的身份看不到这一项。"]}),`
`,(0,s.jsxs)(e.li,{children:["这条链接和飞书卡片上「打开工作台」按钮的链接一样，都带着 Dashboard 的长期 token：不会过期，",(0,s.jsx)(e.code,{children:"botmux restart"})," 后也能用，电脑和手机都能反复打开。"]}),`
`,(0,s.jsxs)(e.li,{children:["怀疑链接泄漏了，在机器上执行 ",(0,s.jsx)(e.code,{children:"botmux dashboard rotate"}),"。token 一换，所有旧链接（包括已发出去的卡片按钮）立刻失效，之后重新取一次常驻链接即可。"]}),`
`,(0,s.jsx)(e.li,{children:"如果卡片下方的小字写着「暂时读不到 Dashboard 凭证」，说明这次按钮链接不带登录信息，打开后需要自己登录。"}),`
`]}),`
`,(0,s.jsxs)(e.h2,{id:"手机打不开用自助诊断页",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手机打不开用自助诊断页",children:"#"}),"手机打不开？用自助诊断页"]}),`
`,(0,s.jsx)(e.p,{children:"手机上驾驶舱空白、终端一直不出来，而电脑上一切正常时，在手机浏览器里打开："}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,s.jsx)(e.code,{children:(0,s.jsx)(e.span,{className:"line",children:(0,s.jsx)(e.span,{children:"<你的 Dashboard 地址>/workbench-doctor"})})})})}),`
`,(0,s.jsxs)(e.p,{children:["这个页面",(0,s.jsx)(e.strong,{children:"不需要登录"}),"，打开后会自动逐项检查，每项最多等 8 秒："]}),`





























`,(0,s.jsxs)(e.table,{children:[(0,s.jsx)(e.thead,{children:(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.th,{children:"检查项"}),(0,s.jsx)(e.th,{children:"能看出什么"})]})}),(0,s.jsxs)(e.tbody,{children:[(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"设备信息、页面地址、设备时间"}),(0,s.jsx)(e.td,{children:"用的是什么浏览器、打开的是哪个地址"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"服务版本"}),(0,s.jsx)(e.td,{children:"和电脑上看到的版本不一致，说明手机吃了旧缓存"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"会话列表接口"}),(0,s.jsx)(e.td,{children:"失败说明登录状态（Cookie）没带上"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"终端链接、终端页面"}),(0,s.jsx)(e.td,{children:"终端地址能不能拿到、从手机的网络能不能访问"})]}),(0,s.jsxs)(e.tr,{children:[(0,s.jsx)(e.td,{children:"实时连接（两条链路）"}),(0,s.jsx)(e.td,{children:"终端画面要用的 WebSocket 连接能不能建立"})]})]})]}),`
`,(0,s.jsx)(e.p,{children:"等页面跑完，截一张图发给机器人或维护者，就能判断是网络、登录状态还是旧缓存的问题。页面不会显示任何 token 或密钥，截图可以放心发。"}),`
`,(0,s.jsxs)(e.p,{children:["想诊断某一个具体会话，在地址后面加 ",(0,s.jsx)(e.code,{children:"?session=<会话 ID>"}),"。"]}),`
`,(0,s.jsxs)(e.h2,{id:"常见问题",children:[(0,s.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,s.jsxs)(e.p,{children:[(0,s.jsx)(e.strong,{children:"手机上提示「终端实时连接未建立」？"}),`
iOS 的飞书内置浏览器常会拦下非加密的实时连接。点飞书右上角 `,(0,s.jsx)(e.code,{children:"⋯"}),"，选「在浏览器打开」，用系统浏览器再试；或者在电脑上看。"]}),`
`,(0,s.jsxs)(e.p,{children:[(0,s.jsx)(e.strong,{children:"会话行上没有「定位」「跳转」？"}),`
这两个按钮只对话题会话出现；「跳转」还需要机器人拿得到原话题的链接。群会话和单聊只有「聊天」和「终端」。`]}),`
`,(0,s.jsxs)(e.p,{children:[(0,s.jsx)(e.strong,{children:"选中的会话显示「会话不存在」？"}),`
这个会话已经结束或被清理了，从列表里另选一个即可。`]}),`
`,(0,s.jsxs)(e.p,{children:[(0,s.jsx)(e.strong,{children:"为什么我看不到「常驻链接」？"}),`
只有用 `,(0,s.jsx)(e.code,{children:"botmux dashboard"})," 打印的链接（或卡片按钮）登录的本机管理员才能看到。"]})]})}function n(){let d=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...h.R(),...d.components};return e?(0,s.jsx)(e,{...d,children:(0,s.jsx)(i,{...d})}):i(d)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["zh%2Fworkbench.md"]={toc:[{id:"在会话历史中私聊",text:"在会话历史中私聊",depth:2},{id:"值班会话",text:"值班会话",depth:2},{id:"怎么打开",text:"怎么打开",depth:2},{id:"看会话列表",text:"看会话列表",depth:2},{id:"看终端直接输入",text:"看终端、直接输入",depth:2},{id:"在手机上用",text:"在手机上用",depth:2},{id:"会话坞精简版",text:"会话坞（精简版）",depth:3},{id:"外观",text:"外观",depth:2},{id:"长期入口常驻链接",text:"长期入口：常驻链接",depth:2},{id:"手机打不开用自助诊断页",text:"手机打不开？用自助诊断页",depth:2},{id:"常见问题",text:"常见问题",depth:2}],title:"驾驶舱（Agent 工作台）",headingTitle:"驾驶舱（Agent 工作台）",frontmatter:{}},r.d(e,{},{default:n})}}]);