"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["gt"],{On(e,s,t){t.N(s);var n=t.r("A"),r=t.r("R");function a(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"quickstart",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quickstart",children:"#"}),"Quickstart"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.video,{src:"../img/video-v1-quickstart-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,n.jsx)(s.p,{children:"Follow these 3 steps to add your first AI bot to Lark. If you only use a bot in a group someone else has already set up, you don't need to install anything."}),`
`,(0,n.jsxs)(s.h2,{id:"before-you-start",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#before-you-start",children:"#"}),"Before you start"]}),`
`,(0,n.jsxs)(s.p,{children:["You'll need a Linux / macOS machine, a Lark account, and an AI CLI such as Claude Code or Codex that is ",(0,n.jsx)(s.strong,{children:"installed, signed in, and working in a terminal"}),". See ",(0,n.jsx)(s.a,{href:"/en/prerequisites.html",children:"Prerequisites"})," for tmux and the other requirements."]}),`
`,(0,n.jsxs)(s.h2,{id:"step-1--install",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-1--install",children:"#"}),"Step 1 · Install"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Open a new terminal"})," afterwards so the ",(0,n.jsx)(s.code,{children:"botmux"})," command becomes available. The self-contained program doesn't need Node to run; on Windows, use WSL2."]}),`
`,(0,n.jsxs)(s.p,{children:["You can also run ",(0,n.jsx)(s.code,{children:"npm install -g botmux"})," (Node ≥ 22 is required for installation). Both installation methods provide the same program."]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Mac desktop app"}),": ",(0,n.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/releases",rel:"noopener noreferrer",target:"_blank",children:"GitHub Releases"})," provides a signed and notarized DMG. In the current version, if you've never configured a bot, you still need to complete one command-line initialization with steps 1 and 2 on this page before clicking “Start” in the app. An existing ",(0,n.jsx)(s.code,{children:"~/.botmux"})," configuration opens directly. See ",(0,n.jsx)(s.a,{href:"/en/desktop.html",children:"macOS Desktop App"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"step-2--scan-to-configure-the-bot",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-2--scan-to-configure-the-bot",children:"#"}),"Step 2 · Scan to configure the bot"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"})]})})})}),`
`,(0,n.jsx)(s.p,{children:"Use the arrow keys and Enter to complete these choices:"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Create a Lark app"}),": choose “One-scan create new app,” name the bot, then scan with Lark. botmux configures permissions and publishes the app for you; the person who scans becomes the admin."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Choose a CLI"}),": pick the AI CLI this bot will use. You can type to search."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Choose a working directory"}),": for your first bot, choose the pinned default directory and enter an existing project directory such as ",(0,n.jsx)(s.code,{children:"~/projects/my-app"}),". New topics will start there directly."]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["If you already have an app, enter its App ID and secret manually. Selecting an existing app to fetch its credentials automatically is available for Feishu tenants only; on Lark international, enter the App ID and secret manually instead. If automatic configuration doesn't finish, follow the wizard's instructions and see ",(0,n.jsx)(s.a,{href:"/en/faq.html#manual-open-platform-setup",children:"FAQ · Finish Open Platform setup manually"}),"."]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["Press ",(0,n.jsx)(s.code,{children:"Esc"})," to cancel setup without writing any configuration. Your scan login is remembered on this machine, so adding another bot usually only requires confirming the account."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"step-3--start-and-chat",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-3--start-and-chat",children:"#"}),"Step 3 · Start and chat"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["If the first run asks about “feedback storage,” ",(0,n.jsx)(s.strong,{children:"press Enter to use the default SQLite option"}),". Then in Lark:"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"Create a topic group (a regular group works too), and add your new bot under “Group settings → Group bots.”"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"@ the bot"})," with a message such as “@bot How do I build this project? Please run the tests too.”"]}),`
`,(0,n.jsx)(s.li,{children:"Watch its card update as it works, then continue the conversation in the same session."}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/unified-reply-card-preview.png",alt:"Reply card: in progress and finished"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Do I always need to @ it?"})," Groups require an @ by default; follow-ups can work without one in an eligible active topic. See ",(0,n.jsx)(s.a,{href:"/en/mention-mode.html",children:"Mention policy"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Don't want a group?"})," Just DM the bot."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Want it to start after a reboot?"})," Once everything works, run ",(0,n.jsx)(s.code,{children:"botmux autostart enable"}),". See ",(0,n.jsx)(s.a,{href:"/en/cli-commands.html#autostart",children:"Start on boot"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"what-to-try-next",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-to-try-next",children:"#"}),"What to try next"]}),`
`,(0,n.jsx)(s.p,{children:"Give it a few everyday tasks:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"“Fix this error and add a test for it.”"}),`
`,(0,n.jsx)(s.li,{children:"“Summarize the changes made to this project over the past week.”"}),`
`,(0,n.jsxs)(s.li,{children:["“Every weekday morning, report this group's open tasks and risks.” (",(0,n.jsx)(s.a,{href:"/en/schedule.html",children:"Scheduled tasks"}),")"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["See ",(0,n.jsx)(s.a,{href:"/en/index.html#everyday-uses",children:"Everyday uses on the documentation home"})," for more ideas."]}),`
`,(0,n.jsxs)(s.h2,{id:"no-response-check-these-two-commands",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#no-response-check-these-two-commands",children:"#"}),"No response? Check these two commands"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Is the service running?"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" logs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"     # Connection, permission, and CLI startup errors"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["Remember to @ the bot in a group, and run ",(0,n.jsx)(s.code,{children:"botmux restart"})," after changing configuration. For the full guide, see ",(0,n.jsx)(s.a,{href:"/en/faq.html#the-bot-doesnt-reply",children:"FAQ · The bot doesn't reply"})," and ",(0,n.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common Pitfalls"}),"."]}),`
`,(0,n.jsxs)(s.h2,{id:"advanced-configuration-when-you-need-it",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-configuration-when-you-need-it",children:"#"}),"Advanced configuration, when you need it"]}),`

































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"I want to…"}),(0,n.jsx)(s.th,{children:"Reference"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Add bots from scripts or use botmux locally only"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/en/cli-commands.html#scripted-setup",children:"CLI Commands · Scripted setup"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Add permissions beyond the built-in list"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/en/cli-commands.html#extra-scopes",children:"CLI Commands · Extra scopes"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Set a first-launch welcome message"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/en/bots-json.html#welcome-message",children:"bots.json · Welcome message"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Finish app setup manually or configure optional events"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"/en/faq.html#manual-open-platform-setup",children:"FAQ · Manual setup"})," · ",(0,n.jsx)(s.a,{href:"/en/faq.html#optional-events",children:"Optional events"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Upgrade, install a specific version, or update a source install"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/en/cli-commands.html#upgrade",children:"CLI Commands · Upgrade"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Change feedback storage"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/en/feedback-storage.html",children:"Feedback storage and migration"})})]})]})]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["en%2Fquickstart.md"]={toc:[{id:"before-you-start",text:"Before you start",depth:2},{id:"step-1--install",text:"Step 1 · Install",depth:2},{id:"step-2--scan-to-configure-the-bot",text:"Step 2 · Scan to configure the bot",depth:2},{id:"step-3--start-and-chat",text:"Step 3 · Start and chat",depth:2},{id:"what-to-try-next",text:"What to try next",depth:2},{id:"no-response-check-these-two-commands",text:"No response? Check these two commands",depth:2},{id:"advanced-configuration-when-you-need-it",text:"Advanced configuration, when you need it",depth:2}],title:"Quickstart",headingTitle:"Quickstart",frontmatter:{}},t.d(s,{},{default:i})}}]);