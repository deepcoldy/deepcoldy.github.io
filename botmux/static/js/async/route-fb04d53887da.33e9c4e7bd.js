"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[7],{i8(e,s,n){n.N(s);var t=n.r("A"),i=n.r("R");function r(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"decision-board-and-steward",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#decision-board-and-steward",children:"#"}),"Decision Board and Steward"]}),`
`,(0,t.jsxs)(s.p,{children:["Make one bot your ",(0,t.jsx)(s.strong,{children:"steward"}),": you hand it development tasks and it pushes them forward in the relevant chats. Anything that needs your call goes onto the ",(0,t.jsx)(s.strong,{children:"decision board"}),". You write a decision per item (screenshots welcome), click ",(0,t.jsx)(s.strong,{children:"Submit"})," once, and the whole batch reaches the steward as ",(0,t.jsx)(s.strong,{children:"one message"}),". The steward executes it item by item and writes the results back to the board."]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"You hand a task to the steward ──▶ steward creates an item, pushes in the related chats"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"                                        │"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"                                        ▼  something needs your call"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:'                              Board: "Needs you"'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"                                        │  you write a decision, paste images (auto-saved draft)"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:'                                        ▼  click "Submit N decisions"'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"                              One message to the steward ──▶ executed item by item, written back"})})]})})}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsx)(s.p,{children:"Off by default. Bots without a steward get no extra files, pages or prompt text."}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"turn-it-on-in-three-steps",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turn-it-on-in-three-steps",children:"#"}),"Turn it on in three steps"]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:["Open Dashboard → ",(0,t.jsx)(s.strong,{children:"Bot Config"})," → pick the bot → the ",(0,t.jsx)(s.strong,{children:"Steward"}),' section under the "Sessions" category.']}),`
`,(0,t.jsxs)(s.li,{children:["Turn on ",(0,t.jsx)(s.strong,{children:"Make this bot a steward"})," and pick a chat under ",(0,t.jsx)(s.strong,{children:"Steward chat"}),". A regular chat with only you and the steward works best; a topic chat works too, but each batch is posted as a new topic."]}),`
`,(0,t.jsxs)(s.li,{children:["A ",(0,t.jsx)(s.strong,{children:"Decision board"})," entry appears in the sidebar. From now on, just hand tasks to the steward in its chat."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:'With "Make this bot a steward" on but no chat picked, you can still read the board and write drafts, but submitted decisions have nowhere to go; the page tells you to pick a chat.'}),`
`,(0,t.jsx)(s.p,{children:"Settings in the Steward section:"}),`













































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Setting"}),(0,t.jsx)(s.th,{children:"What it does"}),(0,t.jsx)(s.th,{children:"Default"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Make this bot a steward"}),(0,t.jsxs)(s.td,{children:["This bot's sessions can maintain the board with ",(0,t.jsx)(s.code,{children:"botmux board"})]}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Steward chat"}),(0,t.jsx)(s.td,{children:"Where you hand out tasks; submitted decisions go to this chat's session"}),(0,t.jsx)(s.td,{children:"Not set"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Decision cards in Feishu"}),(0,t.jsx)(s.td,{children:'See "Deciding on a Feishu card" below'}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Add the steward to new chats"}),(0,t.jsx)(s.td,{children:'See "Adding the steward to new chats" below'}),(0,t.jsx)(s.td,{children:"On"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Also add it to chats with only you and one bot"}),(0,t.jsx)(s.td,{children:"Same"}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Find items that are ready to close"}),(0,t.jsx)(s.td,{children:'See "Finding items that are ready to close" below'}),(0,t.jsx)(s.td,{children:"Off"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Instructions"}),(0,t.jsxs)(s.td,{children:["The built-in rules are shown read-only; ",(0,t.jsx)(s.strong,{children:"append"})," your own (e.g. your progress standard or the path to your merge standard) or ",(0,t.jsx)(s.strong,{children:"replace"})," them entirely"]}),(0,t.jsx)(s.td,{children:"Append"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["You can also use ",(0,t.jsx)(s.code,{children:"/botconfig"})," in Feishu:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…"}'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…","guideMode":"append","guideText":"Progress standard: …"}'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…","decisionCards":false}   # no decision cards'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"/botconfig unset steward          # turn the steward off; board data is kept"})})]})})}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"guideMode"})," is ",(0,t.jsx)(s.code,{children:"append"})," (after the built-in rules) or ",(0,t.jsx)(s.code,{children:"replace"})," (replace them; ",(0,t.jsx)(s.code,{children:"guideText"})," is then required)."]}),`
`,(0,t.jsxs)(s.h2,{id:"how-the-steward-works",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-the-steward-works",children:"#"}),"How the steward works"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Rules on demand"}),": each turn in the steward chat carries just one extra system line pointing at the board and at ",(0,t.jsx)(s.code,{children:"botmux board guide"}),". The rules themselves are not kept in context."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Posts as itself"}),": by default the steward posts in other chats as its own bot (",(0,t.jsx)(s.code,{children:"botmux send"}),'). Target bots must receive its messages: enable "receive messages that @ this bot from other bots" in the Feishu developer console, and grant the steward bot talk permission in botmux.']}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Hands you the hard calls"}),': anything it cannot decide, or anything irreversible, becomes a "needs decision" item with two or three options, their consequences and its recommendation. Without a progress standard it only reports and nudges; it never merges, closes, releases, deploys or deletes on your behalf.']}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Not a workflow node"}),": a bot with the steward on is never assigned ",(0,t.jsx)(s.a,{href:"/en/workflow.html",children:"workflow"})," nodes and cannot be the orchestrator bot."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"scheduled-patrol",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scheduled-patrol",children:"#"}),"Scheduled patrol"]}),`
`,(0,t.jsxs)(s.p,{children:['Want the steward to check in regularly → tell it in its chat, for example, "patrol every day at 9:30". It creates a silent ',(0,t.jsx)(s.a,{href:"/en/schedule.html",children:"scheduled task"})," in the steward chat. Each patrol:"]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Wraps up"}),": checks unfinished board items against reality, closes what is done, updates what changed."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Discovers"}),": looks at the owner's open PRs and new activity in linked chats from the last 7 days, and writes what needs your call as decision items."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Reports only what is new"}),": it only flags new decision items; with nothing new it stays quiet."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:['The rules are the "Scheduled patrol" section of ',(0,t.jsx)(s.code,{children:"botmux board guide"}),"; change them (for example the time window) in the custom prompt. Use ",(0,t.jsx)(s.code,{children:"botmux schedule"})," to change the frequency, pause or delete it."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"botmux board add"})," with an existing dedupe key (",(0,t.jsx)(s.code,{children:"--key"}),") updates that item, but it is refused when the item is done or closed, so a patrol cannot bring old items back. To really reopen one, use ",(0,t.jsx)(s.code,{children:"botmux board set"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"finding-items-that-are-ready-to-close",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#finding-items-that-are-ready-to-close",children:"#"}),"Finding items that are ready to close"]}),`
`,(0,t.jsxs)(s.p,{children:['A PR merged long ago, or the work an item waited on is done, yet the board still says "In progress". Turn on ',(0,t.jsx)(s.strong,{children:"Steward → Find items that are ready to close"})," (or ",(0,t.jsx)(s.code,{children:'"closeHints":true'}),") and the daemon checks the board every 5 minutes (no model calls):"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Situation"}),(0,t.jsx)(s.th,{children:"Mark on the board"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["All linked PRs are merged (the default when no close condition is set), or the ",(0,t.jsx)(s.code,{children:"--close-when"})," condition holds"]}),(0,t.jsx)(s.td,{children:"Suggest closing"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Every item in ",(0,t.jsx)(s.code,{children:"--depends-on"})," has ended, or the PR used to judge closing was closed without merging"]}),(0,t.jsx)(s.td,{children:"Suggest moving on"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["The ",(0,t.jsx)(s.code,{children:"--next-check"})," time has passed with no update to the item since"]}),(0,t.jsx)(s.td,{children:"Check in"})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Hints only, no state change"}),": the mark shows on the overview row and the item page, and one history entry is added. The steward verifies and changes the state itself."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Steward notice"}),": new hints from one run are combined into ",(0,t.jsx)(s.strong,{children:"one"})," message in the steward chat and sent to the steward session; each hint is sent once. A failed delivery is retried on the next run."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Dismissing"}),": changing the item's state, or ",(0,t.jsx)(s.code,{children:"botmux board set <n> --dismiss-hint"}),", clears the hint; the same hint does not come back."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Items without conditions are untouched"}),": an item with no linked PR, dependencies or check time is ignored."]}),`
`,(0,t.jsxs)(s.li,{children:["PR checks use this machine's GitHub credentials (",(0,t.jsx)(s.code,{children:"GITHUB_TOKEN"})," / ",(0,t.jsx)(s.code,{children:"GH_TOKEN"}),", ",(0,t.jsx)(s.code,{children:"~/.botmux/.env"}),", or ",(0,t.jsx)(s.code,{children:"gh auth login"}),"), and fall back to anonymous requests (60 per hour, shared by the whole machine). Open or closed PRs are checked at most every 10 minutes (a closed PR may be reopened, so it keeps being rechecked); only a merged PR is final and is not checked again. PRs that cannot be checked (not on GitHub, no access, rate limited) are left undecided for that run."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"deciding-on-the-board",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deciding-on-the-board",children:"#"}),"Deciding on the board"]}),`
`,(0,t.jsxs)(s.h3,{id:"overview",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#overview",children:"#"}),"Overview"]}),`
`,(0,t.jsxs)(s.p,{children:["Three views: ",(0,t.jsx)(s.strong,{children:"Needs you"}),' (including "needs review") / ',(0,t.jsx)(s.strong,{children:"In progress"})," / ",(0,t.jsx)(s.strong,{children:"All"}),", with search by title, repo or number at the top."]}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Mark"}),(0,t.jsx)(s.th,{children:"Meaning"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"●"}),(0,t.jsx)(s.td,{children:"The steward has new progress or a new reply since you last looked"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"✎"}),(0,t.jsx)(s.td,{children:"You have an unsubmitted draft"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Open chat"}),(0,t.jsx)(s.td,{children:'Opens the item\'s main chat in Feishu; "+N more" under the title when there are several'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"No chat: (reason)"}),(0,t.jsx)(s.td,{children:"There really is no chat; the steward gave a reason"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"⚠ No chat linked"}),(0,t.jsx)(s.td,{children:"Neither a chat nor a reason"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"💡 Suggest closing / Suggest moving on / Check in"}),(0,t.jsx)(s.td,{children:'A hint from the board check (see "Finding items that are ready to close"), followed by the reason'})]})]})]}),`
`,(0,t.jsxs)(s.h3,{id:"item-page",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#item-page",children:"#"}),"Item page"]}),`
`,(0,t.jsx)(s.p,{children:"From top to bottom:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Chats"}),': every chat of the item, main chat first and marked "Main", each with its own Open chat button; chats that could not be verified when linked are marked "Unverified".']}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Summary"})," and ",(0,t.jsx)(s.strong,{children:"current progress"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Explainer"})," (when the steward attached one): pages are embedded right in the item page, with ",(0,t.jsx)(s.strong,{children:"Full screen"})," and ",(0,t.jsx)(s.strong,{children:"Open in new tab"}),"; videos play in the page and can be scrubbed. Pages are generated by the steward and shown as untrusted content: no scripts, nothing external is loaded, only inlined images and styles, and they cannot read the Dashboard's sign-in or APIs. The overview and the Feishu card mark items that have an explainer."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Your decision is needed"}),": the question and options, with the steward's recommended option marked and its reasoning."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Your decision"}),": pick an option, write a note, paste or drop images (png / jpg / gif / webp, up to 10MB each, at most 8 per item)."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"History"})," timeline, plus linked PRs / sessions / commits."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Previous / Next"}),' at the top and under the decision box walk the list you came from (from "Needs you" they stay within it); opened straight from a Feishu link, they walk the view the item belongs to. Your draft is saved before switching.']}),`
`,(0,t.jsxs)(s.h3,{id:"drafts-and-submitting",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#drafts-and-submitting",children:"#"}),"Drafts and submitting"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Drafts are saved"})," on the server and never sent on their own. Your desktop and the Feishu sidebar share the same draft."]}),`
`,(0,t.jsx)(s.li,{children:'If the steward changed the item after you started your draft, you get a "take another look before submitting" hint.'}),`
`,(0,t.jsxs)(s.li,{children:["Click ",(0,t.jsx)(s.strong,{children:"Submit N decisions"}),' (on an item page: "Submit this decision" or "Submit (this + N other drafts)"). A dialog lists the drafts; unchecked ones stay as drafts.']}),`
`,(0,t.jsxs)(s.li,{children:["The checked drafts become one batch, delivered as ",(0,t.jsx)(s.strong,{children:"one turn"})," in the steward session; if the steward is busy, it queues behind the current turn."]}),`
`,(0,t.jsxs)(s.li,{children:['If delivery fails, "Recent submissions" shows why and offers ',(0,t.jsx)(s.strong,{children:"Deliver again"}),"; undelivered batches are retried automatically after the daemon restarts."]}),`
`,(0,t.jsx)(s.li,{children:"What you submitted is also posted verbatim in the steward chat: each item's number, title, main chat link, chosen option and your note, followed by the images. Long content is split across several messages, never cut."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"deciding-on-a-feishu-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deciding-on-a-feishu-card",children:"#"}),"Deciding on a Feishu card"]}),`
`,(0,t.jsx)(s.p,{children:"When the steward turns an item into a decision item or changes its options, a decision card for that item appears in the steward chat, so you can decide without opening the board:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The card shows the title, a one-line status and the question, with one button per option; the steward's recommendation is marked and highlighted. Type a note in the box above to send it along with the option, or click ",(0,t.jsx)(s.strong,{children:"Send note only"}),". ",(0,t.jsx)(s.strong,{children:"Open in board"})," is at the bottom."]}),`
`,(0,t.jsx)(s.li,{children:"Only you (the owner of the steward bot) can click; anyone else gets a no-permission message."}),`
`,(0,t.jsx)(s.li,{children:'A click works like submitting on the board: the item goes to the steward as its own batch and shows up in the timeline and "Recent submissions". The card switches to "Picked X, sending to the steward" and then "sent to the steward"; if delivery fails it shows why, and you can deliver it again on the board or click the same option again.'}),`
`,(0,t.jsx)(s.li,{children:"Each item has one card. Later changes (new options, a web submission, the steward handling it, the item closing) update that card in place instead of posting a new one."}),`
`,(0,t.jsxs)(s.li,{children:["When both the card and the web page submit for the same item, ",(0,t.jsx)(s.strong,{children:"the later one wins"}),", and the card says which batch it superseded or was superseded by. If the earlier batch has not reached the steward yet, it is voided and no longer pending. If it already reached the steward, which may be working on it, it stays pending, and the new batch tells the steward to mark that one as it actually went before acting on the new decision. Consecutive web submissions still run batch by batch as before."]}),`
`,(0,t.jsx)(s.li,{children:"A web draft written before the steward changed the options (the chosen option is gone), or for an item no longer awaiting a decision, is still delivered when submitted, but does not supersede the card decision."}),`
`,(0,t.jsx)(s.li,{children:"With more than 6 options, content too long for a card, or an item that no longer awaits a decision (including closed or done), the card only shows the status and the board link."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["To turn cards off, switch off ",(0,t.jsx)(s.strong,{children:"Decision cards in Feishu"})," in the Steward section of the bot settings. It only applies to bots with the steward on and a steward chat picked; other chats are unaffected."]}),`
`,(0,t.jsxs)(s.h3,{id:"states",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#states",children:"#"}),"States"]}),`
`,(0,t.jsx)(s.p,{children:"There are six: needs decision, needs review, in progress, waiting, done, closed. Finer workflow words (in review, fixing, mergeable, waiting on author …) go into the free-text stage."}),`
`,(0,t.jsxs)(s.h2,{id:"chats-linked-to-items",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#chats-linked-to-items",children:"#"}),"Chats linked to items"]}),`
`,(0,t.jsx)(s.p,{children:"Every item links the Feishu chat where the work happens, so the board can take you there in one click."}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"New items need a chat or topic"}),": use ",(0,t.jsx)(s.code,{children:"botmux board add ... --link chat=oc_…"})," for group-level work, or ",(0,t.jsx)(s.code,{children:"--link thread=oc_…/omt_…"})," for a specific topic. Topic links aggregate only sessions with the same ",(0,t.jsx)(s.code,{children:"larkThreadId"}),", preventing results from different topics in one group from leaking across items. If there really is no chat or topic (only an issue, not started, or the steward handles it itself), give the reason with ",(0,t.jsx)(s.code,{children:'--no-chat "<reason>"'}),"; adding a link later clears it. ",(0,t.jsx)(s.code,{children:"board set"})," does not enforce this and existing items are not migrated; ",(0,t.jsx)(s.code,{children:"board list"})," marks items with neither a link nor a reason as missing a chat so the steward can fill them in."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Chats are verified when linked"}),": both ",(0,t.jsx)(s.code,{children:"chat="})," and ",(0,t.jsx)(s.code,{children:"thread="}),` are checked through their containing chat. The steward bot's daemon looks the chat up with the credentials of bots on this machine. The steward bot goes first, then the other bots in turn (only those with the same owner, same brand and Feishu credentials; on a machine shared by several people, other people's bots are never used; if the steward does not trust same-owner bots on this machine, only the steward itself is used).
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Found: the chat name becomes the default label (a label given by the steward wins)."}),`
`,(0,t.jsxs)(s.li,{children:["Not found by any bot: the write is rejected, listing each bot's reason. To write it anyway, add ",(0,t.jsx)(s.code,{children:"--allow-unverified-chat"}),'; the board marks it "Unverified".']}),`
`,(0,t.jsx)(s.li,{children:"Credentials are only used inside the daemon process on this machine; they are never stored or printed."}),`
`,(0,t.jsx)(s.li,{children:"Linking an existing chat again re-verifies it: the chat name and verification status are refreshed, the steward's own label is left alone. Older links can get their name filled in this way."}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Main chat"}),": with several chats (a task chat plus some PR review chats) the first one is the main chat, opened by the overview's Open chat button; change it with ",(0,t.jsx)(s.code,{children:"--primary-chat oc_…"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"private-chat-task-board-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#private-chat-task-board-card",children:"#"}),"Private-chat task board card"]}),`
`,(0,t.jsx)(s.p,{children:'You can use a bot as your request entry point. You make requests only in your private chat with it. The bot opens a topic in the dispatch group, hands the task to the worker bot, and keeps an "unfinished tasks" card at the bottom of your private chat.'}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.strong,{children:"Prerequisites"})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"The bot recognizes you as its owner. Either you are set as its owner, or you are the first person on its allowlist."}),`
`,(0,t.jsx)(s.li,{children:"The bot and the worker bot are both members of the dispatch group."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Setup"}),": in the Dashboard, open Bot defaults, select this bot, and go to the Steward section."]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsx)(s.li,{children:'Turn on "Make this bot a steward" and "Unfinished task board card".'}),`
`,(0,t.jsx)(s.li,{children:'Leave "Steward chat" at "Your private chat (default)". Steward rules apply only in this chat, and the board card is sent only here.'}),`
`,(0,t.jsx)(s.li,{children:'Set "Dispatch group" to the group where new task topics are created.'}),`
`,(0,t.jsx)(s.li,{children:'Set "Worker bot" to the local bot that handles new tasks by default.'}),`
`,(0,t.jsx)(s.li,{children:"Send this bot one private message in Feishu. The rules apply from that turn, and the card appears at the bottom of the private chat."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["You can also run ",(0,t.jsx)(s.code,{children:"/botconfig set steward"})," with ",(0,t.jsx)(s.code,{children:"enabled: true"}),", ",(0,t.jsx)(s.code,{children:"taskBoardCard: true"}),", ",(0,t.jsx)(s.code,{children:"dispatchChatId"})," and ",(0,t.jsx)(s.code,{children:"workerBot"}),". You do not need to set ",(0,t.jsx)(s.code,{children:"chatId"}),"."]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.strong,{children:"Where the board is"})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:'In Feishu: the "unfinished tasks" card at the bottom of your private chat with this bot. The dispatch group never shows a board card.'}),`
`,(0,t.jsx)(s.li,{children:'On the web: the decision board in the Dashboard. To get there, use "Open decision board" at the bottom of the Steward section.'}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:['You can switch "Steward chat" to a group instead. The rules and the card then move to that group. Choose "Your private chat (default)" again to switch back. ',(0,t.jsx)(s.code,{children:"taskBoardCard"})," is off by default. If you turn it off, or turn the steward off, a card that was already sent shows as disabled at the next sync."]}),`
`,(0,t.jsx)(s.p,{children:"The card lists up to eight unfinished items, oldest first, with their number, title, and elapsed time. A title linked to a topic opens that topic. The card shows how many more items remain and provides an All link to the board. Only the owner can mark an item done; the action records the change in history without creating a batch."}),`
`,(0,t.jsxs)(s.p,{children:["The card refreshes when the ledger changes. When a private-chat turn ends with a final reply, the system posts a new card and collapses the old one if new messages follow it; otherwise it refreshes in place. A turn without a final reply does not trigger this step, so progress-only messages can temporarily leave the card above newer messages until the next sync. Use ",(0,t.jsx)(s.code,{children:"botmux send --response-kind final"})," for replies that should trigger repositioning. Card failures do not prevent ledger writes."]}),`
`,(0,t.jsxs)(s.h3,{id:"rule-variables",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rule-variables",children:"#"}),"Rule variables"]}),`
`,(0,t.jsxs)(s.p,{children:["Steward instructions support ",(0,t.jsx)(s.code,{children:"{{name}}"})," placeholders. Edit them in the Dashboard steward Variables section or set ",(0,t.jsx)(s.code,{children:"vars"})," in ",(0,t.jsx)(s.code,{children:"/botconfig set steward"}),", for example ",(0,t.jsx)(s.code,{children:'"vars":{"group":"oc_…","owner":"owner"}'}),". ",(0,t.jsx)(s.code,{children:"{{派活群}}"}),", ",(0,t.jsx)(s.code,{children:"{{接活bot}}"}),", and ",(0,t.jsx)(s.code,{children:"{{owner}}"})," prefer the dispatch group ID, worker App ID, and owner open ID as seen by this bot, respectively. When a source is absent, the matching ",(0,t.jsx)(s.code,{children:"vars"})," entry is used; if both are absent, it is reported as missing. Keys contain 1–32 Chinese characters, letters, digits, or underscores; there can be at most 20 keys and each value can contain at most 2,000 characters. Configured variables are substituted once; missing valid variables remain in the text with a prompt to ask the owner, and values are not expanded again."]}),`
`,(0,t.jsxs)(s.h2,{id:"adding-the-steward-to-new-chats",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adding-the-steward-to-new-chats",children:"#"}),"Adding the steward to new chats"]}),`
`,(0,t.jsxs)(s.p,{children:["To post in a chat as itself, the steward has to be a member. So once a steward is on, whenever botmux creates a chat (",(0,t.jsx)(s.code,{children:"/group"}),", the session chat created from a direct message, ",(0,t.jsx)(s.code,{children:"/fork --create"}),", ",(0,t.jsx)(s.code,{children:"/relay --create"}),", Dashboard group creation, ",(0,t.jsx)(s.code,{children:"botmux create-group"})," and every other entry point) and the steward's owner is a member or the initiator, the creating bot adds the steward too."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"On by default."})," If you do not need it (for example the steward posts as the owner instead), turn off ",(0,t.jsx)(s.strong,{children:"Steward → Add the steward to new chats"}),", or run ",(0,t.jsx)(s.code,{children:'/botconfig set steward {"enabled":true,"chatId":"oc_…","autoJoinNewGroups":false}'}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Joins quietly"}),': the steward does not speak or start a session. Its group-join command, group-join hooks and "auto-start when added to a new chat" do not run, it does not pull its owner in, and it is left out of oncall binding, role suites and kickoff. It answers later only when someone @-mentions it, as usual.']}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Only the matching steward"}),": when several people on one machine each have a steward, only the one whose owner is in the new chat is added. Owners are matched by union_id; a steward with no owner (empty ",(0,t.jsx)(s.code,{children:"allowedUsers"}),"), or whose daemon has not resolved its owner's union_id yet (just started, or no contacts permission), is not added."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"One-person-one-bot chats are skipped by default"}),": for example the session chat created from a direct message, chats made with ",(0,t.jsx)(s.code,{children:"/group"})," or ",(0,t.jsx)(s.code,{children:"/fork --create"})," in a direct message, or meeting listener chats. You keep talking in those without an @; adding the steward would make it two bots, and the original bot would then need an @. This is decided from who actually joined. To add it anyway, turn on ",(0,t.jsx)(s.strong,{children:"Also add it to chats with only you and one bot"})," (requires the switch above), or set ",(0,t.jsx)(s.code,{children:'"autoJoinSoloGroups":true'}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["A steward already among the requested bots is not added twice. If adding it fails (app visibility, permissions …) the chat is still created; the failure is logged, and Dashboard group creation and ",(0,t.jsx)(s.code,{children:"botmux create-group"})," show the reason."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"opening-the-board-inside-feishu",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#opening-the-board-inside-feishu",children:"#"}),"Opening the board inside Feishu"]}),`
`,(0,t.jsxs)(s.p,{children:["Item links from the steward open in the ",(0,t.jsx)(s.strong,{children:"chat's right sidebar"})," on Feishu desktop and inside the Feishu client on mobile. Links carry no credentials; how you sign in depends on the deployment:"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Deployment"}),(0,t.jsx)(s.th,{children:"Sign-in after opening"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Bound to the central platform with remote access on"}),(0,t.jsx)(s.td,{children:"Platform Feishu SSO; only the machine owner and co-managers get in"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Dashboard Feishu H5 login configured (",(0,t.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_*"}),")"]}),(0,t.jsx)(s.td,{children:"Seamless in-Feishu login for listed users; H5 identities only gain the board APIs"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Neither"}),(0,t.jsx)(s.td,{children:"The Dashboard login page; Feishu remembers it after you sign in once"})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"steward-commands",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#steward-commands",children:"#"}),"Steward commands"]}),`
`,(0,t.jsx)(s.p,{children:"The steward calls these itself inside its session; you normally do not type them. Knowing them helps when writing custom rules:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" guide"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                    # steward rules (built-in + custom)"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pending"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                  # submitted decisions not yet handled"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--view "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"decide"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"active"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"all]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # list items, each with a Feishu link"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" show"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"key"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"titl"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --key"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pr:owner/repo#12"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat=oc_…"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pr=owner/repo#12"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"titl"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --no-chat"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "only an issue so far"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # no chat: say why"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat=oc_…"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --primary-chat"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_…"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # add a chat / change the main chat"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --state"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" decide"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --ask"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "question"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --option"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "A=approach → outcome and risk"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --option"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "B=…"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --recommend"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" A"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --reason"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "why"'})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --unlink"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" doc=https://old"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --link"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "doc=https://new|Board doc"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # remove / replace a link"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" history"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "what was done, result"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --handled"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # --handled: latest decision executed"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" attach"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" shot.png"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --note"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "repro"'})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" attach"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" explainer.html"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" demo.mp4"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --note"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "before / after"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # explainer"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --close-when"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "item:66 done"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --depends-on"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 66,70"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --next-check"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" +2d"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # when it can close"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --dismiss-hint"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                   # dismiss the board hint"})]})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"--link kind=ref|label"}),": everything after the last ",(0,t.jsx)(s.code,{children:"|"})," is the label (write a literal ",(0,t.jsx)(s.code,{children:"|"})," inside a URL as ",(0,t.jsx)(s.code,{children:"%7C"}),")."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"--link"})," only appends; remove a wrong one with ",(0,t.jsx)(s.code,{children:"set <n> --unlink kind=ref"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["To write a chat that cannot be found, add ",(0,t.jsx)(s.code,{children:"--allow-unverified-chat"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"--close-when"}),": ",(0,t.jsx)(s.code,{children:'"pr:owner/repo#12 merged"'}),", ",(0,t.jsx)(s.code,{children:'"item:66 done"'}),", ",(0,t.jsx)(s.code,{children:"manual"})," (only the steward decides; linked PRs no longer trigger the default hint) or ",(0,t.jsx)(s.code,{children:"auto"})," (remove it, back to the default). ",(0,t.jsx)(s.code,{children:"--depends-on"})," replaces the whole list; ",(0,t.jsx)(s.code,{children:"none"})," clears it. ",(0,t.jsx)(s.code,{children:"--next-check"})," takes ",(0,t.jsx)(s.code,{children:"+2h"})," / ",(0,t.jsx)(s.code,{children:"+3d"})," / ",(0,t.jsx)(s.code,{children:"+1w"})," or a time with a timezone (",(0,t.jsx)(s.code,{children:"2026-11-10T09:30+08:00"}),"); ",(0,t.jsx)(s.code,{children:"none"})," clears it."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"attach"})," with an explainer: an ",(0,t.jsx)(s.code,{children:".html"})," page is a single file (images inlined as data URLs, UTF-8, at most 10MB); ",(0,t.jsx)(s.code,{children:".mp4"})," / ",(0,t.jsx)(s.code,{children:".webm"})," videos are at most 50MB, mp4 in H.264 with ",(0,t.jsx)(s.code,{children:"-movflags +faststart"}),". Up to 4 per attach, alongside screenshots if you like. The steward guide (",(0,t.jsx)(s.code,{children:"botmux board guide"}),") covers how to write the page and has a minimal template."]}),`
`,(0,t.jsxs)(s.li,{children:["See ",(0,t.jsx)(s.code,{children:"botmux board --help"})," for every option."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"reading-the-board-and-deciding-from-other-local-tools",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reading-the-board-and-deciding-from-other-local-tools",children:"#"}),"Reading the board and deciding from other local tools"]}),`
`,(0,t.jsxs)(s.p,{children:["Other tools on the same machine (your own scripts, a local Feishu client) can read a steward's board and submit decisions for you with ",(0,t.jsx)(s.code,{children:"botmux owner-board"}),". Output is always JSON:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" boards"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                      # stewards online on this machine"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"steward"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" appI"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--state "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"decide,accept]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--query "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"text]"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" show"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"steward"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" appI"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" owner-board"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" decide"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"steward"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" appI"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"n"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --ask-key"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"askKe"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"y"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  [--choice "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"A]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--text "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"note"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"list"}),' shows "needs decision + needs review" by default; ',(0,t.jsx)(s.code,{children:"--state"})," takes a comma list of ",(0,t.jsx)(s.code,{children:"decide"})," / ",(0,t.jsx)(s.code,{children:"accept"})," / ",(0,t.jsx)(s.code,{children:"active"})," / ",(0,t.jsx)(s.code,{children:"waiting"})," / ",(0,t.jsx)(s.code,{children:"done"})," / ",(0,t.jsx)(s.code,{children:"closed"}),", or ",(0,t.jsx)(s.code,{children:"all"}),". Each item carries the question, options, recommendation, main chat, links, update time and the Feishu sidebar link."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"decide"})," only accepts items that need a decision or a review and works like clicking an option on the card: the item goes to the steward as a batch of its own, and both the timeline and the card in the steward chat say it came from a local client. Pass the item's ",(0,t.jsx)(s.code,{children:"askKey"})," from ",(0,t.jsx)(s.code,{children:"list"})," / ",(0,t.jsx)(s.code,{children:"show"}),"; if the steward changed the question, options or state since, the call is refused so you can refresh first. ",(0,t.jsx)(s.code,{children:"--request-id"})," is chosen by the caller: retrying with the same id and the same content never submits twice and redelivers if the previous attempt did not get through; reusing an id for another item or other content is refused."]}),`
`,(0,t.jsxs)(s.li,{children:["Like the card, ",(0,t.jsx)(s.strong,{children:"the later decision wins"}),": an earlier decision on the same item (from the web page, the card or a local client) that has not reached the steward is voided; one that already reached it stays, and the steward is told to record what actually happened to it first. Review notes on an item that needs review do not void each other; each one is delivered."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"decide"})," refuses to run inside a botmux session (when ",(0,t.jsx)(s.code,{children:"BOTMUX_SESSION_ID"})," is inherited): decisions come from the owner's own tools, not from an agent inside a session."]}),`
`,(0,t.jsxs)(s.li,{children:["Authentication is the host daemon's local credential (the same one ",(0,t.jsx)(s.code,{children:"botmux observe"})," uses, ",(0,t.jsx)(s.code,{children:"~/.botmux/.dashboard-secret"}),") and only ",(0,t.jsx)(s.code,{children:"127.0.0.1"})," is dialed. Sandboxed sessions cannot read that credential, so agents inside them cannot use it; Dashboard login and APIs are unchanged."]}),`
`,(0,t.jsxs)(s.li,{children:["Nothing to configure: it works once the daemons run a version that has it. See ",(0,t.jsx)(s.code,{children:"botmux owner-board --help"})," for every field."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"where-the-data-lives",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-the-data-lives",children:"#"}),"Where the data lives"]}),`
`,(0,t.jsxs)(s.p,{children:["The board lives in ",(0,t.jsx)(s.code,{children:"<data dir>/decision-board.sqlite"})," (one file per machine, partitioned per steward bot) with images and explainers under ",(0,t.jsx)(s.code,{children:"<data dir>/decision-board/<app_id>/files/"})," (pages / videos uploaded but not attached yet sit in the sibling ",(0,t.jsx)(s.code,{children:"staging/"})," and are removed after an hour), created on first use. Turning the steward off keeps the data."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fdecision-board.md"]={toc:[{id:"turn-it-on-in-three-steps",text:"Turn it on in three steps",depth:2},{id:"how-the-steward-works",text:"How the steward works",depth:2},{id:"scheduled-patrol",text:"Scheduled patrol",depth:3},{id:"finding-items-that-are-ready-to-close",text:"Finding items that are ready to close",depth:3},{id:"deciding-on-the-board",text:"Deciding on the board",depth:2},{id:"overview",text:"Overview",depth:3},{id:"item-page",text:"Item page",depth:3},{id:"drafts-and-submitting",text:"Drafts and submitting",depth:3},{id:"deciding-on-a-feishu-card",text:"Deciding on a Feishu card",depth:3},{id:"states",text:"States",depth:3},{id:"chats-linked-to-items",text:"Chats linked to items",depth:2},{id:"private-chat-task-board-card",text:"Private-chat task board card",depth:2},{id:"rule-variables",text:"Rule variables",depth:3},{id:"adding-the-steward-to-new-chats",text:"Adding the steward to new chats",depth:2},{id:"opening-the-board-inside-feishu",text:"Opening the board inside Feishu",depth:2},{id:"steward-commands",text:"Steward commands",depth:2},{id:"reading-the-board-and-deciding-from-other-local-tools",text:"Reading the board and deciding from other local tools",depth:2},{id:"where-the-data-lives",text:"Where the data lives",depth:2}],title:"Decision Board and Steward",headingTitle:"Decision Board and Steward",frontmatter:{}},n.d(s,{},{default:o})}}]);