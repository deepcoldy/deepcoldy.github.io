"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["xn"],{CT(e,s,n){n.N(s);var r=n.r("A"),t=n.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"session-relay",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-relay",children:"#"}),"Session Relay"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-v3-adopt-relay-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"/relay"})," moves a ",(0,r.jsx)(s.strong,{children:"running AI session"})," to another group, another topic, or a DM, so you can keep going there."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["What moves is ",(0,r.jsx)(s.strong,{children:"the same CLI process and the same AI memory"}),", not a fresh copy."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"The Lark chat history stays where it was."})," The new place won't show the old messages, but the AI remembers what was discussed."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"A typical case: work out a plan in your DM with the bot, then move it into the team group with one command so everyone continues from that context."}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780419243529_relay.png",alt:"Session Relay"})}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["How it differs from ",(0,r.jsx)(s.a,{href:"/en/adopt.html",children:"Adopt"}),": Adopt brings a CLI running in tmux on your computer into Lark. Relay moves a session that's already running inside botmux from place A to place B."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"the-two-ways-at-a-glance",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-two-ways-at-a-glance",children:"#"}),"The two ways at a glance"]}),`




















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"I want to…"}),(0,r.jsx)(s.th,{children:"Send it in"}),(0,r.jsx)(s.th,{children:"Send"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Pull"})," a session from elsewhere ",(0,r.jsx)(s.strong,{children:"into here"})]}),(0,r.jsx)(s.td,{children:"The target group / topic / DM"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/relay"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Move"})," the current session ",(0,r.jsx)(s.strong,{children:"into a new group"})]}),(0,r.jsx)(s.td,{children:"The current session"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"@BotA @BotB /relay --create [name]"})})]})]})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/relay"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                     # In the target place: pick a session from the menu and pull it in"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /relay"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --create"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Plan"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" review"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'  # Create group "Plan review" and move the current session plus the collaborating bots'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/relay"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --create"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                            # In a DM: create a group with just you and this bot"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"option-1-relay-pulls-a-session-in",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-1-relay-pulls-a-session-in",children:"#"}),"Option 1: ",(0,r.jsx)(s.code,{children:"/relay"})," pulls a session in"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Go to where you want the session to ",(0,r.jsx)(s.strong,{children:"land"})," (a regular group, a topic group, inside a topic, or your DM with the bot) and send ",(0,r.jsx)(s.code,{children:"/relay"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The bot replies with a picker card listing ",(0,r.jsx)(s.strong,{children:"your own active sessions for the same bot"}),", most recently active first."]}),`
`,(0,r.jsx)(s.li,{children:'Click a session to select it, then click "Confirm relay into this chat" ("Confirm relay into this DM" in a DM).'}),`
`,(0,r.jsx)(s.li,{children:'On success the card disappears and you see "✅ Relayed into this chat".'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"What the card shows:"}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Item"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Type / Where"}),(0,r.jsx)(s.td,{children:"Group chat, topic chat, or direct message, plus the group name"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Status"}),(0,r.jsx)(s.td,{children:"🟢 Running / ⚪ Idle"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Active"}),(0,r.jsx)(s.td,{children:"When the session last had a message"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Search box"}),(0,r.jsx)(s.td,{children:'Search by title, group name, or path; search "dm" to find sessions in direct messages'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Pages"}),(0,r.jsx)(s.td,{children:'5 per page; use "← Prev / Next →"'})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"A few details:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Other topics in the same group are listed too"}),", so you can move a session between topics of one group. Only the session already at the current spot is left out."]}),`
`,(0,r.jsxs)(s.li,{children:["In a ",(0,r.jsx)(s.strong,{children:"regular group (not topic mode)"})," the card is ",(0,r.jsx)(s.strong,{children:"visible only to you"}),", so your session list isn't shown to the whole group. Inside a topic it appears as a normal reply in that topic."]}),`
`,(0,r.jsxs)(s.li,{children:["Only the person who summoned the card can use it. Anyone else who clicks is told to run ",(0,r.jsx)(s.code,{children:"/relay"})," themselves."]}),`
`,(0,r.jsx)(s.li,{children:"For a session that's busy, the confirm button reads \"Session is running — cannot relay yet\". Once it's idle, click the session again to refresh, then confirm."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"option-2-relay---create-moves-into-a-new-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-2-relay---create-moves-into-a-new-group",children:"#"}),"Option 2: ",(0,r.jsx)(s.code,{children:"/relay --create"})," moves into a new group"]}),`
`,(0,r.jsxs)(s.p,{children:["In the current session, send ",(0,r.jsx)(s.code,{children:"@BotA @BotB /relay --create [name]"}),":"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"A new group is created with you and the @-mentioned bots."}),`
`,(0,r.jsxs)(s.li,{children:["The current session, plus the @-mentioned bots' sessions ",(0,r.jsx)(s.strong,{children:"in this topic"}),", move into the new group."]}),`
`,(0,r.jsx)(s.li,{children:"The original session gets a result message: the new group link and whether each bot moved successfully."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"More notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"The name is optional."}),' Without one it defaults to "Session Relay MM/DD HH:mm". Names longer than 50 characters are cut off.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"In a group you must @ at least one bot."})," The first @-mentioned bot creates the group; the others don't create duplicates."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"In a DM no @ is needed"})," (you can't @ other bots in a DM anyway). Just send ",(0,r.jsx)(s.code,{children:"/relay --create"}),"; the new group has you and this bot."]}),`
`,(0,r.jsxs)(s.li,{children:["If a bot didn't make it (for example its session isn't yours, or its service is offline), the result marks it as skipped or not migrated. The new group is still created; send ",(0,r.jsx)(s.code,{children:"/relay"})," there to pull that bot's session in."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"what-youll-see-after-a-relay",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-youll-see-after-a-relay",children:"#"}),"What you'll see after a relay"]}),`
`,(0,r.jsx)(s.p,{children:"The new place receives a notice:"}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:`📋 Relayed from "source group".
⚠️ Lark message history stays in the source chat; AI memory has been carried over.
@ the corresponding bot to continue.`}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'In a DM, the last line reads "Just send a message to continue".'}),`
`,(0,r.jsx)(s.p,{children:"The original streaming card freezes as an archive with the status \"🔄 Relayed away\" and all buttons removed, so a stray click can't affect the session that's now live elsewhere."}),`
`,(0,r.jsxs)(s.h2,{id:"where-the-session-lands",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-the-session-lands",children:"#"}),"Where the session lands"]}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.th,{children:["Where you send ",(0,r.jsx)(s.code,{children:"/relay"})]}),(0,r.jsx)(s.th,{children:"Where the session lands"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Inside a topic"}),(0,r.jsx)(s.td,{children:"That topic"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Top level of a topic group"}),(0,r.jsxs)(s.td,{children:["A new topic started from the ",(0,r.jsx)(s.code,{children:"/relay"})," message"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Regular group (default flat mode)"}),(0,r.jsx)(s.td,{children:"The whole group"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Regular group (set to open a new topic per @, or ",(0,r.jsx)(s.code,{children:"shared"}),")"]}),(0,r.jsxs)(s.td,{children:["A new topic started from the ",(0,r.jsx)(s.code,{children:"/relay"})," message"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["DM (default continuous mode ",(0,r.jsx)(s.code,{children:"chat"}),")"]}),(0,r.jsx)(s.td,{children:"The whole DM"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["DM (",(0,r.jsx)(s.code,{children:"topic"})," or ",(0,r.jsx)(s.code,{children:"group"})," mode)"]}),(0,r.jsxs)(s.td,{children:["A new topic started from the ",(0,r.jsx)(s.code,{children:"/relay"})," message"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Switch group and DM modes with ",(0,r.jsx)(s.code,{children:"/reply-mode"}),"; see ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash Commands"}),". For the different group types, see ",(0,r.jsx)(s.a,{href:"/en/session-model.html",children:"Session Model"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"when-relay-wont-work",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-relay-wont-work",children:"#"}),"When relay won't work"]}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Situation"}),(0,r.jsx)(s.th,{children:"What to do"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"You're not the session initiator (owner)"}),(0,r.jsx)(s.td,{children:"Only the initiator can move their own session; ask them to do it"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The session is processing"}),(0,r.jsx)(s.td,{children:"Wait for the current turn to finish and go idle, then retry"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"No repo picked yet, so the CLI hasn't started"}),(0,r.jsx)(s.td,{children:"Go back to the original session and pick a repo first"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["The session was brought in via ",(0,r.jsx)(s.code,{children:"/adopt"})]}),(0,r.jsx)(s.td,{children:"Not supported. The CLI runs on your computer and botmux doesn't control its lifecycle"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The target already has an active session for this bot"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/close"})," it in the target first, then relay"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The session is closed"}),(0,r.jsx)(s.td,{children:"Closed sessions don't appear in the menu and can't be relayed"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:'"Target already has a session" is judged by where the session would land: when landing in a whole group or whole DM, the whole group counts; when landing in a topic, only that topic counts, so different topics in one group don\'t collide.'}),`
`,(0,r.jsxs)(s.p,{children:["If a relay times out or fails, the session ",(0,r.jsx)(s.strong,{children:"is not lost"}),'. The chat history and AI memory are still in the original place; just click "Confirm relay" again a bit later.']})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Frelay.md"]={toc:[{id:"the-two-ways-at-a-glance",text:"The two ways at a glance",depth:2},{id:"option-1-relay-pulls-a-session-in",text:"Option 1: `/relay` pulls a session in",depth:2},{id:"option-2-relay---create-moves-into-a-new-group",text:"Option 2: `/relay --create` moves into a new group",depth:2},{id:"what-youll-see-after-a-relay",text:"What you'll see after a relay",depth:2},{id:"where-the-session-lands",text:"Where the session lands",depth:2},{id:"when-relay-wont-work",text:"When relay won't work",depth:2}],title:"Session Relay",headingTitle:"Session Relay",frontmatter:{}},n.d(s,{},{default:o})}}]);