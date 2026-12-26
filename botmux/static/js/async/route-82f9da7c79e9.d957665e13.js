"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["gc"],{OB(e,s,n){n.N(s);var t=n.r("A"),r=n.r("R");function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"personal-assistant-mode-assistantmode",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#personal-assistant-mode-assistantmode",children:"#"}),"Personal Assistant Mode (assistantMode)"]}),`
`,(0,t.jsxs)(s.p,{children:["A bot that anyone can DM shares, by default, one working directory, one set of CLI memories and one writable sandbox surface across all users — what A said in a DM is reachable from B's session. ",(0,t.jsx)(s.strong,{children:"Personal assistant mode"}),' turns the bot into "everyone\'s own assistant": every session has exactly one owner, and the working directory, CLI data directory (memory / project history), sandbox grants and host-side read commands are all narrowed to that owner.']}),`
`,(0,t.jsxs)(s.h2,{id:"enabling",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#enabling",children:"#"}),"Enabling"]}),`
`,(0,t.jsxs)(s.p,{children:["Add to the bot in ",(0,t.jsx)(s.code,{children:"bots.json"}),":"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "assistantMode"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "assistantTemplateDir"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/assistant-template"'})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"assistantMode"}),": the switch. ",(0,t.jsxs)(s.strong,{children:["Requires ",(0,t.jsx)(s.code,{children:"sandbox: true"})," (the oncall allow-list sandbox)"]})," — without it every session refuses to start, because falling back to the shared directory is exactly the hole this mode closes. ",(0,t.jsx)(s.code,{children:"/botconfig assistantMode on"})," toggles it live."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"assistantTemplateDir"}),": optional template directory (defaults to the bot's default working directory). Before each session starts, template files are ",(0,t.jsx)(s.strong,{children:"overwrite-synced"})," into the owner's work directory (files absent from the template are kept; symlinks are not followed). Put admin-maintained shared knowledge / CLAUDE.md here."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"lark-cli"})," inside an assistant session cannot call Lark with the ",(0,t.jsx)(s.strong,{children:"bot identity"}),": that identity can read every chat the bot is in, bypassing owner isolation. Only ",(0,t.jsx)(s.code,{children:"--as user"})," (the owner's own grant) remains."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Before enabling, archive the old shared memories under ",(0,t.jsx)(s.code,{children:"~/.botmux/bots/<appId>/claude/projects/"})," (invisible to assistant sessions, but still plaintext on the host)."]}),`
`,(0,t.jsxs)(s.h2,{id:"who-owns-a-session",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#who-owns-a-session",children:"#"}),"Who owns a session"]}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Where"}),(0,t.jsx)(s.th,{children:"Owner"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"DM"}),(0,t.jsx)(s.td,{children:"the sender"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/group"})," session group"]}),(0,t.jsx)(s.td,{children:"the creator (fixed)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Regular group"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"whoever added the bot"})," (recorded from the member-added event)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Groups the bot joined before the mode was enabled / lost record"}),(0,t.jsxs)(s.td,{children:["unowned: the bot stays silent and asks for ",(0,t.jsx)(s.code,{children:"/assistant claim"})]})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/assistant"}),": show the group's owner."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/assistant claim"}),": when the group has no owner (or the owner left), the sender becomes owner. An owned group cannot be taken over."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/assistant owner @someone"}),": a bot admin (",(0,t.jsx)(s.code,{children:"allowedUsers"}),") assigns or replaces the owner. The previous owner's sessions stop immediately; the new owner sends a message to start."]}),`
`,(0,t.jsx)(s.li,{children:"Owner leaves the group: all sessions in that group are suspended and the group becomes unowned."}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"One person's sessions across groups and DMs share a single memory and directory (partitioned by person, not by chat)."}),`
`,(0,t.jsxs)(s.h2,{id:"what-an-owner-gets",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-an-owner-gets",children:"#"}),"What an owner gets"]}),`
`,(0,t.jsxs)(s.p,{children:["One ",(0,t.jsx)(s.code,{children:"USER_HOME = ~/.botmux/bots/<appId>/users/<open_id>/"})," per owner:"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"work/"}),": working directory for all their sessions (",(0,t.jsx)(s.code,{children:"/cd"})," and ",(0,t.jsx)(s.code,{children:"/repo"})," are disabled in this mode)."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"claude/"}),": that person's own CLI data directory (memory, project history, settings). ",(0,t.jsx)(s.strong,{children:"The refreshToken in the credential copy is replaced with an invalid string"})," — sessions run on the access token only and can never rotate the shared account's credentials; the central refresher just has to fan out to ",(0,t.jsx)(s.code,{children:"bots/*/users/*/claude/.credentials.json"})," (see ",(0,t.jsx)(s.code,{children:"docs/file-sandbox.md"}),")."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Inside the sandbox the real ",(0,t.jsx)(s.code,{children:"BOT_HOME"}),", other owners' directories, the role library and the bot-wide attachment bucket do not exist; attachments land in ",(0,t.jsx)(s.code,{children:"attachments/<appId>/u/<open_id>/"}),". Host-side ",(0,t.jsx)(s.code,{children:"botmux history --session-id"})," / ",(0,t.jsx)(s.code,{children:"botmux quoted"})," / ",(0,t.jsx)(s.code,{children:"botmux list"})," only reach sessions of the same owner and messages of the session's own chat."]}),`
`,(0,t.jsxs)(s.h2,{id:"not-supported",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#not-supported",children:"#"}),"Not supported"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The role system (",(0,t.jsx)(s.code,{children:"/role"}),", role switching, role-directory schedules) is off in this mode."]}),`
`,(0,t.jsxs)(s.li,{children:["Neither the session store nor the bot credential enters the sandbox (assistant mode turns on ",(0,t.jsx)(s.a,{href:"/en/sandbox.html#withhold-bot-secret",children:(0,t.jsx)(s.code,{children:"sandboxWithholdBotSecret"})})," automatically). ",(0,t.jsx)(s.code,{children:"botmux send"})," / ",(0,t.jsx)(s.code,{children:"history"})," / ",(0,t.jsx)(s.code,{children:"quoted"})," are carried out by the daemon outside the sandbox: ",(0,t.jsx)(s.code,{children:"history"})," reads only the current session and ",(0,t.jsx)(s.code,{children:"quoted"})," only messages of the session's own chat; ",(0,t.jsx)(s.code,{children:"botmux list"})," is unavailable in an assistant session."]}),`
`,(0,t.jsx)(s.li,{children:"One owner per group; do not put an assistant-mode bot into a group meant for several people."}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(o,{...e})}):o(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["en%2Fassistant-mode.md"]={toc:[{id:"enabling",text:"Enabling",depth:2},{id:"who-owns-a-session",text:"Who owns a session",depth:2},{id:"what-an-owner-gets",text:"What an owner gets",depth:2},{id:"not-supported",text:"Not supported",depth:2}],title:"Personal Assistant Mode (assistantMode)",headingTitle:"Personal Assistant Mode (assistantMode)",frontmatter:{}},n.d(s,{},{default:i})}}]);