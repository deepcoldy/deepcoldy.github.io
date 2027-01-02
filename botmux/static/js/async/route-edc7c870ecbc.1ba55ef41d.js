"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["4h"],{qK(e,n,s){s.N(n);var t=s.r("A"),i=s.r("R");function r(e){let n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(n.h1,{id:"agent-workbench",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#agent-workbench",children:"#"}),"Agent Workbench"]}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.video,{src:"../img/video-v7-dashboard-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,t.jsxs)(n.p,{children:['The Workbench (shown as 驾驶舱, "Cockpit", in the Dashboard) is the part of the ',(0,t.jsx)(n.a,{href:"/en/dashboard.html",children:"Dashboard"})," built for ",(0,t.jsx)(n.strong,{children:"keeping an eye on many AI sessions at once"}),": the left side lists every session on this machine, the right side shows the terminal of the one you pick. You can see at a glance which session just finished and which one is stuck waiting for you."]}),`
`,(0,t.jsxs)(n.p,{children:['The "Open Workbench" button on the Lark ',(0,t.jsx)(n.code,{children:"/dashboard"})," card and the ",(0,t.jsx)(n.code,{children:"工作台: …"})," link printed by ",(0,t.jsx)(n.code,{children:"botmux dashboard"})," both open it."]}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.img,{src:"/img/workbench-overview.png",alt:"The Workbench: session list on the left, terminal on the right"})}),`
`,(0,t.jsx)(n.p,{children:"Good for:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["Running several topics at once and wanting to know ",(0,t.jsx)(n.strong,{children:"who's done and who's waiting on you"}),", without digging through Lark groups."]}),`
`,(0,t.jsxs)(n.li,{children:["Watching a session's ",(0,t.jsx)(n.strong,{children:"live terminal"}),", and typing into it when needed."]}),`
`,(0,t.jsx)(n.li,{children:"A quick progress check from your phone."}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"how-to-open-it",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-open-it",children:"#"}),"How to open it"]}),`






























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Entry"}),(0,t.jsx)(n.th,{children:"What to do"}),(0,t.jsx)(n.th,{children:"Notes"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Dashboard sidebar"}),(0,t.jsx)(n.td,{children:"Click 驾驶舱 (Cockpit)"}),(0,t.jsx)(n.td,{children:"Keeps the Dashboard top bar and sidebar"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Lark card"}),(0,t.jsxs)(n.td,{children:["As an admin, send ",(0,t.jsx)(n.code,{children:"/dashboard"}),' in Lark; the bot DMs you an overview card. Click "Open Workbench"']}),(0,t.jsx)(n.td,{children:"On desktop it opens as a tab inside Lark (right-click to pin); on mobile it opens the web page"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Command line"}),(0,t.jsxs)(n.td,{children:["Run ",(0,t.jsx)(n.code,{children:"botmux dashboard"})," on the machine and copy the ",(0,t.jsx)(n.code,{children:"工作台: …"})," line"]}),(0,t.jsx)(n.td,{children:"Handy as a bookmark"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Standing link"}),(0,t.jsx)(n.td,{children:'In the Workbench\'s appearance menu, click "Standing link" and copy it'}),(0,t.jsx)(n.td,{children:'See "A long-term entry" below'})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:["When opened from a ",(0,t.jsx)(n.strong,{children:"direct entry"})," like the card, the command line, or the standing link, the Workbench fills the whole screen without the Dashboard sidebar."]}),`
`,(0,t.jsxs)(n.h2,{id:"the-session-list",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-session-list",children:"#"}),"The session list"]}),`
`,(0,t.jsx)(n.p,{children:"By default the list is split into three groups by status:"}),`





















`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Group"}),(0,t.jsx)(n.th,{children:"What's in it"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"待你处理 (Needs you)"}),(0,t.jsx)(n.td,{children:'Sessions that need you to act (see below), plus sessions the bot just finished that you haven\'t opened yet (marked "有新回复", new reply)'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"进行中 (Active)"}),(0,t.jsx)(n.td,{children:"Sessions that are still alive"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"最近 (Recent)"}),(0,t.jsx)(n.td,{children:"Sessions that ended or went dormant"})]})]})]}),`
`,(0,t.jsx)(n.p,{children:'Common reasons a session lands in "Needs you":'}),`

































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Shown on the row"}),(0,t.jsx)(n.th,{children:"Meaning"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"有新回复 (New reply)"}),(0,t.jsx)(n.td,{children:"The bot finished and you haven't looked yet"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Agent 请求协助 (Agent asks for help)"}),(0,t.jsx)(n.td,{children:"The AI is calling you"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"需要选择仓库 (Pick a repo)"}),(0,t.jsx)(n.td,{children:"The session has no working directory yet"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"终端有待确认的提示 (Prompt waiting in terminal)"}),(0,t.jsx)(n.td,{children:"The CLI is showing a confirmation and waiting for your choice"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"待启动 (Queued)"}),(0,t.jsx)(n.td,{children:"Waiting in line, not started yet"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"用量已达上限 (Usage limit hit)"}),(0,t.jsx)(n.td,{children:"The CLI ran out of quota"})]})]})]}),`
`,(0,t.jsx)(n.p,{children:'Opening a session counts as seeing it, and "New reply" goes away.'}),`
`,(0,t.jsx)(n.p,{children:"Everyday actions:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Change grouping"}),": the dropdown at the top of the list offers status, bot, location, type, CLI, last active, and Worktree. Your choice is remembered."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Search"}),": press ",(0,t.jsx)(n.code,{children:"/"})," to jump to the search box."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Move with the keyboard"}),": ",(0,t.jsx)(n.code,{children:"j"})," / ",(0,t.jsx)(n.code,{children:"k"})," or the arrow keys."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Resize / collapse the list"}),": drag the bar on the list's right edge, or click ",(0,t.jsx)(n.code,{children:"«"})," to collapse it."]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:"Each row has a few quick buttons on the right:"}),`

























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Button"}),(0,t.jsx)(n.th,{children:"What it does"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"聊天 (Chat)"}),(0,t.jsx)(n.td,{children:"Opens the chat this session lives in, in Lark"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"定位 (Locate)"}),(0,t.jsx)(n.td,{children:"Topic sessions only. Has the bot @ you in the original topic so you can jump back from the Lark notification. After one use it's disabled for 30 seconds"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"跳转 (Jump)"}),(0,t.jsx)(n.td,{children:"Topic sessions only, and only when the original topic link is known. Jumps straight to the topic in Lark"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"终端 (Terminal)"}),(0,t.jsx)(n.td,{children:"Opens this session's terminal on the right (usually read-only, see below)"})]})]})]}),`
`,(0,t.jsxs)(n.h2,{id:"watch-the-terminal-type-into-it",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#watch-the-terminal-type-into-it",children:"#"}),"Watch the terminal, type into it"]}),`
`,(0,t.jsxs)(n.p,{children:['Click "Terminal" on a row and the right side shows that session\'s live terminal, the same view as the ',(0,t.jsx)(n.a,{href:"/en/web-terminal.html",children:"Web terminal"}),"."]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["It starts ",(0,t.jsx)(n.strong,{children:"read-only"}),": you can watch without typing anything by accident."]}),`
`,(0,t.jsx)(n.li,{children:'To type: click "接管输入" (Take over input) in the terminal title bar. The title bar then shows when your control expires; click "释放输入" (Release input) when you\'re done.'}),`
`,(0,t.jsx)(n.li,{children:"Some identities aren't allowed to take over. In that case the button isn't shown and the hint says the current identity can't take over input."}),`
`,(0,t.jsx)(n.li,{children:"If you signed in through the central platform as the owner, you can type as soon as the terminal opens (the hint says so); no takeover needed."}),`
`,(0,t.jsx)(n.li,{children:'"新标签页打开" (Open in new tab) opens the terminal in its own browser tab.'}),`
`,(0,t.jsx)(n.li,{children:'"关闭终端 ✕" (Close terminal) hides the terminal pane.'}),`
`]}),`
`,(0,t.jsx)(n.p,{children:'To chat with the AI the way you do in Lark, click "Chat" on the row and continue in Lark. The Workbench doesn\'t duplicate a chat box.'}),`
`,(0,t.jsxs)(n.h2,{id:"on-your-phone",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#on-your-phone",children:"#"}),"On your phone"]}),`
`,(0,t.jsxs)(n.p,{children:["On narrow screens (like a phone), the Workbench turns into ",(0,t.jsx)(n.strong,{children:"one page at a time"}),":"]}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsx)(n.li,{children:"You first see the session list."}),`
`,(0,t.jsxs)(n.li,{children:['Tap a session to open its detail page. The top bar switches between "终端" (Terminal) and "信息" (Info); if the session registered a web preview with ',(0,t.jsx)(n.code,{children:"botmux preview <port>"}),', there\'s also "网页" (Web).']}),`
`,(0,t.jsx)(n.li,{children:'Tap "‹ 会话列表" (Session list) at the top left to go back.'}),`
`]}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.img,{src:"/img/workbench-mobile-list.png",alt:"Session list on a phone"})}),`
`,(0,t.jsx)(n.p,{children:"On the phone the terminal is a read-only view by default; to type, use a computer (a few identities can type on the phone too, and the terminal hint says so)."}),`
`,(0,t.jsx)(n.p,{children:'To put the Workbench on your home screen: open it in your phone\'s browser and choose "Add to Home Screen". The icon then opens straight into the session list.'}),`
`,(0,t.jsxs)(n.h3,{id:"session-dock-slim-view",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-dock-slim-view",children:"#"}),"Session dock (slim view)"]}),`
`,(0,t.jsxs)(n.p,{children:["The session dock is a narrow version of the Workbench for tight spots such as a sidebar. Its address is ",(0,t.jsx)(n.code,{children:"<your Dashboard address>/workbench/dock"}),". It has only the session list plus a few buttons: open the full Workbench, open the chat, terminal link, and web link. The terminal and web preview are viewed in the full Workbench or a new tab."]}),`
`,(0,t.jsxs)(n.h2,{id:"appearance",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#appearance",children:"#"}),"Appearance"]}),`
`,(0,t.jsxs)(n.p,{children:["On desktop click ",(0,t.jsx)(n.code,{children:"⋯"}),' at the top right → "Appearance"; on the phone tap ',(0,t.jsx)(n.code,{children:"◐"})," at the top of the list."]}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.img,{src:"/img/workbench-appearance-menu.png",alt:"Appearance menu"})}),`

























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Option"}),(0,t.jsx)(n.th,{children:"Values"}),(0,t.jsx)(n.th,{children:"Notes"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Theme"}),(0,t.jsx)(n.td,{children:"Ink, Slate, Graphite, Frost"}),(0,t.jsx)(n.td,{children:"Ink / Slate / Graphite are three dark themes; Frost is the light one"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Light or dark"}),(0,t.jsx)(n.td,{children:"System, Light, Dark"}),(0,t.jsx)(n.td,{children:"Light always uses Frost; Dark uses the dark theme you picked; System switches between the two automatically"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Terminal"}),(0,t.jsx)(n.td,{children:"Reader, Classic"}),(0,t.jsx)(n.td,{children:"Reader: muted colours and roomier line spacing for long sessions; Classic: the terminal exactly as it comes"})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"The default is Slate + Classic. The terminal title bar also has a Reader / Classic switch close at hand."}),`
`,(0,t.jsx)(n.p,{children:"Appearance is saved in the current browser, so a different device or browser needs its own choice. The first time you open the Workbench, light/dark follows your Dashboard setting."}),`
`,(0,t.jsxs)(n.h2,{id:"a-long-term-entry-the-standing-link",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-long-term-entry-the-standing-link",children:"#"}),"A long-term entry: the standing link"]}),`
`,(0,t.jsxs)(n.p,{children:["For a Workbench link you can ",(0,t.jsx)(n.strong,{children:"bookmark and keep using"}),":"]}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:["Sign in to the Dashboard with the link printed by ",(0,t.jsx)(n.code,{children:"botmux dashboard"})," (this is the local admin identity)."]}),`
`,(0,t.jsxs)(n.li,{children:["Open the Workbench and click ",(0,t.jsx)(n.code,{children:"⋯"}),' → "Standing link" (on the phone it\'s in the ',(0,t.jsx)(n.code,{children:"◐"})," panel)."]}),`
`,(0,t.jsx)(n.li,{children:'Click "Copy" and save it as a browser bookmark.'}),`
`]}),`
`,(0,t.jsx)(n.p,{children:"Things to know:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:['"Standing link" ',(0,t.jsx)(n.strong,{children:"only shows for the local admin"}),". Identities signed in through the central platform or Lark single sign-on don't see it."]}),`
`,(0,t.jsxs)(n.li,{children:["This link, like the link behind the card's \"Open Workbench\" button, carries the Dashboard's long-lived token: it doesn't expire, survives ",(0,t.jsx)(n.code,{children:"botmux restart"}),", and can be opened again and again on desktop and phone."]}),`
`,(0,t.jsxs)(n.li,{children:["If you suspect it leaked, run ",(0,t.jsx)(n.code,{children:"botmux dashboard rotate"})," on the machine. Once the token changes, every old link (including card buttons already sent) stops working immediately; just fetch the standing link again."]}),`
`,(0,t.jsx)(n.li,{children:"If the small print under the card says the Dashboard credential is unavailable, that button link carries no sign-in and you'll need to log in after it opens."}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"phone-wont-load-it-use-the-self-check-page",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#phone-wont-load-it-use-the-self-check-page",children:"#"}),"Phone won't load it? Use the self-check page"]}),`
`,(0,t.jsx)(n.p,{children:"If the Workbench is blank on your phone or the terminal never shows up, while your computer works fine, open this in the phone's browser:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,t.jsx)(n.code,{children:(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"<your Dashboard address>/workbench-doctor"})})})})}),`
`,(0,t.jsxs)(n.p,{children:["The page ",(0,t.jsx)(n.strong,{children:"needs no sign-in"}),". It runs a series of checks on its own, waiting at most 8 seconds for each:"]}),`





























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Check"}),(0,t.jsx)(n.th,{children:"What it tells you"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Device info, page address, device time"}),(0,t.jsx)(n.td,{children:"Which browser and which address you're on"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Service version"}),(0,t.jsx)(n.td,{children:"If it differs from what your computer sees, the phone is using a stale cache"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Session list API"}),(0,t.jsx)(n.td,{children:"A failure means your sign-in (cookie) isn't being sent"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Terminal link, terminal page"}),(0,t.jsx)(n.td,{children:"Whether the terminal address can be fetched and reached from the phone's network"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Live connection (two paths)"}),(0,t.jsx)(n.td,{children:"Whether the WebSocket the terminal needs can be established"})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"When it's done, take a screenshot and send it to the bot or your maintainer; it shows whether the problem is the network, the sign-in, or a stale cache. The page never shows any token or secret, so the screenshot is safe to share."}),`
`,(0,t.jsxs)(n.p,{children:["To check one specific session, add ",(0,t.jsx)(n.code,{children:"?session=<session ID>"})," to the address."]}),`
`,(0,t.jsxs)(n.h2,{id:"faq",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"The phone says the terminal's live connection couldn't be established?"}),`
Lark's in-app browser on iOS often blocks unencrypted live connections. Tap `,(0,t.jsx)(n.code,{children:"⋯"}),' at the top right in Lark, choose "Open in browser", and try in the system browser, or look on a computer.']}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:'No "Locate" or "Jump" on a row?'}),`
Both only appear for topic sessions, and "Jump" also needs the bot to know the original topic link. Group and DM sessions only have "Chat" and "Terminal".`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:'The selected session says "会话不存在" (session not found)?'}),`
It has ended or been cleaned up. Pick another one from the list.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:'Why don\'t I see "Standing link"?'}),`
Only the local admin, signed in with the link from `,(0,t.jsx)(n.code,{children:"botmux dashboard"})," (or the card button), sees it."]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...i.R(),...e.components};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["en%2Fworkbench.md"]={toc:[{id:"how-to-open-it",text:"How to open it",depth:2},{id:"the-session-list",text:"The session list",depth:2},{id:"watch-the-terminal-type-into-it",text:"Watch the terminal, type into it",depth:2},{id:"on-your-phone",text:"On your phone",depth:2},{id:"session-dock-slim-view",text:"Session dock (slim view)",depth:3},{id:"appearance",text:"Appearance",depth:2},{id:"a-long-term-entry-the-standing-link",text:"A long-term entry: the standing link",depth:2},{id:"phone-wont-load-it-use-the-self-check-page",text:"Phone won't load it? Use the self-check page",depth:2},{id:"faq",text:"FAQ",depth:2}],title:"Agent Workbench",headingTitle:"Agent Workbench",frontmatter:{}},s.d(n,{},{default:h})}}]);