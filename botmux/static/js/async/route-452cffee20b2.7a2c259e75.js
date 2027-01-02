"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["e"],{FH(e,s,n){n.N(s);var t=n.r("A"),r=n.r("R");function o(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"slash-commands",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#slash-commands",children:"#"}),"Slash Commands"]}),`
`,(0,t.jsxs)(s.p,{children:["Just send these commands directly in a topic, and the daemon intercepts and handles them. Only the allowlisted commands in the ",(0,t.jsx)(s.a,{href:"#-passthrough-to-the-underlying-cli",children:"passthrough section"})," are forwarded verbatim to the underlying CLI; any other ",(0,t.jsx)(s.code,{children:"/xxx"})," the daemon doesn't recognize is treated as ordinary conversation text and relayed as a normal message. Send ",(0,t.jsx)(s.code,{children:"/help"})," anytime to view the full list."]}),`
`,(0,t.jsxs)(s.h2,{id:"-session-management",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-session-management",children:"#"}),"📌 Session Management"]}),`

























































































































































































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/repo"})}),(0,t.jsx)(s.td,{children:"When a repository is pending selection, start with the default workingDir; if a session is in progress, pop up the project selection card"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/repo <N>"})}),(0,t.jsx)(s.td,{children:"Switch to the Nth project from the last scan"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/repo <path|project name>"})}),(0,t.jsx)(s.td,{children:"Directly specify a path or a top-level project name under workingDir"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/repo wt <number|project name|path> [branch]"})}),(0,t.jsx)(s.td,{children:"Create a worktree from the remote default branch and open the session in it; without a branch, a semantic name is generated"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/cd <path>"})}),(0,t.jsx)(s.td,{children:"Switch the working directory and restart the CLI process"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/status"})}),(0,t.jsx)(s.td,{children:"View session info (uptime, terminal address, etc.)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/models"})}),(0,t.jsx)(s.td,{children:"Top-level messages select the bot default model and supported reasoning effort for new sessions (admins only). Effort follows the model and can be reset to the CLI default. Incompatible pairs preserve the previous settings. Within an existing topic, selecting a model while idle explicitly pins it to that topic (source: card), forwards the native command and restarts only when no higher-priority launch choice shadows the pin; otherwise it saves the pin and reports the actual launch settings. Codex threads shared via existingAppServer are an exception. The picker lists only visible models from the thread’s provider. A selection updates the idle thread for subsequent turns on both desktop and Lark without pinning or restarting the CLI. A failed lookup never substitutes built-in choices. If the update is unconfirmed, check Codex before retrying. Other adopted sessions, remote backends and sessions already moving or restarting reject application. Managed local TraeX topics also save model-specific session effort; use Apply and reload session when idle to restore the original conversation with that effort. This leaves bot/CLI defaults intact and stops the session background terminal tasks. Each model option displays load: native local TRAE CLI uses the catalog percentage, including values above 100%. Missing data, failed queries, and other CLIs show unknown load. This is a snapshot; reopen /models to refresh. Load does not affect model or effort validation."})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/modelpin <model> [effort]"})," / ",(0,t.jsx)(s.code,{children:"/modelpin --follow-bot"})]}),(0,t.jsxs)(s.td,{children:["Pin the current topic model and optional effort, or remove its pin. Requires command operator permission; never creates a session. Pins participate in launch settings across resume, restart and Codex ",(0,t.jsx)(s.code,{children:"/clear"}),"; dispatch/trigger overrides retain priority and the UI reports their actual launch settings. Setting while idle restarts the CLI; busy sessions apply the saved setting at the next launch. Clearing restores the existing group-snapshot → bot-default resolution order. Omitting effort retains an existing pin effort only for the same model; later session effort choices update a matching pin. Clearing an unpinned topic has no side effects. Dashboard supports single-session and atomic per-bot clearing including closed sessions; busy refusals list blocking sessions and reasons, with a later retry and no partial commit."]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/tag [status|resend|clear]"})}),(0,t.jsxs)(s.td,{children:["Show the current read-only attribution tag. ",(0,t.jsx)(s.code,{children:"resend"})," uses the stored option snapshot to post a replacement with a fresh nonce after the 14-day edit window or withdrawal; ",(0,t.jsx)(s.code,{children:"clear"})," removes the tag. Existing sessions only; never creates a session."]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/lane status"})}),(0,t.jsxs)(s.td,{children:["Inspect your isolated principal lane, including its branch, worktree, dirty state, and unpushed commit count (available once the ",(0,t.jsx)(s.a,{href:"/en/global-settings.html#xpi",children:"XPI experimental switch"})," is on)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/lane close"})}),(0,t.jsx)(s.td,{children:"Safely close your isolated principal lane: refuses while work is running/queued or files are uncommitted, pushes unpublished commits before cleanup, and never auto-merges or deletes the branch"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/retry"})}),(0,t.jsx)(s.td,{children:"Retry the most recent failed or interrupted turn (10s cooldown)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/rewind [n|n confirm]"})}),(0,t.jsxs)(s.td,{children:["Roll the session context back: no args lists recent checkpoints; ",(0,t.jsx)(s.code,{children:"n"})," previews and ",(0,t.jsx)(s.code,{children:"n confirm"})," truncates the context to before turn n. Claude Code only; the transcript is backed up first and the next message cold-starts from the rolled-back context"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/idlecompact [on|off|minutes]"})}),(0,t.jsxs)(s.td,{children:["Idle auto-compact for this session: once on, ",(0,t.jsx)(s.code,{children:"/compact"}),' is sent after the CLI idles for N minutes (default 55, 1–59), while the 1h prompt cache is still warm; skipped below 100k context tokens. Running background tasks (a CI watcher, say) do not hold it back: they keep running and still report in. While a question is waiting for an answer or an authorization is pending the session is not compacted, and the idle time starts over afterwards. In Claude Code sessions the cache is timed from the last actual request (a background-task wake or a scheduled fire counts), and a missed stretch is compacted later once a new request warms the cache again. No argument shows status; same setting as the live card\'s "⏲️ Idle auto-compact" button. Supported on Claude Code, Codex on the tmux/hc backend without RPC input, and the Qoder CLI (except remote-runner/adopted sessions). A bot or the whole machine can turn it on by default and tune its notices, see ',(0,t.jsx)(s.a,{href:"/en/global-settings.html#idle-auto-compact",children:(0,t.jsx)(s.code,{children:"idleAutoCompact"})})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/queue <text>"})}),(0,t.jsx)(s.td,{children:"Codex App live sessions: submit a separate turn after the active task, or start immediately when idle. Multiline plain text supported; rich text and attachments are not supported yet. Requires conversation permission (canTalk: operators and members authorized to talk in the session may use it; explicit restrictions such as grant command limits still apply). Missing/unready sessions and other CLIs are explicitly rejected. When per-user trigger-user credentials are enabled, the turn identity is refreshed before admission; later messages may overwrite the single credential slot, so a waiting turn may still see bytedcli/lark-cli turn-mismatch rejection and require retry."})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/stop"})}),(0,t.jsx)(s.td,{children:"Interrupt the current turn while keeping the session; same as the streaming card's Stop button"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/restart"})}),(0,t.jsx)(s.td,{children:"Restart the CLI process (preserving the session context)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/close"})}),(0,t.jsx)(s.td,{children:"Close the session and send a recoverable card (including the CLI's own resume command). A later message starts a new session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/resume [session id]"})}),(0,t.jsxs)(s.td,{children:["When this topic/chat has ",(0,t.jsx)(s.strong,{children:"no session"}),", resume a closed one: no argument resumes the latest one closed here; an id from elsewhere is copied here like ",(0,t.jsx)(s.code,{children:"/fork"})," (full context, original untouched; fork-capable CLIs only; closed Codex / TraeX sessions must be resumed where they were). ",(0,t.jsx)(s.strong,{children:"With a session"}),", it goes to the CLI's own ",(0,t.jsx)(s.code,{children:"/resume"})," unchanged. Anyone who can talk to the bot may use it; cross-location copies are keyed by the session id (visible only in the original chat, not guessable), the same trust level as ",(0,t.jsx)(s.code,{children:"/fork"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/dismiss"})}),(0,t.jsxs)(s.td,{children:["After confirming on a card, closes all of this machine's bot sessions in the group, then disbands the whole group. In a dedicated session group: top level only, by the creator with operator permission. In an ordinary or topic group: needs operator permission, and the bot must own the group as its only bot; otherwise it replies that it has no permission and closes nothing. Code and worktrees are kept; not supported in DMs or adopted sessions. To keep the chat, use ",(0,t.jsx)(s.code,{children:"/close"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/cleanup-wt <ID>"})}),(0,t.jsx)(s.td,{children:"Retry a persisted worktree cleanup after a final removal failure; revalidates authorization, active sessions, worktree identity, and safety state before deleting"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/fork <task>"})}),(0,t.jsxs)(s.td,{children:["Copy the current session's context into an independent topic in the same chat. If the source is busy, the request waits until it is idle. Send a new command if BotMux restarts while a fork is queued. Works in DMs, topic groups, and session topics in regular groups. In a dedicated Antigravity session group, the top-level command message is the topic root for the queue notice, execution card, and result. ",(0,t.jsx)(s.a,{href:"#fork-session",children:"Supported sessions and examples"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/btw <question>"})," (Codex App)"]}),(0,t.jsx)(s.td,{children:"Ask a short text question using the context of a running local Codex App session. Anyone who can chat with the bot there can use it, subject to the chat's command restrictions, content rules, and message quota. Codex answers in a temporary branch while the main task can keep running. The answer is posted under the command message. After a Botmux upgrade, a session still attached to an old runner needs a session restart to enable this command."})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/btw <question>"})," (Antigravity)"]}),(0,t.jsx)(s.td,{children:"Ask a side question in a local interactive session and receive the answer in a thread under the command. It uses the current session context while the main task can keep running. The side question and answer have their own transcript."})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/forklist"})}),(0,t.jsx)(s.td,{children:"Re-post the current session's forked-task panel with live/closed status and links to the child topics"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/rename <title>"})}),(0,t.jsxs)(s.td,{children:["Rename this Botmux session and sync the running Codex/Claude native session name; with ",(0,t.jsx)(s.code,{children:"bareRenamePassthrough"})," on, a bare ",(0,t.jsx)(s.code,{children:"/rename"})," in a Claude Code session lets Claude name it"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/fork --create <new group name>"})}),(0,t.jsxs)(s.td,{children:["Run this in the source session to copy its context into a new group. You can keep using the source session. ",(0,t.jsx)(s.a,{href:"#fork-session",children:"Supported sessions and examples"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/card"})}),(0,t.jsxs)(s.td,{children:["Manually summon the current session's streaming card (can summon and restore live refresh even when streaming is off; in private-card mode, sends a static snapshot visible only to authorized users instead). ",(0,t.jsx)(s.code,{children:"/card off"})," and ",(0,t.jsx)(s.code,{children:"/card on"})," toggle streaming cards for this chat; ",(0,t.jsx)(s.code,{children:"/card pin off"}),", ",(0,t.jsx)(s.code,{children:"/card pin on"}),", and ",(0,t.jsx)(s.code,{children:"/card pin status"})," control the per-chat streaming-card Pin override. ",(0,t.jsx)(s.code,{children:"allowedUsers"})," only (the switch affects the whole chat — Lark has no per-person card view)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/cot"})}),(0,t.jsxs)(s.td,{children:["CoT switch: ",(0,t.jsx)(s.code,{children:"/cot off"})," mutes this chat's thinking and tool activity, ",(0,t.jsx)(s.code,{children:"/cot on"})," restores it, ",(0,t.jsx)(s.code,{children:"/cot show"})," reveals the current turn once while the switch is off, ",(0,t.jsx)(s.code,{children:"/cot status"})," reports the state (bot-level master switch ",(0,t.jsx)(s.code,{children:"cotEnabled"}),", on by default; supports claude-code / codex / traex). ",(0,t.jsx)(s.code,{children:"allowedUsers"})," only"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/mention-mode [always|topic|never|ambient|status]"})}),(0,t.jsxs)(s.td,{children:["The group mention policy: when the bot answers without an @. Querying needs talk access, changing needs operate rights; ",(0,t.jsx)(s.strong,{children:"regular groups and topic groups"})," (rejected in DMs and session groups). The four modes and the no-@ exceptions are explained in ",(0,t.jsx)(s.a,{href:"/en/mention-mode.html",children:"Mention Policy"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/assistant [status|claim|owner @someone]"})}),(0,t.jsxs)(s.td,{children:["Group ownership in personal-assistant mode (bot config ",(0,t.jsx)(s.code,{children:"assistantMode"}),"): no argument shows the group's assistant owner; ",(0,t.jsx)(s.code,{children:"claim"})," claims a group that has no owner (or whose owner left); ",(0,t.jsx)(s.code,{children:"owner @someone"})," lets a bot admin assign the owner. DMs need no claim. See ",(0,t.jsx)(s.a,{href:"/en/assistant-mode.html",children:"Personal Assistant Mode"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/term"})}),(0,t.jsx)(s.td,{children:"Get the operable (write-enabled) terminal link for this session, delivered privately to the owner (visible-to-you in-chat, falling back to DM in topic/p2p — never exposed in the group)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/quote"})}),(0,t.jsx)(s.td,{children:"Pop a picker of this chat's topics; choosing one reads that topic's transcript into the current session. This fills a gap in Feishu itself — its quote-reply UI can only reference a single message, never a whole topic. The bot replies with a short acknowledgement (how many messages, time span, subject) and waits for your next instruction"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/quote <instruction>"})}),(0,t.jsx)(s.td,{children:"Same, but runs your instruction as soon as you pick a topic, saving a round trip. The transcript is still injected explicitly labelled as material rather than instructions"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/sessions"})}),(0,t.jsx)(s.td,{children:"List this bot's active topic sessions in the current group and jump directly back to a topic (legacy sessions use a safe locate fallback)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/dashboard [module]"})}),(0,t.jsxs)(s.td,{children:["Open Dashboard control cards in Feishu. Modules: ",(0,t.jsx)(s.code,{children:"overview"})," (cross-bot overview, default), ",(0,t.jsx)(s.code,{children:"sessions"}),", ",(0,t.jsx)(s.code,{children:"groups"}),", ",(0,t.jsx)(s.code,{children:"schedules"}),", ",(0,t.jsx)(s.code,{children:"settings"})," (global settings), ",(0,t.jsx)(s.code,{children:"link"})," (admin home link, same as ",(0,t.jsx)(s.code,{children:"/dash"}),"), ",(0,t.jsx)(s.code,{children:"help"}),". Except for ",(0,t.jsx)(s.code,{children:"link"}),", cards are sent to you by DM; the topic only gets a short confirmation. ",(0,t.jsx)(s.code,{children:"allowedUsers"})," only. For the multi-session web view, see ",(0,t.jsx)(s.a,{href:"/en/workbench.html",children:"Agent Workbench"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/dash"})}),(0,t.jsxs)(s.td,{children:["Alias of ",(0,t.jsx)(s.code,{children:"/dashboard link"}),": privately returns the current dashboard admin home URL (for direct local access it looks like ",(0,t.jsx)(s.code,{children:"http://<host>:<port>/?t=<token>#/"}),"; with remote access or a reverse proxy configured, the matching address is used instead; requester-only ephemeral card in plain groups, DM in topic groups/topic replies/p2p; allowedUsers only; ",(0,t.jsx)(s.code,{children:"/dash"})," and ",(0,t.jsx)(s.code,{children:"/dashboard link"})," work in groups without an @; no session or worktree is created; re-run after a token rotation to get the fresh link)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/dashboard trae-login [status|cancel]"})}),(0,t.jsxs)(s.td,{children:["Admin-only native TRAE enterprise login via DM on Linux hosts with flock/setpriv. After authorization, send ",(0,t.jsx)(s.code,{children:"/dashboard trae-login complete <requestID> <fullCallbackURL>"})," only in this bot's DM, then check status. No model or active session is required; expires after 10 minutes and does not log out first. Remote, wrapper, Forge, sandbox and device-isolated environments are unsupported. Sessions sharing TRAE_HOME use the same login."]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@bot /project enable|status|roles|disable"})}),(0,t.jsx)(s.td,{children:"Enable, inspect, configure agent roles, or leave project-group mode in the current ordinary group (owner/allowedUsers only; does not consume a session slot)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@bot /context-sharing on|on-demand|strict|off|status"})}),(0,t.jsx)(s.td,{children:"Enable, select lookup policy, disable, or inspect this group's missed-message hint and history lookup (off by default; owner/allowedUsers only; no extra model turn). While on/strict the status appears in reply footers and the live status card; off hides it"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/insight"})}),(0,t.jsx)(s.td,{children:'owner-only: instantly posts a "session insight summary" card for the current session (aggregate metrics + rule suggestions; action-span detail / per-turn reconciliation / conversation replay live on the Dashboard "Insights" page)'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/vc prepare <meeting link or number> [--qa auto|off]"})}),(0,t.jsxs)(s.td,{children:["Use the current regular group as a meeting-prep chat and reuse the same Agent session during the meeting; ",(0,t.jsx)(s.code,{children:"--qa"})," controls in-meeting auto Q&A (default ",(0,t.jsx)(s.code,{children:"auto"}),"). Send it from a regular group's chat-scope session; topic sessions are not supported. All ",(0,t.jsx)(s.code,{children:"/vc"})," subcommands are bot-owner only"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/vc status [meeting number]"})}),(0,t.jsx)(s.td,{children:"View meeting-prep records; with a meeting number, show only that meeting"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/vc off [meeting number|all]"})}),(0,t.jsxs)(s.td,{children:["Remove bindings: no argument removes the current group's, a meeting number removes that meeting's, ",(0,t.jsx)(s.code,{children:"all"})," removes every binding"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/introduce"})}),(0,t.jsxs)(s.td,{children:["Register the bots in this chat with each other by ",(0,t.jsx)(s.code,{children:"open_id"}),", so they can @-mention one another precisely when collaborating"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@bot /summary"})}),(0,t.jsxs)(s.td,{children:["Read the current topic (or the configured regular-group history range) and generate a summary (default: latest 50 messages / 24 hours). If the bot has ",(0,t.jsx)(s.code,{children:"summaryMemory"})," enabled, the summary is appended to the configured memory file (",(0,t.jsx)(s.code,{children:"summaryMemoryPath"}),", defaults to ",(0,t.jsx)(s.code,{children:"summary.md"}),"), and text following ",(0,t.jsx)(s.code,{children:"/summary"}),' acts as a hard "summarize only from this message" boundary; when memory is off, trailing text is only a focus hint for this summary']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"[title] /t [/repo <repo> | /repo wt <repo> [branch]] [/model <model>] [/effort <level>] [<first task>]"})," (alias ",(0,t.jsx)(s.code,{children:"/topic"}),")"]}),(0,t.jsxs)(s.td,{children:["Force a new topic inside a regular group, declaring the title, repository (or a fresh worktree on it), model, reasoning effort and first task in one message. Newlines are equivalent to spaces; the title goes ",(0,t.jsx)(s.strong,{children:"before"})," ",(0,t.jsx)(s.code,{children:"/t"})," (Lark shows the raw message in its topic list and a bot cannot rewrite it); quote paths containing spaces; one bad field voids the whole header and replies with a usage error. A bare ",(0,t.jsx)(s.code,{children:"/t"})," opens topic setup"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/th [<first task>]"}),", ",(0,t.jsx)(s.code,{children:"/tw [<first task>]"})," (same as ",(0,t.jsx)(s.code,{children:"/t here …"})," / ",(0,t.jsx)(s.code,{children:"/t worktree …"}),")"]}),(0,t.jsxs)(s.td,{children:["Lifecycle variants: ",(0,t.jsx)(s.code,{children:"/th"})," opens the topic in the ",(0,t.jsx)(s.strong,{children:"current group session working directory"}),"; ",(0,t.jsx)(s.code,{children:"/tw"})," first creates a deterministically named, multi-bot-shareable worktree from that directory. They combine with a title, ",(0,t.jsx)(s.code,{children:"/model"})," and ",(0,t.jsx)(s.code,{children:"/effort"}),", but ",(0,t.jsxs)(s.strong,{children:["not with ",(0,t.jsx)(s.code,{children:"/repo"})]}),' (one says "use the current directory", the other names a repo, so the header is rejected). The first task can also be a skill or slash command (',(0,t.jsx)(s.code,{children:"/th /goal …"}),", ",(0,t.jsx)(s.code,{children:"/th /status"}),", …): it is handled exactly as after ",(0,t.jsx)(s.code,{children:"/t"}),", only in the current group session directory; ",(0,t.jsx)(s.code,{children:"/tw"})," cannot be followed directly by a daemon command such as ",(0,t.jsx)(s.code,{children:"/status"}),", ",(0,t.jsx)(s.code,{children:"/cd"}),", ",(0,t.jsx)(s.code,{children:"/close"})," or ",(0,t.jsx)(s.code,{children:"/help"})," (the worktree does not exist yet, so it replies with a hint). With a title, ",(0,t.jsx)(s.code,{children:"/model"})," or ",(0,t.jsx)(s.code,{children:"/effort"})," in the header, a following ",(0,t.jsx)(s.code,{children:"/xxx"})," is still checked as a header directive, same as with ",(0,t.jsx)(s.code,{children:"/t"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/issue"})}),(0,t.jsxs)(s.td,{children:["Open the Issue Board card and claim a botmux platform task in place: pick a repo and botmux creates a group, adds you, binds the platform task and starts the agent. Requires this machine to be bound to the platform, and the invoker to be in the bot's ",(0,t.jsx)(s.code,{children:"allowedUsers"}),"; only the invoker can operate the card"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/issue status"})}),(0,t.jsxs)(s.td,{children:["Run inside the task group to see which platform task it is bound to and where things stand: platform status / claimant / local binding / whether any status write-back is still stuck in the outbox. Read-only, also limited to the bot's ",(0,t.jsx)(s.code,{children:"allowedUsers"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/issue done"})}),(0,t.jsxs)(s.td,{children:["Run inside the task group to ",(0,t.jsx)(s.strong,{children:"accept the work"}),' and move the task to its terminal state on the platform. An agent can only deliver up to "in review"; marking it done is a human decision. Once done, the platform clears the claim and the task can no longer be released. Also limited to the bot\'s ',(0,t.jsx)(s.code,{children:"allowedUsers"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/issue release"})}),(0,t.jsxs)(s.td,{children:["Run inside the group created when the task was claimed: hands the task back to the platform's todo pool so someone else can take it. The group and session are ",(0,t.jsx)(s.strong,{children:"not"})," disbanded — the conversation is kept. Also limited to the bot's ",(0,t.jsx)(s.code,{children:"allowedUsers"})]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/sessions"})," card preview:"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/sessions-command-card.png",alt:"Current-group active topic sessions card"})}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.a,{href:"/en/session-model.html",children:"Session & Topic Model"})," for the repository-picker and pinned-directory branches of bare ",(0,t.jsx)(s.code,{children:"/t"}),"."]}),`
`,(0,t.jsx)(s.p,{children:"The header directives:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/repo <path|project name>"})," — pin the repository directly, skipping the picker card. Note it takes ",(0,t.jsx)(s.strong,{children:"exactly one token"}),": quote a path containing spaces, as in ",(0,t.jsx)(s.code,{children:'/repo "~/Code/my project"'}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/repo"})," (no argument) — start right away in the default working directory, the same as the picker card's start-directly button."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/repo wt <path|project name> [branch]"})," — create a fresh worktree on that repository (off the remote default branch) and start the session inside it. The branch may be omitted (auto-named from the title / first task); when given, it is ",(0,t.jsx)(s.strong,{children:"only taken from the next word on the same line as the repo that looks like a branch name"})," (",(0,t.jsx)(s.code,{children:"ci/temp_split"})," and the like), so a Chinese first task is never swallowed, but start a latin first task on a new line. An invalid branch name or an existing target directory is rejected before the topic is opened; if git itself fails, the topic exists and the session waits in repo selection. Resending while creation is still running is told to wait; after failure, send ",(0,t.jsx)(s.code,{children:"/repo <path|project name>"})," or ",(0,t.jsx)(s.code,{children:"/repo wt <repo> [branch]"})," in the topic — the earlier message stays queued."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/model <model>"})," — the model to launch with this time. Only available on CLIs that can actually carry a model in their launch arguments; the rest reject it rather than ignoring it silently."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/effort <level>"})," — reasoning effort (",(0,t.jsx)(s.code,{children:"low"}),"/",(0,t.jsx)(s.code,{children:"medium"}),"/",(0,t.jsx)(s.code,{children:"high"}),"/",(0,t.jsx)(s.code,{children:"xhigh"}),"/",(0,t.jsx)(s.code,{children:"max"}),"/",(0,t.jsx)(s.code,{children:"ultra"}),"), validated against the model this launch will actually use."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"The whole message can be written on one line or split across lines — the result is identical:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsx)(s.code,{children:(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"botmux ops /t /repo botmux /model sonnet check the restart records in the daemon log"})})})})}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"botmux ops"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"/t"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"/repo botmux"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"/model sonnet"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"check the restart records in the daemon log"})})]})})}),`
`,(0,t.jsxs)(s.p,{children:["With no first task (e.g. ",(0,t.jsx)(s.code,{children:"/t /repo botmux"}),"), the CLI boots idle and waits for your next message instead of answering an empty turn."]}),`
`,(0,t.jsx)(s.p,{children:"A few boundaries:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["A header only takes effect on the ",(0,t.jsx)(s.strong,{children:"first message of a new topic"}),". To change repository/model/reasoning effort inside a running topic, send ",(0,t.jsx)(s.code,{children:"/repo"}),", ",(0,t.jsx)(s.code,{children:"/model"})," or ",(0,t.jsx)(s.code,{children:"/effort"})," on their own; use ",(0,t.jsx)(s.code,{children:"/rename"})," to change the title."]}),`
`,(0,t.jsxs)(s.li,{children:["The header's ",(0,t.jsx)(s.code,{children:"/repo wt"})," does not accept the numeric form (numbers only mean something on the picker card); the in-session ",(0,t.jsx)(s.code,{children:"/repo wt <N|project name> [branch]"})," still does."]}),`
`,(0,t.jsxs)(s.li,{children:["A standalone mid-session ",(0,t.jsx)(s.code,{children:"/repo"})," still takes the rest of the line, unlike the single-token rule inside the header."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Codex capacity recovery is ",(0,t.jsx)(s.strong,{children:"off by default"}),". Administrators can enable it with ",(0,t.jsx)(s.code,{children:"/botconfig set codexCapacityRecovery on"})," and disable it with ",(0,t.jsx)(s.code,{children:"/botconfig set codexCapacityRecovery off"}),". When enabled, managed Codex and Codex App Lark sessions automatically continue explicit model-capacity failures (",(0,t.jsx)(s.code,{children:"server_overloaded"}),") after 15 seconds and, if needed, another 45 seconds. Each continuation appends a recovery input to the native session (at most two per task); these inputs may remain in model context, and disabling recovery does not delete history. An opted-out pending recovery is saved as cancelled with one notice, so re-enabling recovery or restarting does not revive that old task. Detection is not specific to modelhub and does not guarantee a quick recovery. Continuations resume existing progress instead of replaying the original task. New input, ",(0,t.jsx)(s.code,{children:"/stop"}),", or closing the session cancels the previous recovery. After a process restart, pending or unconfirmed recovery stops and requires manual continuation. Already running work can still deliver a successful result, but a late capacity failure will not trigger another automatic continuation, avoiding replay of a cancellation that could not be saved. After two unsuccessful continuations, the failure card offers a manual retry. Generic 503 and stream errors (governed separately by ",(0,t.jsx)(s.code,{children:"codexTransientRecovery"})," below), authentication and rate-limit errors retain their existing behavior, as do adopted, HTTP and meeting-receiver sessions."]}),`
`,(0,t.jsxs)(s.p,{children:["Codex gateway transient-failure recovery is also ",(0,t.jsx)(s.strong,{children:"off by default"})," and independent of capacity recovery: ",(0,t.jsx)(s.code,{children:"/botconfig set codexTransientRecovery on"})," enables it and ",(0,t.jsx)(s.code,{children:"off"})," disables it, without restarting the session: turning it on applies from the next user message, and turning it off stops a pending wait at its due time with one notice. When enabled, Codex and Codex App Lark sessions that hit a model-gateway/upstream 5xx (such as ",(0,t.jsx)(s.code,{children:"503 Service Unavailable"}),") or a dropped connection automatically continue after 15, 30, 60, 120 and 240 seconds — at most five times. No failure card is shown while continuations are pending; any successful continuation ends recovery silently, and only after five unsuccessful continuations is a single failure card posted. Continuation, cancellation and restart behavior match capacity recovery; at most five recovery inputs are appended per task. With both switches on, capacity errors also use this five-step ladder."]}),`
`,(0,t.jsxs)(s.p,{children:["Bot-sent messages received by an automatic listener have a separate ",(0,t.jsx)(s.code,{children:"codexListenerTransientRecovery"})," switch, ",(0,t.jsx)(s.strong,{children:"off by default"}),", which administrators can change immediately with ",(0,t.jsx)(s.code,{children:"/botconfig set codexListenerTransientRecovery on|off"}),". It adds the transient-failure recovery above only to those listener turns on Codex CLI, including a native failed terminal that carries only ",(0,t.jsx)(s.code,{children:"internal_server_error"})," and no HTTP status. Each continuation stays bound to the original message's app, chat, listener configuration revision and sender-bot identity; changing the listener configuration revokes the old turn's recovery. Ordinary inputs, Codex App and scheduled tasks gain no recovery from this switch. Authentication, invalid-request, rate-limit and exhausted-quota errors still fail immediately."]}),`
`,(0,t.jsxs)(s.h3,{id:"fork-session",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fork-session",children:"#"}),"Fork the current session from Lark"]}),`
`,(0,t.jsxs)(s.p,{children:["In the source topic, send ",(0,t.jsx)(s.code,{children:"/fork List regression cases from our discussion"}),". The new topic inherits the conversation and runs “List regression cases from our discussion” as its first task. You can continue working in the original topic. To continue in a separate group, send ",(0,t.jsx)(s.code,{children:"/fork --create Regression testing"})," in the source session, then send the task in the new group."]}),`
`,(0,t.jsxs)(s.p,{children:["Both forms support the Claude family (Claude Code, Seed, Relay), Grok, Codex / TraeX in terminal mode, Antigravity in local terminal mode, and Codex sessions connected to a shared App Server. For a shared App Server source, the fork is created on the server from the source thread's last finished turn; if that thread is running a turn on the server (for example from Codex Desktop or another client), ",(0,t.jsx)(s.code,{children:"/fork"})," replies that the source is busy and asks you to resend after the turn finishes, and the attempt is not queued. Local Codex App sessions, Codex / TraeX in Hybrid RPC mode, and other pure-remote backends do not support forking; threads imported from an external Codex App with ",(0,t.jsx)(s.code,{children:"/adopt"})," stay outside the fork boundary."]}),`
`,(0,t.jsxs)(s.p,{children:["BotMux added native Antigravity forking in ",(0,t.jsx)(s.strong,{children:"v3.57.0"}),". Use the local agy terminal transport. Antigravity forking is unavailable with ACP, a remote backend, or the ",(0,t.jsx)(s.code,{children:"scratch"})," sandbox. Inside the agy terminal, plain ",(0,t.jsx)(s.code,{children:"/fork"})," copies the current conversation, and its optional argument is a target project ID. To assign a task to the copy, send ",(0,t.jsx)(s.code,{children:"/fork <task>"})," in the Lark topic."]}),`
`,(0,t.jsxs)(s.h3,{id:"rename-cli",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rename-cli",children:"#"}),"Rename a session, pick a CLI for a new session (",(0,t.jsx)(s.code,{children:"/rename"}),", ",(0,t.jsx)(s.code,{children:"/cli"}),")"]}),`
`,(0,t.jsxs)(s.p,{children:["Both are available by default and need operate permission (admins / ",(0,t.jsx)(s.code,{children:"allowedUsers"}),", or opened up through ",(0,t.jsx)(s.code,{children:"canTalkDaemonCommands"}),")."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"/rename <title>"})}),": send it in an existing session to rename the Botmux session (the Dashboard and the ",(0,t.jsx)(s.code,{children:"/sessions"})," list follow); a running Codex / Claude Code session also gets its native session name updated. The Lark group and topic names don't change."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"/rename"})," (no title)"]}),': by default you get the usage reply. Turn on "Let the CLI name the session on a bare /rename" under Dashboard → Bot config → Slash commands (',(0,t.jsx)(s.code,{children:"bareRenamePassthrough"})," in ",(0,t.jsx)(s.code,{children:"bots.json"}),", or ",(0,t.jsx)(s.code,{children:"/botconfig set bareRenamePassthrough on"}),"), and in a Claude Code session (adopted sessions included) the bare ",(0,t.jsx)(s.code,{children:"/rename"})," goes to Claude as is, and Claude names the session from the conversation. Only Claude's own session name changes; the Botmux session title stays. If Claude Code isn't running you get a note that it can't name the session; other CLIs still get the usage reply."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"/cli <cliId>"})}),": picks the CLI only for a session ",(0,t.jsx)(s.strong,{children:"whose CLI hasn't started yet"})," — for example, send ",(0,t.jsx)(s.code,{children:"/cli codex"})," as the first message of a new topic, then send the task, and that session runs on Codex while the bot's default CLI stays the same. For ",(0,t.jsx)(s.code,{children:"cliId"})," values see ",(0,t.jsx)(s.a,{href:"/en/adapters.html#supported-clis--agents",children:"Supported CLIs"}),". Program names and short aliases work too, in any case: ",(0,t.jsx)(s.code,{children:"/cli cc"})," or ",(0,t.jsx)(s.code,{children:"/cli claude"})," picks Claude Code, ",(0,t.jsx)(s.code,{children:"/cli omp"})," Oh My Pi, ",(0,t.jsx)(s.code,{children:"/cli agy"})," Antigravity. A full ",(0,t.jsx)(s.code,{children:"cliId"})," always wins, so ",(0,t.jsx)(s.code,{children:"/cli codex"})," picks Codex rather than Codex App, which also runs ",(0,t.jsx)(s.code,{children:"codex"}),". When an alias names several CLIs (",(0,t.jsx)(s.code,{children:"trae"})," is both TRAE CLI generations) nothing is picked and the reply lists the candidates to send instead. A bare ",(0,t.jsx)(s.code,{children:"/cli"})," lists every CLI you can pick and its aliases. It is refused when the session already has history or a running CLI, for adopted sessions, for queued sessions, when the bot sets ",(0,t.jsx)(s.code,{children:"env"}),", when it uses the Riff backend, when you pick ",(0,t.jsx)(s.code,{children:"riff"}),", or when the chosen CLI doesn't work with the bot's zero prompt injection (",(0,t.jsx)(s.code,{children:'promptInjection: "none"'}),") or ",(0,t.jsx)(s.code,{children:"codexRpcInput"}),". ",(0,t.jsx)(s.code,{children:"/cli"})," is not listed in ",(0,t.jsx)(s.code,{children:"/help"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"group-manager-agent-tool",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#group-manager-agent-tool",children:"#"}),"Group manager (Agent tool)"]}),`
`,(0,t.jsxs)(s.p,{children:["In a regular group, mention the target bot and ask it to run ",(0,t.jsx)(s.code,{children:"botmux manager set"}),", ",(0,t.jsx)(s.code,{children:"botmux manager clear"}),", or ",(0,t.jsx)(s.code,{children:"botmux manager status"}),". The built-in ",(0,t.jsx)(s.code,{children:"botmux-chat-manager"})," skill calls session-scoped IPC; this is not a daemon ",(0,t.jsx)(s.code,{children:"/manager"})," slash command."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Off by default, enabled per bot"}),': turn on "Group manager (default responder)" under Dashboard, bot configuration, session & mention policy (or ',(0,t.jsx)(s.code,{children:"/botconfig set chatManagerEnabled on"}),"). Only then does the bot expose the in-session tool and allow ",(0,t.jsx)(s.code,{children:"set"}),". Turning it off stops un-@ answering and blocks ",(0,t.jsx)(s.code,{children:"set"}),", but it never changes the group name or description; ",(0,t.jsx)(s.code,{children:"clear"})," and ",(0,t.jsx)(s.code,{children:"status"})," stay available and the saved manager record is kept (re-enabling restores it)."]}),`
`,(0,t.jsx)(s.p,{children:"Mutations require the current human sender to explicitly authorize the action and belong to the target bot's administrator allowlist. A session owner, bot, scheduled task or stale turn is not a substitute. Only the current regular group is supported, excluding automatically managed session groups."}),`
`,(0,t.jsx)(s.p,{children:"Managers answer talk-authorized top-level messages without a mention, yielding when another member is addressed (@all is not a handoff). The bot name is appended to the group title; clearing preserves manual renames. Existing ambient, never and reply-mode settings remain independent. Manager ownership is a group-level handoff, not a new mention mode or a guarantee that no other bot replies."}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Whether manager-answered messages open a topic"}),": off by default, so a top-level message the manager answers without an @ still gets a flat reply. In a regular group whose reply mode is ",(0,t.jsx)(s.code,{children:"shared"}),', turn on "Open a topic for group-manager messages" in the same Dashboard section (or ',(0,t.jsx)(s.code,{children:"/botconfig set chatManagerSharedTopic on"}),') to put the reply in a topic under that message, the same as a top-level message that @-mentions the bot. It is still the one group session; Group manager must be on; other reply modes are unaffected. Whether follow-ups inside that topic need an @ still follows the group @ policy: with the default "Require @" they do, while "No @ inside topics", "No @ anywhere" or "No @, yield" allow mention-free follow-ups.']}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/chat-manager-shared-topic-dashboard.png",alt:"The Dashboard switch for opening a topic for group-manager messages"})}),`
`,(0,t.jsx)(s.p,{children:"Clear the old manager before setting the new one. Each manager-specific mention-free decision verifies the remote description marker with no stale fallback and requires local administrator opt-in. Description overflow is rejected without truncating human text."}),`
`,(0,t.jsxs)(s.p,{children:["Lark has no cross-host conditional writes: concurrent claims are not strongly consistent. After network failures or ",(0,t.jsx)(s.code,{children:"chat_update_unconfirmed"}),", inspect status before retrying. Local records are stored under ",(0,t.jsx)(s.code,{children:"chat-managers/"})," in the data directory with mode 0600; include them in backups."]}),`
`,(0,t.jsxs)(s.h2,{id:"-reply-mode-reply-mode",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-reply-mode-reply-mode",children:"#"}),"💬 Reply Mode (",(0,t.jsx)(s.code,{children:"/reply-mode"}),")"]}),`
`,(0,t.jsxs)(s.p,{children:["Controls how the bot opens a session when @mentioned. No argument (or ",(0,t.jsx)(s.code,{children:"status"}),") shows the current mode; changing it needs ",(0,t.jsx)(s.code,{children:"canOperate"}),", viewing needs ",(0,t.jsx)(s.code,{children:"canTalk"}),". In group chats you must @ the target bot (in multi-bot groups, @ the specific bot). Only regular groups and 1:1 DMs are supported; topic groups need no setting (they're already topics) and the command is rejected there."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"DM (1:1)"})," — the mode applies to ",(0,t.jsx)(s.strong,{children:"all of this bot's DMs"})," (bot-level global config, not per-chat), but different users' DMs with the bot still keep isolated sessions. The modes are ",(0,t.jsx)(s.code,{children:"chat"})," / ",(0,t.jsx)(s.code,{children:"topic"})," / ",(0,t.jsx)(s.code,{children:"group"})," (",(0,t.jsx)(s.code,{children:"new-topic"})," is a compat alias of ",(0,t.jsx)(s.code,{children:"topic"}),"):"]}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/reply-mode"})," ",(0,t.jsx)(s.code,{children:"/reply-mode status"})]}),(0,t.jsx)(s.td,{children:"Show the current DM session mode"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode chat"})}),(0,t.jsxs)(s.td,{children:["Each 1:1 DM is one flat continuous session — all messages in that DM share one session (",(0,t.jsx)(s.strong,{children:"default"}),")"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/reply-mode topic"})," ",(0,t.jsx)(s.code,{children:"/reply-mode new-topic"})]}),(0,t.jsxs)(s.td,{children:["Each ",(0,t.jsx)(s.strong,{children:"top-level"})," DM opens its own session/thread; replies inside an existing thread continue that thread's session"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode group"})}),(0,t.jsxs)(s.td,{children:["Each ",(0,t.jsx)(s.strong,{children:"top-level"}),' DM births a dedicated user+bot session group hosting the conversation (AI-generated name; after the session closes a new message starts a fresh one — use the close card\'s "Resume session" or ',(0,t.jsx)(s.code,{children:"/resume"})," to continue; see ",(0,t.jsx)(s.code,{children:"p2pMode=group"}),")"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"shared"})," / ",(0,t.jsx)(s.code,{children:"chat-topic"})," rely on native group topics and are rejected in DMs."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Regular groups"})," — how top-level @mentions open sessions (per-chat override, higher priority than the dashboard default):"]}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/reply-mode"})," ",(0,t.jsx)(s.code,{children:"/reply-mode status"})]}),(0,t.jsx)(s.td,{children:"Show the current group reply mode and where it comes from (bot default / group override)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode inherit"})}),(0,t.jsxs)(s.td,{children:["Clear this group's override and follow the bot default again (aliases ",(0,t.jsx)(s.code,{children:"default"})," / ",(0,t.jsx)(s.code,{children:"reset"})," / ",(0,t.jsx)(s.code,{children:"clear"}),")"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode chat"})}),(0,t.jsx)(s.td,{children:"One continuous group session (all top-level @mentions share it)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode chat-topic"})}),(0,t.jsx)(s.td,{children:"Flat at top level, native topics each get their own session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode new-topic"})}),(0,t.jsx)(s.td,{children:"Each @mention opens a new topic and its own session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/reply-mode topic"})," ",(0,t.jsx)(s.code,{children:"/reply-mode shared"})]}),(0,t.jsxs)(s.td,{children:["Topic UI but a shared session (",(0,t.jsx)(s.code,{children:"topic"})," is a compat alias of ",(0,t.jsx)(s.code,{children:"shared"}),")"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:['The group-level setting overrides the dashboard "Bot Config → Regular Group Mode" default. An explicit setting is kept as an override even when it equals the current default (later default changes do not affect this group); use ',(0,t.jsx)(s.code,{children:"/reply-mode inherit"}),' to follow the default again. You can also pick it per bot in the dashboard under "Groups → Manage". Setting a new mode requires confirming the chat is a regular group; status and clearing are not gated.']}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/substitute [status|on|off]"})," — show or toggle ",(0,t.jsx)(s.strong,{children:"substitute mode"})," for the current group (owner-only to change)."]}),`
`,(0,t.jsxs)(s.h2,{id:"-mention-policy-mention-mode-regular-and-topic-groups",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-mention-policy-mention-mode-regular-and-topic-groups",children:"#"}),"📢 Mention Policy (",(0,t.jsx)(s.code,{children:"/mention-mode"}),", regular and topic groups)"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/mention-mode always|topic|never|ambient"})," switches this chat's policy; ",(0,t.jsx)(s.code,{children:"/mention-mode status"})," (or no argument) reports it. Regular groups and topic groups are supported; DMs never need @, and ",(0,t.jsx)(s.code,{children:"/group"})," session groups reject the command. Querying needs only talk access; changing needs operate rights (",(0,t.jsx)(s.code,{children:"allowedUsers"}),")."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"always"}),": @ required to get an answer (default); ",(0,t.jsx)(s.code,{children:"topic"}),": replies inside the bot's own topics skip @; ",(0,t.jsx)(s.code,{children:"never"}),": no @ required anywhere in the group; ",(0,t.jsx)(s.code,{children:"ambient"}),": no @ required, but the bot yields when a message explicitly @-mentions someone else."]}),`
`,(0,t.jsxs)(s.li,{children:["Skipping @ never skips the permission gate, and a set of no-@ exceptions still applies (in-topic replies, substitute triggers, the message listener, and more) — see ",(0,t.jsx)(s.a,{href:"/en/mention-mode.html",children:"Mention Policy"})," for the full semantics."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"-chat-tabs",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-chat-tabs",children:"#"}),"📑 Chat Tabs"]}),`





























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/tabs"})," / ",(0,t.jsx)(s.code,{children:"/tab"})," / ",(0,t.jsx)(s.code,{children:"/tabs list"})]}),(0,t.jsxs)(s.td,{children:["List every tab in the current chat and its Tab ID (",(0,t.jsx)(s.code,{children:"/tab"})," is a compatibility alias)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/tabs add <url> [name]"})}),(0,t.jsx)(s.td,{children:"Add a URL tab (owner or authorized operator required)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/tabs rename <tab_id> <name>"})}),(0,t.jsx)(s.td,{children:"Rename an editable URL or document tab"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/tabs delete <tab_id>"})}),(0,t.jsx)(s.td,{children:"Delete an editable URL or document tab"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/tabs sort <tab_id> ..."})}),(0,t.jsxs)(s.td,{children:["Reorder tabs; the command must include every Tab ID returned by ",(0,t.jsx)(s.code,{children:"/tabs"})]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Built-in Lark tabs are read-only through OpenAPI, though they must still be included when sorting. If the chat only allows its owner and administrators to manage tabs, the bot also needs that chat-level privilege."}),`
`,(0,t.jsx)(s.p,{children:"AI agents and background scripts should use the CLI instead of sending a slash command into the chat:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" tabs"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://example.com/project/releases/2026"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --name"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Project release"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]})]})})}),`
`,(0,t.jsxs)(s.p,{children:["The CLI resolves the bot and chat from the current ",(0,t.jsx)(s.code,{children:"BOTMUX_SESSION_ID"}),". Use ",(0,t.jsx)(s.code,{children:"--session-id"})," outside the current process tree or ",(0,t.jsx)(s.code,{children:"--chat-id"})," to override the destination. ",(0,t.jsx)(s.code,{children:"add"})," is idempotent by URL: an existing page tab is reused and renamed when needed. This works for merge requests, project boards, release pages, and other automation scenarios. Background callers can also use ",(0,t.jsx)(s.code,{children:"botmux tabs list|update|remove|sort"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"change-reasoning-effort-in-a-codex-app-session",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#change-reasoning-effort-in-a-codex-app-session",children:"#"}),"Change Reasoning Effort in a Codex App Session"]}),`
`,(0,t.jsxs)(s.p,{children:["Send ",(0,t.jsx)(s.code,{children:"/effort low|medium|high|xhigh|max|ultra"})," in an existing Codex App session. Available levels are validated against the current model's advertised capabilities. The command saves settings for future turns without adding a model message or interrupting the task."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsxs)(s.strong,{children:["Updating the active turn requires explicitly enabling the experimental Codex ",(0,t.jsx)(s.code,{children:"step_model_switching"})," feature."]})," In the verified Codex 0.160 / 0.162.1 versions, it is UnderDevelopment and off by default; Botmux does not enable it automatically. To opt in, merge the following into the ",(0,t.jsx)(s.code,{children:"CODEX_HOME/config.toml"})," actually used by this session's app-server, then use it after the next app-server start (if ",(0,t.jsx)(s.code,{children:"[features]"})," already exists, add or update only this key):"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"toml",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"[features]"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"step_model_switching "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,t.jsxs)(s.p,{children:["With the feature disabled, commands sent during a task still save future-turn settings and explicitly report why the active turn was not updated. A completed or unavailable target turn produces a separate notice. Only an ",(0,t.jsx)(s.code,{children:"applied"})," response confirms that the server accepted the active-turn update; requests already issued keep their original parameters, and the turn may have no further inference steps."]}),`
`,(0,t.jsxs)(s.h2,{id:"change-reasoning-effort-in-a-codex-cli-session",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#change-reasoning-effort-in-a-codex-cli-session",children:"#"}),"Change reasoning effort in a Codex CLI session"]}),`
`,(0,t.jsxs)(s.p,{children:["Send ",(0,t.jsx)(s.code,{children:"/effort low|medium|high|xhigh|max|ultra"})," in an existing local Codex CLI session. Botmux drives the native ",(0,t.jsx)(s.code,{children:"/model"})," menu, keeps the current model, and selects the level for ",(0,t.jsx)(s.strong,{children:"this session only"}),". After native confirmation, it saves the session launch preference. The receipt explicitly says ",(0,t.jsx)(s.strong,{children:"next turn only; the running turn keeps its original effort"}),", even when ",(0,t.jsx)(s.code,{children:"step_model_switching"})," is enabled."]}),`
`,(0,t.jsxs)(s.p,{children:["This supports managed local PTY / tmux sessions with the native ",(0,t.jsx)(s.code,{children:"s session"})," menu action and ",(0,t.jsx)(s.code,{children:"thread_settings_applied"})," receipts (verified with Codex 0.162.1). RPC input, remote backends, wrappers, adopted sessions, sandbox and read isolation are excluded. Drafts, other menus, conflicting input and unrecognized screens are rejected without clearing the composer or restarting the task. You can still use ",(0,t.jsx)(s.code,{children:"/model"})," manually."]}),`
`,(0,t.jsxs)(s.p,{children:["For Claude Code and other CLIs, ",(0,t.jsx)(s.code,{children:"/effort"})," continues to follow the passthrough rules below."]}),`
`,(0,t.jsxs)(s.h2,{id:"change-permission-mode-in-a-qoder-cli-session",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#change-permission-mode-in-a-qoder-cli-session",children:"#"}),"Change permission mode in a Qoder CLI session"]}),`
`,(0,t.jsxs)(s.p,{children:["Send ",(0,t.jsx)(s.code,{children:"/mode"})," to inspect the active Qoder permission mode, or ",(0,t.jsx)(s.code,{children:"/mode <default|acceptEdits|auto|dontAsk|yolo>"})," (aliases: ",(0,t.jsx)(s.code,{children:"accept_edits"}),", ",(0,t.jsx)(s.code,{children:"dont_ask"}),", ",(0,t.jsx)(s.code,{children:"bypass_permissions"}),") in an existing Qoder CLI session to hot-switch the permission mode over ACP without restarting the CLI. When a turn is active or the ACP process is cold, the switch is queued and applied automatically after the turn / before the next turn. Switching to ",(0,t.jsx)(s.code,{children:"yolo"})," is blocked whenever ",(0,t.jsx)(s.code,{children:"disableCliBypass"})," is enabled for the bot or session."]}),`
`,(0,t.jsxs)(s.h2,{id:"-passthrough-to-the-underlying-cli",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-passthrough-to-the-underlying-cli",children:"#"}),"🔀 Passthrough to the Underlying CLI"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/compact"})," ",(0,t.jsx)(s.code,{children:"/model"})," ",(0,t.jsx)(s.code,{children:"/clear"})," ",(0,t.jsx)(s.code,{children:"/plugin"})," ",(0,t.jsx)(s.code,{children:"/usage"})," ",(0,t.jsx)(s.code,{children:"/new"})," ",(0,t.jsx)(s.code,{children:"/context"})," ",(0,t.jsx)(s.code,{children:"/cost"})," ",(0,t.jsx)(s.code,{children:"/mcp"})," ",(0,t.jsx)(s.code,{children:"/diff"})," ",(0,t.jsx)(s.code,{children:"/code-review"})," ",(0,t.jsx)(s.code,{children:"/security-review"})," ",(0,t.jsx)(s.code,{children:"/review"})," ",(0,t.jsx)(s.code,{children:"/btw"})," ",(0,t.jsx)(s.code,{children:"/effort"})," ",(0,t.jsx)(s.code,{children:"/fast"})," — delivered literally to the underlying CLI and handled by its built-in commands (except Codex CLI / App ",(0,t.jsx)(s.code,{children:"/effort"})," and Codex App ",(0,t.jsx)(s.code,{children:"/btw"}),", described above)."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Riff has no passthrough surface"}),": Riff has no local CLI, so the slash commands above are not delivered as keystrokes. They are wrapped as a single normal message that becomes ",(0,t.jsx)(s.strong,{children:"one remote task"}),", and the command text never reaches a slash parser. Sending ",(0,t.jsx)(s.code,{children:"/compact"}),", ",(0,t.jsx)(s.code,{children:"/model"}),", etc. (including entries from ",(0,t.jsx)(s.code,{children:"customPassthroughCommands"}),") in a Riff session therefore behaves like an ordinary chat message instead of being split into multiple remote tasks."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/fast"})," is Codex-specific: it toggles Codex's native service tier, and the streaming card shows a read-only ",(0,t.jsx)(s.code,{children:"⚡ <tier>"})," badge reflecting whatever tier Codex actually runs. On RPC-input sessions or the Mojo backend, ",(0,t.jsx)(s.code,{children:"/fast"})," still goes through the passthrough branch and is rejected fail-closed with a clear notice rather than silently applying. On the Riff backend it follows the paragraph above: ",(0,t.jsx)(s.code,{children:"/fast"})," is not a passthrough command and is wrapped as an ordinary message that becomes one remote task, so it does not switch the tier either."]}),`
`,(0,t.jsxs)(s.p,{children:["Some CLIs also declare adapter-default passthrough commands: Claude Code, Codex, Seed, Relay and TRAE CLI (",(0,t.jsx)(s.code,{children:"traex"}),") default-allow ",(0,t.jsx)(s.code,{children:"/goal"}),", so a new topic whose first message is ",(0,t.jsx)(s.code,{children:"/goal ..."})," will start/select the repository first and then send ",(0,t.jsx)(s.code,{children:"/goal ..."})," to the CLI literally. The subcommands and behavior of ",(0,t.jsx)(s.code,{children:"/goal"})," depend on the CLI version you run."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Antigravity interactive modal protection"}),": in Antigravity CLI (",(0,t.jsx)(s.code,{children:"agy"}),"), ",(0,t.jsx)(s.code,{children:"/usage"}),", ",(0,t.jsx)(s.code,{children:"/context"}),", ",(0,t.jsx)(s.code,{children:"/mcp"}),", and ",(0,t.jsx)(s.code,{children:"/diff"})," open full-screen interactive TUI modals that require ",(0,t.jsx)(s.code,{children:"Esc"})," to close and never return output to Lark, so the Antigravity adapter excludes them by default and replies with a notice instead (use ",(0,t.jsx)(s.code,{children:"/term"})," or ",(0,t.jsx)(s.code,{children:"/status"}),"). ",(0,t.jsx)(s.code,{children:"/model"}),", ",(0,t.jsx)(s.code,{children:"/effort"}),", and ",(0,t.jsx)(s.code,{children:"/plugin"})," also open selector modals when invoked bare, so bare invocations are blocked with a hint while parameterized calls (e.g. ",(0,t.jsx)(s.code,{children:"/model <model-name>"}),", ",(0,t.jsx)(s.code,{children:"/effort high"}),", ",(0,t.jsx)(s.code,{children:"/plugin list"}),") still pass through normally."]}),`
`,(0,t.jsxs)(s.p,{children:["To allow more commands through, configure ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:(0,t.jsx)(s.code,{children:"customPassthroughCommands"})})," for that bot (e.g. ",(0,t.jsx)(s.code,{children:'["/export"]'}),") to extend beyond the allowlist above as needed; to turn off specific default passthrough commands on a bot, configure ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:(0,t.jsx)(s.code,{children:"disabledPassthroughCommands"})})," (e.g. ",(0,t.jsx)(s.code,{children:'["/usage", "/diff"]'}),") so matching commands are blocked in Lark with a notice instead of reaching the CLI. When both list the same command, ",(0,t.jsxs)(s.strong,{children:[(0,t.jsx)(s.code,{children:"disabledPassthroughCommands"})," wins (deny-wins)"]}),". Entries that would shadow a botmux daemon command (such as ",(0,t.jsx)(s.code,{children:"/status"}),", ",(0,t.jsx)(s.code,{children:"/help"}),", ",(0,t.jsx)(s.code,{children:"/cd"}),") are automatically dropped in both lists — daemon commands always keep their own semantics and cannot be overridden or disabled via passthrough. You can also edit both lists in Dashboard → Bot Config → Slash commands → Extra passthrough commands / Disabled passthrough commands (or via ",(0,t.jsx)(s.code,{children:"/botconfig set disabledPassthroughCommands ..."}),"): the top lists the commands the current CLI already passes through by default, and below you add or remove extra or disabled commands one by one (Enter, comma or Tab creates an entry; you can also paste several at once). Enter only the command name here and send arguments with the command in the conversation; extra commands are passed through only to a session whose CLI is running, and do not cold-start a session in a new topic the way ",(0,t.jsx)(s.code,{children:"/goal"})," does."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Cascading several passthrough commands in one message"})," (inside a running session): put one passthrough command per line, optionally followed by a task body, and botmux sends them in order, waiting for the CLI to become idle between items —"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"/model opus"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"/clear"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"Now go through the review comments on PR #1361"})})]})})}),`
`,(0,t.jsxs)(s.p,{children:["Rules: only a leading run of passthrough lines forms a cascade (a botmux command such as ",(0,t.jsx)(s.code,{children:"/cd"})," or an unknown ",(0,t.jsx)(s.code,{children:"/xxx"})," inside that run makes the whole message ordinary text, as today); the body starts at the first line not beginning with ",(0,t.jsx)(s.code,{children:"/"}),", and any later ",(0,t.jsx)(s.code,{children:"/xxx"})," is part of the body; a single line such as ",(0,t.jsx)(s.code,{children:"/model opus then continue"}),' is still sent verbatim as one line. The idle wait is capped at 120 s, after which the remaining items are sent immediately with a notice. Remote sandbox backends (riff / mojo) and adopted external sessions do not support cascades and reply "send them one by one"; messages with attachments are not split either.']}),`
`,(0,t.jsxs)(s.h3,{id:"claude-btw",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#claude-btw",children:"#"}),"Claude Code's ",(0,t.jsx)(s.code,{children:"/btw"}),": side answers come back to the topic"]}),`
`,(0,t.jsxs)(s.p,{children:["Send ",(0,t.jsx)(s.code,{children:"/btw <question>"}),' in a Claude Code session and the command goes to Claude Code as is; the side answer it shows in a terminal overlay is read by botmux, posted back to the topic as "💬 /btw side answer", and the overlay is closed so the main task carries on. On by default, nothing to configure. Claude Code only, and not for adopted sessions or remote backends such as Riff / Mojo; long answers are truncated, with the full text in the web terminal.']}),`
`,(0,t.jsxs)(s.h2,{id:"-view-available-commands",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-view-available-commands",children:"#"}),"🧩 View Available Commands"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/list-slash-command"})," (alias ",(0,t.jsx)(s.code,{children:"/slash"}),"): lists the currently available slash commands in a card, in four sections —"]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsx)(s.li,{children:"botmux's fixed passthrough allowlist;"}),`
`,(0,t.jsx)(s.li,{children:"commands default-allowed by the current CLI adapter;"}),`
`,(0,t.jsxs)(s.li,{children:["commands this bot custom-allows via ",(0,t.jsx)(s.code,{children:"customPassthroughCommands"})," in bots.json;"]}),`
`,(0,t.jsxs)(s.li,{children:["custom commands / skills / plugins auto-discovered from the ",(0,t.jsx)(s.code,{children:".claude"})," directory (project-level + ",(0,t.jsx)(s.code,{children:"~/.claude"}),' + plugin cache), shown in a paginated "command ｜ description" table, with a note of any detected MCP server names.']}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Permissions are the same as ",(0,t.jsx)(s.code,{children:"/help"}),", and it doesn't occupy a session slot."]}),`
`,(0,t.jsxs)(s.p,{children:["Dashboard's ",(0,t.jsx)(s.strong,{children:"Bot Config → Security → Slash commands"})," section also has an optional ",(0,t.jsx)(s.strong,{children:"native Lark command panel"})," (see the next section, ",(0,t.jsx)(s.a,{href:"#native-slash-panel",children:"Get botmux commands when you type / in Lark"}),", for how to turn it on). It lists botmux's own commands (including aliases, derived directly from the command registry) as candidates and marks each entry as synced, missing, or outdated on Lark; users decide what to register with each row's ",(0,t.jsx)(s.strong,{children:"Sync"})," action. Commands that only exist remotely are shown too and can be deleted one at a time. ",(0,t.jsx)(s.strong,{children:"Sync all to Lark"})," is an explicit additive operation: it creates missing entries and updates descriptions, but never deletes implicitly. CLI passthrough commands (",(0,t.jsx)(s.code,{children:"/compact"}),", ",(0,t.jsx)(s.code,{children:"/model"}),", …) are not candidates yet, because support differs across CLIs and input backends."]}),`
`,(0,t.jsxs)(s.p,{children:["The panel needs the optional scopes ",(0,t.jsx)(s.code,{children:"application:app_slash_command:read"})," / ",(0,t.jsx)(s.code,{children:"application:app_slash_command:write"}),". They are ",(0,t.jsx)(s.strong,{children:"not"}),' part of the default scope manifest and the startup self-check never tops them up automatically; when they are missing, or the tenant is not in Lark\'s gated rollout (desktop 7.70+ and the FG allowlist), the panel only shows "unavailable" plus grant links, and every other bot feature keeps working. The native ',(0,t.jsx)(s.code,{children:"/"})," panel may take about five minutes to refresh in Lark clients. Working-directory ",(0,t.jsx)(s.code,{children:".claude"})," discoveries, skills, plugins, and MCP prompts are not stable app-wide capabilities, so they remain visible only in botmux's ",(0,t.jsx)(s.code,{children:"/slash"})," card and are not registered remotely."]}),`
`,(0,t.jsxs)(s.h2,{id:"native-slash-panel",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#native-slash-panel",children:"#"}),"⌨️ Get botmux commands when you type / in Lark"]}),`
`,(0,t.jsxs)(s.p,{children:["Typing ",(0,t.jsx)(s.code,{children:"/"})," in a Lark chat can show botmux's commands with hints and completion. This is ",(0,t.jsx)(s.strong,{children:"off by default"}),": the commands first have to be registered on the Lark app, one bot at a time."]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Grant the app two optional scopes"}),": Lark developer console → (this bot's app) → Permissions, request ",(0,t.jsx)(s.code,{children:"application:app_slash_command:read"})," and ",(0,t.jsx)(s.code,{children:"application:app_slash_command:write"}),", then ",(0,t.jsx)(s.strong,{children:"publish an app version"}),". They aren't in botmux's default scope manifest, and the startup self-check won't add them for you."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Sync the commands in the Dashboard"}),": ",(0,t.jsx)(s.strong,{children:"Bot Config"})," → pick the bot → ",(0,t.jsx)(s.strong,{children:"Security"})," → ",(0,t.jsx)(s.strong,{children:"Slash commands"})," → ",(0,t.jsx)(s.strong,{children:"Native Lark command panel"}),". It lists botmux's own commands (aliases included), each marked synced / missing / outdated. Click ",(0,t.jsx)(s.strong,{children:"Sync all to Lark"})," to register everything, or ",(0,t.jsx)(s.strong,{children:"Sync"})," on individual rows."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Wait for the client to refresh"}),": Lark clients take about five minutes to pick up the change; after that, typing ",(0,t.jsx)(s.code,{children:"/"})," in a chat with this bot shows them."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"Notes:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["This is a gated Lark capability: it needs ",(0,t.jsx)(s.strong,{children:"desktop 7.70 or later"})," and the tenant on Lark's FG allowlist. Without the scopes or outside the rollout, the panel only shows \"unavailable\" plus grant links, and the bot's other features keep working."]}),`
`,(0,t.jsxs)(s.li,{children:["Only botmux's own commands are registered. Passthrough commands such as ",(0,t.jsx)(s.code,{children:"/compact"})," and ",(0,t.jsx)(s.code,{children:"/model"}),", and custom commands or skills discovered under ",(0,t.jsx)(s.code,{children:".claude"}),", are not; use the ",(0,t.jsx)(s.code,{children:"/slash"})," card for those."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Sync all to Lark"})," only adds and updates, never deletes. Commands that exist only on Lark are marked as remote-only; delete them one by one with ",(0,t.jsx)(s.strong,{children:"Delete"})," if needed."]}),`
`,(0,t.jsxs)(s.li,{children:["core-only (",(0,t.jsx)(s.code,{children:"apiOnly"}),") bots have no Lark connection and can't use the panel."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"-session-onboarding",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-session-onboarding",children:"#"}),"📡 Session Onboarding"]}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/adopt"})}),(0,t.jsx)(s.td,{children:"Scan local tmux, Zellij, Herdr, and Orca sessions and open a picker, which also lists this bot's resumable history sessions of the same CLI; Orca support is experimental"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/adopt <target>"})}),(0,t.jsxs)(s.td,{children:["Directly adopt a specific tmux / Zellij / Herdr session (e.g. ",(0,t.jsx)(s.code,{children:"/adopt 0:2.0"}),"), or pass the CLI's own session ID to resume a history session"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/adopt <project> <title>"})}),(0,t.jsxs)(s.td,{children:["Select a conversation by project and title with Codex App or an existing App Server. Quote project names containing spaces. ",(0,t.jsx)(s.a,{href:"/en/adopt.html",children:"Configuration"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/adopt orca:<terminal>"})}),(0,t.jsx)(s.td,{children:"Directly adopt a specific Orca session (experimental)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/connections"})}),(0,t.jsxs)(s.td,{children:["Bot owners can list shared connections and schedule markers in a DM. Use ",(0,t.jsx)(s.code,{children:"/detach"})," in the original chat for restored sessions. Unrestored records are read-only. Unavailable in ",(0,t.jsx)(s.code,{children:"primary"})," mode."]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/detach"})}),(0,t.jsxs)(s.td,{children:["Disconnect this topic from the adopted session (the original CLI is untouched; ",(0,t.jsx)(s.code,{children:"/disconnect"})," is an alias)"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.a,{href:"/en/adopt.html",children:"Session Adopt"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"-user-authorization",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-user-authorization",children:"#"}),"🔐 User Authorization"]}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/login"})}),(0,t.jsx)(s.td,{children:"Basic Lark user authorization: read messages, access resources, and renew authorization; does not request docs, contacts, or calendar permissions by default"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/login --scope <scope>... [--force]"})}),(0,t.jsxs)(s.td,{children:["Add requested permissions to basic scopes, e.g. ",(0,t.jsx)(s.code,{children:"/login --scope docx:document:readonly"}),"; add ",(0,t.jsx)(s.code,{children:"--force"})," to bypass local catalog validation for uncataloged new scopes"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/login status"})}),(0,t.jsx)(s.td,{children:"View authorization status"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/logout"})}),(0,t.jsx)(s.td,{children:"Revoke your own trigger-user authorization on this machine (lark-cli / bytedcli login, and this bot's user token). Does not revoke anyone else"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/login tags"})}),(0,t.jsx)(s.td,{children:"Session-group tag authorization (feed-group scopes); once granted, new session groups auto-join your sidebar feed group (for p2pMode=group with the feed-group tag mode — the default)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/pair <pairing code>"})}),(0,t.jsxs)(s.td,{children:['Team platform web login pairing: click "Log in" on the web page to get a pairing code, then send ',(0,t.jsx)(s.code,{children:"/pair <code>"})," in Feishu to finish logging in"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Basic authorization requires the app to enable ",(0,t.jsx)(s.code,{children:"im:message:readonly"}),", ",(0,t.jsx)(s.code,{children:"im:resource"}),", and ",(0,t.jsx)(s.code,{children:"offline_access"}),". If another operation returns ",(0,t.jsx)(s.code,{children:"missing_scope"}),", request the names reported by the error with ",(0,t.jsx)(s.code,{children:"/login --scope ..."}),"; the app administrator must first enable those user permissions in the developer console. Resource visibility/access errors require access to that resource, not another ",(0,t.jsx)(s.code,{children:"/login"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"-roles-personas",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-roles-personas",children:"#"}),"🎭 Roles (Personas)"]}),`

































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role"})}),(0,t.jsx)(s.td,{children:"View the effective role"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role raw"})}),(0,t.jsx)(s.td,{children:"View the raw group role"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role set <Markdown>"})}),(0,t.jsx)(s.td,{children:"Update group role text and keep its mode"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role set-mode append [Markdown]"})}),(0,t.jsx)(s.td,{children:"Append to the default role. Include Markdown to also update the text"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role set-mode replace [Markdown]"})}),(0,t.jsx)(s.td,{children:"Replace the default role. Include Markdown to also update the text"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role delete"})}),(0,t.jsx)(s.td,{children:"Delete this group's Role"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role team set <Markdown>"})}),(0,t.jsxs)(s.td,{children:["Set the ",(0,t.jsx)(s.strong,{children:"default role"})," (the cross-group default persona; the command name keeps ",(0,t.jsx)(s.code,{children:"team"}),', = dashboard "Bot Config → Default Role")']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role team delete"})}),(0,t.jsx)(s.td,{children:"Delete the default role"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/role cap set <one-liner>"})," / ",(0,t.jsx)(s.code,{children:"/role cap clear"})]}),(0,t.jsx)(s.td,{children:"Set/clear the capability tag in the roster"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role profile list"})}),(0,t.jsx)(s.td,{children:"List local role profiles"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role profile show <profile> [--all]"})}),(0,t.jsx)(s.td,{children:"Show this bot's profile entry, or all local entries known to this daemon"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role profile set <profile> <Markdown>"})}),(0,t.jsx)(s.td,{children:"Set this bot's entry in a reusable role profile"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role profile save <profile>"})}),(0,t.jsx)(s.td,{children:"Save this bot's current effective role into the profile"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/role profile apply <profile> [--preview] [--force] [--quiet]"})}),(0,t.jsx)(s.td,{children:"Write this bot's profile entry as this group's Role"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.a,{href:"/en/roles.html",children:"Roles & Teams"})," for details."]}),`
`,(0,t.jsxs)(s.h2,{id:"-session-relay-regular-groups",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-session-relay-regular-groups",children:"#"}),"🔀 Session Relay (Regular Groups)"]}),`

















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/relay"})}),(0,t.jsxs)(s.td,{children:["Pop up a card in the target group to ",(0,t.jsx)(s.strong,{children:"pull"})," an active session of yours from another group and continue it"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@botA @botB /relay --create [group name]"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Move"})," the current session (with its collaborators) into a newly created group; in a DM, send ",(0,t.jsx)(s.code,{children:"/relay --create [group name]"})," directly and the new group holds just you and this bot"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.a,{href:"/en/relay.html",children:"Session Relay"})," for details."]}),`
`,(0,t.jsxs)(s.h2,{id:"️-on-call-group-chats",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-on-call-group-chats",children:"#"}),"🛎️ On-Call (Group Chats)"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/oncall bind <path>"})," · ",(0,t.jsx)(s.code,{children:"/oncall unbind"})," · ",(0,t.jsx)(s.code,{children:"/oncall status"})]}),`
`,(0,t.jsxs)(s.h2,{id:"-usage-authorization-owner--admins",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-usage-authorization-owner--admins",children:"#"}),"🔑 Usage Authorization (owner / admins)"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"@bot /grant"})," (or ",(0,t.jsx)(s.code,{children:"/grant all"}),")"]}),(0,t.jsxs)(s.td,{children:["Authorize ",(0,t.jsx)(s.strong,{children:"all members of this group"})," to talk (writes ",(0,t.jsx)(s.code,{children:"allowedChatGroups"}),"; no quota, no expiry; in a topic group keyed by the ",(0,t.jsx)(s.code,{children:"oc_"})," group and covers all topics); bare ",(0,t.jsx)(s.code,{children:"/revoke"})," removes it"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@bot /grant @someone [N]"})}),(0,t.jsxs)(s.td,{children:["Open a grant card authorizing ",(0,t.jsx)(s.strong,{children:"talk in this group"})," for specific members, defaulting to 3 messages / 1 hour each; the card offers 1 hour / 8 hours / 1 day / 7 days / permanent and a quota field (blank = unlimited). The owner-initiated card also offers ",(0,t.jsx)(s.strong,{children:"global talk"}),". ",(0,t.jsx)(s.code,{children:"@bot /revoke @someone"})," removes the per-group and global guest grants together, and also removes the person from ",(0,t.jsx)(s.code,{children:"allowedUsers"})," if listed there (revoking the owner themselves, or a revoke that would leave no admin, is refused; the reply names the affected scopes)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/vc-auth @someone"})}),(0,t.jsxs)(s.td,{children:["While meeting-listening is on, temporarily trust an in-meeting instruction source; ",(0,t.jsx)(s.code,{children:"/vc-auth revoke @someone"})," revokes; ",(0,t.jsx)(s.code,{children:"/vc-auth list"})," shows current grants"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Layers, quotas, grant request cards, and the block list are documented in ",(0,t.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions & Access"}),". Note: ",(0,t.jsx)(s.strong,{children:"being added to a group is not authorization"})," — a restricted bot still accepts only listed members."]}),`
`,(0,t.jsxs)(s.h2,{id:"️-remote-config--skills-owner-only",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-remote-config--skills-owner-only",children:"#"}),"⚙️ Remote Config & Skills (owner-only)"]}),`
`,(0,t.jsx)(s.p,{children:"Written and hot-applied — no restart needed."}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/botconfig get"})}),(0,t.jsx)(s.td,{children:"Show this bot's current operational config"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/botconfig set <field> <value>"})}),(0,t.jsxs)(s.td,{children:["Change model/cli/lang/toggles; ",(0,t.jsx)(s.code,{children:"/botconfig help"})," lists all fields"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/skills ..."})}),(0,t.jsxs)(s.td,{children:["View/manage this bot's skill policy (",(0,t.jsx)(s.code,{children:"attach"}),"/",(0,t.jsx)(s.code,{children:"detach"})," require owner)"]})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"-one-click-new-session-group",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-one-click-new-session-group",children:"#"}),"🆕 One-Click New Session Group"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/group <group name>"})," (alias ",(0,t.jsx)(s.code,{children:"/g"}),"): automatically creates a new Lark group, invites you in, transfers ownership to you, and runs the entire group as a standalone CLI session. ",(0,t.jsx)(s.code,{children:"@botA @botB /g <group name>"})," can add multiple bots into the new group at once."]}),`
`,(0,t.jsx)(s.p,{children:"Like session groups, the new group gets a gradient logo avatar by default, and without a name it is renamed from its first message."}),`
`,(0,t.jsxs)(s.p,{children:["With ",(0,t.jsx)(s.code,{children:"--start"})," the text is a task: ",(0,t.jsx)(s.code,{children:"/g --start Investigate the wrong price"})," names the group from the task, forwards the quote and attachments into it, and has the bot start working there; quote a message and send just ",(0,t.jsx)(s.code,{children:"/g --start"})," to use the quoted message as the task. With ",(0,t.jsx)(s.code,{children:"groupCreation.autoStart: true"})," a bot starts tasks by default; use ",(0,t.jsx)(s.code,{children:"/g --no-start <name>"})," for a plain group once."]}),`
`,(0,t.jsxs)(s.p,{children:["Add ",(0,t.jsx)(s.code,{children:"--role-profile <profile>"})," to bootstrap the new group with reusable per-bot roles:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"@botA"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" @botB"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --role-profile"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" collab-main"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" War"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Room"})]})})})}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.a,{href:"/en/group.html",children:"One-Click Session Group"})," for details."]}),`
`,(0,t.jsxs)(s.h2,{id:"-upgrade-an-ordinary-group-to-project-mode",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-upgrade-an-ordinary-group-to-project-mode",children:"#"}),"📌 Upgrade an Ordinary Group to Project Mode"]}),`
`,(0,t.jsx)(s.p,{children:"In the top-level ordinary-group chat, mention the Bot that should coordinate the project:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsx)(s.code,{children:(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /project enable"})})})})}),`
`,(0,t.jsx)(s.p,{children:"The addressed Bot becomes coordinator and the other bots in this group that are managed by the same Botmux host become workers. The command writes the same source of truth as Dashboard and immediately sends and pins the getting-started card. A settled project goal is not required; discussion can begin first in the top-level chat. Command-based enablement turns on “automatically enroll new bots” by default, so newly joined bots managed by the same host enter the worker allowlist independently of the auto-start-on-join setting."}),`
`,(0,t.jsx)(s.p,{children:"On every project turn, the coordinator receives Botmux's fixed project-state protocol: read durable state first, then persist material changes to the goal, phase, current work, remaining plan, blockers, or milestones. This protocol is injected separately from custom Roles, so Role wording and once-only Role injection cannot disable it. On first initialization, Botmux sends and pins a fresh formal project card at the current point in the timeline, then unpins the getting-started guide; later progress updates patch the formal card in place."}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"@bot /project status"}),": show the coordinator, workers, and whether a project has started."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"@bot /project roles"})," replies in the current group with a role card for this project’s coordinator and workers. Only the admin who opened the card can operate it. Saving reuses the per-chat ",(0,t.jsx)(s.code,{children:"/role"})," files. The bot applies edits the next time it sends the role under its ",(0,t.jsx)(s.a,{href:"/en/roles.html#per-group-switches",children:"injection setting"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"@bot /project disable"}),": leave project-group mode; an unused guide is unpinned, while existing project state is retained for a later re-enable."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["The command works only in ordinary groups and only for the Bot's owner/allowedUsers. Repeating ",(0,t.jsx)(s.code,{children:"enable"})," preserves any worker subset and auto-enrollment policy already curated in Dashboard. Dashboard can disable “automatically enroll new bots”; when disabled, the explicit worker list remains unchanged. Dashboard also lists the same project agents and deep-links to their group-role editors; both entry points share one role source of truth."]}),`
`,(0,t.jsxs)(s.h2,{id:"-group-context-sharing",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-group-context-sharing",children:"#"}),"🧠 Group Context Sharing"]}),`
`,(0,t.jsx)(s.p,{children:"In a real Lark group, mention the bot to configure:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /context-sharing on"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /context-sharing on-demand"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /context-sharing strict"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /context-sharing status"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /context-sharing off"})})]})})}),`
`,(0,t.jsx)(s.p,{children:"The switch belongs to one bot in one group, changes only the bot you mention, and is off by default. Enabling it stores progress, not background message bodies. On its next mention each bot gets only a count and the earliest timestamp for the main chat or the current thread. Mention rules stay unchanged and no additional session or model turn is created."}),`
`,(0,t.jsxs)(s.p,{children:["Only a human owner/member of that bot's ",(0,t.jsx)(s.code,{children:"allowedUsers"})," can inspect or change the switch; ordinary talk grants and other bots do not qualify. DMs and API virtual sessions are unsupported. Sessions configured with ",(0,t.jsx)(s.code,{children:"promptInjection=none"})," explicitly do not receive automatic background."]}),`
`,(0,t.jsxs)(s.p,{children:["The count is unverified on first use or when history is incomplete. ",(0,t.jsx)(s.code,{children:"on"})," and ",(0,t.jsx)(s.code,{children:"on-demand"})," both report counts and the earliest timestamp and allow ",(0,t.jsx)(s.code,{children:"history"})," and ",(0,t.jsx)(s.code,{children:"quoted"})," lookups in this group. Clients may retain results. ",(0,t.jsx)(s.code,{children:"strict"})," blocks lookups. Legacy full-history groups switch to on-demand reads on upgrade. Restricted progress groups stay restricted until an administrator sends ",(0,t.jsx)(s.code,{children:"on"}),'. Old caches are not removed. While enabled, reply footers and the live status card show "Missed-msg hint: on" or "Missed-msg hint: on (no history)"; ',(0,t.jsx)(s.code,{children:"off"})," hides the status. See ",(0,t.jsx)(s.a,{href:"/en/multi-bot.html",children:"Multi-bot collaboration"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"-feishu-doc-comment-entry",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-feishu-doc-comment-entry",children:"#"}),"📄 Feishu Doc Comment Entry"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/watch-comment"}),": watch Feishu doc comments, bind them to an AI session, and post replies back into their threads; supports ",(0,t.jsx)(s.code,{children:"<doc link> [--dir <path>] [--all|--mentions-only]"})," and ",(0,t.jsx)(s.code,{children:"list/off"}),". ",(0,t.jsx)(s.code,{children:"/subscribe-lark-doc"})," keeps the original per-file Feishu API subscription flow. See ",(0,t.jsx)(s.a,{href:"/en/doc-comment.html",children:"Feishu Doc Comment Entry"})," for details."]}),`
`,(0,t.jsxs)(s.h2,{id:"-workflow-orchestration-experimental",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-workflow-orchestration-experimental",children:"#"}),"🔧 Workflow (orchestration, experimental)"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/workflow <goal>"})," (= ",(0,t.jsx)(s.code,{children:"/workflow new <goal>"}),")"]}),(0,t.jsxs)(s.td,{children:["Start an ",(0,t.jsx)(s.strong,{children:"ad-hoc workflow"}),": the bot interrogates the requirement → auto-orchestrates a DAG → runs it concurrently after you confirm, with approval cards on risk nodes at execution time"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/workflow run <name> [key=value ...]"})}),(0,t.jsx)(s.td,{children:"Run a Saved Workflow"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/workflow save last [name]"})," · ",(0,t.jsx)(s.code,{children:"/workflow list|show|cancel"})]}),(0,t.jsxs)(s.td,{children:["Save / list / inspect / cancel workflows (legacy v2 assets only support offline ",(0,t.jsx)(s.code,{children:"migrate-v3"})," / ",(0,t.jsx)(s.code,{children:"archive-runs"}),")"]})]})]})]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["The old ",(0,t.jsx)(s.code,{children:"/template run|cancel"})," commands are retired; sending ",(0,t.jsx)(s.code,{children:"/template"})," now returns a retirement notice."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["See ",(0,t.jsx)(s.a,{href:"/en/workflow.html",children:"Workflow"})," for details."]}),`
`,(0,t.jsxs)(s.h2,{id:"-multi-bot-collaboration",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-multi-bot-collaboration",children:"#"}),"👥 Multi-Bot Collaboration"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Description"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@botA @botB /t <prompt>"})}),(0,t.jsx)(s.td,{children:"Each opens a new topic"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@botA @botB /introduce"})}),(0,t.jsx)(s.td,{children:"Register the bots in this chat with each other by open_id for precise collaboration mentions"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"@this-bot /invite @target-bot ..."})}),(0,t.jsxs)(s.td,{children:["Pull bots that are not yet in the group into it; @ several at once if needed. You can also name them by app_id with ",(0,t.jsx)(s.code,{children:"--app cli_xxx"})," (repeatable)"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Rules for ",(0,t.jsx)(s.code,{children:"/invite"}),":"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Only this bot's admins (",(0,t.jsx)(s.code,{children:"allowedUsers"}),") can use it, and the message must @ this bot. It does not work in DMs."]}),`
`,(0,t.jsxs)(s.li,{children:["Names are resolved against the local and team rosters. When a name matches several bots, botmux does not guess and asks you to use ",(0,t.jsx)(s.code,{children:"--app"}),"; it also suggests ",(0,t.jsx)(s.code,{children:"--app"})," when neither roster has the name."]}),`
`,(0,t.jsx)(s.li,{children:"Bots already in the group are skipped and listed in the reply."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["To see which bots in the current group you can collaborate with: ",(0,t.jsx)(s.code,{children:"botmux bots list"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"-scheduling---help",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-scheduling---help",children:"#"}),"⏰ Scheduling & ❓ Help"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/schedule ..."})," (see ",(0,t.jsx)(s.a,{href:"/en/schedule.html",children:"Scheduled Tasks"}),") · ",(0,t.jsx)(s.code,{children:"/help"})," (shows the full list inside the topic)"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(o,{...e})}):o(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["en%2Fslash-commands.md"]={toc:[{id:"-session-management",text:"📌 Session Management",depth:2},{id:"fork-session",text:"Fork the current session from Lark",depth:3},{id:"rename-cli",text:"Rename a session, pick a CLI for a new session (`/rename`, `/cli`)",depth:3},{id:"group-manager-agent-tool",text:"Group manager (Agent tool)",depth:2},{id:"-reply-mode-reply-mode",text:"💬 Reply Mode (`/reply-mode`)",depth:2},{id:"-mention-policy-mention-mode-regular-and-topic-groups",text:"📢 Mention Policy (`/mention-mode`, regular and topic groups)",depth:2},{id:"-chat-tabs",text:"📑 Chat Tabs",depth:2},{id:"change-reasoning-effort-in-a-codex-app-session",text:"Change Reasoning Effort in a Codex App Session",depth:2},{id:"change-reasoning-effort-in-a-codex-cli-session",text:"Change reasoning effort in a Codex CLI session",depth:2},{id:"change-permission-mode-in-a-qoder-cli-session",text:"Change permission mode in a Qoder CLI session",depth:2},{id:"-passthrough-to-the-underlying-cli",text:"🔀 Passthrough to the Underlying CLI",depth:2},{id:"claude-btw",text:"Claude Code's `/btw`: side answers come back to the topic",depth:3},{id:"-view-available-commands",text:"🧩 View Available Commands",depth:2},{id:"native-slash-panel",text:"⌨️ Get botmux commands when you type / in Lark",depth:2},{id:"-session-onboarding",text:"📡 Session Onboarding",depth:2},{id:"-user-authorization",text:"🔐 User Authorization",depth:2},{id:"-roles-personas",text:"🎭 Roles (Personas)",depth:2},{id:"-session-relay-regular-groups",text:"🔀 Session Relay (Regular Groups)",depth:2},{id:"️-on-call-group-chats",text:"🛎️ On-Call (Group Chats)",depth:2},{id:"-usage-authorization-owner--admins",text:"🔑 Usage Authorization (owner / admins)",depth:2},{id:"️-remote-config--skills-owner-only",text:"⚙️ Remote Config & Skills (owner-only)",depth:2},{id:"-one-click-new-session-group",text:"🆕 One-Click New Session Group",depth:2},{id:"-upgrade-an-ordinary-group-to-project-mode",text:"📌 Upgrade an Ordinary Group to Project Mode",depth:2},{id:"-group-context-sharing",text:"🧠 Group Context Sharing",depth:2},{id:"-feishu-doc-comment-entry",text:"📄 Feishu Doc Comment Entry",depth:2},{id:"-workflow-orchestration-experimental",text:"🔧 Workflow (orchestration, experimental)",depth:2},{id:"-multi-bot-collaboration",text:"👥 Multi-Bot Collaboration",depth:2},{id:"-scheduling---help",text:"⏰ Scheduling & ❓ Help",depth:2}],title:"Slash Commands",headingTitle:"Slash Commands",frontmatter:{}},n.d(s,{},{default:i})}}]);