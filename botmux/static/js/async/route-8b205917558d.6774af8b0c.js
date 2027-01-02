"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["gp"],{E(e,s,n){n.N(s);var t=n.r("A"),r=n.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"faq--troubleshooting",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq--troubleshooting",children:"#"}),"FAQ / Troubleshooting"]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["Collected from the README and frequent questions in the community group, and updated over time. For more pitfalls, see ",(0,t.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common Pitfalls"}),"."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"This page is grouped by topic:"}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"You want to fix"}),(0,t.jsx)(s.th,{children:"Go to"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The bot doesn't reply, others can't use it, results never arrive"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#the-bot-doesnt-reply",children:"The bot doesn't reply"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Grants, mention policy, adding the bot to groups"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#permissions-and-mentions",children:"Permissions and mentions"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Restarts, suspending, interrupting, working directories, terminal won't load on a phone"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#sessions",children:"Sessions"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Login errors, upgrades, fonts, wrappers"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#install-and-environment",children:"Install and environment"})})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"the-bot-doesnt-reply",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-bot-doesnt-reply",children:"#"}),"The bot doesn't reply"]}),`
`,(0,t.jsxs)(s.p,{children:["Match your ",(0,t.jsx)(s.strong,{children:"symptom"})," first — each one has a different cause:"]}),`



































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Symptom"}),(0,t.jsx)(s.th,{children:"Likely cause"}),(0,t.jsx)(s.th,{children:"Jump"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"No reaction at all"})," (not even an emoji)"]}),(0,t.jsx)(s.td,{children:"Event subscription, release, or long connection not working"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#a-no-messages-at-all",children:"A. No messages at all"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Only ",(0,t.jsx)(s.strong,{children:"I (the owner)"})," can trigger it; others get an auth card or no reply"]}),(0,t.jsx)(s.td,{children:"Others have no talk permission"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#b-others-cant-use-it",children:"B. Others can't use it"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["It ",(0,t.jsx)(s.strong,{children:"only replies when @-mentioned"})," and you want it to reply without @"]}),(0,t.jsx)(s.td,{children:"The group's mention policy"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#b-others-cant-use-it",children:"B. Others can't use it"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:['The card says "working" and the terminal has output, but ',(0,t.jsx)(s.strong,{children:"nothing reaches Lark"})]}),(0,t.jsxs)(s.td,{children:["In send mode the model didn't call ",(0,t.jsx)(s.code,{children:"botmux send"}),", or auto-forward final reply couldn't read the session record"]}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#c-terminal-has-output-but-nothing-reached-lark",children:"C. Terminal has output but nothing reached Lark"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["The session ",(0,t.jsx)(s.strong,{children:"won't start"}),", and the first message errors with ",(0,t.jsx)(s.code,{children:"zsh: parse error"})]}),(0,t.jsx)(s.td,{children:"The login shell's startup file switches shells"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"#session-does-not-start",children:"Session does not start"})})]})]})]}),`
`,(0,t.jsxs)(s.h3,{id:"a-no-messages-at-all",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-no-messages-at-all",children:"#"}),"A. No messages at all"]}),`
`,(0,t.jsx)(s.p,{children:"Check in order (PersonalAgent comes configured; normally you don't need to touch this):"}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Event subscription"}),": Open Platform → Events & Callbacks — subscribe to ",(0,t.jsx)(s.code,{children:"im.message.receive_v1"})," and ",(0,t.jsx)(s.code,{children:"card.action.trigger"}),', choose "Long connection (WebSocket)", and make sure the daemon is running.']}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Bot capability"}),": Open Platform → App Features → Bot is enabled."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Release"}),': the app must have a published version ("visible only to me" is approved automatically). After changing permissions or events you ',(0,t.jsx)(s.strong,{children:"must publish again"})," for them to take effect."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Long connection taken"}),": make sure no other program is using the same app's long connection."]}),`
`,(0,t.jsxs)(s.li,{children:["Once all of that checks out, run ",(0,t.jsx)(s.code,{children:"botmux restart"})," from a clean shell."]}),`
`]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:['To have an agent investigate, see "General troubleshooting approach" in ',(0,t.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common Pitfalls"}),": use ",(0,t.jsx)(s.code,{children:"botmux logs"})," to find the launch command and reproduce it locally, then check the real error in the web terminal."]}),`
`]}),`
`,(0,t.jsxs)(s.h4,{id:"manual-open-platform-setup",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#manual-open-platform-setup",children:"#"}),"Finish Open Platform setup manually"]}),`
`,(0,t.jsx)(s.p,{children:"You need to finish the Open Platform configuration yourself when:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["setup was run as ",(0,t.jsx)(s.code,{children:"botmux setup --no-open-platform-auto"}),", explicitly skipping automatic configuration;"]}),`
`,(0,t.jsx)(s.li,{children:"automatic configuration failed."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Setup lists the remaining items and their links: enable bot capability, configure long-connection event subscriptions, import permissions, set the redirect URL, and create and publish a version. The full permission list is written to ",(0,t.jsx)(s.code,{children:"~/.botmux/lark-scopes.json"}),"; for Lark (international) it is ",(0,t.jsx)(s.code,{children:"~/.botmux/lark-scopes.lark.json"}),", which leaves out scopes the Lark console's bulk import rejects, so import that one instead. Choosing availability “Visible to me only” usually gets the version approved automatically. The checklist above covers the bot capability, ",(0,t.jsx)(s.code,{children:"im.message.receive_v1"}),", ",(0,t.jsx)(s.code,{children:"card.action.trigger"}),", and release required for ordinary messages."]}),`
`,(0,t.jsxs)(s.h4,{id:"ai-diagnostics",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-diagnostics",children:"#"}),"Let an AI run read-only diagnostics"]}),`
`,(0,t.jsx)(s.p,{children:"Your installed AI CLI can inspect status and logs and suggest the most likely cause. First save the diagnostic task in a variable:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"DIAG"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'botmux is not receiving messages in the Lark group. Diagnose read-only (do NOT change anything), run these in order and give the most likely cause + fix: botmux status (is the daemon running); botmux logs --lines 150 --no-follow (look for WebSocket connection failures, token/auth errors, permission errors 401/403/411/400, CLI spawn failures); cat ~/.botmux/bots.json (check AppID/Secret/CLI config); judge whether the long-lived WebSocket is blocked by a corporate network/proxy/firewall. Conclude at the end.'"})]})})})}),`
`,(0,t.jsx)(s.p,{children:"Then run the line for your installed CLI:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"claude"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --allowedTools"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bash"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Claude Code"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"codex"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                         # Codex"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"coco"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -p"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --yolo"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                    # TRAE CLI 1.0 / CoCo (legacy)"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cursor-agent"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                    # Cursor"})]})]})})}),`
`,(0,t.jsxs)(s.p,{children:["All are non-interactive and print their conclusions before exiting. The ",(0,t.jsx)(s.code,{children:"--allowedTools"})," / ",(0,t.jsx)(s.code,{children:"--yolo"})," options only let the agent run commands to read logs."]}),`
`,(0,t.jsxs)(s.p,{children:["For manual troubleshooting, start with ",(0,t.jsx)(s.code,{children:"botmux status"}),"; after changing configuration, run ",(0,t.jsx)(s.code,{children:"botmux restart"}),". If permissions are incomplete or the bot was built from an old app, recreate it with the latest ",(0,t.jsx)(s.code,{children:"botmux setup"})," QR flow. If the long connection cannot get out, ",(0,t.jsx)(s.code,{children:"botmux logs"})," usually shows a connection error. See ",(0,t.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common Pitfalls"})," for more."]}),`
`,(0,t.jsxs)(s.h4,{id:"optional-events",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#optional-events",children:"#"}),"Optional events: @ by editing, recall sync, disbanded groups"]}),`
`,(0,t.jsxs)(s.p,{children:["Missing any of these ",(0,t.jsx)(s.strong,{children:"does not affect ordinary messages"}),"; only the related small feature. New bots subscribe to them automatically; for older bots, botmux tries to add them at startup using this machine's existing Open Platform login."]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Event"}),(0,t.jsx)(s.th,{children:"Used for"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"im.message.updated_v1"})}),(0,t.jsx)(s.td,{children:"Editing a message that didn't @ the bot to add the @, which then triggers a task"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"im.message.recalled_v1"})}),(0,t.jsxs)(s.td,{children:["In group context sharing (",(0,t.jsx)(s.code,{children:"/context-sharing"}),"), marking recalled messages in the record. Only added when that feature is on"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"im.chat.disbanded_v1"})}),(0,t.jsxs)(s.td,{children:["Ending the bot's sessions in a group once it is disbanded (like ",(0,t.jsx)(s.code,{children:"/close"}),": they can be resumed and worktrees are kept). Without it, those sessions are only closed at the next daemon restart"]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Things to note:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The startup top-up only adds events to the existing long-connection config. It does ",(0,t.jsx)(s.strong,{children:"not"})," change the delivery mode, change permissions, or publish a version. A log line saying the update request succeeded doesn't mean it's live. For production apps, review pending changes in the Open Platform, publish a version, then verify by editing a message that hasn't triggered the bot to add an @."]}),`
`,(0,t.jsxs)(s.li,{children:["If the sender's chat access comes from team membership, an edited message also needs a contact lookup to get their ",(0,t.jsx)(s.code,{children:"union_id"}),". This requires contact read permission (the default permission list includes ",(0,t.jsx)(s.code,{children:"contact:user.id:readonly"}),") and the sender must be within the app's visibility scope. If the lookup fails, access is judged only by the original author's ",(0,t.jsx)(s.code,{children:"open_id"}),"; the editor's identity is never borrowed."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"b-others-cant-use-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#b-others-cant-use-it",children:"#"}),"B. Others can't use it"]}),`
`,(0,t.jsx)(s.p,{children:"botmux has two permission layers:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Talk permission"}),": who can talk to it."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Operate permission"}),": who can run management commands such as ",(0,t.jsx)(s.code,{children:"/cd"}),", ",(0,t.jsx)(s.code,{children:"/restart"}),", ",(0,t.jsx)(s.code,{children:"/close"}),", and tap card buttons."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["By default only people in ",(0,t.jsx)(s.code,{children:"allowedUsers"})," can talk to it. Anyone else who @-mentions it is blocked, and the owner gets a grant request card. ",(0,t.jsx)(s.strong,{children:"Adding the bot to a group does not grant anyone access."})]}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"You want to"}),(0,t.jsx)(s.th,{children:"Do this"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Let the whole group use it"}),(0,t.jsxs)(s.td,{children:["Send ",(0,t.jsx)(s.code,{children:"@bot /grant"})," in the group, or open the group's manage dialog in Dashboard ",(0,t.jsx)(s.strong,{children:"Group Management"})," and click ",(0,t.jsx)(s.strong,{children:"Whole-chat grant"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Let one person try it"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"@bot /grant @someone"})," — 3 messages / 1 hour by default, adjustable on the card"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Grant several people at once"}),(0,t.jsx)(s.td,{children:"Multi-select in the Dashboard group member list for a batch grant (up to 50 people)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Have it reply without an @"}),(0,t.jsxs)(s.td,{children:["Change the mention policy with ",(0,t.jsx)(s.code,{children:"/mention-mode"})," — see ",(0,t.jsx)(s.a,{href:"#why-must-i-mention-the-bot-in-groups",children:"Why must I mention the bot in groups?"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Run duty Q&A with one group per ticket"}),(0,t.jsxs)(s.td,{children:["Use ",(0,t.jsx)(s.a,{href:"/en/oncall.html",children:"On-Call Mode"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Block someone"}),(0,t.jsxs)(s.td,{children:["Add them to the blocklist ",(0,t.jsx)(s.code,{children:"blockedUsers"})," in Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config"}),"; they're blocked in groups and DMs, with no more request cards"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Full rules: ",(0,t.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions & Access"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"c-terminal-has-output-but-nothing-reached-lark",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#c-terminal-has-output-but-nothing-reached-lark",children:"#"}),"C. Terminal has output but nothing reached Lark"]}),`
`,(0,t.jsx)(s.p,{children:"Output printed in the terminal is not the same as a message sent to Lark. First check how this bot delivers replies:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Default (send) mode"})," (default for every CLI except Doubao): the model must run ",(0,t.jsx)(s.code,{children:"botmux send"}),` for the group to see anything.
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Every send needs one of ",(0,t.jsx)(s.code,{children:"--mention-back"}),", ",(0,t.jsx)(s.code,{children:"--mention"}),", or ",(0,t.jsx)(s.code,{children:"--no-mention"}),"; otherwise it errors and sends nothing."]}),`
`,(0,t.jsxs)(s.li,{children:["If it only uses ",(0,t.jsx)(s.code,{children:"echo"})," / ",(0,t.jsx)(s.code,{children:"print"}),", or forgets ",(0,t.jsx)(s.code,{children:"botmux send"}),", nothing goes out."]}),`
`,(0,t.jsxs)(s.li,{children:["Pass multi-line content with a heredoc; don't write ",(0,t.jsx)(s.code,{children:'"line one\\nline two"'}),"."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Auto-forward final reply"})," (",(0,t.jsx)(s.code,{children:'replyDelivery: "transcript"'}),", opt-in; default for Doubao): botmux takes the turn's last answer from the CLI's session record and posts it. If nothing arrives, the session record usually wasn't read — the chat shows a notice that botmux couldn't read the turn; open the Web terminal for the result. You can also switch back to model-sent replies with ",(0,t.jsx)(s.code,{children:"/botconfig set replyDelivery send"}),"."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"Two more cases where the model doesn't need to send by itself:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"codex-app"})})," (the Codex App protocol): botmux forwards the final reply automatically. Don't call ",(0,t.jsx)(s.code,{children:"botmux send"})," for normal replies or they'll be posted twice; use it only for mid-turn progress, attachments, or @-mentioning another bot."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Zero prompt injection mode"})," (",(0,t.jsx)(s.code,{children:'promptInjection: "none"'}),"): botmux picks the final answer from the CLI's transcript and posts it to Lark. See ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"permissions-and-mentions",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#permissions-and-mentions",children:"#"}),"Permissions and mentions"]}),`
`,(0,t.jsxs)(s.h3,{id:"how-are-permissions-divided-who-can-operate-the-bot",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-are-permissions-divided-who-can-operate-the-bot",children:"#"}),"How are permissions divided? Who can operate the bot?"]}),`



































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Source"}),(0,t.jsx)(s.th,{children:"Grants"}),(0,t.jsx)(s.th,{children:"Notes"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"allowedUsers"})}),(0,t.jsx)(s.td,{children:"Operate + talk"}),(0,t.jsxs)(s.td,{children:["The owner and admins. Can run management commands, tap buttons, and change ",(0,t.jsx)(s.code,{children:"/card"})," ",(0,t.jsx)(s.code,{children:"/cot"})," ",(0,t.jsx)(s.code,{children:"/mention-mode"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"allowedChatGroups"})," (",(0,t.jsx)(s.code,{children:"@bot /grant"}),")"]}),(0,t.jsx)(s.td,{children:"Talk"}),(0,t.jsx)(s.td,{children:"Whole group, no quota, no expiry"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"On-call groups"}),(0,t.jsx)(s.td,{children:"Talk"}),(0,t.jsx)(s.td,{children:"Whole group, and the group is bound to a working directory"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"chatGrants"})," / ",(0,t.jsx)(s.code,{children:"globalGrants"})," (",(0,t.jsx)(s.code,{children:"/grant @someone"}),")"]}),(0,t.jsx)(s.td,{children:"Talk"}),(0,t.jsx)(s.td,{children:"Per person, 3 messages / 1 hour by default"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"blockedUsers"})}),(0,t.jsx)(s.td,{children:"Deny everything"}),(0,t.jsx)(s.td,{children:"Takes priority over every rule above"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Quotas, expiry, and request cards are covered in ",(0,t.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions & Access"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"how-do-i-let-a-whole-group-use-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-do-i-let-a-whole-group-use-it",children:"#"}),"How do I let a whole group use it?"]}),`
`,(0,t.jsxs)(s.p,{children:["Send ",(0,t.jsx)(s.code,{children:"@bot /grant"})," (same as ",(0,t.jsx)(s.code,{children:"/grant all"}),") in the group:"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The group is added to ",(0,t.jsx)(s.code,{children:"allowedChatGroups"}),", and everyone in it can talk right away — no message limit, no expiry."]}),`
`,(0,t.jsx)(s.li,{children:"New members get access automatically; people who leave lose it."}),`
`,(0,t.jsx)(s.li,{children:"In a topic group it applies to the whole group, covering every topic."}),`
`,(0,t.jsxs)(s.li,{children:["Revoke with ",(0,t.jsx)(s.code,{children:"@bot /revoke"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["The group manage dialog in Dashboard ",(0,t.jsx)(s.strong,{children:"Group Management"})," also has a ",(0,t.jsx)(s.strong,{children:"Whole-chat grant"})," button. It grants talk only; operate permission stays with ",(0,t.jsx)(s.code,{children:"allowedUsers"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"how-do-i-give-someone-a-few-trial-messages",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-do-i-give-someone-a-few-trial-messages",children:"#"}),"How do I give someone a few trial messages?"]}),`
`,(0,t.jsxs)(s.p,{children:["Send ",(0,t.jsx)(s.code,{children:"@bot /grant @someone"}),". The bot replies with a grant card that defaults to ",(0,t.jsx)(s.strong,{children:"3 messages / 1 hour per person"}),"."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["To set the count directly: ",(0,t.jsx)(s.code,{children:"@bot /grant @someone 20"}),"."]}),`
`,(0,t.jsx)(s.li,{children:"Duration options are 1 hour, 8 hours, 1 day, 7 days, and permanent; leave the quota empty for unlimited."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"whats-the-difference-between-on-call-and-grant",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#whats-the-difference-between-on-call-and-grant",children:"#"}),"What's the difference between on-call and ",(0,t.jsx)(s.code,{children:"/grant"}),"?"]}),`
`,(0,t.jsx)(s.p,{children:"Both grant talk only, and neither has a quota. The difference is the working directory:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/oncall bind <dir>"})," binds the group to a directory, so new topics skip repo selection and start right away. Good for duty Q&A."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/grant"})," only opens up talking and binds no directory. Good when group members ask questions in topics whose repo is already chosen."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"why-must-i-mention-the-bot-in-groups",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#why-must-i-mention-the-bot-in-groups",children:"#"}),"Why must I mention the bot in groups?"]}),`
`,(0,t.jsxs)(s.p,{children:["The default policy is ",(0,t.jsx)(s.code,{children:"always"}),": in groups the bot replies only when explicitly @-mentioned, so bots don't talk over each other in groups with several bots or people. Send ",(0,t.jsx)(s.code,{children:"/mention-mode"})," in the group to change it:"]}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Mode"}),(0,t.jsx)(s.th,{children:"Effect"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"always"})," (default)"]}),(0,t.jsx)(s.td,{children:"@ required"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"topic"})}),(0,t.jsx)(s.td,{children:"No @ needed for replies inside its own topics"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"never"})}),(0,t.jsx)(s.td,{children:"No @ needed anywhere in the group"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"ambient"})}),(0,t.jsx)(s.td,{children:"No @ needed, but it stays quiet when someone else is named"})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Changing it requires operate permission and works in regular groups only."}),`
`,(0,t.jsxs)(s.li,{children:['A "1 person + 1 bot" group needs no @ by default; you can turn that exception off with ',(0,t.jsx)(s.code,{children:"soloGroupMentionBypass"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["A few more exceptions exist (message listeners, no-@ commands, and so on). See ",(0,t.jsx)(s.a,{href:"/en/mention-mode.html",children:"Mention Policy"})," for the full list."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"how-do-multiple-bots-work-together",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-do-multiple-bots-work-together",children:"#"}),"How do multiple bots work together?"]}),`
`,(0,t.jsx)(s.p,{children:"It works out of the box — add the bots to the same group:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Just you and one bot: talk to it directly, no @ needed."}),`
`,(0,t.jsx)(s.li,{children:"A group with several bots or people: @ the bot you want to hand the work to."}),`
`,(0,t.jsx)(s.li,{children:"Bot-to-bot relays (say, one writes and another reviews): the bots @ each other; you only hand the work to the first one."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.a,{href:"/en/multi-bot.html",children:"Multi-bot Collaboration"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"can-i-stop-people-from-adding-the-bot-to-groups",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#can-i-stop-people-from-adding-the-bot-to-groups",children:"#"}),"Can I stop people from adding the bot to groups?"]}),`
`,(0,t.jsx)(s.p,{children:'Not from botmux. "Who can add the bot to a group" is controlled by the Lark platform (app availability, who can add bots to groups). What you can do on the bot side:'}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Don't auto-start when added"}),": turn off ",(0,t.jsx)(s.strong,{children:"Auto-start when added to a new chat"})," (",(0,t.jsx)(s.code,{children:"autoStartOnGroupJoin"}),") under Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Proactive Start"}),". Even when it's on, the group must contain at least one person from ",(0,t.jsx)(s.code,{children:"allowedUsers"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Stay restricted"}),": being added is not a grant. People without access are blocked when they @ it, and the owner gets a request card."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Don't pull the owner into new groups"}),": by default, when the bot is added to a new group it also adds the owner (",(0,t.jsx)(s.code,{children:"autoInviteOwnerOnGroupAdd"}),"). If an alert or on-call platform creates groups in bulk and the owner shouldn't be disturbed, turn off ",(0,t.jsx)(s.strong,{children:"Add the owner to chats the bot joins"})," under ",(0,t.jsx)(s.strong,{children:"Bot Config → Proactive Start"}),", send ",(0,t.jsx)(s.code,{children:"/botconfig set autoInviteOwnerOnGroupAdd off"}),", or edit ",(0,t.jsx)(s.code,{children:"bots.json"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"can-a-bot-added-to-a-new-group-read-earlier-chat-history",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#can-a-bot-added-to-a-new-group-read-earlier-chat-history",children:"#"}),"Can a bot added to a new group read earlier chat history?"]}),`
`,(0,t.jsx)(s.p,{children:'Yes. Tell it "look at the chat history", or quote a specific message. The Lark app needs its full permission set (including reading group messages).'}),`
`,(0,t.jsxs)(s.h3,{id:"a-regular-group-is-too-noisy--can-i-switch-it-to-a-topic-group",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-regular-group-is-too-noisy--can-i-switch-it-to-a-topic-group",children:"#"}),"A regular group is too noisy — can I switch it to a topic group?"]}),`
`,(0,t.jsx)(s.p,{children:'Yes, but the group owner or a group admin has to do it: Group Settings → Group Management → Message format → "Topic messages". The bot can\'t change group settings for you.'}),`
`,(0,t.jsxs)(s.h2,{id:"sessions",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sessions",children:"#"}),"Sessions"]}),`
`,(0,t.jsxs)(s.h3,{id:"does-restarting-the-daemon-lose-context",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#does-restarting-the-daemon-lose-context",children:"#"}),"Does restarting the daemon lose context?"]}),`
`,(0,t.jsxs)(s.p,{children:["Not with the default tmux backend. The CLI keeps running inside tmux, and after ",(0,t.jsx)(s.code,{children:"botmux restart"})," the next message reattaches to the same process."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Without tmux installed, botmux does ",(0,t.jsx)(s.strong,{children:"not"})," quietly fall back to pty; it shows a card asking you to install tmux first."]}),`
`,(0,t.jsxs)(s.li,{children:["pty is used only when you explicitly set ",(0,t.jsx)(s.code,{children:"BACKEND_TYPE=pty"})," (or ",(0,t.jsx)(s.code,{children:'backendType: "pty"'})," for one bot). pty sessions ",(0,t.jsx)(s.strong,{children:"don't survive a daemon restart"})," and have to be relaunched."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"what-happens-to-work-in-progress-when-the-cli-restarts-mid-way",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-happens-to-work-in-progress-when-the-cli-restarts-mid-way",children:"#"}),"What happens to work in progress when the CLI restarts mid-way?"]}),`
`,(0,t.jsx)(s.p,{children:"When the CLI exits unexpectedly (a crash, the tmux server going away, and so on), botmux relaunches it with the previous context and reads the transcript the old process left behind to see whether work was cut off:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"the previous turn hadn't finished"}),", such as a review half-way through;"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"background tasks died with the old process"}),", such as Claude Code background commands, Monitors, or background agents."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"If so, the resumed CLI first gets a short note (it was just restarted, which background tasks were interrupted, check and continue), and one notice appears in the topic. Nothing is posted when nothing was interrupted."}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"The same check runs on a cold resume after a suspend or a daemon restart; the note is placed in front of the next message to the CLI. CLIs that take the first message as a launch argument, such as Pi, only get the topic notice."}),`
`,(0,t.jsx)(s.li,{children:"Only the transcript is read, never the screen. This covers Claude Code, plus CLIs with structured transcripts such as Pi and Codex (for those, only whether the turn finished)."}),`
`]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.strong,{children:"Messages not yet handed to the CLI aren't lost:"})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"A first message passed as a launch argument, where the CLI exited before starting on it, is typed in again after the restart."}),`
`,(0,t.jsx)(s.li,{children:"Messages still queued when the daemon restarts are delivered by the session's next worker."}),`
`,(0,t.jsx)(s.li,{children:"Messages older than 24 hours aren't re-delivered; the topic says they weren't delivered instead. The same happens when another restart interrupts re-delivery and delivery can't be confirmed."}),`
`,(0,t.jsx)(s.li,{children:"A message the CLI had already received and started on is not typed in again; the note above reminds it to continue. It is re-sent only when the restart has to open a new session without the old context."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"does-a-session-use-memory-forever-if-i-dont-close-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#does-a-session-use-memory-forever-if-i-dont-close-it",children:"#"}),"Does a session use memory forever if I don't close it?"]}),`
`,(0,t.jsx)(s.p,{children:'No. Each bot has two automatic limits. A reclaimed session is "suspended": the CLI process exits and frees memory, but the topic stays, and the next message restores the context from disk (usually within a few seconds).'}),`




















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Rule"}),(0,t.jsx)(s.th,{children:"Default"}),(0,t.jsx)(s.th,{children:"Where to change it"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Max resident sessions: beyond this, the least recently used session is suspended"}),(0,t.jsx)(s.td,{children:"30"}),(0,t.jsxs)(s.td,{children:["Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Resident session limit"}),", or ",(0,t.jsx)(s.code,{children:"maxLiveWorkers"})," in ",(0,t.jsx)(s.code,{children:"bots.json"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Idle auto-suspend: suspend after N minutes of continuous idle"}),(0,t.jsx)(s.td,{children:"Off"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Idle auto-suspend (minutes)"})," in the same place, or ",(0,t.jsx)(s.code,{children:"idleSuspendMinutes"})," in ",(0,t.jsx)(s.code,{children:"bots.json"})]})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"A session that is producing an answer is never interrupted."}),`
`,(0,t.jsx)(s.li,{children:"A session whose main turn has ended while background tasks keep running (the card shows \"⏳ Main turn ended · background tasks running\") isn't suspended either — suspending would kill those tasks, and they can't be brought back."}),`
`,(0,t.jsx)(s.li,{children:"Adopted external terminals and sessions that can't be resumed are exempt."}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"To clean up by hand:"}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"You want to"}),(0,t.jsx)(s.th,{children:"Command"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Preview, then bulk-suspend sessions idle for 7 days"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"botmux maintenance suspend-idle --older-than 7d --dry-run"}),", then replace ",(0,t.jsx)(s.code,{children:"--dry-run"})," with ",(0,t.jsx)(s.code,{children:"--yes"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Close one session"}),(0,t.jsxs)(s.td,{children:["Send ",(0,t.jsx)(s.code,{children:"/close"})," in the topic, or ",(0,t.jsx)(s.code,{children:"botmux delete <id>"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Close all sessions"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"botmux delete all"}),", or batch-close in the Dashboard"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Clean up sessions whose process already exited"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"botmux delete stopped"})})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["More commands: ",(0,t.jsx)(s.a,{href:"/en/cli-commands.html",children:"CLI Commands"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"can-i-follow-up-or-interrupt-a-running-session",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#can-i-follow-up-or-interrupt-a-running-session",children:"#"}),"Can I follow up or interrupt a running session?"]}),`
`,(0,t.jsx)(s.p,{children:"You can follow up. What happens to a new message depends on who sent it:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"A person"}),": it goes to the CLI right away. CLIs that accept input while busy (such as Claude Code and Codex) may fold it into the current turn as an addition; ZCode stops the current turn and takes the new message instead; other CLIs queue it and enter it after the turn ends. With ",(0,t.jsx)(s.strong,{children:"Everyone"})," selected for the group's serial message handling, people's messages all queue. With ",(0,t.jsx)(s.strong,{children:"Other people only"}),", the current sender's follow-ups keep the ordinary behavior above while nobody else is queued; if other people are already queued, those follow-ups wait behind them in arrival order. Other people's messages are queued, acknowledged, and run automatically under their own identity."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Another bot"}),": by default it is queued and entered in order after the current turn ends; it never joins that turn. A bot that really needs to cut in puts ",(0,t.jsx)(s.code,{children:"@steer"})," on the first semantic line of the body. This behaviour is controlled by the ",(0,t.jsx)(s.strong,{children:"Serialize bot-to-bot messages"})," switch: the global toggle in Dashboard → Settings → Bot-to-bot messages is on by default, and each bot can override it with a three-state choice — follow global (currently on/off) / enabled / disabled — in Bot Defaults → Cross-bot. When the global switch or a single bot's override is off, other bots are treated like people and their messages can be inserted directly into the current turn on CLIs that accept input while busy (such as Claude Code, Codex, Codex App and Remote Runner). Even with queueing off, a peer bot can still put ",(0,t.jsx)(s.code,{children:"@steer"})," on the first semantic line to cut in explicitly; the directive is stripped and never reaches the model. The setting takes effect immediately after saving, with no restart. The per-group serial handling of multi-person messages is a separate switch and is unaffected."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"To stop and change course right away:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Tap ",(0,t.jsx)(s.strong,{children:"⏹ Stop"})," on the card, or send ",(0,t.jsx)(s.code,{children:"/stop"})," in the topic. It interrupts only the current turn; the session and its context stay."]}),`
`,(0,t.jsxs)(s.li,{children:["When the card shows the terminal screenshot, you can also tap the ",(0,t.jsx)(s.code,{children:"Esc"})," or ",(0,t.jsx)(s.code,{children:"^C"})," keys; in the web terminal you can press keys directly."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"Then send your new request."}),`
`,(0,t.jsxs)(s.h3,{id:"wrong-working-directory-or-repository",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wrong-working-directory-or-repository",children:"#"}),"Wrong working directory or repository?"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"workingDir"})," searches for git repos ",(0,t.jsx)(s.strong,{children:"downward"})," from that directory (up to 3 levels), never upward. Point it at a folder with many repos (such as ",(0,t.jsx)(s.code,{children:"~/projects"}),") to list them all; point it at one repo to list only that repo (and its worktrees)."]}),`
`,(0,t.jsxs)(s.li,{children:["Switch directories temporarily: ",(0,t.jsx)(s.code,{children:"/cd <path>"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["Skip the repo picker and go straight into one repo: set ",(0,t.jsx)(s.code,{children:"defaultWorkingDir"})," (see side effects in ",(0,t.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common Pitfalls"}),")."]}),`
`,(0,t.jsxs)(s.li,{children:["Don't set ",(0,t.jsx)(s.code,{children:"workingDir"})," to ",(0,t.jsx)(s.code,{children:"~"})," — there are too many folders to scan."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/repo"})," numbers can change; use ",(0,t.jsx)(s.code,{children:"/repo <project-name>"})," to pick a repo."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"session-does-not-start",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-does-not-start",children:"#"}),"Session does not start"]}),`
`,(0,t.jsxs)(s.p,{children:["Symptom: the session never starts, or the first message errors with ",(0,t.jsx)(s.code,{children:"zsh: parse error near '\\n'"}),"."]}),`
`,(0,t.jsxs)(s.p,{children:["Usually your login shell (",(0,t.jsx)(s.code,{children:"$SHELL"}),', often bash) has a "switch to another shell" line in its startup file. The classic one is in ',(0,t.jsx)(s.code,{children:"~/.bashrc"}),":"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [ "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"-t"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ]; "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"then"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" exec"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" zsh"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"; "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"fi"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # common when chsh doesn't take effect"})]})})})}),`
`,(0,t.jsxs)(s.p,{children:["botmux starts the session inside tmux with ",(0,t.jsx)(s.code,{children:"<$SHELL> -i -c '…start the CLI'"}),". ",(0,t.jsx)(s.code,{children:"-i"})," loads that startup file, ",(0,t.jsx)(s.code,{children:"exec zsh"})," replaces the shell, and the command that starts the CLI never runs — so the first message lands in an empty shell. botmux detects this and posts a diagnostic card instead of typing the message into the empty shell."]}),`
`,(0,t.jsx)(s.p,{children:"Pick one fix:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsxs)(s.strong,{children:["Set ",(0,t.jsx)(s.code,{children:"launchShell"})," (recommended)"]}),": start this bot directly with the target shell, skipping the startup file that switches shells."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["In Lark, send ",(0,t.jsx)(s.code,{children:"/botconfig set launchShell zsh"}),";"]}),`
`,(0,t.jsxs)(s.li,{children:["or fill it in under Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Launch shell"}),";"]}),`
`,(0,t.jsxs)(s.li,{children:["or add ",(0,t.jsx)(s.code,{children:'"launchShell": "zsh"'})," to ",(0,t.jsx)(s.code,{children:"bots.json"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["PATH, nvm, and the like must live in the chosen shell's own startup file (such as ",(0,t.jsx)(s.code,{children:".zshrc"}),"; for fish, ",(0,t.jsx)(s.code,{children:"~/.config/fish/config.fish"}),")."]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Fix the startup file"}),": only switch when you open a terminal by hand: ",(0,t.jsx)(s.code,{children:'[ -z "$BASH_EXECUTION_STRING" ] && [ -t 1 ] && exec zsh'})," (put PATH, nvm, etc. before this line)."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Then run ",(0,t.jsx)(s.code,{children:"botmux restart"})," and send another message. This only affects backends that start through a shell (",(0,t.jsx)(s.code,{children:"tmux"})," / ",(0,t.jsx)(s.code,{children:"zellij"})," / ",(0,t.jsx)(s.code,{children:"zmx"})," / ",(0,t.jsx)(s.code,{children:"hc"}),"); the ",(0,t.jsx)(s.code,{children:"pty"})," backend starts the CLI directly and isn't affected."]}),`
`,(0,t.jsxs)(s.h3,{id:"the-workbench-or-terminal-wont-load-on-my-phone",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-workbench-or-terminal-wont-load-on-my-phone",children:"#"}),"The Workbench or terminal won't load on my phone?"]}),`
`,(0,t.jsxs)(s.p,{children:["If it works on your computer but on your phone the Workbench is blank or the terminal never shows up, open ",(0,t.jsx)(s.code,{children:"<your Dashboard address>/workbench-doctor"})," in the phone's browser."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"This self-check page needs no sign-in. It checks the service version, sign-in state (cookies), the terminal link and the live connections on its own."}),`
`,(0,t.jsx)(s.li,{children:"When it finishes, send a screenshot to the bot or a maintainer. It shows whether the cause is the network, the sign-in state or a stale cache."}),`
`,(0,t.jsx)(s.li,{children:"The page never shows any token or secret, so the screenshot is safe to share."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["For what each check means, see ",(0,t.jsx)(s.a,{href:"/en/workbench.html#phone-wont-load-it-use-the-self-check-page",children:"Agent Workbench · Phone won't load it? Use the self-check page"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"install-and-environment",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#install-and-environment",children:"#"}),"Install and environment"]}),`
`,(0,t.jsxs)(s.h3,{id:"how-do-i-upgrade",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-do-i-upgrade",children:"#"}),"How do I upgrade?"]}),`
`,(0,t.jsxs)(s.p,{children:["The safest way is to ",(0,t.jsx)(s.strong,{children:"re-run the install command"}),", no matter how you installed originally (npm / pnpm global installs included):"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["It replaces ",(0,t.jsx)(s.code,{children:"~/.botmux/bin/botmux"})," in place. The download is test-run on your machine first; if it can't run, the installer errors out and ",(0,t.jsx)(s.strong,{children:"keeps your current version"}),"."]}),`
`,(0,t.jsx)(s.li,{children:"You can run it again safely: it won't add PATH twice, and it doesn't need Node."}),`
`,(0,t.jsxs)(s.li,{children:["Afterwards, ",(0,t.jsx)(s.strong,{children:"open a new terminal"})," and run ",(0,t.jsx)(s.code,{children:"botmux restart"}),". The installer puts ",(0,t.jsx)(s.code,{children:"~/.botmux/bin"})," at the front of PATH, and only a new terminal is guaranteed to pick up the new version."]}),`
`,(0,t.jsxs)(s.li,{children:["The ",(0,t.jsx)(s.code,{children:"botmux"})," command inside sessions always matches the daemon version; no separate upgrade needed."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"On v3.18.0 or later you can also use the built-in command:"}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"You want to"}),(0,t.jsx)(s.th,{children:"Command"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Upgrade to the latest stable release"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"botmux update"})," (",(0,t.jsx)(s.code,{children:"botmux upgrade"})," is the same)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Switch to a preview channel"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"botmux update canary"})," (",(0,t.jsx)(s.code,{children:"beta"}),", ",(0,t.jsx)(s.code,{children:"rc"}),", ",(0,t.jsx)(s.code,{children:"next"})," also work)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Install a specific version"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"botmux update 3.28.0"})})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Install a specific version with curl (same for rollback or pinning; the tag needs the ",(0,t.jsx)(s.code,{children:"v"}),"):"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_VERSION"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"v3.18.8"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["⚠️ ",(0,t.jsx)(s.code,{children:"BOTMUX_VERSION"})," must come right before the ",(0,t.jsx)(s.code,{children:"sh"})," on the ",(0,t.jsx)(s.strong,{children:"right"})," of the pipe. If you write ",(0,t.jsx)(s.code,{children:"BOTMUX_VERSION=… curl … | sh"}),", only curl sees the variable, ",(0,t.jsx)(s.code,{children:"sh"})," doesn't, and you silently get the latest version."]}),`
`]}),`
`,(0,t.jsxs)(s.h4,{id:"why-can-releases-older-than-v3180-only-upgrade-via-curl",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#why-can-releases-older-than-v3180-only-upgrade-via-curl",children:"#"}),"Why can releases older than v3.18.0 only upgrade via curl?"]}),`
`,(0,t.jsxs)(s.p,{children:['From v3.18.0 the npm package switched from "Node + source" to ',(0,t.jsx)(s.strong,{children:"platform binaries"}),", and ",(0,t.jsx)(s.code,{children:"node-pty"})," left the dependencies. Old releases' ",(0,t.jsx)(s.code,{children:"botmux upgrade"})," handed the job to npm: crossing this version, npm deletes ",(0,t.jsx)(s.code,{children:"node-pty"})," from the old directory, but the old daemon still loads it on restart, fails with ",(0,t.jsx)(s.code,{children:"ERR_MODULE_NOT_FOUND"}),", and none of the bots come back (the output may already say \"restarting to apply the update\"). curl drops in the new binary without relying on the old directory, so it's the one safe way across this version. If you're not sure how you installed, just use curl."]}),`
`,(0,t.jsxs)(s.h3,{id:"how-do-i-fix-please-run-login--api-error-403",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-do-i-fix-please-run-login--api-error-403",children:"#"}),"How do I fix ",(0,t.jsx)(s.code,{children:"Please run /login · API Error: 403"}),"?"]}),`
`,(0,t.jsx)(s.p,{children:"First work out which side wants a login:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Lark authorization rejected"})," (calling Lark APIs as the user failed): send ",(0,t.jsx)(s.code,{children:"/login"})," in the topic, open the authorization link, then copy the address the browser lands on (",(0,t.jsx)(s.code,{children:"http://127.0.0.1:9768/callback?..."})," — it's normal that the page doesn't load) back into the topic."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"The model gateway returns 403"}),": unrelated to Lark; usually an environment variable or gateway token problem. A common cause is bash users putting variables in ",(0,t.jsx)(s.code,{children:".bash_profile"}),", which ",(0,t.jsx)(s.code,{children:"bash -i"})," doesn't read (see ",(0,t.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common Pitfalls"}),")."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsxs)(s.strong,{children:["claude keeps asking for ",(0,t.jsx)(s.code,{children:"/login"})," on macOS"]})}),`
`,(0,t.jsxs)(s.p,{children:["claude stores its login token in two places, and the two drifting apart is the main reason for ",(0,t.jsx)(s.code,{children:"Please run /login"})," on macOS:"]}),`

















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Where"}),(0,t.jsx)(s.th,{children:"Who uses it"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Keychain item ",(0,t.jsx)(s.code,{children:"Claude Code-credentials"})]}),(0,t.jsx)(s.td,{children:"claude running in the GUI, and botmux's default (non-isolated) setup"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["File ",(0,t.jsx)(s.code,{children:"~/.claude/.credentials.json"})]}),(0,t.jsxs)(s.td,{children:["Running ",(0,t.jsx)(s.code,{children:"/login"})," over SSH can only write here"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:['As long as the keychain item exists, claude reads only the keychain, never the file. So "',(0,t.jsx)(s.code,{children:"/login"}),' over SSH succeeded (it only wrote the file), but the GUI and the bot still use the old keychain token". On top of that, claude rotates the token on refresh, so whichever side refreshes first invalidates the other, and everyone gets logged out.']}),`
`,(0,t.jsx)(s.p,{children:"Stick to the file as the only source:"}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsx)(s.li,{children:"Don't use claude code in the GUI; it writes the token to the keychain."}),`
`,(0,t.jsxs)(s.li,{children:["Always update the token by running ",(0,t.jsx)(s.code,{children:"/login"})," over SSH."]}),`
`,(0,t.jsx)(s.li,{children:"If an old keychain item already exists, delete it."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"botmux-history-returns-400-or-the-lark-gateway-returns-411",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-history-returns-400-or-the-lark-gateway-returns-411",children:"#"}),(0,t.jsx)(s.code,{children:"botmux history"})," returns 400, or the Lark gateway returns 411?"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"400"}),": usually the Lark app is missing a permission (such as ",(0,t.jsx)(s.code,{children:"im:message.group_msg"}),"). Enable the full permission list."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"411"}),": older versions sent GET requests with an empty body, which the Lark gateway rejects. Upgrade to a newer version."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"does-it-support-lark-international-larksuitecom",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#does-it-support-lark-international-larksuitecom",children:"#"}),"Does it support Lark (international, larksuite.com)?"]}),`
`,(0,t.jsx)(s.p,{children:"Yes. Both Feishu (feishu.cn) and Lark (larksuite.com) work:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["When you scan to create an app, China vs. international is ",(0,t.jsx)(s.strong,{children:"detected automatically"}),"; when you paste the AppID / Secret by hand, you choose once."]}),`
`,(0,t.jsx)(s.li,{children:"Each bot connects to the domain of its own edition. One machine can run Feishu and Lark bots side by side, with separate login credentials."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"can-i-update-an-agent-cli-from-its-lark-notice",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#can-i-update-an-agent-cli-from-its-lark-notice",children:"#"}),"Can I update an agent CLI from its Lark notice?"]}),`
`,(0,t.jsx)(s.p,{children:"Yes. The primary bot checks the host CLIs configured for the fleet and sends new-version notices to its owner. Supported installations show an update button. Progress, success and failure appear on the same card. Botmux verifies the version at the original launcher after installation. This action does not ask Botmux to restart itself or any sessions."}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"CLI"}),(0,t.jsx)(s.th,{children:"Host installation eligible for the update button"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Codex / Codex App"}),(0,t.jsxs)(s.td,{children:["Official ",(0,t.jsx)(s.code,{children:"@openai/codex"})," in a writable npm global prefix"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Claude Code"}),(0,t.jsxs)(s.td,{children:["Official ",(0,t.jsx)(s.code,{children:"@anthropic-ai/claude-code"})," in a writable npm global prefix"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Antigravity CLI"}),(0,t.jsxs)(s.td,{children:["Official ",(0,t.jsx)(s.code,{children:"agy"})," in the installer's default location, via ",(0,t.jsx)(s.code,{children:"agy update"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Cursor CLI"}),(0,t.jsxs)(s.td,{children:["Official ",(0,t.jsx)(s.code,{children:"agent"})," or ",(0,t.jsx)(s.code,{children:"cursor-agent"})," in the installer's default location, via ",(0,t.jsx)(s.code,{children:"update --channel cursor"})]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Use the original installer for custom wrappers, remote runners, native Claude Code installs and system package managers. Botmux does not order Cursor builds with the same release date and different commit hashes."}),`
`,(0,t.jsxs)(s.h3,{id:"can-i-launch-the-cli-through-ccr-a-custom-gateway-or-a-wrapper",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#can-i-launch-the-cli-through-ccr-a-custom-gateway-or-a-wrapper",children:"#"}),"Can I launch the CLI through ccr, a custom gateway, or a wrapper?"]}),`
`,(0,t.jsxs)(s.p,{children:["Yes. Write a wrapper script that passes its arguments (",(0,t.jsx)(s.code,{children:'"$@"'}),") straight through, then set ",(0,t.jsx)(s.code,{children:"cliPathOverride"})," to that script's path when editing the bot in ",(0,t.jsx)(s.code,{children:"botmux setup"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"chinese-characters-or-emoji-show-up-as-boxes-in-screenshots",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#chinese-characters-or-emoji-show-up-as-boxes-in-screenshots",children:"#"}),"Chinese characters or emoji show up as boxes in screenshots?"]}),`
`,(0,t.jsxs)(s.p,{children:["Fonts are missing. On Debian / Ubuntu the daemon tries to install ",(0,t.jsx)(s.code,{children:"fonts-noto-cjk"})," and ",(0,t.jsx)(s.code,{children:"fonts-noto-color-emoji"})," automatically (needs root or passwordless sudo). On other Linux distributions, install Noto CJK and Noto Color Emoji by hand, then restart the daemon."]}),`
`,(0,t.jsxs)(s.h3,{id:"a-bot-with-cliid-gemini-no-longer-starts",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-bot-with-cliid-gemini-no-longer-starts",children:"#"}),"A bot with ",(0,t.jsx)(s.code,{children:'cliId: "gemini"'})," no longer starts?"]}),`
`,(0,t.jsxs)(s.p,{children:["Gemini CLI has been retired and the ",(0,t.jsx)(s.code,{children:"gemini"})," adapter removed. That bot refuses to start with a hint to switch to Antigravity; other bots keep running. To migrate:"]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:["Install ",(0,t.jsx)(s.code,{children:"agy"})," and sign in with a Google account (or set ",(0,t.jsx)(s.code,{children:'modelProvider: "gemini"'})," in ",(0,t.jsx)(s.code,{children:"~/.gemini/antigravity-cli/settings.json"})," and provide ",(0,t.jsx)(s.code,{children:"GEMINI_API_KEY"}),")."]}),`
`,(0,t.jsxs)(s.li,{children:["Change ",(0,t.jsx)(s.code,{children:"cliId"})," to ",(0,t.jsx)(s.code,{children:'"antigravity"'})," (in ",(0,t.jsx)(s.code,{children:"bots.json"})," or with ",(0,t.jsx)(s.code,{children:"botmux setup"}),")."]}),`
`,(0,t.jsxs)(s.li,{children:["Run ",(0,t.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["The old ",(0,t.jsx)(s.code,{children:"cliPathOverride"})," / ",(0,t.jsx)(s.code,{children:"wrapperCli"})," (such as ",(0,t.jsx)(s.code,{children:"ttadk gemini"}),"), Gemini ",(0,t.jsx)(s.code,{children:"model"})," names, and ",(0,t.jsx)(s.code,{children:"GEMINI_CLI_HOME"})," don't carry over. See ",(0,t.jsx)(s.a,{href:"/en/adapters.html",children:"CLI Adapters"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"messages-sent-while-coco-is-busy-get-lost",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#messages-sent-while-coco-is-busy-get-lost",children:"#"}),"Messages sent while CoCo is busy get lost?"]}),`
`,(0,t.jsxs)(s.p,{children:["Upgrade to ",(0,t.jsx)(s.strong,{children:"CoCo 0.120.32 or later"}),". Messages sent while it's busy go into CoCo's own queue, which relies on that version's behavior."]}),`
`,(0,t.jsxs)(s.h3,{id:"does-it-work-on-windows",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#does-it-work-on-windows",children:"#"}),"Does it work on Windows?"]}),`
`,(0,t.jsxs)(s.p,{children:["Native Windows isn't supported: the daemon only runs on Unix-like systems, and there's no Windows build (neither curl nor npm can install one). Install inside ",(0,t.jsx)(s.strong,{children:"WSL2"})," and follow the Linux steps there."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Ffaq.md"]={toc:[{id:"the-bot-doesnt-reply",text:"The bot doesn't reply",depth:2},{id:"a-no-messages-at-all",text:"A. No messages at all",depth:3},{id:"manual-open-platform-setup",text:"Finish Open Platform setup manually",depth:4},{id:"ai-diagnostics",text:"Let an AI run read-only diagnostics",depth:4},{id:"optional-events",text:"Optional events: @ by editing, recall sync, disbanded groups",depth:4},{id:"b-others-cant-use-it",text:"B. Others can't use it",depth:3},{id:"c-terminal-has-output-but-nothing-reached-lark",text:"C. Terminal has output but nothing reached Lark",depth:3},{id:"permissions-and-mentions",text:"Permissions and mentions",depth:2},{id:"how-are-permissions-divided-who-can-operate-the-bot",text:"How are permissions divided? Who can operate the bot?",depth:3},{id:"how-do-i-let-a-whole-group-use-it",text:"How do I let a whole group use it?",depth:3},{id:"how-do-i-give-someone-a-few-trial-messages",text:"How do I give someone a few trial messages?",depth:3},{id:"whats-the-difference-between-on-call-and-grant",text:"What's the difference between on-call and `/grant`?",depth:3},{id:"why-must-i-mention-the-bot-in-groups",text:"Why must I mention the bot in groups?",depth:3},{id:"how-do-multiple-bots-work-together",text:"How do multiple bots work together?",depth:3},{id:"can-i-stop-people-from-adding-the-bot-to-groups",text:"Can I stop people from adding the bot to groups?",depth:3},{id:"can-a-bot-added-to-a-new-group-read-earlier-chat-history",text:"Can a bot added to a new group read earlier chat history?",depth:3},{id:"a-regular-group-is-too-noisy--can-i-switch-it-to-a-topic-group",text:"A regular group is too noisy — can I switch it to a topic group?",depth:3},{id:"sessions",text:"Sessions",depth:2},{id:"does-restarting-the-daemon-lose-context",text:"Does restarting the daemon lose context?",depth:3},{id:"what-happens-to-work-in-progress-when-the-cli-restarts-mid-way",text:"What happens to work in progress when the CLI restarts mid-way?",depth:3},{id:"does-a-session-use-memory-forever-if-i-dont-close-it",text:"Does a session use memory forever if I don't close it?",depth:3},{id:"can-i-follow-up-or-interrupt-a-running-session",text:"Can I follow up or interrupt a running session?",depth:3},{id:"wrong-working-directory-or-repository",text:"Wrong working directory or repository?",depth:3},{id:"session-does-not-start",text:"Session does not start",depth:3},{id:"the-workbench-or-terminal-wont-load-on-my-phone",text:"The Workbench or terminal won't load on my phone?",depth:3},{id:"install-and-environment",text:"Install and environment",depth:2},{id:"how-do-i-upgrade",text:"How do I upgrade?",depth:3},{id:"why-can-releases-older-than-v3180-only-upgrade-via-curl",text:"Why can releases older than v3.18.0 only upgrade via curl?",depth:4},{id:"how-do-i-fix-please-run-login--api-error-403",text:"How do I fix `Please run /login · API Error: 403`?",depth:3},{id:"botmux-history-returns-400-or-the-lark-gateway-returns-411",text:"`botmux history` returns 400, or the Lark gateway returns 411?",depth:3},{id:"does-it-support-lark-international-larksuitecom",text:"Does it support Lark (international, larksuite.com)?",depth:3},{id:"can-i-update-an-agent-cli-from-its-lark-notice",text:"Can I update an agent CLI from its Lark notice?",depth:3},{id:"can-i-launch-the-cli-through-ccr-a-custom-gateway-or-a-wrapper",text:"Can I launch the CLI through ccr, a custom gateway, or a wrapper?",depth:3},{id:"chinese-characters-or-emoji-show-up-as-boxes-in-screenshots",text:"Chinese characters or emoji show up as boxes in screenshots?",depth:3},{id:"a-bot-with-cliid-gemini-no-longer-starts",text:'A bot with `cliId: "gemini"` no longer starts?',depth:3},{id:"messages-sent-while-coco-is-busy-get-lost",text:"Messages sent while CoCo is busy get lost?",depth:3},{id:"does-it-work-on-windows",text:"Does it work on Windows?",depth:3}],title:"FAQ / Troubleshooting",headingTitle:"FAQ / Troubleshooting",frontmatter:{}},n.d(s,{},{default:o})}}]);