"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["n"],{FE(e,s,r){r.N(s);var d=r.r("A"),n=r.r("R");function h(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...n.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"web-终端可交互",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#web-终端可交互",children:"#"}),"Web 终端（可交互）"]}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.video,{src:"img/video-v2-daily.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,d.jsx)(s.p,{children:"每个会话都有一个网页版终端：在浏览器里就能看到 CLI 的实时画面，有权限的话还能直接敲键盘操作。电脑、平板、手机都能用。"}),`
`,(0,d.jsxs)(s.p,{children:["唯一的例外是 ZMX 后端，它不提供 Web 终端，请在本机运行 ",(0,d.jsx)(s.code,{children:"botmux list"})," 或 ",(0,d.jsx)(s.code,{children:"zmx attach"})," 进入，见 ",(0,d.jsx)(s.a,{href:"/zmx.html",children:"ZMX 后端"}),"。"]}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780033301701_web_terminal.gif",alt:"Web 终端"})}),`
`,(0,d.jsxs)(s.h2,{id:"怎么打开",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么打开",children:"#"}),"怎么打开"]}),`






























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"想做什么"}),(0,d.jsx)(s.th,{children:"这样做"}),(0,d.jsx)(s.th,{children:"拿到的是"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"看看 CLI 在干什么"}),(0,d.jsx)(s.td,{children:"点流式状态卡主行首位的「🖥️ 终端」（会话卡、私有快照卡等独立卡片仍显示完整的「🖥️ 打开 Web 终端」）"}),(0,d.jsx)(s.td,{children:"只读终端"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"亲手操作 CLI"}),(0,d.jsx)(s.td,{children:"点卡片上的「🔑 获取操作链接」"}),(0,d.jsx)(s.td,{children:"可操作终端，私密发给你"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"卡片不在手边"}),(0,d.jsxs)(s.td,{children:["在话题里发 ",(0,d.jsx)(s.code,{children:"/term"})]}),(0,d.jsx)(s.td,{children:"可操作终端，私密发给你"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"在 Dashboard 里看"}),(0,d.jsx)(s.td,{children:"会话页的「打开只读终端」/「接管终端」"}),(0,d.jsxs)(s.td,{children:["见 ",(0,d.jsx)(s.a,{href:"/dashboard.html",children:"Dashboard"})]})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["可操作链接",(0,d.jsx)(s.strong,{children:"不会出现在群里"}),"：普通群里会发一张「仅你可见」的卡片；话题群、单聊或发送失败时，改为私聊发给你。点按钮后会弹出「操作链接已私密发送」；用 ",(0,d.jsx)(s.code,{children:"/term"})," 时如果走了私聊，话题里会留一句「已私信发你」。只有有操作权限的人（通常是 Bot 管理员）才能拿到，其他人点按钮会看到「没有操作权限」，见 ",(0,d.jsx)(s.a,{href:"/permissions.html",children:"权限"}),"。"]}),`
`,(0,d.jsxs)(s.h2,{id:"只读和可操作有什么区别",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只读和可操作有什么区别",children:"#"}),"只读和可操作有什么区别"]}),`






























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{}),(0,d.jsx)(s.th,{children:"只读终端"}),(0,d.jsx)(s.th,{children:"可操作终端"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"看实时画面、滚动翻页"}),(0,d.jsx)(s.td,{children:"能"}),(0,d.jsx)(s.td,{children:"能"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"打字、按键、选菜单"}),(0,d.jsx)(s.td,{children:"不能（页面顶部显示「只读模式」）"}),(0,d.jsx)(s.td,{children:"能"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"谁能打开"}),(0,d.jsx)(s.td,{children:"拿到链接的人都能看"}),(0,d.jsx)(s.td,{children:"拿到链接的人都能操作，别外传"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"重启后还能用吗"}),(0,d.jsx)(s.td,{children:"能，旧卡片上的链接继续有效"}),(0,d.jsx)(s.td,{children:"能"})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"几点说明："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["链接里带着一段访问凭证，所以",(0,d.jsx)(s.strong,{children:"转发链接就等于把查看（或操作）权限交给对方"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:["想让群里的人都能直接操作终端，可以给 Bot 开 ",(0,d.jsx)(s.code,{children:"writableTerminalLinkInCard"}),"，卡片上会多一个「🖥️ 打开可操作 Web 终端」按钮，看得到卡片的人都能操作。只在可信的群里开，见 ",(0,d.jsx)(s.a,{href:"/cards.html",children:"卡片"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"在手机上操作",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在手机上操作",children:"#"}),"在手机上操作"]}),`
`,(0,d.jsx)(s.p,{children:"用手机或平板打开可操作终端时，页面底部会出现一条输入栏："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"快捷键行"}),"（可左右滑动）：",(0,d.jsx)(s.code,{children:"Paste"}),"、",(0,d.jsx)(s.code,{children:"Ctrl+C"}),"、",(0,d.jsx)(s.code,{children:"Esc"}),"、",(0,d.jsx)(s.code,{children:"Tab"}),"、方向键、",(0,d.jsx)(s.code,{children:"⌫"}),"、",(0,d.jsx)(s.code,{children:"Enter"}),"、",(0,d.jsx)(s.code,{children:"Shift+Tab"}),"。在 Claude Code 里选菜单、确认权限、打断执行都靠它。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"输入框"}),"，左边的按钮切换两种输入模式："]}),`
`]}),`























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"模式"}),(0,d.jsx)(s.th,{children:"打字时"}),(0,d.jsx)(s.th,{children:"右边按钮"}),(0,d.jsx)(s.th,{children:"适合"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"缓冲（默认）"}),(0,d.jsx)(s.td,{children:"先在输入框里攒着"}),(0,d.jsxs)(s.td,{children:["「上屏」：把文字放进 CLI 的输入框但",(0,d.jsx)(s.strong,{children:"不提交"}),"，确认无误后再按 ",(0,d.jsx)(s.code,{children:"Enter"})]}),(0,d.jsx)(s.td,{children:"写长段文字、用输入法"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"实时"}),(0,d.jsx)(s.td,{children:"每个字立刻送进终端"}),(0,d.jsx)(s.td,{children:"「发送」：送出并回车执行"}),(0,d.jsx)(s.td,{children:"逐键操作、交互式菜单"})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"选好的模式会记在服务器上：同一个会话换台设备打开还是同一个模式，新会话默认沿用最近一次的选择。"}),`
`,(0,d.jsxs)(s.h2,{id:"三端同步",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#三端同步",children:"#"}),"三端同步"]}),`
`,(0,d.jsxs)(s.p,{children:["飞书话题、Web 终端、本机 tmux 看到的是",(0,d.jsx)(s.strong,{children:"同一个"})," CLI 进程。在电脑 tmux 里敲、在手机 Web 终端里敲、在飞书里发消息，效果一样。本机怎么进入会话见 ",(0,d.jsx)(s.a,{href:"/tmux.html",children:"tmux 后端"}),"。"]}),`
`,(0,d.jsxs)(s.h2,{id:"打开后看到提示页",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开后看到提示页",children:"#"}),"打开后看到提示页"]}),`
`,(0,d.jsxs)(s.p,{children:["打开、刷新或恢复终端标签页时，已挂起的会话会保持休眠。已登录 Dashboard 或持有有效操作链接时，点击",(0,d.jsx)(s.strong,{children:"唤醒会话"}),"即可重新进入终端。如果只有只读链接，可以在会话话题里发一条消息唤醒会话，再刷新标签页。"]}),`








































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"提示"}),(0,d.jsx)(s.th,{children:"意思"}),(0,d.jsx)(s.th,{children:"怎么办"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"终端正在启动"}),(0,d.jsx)(s.td,{children:"会话正在恢复终端连接"}),(0,d.jsx)(s.td,{children:"稍等后刷新，或从最新卡片重新打开"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"会话已挂起"}),(0,d.jsx)(s.td,{children:"会话处于休眠状态"}),(0,d.jsxs)(s.td,{children:["若页面显示",(0,d.jsx)(s.strong,{children:"唤醒会话"}),"，点击即可；也可在飞书话题里发一条消息"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"终端暂不可用"}),(0,d.jsx)(s.td,{children:"会话还在，但终端服务暂时恢复不了"}),(0,d.jsxs)(s.td,{children:["稍后再试，或在飞书话题里发 ",(0,d.jsx)(s.code,{children:"/restart"})," 重启 CLI"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"终端链接已失效"}),(0,d.jsx)(s.td,{children:"链接里的凭证对不上了"}),(0,d.jsxs)(s.td,{children:["回飞书，从该会话的",(0,d.jsx)(s.strong,{children:"最新卡片"}),"重新打开"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"该会话已关闭"}),(0,d.jsx)(s.td,{children:"会话已经结束"}),(0,d.jsx)(s.td,{children:"无法再看；需要的话开新话题"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"找不到该会话"}),(0,d.jsx)(s.td,{children:"链接写错，或会话已被删除"}),(0,d.jsx)(s.td,{children:"检查链接"})]})]})]}),`
`,(0,d.jsxs)(s.h2,{id:"self-hosted-xterm",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#self-hosted-xterm",children:"#"}),"内网环境也能打开"]}),`
`,(0,d.jsx)(s.p,{children:"自动的，不用配置。终端页用到的 xterm.js 及其插件由 botmux 自己同源提供（打包在 botmux 里），不再从外部 CDN 加载，所以访问不了公网的内网环境也能正常打开终端。这些是公开的开源库文件，不带任何会话数据。终端页面启动报错时只显示第一条，方便定位。"}),`
`,(0,d.jsxs)(s.h2,{id:"远程访问手机不在同一个网络时",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#远程访问手机不在同一个网络时",children:"#"}),"远程访问（手机不在同一个网络时）"]}),`
`,(0,d.jsxs)(s.p,{children:["默认的终端链接形如 ",(0,d.jsx)(s.code,{children:"http://<本机局域网 IP>:<端口>/s/<会话 ID>"}),"，只有同一网段才能打开。想在外面也能打开，按你的情况选一种："]}),`






























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"你的情况"}),(0,d.jsx)(s.th,{children:"做法"}),(0,d.jsx)(s.th,{children:"链接变成"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["已接入",(0,d.jsx)(s.a,{href:"/platform.html",children:"中心化平台"}),"（开了远程访问并完成绑定）"]}),(0,d.jsx)(s.td,{children:"不用额外配置"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"https://t-<machineId>.<平台域名>/s/<会话 ID>"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"自己用 nginx 等把 Dashboard 反代到一个域名"}),(0,d.jsxs)(s.td,{children:["设 ",(0,d.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})]}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"<你的域名>/s/<会话 ID>"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"botmux 跑在有公网地址的云主机上"}),(0,d.jsxs)(s.td,{children:["设 ",(0,d.jsx)(s.code,{children:"WEB_EXTERNAL_HOST"})]}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"http://<公网地址>:<端口>/s/<会话 ID>"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"botmux 跑在本地，借一台中转机转发"}),(0,d.jsx)(s.td,{children:"见下方「经中转机转发」"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"http://<中转机地址>:<端口>/s/<会话 ID>"})})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["多种同时满足时，优先级是：中心化平台 > ",(0,d.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})," > Devbox 私有短链 > 本机地址。"]}),`
`,(0,d.jsx)(s.p,{children:"走中心化平台时，平台会先让你单点登录：认出是 owner 本人就可以直接操作；其他人只能看，只读页上会显示「owner 登录后可操作 →」。"}),`
`,(0,d.jsxs)(s.p,{children:["环境变量都写在 ",(0,d.jsx)(s.code,{children:"~/.botmux/.env"}),"，改完执行 ",(0,d.jsx)(s.code,{children:"botmux restart"})," 生效。完整说明见 ",(0,d.jsx)(s.a,{href:"/env.html",children:"环境变量"}),"。"]}),`
`,(0,d.jsxs)(s.h3,{id:"经中转机转发",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#经中转机转发",children:"#"}),"经中转机转发"]}),`
`,(0,d.jsx)(s.p,{children:"适用于 botmux 跑在本地电脑，另有一台双方都能访问的机器（云主机、公司内网机都行）。"}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsxs)(s.code,{children:[(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. 让终端链接指向中转机（写进 ~/.botmux/.env，然后 botmux restart）"})}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"WEB_EXTERNAL_HOST"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"=<"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"中转机域名或"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" IP"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,d.jsx)(s.span,{className:"line"}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. 在运行 botmux 的机器上，建立到中转机的反向隧道"})}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"autossh"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -M"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -N"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -R"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 18800:localhost:8800"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" user@relay-host"})]}),`
`,(0,d.jsx)(s.span,{className:"line"}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. 在中转机上，把对外端口桥接到隧道"})}),`
`,(0,d.jsx)(s.span,{className:"line",children:(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#    （sshd 通常默认关掉 GatewayPorts，所以用 socat 在用户态桥接）"})}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"socat"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" TCP-LISTEN:8800,bind=0.0.0.0,reuseaddr,fork"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" TCP:127.0.0.1:18800"})]})]})})}),`
`,(0,d.jsx)(s.p,{children:"端口怎么对应："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["每个 Bot 有一个终端入口端口：第 1 个 Bot 是 ",(0,d.jsx)(s.code,{children:"8800"}),"，第 2 个是 ",(0,d.jsx)(s.code,{children:"8801"}),"，依此类推（基准值可用 ",(0,d.jsx)(s.code,{children:"BOTMUX_WEB_PROXY_BASE_PORT"})," 改）。默认情况下链接里就是这个端口，所以",(0,d.jsx)(s.strong,{children:"中转机要监听同一个端口号"}),"（上例两端都是 ",(0,d.jsx)(s.code,{children:"8800"}),"）。"]}),`
`,(0,d.jsxs)(s.li,{children:["中转机想用别的端口对外（比如本机 ",(0,d.jsx)(s.code,{children:"8800"}),"、中转机 ",(0,d.jsx)(s.code,{children:"9000"}),"）：设 ",(0,d.jsx)(s.code,{children:"WEB_EXTERNAL_PORT=9000"})," 后 ",(0,d.jsx)(s.code,{children:"botmux restart"}),"，链接就改用 ",(0,d.jsx)(s.code,{children:"9000"}),"，上面 socat 改成 ",(0,d.jsx)(s.code,{children:"TCP-LISTEN:9000"}),"。多个 Bot 时它也是基准值：第 N 个 Bot 用 ",(0,d.jsx)(s.code,{children:"9000 + 序号"}),"，和本机端口一一对应，中转机逐个桥接即可。"]}),`
`,(0,d.jsx)(s.li,{children:"终端页面的 WebSocket 和页面同源，TCP 层转发就能透传，不用额外配置。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"把端口开放到更大的网络前，先想清楚谁能访问：拿到只读链接的人都能看终端画面，拿到操作链接的人都能操作。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(h,{...e})}):h(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["zh%2Fweb-terminal.md"]={toc:[{id:"怎么打开",text:"怎么打开",depth:2},{id:"只读和可操作有什么区别",text:"只读和可操作有什么区别",depth:2},{id:"在手机上操作",text:"在手机上操作",depth:2},{id:"三端同步",text:"三端同步",depth:2},{id:"打开后看到提示页",text:"打开后看到提示页",depth:2},{id:"self-hosted-xterm",text:"内网环境也能打开",depth:2},{id:"远程访问手机不在同一个网络时",text:"远程访问（手机不在同一个网络时）",depth:2},{id:"经中转机转发",text:"经中转机转发",depth:3}],title:"Web 终端（可交互）",headingTitle:"Web 终端（可交互）",frontmatter:{}},r.d(s,{},{default:i})}}]);