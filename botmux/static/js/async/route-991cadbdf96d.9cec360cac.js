"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["vp"],{xW(s,e,r){r.N(e);var n=r.r("A"),d=r.r("R");function i(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"tmux-会话常驻",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tmux-会话常驻",children:"#"}),"Tmux 会话常驻"]}),`
`,(0,n.jsxs)(e.p,{children:["「会话后端」是 botmux 托管 CLI 进程的方式。",(0,n.jsx)(e.strong,{children:"默认后端是 tmux"}),"：每个话题的 CLI 都跑在一个 tmux 会话里，botmux 自己重启时 CLI 不会跟着退出。"]}),`
`,(0,n.jsxs)(e.p,{children:["所以大家最常问的「重启 botmux 会不会丢上下文」，答案是：",(0,n.jsx)(e.strong,{children:"不会"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"各种情况下会话会怎样",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#各种情况下会话会怎样",children:"#"}),"各种情况下会话会怎样"]}),`
`,(0,n.jsx)(e.p,{children:"先认识两个词："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"接回"}),"：CLI 进程一直活着，botmux 重新连上它。上下文完整，不花额外 token。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"冷恢复"}),"：CLI 进程已经没了，下一条消息到来时，botmux 用 CLI 自己保存的对话记录（比如 Claude Code 的 ",(0,n.jsx)(e.code,{children:"--resume"}),"）重新起一个进程。话题和上下文还在，只是要多等几秒。"]}),`
`]}),`



































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"发生了什么"}),(0,n.jsx)(e.th,{children:"tmux 会话"}),(0,n.jsx)(e.th,{children:"你会看到"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"botmux restart"})," / daemon 重启"]}),(0,n.jsx)(e.td,{children:"保留"}),(0,n.jsxs)(e.td,{children:["自动",(0,n.jsx)(e.strong,{children:"接回"}),"。重启后 botmux 会主动连上还活着的会话（只接管，不会自己开始新一轮回答）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["话题里发 ",(0,n.jsx)(e.code,{children:"/close"}),"，或点卡片上的关闭按钮"]}),(0,n.jsx)(e.td,{children:"销毁"}),(0,n.jsx)(e.td,{children:"会话结束，CLI 一起退出"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"CLI 自己退出或崩溃"}),(0,n.jsx)(e.td,{children:"随之结束"}),(0,n.jsx)(e.td,{children:"自动重启 CLI。1 分钟内连续崩溃超过 3 次就停止自动重启；退出码 77（身份/凭证问题）或 127（找不到命令）这类确定性失败只重试 1 次。停下来后可以在网页终端看到出错现场，再发一条消息会重新尝试"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"会话被「休眠」（超过常驻上限，或空闲太久）"}),(0,n.jsx)(e.td,{children:"结束，释放内存"}),(0,n.jsxs)(e.td,{children:["话题还在，下一条消息",(0,n.jsx)(e.strong,{children:"冷恢复"}),"。规则和设置见 ",(0,n.jsx)(e.a,{href:"/faq.html",children:"FAQ"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"机器重启"}),(0,n.jsx)(e.td,{children:"整个 tmux 都没了"}),(0,n.jsxs)(e.td,{children:["话题保留，下一条消息",(0,n.jsx)(e.strong,{children:"冷恢复"})]})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"在本机终端里进入会话",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在本机终端里进入会话",children:"#"}),"在本机终端里进入会话"]}),`
`,(0,n.jsxs)(e.p,{children:["最简单的方式是 ",(0,n.jsx)(e.code,{children:"botmux list"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"           # 交互式列表"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --plain"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 纯文本表格，适合脚本"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"列表里的按键："}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"按键"}),(0,n.jsx)(e.th,{children:"作用"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"↑"})," / ",(0,n.jsx)(e.code,{children:"↓"})]}),(0,n.jsx)(e.td,{children:"选择会话"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Enter"})}),(0,n.jsx)(e.td,{children:"连接到这个会话；已休眠的会话会先恢复再连接"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"d"})}),(0,n.jsxs)(e.td,{children:["删除（关闭）会话，会让你按 ",(0,n.jsx)(e.code,{children:"y"})," 确认"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"q"})}),(0,n.jsx)(e.td,{children:"退出列表"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"也可以直接用 tmux 命令："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"tmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -L"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ls"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"                        # 列出 botmux 托管的所有会话"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"tmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -L"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" attach"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" bmx-"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"会话ID前8"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"位"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # 进入某个会话"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["进去后按 ",(0,n.jsx)(e.code,{children:"Ctrl+B"})," 再按 ",(0,n.jsx)(e.code,{children:"D"})," 就能退出，CLI 继续在后台跑。"]}),`
`,(0,n.jsxs)(e.p,{children:["进去看到的就是一个普通终端，和你在本地跑 CLI 一模一样。飞书话题、",(0,n.jsx)(e.a,{href:"/web-terminal.html",children:"网页终端"})," 和本机 tmux 看到的是",(0,n.jsx)(e.strong,{children:"同一个进程"}),"，在哪边操作都会同步。"]}),`
`,(0,n.jsxs)(e.h2,{id:"为什么-botmux-用单独的-tmux-server",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么-botmux-用单独的-tmux-server",children:"#"}),"为什么 botmux 用单独的 tmux server"]}),`
`,(0,n.jsxs)(e.p,{children:["botmux 的会话放在独立的 tmux server（",(0,n.jsx)(e.code,{children:"tmux -L botmux"}),"）上，不和你自己的 tmux 混在一起。这样不管是你手滑，还是某个 bot 在自己的终端里执行了 ",(0,n.jsx)(e.code,{children:"tmux kill-server"}),"，都只会关掉默认 server 上你自己的会话，不会把所有 bot 会话一起带走。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"升级前就在跑的老会话"}),"：留在默认 server 上继续用（",(0,n.jsx)(e.code,{children:"tmux attach -t bmx-…"})," 照旧可以），等它下次需要重新创建（比如 CLI 重启、冷恢复）时才搬到独立 server。",(0,n.jsx)(e.code,{children:"botmux list"}),"、网页终端和 Dashboard 的终端页会自动找到每个会话所在的位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:[(0,n.jsx)(e.code,{children:"/adopt"})," 不受影响"]}),"：它接管的是你自己在默认 server 上开的终端，见 ",(0,n.jsx)(e.a,{href:"/adopt.html",children:"会话接入（Adopt）"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"想换回旧行为"}),"：在 ",(0,n.jsx)(e.code,{children:"~/.botmux/.env"})," 里设 ",(0,n.jsx)(e.code,{children:"BOTMUX_TMUX_SOCKET=default"}),"，之后新会话回到默认 server。也可以设成别的名字（只能用字母、数字和 ",(0,n.jsx)(e.code,{children:"_"})," ",(0,n.jsx)(e.code,{children:"."})," ",(0,n.jsx)(e.code,{children:"-"}),"）；写错了会回到 ",(0,n.jsx)(e.code,{children:"botmux"}),"，不会悄悄退回默认 server。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"TMUX_TMPDIR"})," 照常生效，socket 文件在 ",(0,n.jsx)(e.code,{children:"$TMUX_TMPDIR/tmux-<uid>/botmux"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"没装-tmux或者-tmux-用不了",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#没装-tmux或者-tmux-用不了",children:"#"}),"没装 tmux，或者 tmux 用不了"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"自动安装"}),"：",(0,n.jsx)(e.code,{children:"botmux start"})," / ",(0,n.jsx)(e.code,{children:"botmux restart"})," 找不到 tmux 时会先试着帮你装，装不上会打印手动安装命令并停止启动（除非你显式设了 ",(0,n.jsx)(e.code,{children:"BACKEND_TYPE=pty"}),"）。详见 ",(0,n.jsx)(e.a,{href:"/prerequisites.html",children:"前置要求"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不会悄悄换后端"}),"：新会话启动时如果 tmux 用不了，botmux 会拒绝启动，并在飞书里发一张卡片，写明原因和安装命令（macOS 用 ",(0,n.jsx)(e.code,{children:"brew install tmux"}),"，Debian/Ubuntu 用 ",(0,n.jsx)(e.code,{children:"sudo apt-get install -y tmux"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"tmux 装了却起不来"}),"：常见于容器的 seccomp/沙箱策略禁止了 ",(0,n.jsx)(e.code,{children:"clone3"})," / ",(0,n.jsx)(e.code,{children:"clone"})," 系统调用。这时卡片不会再让你装 tmux，而是提示去放行这两个系统调用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"应急办法"}),"：卡片里会提到可以设 ",(0,n.jsx)(e.code,{children:"BACKEND_TYPE=pty"})," 临时绕过，但 pty 会话在 botmux 重启后不能保留。"]}),`
`,(0,n.jsx)(e.li,{children:"已经在跑的会话不受一次探测失败影响，照样能接回。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"换别的后端",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#换别的后端",children:"#"}),"换别的后端"]}),`
`,(0,n.jsxs)(e.p,{children:["日常只需要关心 tmux。确实需要换的话，全局用环境变量 ",(0,n.jsx)(e.code,{children:"BACKEND_TYPE"}),"，单个机器人用 bots.json 的 ",(0,n.jsx)(e.code,{children:"backendType"}),"（见 ",(0,n.jsx)(e.a,{href:"/bots-json.html",children:"bots.json 配置"}),"）："]}),`



































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"后端"}),(0,n.jsx)(e.th,{children:"什么时候用"}),(0,n.jsx)(e.th,{children:"重启后能接回吗"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"tmux"})}),(0,n.jsx)(e.td,{children:"默认，推荐"}),(0,n.jsx)(e.td,{children:"能"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"pty"})}),(0,n.jsx)(e.td,{children:"应急：机器上实在跑不了 tmux"}),(0,n.jsx)(e.td,{children:"不能，下条消息冷恢复"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"herdr"})," / ",(0,n.jsx)(e.code,{children:"zellij"})]}),(0,n.jsx)(e.td,{children:"你本来就用这两个终端工具，想在里面直接看到 bot 会话"}),(0,n.jsx)(e.td,{children:"能"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"zmx"})}),(0,n.jsxs)(e.td,{children:["想用轻量的 ZMX 托管会话，见 ",(0,n.jsx)(e.a,{href:"/zmx.html",children:"ZMX 会话后端"})]}),(0,n.jsx)(e.td,{children:"能"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"hc"})}),(0,n.jsxs)(e.td,{children:["会话很多、tmux server 成了瓶颈（Linux / macOS，需自备 herdr-core ≥ 0.1.19），见 ",(0,n.jsx)(e.a,{href:"/hc.html",children:"hc 会话后端"})]}),(0,n.jsx)(e.td,{children:"能"})]})]})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 例：整台机器临时改用 pty（仅应急）"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"BACKEND_TYPE"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"pty"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"几点要注意："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"只影响新会话"}),"：每个会话记住自己创建时用的后端，改配置后已有会话不会搬家。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"开了沙盒的机器人"}),"只能用 ",(0,n.jsx)(e.code,{children:"tmux"}),"、",(0,n.jsx)(e.code,{children:"hc"})," 或 ",(0,n.jsx)(e.code,{children:"pty"}),"。",(0,n.jsx)(e.code,{children:"herdr"}),"、",(0,n.jsx)(e.code,{children:"zellij"}),"、",(0,n.jsx)(e.code,{children:"zmx"})," 不支持沙盒的文件隔离，会在启动前被拦下，见 ",(0,n.jsx)(e.a,{href:"/sandbox.html",children:"沙盒"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"远端类 CLI 自带后端"}),"：",(0,n.jsx)(e.code,{children:"riff"}),"、",(0,n.jsx)(e.code,{children:"mojo"}),"、",(0,n.jsx)(e.code,{children:"remote-runner"})," 这几种 CLI 不在本机跑进程，后端会自动跟 CLI 走，不用也不能单独设置。反过来，普通 CLI 即使配成这几个后端，也会自动换回本地后端。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"herdr会话放在哪里",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#herdr会话放在哪里",children:"#"}),"herdr：会话放在哪里"]}),`
`,(0,n.jsxs)(e.p,{children:["用 ",(0,n.jsx)(e.code,{children:"herdr"})," 后端时，默认每个话题在 botmux 自己管理的 herdr 会话 ",(0,n.jsx)(e.code,{children:"botmux"})," 里新开一个工作区。想让 bot 会话出现在你正在用的 herdr 里，可以改放置方式。"]}),`








































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"字段"}),(0,n.jsx)(e.th,{children:"取值"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"sessionName"})}),(0,n.jsxs)(e.td,{children:["会话名，默认 ",(0,n.jsx)(e.code,{children:"botmux"})]}),(0,n.jsx)(e.td,{children:"放进哪个 herdr 会话。指向别的会话时，这个会话必须已经在运行，botmux 不会替你启动"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"placement"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"workspace"}),"（默认）/ ",(0,n.jsx)(e.code,{children:"tab"})," / ",(0,n.jsx)(e.code,{children:"split"})]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"workspace"}),"：每个话题新开一个工作区；",(0,n.jsx)(e.code,{children:"tab"}),"：在目标工作区新开一个 Tab；",(0,n.jsx)(e.code,{children:"split"}),"：在目标 Tab 里分屏"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"workspace"})}),(0,n.jsx)(e.td,{children:"工作区 id 或标签"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"tab"})," / ",(0,n.jsx)(e.code,{children:"split"})," 用。找不到时落到当前聚焦的工作区"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"tab"})}),(0,n.jsx)(e.td,{children:"Tab id 或标签"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"split"})," 时是要分屏的目标 Tab，找不到就按这个名字新建一个；",(0,n.jsx)(e.code,{children:"tab"})," 时是新 Tab 的标签"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"splitDirection"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"right"}),"（默认）/ ",(0,n.jsx)(e.code,{children:"down"})]}),(0,n.jsxs)(e.td,{children:["只在 ",(0,n.jsx)(e.code,{children:"split"})," 时生效"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"chatTypes"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"group"}),"、",(0,n.jsx)(e.code,{children:"p2p"})]}),(0,n.jsxs)(e.td,{children:["只对这些聊天类型的新会话生效，其它会话照旧放进 ",(0,n.jsx)(e.code,{children:"botmux"}),"。不填就对所有会话生效"]})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"配置有两处，按字段叠加，bots.json 优先："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"整台机器"}),"：",(0,n.jsx)(e.code,{children:"~/.botmux/.env"})," 里的 ",(0,n.jsx)(e.code,{children:"BOTMUX_HERDR_SESSION_NAME"}),"、",(0,n.jsx)(e.code,{children:"BOTMUX_HERDR_PLACEMENT"}),"、",(0,n.jsx)(e.code,{children:"BOTMUX_HERDR_WORKSPACE"}),"、",(0,n.jsx)(e.code,{children:"BOTMUX_HERDR_TAB"}),"、",(0,n.jsx)(e.code,{children:"BOTMUX_HERDR_SPLIT_DIRECTION"}),"、",(0,n.jsx)(e.code,{children:"BOTMUX_HERDR_CHAT_TYPES"}),"（逗号分隔，比如 ",(0,n.jsx)(e.code,{children:"group,p2p"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"单个机器人"}),"：bots.json 里的 ",(0,n.jsx)(e.code,{children:"herdr"})," 块，写了的字段覆盖对应的环境变量，没写的沿用环境变量。"]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backendType"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "herdr"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "herdr"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sessionName"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "default"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "placement"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "split"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tab"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "chatTypes"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"group"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"几点要注意："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["至少要有 ",(0,n.jsx)(e.code,{children:"sessionName"})," 或 ",(0,n.jsx)(e.code,{children:"placement"})]}),"（两处叠加后算）。只填 ",(0,n.jsx)(e.code,{children:"workspace"}),"、",(0,n.jsx)(e.code,{children:"tab"})," 这些子字段不会生效，会话仍按默认方式在 ",(0,n.jsx)(e.code,{children:"botmux"})," 会话里新开工作区。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"只影响新会话"}),"，已有会话留在原位。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"放进你自己的 herdr 会话时"}),"，关闭话题只关掉 bot 自己的那个 pane，不会关掉你的会话。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...d.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(i,{...s})}):i(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Ftmux.md"]={toc:[{id:"各种情况下会话会怎样",text:"各种情况下会话会怎样",depth:2},{id:"在本机终端里进入会话",text:"在本机终端里进入会话",depth:2},{id:"为什么-botmux-用单独的-tmux-server",text:"为什么 botmux 用单独的 tmux server",depth:2},{id:"没装-tmux或者-tmux-用不了",text:"没装 tmux，或者 tmux 用不了",depth:2},{id:"换别的后端",text:"换别的后端",depth:2},{id:"herdr会话放在哪里",text:"herdr：会话放在哪里",depth:2}],title:"Tmux 会话常驻",headingTitle:"Tmux 会话常驻",frontmatter:{}},r.d(e,{},{default:l})}}]);