"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[5],{dp(e,s,n){n.N(s);var t=n.r("A"),r=n.r("R");function i(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"web-terminal-interactive",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#web-terminal-interactive",children:"#"}),"Web Terminal (interactive)"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.video,{src:"../img/video-v2-daily-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,t.jsx)(s.p,{children:"Every session has a browser-based terminal: open it to watch the CLI live, and if you have permission, type into it directly. It works on desktop, tablet, and phone."}),`
`,(0,t.jsxs)(s.p,{children:["The one exception is the ZMX backend, which has no Web Terminal. Run ",(0,t.jsx)(s.code,{children:"botmux list"})," or ",(0,t.jsx)(s.code,{children:"zmx attach"})," on the host instead; see ",(0,t.jsx)(s.a,{href:"/en/zmx.html",children:"ZMX backend"}),"."]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780033301701_web_terminal.gif",alt:"Web Terminal"})}),`
`,(0,t.jsxs)(s.h2,{id:"how-to-open-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-open-it",children:"#"}),"How to open it"]}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"You want to"}),(0,t.jsx)(s.th,{children:"Do this"}),(0,t.jsx)(s.th,{children:"You get"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"See what the CLI is doing"}),(0,t.jsx)(s.td,{children:'Click "🖥️ Terminal", the first primary button on the streaming status card (standalone cards such as the session card still show the full "🖥️ Open Web Terminal")'}),(0,t.jsx)(s.td,{children:"Read-only terminal"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Operate the CLI yourself"}),(0,t.jsx)(s.td,{children:'Click "🔑 Get Write Link" on the card'}),(0,t.jsx)(s.td,{children:"Writable terminal, sent to you privately"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The card isn't handy"}),(0,t.jsxs)(s.td,{children:["Send ",(0,t.jsx)(s.code,{children:"/term"})," in the topic"]}),(0,t.jsx)(s.td,{children:"Writable terminal, sent to you privately"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Look from the Dashboard"}),(0,t.jsx)(s.td,{children:'"Open read-only terminal" / "Take over terminal" on the Sessions page'}),(0,t.jsxs)(s.td,{children:["See ",(0,t.jsx)(s.a,{href:"/en/dashboard.html",children:"Dashboard"})]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["A write link ",(0,t.jsx)(s.strong,{children:"never shows up in the group"}),': in a regular group you get a "visible only to you" card; in topic groups, direct chats, or if that fails, it\'s sent to you by direct message. Clicking the button shows a "write link sent privately" toast; with ',(0,t.jsx)(s.code,{children:"/term"}),', if it went by DM, the topic gets a short note saying so. Only people with operate permission (usually the bot admins) can get one; anyone else sees a "no permission" toast. See ',(0,t.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"read-only-vs-writable",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#read-only-vs-writable",children:"#"}),"Read-only vs writable"]}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{}),(0,t.jsx)(s.th,{children:"Read-only terminal"}),(0,t.jsx)(s.th,{children:"Writable terminal"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Watch live output, scroll back"}),(0,t.jsx)(s.td,{children:"Yes"}),(0,t.jsx)(s.td,{children:"Yes"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Type, press keys, pick menu items"}),(0,t.jsx)(s.td,{children:'No (a "read-only" banner shows at the top)'}),(0,t.jsx)(s.td,{children:"Yes"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Who can open it"}),(0,t.jsx)(s.td,{children:"Anyone who has the link can watch"}),(0,t.jsx)(s.td,{children:"Anyone who has the link can operate, so don't share it"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Still works after a restart"}),(0,t.jsx)(s.td,{children:"Yes, links on old cards keep working"}),(0,t.jsx)(s.td,{children:"Yes"})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Notes:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The link carries an access credential, so ",(0,t.jsx)(s.strong,{children:"forwarding a link hands over view (or operate) access"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["To let everyone in a group operate the terminal directly, enable ",(0,t.jsx)(s.code,{children:"writableTerminalLinkInCard"}),' on the bot. The card then gets a "🖥️ Open Writable Web Terminal" button that anyone who can see the card can use. Only turn it on in trusted groups; see ',(0,t.jsx)(s.a,{href:"/en/cards.html",children:"Cards"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"using-it-on-a-phone",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#using-it-on-a-phone",children:"#"}),"Using it on a phone"]}),`
`,(0,t.jsx)(s.p,{children:"When you open a writable terminal on a phone or tablet, an input bar appears at the bottom:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Shortcut row"})," (swipe sideways): ",(0,t.jsx)(s.code,{children:"Paste"}),", ",(0,t.jsx)(s.code,{children:"Ctrl+C"}),", ",(0,t.jsx)(s.code,{children:"Esc"}),", ",(0,t.jsx)(s.code,{children:"Tab"}),", arrow keys, ",(0,t.jsx)(s.code,{children:"⌫"}),", ",(0,t.jsx)(s.code,{children:"Enter"}),", ",(0,t.jsx)(s.code,{children:"Shift+Tab"}),". Use it to pick menu items, confirm permissions in Claude Code, or interrupt a run."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Input box"}),", with a button on the left that switches between two input modes:"]}),`
`]}),`























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Mode (on-screen label)"}),(0,t.jsx)(s.th,{children:"While you type"}),(0,t.jsx)(s.th,{children:"Button on the right"}),(0,t.jsx)(s.th,{children:"Good for"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Buffer (缓冲, default)"}),(0,t.jsx)(s.td,{children:"Text stays in the input box"}),(0,t.jsxs)(s.td,{children:['上屏 ("put on screen"): places the text in the CLI\'s input box ',(0,t.jsx)(s.strong,{children:"without submitting"}),"; press ",(0,t.jsx)(s.code,{children:"Enter"})," when it looks right"]}),(0,t.jsx)(s.td,{children:"Longer text, IME input"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Live (实时)"}),(0,t.jsx)(s.td,{children:"Every keystroke goes straight to the terminal"}),(0,t.jsx)(s.td,{children:'发送 ("send"): sends and presses Enter'}),(0,t.jsx)(s.td,{children:"Key-by-key work, interactive menus"})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"The chosen mode is saved on the server: the same session opens in the same mode on any device, and new sessions start with the most recent choice."}),`
`,(0,t.jsxs)(s.h2,{id:"three-way-sync",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#three-way-sync",children:"#"}),"Three-way sync"]}),`
`,(0,t.jsxs)(s.p,{children:["The Lark topic, the Web Terminal, and the host's tmux all show the ",(0,t.jsx)(s.strong,{children:"same"})," CLI process. Typing in tmux on your computer, typing in the Web Terminal on your phone, and sending a message in Lark all have the same effect. To enter a session on the host, see ",(0,t.jsx)(s.a,{href:"/en/tmux.html",children:"tmux backend"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"if-you-see-a-status-page",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#if-you-see-a-status-page",children:"#"}),"If you see a status page"]}),`
`,(0,t.jsxs)(s.p,{children:["Opening, refreshing, or restoring a terminal tab leaves a suspended session asleep. If you are signed in to the Dashboard or have a valid write link, click ",(0,t.jsx)(s.strong,{children:"Wake session"})," to reopen the terminal. With only a read-only link, send a message in the session's topic to wake it, then refresh the tab."]}),`








































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Message"}),(0,t.jsx)(s.th,{children:"Meaning"}),(0,t.jsx)(s.th,{children:"What to do"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Terminal is starting"}),(0,t.jsx)(s.td,{children:"The session is restoring its terminal"}),(0,t.jsx)(s.td,{children:"Wait and refresh, or reopen from the latest card"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Session suspended"}),(0,t.jsx)(s.td,{children:"The session is asleep"}),(0,t.jsxs)(s.td,{children:["Click ",(0,t.jsx)(s.strong,{children:"Wake session"})," if the button appears, or send a message in the Lark topic"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Terminal unavailable"}),(0,t.jsx)(s.td,{children:"The session still exists, but its terminal can't be restored right now"}),(0,t.jsxs)(s.td,{children:["Try again later, or send ",(0,t.jsx)(s.code,{children:"/restart"})," in the Lark topic to restart the CLI"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Terminal link expired"}),(0,t.jsx)(s.td,{children:"The credential in the link no longer matches"}),(0,t.jsxs)(s.td,{children:["Go back to Lark and reopen from the session's ",(0,t.jsx)(s.strong,{children:"latest card"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"This session is closed"}),(0,t.jsx)(s.td,{children:"The session has ended"}),(0,t.jsx)(s.td,{children:"Can't be viewed anymore; start a new topic if needed"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Session not found"}),(0,t.jsx)(s.td,{children:"The link is wrong, or the session was deleted"}),(0,t.jsx)(s.td,{children:"Check the link"})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"self-hosted-xterm",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#self-hosted-xterm",children:"#"}),"Works on networks without internet access"]}),`
`,(0,t.jsx)(s.p,{children:"Automatic, nothing to configure. The xterm.js library and its add-ons used by the terminal page are served by botmux itself from the same origin (bundled with botmux) instead of an external CDN, so the terminal opens fine on internal networks that can't reach the internet. They are public open-source library files and carry no session data. If the terminal page fails to start, only the first error is shown, which makes it easier to pin down."}),`
`,(0,t.jsxs)(s.h2,{id:"remote-access-when-your-phone-is-on-another-network",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remote-access-when-your-phone-is-on-another-network",children:"#"}),"Remote access (when your phone is on another network)"]}),`
`,(0,t.jsxs)(s.p,{children:["By default a terminal link looks like ",(0,t.jsx)(s.code,{children:"http://<host LAN IP>:<port>/s/<session ID>"})," and only works from the same subnet. To open it from elsewhere, pick the option that fits:"]}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Your setup"}),(0,t.jsx)(s.th,{children:"Do this"}),(0,t.jsx)(s.th,{children:"The link becomes"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Connected to the ",(0,t.jsx)(s.a,{href:"/en/platform.html",children:"central platform"})," (remote access on and bound)"]}),(0,t.jsx)(s.td,{children:"Nothing extra"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"https://t-<machineId>.<platform domain>/s/<session ID>"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"You reverse-proxy the Dashboard to a domain with nginx or similar"}),(0,t.jsxs)(s.td,{children:["Set ",(0,t.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})]}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"<your domain>/s/<session ID>"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"botmux runs on a cloud host with a public address"}),(0,t.jsxs)(s.td,{children:["Set ",(0,t.jsx)(s.code,{children:"WEB_EXTERNAL_HOST"})]}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"http://<public address>:<port>/s/<session ID>"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"botmux runs locally and you forward through a relay host"}),(0,t.jsx)(s.td,{children:'See "Forwarding through a relay host" below'}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"http://<relay address>:<port>/s/<session ID>"})})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["If more than one applies, the order is: central platform > ",(0,t.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})," > Devbox private short link > local address."]}),`
`,(0,t.jsx)(s.p,{children:'Through the central platform you sign in with single sign-on first: if you\'re recognized as the owner you can operate right away; everyone else gets read-only, and the read-only page shows an "owner sign in to operate →" link.'}),`
`,(0,t.jsxs)(s.p,{children:["Environment variables go in ",(0,t.jsx)(s.code,{children:"~/.botmux/.env"}),"; run ",(0,t.jsx)(s.code,{children:"botmux restart"})," afterwards. Full reference: ",(0,t.jsx)(s.a,{href:"/en/env.html",children:"Environment variables"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"forwarding-through-a-relay-host",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#forwarding-through-a-relay-host",children:"#"}),"Forwarding through a relay host"]}),`
`,(0,t.jsx)(s.p,{children:"Use this when botmux runs on your local machine and there's another machine both sides can reach (a cloud host or a corporate-intranet machine)."}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. Point terminal links at the relay host (write to ~/.botmux/.env, then botmux restart)"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"WEB_EXTERNAL_HOST"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"=<"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"relay"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" host"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" domain"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" or"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" I"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"P"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. On the machine running botmux, open a reverse tunnel to the relay host"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"autossh"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -M"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -N"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -R"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 18800:localhost:8800"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" user@relay-host"})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. On the relay host, bridge the public port onto the tunnel"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#    (sshd usually disables GatewayPorts by default, so bridge in user space with socat)"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"socat"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" TCP-LISTEN:8800,bind=0.0.0.0,reuseaddr,fork"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" TCP:127.0.0.1:18800"})]})]})})}),`
`,(0,t.jsx)(s.p,{children:"How ports map:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Each bot has one terminal entry port: the 1st bot uses ",(0,t.jsx)(s.code,{children:"8800"}),", the 2nd ",(0,t.jsx)(s.code,{children:"8801"}),", and so on (change the base with ",(0,t.jsx)(s.code,{children:"BOTMUX_WEB_PROXY_BASE_PORT"}),"). By default the link uses that port, so ",(0,t.jsx)(s.strong,{children:"the relay host must listen on the same port number"})," (both ends use ",(0,t.jsx)(s.code,{children:"8800"})," above)."]}),`
`,(0,t.jsxs)(s.li,{children:["To expose a different port on the relay host (e.g. ",(0,t.jsx)(s.code,{children:"8800"})," locally, ",(0,t.jsx)(s.code,{children:"9000"})," on the relay): set ",(0,t.jsx)(s.code,{children:"WEB_EXTERNAL_PORT=9000"})," and ",(0,t.jsx)(s.code,{children:"botmux restart"}),"; links switch to ",(0,t.jsx)(s.code,{children:"9000"})," and the socat line becomes ",(0,t.jsx)(s.code,{children:"TCP-LISTEN:9000"}),". With several bots it's also a base: the Nth bot uses ",(0,t.jsx)(s.code,{children:"9000 + index"}),", matching the local ports one-to-one, and the relay bridges each one."]}),`
`,(0,t.jsx)(s.li,{children:"The terminal page's WebSocket is same-origin with the page, so TCP-level forwarding passes it through with no extra config."}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"Before opening the port to a wider network, think about who can reach it: anyone with a read-only link can watch the terminal, and anyone with a write link can operate it."})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fweb-terminal.md"]={toc:[{id:"how-to-open-it",text:"How to open it",depth:2},{id:"read-only-vs-writable",text:"Read-only vs writable",depth:2},{id:"using-it-on-a-phone",text:"Using it on a phone",depth:2},{id:"three-way-sync",text:"Three-way sync",depth:2},{id:"if-you-see-a-status-page",text:"If you see a status page",depth:2},{id:"self-hosted-xterm",text:"Works on networks without internet access",depth:2},{id:"remote-access-when-your-phone-is-on-another-network",text:"Remote access (when your phone is on another network)",depth:2},{id:"forwarding-through-a-relay-host",text:"Forwarding through a relay host",depth:3}],title:"Web Terminal (interactive)",headingTitle:"Web Terminal (interactive)",frontmatter:{}},n.d(s,{},{default:o})}}]);