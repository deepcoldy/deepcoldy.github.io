"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["ww"],{p(e,s,n){n.N(s);var t=n.r("A"),r=n.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"common-pitfalls-and-how-to-avoid-them",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-pitfalls-and-how-to-avoid-them",children:"#"}),"Common Pitfalls and How to Avoid Them"]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["Problems that keep coming up in the community, roughly ordered by how common they are. ",(0,t.jsx)(s.strong,{children:"If something misbehaves after installing or upgrading, scan this page first"})," — it is most likely a known issue. Not sure where to start? Jump to ",(0,t.jsx)(s.a,{href:"#general-troubleshooting-approach",children:"General troubleshooting approach"})," at the end."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"find-it-by-symptom",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#find-it-by-symptom",children:"#"}),"Find it by symptom"]}),`









































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"What you see"}),(0,t.jsx)(s.th,{children:"Which section to read"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["The group gets no messages, the CLI seems to quit mid-session, ",(0,t.jsx)(s.code,{children:"botmux history"})," returns 400"]}),(0,t.jsx)(s.td,{children:"Bot permissions / app creation"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"botmux: command not found"}),", install fails, start is refused"]}),(0,t.jsx)(s.td,{children:"Environment / installation"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:'The topic says the CLI is "stuck on folder trust / sign-in / update confirmation"'}),(0,t.jsx)(s.td,{children:"Environment / installation → first launch stuck on a dialog"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"API Error 403"}),", gateway token errors"]}),(0,t.jsx)(s.td,{children:"Lost environment variables"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Startup fails right away, drops into a shell, ",(0,t.jsx)(s.code,{children:"unknown option"})]}),(0,t.jsx)(s.td,{children:"Custom wrapper / gateway integration"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The model answered in the terminal but nothing reached Lark"}),(0,t.jsx)(s.td,{children:"Input / submission"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The bot works on and off, a killed session comes back"}),(0,t.jsx)(s.td,{children:"Processes / connections"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The Dashboard won't open"}),(0,t.jsx)(s.td,{children:"Dashboard / security"})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"bot-permissions--app-creation-most-common",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bot-permissions--app-creation-most-common",children:"#"}),"Bot permissions / app creation (most common)"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Symptoms"}),' vary: the CLI seems to "quit mid-session", the group gets no messages, ',(0,t.jsx)(s.code,{children:"botmux history"})," returns 400… The root cause is usually incomplete bot permissions. It typically comes from one of three things: reusing a bot from an old app, not creating the app with the latest ",(0,t.jsx)(s.code,{children:"botmux setup"})," QR flow, or missing permissions when creating the app by hand."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Fix"}),": use the latest ",(0,t.jsx)(s.code,{children:"botmux setup"})," to ",(0,t.jsx)(s.strong,{children:"recreate"})," the app by QR code. It configures every permission and publishes a version for you. Don't reuse a bot from an old app, and don't skip permissions when creating one by hand."]}),`
`,(0,t.jsxs)(s.h2,{id:"environment--installation",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#environment--installation",children:"#"}),"Environment / installation"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"botmux: command not found"})," right after installing"]}),": ",(0,t.jsx)(s.code,{children:"~/.botmux/bin"})," isn't on PATH yet. Both the curl and npm installs write it into your current shell's startup file (such as ",(0,t.jsx)(s.code,{children:".zshrc"})," / ",(0,t.jsx)(s.code,{children:".bashrc"}),"), but ",(0,t.jsxs)(s.strong,{children:["it only takes effect in a new terminal (or after you ",(0,t.jsx)(s.code,{children:"source"})," the file)"]}),". If it still fails, add ",(0,t.jsx)(s.code,{children:'export PATH="$HOME/.botmux/bin:$PATH"'})," to the startup file by hand."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["npm install fails with ",(0,t.jsx)(s.code,{children:"no prebuilt binary package"})]}),": the npm package also installs a self-contained binary now, picked from a per-platform subpackage. If that subpackage didn't land, you get this error. → Try ",(0,t.jsx)(s.code,{children:"npm i -g botmux --force"})," first; if that doesn't help, use the curl install (no Node needed). npm itself requires ",(0,t.jsx)(s.strong,{children:"Node ≥ 22"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["Running from source, ",(0,t.jsx)(s.code,{children:"botmux start"})," / ",(0,t.jsx)(s.code,{children:"restart"}),' refuses with "cannot load an SQLite engine"']}),": the session store needs Node ≥ 22.13 (≥ 23.4 on 23.x) or bun. The check runs ",(0,t.jsx)(s.strong,{children:"before"})," the old processes are stopped, so your live bots keep running when it refuses. → Re-run with a suitable interpreter as the message suggests (for example ",(0,t.jsx)(s.code,{children:"bun dist/cli.js restart"}),"). Don't use a bare ",(0,t.jsx)(s.code,{children:"node"}),": it follows PATH and may land on an old version again."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["A ",(0,t.jsx)(s.code,{children:'cliId: "gemini"'})," bot doesn't start"]}),": Gemini CLI is no longer maintained and its adapter has been removed; other bots are unaffected. → Change ",(0,t.jsx)(s.code,{children:"cliId"})," to ",(0,t.jsx)(s.code,{children:'"antigravity"'})," (command ",(0,t.jsx)(s.code,{children:"agy"}),": install it and sign in with a Google account, or configure a Gemini API key), and drop the ",(0,t.jsx)(s.code,{children:"cliPathOverride"})," / ",(0,t.jsx)(s.code,{children:"wrapperCli"})," / ",(0,t.jsx)(s.code,{children:"model"})," you set for Gemini. See ",(0,t.jsx)(s.a,{href:"/en/adapters.html#gemini-cli-has-been-removed",children:"Gemini CLI has been removed"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"First launch stuck on a dialog"}),': some CLIs ask on first start "Trust this folder?", "Sign in / update?", "Use the API key found in your environment?" and so on. botmux can\'t answer these from Lark, so it posts a notice in the topic, such as "⚠️ Claude Code is stuck on a folder trust confirmation". Your message is held back and never typed into the dialog. → Open the Web Terminal (or the local machine) and make the choice; processing continues automatically. Usually you only need to do this once.']}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"lost-environment-variables-high-frequency",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lost-environment-variables-high-frequency",children:"#"}),"Lost environment variables (high frequency)"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["bash users put variables in ",(0,t.jsx)(s.code,{children:".bash_profile"})," and sessions don't see them"]}),": botmux starts sessions with ",(0,t.jsx)(s.code,{children:"bash -i"}),", which only reads ",(0,t.jsx)(s.code,{children:".bashrc"}),". → Add ",(0,t.jsx)(s.code,{children:"source ~/.bash_profile"})," to ",(0,t.jsx)(s.code,{children:".bashrc"}),", or put the variables straight into ",(0,t.jsx)(s.code,{children:".bashrc"}),". zsh users use ",(0,t.jsx)(s.code,{children:".zshrc"}),"; fish users use ",(0,t.jsx)(s.code,{children:"~/.config/fish/config.fish"}),". This is the most common cause of ",(0,t.jsx)(s.code,{children:"API Error 403"})," and gateway token errors."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:'Under root, Claude reports "cannot be used with root/sudo privileges"'}),": Claude Code refuses ",(0,t.jsx)(s.code,{children:"--dangerously-skip-permissions"})," as root. When botmux detects root, it injects ",(0,t.jsx)(s.code,{children:"IS_SANDBOX=1"})," for Claude-family CLIs automatically, so usually there's nothing to do. If your wrapper wipes the environment and the error persists, ",(0,t.jsx)(s.code,{children:"export IS_SANDBOX=1"})," yourself (for PM2 / systemd / Docker, set it in that startup environment)."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"custom-wrapper--gateway-integration",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#custom-wrapper--gateway-integration",children:"#"}),"Custom wrapper / gateway integration"]}),`
`,(0,t.jsx)(s.p,{children:"When you wrap the CLI in your own script (for example to go through an internal gateway), two problems are common:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Arguments aren't passed through"}),": if the script doesn't forward ",(0,t.jsx)(s.code,{children:'"$@"'})," correctly, the CLI never receives arguments like ",(0,t.jsx)(s.code,{children:"--session-id"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"The script blocks arguments botmux needs"}),": for example it filters out ",(0,t.jsx)(s.code,{children:"--settings"}),", or reports ",(0,t.jsx)(s.code,{children:"unknown option '--images'"}),". Startup fails and drops into a shell."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"How to pin it down"}),': get the exact launch command botmux ran and run it yourself. Two ways to get it: click "Copy reproduce command" in the Dashboard session list (it contains credentials such as tokens, so keep it private), or find the ',(0,t.jsx)(s.code,{children:"Spawning fresh CLI:"})," line in ",(0,t.jsx)(s.code,{children:"botmux logs"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"input--submission",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#input--submission",children:"#"}),"Input / submission"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"A multi-line message gets submitted as several messages"}),": some TUIs treat newlines and tabs in the prompt as Enter or autocomplete. botmux now types into Codex and CoCo as one bracketed paste. When you send multi-line content with ",(0,t.jsx)(s.code,{children:"botmux send"})," yourself, use a heredoc too."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"The model answered in the terminal, but nothing reached Lark"}),": by default, the final reply relies on the model calling ",(0,t.jsx)(s.code,{children:"botmux send"}),` itself. Weak or wrapped models tend to forget it, or keep calling it without stopping. → Two options:
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Use a stronger model, or add firmer prompt constraints;"}),`
`,(0,t.jsxs)(s.li,{children:["For supported CLIs (Claude Code, Codex, CoCo and others), turn on ",(0,t.jsx)(s.strong,{children:"Auto-forward final reply"})," (",(0,t.jsx)(s.code,{children:'replyDelivery: "transcript"'}),"): botmux takes the last answer of the turn straight from the CLI's session record and posts it to Lark, so it no longer depends on the model calling ",(0,t.jsx)(s.code,{children:"botmux send"}),". See ",(0,t.jsx)(s.code,{children:"replyDelivery"})," in ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json Configuration"}),"."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"botmux send --images"})," with 6 or more images may fail silently"]}),": → Send at most 4 at a time, in batches."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"submit-failure-diagnosis",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#submit-failure-diagnosis",children:"#"}),"A message got no response: read the diagnosis card"]}),`
`,(0,t.jsxs)(s.p,{children:["Automatic, nothing to configure. When a message handed to the CLI can't be confirmed for a while, botmux first looks at what the terminal is showing, then posts a card that names the cause (the error code is still ",(0,t.jsx)(s.code,{children:"submit_unconfirmed"}),') instead of a generic "submit could not be confirmed":']}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"What the card says"}),(0,t.jsx)(s.th,{children:"What to do"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The CLI is stuck on a login / auth screen"}),(0,t.jsx)(s.td,{children:"Open the web terminal, finish the CLI's own login, then resend. CLI login and Lark authorization are separate"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The CLI is waiting on a keyboard choice (update, data migration, hooks review, a confirm box, …)"}),(0,t.jsx)(s.td,{children:"Open the web terminal and pick an option, or press Esc to dismiss it, then resend. botmux never chooses for you"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The text was pasted but is sitting in the input box, not submitted"}),(0,t.jsx)(s.td,{children:"Open the web terminal and press Enter; resend from Lark only if it really shouldn't run"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"No clear cause"}),(0,t.jsx)(s.td,{children:"The card reminds you that a failed confirmation doesn't mean it didn't run; check the web terminal first and resend only if it really didn't"})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"processes--connections",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#processes--connections",children:"#"}),"Processes / connections"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"One Lark bot connected by two programs at once"}),": whichever grabs the long connection first wins, so botmux works on and off. → Give each bot to one program only."]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"tmux ls"})," doesn't show the bot's sessions"]}),": botmux sessions run on their own tmux server, so add ",(0,t.jsx)(s.code,{children:"-L botmux"}),", e.g. ",(0,t.jsx)(s.code,{children:"tmux -L botmux ls"}),". See ",(0,t.jsx)(s.a,{href:"/en/tmux.html",children:"Tmux Session Persistence"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsxs)(s.strong,{children:["After a manual ",(0,t.jsx)(s.code,{children:"tmux kill-session"}),", the session comes back"]}),": the daemon still thinks the session is alive, and the next message brings it back. → To really end it, send ",(0,t.jsx)(s.code,{children:"/close"})," in the topic, or run ",(0,t.jsx)(s.code,{children:"botmux delete <session ID>"})," on the command line."]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsxs)(s.strong,{children:["With ",(0,t.jsx)(s.code,{children:"defaultWorkingDir"})," set, every new topic starts a session right away"]}),": that's the expected effect of \"skip repo selection\" — no repo picker card first. Remove the setting if you don't want it. If the configured directory doesn't exist, botmux won't quietly run somewhere else; it posts a \"Working directory not found\" card. Pick a directory there and the message starts right away, no need to resend:"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/pitfalls-missing-workdir-card-en.png",alt:"The card shown when the working directory is missing"})}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsxs)(s.strong,{children:["Running ",(0,t.jsx)(s.code,{children:"botmux restart"})," inside a bot's own terminal, then seeing sporadic token / gateway errors"]}),": the session carries runtime variables (",(0,t.jsx)(s.code,{children:"TMUX"}),", ",(0,t.jsx)(s.code,{children:"LARK_*"}),", ",(0,t.jsx)(s.code,{children:"BOTMUX_*"})," and so on). botmux scrubs these at its process boundaries, but if you still hit such errors, restart once from a ",(0,t.jsx)(s.strong,{children:"clean shell that is not inside tmux"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"/repo"})," numbers shift"]}),": when a new repo joins the list, the numbers after it move. → Don't hard-code numbers in automation; use ",(0,t.jsx)(s.code,{children:"/repo <project-name>"})," or ",(0,t.jsx)(s.code,{children:"/repo <path>"}),"."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"disk--logs",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#disk--logs",children:"#"}),"Disk / logs"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"tmux-server-*.log"})," fills up the disk"]}),": these files only appear when tmux is started with ",(0,t.jsx)(s.code,{children:"tmux -v"})," / ",(0,t.jsx)(s.code,{children:"-vv"}),". They never rotate and can grow to hundreds of GB on a long run. botmux itself never passes ",(0,t.jsx)(s.code,{children:"-v"}),", so you can safely delete them without touching botmux's logs."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"collaboration",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#collaboration",children:"#"}),"Collaboration"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Two bots keep @-mentioning each other"}),': if every message ends with "send to @the other bot", it loops forever. → Usually one side stopping ends it. The real cause is a chatty model, so add constraints.']}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"dashboard--security",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard--security",children:"#"}),"Dashboard / security"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Don't post a Dashboard link with a token into a group"}),": the token is your login credential; posting it hands the key to everyone in the group. It stays valid until you run ",(0,t.jsx)(s.code,{children:"botmux dashboard rotate"}),", which issues a new token and invalidates old links immediately; ",(0,t.jsx)(s.code,{children:"botmux dashboard"})," and ",(0,t.jsx)(s.code,{children:"botmux dashboard current"})," don't rotate it. For stricter setups, bind the Dashboard to the local machine only: ",(0,t.jsx)(s.code,{children:"BOTMUX_DASHBOARD_HOST=127.0.0.1"}),". More in ",(0,t.jsx)(s.a,{href:"/en/dashboard.html#what-the-token-in-the-link-is",children:"Dashboard · What the token in the link is"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"The Dashboard won't open"}),": first run ",(0,t.jsx)(s.code,{children:"curl http://<host>:<port>/__health"}),". If it returns ",(0,t.jsx)(s.code,{children:'{"ok":true}'}),", the service is fine, and the problem is most likely on the browser side: a proxy that isn't bypassed, the wrong host (a Mac's intranet IP may have changed), or an old link whose token has been rotated."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"general-troubleshooting-approach",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#general-troubleshooting-approach",children:"#"}),"General troubleshooting approach"]}),`
`,(0,t.jsx)(s.p,{children:'When something "won\'t start" or "behaves oddly", go through these three steps first:'}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Reproduce the launch command"}),': use "Copy reproduce command" in the Dashboard, or find the ',(0,t.jsx)(s.code,{children:"Spawning fresh CLI:"})," line in ",(0,t.jsx)(s.code,{children:"botmux logs"}),", and run it by hand. Permission, argument and sign-in problems usually show up right away."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Check the Web Terminal"}),": open the session's Web Terminal and read the real error from the model or gateway."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Let the agent diagnose"}),": hand the symptom to your local agent and let it investigate. If you fix something, PRs to the community are welcome."]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fpitfalls.md"]={toc:[{id:"find-it-by-symptom",text:"Find it by symptom",depth:2},{id:"bot-permissions--app-creation-most-common",text:"Bot permissions / app creation (most common)",depth:2},{id:"environment--installation",text:"Environment / installation",depth:2},{id:"lost-environment-variables-high-frequency",text:"Lost environment variables (high frequency)",depth:2},{id:"custom-wrapper--gateway-integration",text:"Custom wrapper / gateway integration",depth:2},{id:"input--submission",text:"Input / submission",depth:2},{id:"submit-failure-diagnosis",text:"A message got no response: read the diagnosis card",depth:3},{id:"processes--connections",text:"Processes / connections",depth:2},{id:"disk--logs",text:"Disk / logs",depth:2},{id:"collaboration",text:"Collaboration",depth:2},{id:"dashboard--security",text:"Dashboard / security",depth:2},{id:"general-troubleshooting-approach",text:"General troubleshooting approach",depth:2}],title:"Common Pitfalls and How to Avoid Them",headingTitle:"Common Pitfalls and How to Avoid Them",frontmatter:{}},n.d(s,{},{default:o})}}]);