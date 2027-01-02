"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[8],{Hb(e,s,n){n.N(s);var t=n.r("A"),r=n.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",model:"model",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"streaming-cards",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#streaming-cards",children:"#"}),"Streaming Cards"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.video,{src:"../img/video-v2-daily-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,t.jsx)(s.p,{children:"Botmux uses Lark cards to show what the CLI is doing, and lets you control it right from your phone. This page goes from most common to advanced: first what shows up during a turn, then the status card, dynamic single cards and the switches, and finally the features for scripts and integrators."}),`
`,(0,t.jsxs)(s.h2,{id:"what-shows-up-in-the-chat-during-a-turn",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-shows-up-in-the-chat-during-a-turn",children:"#"}),"What shows up in the chat during a turn"]}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Layer"}),(0,t.jsx)(s.th,{children:"What it is"}),(0,t.jsx)(s.th,{children:"How to turn it off"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Terminal status card"})}),(0,t.jsx)(s.td,{children:"One card per turn with a live terminal screenshot and session controls"}),(0,t.jsxs)(s.td,{children:["Bot-level ",(0,t.jsx)(s.code,{children:"disableStreamingCard"}),", or ",(0,t.jsx)(s.code,{children:"/card off"})," in this chat"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Thinking process (CoT)"})}),(0,t.jsx)(s.td,{children:"The CLI's thinking text and tool calls, streamed as a native Lark CoT message"}),(0,t.jsxs)(s.td,{children:["Bot-level ",(0,t.jsx)(s.code,{children:"cotEnabled: false"}),", or ",(0,t.jsx)(s.code,{children:"/cot off"})," in this chat"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Message status marks"})}),(0,t.jsx)(s.td,{children:'Only in chats with the status card off: a "GoGoGo" reaction on your message when work starts, swapped for ✅ when it ends'}),(0,t.jsxs)(s.td,{children:["Bot-level ",(0,t.jsx)(s.code,{children:"silentTurnReactions: true"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Replies"})}),(0,t.jsxs)(s.td,{children:["Answers, images, files and cards the agent sends with ",(0,t.jsx)(s.code,{children:"botmux send"})]}),(0,t.jsxs)(s.td,{children:["Sent on demand. Set ",(0,t.jsx)(s.code,{children:"adaptiveReplies"})," to allow format selection."]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"A few notes:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Status marks and the status card are ",(0,t.jsx)(s.strong,{children:"either/or"}),": with the status card on, no reactions are added; with it off, the reaction is the only lightweight progress signal. Swap the two emoji with ",(0,t.jsx)(s.code,{children:"receivedReactionEmoji"})," / ",(0,t.jsx)(s.code,{children:"doneReactionEmoji"})," (see ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"}),")."]}),`
`,(0,t.jsx)(s.li,{children:"The thinking process needs Lark PC ≥ 7.70 or mobile ≥ 7.74, and only appears for CLIs that emit thinking (Claude Code, Codex, TraeX, Pi, Kimi and others)."}),`
`,(0,t.jsx)(s.li,{children:'To get "one card per turn" instead, see the "Dynamic single cards" section below.'}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"let-the-model-choose-the-reply-format",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#let-the-model-choose-the-reply-format",children:"#"}),"Let the model choose the reply format"]}),`
`,(0,t.jsxs)(s.p,{children:["Select a Lark bot in the Dashboard, open ",(0,t.jsx)(s.strong,{children:"Message cards"}),", select ",(0,t.jsx)(s.strong,{children:"Default mode"}),", and enable ",(0,t.jsx)(s.strong,{children:"Let the model choose the reply format"}),". This switch is off by default and applies only to that bot. Dynamic single cards still receive updates in place. The terminal status card has its own switch."]}),`
`,(0,t.jsxs)(s.p,{children:["Native thinking and tool activity defaults to off in this mode to avoid a separate collapsed completion message. Enable ",(0,t.jsx)(s.strong,{children:"CoT thinking and tool activity"})," to see it again. Explicit preferences take precedence. Completion reactions on the original message are independent."]}),`
`,(0,t.jsx)(s.p,{children:"Short answers default to plain chat bubbles. Lists, emphasis and links can use rich text. Tables, charts and messages requiring buttons keep their cards. Bubbles have no card footer or action menu."}),`
`,(0,t.jsxs)(s.p,{children:["The model can select a format with ",(0,t.jsx)(s.code,{children:"botmux send --reply-format"}),". For automatically forwarded replies or when the flag is omitted, Botmux uses the formatting in the answer."]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --response-kind"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" final"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --reply-format"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" text"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Done.'"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --response-kind"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" final"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --reply-format"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '**Result** All checks passed.'"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --response-kind"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" final"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --reply-format"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" card"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Choose the next step.'"})]})]})})}),`
`,(0,t.jsxs)(s.p,{children:["Each command is a separate example. Selecting ",(0,t.jsx)(s.code,{children:"card"})," only sets the format. Use existing card controls to add buttons."]}),`
`,(0,t.jsxs)(s.h2,{id:"terminal-status-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#terminal-status-card",children:"#"}),"Terminal status card"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780419090587_img_v3_0212a_553ca347-4a93-491f-a2ef-30d00a374cdg.jpg",alt:"Streaming card"})}),`
`,(0,t.jsxs)(s.p,{children:["The card body is a ",(0,t.jsx)(s.strong,{children:"live screenshot"})," of the terminal: xterm renders the CLI's interface in the background as an image (borders and colors included), instead of converting output to text."]}),`
`,(0,t.jsxs)(s.h3,{id:"the-header-color-is-the-status",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-header-color-is-the-status",children:"#"}),"The header color is the status"]}),`























































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Status"}),(0,t.jsx)(s.th,{children:"Color"}),(0,t.jsx)(s.th,{children:"When"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Starting…"}),(0,t.jsx)(s.td,{children:"Yellow"}),(0,t.jsx)(s.td,{children:"The CLI is still starting"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Working"}),(0,t.jsx)(s.td,{children:"Blue"}),(0,t.jsx)(s.td,{children:"The turn is in progress"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Analyzing…"}),(0,t.jsx)(s.td,{children:"Purple"}),(0,t.jsx)(s.td,{children:"Analysis in progress"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Awaiting input / ✓ Turn ended · Awaiting input"}),(0,t.jsx)(s.td,{children:"Green"}),(0,t.jsx)(s.td,{children:"The turn is done; send the next message"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"✓ Turn ended (AI determined no reply was needed) · Awaiting input"}),(0,t.jsx)(s.td,{children:"Green"}),(0,t.jsx)(s.td,{children:"The AI decided this turn needs no answer; see below"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"⏳ Main turn ended · background tasks running (N)"}),(0,t.jsx)(s.td,{children:"Light blue"}),(0,t.jsxs)(s.td,{children:["The main agent has answered, but background work it started (background agents, ",(0,t.jsx)(s.code,{children:"run_in_background"})," Bash, Monitor, Grok background tasks) is still running; N matches the web terminal, and the turn only counts as done once all of it finishes"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"No recent progress"}),(0,t.jsx)(s.td,{children:"Red"}),(0,t.jsx)(s.td,{children:"No progress seen for a long time"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Limit reached"}),(0,t.jsx)(s.td,{children:"Red"}),(0,t.jsx)(s.td,{children:'The model quota is used up; turns green "Ready to retry" once a retry is possible'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Interrupted"}),(0,t.jsx)(s.td,{children:"Orange"}),(0,t.jsx)(s.td,{children:"The turn was interrupted"})]})]})]}),`
`,(0,t.jsxs)(s.h3,{id:"no-reply-needed",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#no-reply-needed",children:"#"}),'"No reply needed" and timing']}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"No reply needed"}),'. When the AI decides a message needs no answer, the status card header automatically reads "✓ Turn ended (AI determined no reply was needed) · Awaiting input". You still get a status update when you @mention the bot. If another bot sent the mention and the session has moved on to a newer turn, BotMux skips the older turn’s “no reply needed” text receipt to avoid flooding the conversation. To request an answer, @mention the bot again and explicitly ask for a reply.']}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Waiting / execution time"}),": off by default; see ",(0,t.jsx)(s.a,{href:"#showing-timing",children:"Showing timing"})," below to turn it on."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"card-buttons",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#card-buttons",children:"#"}),"Card buttons"]}),`
`,(0,t.jsx)(s.p,{children:'Frequently used buttons sit on the card\'s main row. The low-frequency buttons marked "More Actions" below live in the "More Actions" collapsible panel under the main row; tap the panel title to open it.'}),`





















































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Button"}),(0,t.jsx)(s.th,{children:"What it does"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"📖 Show Output / 📕 Hide Output"}),(0,t.jsx)(s.td,{children:"More Actions. Expand or collapse the terminal screenshot; when expanded the panel also has 📝 Export Text and 🔃 Refresh"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"⌨️ Terminal Keys ▾ / ▴"}),(0,t.jsxs)(s.td,{children:["Appears when output is shown; shows or hides the terminal keys at the bottom of the card (see ",(0,t.jsx)(s.a,{href:"#interrupting-or-correcting-a-turn",children:"Interrupting or correcting a turn"})," below)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:'🖥️ Terminal (standalone cards such as the session card still show "🖥️ Open Web Terminal")'}),(0,t.jsxs)(s.td,{children:["The ",(0,t.jsx)(s.strong,{children:"first"})," primary-row button on the streaming status card; ",(0,t.jsx)(s.strong,{children:"read-only"}),' terminal view. The label is shortened to "Terminal" to fit narrow cards']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"🔑 Get Write Link"}),(0,t.jsxs)(s.td,{children:["More Actions. Get a ",(0,t.jsx)(s.strong,{children:"writable"}),' terminal link. Flat groups first try a "visible only to you" card; topics, private chats, or a failed send fall back to a DM']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"🗜️ Compact"}),(0,t.jsxs)(s.td,{children:["Send ",(0,t.jsx)(s.code,{children:"/compact"})," to the CLI to compress context (shown only when the CLI supports it)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"⏲️ Idle auto-compact: on/off"}),(0,t.jsxs)(s.td,{children:["More Actions. Compact automatically after the session sits idle, same as ",(0,t.jsx)(s.a,{href:"/en/slash-commands.html",children:(0,t.jsx)(s.code,{children:"/idlecompact"})})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"⏹ Stop"}),(0,t.jsx)(s.td,{children:"Interrupt the current turn (same as ^C); the session stays. Only shown while the turn is still running"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"🔄 Restart"}),(0,t.jsxs)(s.td,{children:["Restart the CLI process while preserving session context, same as ",(0,t.jsx)(s.code,{children:"/restart"}),". Hidden for adopted and remote sessions"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"❌ Close Session"}),(0,t.jsxs)(s.td,{children:['Close the session; adopted sessions show "⏏ Disconnect" here. Admins can close any session; talk-only users can close the ',(0,t.jsx)(s.strong,{children:"topics they opened themselves"})," (per-topic direct messages included)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"🔁 Retry Last Task"}),(0,t.jsx)(s.td,{children:'Appears when the quota recovers and the status becomes "Ready to retry"'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Reasoning effort dropdown"}),(0,t.jsxs)(s.td,{children:["Codex sessions (tmux backend, no sandbox, not using RPC input) can change reasoning effort while running; it applies from the next turn. For managed local Claude Code sessions, saves made while idle or suspended apply after the next restart or cold resume. ",(0,t.jsx)(s.code,{children:"CLAUDE_CODE_EFFORT_LEVEL"})," and startup commands that set ",(0,t.jsx)(s.code,{children:"/effort"})," take precedence"]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:'You can hide buttons you don\'t need in the Dashboard (see "Hiding card buttons" below).'}),`
`,(0,t.jsxs)(s.h3,{id:"interrupting-or-correcting-a-turn",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#interrupting-or-correcting-a-turn",children:"#"}),"Interrupting or correcting a turn"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"You don't have to wait for it to finish."}),' With output shown, tap "⌨️ Terminal Keys ▾" and a set of terminal keys appears at the bottom of the card: × (Esc), ^C, ⇥ (Tab), ␣ (Space), ↵ (Enter), arrow keys, ▲ half page up, ▼ half page down. Tapping × presses Esc in the terminal; after interrupting, just send a new instruction.']}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The terminal keys are only available when ",(0,t.jsx)(s.strong,{children:"output is shown"}),", and remote backends (Riff / Mojo) don't have them. They start hidden; once you show them, later cards of the same session keep them shown until you hide them again."]}),`
`,(0,t.jsx)(s.li,{children:"A message you send while a turn is running: CLIs that accept input while busy (such as Claude Code and Codex) may fold it into that turn, ZCode switches to the new message, and other CLIs feed it in after the turn ends; messages from other bots always wait for the turn to end. To correct course immediately, tap × (Esc) or ⏹ Stop first."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"card-lifecycle",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#card-lifecycle",children:"#"}),"Card lifecycle"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"A new card each turn"}),": the previous card freezes as an archive, so history stays easy to follow. After a session is moved to another chat with ",(0,t.jsx)(s.a,{href:"/en/relay.html",children:(0,t.jsx)(s.code,{children:"/relay"})}),", the original card also freezes and loses its buttons."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Resumable after close"}),': the close card has a "▶️ Resume Session" button. When the CLI supports native resume, it also shows the native command (e.g. ',(0,t.jsx)(s.code,{children:"claude --resume <id>"}),") for manual recovery."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"cards-that-need-a-click-from-you",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cards-that-need-a-click-from-you",children:"#"}),"Cards that need a click from you"]}),`
`,(0,t.jsx)(s.p,{children:"Besides the status card, Botmux posts cards when it needs you to decide something. These three are the most common."}),`
`,(0,t.jsxs)(s.h3,{id:"repo-picker-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#repo-picker-card",children:"#"}),"Repo picker card"]}),`
`,(0,t.jsx)(s.p,{children:'When a new topic needs a repo, a "📁 Project Repository" card appears: pick a repo from the dropdown, type any directory by hand, or press "▶️ Start Session Directly" to use the default directory.'}),`
`,(0,t.jsx)(s.p,{children:'To open a new worktree from a repo, use the "🌿 Open a repo as a new worktree" dropdown. When 2 or more repos are found, a "🔀 Multi-repo" button sits next to it:'}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Press it to switch to the ",(0,t.jsx)(s.strong,{children:"multi-repo picker"}),', where you can tick several repos and get one worktree each; press "🔀 Single-repo" to switch back.']}),`
`,(0,t.jsxs)(s.li,{children:["The switch is written to the bot setting ",(0,t.jsx)(s.code,{children:"worktreeMultiPicker"}),", so it ",(0,t.jsx)(s.strong,{children:"applies to all of this bot's future sessions"}),", not just this card. That's why only admins can press it."]}),`
`,(0,t.jsxs)(s.li,{children:["You can also set it directly: ",(0,t.jsx)(s.code,{children:"/botconfig set worktreeMultiPicker on|off"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"ai-question-cards",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-question-cards",children:"#"}),"AI question cards"]}),`
`,(0,t.jsxs)(s.p,{children:["When the agent asks with ",(0,t.jsx)(s.code,{children:"botmux ask"}),', or Claude Code / Codex asks a question on its own, a question card appears in the chat, titled "N questions need your answer". Each question has its own grey block with a small label for its kind ("Single choice · pick one" / "Multiple choice · pick any"), one row with a checkbox per option, and each option\'s description in grey under its label. The last small line shows the deadline and who can answer.']}),`





















































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"What you see"}),(0,t.jsx)(s.th,{children:"What to do"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Single / multiple choice"}),(0,t.jsx)(s.td,{children:'Tick options (ticking stays in your client until you submit), then press "Submit" at the bottom once for the whole card. A single-choice question takes one tick; submitting a multi-choice card with nothing ticked needs a second "Confirm empty submit"'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:'A pop-up after "Submit"'}),(0,t.jsx)(s.td,{children:'Your ticks and text are still on the card: fix the question it names (more than one tick on a single choice, or a required question left empty), then press "Submit" again'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:'"Single choice · tap to submit"'}),(0,t.jsx)(s.td,{children:'With one single-choice question, no own-answer box and no preselection, tapping a row submits that option right away; there is no "Submit" button'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:'Green "Recommended" tag'}),(0,t.jsx)(s.td,{children:'The asker\'s recommended option (a trailing "(Recommended)" / 「（推荐）」 in its label becomes this tag); it is only a hint'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Options already ticked"}),(0,t.jsx)(s.td,{children:'These are the asker\'s defaults, only a draft. Nothing counts as an answer until you press "Submit", and you can change them'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:'"Add a note, or write your own answer if none fits"'}),(0,t.jsx)(s.td,{children:"Most questions have this box under their options (unless the asker turned it off, or the card has text / number fields). With options ticked, what you write is a note on that question and goes to the asker with them; with nothing ticked, it is that question's answer. Up to 1000 characters per question, 2000 per card"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Text / number fields"}),(0,t.jsx)(s.td,{children:"Fill them in; required fields can't be blank, and numbers must stay within any given range"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The small line @-mentions one person"}),(0,t.jsxs)(s.td,{children:["The asker named an answerer with ",(0,t.jsx)(s.code,{children:"--answerer"}),', and only that person can submit (questions routed in from another app show "only the designated member may answer" instead). It only limits who can answer; it is not a business approval']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"A custom title, header color or body"}),(0,t.jsxs)(s.td,{children:["The asker changed the card shell with ",(0,t.jsx)(s.code,{children:"--title"}),", ",(0,t.jsx)(s.code,{children:"--template"})," and ",(0,t.jsx)(s.code,{children:"--body-file"}),': the title and color are theirs, and the body sits above the question, which is bold. Such a card has a single small footer line (timeout default, deadline, reply in the topic); once it ends the title stays and a tag next to it says "Answered", "Default applied", "Timed out" or "No longer valid"']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"One row of buttons at the bottom"}),(0,t.jsxs)(s.td,{children:["The asker used ",(0,t.jsx)(s.code,{children:"--layout row"}),": a click on a button submits that option; the filled button is the recommended option (the timeout default is not filled; the small line names it)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:'"Defaults to "…" on timeout" in the small line'}),(0,t.jsxs)(s.td,{children:["The asker used ",(0,t.jsx)(s.code,{children:"--timeout-default"}),': if nobody answers before the deadline, that option is used. The card turns grey with a "Default applied" tag, the result line reads "⏱ that option", and a small line below says the preset was applied, not chosen by a person']})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:['After you submit, the card turns green ("Submitted") and lists what you chose or wrote under each question with ✓ (a note on its own "Note: …" line) and who submitted it (the caller\'s ',(0,t.jsx)(s.code,{children:"--answerer-label"})," or the locally known name; when neither is known, Feishu still resolves the open_id to the name); a custom title stays and only turns green; a timed-out or invalidated card turns grey and still shows the questions. Without a designated answerer, anyone in the chat who can talk to the bot can answer. If no option fits, you can also just reply in the topic with text. When an ask has so many questions and options that checkboxes no longer fit on one card, the card only lists them; reply with your answer in the chat. See ",(0,t.jsx)(s.a,{href:"/en/cli-commands.html",children:"CLI commands"})," for the flags."]}),`
`,(0,t.jsxs)(s.h3,{id:"terminal-permission-card-claude-code",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#terminal-permission-card-claude-code",children:"#"}),"Terminal permission card (Claude Code)"]}),`
`,(0,t.jsxs)(s.p,{children:["Some Claude Code actions pop a confirmation dialog in the terminal, for example a risky ",(0,t.jsx)(s.code,{children:"rm"})," caught by a built-in safety check, which appears even when permission prompts are skipped. Lark can't see that dialog, so the session would hang. Botmux turns it into a question card showing the tool name and the command or file path, with two options, 「允许执行」 (allow) and 「拒绝」 (deny); tapping a row submits it. The option labels are currently Chinese only."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Allow lets Claude run it; deny tells Claude no, and it continues another way."}),`
`,(0,t.jsxs)(s.li,{children:["It ",(0,t.jsx)(s.strong,{children:"waits 10 minutes by default"}),". If no one presses anything, it counts as denied and Claude is told it timed out."]}),`
`,(0,t.jsxs)(s.li,{children:["A text reply in the topic also counts as ",(0,t.jsx)(s.strong,{children:"denied"}),"; your words are passed to Claude as the reason."]}),`
`,(0,t.jsx)(s.li,{children:"If the card can't be delivered (for example, the daemon is unreachable), it is denied too, instead of falling back to a terminal dialog no one can press."}),`
`,(0,t.jsxs)(s.li,{children:["Change the wait with the environment variable ",(0,t.jsx)(s.code,{children:"BOTMUX_PERMISSION_TIMEOUT_MS"})," (milliseconds). It is clamped to between 1 second and 14 minutes (see ",(0,t.jsx)(s.a,{href:"/en/env.html",children:"Environment variables"}),")."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"dynamic-single-cards-one-reply-card-per-turn-preview",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dynamic-single-cards-one-reply-card-per-turn-preview",children:"#"}),"Dynamic single cards: one reply card per turn (preview)"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/unified-reply-card-preview.png",alt:"Dynamic single card illustration: in progress and finished"})}),`
`,(0,t.jsx)(s.p,{children:"The image is an illustration (in Chinese); the real look follows the Lark client."}),`
`,(0,t.jsxs)(s.p,{children:["By default, the status card, the thinking process and the final answer are separate messages. ",(0,t.jsx)(s.strong,{children:"Dynamic single card mode"})," puts the turn's progress, process, questions and final answer into one card that updates in place; the next turn starts a new card, and the previous answer stays."]}),`
`,(0,t.jsxs)(s.h3,{id:"turning-it-on",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turning-it-on",children:"#"}),"Turning it on"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Dashboard: Bot config → Task Cards → ",(0,t.jsx)(s.strong,{children:"Reply presentation"}),', choose "Dynamic single card".']}),`
`,(0,t.jsxs)(s.li,{children:["Or an admin sends in a chat: ",(0,t.jsx)(s.code,{children:"/botconfig set replyCardMode unified"}),"; switch back with ",(0,t.jsx)(s.code,{children:"/botconfig set replyCardMode legacy"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["It takes effect from the ",(0,t.jsx)(s.strong,{children:"next turn"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:['Want only one card? Choose dynamic single card and turn off "',(0,t.jsx)(s.strong,{children:"Show a separate status card"}),'" (on by default). The terminal status card is then no longer posted automatically while the reply card keeps updating; use ',(0,t.jsx)(s.code,{children:"/card"})," to open one when you need it. ",(0,t.jsx)(s.code,{children:"disableStreamingCard"})," and ",(0,t.jsx)(s.code,{children:"/card off"})," also turn off this separate status card. The old ",(0,t.jsx)(s.code,{children:"final-only"}),' value is treated as "dynamic single card + separate status card off".']}),`
`,(0,t.jsxs)(s.h3,{id:"which-sessions-are-supported",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-sessions-are-supported",children:"#"}),"Which sessions are supported"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Supported: ordinary Lark conversations with Claude Code, Codex, Grok, TraeX, Pi and Kimi ",(0,t.jsx)(s.strong,{children:"without a file sandbox"})," (both regular groups and topics)."]}),`
`,(0,t.jsxs)(s.li,{children:["Kimi's process comes from its local session log, which Kimi writes once per completed model step: thinking and tools update step by step rather than token by token, and the closing answer is delivered by ",(0,t.jsx)(s.code,{children:"botmux send"})," rather than repeated in the process."]}),`
`,(0,t.jsxs)(s.li,{children:["Not supported, still using the default mode: file-sandbox sessions (including ",(0,t.jsx)(s.code,{children:"readIsolation"})," and global ",(0,t.jsx)(s.code,{children:"BOTMUX_SANDBOX=1"}),"), API-only, non-Lark channels, remote Riff/Mojo, adopt, local terminal sync, doc comments, video meetings, scheduled tasks, and v3 workflows."]}),`
`,(0,t.jsx)(s.li,{children:"Sandbox state is fixed when the session starts; changing the bot's sandbox switch does not affect running sessions."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"what-the-card-contains",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-the-card-contains",children:"#"}),"What the card contains"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Title"}),': the current phase plus elapsed time, such as ⏳ Queued, 💭 Working, ✅ Completed, ❌ Failed, ⏹ Stopped; while a question is pending it shows "Waiting for your response".']}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Process"}),`: thinking text or summaries the CLI emitted, tool calls, progress notes and Q&A records in order, folded into a 📋 section when the turn ends. Internal thinking the CLI never printed cannot be shown.
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/cot off"})," in the chat or bot-level ",(0,t.jsx)(s.code,{children:"cotEnabled: false"})," hides the process; progress and Q&A records stay."]}),`
`,(0,t.jsxs)(s.li,{children:['To hide only tool calls: turn off "Show tool calls" in the Dashboard, or ',(0,t.jsx)(s.code,{children:"/botconfig set replyCardShowTools off"}),". Thinking summaries and progress still show, and ",(0,t.jsx)(s.code,{children:"/cot show"})," won't reveal hidden tools. This switch only applies to dynamic single cards."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"⏹ Stop"}),": also on the reply card while it runs; it only stops the current turn, and an old card cannot stop a new task. Codex RPC input mode has no Stop button."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Width"}),": adapts to the chat window."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"questions-ask-live-in-the-card-too",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#questions-ask-live-in-the-card-too",children:"#"}),"Questions (Ask) live in the card too"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"botmux ask"}),' in the same turn, and Claude Code / Codex questions, open right inside the reply card with a "Waiting for your response" title when one click answers them (a single single-choice question with no default pick and no box for your own answer, such as a permission confirmation) or when they are answered by a chat reply. Once answered, timed out or expired, they fold into the process; multiple questions show one after another without overwriting each other.']}),`
`,(0,t.jsx)(s.p,{children:"Questions you tick or fill in and then Submit (multi-select, default picks, a note or your own answer, several questions at once, input forms) are sent as separate cards: the reply card is redrawn as the turn runs, and inside it your unsubmitted ticks and notes would be wiped. Large forms with more than 16 options or question content over 3000 bytes are also sent as separate cards. Approval / authorization cards are also sent separately."}),`
`,(0,t.jsxs)(s.h3,{id:"working-with-botmux-send",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#working-with-botmux-send",children:"#"}),"Working with ",(0,t.jsx)(s.code,{children:"botmux send"})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"botmux send"})," counts as progress by default; send the final answer with ",(0,t.jsx)(s.code,{children:'botmux send --response-kind final "full answer"'}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["Repeated sends may return the same ",(0,t.jsx)(s.code,{children:"messageId"}),". If a script needs a separate message each time, use the default mode or ",(0,t.jsx)(s.code,{children:"--response-kind auxiliary"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["Replying with an @ to this turn's asker (",(0,t.jsx)(s.code,{children:"--mention-back"}),") still updates the same card; mentioning others, custom cards, images and files, and cross-session delivery are sent separately."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"limits",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#limits",children:"#"}),"Limits"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"The whole card is bound by Lark's 30 KB update limit. Only when it is exceeded is the process truncated, keeping the final answer and pending questions first, with a note on how much was omitted."}),`
`,(0,t.jsx)(s.li,{children:"Very long answers become a Markdown attachment, with a note in the card."}),`
`,(0,t.jsx)(s.li,{children:"A withdrawn card is not rebuilt automatically; there is no typewriter animation."}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"switches-at-a-glance",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switches-at-a-glance",children:"#"}),"Switches at a glance"]}),`
`,(0,t.jsxs)(s.h3,{id:"bot-level-defaults-vs-per-chat-overrides",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bot-level-defaults-vs-per-chat-overrides",children:"#"}),"Bot-level defaults vs per-chat overrides"]}),`









































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Layer"}),(0,t.jsx)(s.th,{children:'Bot-level default (Dashboard "Bot config → Task Cards")'}),(0,t.jsx)(s.th,{children:"Per-chat override (send in the chat)"}),(0,t.jsx)(s.th,{children:"Default"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Separate status card"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"disableStreamingCard"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/card off"})," / ",(0,t.jsx)(s.code,{children:"/card on"}),"; bare ",(0,t.jsx)(s.code,{children:"/card"})," summons one now"]}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Thinking process"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"cotEnabled"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/cot off"})," / ",(0,t.jsx)(s.code,{children:"/cot on"}),"; ",(0,t.jsx)(s.code,{children:"/cot show"})," for one look; ",(0,t.jsx)(s.code,{children:"/cot"})," shows status"]}),(0,t.jsx)(s.td,{children:"Off for adaptive replies, on otherwise"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Message status marks"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"silentTurnReactions"})}),(0,t.jsx)(s.td,{children:"None"}),(0,t.jsxs)(s.td,{children:["Automatic in card-off chats; ",(0,t.jsx)(s.code,{children:"true"})," stops them"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Card buttons"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"hiddenStreamingCardButtons"})}),(0,t.jsx)(s.td,{children:"None"}),(0,t.jsx)(s.td,{children:"All shown"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Pin status card"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"pinStreamingCard"})}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/card pin off｜on｜status"})}),(0,t.jsx)(s.td,{children:"Off"})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Per-chat settings win over the bot-level default and only affect that chat. ",(0,t.jsx)(s.code,{children:"/card on"})," only clears the chat-level off; a bot-level off still applies."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"/card"})," and ",(0,t.jsx)(s.code,{children:"/cot"})," are admin-only (",(0,t.jsx)(s.code,{children:"allowedUsers"}),")"]}),", status queries included. Lark cards can't show different views to different people, so one change affects everyone in the chat."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"silentTurnReactions"}),' also hides Codex App\'s "follow-up instruction received" receipt.']}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Quiet preset"}),': one click in the Dashboard writes "thinking off, status marks silenced, status card off" at once, for chats that just want the conclusion. It is a one-time write; turning the preset off later does ',(0,t.jsx)(s.strong,{children:"not"})," revert the three switches, so turn each one back on yourself."]}),`
`,(0,t.jsxs)(s.h3,{id:"hiding-card-buttons",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hiding-card-buttons",children:"#"}),"Hiding card buttons"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/streaming-card-button-settings.png",alt:"Live card button switches"})}),`
`,(0,t.jsx)(s.p,{children:'Toggle each one under "Live card buttons" in the Dashboard, or:'}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/botconfig"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" hiddenStreamingCardButtons"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" writeLink"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" close"})]})})})}),`
`,(0,t.jsxs)(s.p,{children:["Values: ",(0,t.jsx)(s.code,{children:"output"})," (show output, export text, refresh), ",(0,t.jsx)(s.code,{children:"terminal"}),", ",(0,t.jsx)(s.code,{children:"writeLink"}),", ",(0,t.jsx)(s.code,{children:"compact"})," (including idle auto-compact), ",(0,t.jsx)(s.code,{children:"stop"}),", ",(0,t.jsx)(s.code,{children:"close"}),". ",(0,t.jsx)(s.code,{children:"/botconfig unset hiddenStreamingCardButtons"})," shows them all again."]}),`
`,(0,t.jsxs)(s.h3,{id:"command-buttons",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#command-buttons",children:"#"}),"Command buttons"]}),`
`,(0,t.jsxs)(s.p,{children:["The live card of a Claude Code session can carry up to 4 extra buttons. Clicking one is the same as typing a fixed slash command into the session. Configure them in ",(0,t.jsx)(s.code,{children:"bots.json"}),", or with ",(0,t.jsx)(s.code,{children:"/botconfig set streamingCardCommandButtons <JSON>"}),":"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"streamingCardCommandButtons"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": ["})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"label"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "📊 Context"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/context"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The buttons sit before ",(0,t.jsx)(s.strong,{children:"Close session"}),". The card only carries each button's position and fingerprint; the command is read from the current configuration when clicked, so after a configuration change an old card asks you to use the latest one."]}),`
`,(0,t.jsx)(s.li,{children:"A click while the session is idle is sent at once. A click while a turn is running, or right after a slash command that has not finished yet, is queued and sent once the session is free. One click per session is queued; a newer click replaces an older one, and a double click runs the command twice, the second only after the first has finished. The queue lives in memory and is lost when the daemon restarts."}),`
`,(0,t.jsx)(s.li,{children:"A command counts as finished once the CLI has reported starting it and is back at its prompt, or once it has ended in failure. In two cases a queued click can go out before the command before it has finished: a slash command typed while a turn is still running, which the CLI takes and runs only after that turn; and a command the CLI holds back for more than a few seconds before starting it, for example behind an earlier local command still running. The CLI still runs them in order, but the earlier command's output goes into the click's reply."}),`
`,(0,t.jsxs)(s.li,{children:["If, while queued, the session switches to another conversation, the buttons change, the clicker loses operate permission, or the CLI does not accept the command, it is not sent and the session gets a short note. A reload that keeps the conversation (such as ",(0,t.jsx)(s.code,{children:"/restart"}),") does not drop it."]}),`
`,(0,t.jsxs)(s.li,{children:["The command is typed into the CLI as is: botmux's own commands (such as ",(0,t.jsx)(s.code,{children:"/close"})," or ",(0,t.jsx)(s.code,{children:"/restart"}),") are not run, and a command that opens a picker (such as ",(0,t.jsx)(s.code,{children:"/model"})," without arguments) stops at the picker, so give it its arguments."]}),`
`,(0,t.jsxs)(s.li,{children:["Shown only on local Claude Code sessions that botmux launched itself, not on adopted terminals, remote backends or headless sessions. Like ",(0,t.jsx)(s.strong,{children:"Close session"}),", the buttons need operate permission."]}),`
`,(0,t.jsx)(s.li,{children:"Without configuration there are no buttons and the card is unchanged."}),`
`,(0,t.jsxs)(s.li,{children:["The advisor has its own switch and needs no entry here; see ",(0,t.jsx)(s.strong,{children:"Advisor picker"})," below."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"advisor-picker",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advisor-picker",children:"#"}),"Advisor picker"]}),`
`,(0,t.jsxs)(s.p,{children:["With ",(0,t.jsx)(s.code,{children:"claudeAdvisorButton"})," on (",(0,t.jsx)(s.strong,{children:"Advisor picker"})," under the Dashboard's live card buttons, or ",(0,t.jsx)(s.code,{children:"/botconfig set claudeAdvisorButton on"}),"), the live card of a Claude Code session gets an Advisor dropdown that applies to that session only. Off by default, and without it there is no such dropdown."]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Option"}),(0,t.jsx)(s.th,{children:"Effect"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Follow default"}),(0,t.jsxs)(s.td,{children:["No change: Claude Code's own setting applies (including a default saved by ",(0,t.jsx)(s.code,{children:"/advisor"}),")"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["On · ",(0,t.jsx)(s.model,{})]}),(0,t.jsxs)(s.td,{children:["This session uses that model as its advisor. Set the model with ",(0,t.jsx)(s.code,{children:"claudeAdvisorButtonModel"}),", for example ",(0,t.jsx)(s.code,{children:"/botconfig set claudeAdvisorButtonModel fable"}),"; the default is ",(0,t.jsx)(s.code,{children:"opus"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Off"}),(0,t.jsx)(s.td,{children:"This session runs without the advisor, even when Claude Code's default has it on"})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The choice is saved on the session and carried by every later launch of it (",(0,t.jsx)(s.strong,{children:"On"})," as the launch flag ",(0,t.jsx)(s.code,{children:"--advisor <model>"}),", ",(0,t.jsx)(s.strong,{children:"Off"})," as the environment variable ",(0,t.jsx)(s.code,{children:"CLAUDE_CODE_DISABLE_ADVISOR_TOOL=1"}),"). It never touches Claude Code's global settings, so other sessions are unaffected. A session where nothing was ever picked stays on ",(0,t.jsx)(s.strong,{children:"Follow default"}),", as before."]}),`
`,(0,t.jsxs)(s.li,{children:["An idle session reloads in place right after the pick (",(0,t.jsx)(s.code,{children:"--resume"}),", conversation kept). While a turn is running, background tasks are running or input is still waiting to be sent, the pick is saved and the session reloads automatically when the turn ends; a session with no running process applies it at its next start. The note under the dropdown says which one it is waiting for."]}),`
`,(0,t.jsxs)(s.li,{children:["Each pick gets one automatic reload. If that reload could not start or did not take, the note changes to applying at the next start; to try again now, send ",(0,t.jsx)(s.code,{children:"/restart"})," in the thread or pick the same option once more."]}),`
`,(0,t.jsxs)(s.li,{children:["If Claude Code refuses the ",(0,t.jsx)(s.strong,{children:"On"})," model (a mistyped model name, say), the process fails to start; botmux then switches the session back to ",(0,t.jsx)(s.strong,{children:"Follow default"}),", starts it once more resuming the same conversation (conversation kept) and says so in the thread."]}),`
`,(0,t.jsxs)(s.li,{children:["With ",(0,t.jsx)(s.code,{children:"claudeAdvisorButton"})," turned off, the card has no dropdown and running processes are left as they are. ",(0,t.jsx)(s.code,{children:"/restart"}),", the automatic restart after a CLI crash, and new or restored sessions then launch with the default; in-place reloads such as a reasoning-effort change, and botmux's own repair restarts, keep what the process already runs. Choices already made stay on the session record and come back when the switch is turned on again: a session whose process does not run its choice reloads at its next idle moment."]}),`
`,(0,t.jsxs)(s.li,{children:["Shown only for local Claude Code sessions botmux launched itself, on Claude Code 2.1.300 or later; adopted panes, remote backends, headless sessions and older versions get none. It is also hidden when the bot env or the launch environment already sets ",(0,t.jsx)(s.code,{children:"CLAUDE_CODE_DISABLE_ADVISOR_TOOL"}),", which wins over the card. The dropdown needs the same permission as closing the session."]}),`
`,(0,t.jsxs)(s.li,{children:["Typing ",(0,t.jsx)(s.code,{children:"/advisor"})," in the session is still Claude Code's own command and changes its global default. While the dropdown is on ",(0,t.jsx)(s.strong,{children:"Follow default"}),", the card shows the latest ",(0,t.jsx)(s.code,{children:"/advisor"})," result recorded in this session (",(0,t.jsxs)(s.strong,{children:["🧠 Advisor on: ",(0,t.jsx)(s.model,{})]}),", or Claude Code's own message); once something is picked in the dropdown, the dropdown is what counts and that line goes away. When the card reads the session record afresh, after a daemon restart for example, it looks for the latest ",(0,t.jsx)(s.code,{children:"/advisor"})," at most 64 MB back from the end."]}),`
`,(0,t.jsxs)(s.li,{children:["The ",(0,t.jsx)(s.strong,{children:"🧠 Advisor"})," button of earlier versions is gone; clicking it on an old card only says the button is out of date and no longer types ",(0,t.jsx)(s.code,{children:"/advisor"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"apply-effort-changes-now",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apply-effort-changes-now",children:"#"}),"Apply effort changes now"]}),`
`,(0,t.jsxs)(s.p,{children:["By default a Claude Code effort pick on the live card is saved for this session and applies at the next restart or cold resume. With ",(0,t.jsx)(s.code,{children:"claudeEffortApplyNow"})," on (",(0,t.jsx)(s.strong,{children:"Apply effort change now"})," under the Dashboard's live card buttons, or ",(0,t.jsx)(s.code,{children:"/botconfig set claudeEffortApplyNow on"}),"), an idle session reloads in place right after the pick (",(0,t.jsx)(s.code,{children:"--resume"}),", conversation kept) and the new effort applies at once. A session with background tasks, a suspended one, one still running a command typed a moment ago, or one already at that effort is only saved, not reloaded. While a turn is running the pick is refused as before; choose again after the turn ends."]}),`
`,(0,t.jsxs)(s.h3,{id:"other-card-related-switches",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#other-card-related-switches",children:"#"}),"Other card-related switches"]}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Setting"}),(0,t.jsx)(s.th,{children:"What it does"}),(0,t.jsx)(s.th,{children:"Default"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"writableTerminalLinkInCard"})}),(0,t.jsx)(s.td,{children:"Puts a writable terminal button in the card; anyone who sees the card can operate the terminal, so only enable it in trusted chats"}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"privateCard"})}),(0,t.jsxs)(s.td,{children:["In regular groups, ",(0,t.jsx)(s.code,{children:"/card"})," sends an admin-only static snapshot (it does not keep updating)"]}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyCardActions"})}),(0,t.jsx)(s.td,{children:'Shows an "Open terminal / Switch model / Close session" menu at the bottom right of ordinary reply cards'}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"goalStatusCard"})}),(0,t.jsxs)(s.td,{children:["When a Codex / TRAE session sets a native goal (",(0,t.jsx)(s.code,{children:"/goal"}),"), posts one goal status card and updates it in place with the status and the CLI-counted elapsed time. Turning it on applies to new sessions (or after a session restarts); turning it off stops updating existing cards right away"]}),(0,t.jsx)(s.td,{children:"Off"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["All of these can be changed in the Dashboard or with ",(0,t.jsx)(s.code,{children:"/botconfig set <setting> on|off"}),"."]}),`
`,(0,t.jsxs)(s.p,{children:["For managed local Claude Code sessions, the reply card’s ",(0,t.jsx)(s.strong,{children:"Switch model"})," menu item and the topic command ",(0,t.jsx)(s.code,{children:"/models"})," open the same model and effort picker. The picker shows the observed runtime alongside the selections for the next launch. Changes apply on the next cold resume or after an explicit ",(0,t.jsx)(s.code,{children:"/restart"})," while idle. Restarting stops background terminal tasks. Custom candidates come from the bot’s ",(0,t.jsx)(s.code,{children:"customModels"})," setting. Available combinations depend on the CLI and gateway."]}),`
`,(0,t.jsxs)(s.h2,{id:"pinning-the-current-status-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pinning-the-current-status-card",children:"#"}),"Pinning the current status card"]}),`
`,(0,t.jsxs)(s.p,{children:["With ",(0,t.jsx)(s.code,{children:"pinStreamingCard"})," on, Botmux pins the ",(0,t.jsx)(s.strong,{children:"current public status card"})," to the top of the chat so the terminal and close buttons are always within reach."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Per bot, off by default. Change it in the Dashboard or with ",(0,t.jsx)(s.code,{children:"/botconfig set pinStreamingCard on|off"}),"; existing sessions try to follow right away."]}),`
`,(0,t.jsxs)(s.li,{children:["Only the current public status card is pinned. Repo pickers, private ",(0,t.jsx)(s.code,{children:"/card"})," snapshots, reply cards, the thinking process, close cards and so on are never pinned."]}),`
`,(0,t.jsx)(s.li,{children:"Lark pins are per chat: with several topics or bots running in one chat, you may see several pins at once."}),`
`,(0,t.jsxs)(s.li,{children:["To stop pinning in one chat: ",(0,t.jsx)(s.code,{children:"/card pin off"}),"; to restore: ",(0,t.jsx)(s.code,{children:"/card pin on"}),"; ",(0,t.jsx)(s.code,{children:"/card pin status"})," tells you whether it's off at the bot level, off for this chat, or active."]}),`
`,(0,t.jsx)(s.li,{children:"Pinning is best-effort: failures never affect posting, closing, relaying or anything else, and during errors you may briefly see no pin or an extra one. Botmux only removes pins it created itself, never pins from people or other apps."}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"reply-card-footer",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reply-card-footer",children:"#"}),"Reply card footer"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/reply-footer-settings.png",alt:"Reply card footer settings"})}),`
`,(0,t.jsx)(s.p,{children:'The footer at the bottom of the final reply card can show the items below; toggle each under "Reply card footer" in the Dashboard:'}),`
















































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Setting"}),(0,t.jsx)(s.th,{children:"Content"}),(0,t.jsx)(s.th,{children:"Default"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterEnabled"})}),(0,t.jsx)(s.td,{children:"Master switch; when off the whole footer is hidden and the item settings are kept"}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterBrand"})}),(0,t.jsxs)(s.td,{children:["Brand signature (customize the text with ",(0,t.jsx)(s.code,{children:"brandLabel"}),")"]}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterConsole"})}),(0,t.jsx)(s.td,{children:"Platform console link; appears only when remote access is on, the host is bound to the central platform, and the brand signature is shown. Turning it off hides just this link"}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterModel"})}),(0,t.jsx)(s.td,{children:"Model name, reasoning effort, backend spec"}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterUsage"})}),(0,t.jsx)(s.td,{children:"Usage"}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterTokens"})}),(0,t.jsxs)(s.td,{children:["Session-cumulative token usage and cache hit rate (independent of ",(0,t.jsx)(s.code,{children:"usageDisplay"}),", without showing context occupancy)"]}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterQuotaRemaining"})}),(0,t.jsxs)(s.td,{children:["Render 5h / 7d account quota as remaining percentage (",(0,t.jsx)(s.code,{children:"5h 98% left · 7d 17% left"}),") instead of used percentage"]}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterQuotaReset"})}),(0,t.jsxs)(s.td,{children:["Append compact reset countdowns (e.g. ",(0,t.jsx)(s.code,{children:"(4h17m)"}),", ",(0,t.jsx)(s.code,{children:"(2d)"}),") beside 5h / 7d account quota when reset timestamps are available"]}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterTemplate"})}),(0,t.jsxs)(s.td,{children:["Custom footer template (",(0,t.jsx)(s.code,{children:"{model}"}),", ",(0,t.jsx)(s.code,{children:"{cost}"}),", ",(0,t.jsx)(s.code,{children:"{tokensRaw}"}),", ",(0,t.jsx)(s.code,{children:"{cacheHitPct}"}),", ",(0,t.jsx)(s.code,{children:"{quota}"}),", ",(0,t.jsx)(s.code,{children:"{quotaRemaining}"}),", ",(0,t.jsx)(s.code,{children:"{quota5hPct}"}),", ",(0,t.jsx)(s.code,{children:"{quota5hRemainingPct}"}),", ",(0,t.jsx)(s.code,{children:"{quota5hReset}"}),", ",(0,t.jsx)(s.code,{children:"{quota7dPct}"}),", ",(0,t.jsx)(s.code,{children:"{quota7dRemainingPct}"}),", ",(0,t.jsx)(s.code,{children:"{quota7dReset}"}),", ",(0,t.jsx)(s.code,{children:"{waiting}"}),", ",(0,t.jsx)(s.code,{children:"{duration}"}),", ",(0,t.jsx)(s.code,{children:"{extra}"}),", etc.; pair ",(0,t.jsx)(s.code,{children:"{extra}"})," with ",(0,t.jsx)(s.code,{children:"botmux send --footer-extra"})," for per-reply custom text; recipients always stay last)"]}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterRecipients"})}),(0,t.jsx)(s.td,{children:"Recipients and their @ notifications; when off the footer no longer @-mentions anyone, while explicit @ in the body is unaffected"}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterSession"})}),(0,t.jsx)(s.td,{children:"Session name. A named session shows only its name in its own chat/thread; an unnamed session shows the first 8 characters of its ID, replaced by that short ID when leaving the session. Omitted without a usable short ID"}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterContextSharing"})}),(0,t.jsx)(s.td,{children:"Display switch for this group's missed-message hint and history-lookup status (also on the live status card; the status itself is not rendered when the group feature is off)"}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyFooterVoice"})}),(0,t.jsx)(s.td,{children:"Voice summary button"}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"showReplyTiming"})}),(0,t.jsx)(s.td,{children:"Waiting and execution time"}),(0,t.jsx)(s.td,{children:"Off"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["When ",(0,t.jsx)(s.code,{children:"replyFooterSession"})," is on, the session name appears before the recipients; in the compact footer (",(0,t.jsx)(s.code,{children:"replyFooterCompact"}),") it comes first. The name is a manual title (",(0,t.jsx)(s.code,{children:"/rename"}),", ",(0,t.jsx)(s.code,{children:"botmux session rename"}),", Dashboard), otherwise the title the CLI generated for the current native conversation; the default title taken from the first message does not count as a name. Names longer than 40 characters are truncated and Markdown symbols are shown as full-width characters. A named session shows only its name in its own chat/thread; an unnamed session shows its short ID instead. When the name equals the short ID it is shown once, and without a usable short ID the whole segment is omitted (the compact footer included). A reply delivered outside the session's own chat and thread replaces the session name with the short ID: ",(0,t.jsx)(s.code,{children:"botmux send"})," with ",(0,t.jsx)(s.code,{children:"--top-level"}),", ",(0,t.jsx)(s.code,{children:"--into"}),", ",(0,t.jsx)(s.code,{children:"--quote"}),", ",(0,t.jsx)(s.code,{children:"--reply-to"}),", or ",(0,t.jsx)(s.code,{children:"--chat-id"})," pointing at another chat or thread; a scheduled task sending its result to selected chats or users; a group role that replies privately to the asker. If no usable short ID exists, the whole segment is omitted. Note that features which copy a whole card into another chat, such as oncall handover and collaboration groups, keep the original footer, including the session name. Side answers, progress updates and folded replies also respect the footer settings. A report delivered directly to the original thread uses that thread's session ID (report cards carry no session name). Public reports and reports posted after a failed relay use the publishing session's ID."]}),`
`,(0,t.jsxs)(s.p,{children:["Listener prechecks have no session and omit the footer. Custom cards sent as non-final replies only add recipient mentions when needed. In unified mode (",(0,t.jsx)(s.code,{children:'replyCardMode: "unified"'}),"), a failed or empty turn has no reply footer if it produces no final reply card."]}),`
`,(0,t.jsxs)(s.h3,{id:"where-usage-is-shown",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-usage-is-shown",children:"#"}),"Where usage is shown"]}),`
`,(0,t.jsxs)(s.p,{children:["The usage line looks like ",(0,t.jsx)(s.code,{children:"ctx 23% · 5h 18% · 7d 5% · This turn ↑12k ↓3k · Total ↑1.2M ↓80k · Cache hit 92%"}),". Missing items are simply left out."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"usageDisplay"})," decides where it goes:"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Value"}),(0,t.jsx)(s.th,{children:"Location"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"streaming"})," (default)"]}),(0,t.jsx)(s.td,{children:"In the status card body, with full usage"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"footer"})}),(0,t.jsx)(s.td,{children:"In the final reply footer, context and account quotas only"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"off"})}),(0,t.jsx)(s.td,{children:"Not shown"})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"This only affects display, not usage accounting."}),`
`,(0,t.jsxs)(s.p,{children:["To hide only the ",(0,t.jsx)(s.code,{children:"5h"})," / ",(0,t.jsx)(s.code,{children:"7d"})," rolling account quota segments while keeping context and token usage visible, turn off ",(0,t.jsx)(s.strong,{children:"Show account quota (5h / 7d)"})," under ",(0,t.jsx)(s.strong,{children:"Bot Config → Message cards → Card content"}),", or run ",(0,t.jsx)(s.code,{children:"/botconfig set showUsageQuota off"})," (",(0,t.jsx)(s.code,{children:'"showUsageQuota": false'})," in ",(0,t.jsx)(s.code,{children:"bots.json"}),", takes effect immediately)."]}),`
`,(0,t.jsxs)(s.h3,{id:"showing-timing",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#showing-timing",children:"#"}),"Showing timing"]}),`
`,(0,t.jsxs)(s.p,{children:["Off by default. Turn it on in the Dashboard under ",(0,t.jsx)(s.strong,{children:"Bot Config → Message cards → Task Cards → Waiting and execution time"}),", or send ",(0,t.jsx)(s.code,{children:"/botconfig set showReplyTiming on"})," (",(0,t.jsx)(s.code,{children:"showReplyTiming"})," in ",(0,t.jsx)(s.code,{children:"bots.json"}),'). Once on, the final reply footer shows "waited 3.2s · ran 23.4s", starting with newly received messages.']}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Waiting"}),": from Botmux accepting the message to actually handing it to the CLI, including queueing and cold start."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Execution"}),": from handing it to the CLI to seeing the final output. Codex App uses its own completion time."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Neither includes Lark delivery time. When timing can't be determined reliably (retries, restored old sessions, messages the model sent early via ",(0,t.jsx)(s.code,{children:"botmux send"}),"), it is not shown rather than guessed."]}),`
`,(0,t.jsxs)(s.h3,{id:"appending-your-own-text-to-the-usage-line",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#appending-your-own-text-to-the-usage-line",children:"#"}),"Appending your own text to the usage line"]}),`
`,(0,t.jsx)(s.p,{children:"Want gateway quotas, build status or who's on call after the usage line? Configure a command on the bot in bots.json:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cardFooterExtension"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": {"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "command"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/.botmux/scripts/quota.sh"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "refreshSeconds"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,t.jsxs)(s.p,{children:["The command prints one segment per line, or JSON ",(0,t.jsx)(s.code,{children:'{"segments": ["…", "…"]}'}),". For example, this output:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"01 5h 2% 7d 2%"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"02 5h 4% 7d 2%"})})]})})}),`
`,(0,t.jsxs)(s.p,{children:["renders as ",(0,t.jsx)(s.code,{children:"ctx 14% · 01 5h 2% 7d 2% · 02 5h 4% 7d 2%"}),"."]}),`
`,(0,t.jsx)(s.p,{children:"Rules:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"At most 4 segments of at most 40 characters each, shown as plain text (Markdown is escaped)."}),`
`,(0,t.jsxs)(s.li,{children:["Run with ",(0,t.jsx)(s.code,{children:"/bin/sh -c"}),", 3-second timeout, stdin closed, non-zero exit counts as failure. The environment includes ",(0,t.jsx)(s.code,{children:"BOTMUX_LARK_APP_ID"}),", ",(0,t.jsx)(s.code,{children:"BOTMUX_CLI_ID"})," and ",(0,t.jsx)(s.code,{children:"BOTMUX_BOT_NAME"})," (the bot's configured CLI)."]}),`
`,(0,t.jsxs)(s.li,{children:["Once configured, the daemon warms the result at startup and refreshes it on a background timer every ",(0,t.jsx)(s.code,{children:"refreshSeconds"})," (default 60, range 10–3600); no timer is installed without this configuration, and rendering never waits for the command. All of a bot's sessions share one result."]}),`
`,(0,t.jsx)(s.li,{children:"On failure the last good result is kept; once the last success is older than 10 minutes nothing is shown."}),`
`,(0,t.jsxs)(s.li,{children:["Works for every CLI; follows ",(0,t.jsx)(s.code,{children:"usageDisplay"})," and is hidden with it under ",(0,t.jsx)(s.code,{children:"off"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"automatic-recovery-failure-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#automatic-recovery-failure-card",children:"#"}),"Automatic-recovery failure card"]}),`
`,(0,t.jsxs)(s.p,{children:["When an ordinary Claude message hits a transient model failure (API unreachable, DNS outage, dropped stream, ...), a bot with ",(0,t.jsx)(s.a,{href:"/en/global-settings.html#provider-recovery",children:"auto-continue after provider failures"}),' turned on continues it automatically (off by default; when off, this failure card appears right away, marked "not continued"). If it still fails by the limit, a failure card is posted in the original chat (or topic). It is the only notice for that message:']}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"It @-mentions the original sender, states the cause in one sentence (no raw error text), and adds an excerpt of the message, the time, how many continuations ran, until when, when the provider expected to recover, and why it stopped there."}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"🔁 Retry"})," sends the message again as the original sender; the answer still goes to the original chat or topic. Only the original sender (while they can still talk to the bot) or a bot admin can press it. Each card can be retried successfully once, then shows who retried. The retried message asks the AI to check the current state first and avoid repeating work already done."]}),`
`,(0,t.jsx)(s.li,{children:'A continuation that never produces a result (terminal idle for about a minute) also counts as failed, instead of staying "in progress" forever.'}),`
`,(0,t.jsx)(s.li,{children:"If the Lark API is also down when the card is due, it keeps retrying (up to 24 hours) and lands exactly once; a daemon restart won't send it twice."}),`
`,(0,t.jsx)(s.li,{children:"Failed scheduled tasks get the card too, without a Retry button; run the task again manually if needed."}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"stop-retry-cost",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#stop-retry-cost",children:"#"}),"Stop, retry and spend"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"⏹ Stop"}),": there by default, shown on the status card only while the turn is still running. It is the same as pressing ^C and keeps the session; ",(0,t.jsx)(s.code,{children:"/stop"})," in the topic does the same. Codex App sessions and sessions with ",(0,t.jsx)(s.code,{children:"codexRpcInput"})," on can't be stopped this way; pressing it only suggests ",(0,t.jsx)(s.code,{children:"/close"}),". To hide the button: ",(0,t.jsx)(s.code,{children:"/botconfig set hiddenStreamingCardButtons stop"}),", or switch it off under the Dashboard's live card buttons (see ",(0,t.jsx)(s.a,{href:"#hiding-card-buttons",children:"Hiding card buttons"})," above)."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"🔁 Retry"}),": available on failure cards by default; the original sender or a bot admin can press it (see ",(0,t.jsx)(s.a,{href:"#automatic-recovery-failure-card",children:"Automatic-recovery failure card"})," above). For other failed or interrupted turns, send ",(0,t.jsx)(s.code,{children:"/retry"})," in the topic."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Spend"}),": botmux only converts token usage into CNY after you set ",(0,t.jsx)(s.code,{children:"pricing"})," for the bot in ",(0,t.jsx)(s.code,{children:"bots.json"})," (the simplest is ",(0,t.jsx)(s.code,{children:'"pricing": { "usdCny": 7.2 }'}),", which uses the built-in price table); without it the amount stays 0. In the current version the amount feeds monthly budget alerts (",(0,t.jsx)(s.code,{children:"budget"}),") and is not shown on cards; see ",(0,t.jsx)(s.a,{href:"/en/bots-json.html#budget",children:"Spend and budget"}),". What the cards do show is the token usage line, see ",(0,t.jsx)(s.a,{href:"#where-usage-is-shown",children:"Where usage is shown"})," above."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"richer-messages-with-botmux-send",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#richer-messages-with-botmux-send",children:"#"}),"Richer messages with ",(0,t.jsx)(s.code,{children:"botmux send"})]}),`
`,(0,t.jsxs)(s.p,{children:["Messages the agent sends with ",(0,t.jsx)(s.code,{children:"botmux send"})," are separate messages that can carry images, files, videos and @ mentions. See ",(0,t.jsx)(s.a,{href:"/en/cli-commands.html",children:"CLI commands"})," for all flags. These are the ones most related to cards."]}),`
`,(0,t.jsxs)(s.h3,{id:"custom-cards",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#custom-cards",children:"#"}),"Custom cards"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"--card-file"})," / ",(0,t.jsx)(s.code,{children:"--card-json"})," send raw Lark interactive card JSON."]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["⚠️ Custom cards allow ",(0,t.jsx)(s.strong,{children:"display-only content and open_url buttons only"}),". Any callback control (buttons with a ",(0,t.jsx)(s.code,{children:"value"}),", dropdowns, person pickers, date pickers, inputs, form submits) is rejected, so custom cards can't forge interactive callbacks."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"send-rich",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#send-rich",children:"#"}),"Videos, @mentions, urgent pings and dry runs"]}),`
`,(0,t.jsxs)(s.p,{children:["These are all ",(0,t.jsx)(s.code,{children:"botmux send"})," flags. The agent in the session calls them as needed; there is nothing to switch on:"]}),`





























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Want to"}),(0,t.jsx)(s.th,{children:"Flags"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Send a video with a preview"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"--videos <mp4>"})," plus ",(0,t.jsx)(s.code,{children:"--video-covers <image>"}),", paired in order, both repeatable"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Send a custom card"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"--card-json '<json>'"})," or ",(0,t.jsx)(s.code,{children:"--card-file <path>"})," (display-only content and open_url buttons, see above)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"@mention someone"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"--mention <open_id>"})," (repeatable; with ",(0,t.jsx)(s.code,{children:"allowArbitraryMention"})," on for the bot, a full email / phone / union_id also works, as long as the person is in the group); ",(0,t.jsx)(s.code,{children:"--mention-back"})," @mentions this turn's sender. Every reply must pick one of ",(0,t.jsx)(s.code,{children:"--mention"}),", ",(0,t.jsx)(s.code,{children:"--mention-back"})," or ",(0,t.jsx)(s.code,{children:"--no-mention"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Send an urgent ping"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"--urgent"})," (in-app, default), ",(0,t.jsx)(s.code,{children:"--urgent=sms"})," or ",(0,t.jsx)(s.code,{children:"--urgent=phone"}),", targeting this turn's sender; ",(0,t.jsxs)(s.strong,{children:["must be used with ",(0,t.jsx)(s.code,{children:"--mention-back"})]}),". The app needs the matching ",(0,t.jsx)(s.code,{children:"im:message.urgent*"})," permission; SMS / phone consume tenant quota"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Check before sending"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"--dry-run"})," renders the body as a card and prints JSON plus warnings without sending (no image / file uploads, no @ resolution)"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.code,{children:"botmux send --help"})," for the full list."]}),`
`,(0,t.jsxs)(s.h3,{id:"semantic-reply-headers---layout",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#semantic-reply-headers---layout",children:"#"}),"Semantic reply headers (",(0,t.jsx)(s.code,{children:"--layout"}),")"]}),`
`,(0,t.jsx)(s.p,{children:"At key moments you can give a reply a colored header and tag:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --layout"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" result"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --mention-back"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Build passed and deployed to staging"'})]})})})}),`
`,(0,t.jsxs)(s.p,{children:["Choose ",(0,t.jsx)(s.code,{children:"result"}),", ",(0,t.jsx)(s.code,{children:"progress"}),", ",(0,t.jsx)(s.code,{children:"risk"})," (needs confirmation), ",(0,t.jsx)(s.code,{children:"blocked"})," or ",(0,t.jsx)(s.code,{children:"handoff"}),". Without ",(0,t.jsx)(s.code,{children:"--layout"})," it's an ordinary reply card. It does not apply to custom cards or voice messages."]}),`
`,(0,t.jsxs)(s.p,{children:['In the Dashboard under "Bot config → Reply Style" you can set whether the five writing recipes are injected for the agent, whether ',(0,t.jsx)(s.code,{children:"--layout"})," may add headers, the theme (default / minimal / vivid), and each header's color and tag. Running sessions pick up the new settings after a restart."]}),`
`,(0,t.jsxs)(s.h3,{id:"reply-mermaid",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reply-mermaid",children:"#"}),"Mermaid diagrams in final replies (Linux)"]}),`
`,(0,t.jsxs)(s.p,{children:["Open ",(0,t.jsx)(s.strong,{children:"Dashboard → Bot Config → Message cards → Task Cards → Mermaid diagrams"})," for a Feishu bot. Use ",(0,t.jsx)(s.strong,{children:"Check dependencies"})," to render a built-in sample inside the local sandbox. Nothing is uploaded and the test doesn't use a conversation. The switch saves immediately. Edit the settings and select ",(0,t.jsx)(s.strong,{children:"Save limits"}),". The new settings apply to subsequent replies without restarting."]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/reply-mermaid-settings-en.png",alt:"Mermaid controls with example settings"})}),`
`,(0,t.jsxs)(s.p,{children:["You can also set these fields in the target bot's ",(0,t.jsx)(s.code,{children:"bots.json"})," entry and restart Botmux."]}),`
`,(0,t.jsxs)(s.p,{children:["The same keys are available through ",(0,t.jsx)(s.code,{children:"/botconfig set"}),", for example ",(0,t.jsx)(s.code,{children:"/botconfig set replyCardMermaidMaxDiagrams 8"}),"."]}),`



































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Field"}),(0,t.jsx)(s.th,{children:"Default"}),(0,t.jsx)(s.th,{children:"Accepted values"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyCardMermaid"})}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"false"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"true"})," or ",(0,t.jsx)(s.code,{children:"false"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyCardMermaidMaxDiagrams"})}),(0,t.jsx)(s.td,{children:"4"}),(0,t.jsx)(s.td,{children:"1–32 distinct diagrams per reply"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyCardMermaidTimeoutSeconds"})}),(0,t.jsx)(s.td,{children:"10"}),(0,t.jsx)(s.td,{children:"1–60 seconds total, including uploads"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyCardMermaidCacheHours"})}),(0,t.jsx)(s.td,{children:"168"}),(0,t.jsx)(s.td,{children:"0–720 hours. Set to 0 to bypass cache reads and writes"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyCardMermaidMaxWidth"})}),(0,t.jsx)(s.td,{children:"360"}),(0,t.jsx)(s.td,{children:"278–580 px for Mermaid images in Feishu cards. Set to 0 for full width. If Feishu rejects the layout, BotMux retries once with the same images at full width. Click to preview. Width changes reuse cached images. The durable primary outbox stores a single layout and always uses full-width images"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["A top-level ",(0,t.jsx)(s.code,{children:"mermaid"})," fence becomes an inline PNG at the same position in the final Feishu reply. This covers ordinary ",(0,t.jsx)(s.code,{children:"botmux send --response-kind final"})," replies, automatic forwarding and assistant answers synced from the Codex App. The original conversation, quoted question, progress messages and ordinary code stay intact. Custom cards and sessions with file sandboxing or read isolation are excluded."]}),`
`,(0,t.jsxs)(s.p,{children:["Install a dedicated renderer under the account running Botmux. The host needs unprivileged Linux user namespaces, bubblewrap at ",(0,t.jsx)(s.code,{children:"/usr/bin/bwrap"}),", Node at ",(0,t.jsx)(s.code,{children:"/usr/bin/node"})," ≥ 22.13 (the renderer executes that exact path; another Node on PATH is not used), Chrome runtime libraries and fonts. This example uses Node 22. Running Botmux as root is supported: the renderer runs as an unprivileged uid inside the namespace while Chrome sandboxing stays enabled."]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$HOME/.local/share/mermaid-cli"'})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cd"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$HOME/.local/share/mermaid-cli"'})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Skip browser download during npm install, then explicitly install the"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# chrome-headless-shell that mmdc uses by default into the same cache dir"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"PUPPETEER_SKIP_DOWNLOAD"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"true"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  npm"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --save-exact"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" @mermaid-js/mermaid-cli@12.2.0"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" puppeteer@25.19.0"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"PUPPETEER_CACHE_DIR"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$PWD/browser"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  npx"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" puppeteer"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" browsers"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chrome-headless-shell"})]})]})})}),`
`,(0,t.jsxs)(s.p,{children:["After installing, use ",(0,t.jsx)(s.strong,{children:"Check dependencies"})," in the Dashboard's Mermaid diagrams section to render a sample without uploading anything."]}),`
`,(0,t.jsxs)(s.p,{children:["The renderer runs without external networking, with only the system runtime, fonts, Node and dedicated installation mounted. Chrome sandboxing stays enabled. Keep credentials and projects out of the renderer directory. If sandboxing is unavailable, the source stays visible. PNGs use a white background and 2× scale. The renderer accepts up to 16 KiB per diagram and skips the whole answer when it exceeds 128 KiB, with two concurrent renders per data directory; when both slots are busy, new diagrams keep their source immediately instead of queuing. Repeated diagrams count once. Extra diagrams, nested or unfinished fences, configuration directives and external references stay as code. A failed render or upload, or a timeout, leaves the affected source in place. The app-scoped ",(0,t.jsx)(s.code,{children:"mermaid-images/"})," cache stores a digest, timestamps and a Feishu image key. Shorter lifetimes also apply to existing entries. Disabling the cache does not delete uploaded images. Dry runs skip rendering and uploads."]}),`
`,(0,t.jsxs)(s.h3,{id:"charts-in-messages-vega-lite",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#charts-in-messages-vega-lite",children:"#"}),"Charts in messages (vega-lite)"]}),`
`,(0,t.jsxs)(s.p,{children:["A ",(0,t.jsx)(s.code,{children:"```vega-lite"})," block in the body renders as a native Lark chart:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"markdown",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"```vega-lite"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"{"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  "mark": "bar",'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  "data": {"values": [{"day": "Mon", "n": 3}, {"day": "Tue", "n": 5}]},'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  "encoding": {'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    "x": {"field": "day", "type": "nominal", "title": "Day"},'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    "y": {"field": "n", "type": "quantitative", "title": "Count"}'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  }"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"}"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"```"})})]})})}),`
`,(0,t.jsx)(s.p,{children:"What's supported:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Inline ",(0,t.jsx)(s.code,{children:"data.values"})," only, at most 500 rows; values are string / number / boolean / null."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"mark"}),": ",(0,t.jsx)(s.code,{children:"bar"})," (horizontal when only x is quantitative), ",(0,t.jsx)(s.code,{children:"line"}),", ",(0,t.jsx)(s.code,{children:"area"}),", ",(0,t.jsx)(s.code,{children:"point"}),", ",(0,t.jsx)(s.code,{children:"arc"})," (pie; ",(0,t.jsx)(s.code,{children:"innerRadius > 0"})," for a donut). A pie takes only ",(0,t.jsx)(s.code,{children:"theta"})," (value) and ",(0,t.jsx)(s.code,{children:"color"})," (category); no ",(0,t.jsx)(s.code,{children:"x"})," / ",(0,t.jsx)(s.code,{children:"y"}),", and ",(0,t.jsx)(s.code,{children:"theta"})," has no ",(0,t.jsx)(s.code,{children:"title"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["Encoding channels: ",(0,t.jsx)(s.code,{children:"x"}),", ",(0,t.jsx)(s.code,{children:"y"}),", ",(0,t.jsx)(s.code,{children:"color"})," (series), ",(0,t.jsx)(s.code,{children:"theta"}),"; each accepts only ",(0,t.jsx)(s.code,{children:"field"}),", ",(0,t.jsx)(s.code,{children:"type"}),", ",(0,t.jsx)(s.code,{children:"title"}),". ",(0,t.jsx)(s.code,{children:"x"})," / ",(0,t.jsx)(s.code,{children:"y"})," titles become axis titles and the ",(0,t.jsx)(s.code,{children:"color"})," title becomes the legend title."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"type: temporal"})," is not parsed as a date; values show as categories in the given order, so sort them first."]}),`
`,(0,t.jsx)(s.li,{children:"At most 5 charts per card. The whole message must fit Lark's 30 KB; when it doesn't, charts step down \"chart → 50-row table → 10-row table → note only\"."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["For safety, Botmux rebuilds charts from the fields it recognizes and rejects ",(0,t.jsx)(s.code,{children:"data.url"}),", ",(0,t.jsx)(s.code,{children:"transform"}),", ",(0,t.jsx)(s.code,{children:"params"}),", ",(0,t.jsx)(s.code,{children:"expr"}),", ",(0,t.jsx)(s.code,{children:"signal"}),", ",(0,t.jsx)(s.code,{children:"datasets"}),", ",(0,t.jsx)(s.code,{children:"layer"})," and similar. Unsupported or oversized charts become a one-line note plus a plain data table, the reason is printed on stderr, and the message is still sent."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Preview before sending"}),": ",(0,t.jsx)(s.code,{children:"botmux send --dry-run"})," sends nothing and needs no session; it prints ",(0,t.jsx)(s.code,{children:"{dryRun, bytes, fits, diagnostics, card}"}),", where ",(0,t.jsx)(s.code,{children:"bytes"})," is the real Lark request size. It renders the body only: no image/file upload, no @ resolution, no footer."]}),`
`,(0,t.jsxs)(s.h3,{id:"updating-a-card-in-place-after-sending-card-patch",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#updating-a-card-in-place-after-sending-card-patch",children:"#"}),"Updating a card in place after sending (card patch)"]}),`
`,(0,t.jsxs)(s.p,{children:["A successful ",(0,t.jsx)(s.code,{children:"botmux send --card-file/--card-json"})," prints ",(0,t.jsx)(s.code,{children:'{"success":true,"messageId":"om_...",...}'}),". With that messageId, ",(0,t.jsx)(s.code,{children:"botmux card patch"})," ",(0,t.jsx)(s.strong,{children:"updates the same card in place"})," without sending a new message, which suits progress cards:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# 1. Send an "in progress" card and pull out the messageId with jq'})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"MID"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"$("}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --card-file"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/progress.json"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --no-mention"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" jq"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" .messageId"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. Update it to 50%"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" card"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" patch"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --message-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$MID"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --card-json"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"schema":"2.0","header":{"template":"blue","title":{"tag":"plain_text","content":"Deploy progress"}},"body":{"direction":"vertical","elements":[{"tag":"markdown","content":"Progress: 50%"}]}}\''})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. Update once more when done"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" card"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" patch"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --message-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$MID"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --card-json"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"schema":"2.0","header":{"template":"green","title":{"tag":"plain_text","content":"Deploy done"}},"body":{"direction":"vertical","elements":[{"tag":"markdown","content":"✅ Shipped"}]}}\''})]})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"The updated card goes through the same safety check as sending (display-only + open_url)."}),`
`,(0,t.jsxs)(s.li,{children:["The ",(0,t.jsx)(s.code,{children:"send"})," example passes ",(0,t.jsx)(s.code,{children:"--no-mention"}),": every reply must pick one of ",(0,t.jsx)(s.code,{children:"--mention"})," / ",(0,t.jsx)(s.code,{children:"--mention-back"})," / ",(0,t.jsx)(s.code,{children:"--no-mention"}),", or it is blocked (exit 2)."]}),`
`,(0,t.jsx)(s.li,{children:"The bot identity comes from the current session. Errors such as a withdrawn message, missing permission or a non-card target are reported as-is (exit 1); usage errors exit 2. On success stdout is a single line of JSON."}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"signed-button-the-clicker-starts-a-turn-as-themselves-integrators",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#signed-button-the-clicker-starts-a-turn-as-themselves-integrators",children:"#"}),"Signed button: the clicker starts a turn as themselves (integrators)"]}),`
`,(0,t.jsxs)(s.p,{children:["A local integration can have the bot post a ",(0,t.jsx)(s.strong,{children:"single-use button card"})," into a chat. Whoever clicks the button starts the turn, just as if they had sent a message themselves. With ",(0,t.jsx)(s.code,{children:"triggerUserAuth"})," on (",(0,t.jsx)(s.code,{children:"credentialSource: local"}),"), credentials are issued for the clicker too, never falling back to the session owner."]}),`
`,(0,t.jsxs)(s.h3,{id:"how-to-post-one",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-post-one",children:"#"}),"How to post one"]}),`
`,(0,t.jsxs)(s.p,{children:["Call the daemon's local IPC endpoint ",(0,t.jsx)(s.code,{children:"POST /api/cards/click-turn"})," (same local HMAC auth as ",(0,t.jsx)(s.code,{children:"/api/sessions/spawn"}),"; not a public route). Request body:"]}),`





































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Field"}),(0,t.jsx)(s.th,{children:"Meaning"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"prompt"})}),(0,t.jsx)(s.td,{children:"Required. Becomes this turn's user input when clicked, at most 1500 characters"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"chatId"})," / ",(0,t.jsx)(s.code,{children:"sessionId"})]}),(0,t.jsx)(s.td,{children:"Exactly one. A chat's chat-scope session, or an existing session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"postChatId"})}),(0,t.jsxs)(s.td,{children:["Which chat to post the card in; defaults to ",(0,t.jsx)(s.code,{children:"chatId"}),", required when only ",(0,t.jsx)(s.code,{children:"sessionId"})," is given"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"workingDir"})}),(0,t.jsx)(s.td,{children:"Optional existing absolute path. Required when the click would create a session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"chatType"})}),(0,t.jsxs)(s.td,{children:["Optional, ",(0,t.jsx)(s.code,{children:"group"})," or ",(0,t.jsx)(s.code,{children:"p2p"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"ttlMs"})}),(0,t.jsx)(s.td,{children:"Optional, 1 minute to 7 days, default 1 hour"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"buttonLabel"})," / ",(0,t.jsx)(s.code,{children:"title"})]}),(0,t.jsx)(s.td,{children:"Optional"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Success returns ",(0,t.jsx)(s.code,{children:"{ ok, messageId, exp }"}),"; if the bot is not in the target chat you get 403 ",(0,t.jsx)(s.code,{children:"bot_not_in_chat"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"safety-rules",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#safety-rules",children:"#"}),"Safety rules"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The daemon signs the button and ",(0,t.jsx)(s.strong,{children:"each button works once"}),"; tampered, expired and repeated clicks are rejected, and a restart doesn't make it reusable."]}),`
`,(0,t.jsxs)(s.li,{children:["The clicker must both be allowed to talk to the bot and have operate rights (admin). People with talk-only grants can't use it; with ",(0,t.jsx)(s.code,{children:"restrictGrantCommands"})," on, people whose talk access comes only from a per-user grant (chat guest ",(0,t.jsx)(s.code,{children:"chatGrants"})," or global guest ",(0,t.jsx)(s.code,{children:"globalGrants"}),") can't either; members of a fully opened group are not affected by this rule."]}),`
`,(0,t.jsx)(s.li,{children:"A bot or app clicking does not start a turn and never falls back to the owner."}),`
`,(0,t.jsxs)(s.li,{children:["A ",(0,t.jsx)(s.code,{children:"sessionId"})," only matches an active session of this bot; a miss is rejected rather than spawning a new one. If the ",(0,t.jsx)(s.code,{children:"chatId"})," has no session yet, one is created with the clicker as owner; an existing session whose working directory differs from the signed one is rejected."]}),`
`,(0,t.jsxs)(s.li,{children:["A new session without a signed ",(0,t.jsx)(s.code,{children:"chatType"})," is treated as a group; private chats must be signed ",(0,t.jsx)(s.code,{children:"p2p"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["In sessions with cross-person interruption (",(0,t.jsx)(s.code,{children:"crossPrincipalInterruption"}),") or per-person lanes, clicks are rejected with a message explaining why."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:'After a click Lark first shows "starting"; once the CLI actually accepts the input, the chat gets "Started this turn as you". If delivery fails, the turn\'s changes are rolled back and a failure notice is posted instead.'})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Fcards.md"]={toc:[{id:"what-shows-up-in-the-chat-during-a-turn",text:"What shows up in the chat during a turn",depth:2},{id:"let-the-model-choose-the-reply-format",text:"Let the model choose the reply format",depth:2},{id:"terminal-status-card",text:"Terminal status card",depth:2},{id:"the-header-color-is-the-status",text:"The header color is the status",depth:3},{id:"no-reply-needed",text:'"No reply needed" and timing',depth:3},{id:"card-buttons",text:"Card buttons",depth:3},{id:"interrupting-or-correcting-a-turn",text:"Interrupting or correcting a turn",depth:3},{id:"card-lifecycle",text:"Card lifecycle",depth:3},{id:"cards-that-need-a-click-from-you",text:"Cards that need a click from you",depth:2},{id:"repo-picker-card",text:"Repo picker card",depth:3},{id:"ai-question-cards",text:"AI question cards",depth:3},{id:"terminal-permission-card-claude-code",text:"Terminal permission card (Claude Code)",depth:3},{id:"dynamic-single-cards-one-reply-card-per-turn-preview",text:"Dynamic single cards: one reply card per turn (preview)",depth:2},{id:"turning-it-on",text:"Turning it on",depth:3},{id:"which-sessions-are-supported",text:"Which sessions are supported",depth:3},{id:"what-the-card-contains",text:"What the card contains",depth:3},{id:"questions-ask-live-in-the-card-too",text:"Questions (Ask) live in the card too",depth:3},{id:"working-with-botmux-send",text:"Working with `botmux send`",depth:3},{id:"limits",text:"Limits",depth:3},{id:"switches-at-a-glance",text:"Switches at a glance",depth:2},{id:"bot-level-defaults-vs-per-chat-overrides",text:"Bot-level defaults vs per-chat overrides",depth:3},{id:"hiding-card-buttons",text:"Hiding card buttons",depth:3},{id:"command-buttons",text:"Command buttons",depth:3},{id:"advisor-picker",text:"Advisor picker",depth:3},{id:"apply-effort-changes-now",text:"Apply effort changes now",depth:3},{id:"other-card-related-switches",text:"Other card-related switches",depth:3},{id:"pinning-the-current-status-card",text:"Pinning the current status card",depth:2},{id:"reply-card-footer",text:"Reply card footer",depth:2},{id:"where-usage-is-shown",text:"Where usage is shown",depth:3},{id:"showing-timing",text:"Showing timing",depth:3},{id:"appending-your-own-text-to-the-usage-line",text:"Appending your own text to the usage line",depth:3},{id:"automatic-recovery-failure-card",text:"Automatic-recovery failure card",depth:2},{id:"stop-retry-cost",text:"Stop, retry and spend",depth:2},{id:"richer-messages-with-botmux-send",text:"Richer messages with `botmux send`",depth:2},{id:"custom-cards",text:"Custom cards",depth:3},{id:"send-rich",text:"Videos, @mentions, urgent pings and dry runs",depth:3},{id:"semantic-reply-headers---layout",text:"Semantic reply headers (`--layout`)",depth:3},{id:"reply-mermaid",text:"Mermaid diagrams in final replies (Linux)",depth:3},{id:"charts-in-messages-vega-lite",text:"Charts in messages (vega-lite)",depth:3},{id:"updating-a-card-in-place-after-sending-card-patch",text:"Updating a card in place after sending (card patch)",depth:3},{id:"signed-button-the-clicker-starts-a-turn-as-themselves-integrators",text:"Signed button: the clicker starts a turn as themselves (integrators)",depth:2},{id:"how-to-post-one",text:"How to post one",depth:3},{id:"safety-rules",text:"Safety rules",depth:3}],title:"Streaming Cards",headingTitle:"Streaming Cards",frontmatter:{}},n.d(s,{},{default:a})}}]);