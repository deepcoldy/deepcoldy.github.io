"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["jz"],{bF(e,t,s){s.N(t);var n=s.r("A"),o=s.r("R");function i(e){let t={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.h1,{id:"feishu-doc-comment-watching-watch-comment",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#feishu-doc-comment-watching-watch-comment",children:"#"}),"Feishu Doc Comment Watching (/watch-comment)"]}),`
`,(0,n.jsxs)(t.p,{children:['Let the bot "live" in a Feishu/Lark cloud doc: ask a question or make a request in a doc comment, the AI reads the doc and does the work, then posts its answer straight back into ',(0,n.jsx)(t.strong,{children:"that comment's thread"}),". No need to leave the doc or switch to a group."]}),`
`,(0,n.jsx)(t.p,{children:"Good for:"}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:'Asking "does this section match the code?" while reading a design doc'}),`
`,(0,n.jsx)(t.li,{children:"Having the AI rewrite, extend, or review a passage in the doc"}),`
`,(0,n.jsx)(t.li,{children:"Letting the AI pre-read a doc before a meeting, so everyone can ask in comments during the meeting"}),`
`]}),`
`,(0,n.jsxs)(t.h2,{id:"quickest-start--the-bot-in-a-comment",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quickest-start--the-bot-in-a-comment",children:"#"}),"Quickest start: @ the bot in a comment"]}),`
`,(0,n.jsxs)(t.p,{children:["No command needed. Open any Feishu doc the bot can access and ",(0,n.jsx)(t.code,{children:"@the bot"})," in a comment with your question."]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:'When the bot picks it up, it adds a "Typing" reaction to your comment and removes it once the answer is posted.'}),`
`,(0,n.jsxs)(t.li,{children:["The answer is posted as the ",(0,n.jsx)(t.strong,{children:"bot's identity"})," in the original comment thread, and ",(0,n.jsx)(t.code,{children:"@"}),"s the person who asked."]}),`
`,(0,n.jsxs)(t.li,{children:['The doc is automatically registered as a "reply only when @ the bot" watch, so later ',(0,n.jsx)(t.code,{children:"@bot"})," comments in the same doc are handled too."]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"Each comment thread in the doc gets its own session"}),", so conversations don't mix."]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:["If the person mentioning the bot is not the bot owner, the bot still ",(0,n.jsx)(t.strong,{children:"replies right away"}),", but only after it manages to DM the owner a notice: who mentioned it, in which doc. If that notice can't be sent (or the bot has no owner configured), the bot doesn't reply and the auto-registration is undone. This is \"notify, don't approve\": the owner always knows, but replies don't wait for approval. To stop replying in a doc, the owner sends ",(0,n.jsx)(t.code,{children:"/watch-comment off <doc link>"}),`.
To disable these owner DM notices, turn off `,(0,n.jsx)(t.strong,{children:"Notify bot owner via DM on non-owner @mentions"})," under ",(0,n.jsx)(t.strong,{children:"Dashboard → Bot Settings → Permissions & Security → Document Comments"})," (or set ",(0,n.jsx)(t.code,{children:'"docCommentNotifyOwner": false'})," in ",(0,n.jsx)(t.code,{children:"bots.json"}),"), which takes effect immediately."]}),`
`,(0,n.jsxs)(t.blockquote,{children:[`
`,(0,n.jsxs)(t.p,{children:['This zero-command path relies on Feishu pushing the comment event to the bot. If the first mention gets no response, check "One-time setup" below, or register explicitly with ',(0,n.jsx)(t.code,{children:"/watch-comment"}),"."]}),`
`]}),`
`,(0,n.jsxs)(t.h2,{id:"let-the-bot-edit-the-document",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#let-the-bot-edit-the-document",children:"#"}),"Let the bot edit the document"]}),`
`,(0,n.jsx)(t.p,{children:"Share the document with the bot with edit permission, and install lark-cli in the bot's environment. By default, only when the bot owner mentions this bot in a comment and explicitly requests an edit will the bot edit the document directly; ordinary questions and comments without a mention do not authorize edits."}),`
`,(0,n.jsxs)(t.p,{children:["To configure who can trigger direct edits via comments, open ",(0,n.jsx)(t.strong,{children:"Dashboard → Bot Settings → Permissions & Security → Document Comments"})," (or set ",(0,n.jsx)(t.code,{children:"docCommentEditPolicy"})," in ",(0,n.jsx)(t.code,{children:"bots.json"}),"), which takes effect immediately:"]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:"owner"})," (",(0,n.jsx)(t.strong,{children:"Owner"}),", default): only the bot owner mentioning this bot."]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:"allowed-users"})," (",(0,n.jsx)(t.strong,{children:"Allowed Users"}),"): members of this bot's ",(0,n.jsx)(t.code,{children:"allowedUsers"})," list (including owner) mentioning this bot."]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:"doc-editors"})," (",(0,n.jsx)(t.strong,{children:"Doc Editors"}),"): commenters verified to hold Feishu edit permission on the document when mentioning this bot (fails closed when verification is unavailable or the commenter lacks edit access)."]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:"always"})," (",(0,n.jsx)(t.strong,{children:"Always Allow"}),"): any commenter mentioning this bot (even with comment-only document access; use only in trusted environments)."]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:["The bot makes local changes only in the requested part of this document, without deleting or resolving comments. Mention it again in the same comment thread to retain context, or bind the document to a topic with ",(0,n.jsx)(t.code,{children:"/watch-comment"})," to share one session across the whole document."]}),`
`,(0,n.jsxs)(t.h2,{id:"bind-to-a-topic-watch-comment",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bind-to-a-topic-watch-comment",children:"#"}),"Bind to a topic: /watch-comment"]}),`
`,(0,n.jsx)(t.p,{children:"To have comments share one AI session with a Feishu topic (for example, a topic already discussing this project), send this in that topic:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(t.code,{children:(0,n.jsx)(t.span,{className:"line",children:(0,n.jsx)(t.span,{children:"/watch-comment <Feishu doc link> [--dir <local project path>] [--all | --mentions-only | --owner-mentions]"})})})})}),`
`,(0,n.jsx)(t.p,{children:"After that:"}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsx)(t.li,{children:"If the topic has no AI session yet, one is created and the CLI starts right away;"}),`
`,(0,n.jsx)(t.li,{children:"The AI reads the doc first to build context, then waits for comments;"}),`
`,(0,n.jsx)(t.li,{children:"Matching comments in the doc are fed into this session, and answers go back to the original comment thread;"}),`
`,(0,n.jsx)(t.li,{children:"Status cards, terminal links, and other cards still go to this topic."}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:["To answer with local code in mind, pass a project directory with ",(0,n.jsx)(t.code,{children:"--dir"}),". Without it, the topic session's current working directory is used. If there is none, the AI answers from the doc alone, and the receipt reminds you that you can add one with ",(0,n.jsx)(t.code,{children:"/cd <project dir>"}),"."]}),`
`,(0,n.jsxs)(t.blockquote,{children:[`
`,(0,n.jsxs)(t.p,{children:["Every form of ",(0,n.jsx)(t.code,{children:"/watch-comment"})," (register, ",(0,n.jsx)(t.code,{children:"list"}),", ",(0,n.jsx)(t.code,{children:"off"}),") is ",(0,n.jsx)(t.strong,{children:"bot-owner only"}),". Everyone else can only trigger replies by ",(0,n.jsx)(t.code,{children:"@"}),"-ing the bot in the doc."]}),`
`]}),`
`,(0,n.jsxs)(t.h3,{id:"commands",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#commands",children:"#"}),"Commands"]}),`

























`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:"Command"}),(0,n.jsx)(t.th,{children:"What it does"})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"/watch-comment <doc link> [--dir <path>] [mode]"})}),(0,n.jsx)(t.td,{children:"Register a watch and bind it to the current topic session"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"/watch-comment list"})}),(0,n.jsx)(t.td,{children:"Inside a session: docs watched by this session. Without a session: all doc watches of this bot"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"/watch-comment off <doc link>"})}),(0,n.jsx)(t.td,{children:"Stop watching this doc"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:"/watch-comment off"})," or ",(0,n.jsx)(t.code,{children:"off all"})]}),(0,n.jsx)(t.td,{children:"Stop every watch in the current scope (this session / this bot)"})]})]})]}),`
`,(0,n.jsx)(t.p,{children:"Supports Feishu cloud docs (docx) and Wiki links."}),`
`,(0,n.jsxs)(t.h2,{id:"which-comments-trigger-three-modes",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-comments-trigger-three-modes",children:"#"}),"Which comments trigger: three modes"]}),`





























`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:"Mode"}),(0,n.jsx)(t.th,{children:"Flag"}),(0,n.jsx)(t.th,{children:"Who triggers the AI"}),(0,n.jsx)(t.th,{children:"Good for"})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:"Only @ the bot (default)"}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"--mentions-only"})}),(0,n.jsxs)(t.td,{children:["Comments that ",(0,n.jsx)(t.code,{children:"@"})," the bot"]}),(0,n.jsx)(t.td,{children:"Most docs, the quietest"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:"Reply when the owner is @-ed (stand-in)"}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"--owner-mentions"})}),(0,n.jsxs)(t.td,{children:["Comments that ",(0,n.jsx)(t.code,{children:"@"})," the watch owner (whoever ran ",(0,n.jsx)(t.code,{children:"/watch-comment"}),") or ",(0,n.jsx)(t.code,{children:"@"})," the bot"]}),(0,n.jsxs)(t.td,{children:["Letting the bot answer questions people ",(0,n.jsx)(t.code,{children:"@"})," you with"]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:"Every new comment"}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"--all"})}),(0,n.jsxs)(t.td,{children:["Any new comment in the doc, no ",(0,n.jsx)(t.code,{children:"@"})," needed"]}),(0,n.jsx)(t.td,{children:"Bot-dedicated docs"})]})]})]}),`
`,(0,n.jsx)(t.p,{children:"Notes:"}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:["The stand-in and every-comment modes find new comments by ",(0,n.jsx)(t.strong,{children:"reading the comment list about every 5 seconds"}),", so there can be a few seconds of delay. Comments that really ",(0,n.jsx)(t.code,{children:"@"})," the bot still arrive instantly, and the two paths never handle the same comment twice."]}),`
`,(0,n.jsxs)(t.li,{children:["When switching to one of those two modes, the bot only handles comments posted ",(0,n.jsx)(t.strong,{children:"afterwards"}),". It won't dig up old comments and answer them again."]}),`
`,(0,n.jsxs)(t.li,{children:['Auto-registration (the zero-command path) always uses "only @ the bot". To change the mode, run ',(0,n.jsx)(t.code,{children:"/watch-comment <link> --all"}),' (or another flag) again, or change it in the Dashboard. The Dashboard only offers "only @ the bot" and "every new comment"; the stand-in mode can only be set with the command.']}),`
`,(0,n.jsx)(t.li,{children:"Use at most one mode flag. Passing several is an error."}),`
`]}),`
`,(0,n.jsxs)(t.h3,{id:"set-the-default-mode",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#set-the-default-mode",children:"#"}),"Set the default mode"]}),`
`,(0,n.jsxs)(t.p,{children:["The default mode for new watches is set per bot in ",(0,n.jsx)(t.strong,{children:"Dashboard → Bot Config"}),' under "Doc subscription trigger (default)": "Only when a comment @s me" or "Every new comment".']}),`
`,(0,n.jsxs)(t.p,{children:["The matching ",(0,n.jsx)(t.code,{children:"bots.json"})," field is ",(0,n.jsx)(t.code,{children:"docSubscribeDefaultMode"}),": ",(0,n.jsx)(t.code,{children:'"all"'})," means every new comment; leave it out for only @ the bot."]}),`
`,(0,n.jsxs)(t.h3,{id:"pin-a-project-directory-to-a-doc",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pin-a-project-directory-to-a-doc",children:"#"}),"Pin a project directory to a doc"]}),`
`,(0,n.jsxs)(t.p,{children:["To have a doc always work in a fixed project directory, set ",(0,n.jsx)(t.code,{children:"docRepoMap"})," in ",(0,n.jsx)(t.code,{children:"bots.json"}),". Keys are doc tokens, values are absolute local paths:"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:"line",children:(0,n.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(t.span,{className:"line",children:[(0,n.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "docRepoMap"'}),(0,n.jsx)(t.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(t.span,{className:"line",children:[(0,n.jsx)(t.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "<doc token>"'}),(0,n.jsx)(t.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(t.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/home/me/my-repo"'})]}),`
`,(0,n.jsx)(t.span,{className:"line",children:(0,n.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(t.span,{className:"line",children:(0,n.jsx)(t.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:"docRepoMap"})," only applies to watches ",(0,n.jsx)(t.strong,{children:"not bound to a topic"})," (zero-command auto-registrations and watches registered in the Dashboard). A watch bound to a topic uses the topic session's working directory; to change it, use ",(0,n.jsx)(t.code,{children:"--dir"})," or ",(0,n.jsx)(t.code,{children:"/cd"})," in the topic."]}),`
`,(0,n.jsxs)(t.h2,{id:"manage-it-in-the-dashboard",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#manage-it-in-the-dashboard",children:"#"}),"Manage it in the Dashboard"]}),`
`,(0,n.jsxs)(t.p,{children:["The Dashboard sidebar has a ",(0,n.jsx)(t.strong,{children:'"Doc watches"'})," page where you can manage everything without commands:"]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"See the list"}),": every watched doc, its bot, working directory, and trigger mode;"]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"See how it's running"}),': last activity, last delivery, total deliveries, and "why the latest comment wasn\'t answered";']}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"Change mode / stop"}),': switch the trigger range right on the card ("only @ the bot" or "every new comment"), or click "Stop watching";']}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"Register a new doc"}),': paste a doc link (or token), pick a bot and a trigger range, optionally fill in a working directory, then click "Start watching". A new doc isn\'t bound to any topic; a session is created when the first matching comment arrives. For a doc already bound to a topic, this only updates the mode and working directory, and comments still go back to that topic;']}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"Spot the origin"}),": watches auto-created by someone else ",(0,n.jsx)(t.code,{children:"@"}),"-ing the bot are marked, so the owner can review them."]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:['When comments fail to be handled, a "Document comment failures" panel appears at the top of the Dashboard overview and sessions pages. Expand it to see why, and jump to "Doc watches". In the doc itself, an ',(0,n.jsx)(t.code,{children:"@"})," the bot couldn't handle also gets an error reaction, so the person asking knows to retry."]}),`
`,(0,n.jsxs)(t.h2,{id:"what-the-ai-sees",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-the-ai-sees",children:"#"}),"What the AI sees"]}),`
`,(0,n.jsx)(t.p,{children:"Each comment is handed to the AI together with:"}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:"the doc link;"}),`
`,(0,n.jsx)(t.li,{children:"for an inline comment (one made on selected text), the selected source text;"}),`
`,(0,n.jsx)(t.li,{children:"earlier discussion in the same comment thread."}),`
`]}),`
`,(0,n.jsx)(t.p,{children:"When the question needs the full body, the AI is told to read the doc with an available Feishu doc tool first instead of guessing."}),`
`,(0,n.jsxs)(t.h2,{id:"how-answers-get-back-to-the-doc",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-answers-get-back-to-the-doc",children:"#"}),"How answers get back to the doc"]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:["By default, the answer is posted as the ",(0,n.jsx)(t.strong,{children:"bot"})," in the original comment thread, with the first part ",(0,n.jsx)(t.code,{children:"@"}),"-ing the person who asked;"]}),`
`,(0,n.jsx)(t.li,{children:"Long answers are split into several comments automatically;"}),`
`,(0,n.jsxs)(t.li,{children:["A few comments (for example resolved ones, or docs whose settings block replies) can't take replies. The bot then ",(0,n.jsx)(t.strong,{children:"creates a new whole-doc comment"})," as the answer, so it always lands in the comment area;"]}),`
`,(0,n.jsx)(t.li,{children:"If the bot itself has no access to the doc, it falls back to posting as the authorized user. To keep answers showing as the bot, share the doc with the bot;"}),`
`,(0,n.jsx)(t.li,{children:"Doc comments are a plain-text channel. Buttons, cards, and terminal links still go through the Feishu topic (doc sessions auto-created by the zero-command path post no cards and only reply in comments)."}),`
`]}),`
`,(0,n.jsxs)(t.h2,{id:"one-time-setup-feishu-open-platform",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#one-time-setup-feishu-open-platform",children:"#"}),"One-time setup (Feishu Open Platform)"]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:"/watch-comment"})," needs no User Token. The bot reads comments and posts replies with its app identity. You only need to do two things for the app in the ",(0,n.jsx)(t.strong,{children:"Feishu Open Platform console"}),":"]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"Permissions"}),": enable ",(0,n.jsx)(t.code,{children:"docs:document.comment:read"})," (read comments) and ",(0,n.jsx)(t.code,{children:"docs:document.comment:create"})," (post comments/replies), plus ",(0,n.jsx)(t.code,{children:"wiki:wiki:readonly"})," for Wiki docs, then publish a version;"]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"Event subscriptions"}),": add the ",(0,n.jsx)(t.code,{children:"drive.notice.comment_add_v1"})," (doc comment added) event, using long-connection delivery."]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:"Once the bot has doc watches, its startup self-check verifies these permissions and DMs the admin if any are missing. Feishu can't auto-detect event subscriptions, so the self-check only reminds you to confirm it."}),`
`,(0,n.jsxs)(t.h2,{id:"lifecycle",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lifecycle",children:"#"}),"Lifecycle"]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:"/close"})," on a topic session also removes the doc watches bound to it;"]}),`
`,(0,n.jsx)(t.li,{children:"After a daemon restart, watches and the reading progress of the every-comment / stand-in modes are restored automatically, without re-answering old comments;"}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:"A doc binds to only one session at a time"}),": running ",(0,n.jsx)(t.code,{children:"/watch-comment"})," for the same doc in another topic moves it there, and the receipt tells you so;"]}),`
`,(0,n.jsx)(t.li,{children:"One session can watch several docs at once."}),`
`]}),`
`,(0,n.jsxs)(t.h2,{id:"legacy-command-subscribe-lark-doc",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#legacy-command-subscribe-lark-doc",children:"#"}),"Legacy command: /subscribe-lark-doc"]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:"/subscribe-lark-doc"})," is the earlier approach, kept for those who need it. It requires a doc-scoped ",(0,n.jsx)(t.strong,{children:"User Token"}),", calls Feishu's per-file subscribe API, and binds the subscription to the current session. If the token is missing, the command gives you an authorization link; authorize and retry."]}),`





















`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:"Command"}),(0,n.jsx)(t.th,{children:"What it does"})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"/subscribe-lark-doc <doc link>"})}),(0,n.jsx)(t.td,{children:"Subscribe to this doc with a User Token and bind it to the current session"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"/subscribe-lark-doc list"})}),(0,n.jsx)(t.td,{children:"List docs subscribed by this session"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:"/subscribe-lark-doc off"})}),(0,n.jsx)(t.td,{children:"Unsubscribe all docs of this session"})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:["Prefer ",(0,n.jsx)(t.code,{children:"/watch-comment"})," for new setups. You only need ",(0,n.jsx)(t.code,{children:"/subscribe-lark-doc"})," when the zero-command path receives no events and you want to force Feishu's per-file subscription. Docs subscribed this way are unsubscribed through the Feishu API on ",(0,n.jsx)(t.code,{children:"/close"}),"."]})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...o.R(),...e.components};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["en%2Fdoc-comment.md"]={toc:[{id:"quickest-start--the-bot-in-a-comment",text:"Quickest start: @ the bot in a comment",depth:2},{id:"let-the-bot-edit-the-document",text:"Let the bot edit the document",depth:2},{id:"bind-to-a-topic-watch-comment",text:"Bind to a topic: /watch-comment",depth:2},{id:"commands",text:"Commands",depth:3},{id:"which-comments-trigger-three-modes",text:"Which comments trigger: three modes",depth:2},{id:"set-the-default-mode",text:"Set the default mode",depth:3},{id:"pin-a-project-directory-to-a-doc",text:"Pin a project directory to a doc",depth:3},{id:"manage-it-in-the-dashboard",text:"Manage it in the Dashboard",depth:2},{id:"what-the-ai-sees",text:"What the AI sees",depth:2},{id:"how-answers-get-back-to-the-doc",text:"How answers get back to the doc",depth:2},{id:"one-time-setup-feishu-open-platform",text:"One-time setup (Feishu Open Platform)",depth:2},{id:"lifecycle",text:"Lifecycle",depth:2},{id:"legacy-command-subscribe-lark-doc",text:"Legacy command: /subscribe-lark-doc",depth:2}],title:"Feishu Doc Comment Watching (/watch-comment)",headingTitle:"Feishu Doc Comment Watching (/watch-comment)",frontmatter:{}},s.d(t,{},{default:r})}}]);