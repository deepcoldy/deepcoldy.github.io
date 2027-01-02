"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["9x"],{bf(e,s,n){n.N(s);var i=n.r("A"),t=n.r("R");function r(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"skill--cli-interaction",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#skill--cli-interaction",children:"#"}),"Skill + CLI Interaction"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.video,{src:"../img/video-v8-skills-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,i.jsx)(s.p,{children:"Inside a botmux session, the AI talks to Lark (sending messages, reading history, creating scheduled tasks…) through two things:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsxs)(s.strong,{children:["The ",(0,i.jsx)(s.code,{children:"botmux"})," command"]}),": added to the CLI's PATH when the session starts. The AI just runs it in the terminal."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Skills"}),": short ",(0,i.jsx)(s.code,{children:"SKILL.md"})," guides that tell the AI when to use which command and how."]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"Lark message ──▶ botmux ──▶ AI inside the CLI"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"                              │  reads Skills, knows how to reply"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"                              ▼"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'Lark topic   ◀── botmux ◀── botmux send "…"'})})]})})}),`
`,(0,i.jsxs)(s.p,{children:['So when "the terminal shows output but nothing reaches Lark", the AI usually didn\'t run ',(0,i.jsx)(s.code,{children:"botmux send"}),". See ",(0,i.jsx)(s.a,{href:"/en/faq.html#c-terminal-has-output-but-nothing-reached-lark",children:"FAQ · C"}),"."]}),`
`,(0,i.jsxs)(s.h2,{id:"commands-available-in-a-session",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#commands-available-in-a-session",children:"#"}),"Commands available in a session"]}),`
`,(0,i.jsx)(s.p,{children:"When run inside a session, botmux works out which session it is on its own. No session ID needed."}),`





































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"What you want"}),(0,i.jsx)(s.th,{children:"Command"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Send to the current topic (text, images, files, video, cards, @mentions)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux send"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Read the session's message history"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"botmux history"})," (inside the topic for topics, the whole group for regular groups; ",(0,i.jsx)(s.code,{children:"--limit N"})," sets the count)"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Read a quoted message (attachments are downloaded too)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux quoted <message_id>"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:["List bots in the group and their open_id (for ",(0,i.jsx)(s.code,{children:"--mention"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux bots list"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Ask people to choose via a button card"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:'botmux ask buttons --options "a,b" "<question>"'})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Create / edit / delete scheduled tasks"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"botmux schedule ..."}),", see ",(0,i.jsx)(s.a,{href:"/en/schedule.html",children:"Scheduled Tasks"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"List this session's Skills (optionally as JSON), read one in full"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"botmux skill list [--json]"})," / ",(0,i.jsx)(s.code,{children:"botmux skill show <name>"})]})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:["For the full list see ",(0,i.jsx)(s.a,{href:"/en/cli-commands.html",children:"CLI Commands"}),", or run ",(0,i.jsx)(s.code,{children:"botmux --help"})," in a session. Most subcommands support ",(0,i.jsx)(s.code,{children:"botmux <subcommand> --help"}),"."]}),`
`,(0,i.jsxs)(s.h2,{id:"botmux-send-decide-who-to--every-time",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-send-decide-who-to--every-time",children:"#"}),(0,i.jsx)(s.code,{children:"botmux send"}),": decide who to @ every time"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"botmux send"})," must carry one of these three options, or it errors out and sends nothing:"]}),`





















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Option"}),(0,i.jsx)(s.th,{children:"When to use it"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--mention-back"})}),(0,i.jsx)(s.td,{children:"@ the person who messaged you this turn. Use it when there's a result they should see or decide on"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--mention <open_id>"})}),(0,i.jsx)(s.td,{children:"@ a specific person or bot. Can be repeated"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--no-mention"})}),(0,i.jsx)(s.td,{children:"@ nobody. Good for plain notes or low-priority progress"})]})]})]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --mention-back"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"'EOF'"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Fixed. The change is in src/foo.ts and all tests pass."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"EOF"})})]})})}),`
`,(0,i.jsx)(s.p,{children:"A few rules:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"--no-mention"})," can't be combined with the other two."]}),`
`,(0,i.jsxs)(s.li,{children:["If more than one person (or bot) took part in this turn, ",(0,i.jsx)(s.code,{children:"--mention-back"})," can't tell who to @ and is rejected. Name someone with ",(0,i.jsx)(s.code,{children:"--mention"})," instead, or use ",(0,i.jsx)(s.code,{children:"--no-mention"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["With ",(0,i.jsx)(s.code,{children:"--top-level"})," (post at the group's top level instead of into the topic), none of these checks apply."]}),`
`,(0,i.jsxs)(s.li,{children:['To drop the "must pick one of three" requirement, set ',(0,i.jsx)(s.code,{children:"BOTMUX_REQUIRE_MENTION_DECISION=false"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Pass multi-line content with a heredoc (as above) or ",(0,i.jsx)(s.code,{children:"--content-file"}),", not ",(0,i.jsx)(s.code,{children:'"line one\\nline two"'}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"dont-want-the-ai-to-send-replies-itself",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dont-want-the-ai-to-send-replies-itself",children:"#"}),"Don't want the AI to send replies itself?"]}),`
`,(0,i.jsxs)(s.p,{children:["In three cases botmux sends the final reply to Lark for you, and the AI doesn't need ",(0,i.jsx)(s.code,{children:"botmux send"}),":"]}),`





















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Case"}),(0,i.jsx)(s.th,{children:"What happens"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"codex-app"})," (Codex App protocol)"]}),(0,i.jsxs)(s.td,{children:["The final reply is forwarded automatically. Use ",(0,i.jsx)(s.code,{children:"botmux send"})," only for mid-turn progress, attachments, or @-ing another bot"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:'replyDelivery: "transcript"'})," (Auto-forward final reply, opt-in)"]}),(0,i.jsxs)(s.td,{children:["botmux takes the last answer of the turn from the CLI's session record and sends it. The routing prompt stops requiring ",(0,i.jsx)(s.code,{children:"botmux send"})," (keeping only ",(0,i.jsx)(s.code,{children:"--mention"})," / ",(0,i.jsx)(s.code,{children:"--mention-back"})," for bot-to-bot collaboration)"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:'promptInjection: "none"'})," (zero injection)"]}),(0,i.jsx)(s.td,{children:"botmux adds nothing to the prompt and injects no Skills; the final answer is sent back automatically"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:["The last two only work with CLIs whose session records botmux can read. See ",(0,i.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})," for setup."]}),`
`,(0,i.jsxs)(s.h2,{id:"built-in-skills",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#built-in-skills",children:"#"}),"Built-in Skills"]}),`
`,(0,i.jsx)(s.p,{children:"No install needed; they're there when the session starts:"}),`









































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Skill"}),(0,i.jsx)(s.th,{children:"What it covers"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-send"})}),(0,i.jsx)(s.td,{children:"Sending to Lark and choosing who to @"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-history"})}),(0,i.jsx)(s.td,{children:"Reading message history"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-quoted"})}),(0,i.jsx)(s.td,{children:"Reading a quoted message"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-bots"})}),(0,i.jsx)(s.td,{children:"Listing bots in the group"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-schedule"})}),(0,i.jsx)(s.td,{children:"Scheduled tasks"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"botmux-chat-rename"})," / ",(0,i.jsx)(s.code,{children:"botmux-session-rename"})]}),(0,i.jsx)(s.td,{children:"Renaming the group / the session title"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-handoff"})}),(0,i.jsx)(s.td,{children:"Handing the task to another bot"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-orchestrate"})}),(0,i.jsxs)(s.td,{children:["Long-running projects across multiple bots and topics (hidden when ",(0,i.jsx)(s.a,{href:"/en/multi-topic.html",children:"Multi-topic"})," is turned off)"]})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"A few more appear only under certain conditions:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"botmux-ask"}),": installed only when the CLI has no native question hook, so the AI can ask people via button cards."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"botmux-whiteboard"}),": only after the ",(0,i.jsx)(s.a,{href:"/en/whiteboard.html",children:"Whiteboard"})," is enabled."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"botmux-chat-manager"}),": only when the bot has the group-manager feature turned on."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"botmux-workflow"})," and friends: with ",(0,i.jsx)(s.a,{href:"/en/workflow.html",children:"Workflow"})," on, the AI reads them on demand only when it actually runs a workflow, so they don't take up prompt space otherwise."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Note: ",(0,i.jsx)(s.code,{children:"botmux-handoff"})," and ",(0,i.jsx)(s.code,{children:"botmux-orchestrate"})," are Skill names, not commands you can run."]}),`
`,(0,i.jsxs)(s.h2,{id:"how-skills-reach-the-cli",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-skills-reach-the-cli",children:"#"}),"How Skills reach the CLI"]}),`
`,(0,i.jsx)(s.p,{children:"Each CLI accepts Skills differently, and botmux picks the right way automatically:"}),`

























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"CLI"}),(0,i.jsx)(s.th,{children:"How Skills get there"}),(0,i.jsx)(s.th,{children:"Affects the CLI you run by hand?"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Claude Code (incl. seed / relay), Cursor, Pi, Oh My Pi"}),(0,i.jsxs)(s.td,{children:["A plugin dir mounted per session (e.g. ",(0,i.jsx)(s.code,{children:"--plugin-dir"}),")"]}),(0,i.jsx)(s.td,{children:"No"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CLIs with only a global skills dir: Codex, OpenCode, CoCo, TraeX, Kiro CLI, Genius, Grok, etc."}),(0,i.jsxs)(s.td,{children:["Depends on ",(0,i.jsx)(s.code,{children:"skillInjection"})," (table below)"]}),(0,i.jsx)(s.td,{children:"Not by default"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Antigravity"}),(0,i.jsx)(s.td,{children:"No Skills, routing hints only"}),(0,i.jsx)(s.td,{children:"No"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"skillInjection"})," only affects the second group:"]}),`





















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Value"}),(0,i.jsx)(s.th,{children:"Effect"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"prompt"})," (default)"]}),(0,i.jsxs)(s.td,{children:["Leaves the CLI's global dir alone. A compact Skill list goes into the session prompt, and the AI runs ",(0,i.jsx)(s.code,{children:"botmux skill show <name>"})," to read one in full when needed"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"global"})}),(0,i.jsx)(s.td,{children:"Installs the Skill files into the CLI's global skills dir. Most native experience, but you'll also see them when you run that CLI by hand"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"off"})}),(0,i.jsxs)(s.td,{children:["No Skills, only routing hints and ",(0,i.jsx)(s.code,{children:"botmux --help"}),"; the AI figures things out itself"]})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"How to change it:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["One bot: set ",(0,i.jsx)(s.code,{children:'"skillInjection": "global"'}),' in bots.json, or change that bot\'s switch under Dashboard "Skill Management → Delivery".']}),`
`,(0,i.jsxs)(s.li,{children:["Machine-wide default: ",(0,i.jsx)(s.code,{children:"botmux skills injection [global|prompt|off|unset]"}),". With no argument it shows the current value."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Routing hints (which group the AI is in, how to reply) also take different paths per CLI: Claude Code and Genius use ",(0,i.jsx)(s.code,{children:"--append-system-prompt"}),", Grok uses ",(0,i.jsx)(s.code,{children:"--rules"}),", and most other CLIs get them in the first message. The hints follow your language setting."]}),`
`,(0,i.jsxs)(s.h2,{id:"install-your-own-skills",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#install-your-own-skills",children:"#"}),"Install your own Skills"]}),`
`,(0,i.jsx)(s.p,{children:"Besides the built-ins, you can install Skills you wrote or found in the community, then assign them to specific bots."}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"1. Install"})," (on the machine running botmux)"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./my-skills"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # local directory"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" owner/repo"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"             # GitHub shorthand; a GitHub web URL works too"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://git.example.com/team/skills.git"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --path"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" skills/foo"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["If a source holds several Skills, pick with ",(0,i.jsx)(s.code,{children:"--skill <name>"})," or install them all with ",(0,i.jsx)(s.code,{children:"--all"}),". ",(0,i.jsx)(s.code,{children:"--ref"})," picks a branch or tag. You can also paste a command like ",(0,i.jsx)(s.code,{children:"npx skills add owner/repo"})," as the source."]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"2. Assign to a bot"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["In Lark, send the bot ",(0,i.jsx)(s.code,{children:"/skills attach <name>"})," (owner only), ",(0,i.jsx)(s.code,{children:"/skills detach <name>"})," to remove, and ",(0,i.jsx)(s.code,{children:"/skills"})," to see the current state."]}),`
`,(0,i.jsx)(s.li,{children:'Or drag and drop under Dashboard "Skill Management → Bot Assignment".'}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Assignments apply from the ",(0,i.jsx)(s.strong,{children:"next new session"}),", and the CLI's own Skills stay available. For a session that's already running, ",(0,i.jsx)(s.code,{children:"/restart"})," it or start a new one."]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"3. Day-to-day upkeep"})}),`





























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"What you want"}),(0,i.jsx)(s.th,{children:"Command"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"See what's installed"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux skills list"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Update one"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux skills update <name>"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Remove one"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"botmux skills remove <name>"})," (warns if a bot still uses it; add ",(0,i.jsx)(s.code,{children:"--force"})," to remove anyway)"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Check for broken installs"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux skills doctor"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"See which Skills a bot will end up with"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux skills resolve --bot <name>"})})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:['To give the same set of Skills to several bots, create a "Skill Pack": Dashboard "Skill Management → Skill Packs", or ',(0,i.jsx)(s.code,{children:"botmux skills pack create ..."}),"."]}),`
`,(0,i.jsx)(s.p,{children:'Under Dashboard "Skill Management → Delivery" you can also:'}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Choose whether to read Skills from the workspace (",(0,i.jsx)(s.code,{children:".agents/skills"})," and ",(0,i.jsx)(s.code,{children:".botmux/skills"})," in the project)."]}),`
`,(0,i.jsxs)(s.li,{children:["Set the delivery mode: ",(0,i.jsx)(s.code,{children:"Auto"})," (use the CLI's native channel when possible, otherwise the prompt), ",(0,i.jsx)(s.code,{children:"Prompt"})," (works with every CLI), or ",(0,i.jsx)(s.code,{children:"Native"})," (hand off to the CLI's own Skill mechanism only)."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"rewrite-built-in-prompts-and-skills",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rewrite-built-in-prompts-and-skills",children:"#"}),"Rewrite built-in prompts and Skills"]}),`
`,(0,i.jsxs)(s.p,{children:['If a built-in Skill or prompt doesn\'t suit you, rewrite or disable it on the Dashboard "Customization" page. You can restore factory defaults or roll back at any time, and export / import your changes for another machine. Changes apply from the next session without restarting the daemon. The command-line equivalent is ',(0,i.jsx)(s.code,{children:"botmux customize"}),"."]}),`
`,(0,i.jsxs)(s.h2,{id:"how-a-command-knows-which-session-it-belongs-to",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-a-command-knows-which-session-it-belongs-to",children:"#"}),"How a command knows which session it belongs to"]}),`
`,(0,i.jsxs)(s.p,{children:["The in-session ",(0,i.jsx)(s.code,{children:"botmux"})," command is ",(0,i.jsx)(s.code,{children:"~/.botmux/bin/botmux"}),". The daemon maintains it on every start, so its version always matches the daemon and you don't need a separate install."]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"curl install: this path is the botmux binary itself, and the daemon leaves it alone."}),`
`,(0,i.jsx)(s.li,{children:"Other installs: it's a tiny forwarding script that points at the botmux the daemon is using."}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:['As for "which session": when botmux launches the CLI it leaves a marker keyed by process ID. The ',(0,i.jsx)(s.code,{children:"botmux"})," command walks up the process tree to find it, which tells it the session and the turn. If the process has left the tree (e.g. started with ",(0,i.jsx)(s.code,{children:"setsid"})," or ",(0,i.jsx)(s.code,{children:"nohup"}),"), read and send commands like history and send fall back to the ",(0,i.jsx)(s.code,{children:"BOTMUX_SESSION_ID"})," environment variable, but commands that need to confirm identity, such as Workflow write operations, refuse to run. So try not to detach commands from the process tree."]}),`
`,(0,i.jsxs)(s.h2,{id:"why-skill--cli-instead-of-mcp",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#why-skill--cli-instead-of-mcp",children:"#"}),"Why Skill + CLI instead of MCP"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Fast startup, fewer tokens"}),": the CLI does no MCP handshake on startup, and core commands like ",(0,i.jsx)(s.code,{children:"botmux send"})," / ",(0,i.jsx)(s.code,{children:"history"})," don't depend on MCP at all or take up the tool list. MCP is only started when a plugin actually provides MCP servers and the CLI supports it."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Works with almost every CLI"}),": as long as a CLI can run shell commands, ",(0,i.jsx)(s.code,{children:"botmux"})," works — Claude Code, Codex, Cursor, OpenCode, Antigravity and more."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["The Skill layer isn't on every CLI, though: Antigravity, for example, only reads ",(0,i.jsx)(s.code,{children:"SKILL.md"})," inside plugin bundles, so it gets routing hints without a Skill list."]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(r,{...e})}):r(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["en%2Fskill-cli.md"]={toc:[{id:"commands-available-in-a-session",text:"Commands available in a session",depth:2},{id:"botmux-send-decide-who-to--every-time",text:"`botmux send`: decide who to @ every time",depth:2},{id:"dont-want-the-ai-to-send-replies-itself",text:"Don't want the AI to send replies itself?",depth:2},{id:"built-in-skills",text:"Built-in Skills",depth:2},{id:"how-skills-reach-the-cli",text:"How Skills reach the CLI",depth:2},{id:"install-your-own-skills",text:"Install your own Skills",depth:2},{id:"rewrite-built-in-prompts-and-skills",text:"Rewrite built-in prompts and Skills",depth:2},{id:"how-a-command-knows-which-session-it-belongs-to",text:"How a command knows which session it belongs to",depth:2},{id:"why-skill--cli-instead-of-mcp",text:"Why Skill + CLI instead of MCP",depth:2}],title:"Skill + CLI Interaction",headingTitle:"Skill + CLI Interaction",frontmatter:{}},n.d(s,{},{default:l})}}]);