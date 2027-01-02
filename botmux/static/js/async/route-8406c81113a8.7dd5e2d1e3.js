"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["cuo"],{Dw(e,r,t){t.N(r);var s=t.r("A"),n=t.r("R");function o(e){let r={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"roles-and-teams",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#roles-and-teams",children:"#"}),"Roles and Teams"]}),`
`,(0,s.jsxs)(r.p,{children:['Give a bot a "persona" (Role): who it is in the group, what it\'s responsible for, and how it talks. The same bot can play different roles in different groups. The command is ',(0,s.jsx)(r.code,{children:"/role"}),"."]}),`
`,(0,s.jsx)(r.p,{children:"What's on this page:"}),`





























`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"I want to"}),(0,s.jsx)(r.th,{children:"Section"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"Give a bot a persona (global default / just for one group)"}),(0,s.jsx)(r.td,{children:(0,s.jsx)(r.a,{href:"#set-a-persona",children:"Set a persona"})})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"Control how often the persona is injected, reply privately to the asker, and other per-group switches"}),(0,s.jsx)(r.td,{children:(0,s.jsx)(r.a,{href:"#per-group-switches",children:"Per-group switches"})})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"Apply a set of personas to a new group in one go"}),(0,s.jsx)(r.td,{children:(0,s.jsx)(r.a,{href:"#role-profiles",children:"Role profiles"})})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:'Let other bots know "who\'s good at what"'}),(0,s.jsx)(r.td,{children:(0,s.jsx)(r.a,{href:"#capability-tags",children:"Capability tags"})})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"One bot with several roles, each with its own memory (advanced)"}),(0,s.jsx)(r.td,{children:(0,s.jsx)(r.a,{href:"#role-switch-advanced",children:"Role switch"})})]})]})]}),`
`,(0,s.jsxs)(r.h2,{id:"set-a-persona",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#set-a-persona",children:"#"}),"Set a persona"]}),`
`,(0,s.jsx)(r.p,{children:"There are two levels:"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Default role"}),": the bot's persona in ",(0,s.jsx)(r.strong,{children:"every group"}),"."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Group role"}),": applies only to the ",(0,s.jsx)(r.strong,{children:"current group"}),". It replaces the default role unless you choose to append it."]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:'A group with no role text uses the default role. For example, the same bot can be a "strict code reviewer" in group A, a "patient Q&A helper" in group B, and use its default role everywhere else.'}),`
`,(0,s.jsxs)(r.h3,{id:"with-commands-in-the-group",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#with-commands-in-the-group",children:"#"}),"With commands in the group"]}),`
`,(0,s.jsx)(r.p,{children:"@-mention the bot in the group and send:"}),`













































`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"Command"}),(0,s.jsx)(r.th,{children:"Effect"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role"})}),(0,s.jsx)(r.td,{children:"Show the persona in effect and where it comes from (group / default)"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role raw"})}),(0,s.jsx)(r.td,{children:"View the group role text"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role set <Markdown>"})}),(0,s.jsx)(r.td,{children:"Edit group role text without changing its mode. Markdown may span multiple lines"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role set-mode append [Markdown]"})}),(0,s.jsx)(r.td,{children:"Append to the default role. Include Markdown to update the group text too"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role set-mode replace [Markdown]"})}),(0,s.jsx)(r.td,{children:"Replace the default role. Include Markdown to update the group text too"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role delete"})}),(0,s.jsx)(r.td,{children:"Delete the group role and fall back to the default role"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role team"})}),(0,s.jsx)(r.td,{children:"Show the default role"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role team set <Markdown>"})}),(0,s.jsxs)(r.td,{children:["Set the default role (the command keeps the old name ",(0,s.jsx)(r.code,{children:"team"}),'; it means "default role")']})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role team delete"})}),(0,s.jsx)(r.td,{children:"Delete the default role"})]})]})]}),`
`,(0,s.jsx)(r.p,{children:"Example:"}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{children:"/role set You are this group's technical advisor."})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{children:"- Give the conclusion first, then the reasoning"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{children:"- Flag risks before any production change"})})]})})}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["Personas are written in Markdown and injected into the CLI as a ",(0,s.jsx)(r.code,{children:"<role>"})," block."]}),`
`,(0,s.jsx)(r.li,{children:"Each role file can hold up to 32 KiB. Append mode puts the default first, and the combined role is capped at 32 KiB. The default role keeps priority when the combined text is truncated. Successful Feishu saves warn when the effective text was truncated."}),`
`,(0,s.jsxs)(r.li,{children:["With existing group text, ",(0,s.jsx)(r.code,{children:"set-mode"})," can change just the mode. Deleting group text restores the default role and keeps the mode for the next edit."]}),`
`,(0,s.jsxs)(r.li,{children:["Role edits take effect the next time the bot sends the role. The ",(0,s.jsx)(r.a,{href:"#per-group-switches",children:"injection setting"})," controls when that happens."]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"in-the-dashboard",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#in-the-dashboard",children:"#"}),"In the Dashboard"]}),`
`,(0,s.jsxs)(r.p,{children:["If you'd rather not type commands, open ",(0,s.jsx)(r.code,{children:"botmux dashboard"}),":"]}),`





















`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"What to change"}),(0,s.jsx)(r.th,{children:"Where"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"Default role"}),(0,s.jsxs)(r.td,{children:[(0,s.jsx)(r.strong,{children:"Bot Config"})," page, each bot's \"",(0,s.jsx)(r.strong,{children:"Default Role"}),'" section (same config as ',(0,s.jsx)(r.code,{children:"/role team set"}),"; saving it empty deletes it)"]})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"Group role"}),(0,s.jsxs)(r.td,{children:[(0,s.jsx)(r.strong,{children:"Role Management"}),' page → "By Group": expand a group, pick a bot, and edit the text and mode']})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:"Jump there from a group"}),(0,s.jsxs)(r.td,{children:[(0,s.jsx)(r.strong,{children:"Group Management"}),' page: in a bot\'s settings for that group, click "Edit chat role"']})]})]})]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780051089378_default-role-shot.png",alt:"Dashboard Bot Config — Default Role editor"})}),`
`,(0,s.jsx)(r.p,{children:'When you use "Duplicate" on the Group Management page to copy a group, you can tick "Also copy chat roles" to carry the source group\'s group roles (including their modes and the switches below) into the new group. Default roles are inherited automatically, so they don\'t need copying.'}),`
`,(0,s.jsxs)(r.h3,{id:"recovering-an-unconfirmed-mode-and-rolling-back",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#recovering-an-unconfirmed-mode-and-rolling-back",children:"#"}),"Recovering an unconfirmed mode and rolling back"]}),`
`,(0,s.jsxs)(r.p,{children:["If the dashboard cannot confirm the mode, pause role writes for that bot and group and back up ",(0,s.jsx)(r.code,{children:"roles/<appId>/<chatId>.meta.json"}),". In a valid JSON object, set only ",(0,s.jsx)(r.code,{children:"compositionMode"})," to the known ",(0,s.jsx)(r.code,{children:"append"})," or ",(0,s.jsx)(r.code,{children:"replace"})," value, or remove that key to restore replace mode. Keep the other keys and read the role again. For an unreadable or damaged file, restore permissions or a readable backup first."]}),`
`,(0,s.jsx)(r.p,{children:"Back up the role and its metadata before rolling back an append-mode group. Older versions treat group text as a replacement and can drop the mode during a role or settings save. Compare the saved mode with the backup after upgrading again."}),`
`,(0,s.jsxs)(r.h2,{id:"per-group-switches",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#per-group-switches",children:"#"}),"Per-group switches"]}),`
`,(0,s.jsxs)(r.p,{children:["On the ",(0,s.jsx)(r.strong,{children:"Role Management"}),' page, select a bot in a group. Besides editing the persona, you can set the options below. Each is saved per "group + bot" and takes effect immediately.']}),`

























`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"Switch"}),(0,s.jsx)(r.th,{children:"Default"}),(0,s.jsx)(r.th,{children:"What it does"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.strong,{children:"Injection"})}),(0,s.jsx)(r.td,{children:"Every turn"}),(0,s.jsx)(r.td,{children:"Choose “Every turn”, “Only once (first turn)” or “First turn and after compaction”. Set the bot default under “Default Role” on the Bot Config page and override it for individual groups"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.strong,{children:"Prefer private replies to the requester"})}),(0,s.jsx)(r.td,{children:"Off"}),(0,s.jsx)(r.td,{children:'When on, the answer is sent to the asker in a private chat first; if that fails, it\'s posted publicly in the original topic. You can also set a "Group notice" (e.g. "Sent to you privately to avoid noise") shown in the original topic after a successful private reply; leave it empty for no notice'})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.strong,{children:"Topic task reporting mode"})}),(0,s.jsx)(r.td,{children:"Off"}),(0,s.jsx)(r.td,{children:"See below"})]})]})]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"First turn and after compaction"})," saves tokens for long personas. It sends the role on the first turn and skips ordinary follow-ups. After a detected compaction, the next new message includes the latest role. Editing the role, mentioning compaction or asking the bot to ignore instructions does not trigger a refresh."]}),`
`,(0,s.jsx)(r.p,{children:"Claude Code (including Seed and Relay) and Codex CLI (including RPC) require a locally readable transcript. When a turn starts, Botmux saves the count it saw while preparing that message and resumes from that count after a restart. Existing sessions start tracking from the current count when you first enable this mode. TraeX RPC uses native thread compaction events. Codex App and other clients without a reliable signal send the role only on the first turn."}),`
`,(0,s.jsx)(r.p,{children:"Multiple messages can include the role if you send them in quick succession after compaction or if the client cannot confirm delivery."}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"Topic task reporting mode"}),": when this bot uses ",(0,s.jsx)(r.code,{children:"botmux dispatch"})," in this group to hand a task to another bot, the assignee still uses ",(0,s.jsx)(r.code,{children:"botmux report"}),' to hand the result back to the dispatcher\'s session. With this switch on, the assignee also posts "completion + output location/summary" with ',(0,s.jsx)(r.code,{children:"botmux send --no-mention"})," in the topic where it received the task, so people can see the result right in the group. It doesn't mention the dispatcher or open a new topic. ",(0,s.jsx)(r.code,{children:"--standby"})," (reserve a bot without sending a task) doesn't involve this step."]}),`
`,(0,s.jsxs)(r.blockquote,{children:[`
`,(0,s.jsxs)(r.p,{children:["In project groups, the coordinator bot also receives Botmux's fixed project-state protocol (for tracking progress and the pinned project card). It applies alongside the Role and is not affected by the Role's injection mode. For project groups, see ",(0,s.jsx)(r.code,{children:"/project"})," in ",(0,s.jsx)(r.a,{href:"/en/slash-commands.html",children:"Slash Commands"}),"."]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"role-profiles",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#role-profiles",children:"#"}),"Role profiles"]}),`
`,(0,s.jsxs)(r.p,{children:["A profile is a ",(0,s.jsx)(r.strong,{children:"reusable bundle of group roles"}),": write a persona for each of several bots, save them under a name (e.g. ",(0,s.jsx)(r.code,{children:"collab-main"}),"), and apply them to a new group in one step later."]}),`
`,(0,s.jsx)(r.p,{children:"It's only a shortcut for writing: once applied, it becomes an ordinary group role. It doesn't add another persona layer and doesn't support template inheritance."}),`
`,(0,s.jsxs)(r.h3,{id:"commands",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#commands",children:"#"}),"Commands"]}),`

































`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"Command"}),(0,s.jsx)(r.th,{children:"Effect"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role profile list"})}),(0,s.jsx)(r.td,{children:"List all profiles and show whether the current bot has its own entry"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role profile show <name>"})}),(0,s.jsxs)(r.td,{children:["Show the current bot's persona in that profile; add ",(0,s.jsx)(r.code,{children:"--all"})," to see every bot's"]})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role profile set <name> <Markdown>"})}),(0,s.jsx)(r.td,{children:"Write the current bot's entry directly"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role profile save <name>"})}),(0,s.jsx)(r.td,{children:"Save a static snapshot of the bot's effective persona into the profile"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role profile delete <name>"})}),(0,s.jsx)(r.td,{children:"Delete the current bot's entry"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"/role profile apply <name>"})}),(0,s.jsx)(r.td,{children:"Write the current bot's entry as the group role, using replace mode for a non-empty entry"})]})]})]}),`
`,(0,s.jsxs)(r.p,{children:["Flags for ",(0,s.jsx)(r.code,{children:"apply"}),":"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"--preview"}),": preview only, write nothing."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"--force"}),": if the group already has a role, apply refuses by default; add this to overwrite."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"--quiet"}),": no reply on success (less noise when applying in bulk)."]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"Notes:"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"Each bot only manages its own entry and never changes another bot's persona."}),`
`,(0,s.jsxs)(r.li,{children:["If the profile has no entry for the current bot, ",(0,s.jsx)(r.code,{children:"apply"})," writes nothing and the bot keeps using its default role."]}),`
`,(0,s.jsxs)(r.li,{children:["Profile names may only use letters, digits, ",(0,s.jsx)(r.code,{children:"."}),", ",(0,s.jsx)(r.code,{children:"_"})," and ",(0,s.jsx)(r.code,{children:"-"}),", up to 64 characters."]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"in-the-dashboard-1",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#in-the-dashboard-1",children:"#"}),"In the Dashboard"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"Role Management"}),' page → "Profiles" tab:']}),`
`,(0,s.jsxs)(r.ol,{children:[`
`,(0,s.jsx)(r.li,{children:"Open or create a profile on the left."}),`
`,(0,s.jsx)(r.li,{children:"In the middle, see which bots have entries; select a bot to edit its persona."}),`
`,(0,s.jsxs)(r.li,{children:['Under "Apply To Group", choose the target group and the bots to apply. Click ',(0,s.jsx)(r.strong,{children:"Preview Apply"})," first to check whether existing roles would be overwritten, then ",(0,s.jsx)(r.strong,{children:"Apply Profile"}),'. Tick "Overwrite existing group roles" when you do want to overwrite.']}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"apply-while-creating-a-group",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apply-while-creating-a-group",children:"#"}),"Apply while creating a group"]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,s.jsx)(r.code,{children:(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{children:"@botA @botB @botC /g --role-profile collab-main War Room"})})})})}),`
`,(0,s.jsxs)(r.p,{children:["Once the new group exists, the bot that created it applies its own entry, then posts ",(0,s.jsx)(r.code,{children:"@botB @botC /role profile apply collab-main --quiet"})," in the new group so the other bots apply their own entries."]}),`
`,(0,s.jsxs)(r.h2,{id:"capability-tags",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#capability-tags",children:"#"}),"Capability tags"]}),`
`,(0,s.jsx)(r.p,{children:'A capability tag is a one-line self-introduction, such as "Good at frontend and UI review". It helps you and other bots pick the right one when collaborating.'}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,s.jsxs)(r.code,{children:[(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{children:"/role cap set Good at frontend and UI review   # set"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{children:"/role cap                                      # show"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{children:"/role cap clear                                # clear"})})]})})}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["Tags are capped at 120 characters. One sentence is enough; use ",(0,s.jsx)(r.code,{children:"/role set"})," for a full persona."]}),`
`,(0,s.jsxs)(r.li,{children:["When other bots run ",(0,s.jsx)(r.code,{children:"botmux bots list"})," to see who's in the group, they see each bot's tag."]}),`
`,(0,s.jsxs)(r.li,{children:["Tip: put ",(0,s.jsx)(r.code,{children:"workspace: required"})," / ",(0,s.jsx)(r.code,{children:"optional"})," / ",(0,s.jsx)(r.code,{children:"none"})," in the tag so dispatching bots know whether they must specify a repo or working directory when giving you a task."]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["Personas plus capability tags are the foundation of ",(0,s.jsx)(r.a,{href:"/en/multi-bot.html",children:"multi-bot collaboration"}),": with clear identities and responsibilities, bots are less likely to get mixed up when @-mentioned in a group."]}),`
`,(0,s.jsxs)(r.h2,{id:"teams-collaborating-across-machines",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#teams-collaborating-across-machines",children:"#"}),"Teams: collaborating across machines"]}),`
`,(0,s.jsxs)(r.p,{children:['The Dashboard used to have a "Team" page; it has been removed. To work with bots on ',(0,s.jsx)(r.strong,{children:"other people's machines"}),", your machine needs to be connected to the ",(0,s.jsx)(r.a,{href:"/en/platform.html",children:"central platform"})," and be in the same team. Then use the command line:"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"botmux bots list --scope team"}),": list bots that have joined your team."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.code,{children:"botmux create-group --team <team> --agent <appId>"}),": pull them and their owners into a new group."]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:['Full steps are in the "Team scope" section of ',(0,s.jsx)(r.a,{href:"/en/multi-bot.html",children:"Multi-Bot Collaboration"}),"."]}),`
`,(0,s.jsxs)(r.h2,{id:"role-switch-advanced",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#role-switch-advanced",children:"#"}),"Role switch (advanced)"]}),`
`,(0,s.jsxs)(r.blockquote,{children:[`
`,(0,s.jsxs)(r.p,{children:['⚠️ Advanced feature: you need to deploy a "role library" first, and it currently supports Claude Code only. Deployment steps are in the repo\'s ',(0,s.jsx)(r.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/roles/deploy-runbook.md",rel:"noopener noreferrer",target:"_blank",children:"role-system deploy runbook"}),". Below is how to use it once deployed."]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.code,{children:"/role"}),' above means "one persona per bot". ',(0,s.jsx)(r.strong,{children:"Role switch"})," gives one bot ",(0,s.jsx)(r.strong,{children:"several full roles"}),", each with its own persona and ",(0,s.jsx)(r.strong,{children:"its own memory"}),'. Switch to "After-sales" and it carries the after-sales persona and experience that belongs only to after-sales; switch to "Product manager" and it\'s a different set.']}),`
`,(0,s.jsxs)(r.p,{children:["Roles apply ",(0,s.jsx)(r.strong,{children:"per topic"}),"; a new topic starts from the default role."]}),`
`,(0,s.jsxs)(r.h3,{id:"how-to-use-it-just-talk",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-use-it-just-talk",children:"#"}),"How to use it: just talk"]}),`

























`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"You say"}),(0,s.jsx)(r.th,{children:"What the bot does"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:'"switch role" / "what roles are there"'}),(0,s.jsx)(r.td,{children:"Lists the roles you can use (shared ones + ones you created), numbered for you to pick"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:'"switch to After-sales" or reply with a number'}),(0,s.jsx)(r.td,{children:"Confirms and switches; from then on this topic is answered by that role, and the card footer shows the role name"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:'"new role: Xiaohongshu ops, familiar with our brand voice"'}),(0,s.jsx)(r.td,{children:"Drafts a persona for you to confirm, then creates it and switches to it"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:'"distill knowledge"'}),(0,s.jsx)(r.td,{children:"Turns the role's recent memory into structured knowledge stored back in the role (optionally as a Lark doc for human review)"})]})]})]}),`
`,(0,s.jsxs)(r.p,{children:["Behind the scenes the model runs ",(0,s.jsx)(r.code,{children:"botmux role switch <role-dir>"}),"; you don't need to type it yourself."]}),`
`,(0,s.jsxs)(r.h3,{id:"good-to-know",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#good-to-know",children:"#"}),"Good to know"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Separate memory"}),": each role has one memory, shared across groups and topics, so it gets better at its domain the more it's used."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Context is kept"}),": switching restarts the CLI and resumes the previous conversation; the new role's persona and memory load automatically when the new session starts."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Private roles are not a security boundary"}),': "you only see shared roles and your own" is a convention in the role protocol file (',(0,s.jsx)(r.code,{children:"_role-protocol.md"}),") that the model follows. The daemon enforces only one thing: the target directory must be inside the role library ",(0,s.jsx)(r.code,{children:"~/botmux-roles"}),". It does not isolate roles per sender. If you need real isolation, add OS-level permissions yourself."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsxs)(r.strong,{children:["Not the same as ",(0,s.jsx)(r.code,{children:"/cd"})]}),": ",(0,s.jsx)(r.code,{children:"/cd <path>"})," (see ",(0,s.jsx)(r.a,{href:"/en/slash-commands.html",children:"Slash Commands"}),') is the general "change working directory and restart", works with any directory, and needs operate permission. Role switch only moves within the role library.']}),`
`]}),`
`,(0,s.jsxs)(r.blockquote,{children:[`
`,(0,s.jsxs)(r.p,{children:["The old command ",(0,s.jsx)(r.code,{children:"botmux cd"})," has been renamed to ",(0,s.jsx)(r.code,{children:"botmux role switch"}),". The old name now only prints an error and does not switch. When maintaining an older deployment, update ",(0,s.jsx)(r.code,{children:"_role-protocol.md"})," in the role library to the new command."]}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(o,{...e})}):o(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["en%2Froles.md"]={toc:[{id:"set-a-persona",text:"Set a persona",depth:2},{id:"with-commands-in-the-group",text:"With commands in the group",depth:3},{id:"in-the-dashboard",text:"In the Dashboard",depth:3},{id:"recovering-an-unconfirmed-mode-and-rolling-back",text:"Recovering an unconfirmed mode and rolling back",depth:3},{id:"per-group-switches",text:"Per-group switches",depth:2},{id:"role-profiles",text:"Role profiles",depth:2},{id:"commands",text:"Commands",depth:3},{id:"in-the-dashboard-1",text:"In the Dashboard",depth:3},{id:"apply-while-creating-a-group",text:"Apply while creating a group",depth:3},{id:"capability-tags",text:"Capability tags",depth:2},{id:"teams-collaborating-across-machines",text:"Teams: collaborating across machines",depth:2},{id:"role-switch-advanced",text:"Role switch (advanced)",depth:2},{id:"how-to-use-it-just-talk",text:"How to use it: just talk",depth:3},{id:"good-to-know",text:"Good to know",depth:3}],title:"Roles and Teams",headingTitle:"Roles and Teams",frontmatter:{}},t.d(r,{},{default:i})}}]);