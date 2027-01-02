"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["w"],{Pq(e,s,n){n.N(s);var t=n.r("A"),r=n.r("R");function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"permissions--authorization",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#permissions--authorization",children:"#"}),"Permissions & Authorization"]}),`
`,(0,t.jsx)(s.p,{children:"botmux permissions answer just two questions:"}),`




















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Permission"}),(0,t.jsx)(s.th,{children:"Meaning"}),(0,t.jsx)(s.th,{children:"Examples"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Talk"})," (canTalk)"]}),(0,t.jsx)(s.td,{children:"Can this person talk to the bot and give it work"}),(0,t.jsx)(s.td,{children:"@mention the bot with a question, keep chatting in a topic"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Operate"})," (canOperate)"]}),(0,t.jsx)(s.td,{children:"Can this person change the session itself"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/cd"}),", ",(0,t.jsx)(s.code,{children:"/restart"}),", ",(0,t.jsx)(s.code,{children:"/close"}),", admin buttons on cards"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Most ways of granting access ",(0,t.jsx)(s.strong,{children:"give talk only"}),". Operate rights belong to admins (",(0,t.jsx)(s.code,{children:"allowedUsers"}),") by default."]}),`
`,(0,t.jsxs)(s.p,{children:["There is one exception: ",(0,t.jsx)(s.strong,{children:"the person who opened a per-topic session can close it"}),', even with talk-only access, by tapping "❌ Close Session" on its card. Per-topic sessions are topics in topic groups, topics opened inside plain groups, and direct messages split per topic. It matches that person only: topics someone else opened, a session shared by a whole group or a whole direct-message conversation, adopted external CLIs and sessions without a human owner can still be closed by admins alone. Closing also stops whatever turn is running in that topic. The ',(0,t.jsx)(s.code,{children:"/close"})," command itself is unchanged and still goes by operate rights."]}),`
`,(0,t.jsxs)(s.p,{children:["There is no such exception under multi-replica durable mode (",(0,t.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),"); there the card's close button stays admin-only."]}),`
`,(0,t.jsxs)(s.h2,{id:"common-operations",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-operations",children:"#"}),"Common operations"]}),`
`,(0,t.jsx)(s.p,{children:"Start with this table — it covers most needs:"}),`





































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"What you want"}),(0,t.jsx)(s.th,{children:"How"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Let ",(0,t.jsx)(s.strong,{children:"the whole group"})," ask, no message limit"]}),(0,t.jsxs)(s.td,{children:["Send ",(0,t.jsx)(s.code,{children:"@bot /grant"})," (or ",(0,t.jsx)(s.code,{children:"/grant all"}),") in the group. Revoke with a bare ",(0,t.jsx)(s.code,{children:"/revoke"}),". In a topic group it covers every topic"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:["Give ",(0,t.jsx)(s.strong,{children:"specific people"})," a short trial"]}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"@bot /grant @Alice @Bob"})," — the bot replies with a grant card, defaulting to 3 messages / 1 hour per person"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Set the count directly"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"@bot /grant @Alice 20"})," — 20 messages each; the duration is still picked on the card"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Fine-tune on the card"}),(0,t.jsxs)(s.td,{children:["Duration: ",(0,t.jsx)(s.strong,{children:"1 hour / 8 hours / 1 day / 7 days / permanent"}),". Message quota: an integer from 1 to 1000; ",(0,t.jsx)(s.strong,{children:"leave blank for unlimited"}),". Whichever runs out first ends the grant"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Revoke someone's access"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"@bot /revoke @Alice"})," (you can @ several people at once). It removes their per-group and global grants; ",(0,t.jsxs)(s.strong,{children:["if they are also on the ",(0,t.jsx)(s.code,{children:"allowedUsers"})," admin list, that entry is removed too"]}),", and the reply names the affected scopes. Revoking the owner, or a revoke that would leave the bot with no admin, is refused"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Duty-group instant Q&A, no repo picking"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/oncall bind ~/projects/foo"})," — see ",(0,t.jsx)(s.a,{href:"/en/oncall.html",children:"On-Call Mode"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Grant in bulk from a web page"}),(0,t.jsxs)(s.td,{children:["Dashboard ",(0,t.jsx)(s.strong,{children:"Group Management"})," → the group's ",(0,t.jsx)(s.strong,{children:"Manage"})," → ",(0,t.jsx)(s.strong,{children:"Member access"})," tab (screenshot below)"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Only owners / admins can run ",(0,t.jsx)(s.code,{children:"/grant"})," and ",(0,t.jsx)(s.code,{children:"/revoke"}),". Granted people (guests) can only talk."]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/permissions-group-member-access.png",alt:"The Member access tab under Group Management in the Dashboard"})}),`
`,(0,t.jsxs)(s.p,{children:["On the ",(0,t.jsx)(s.strong,{children:"Member access"})," tab you can:"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Grant selected"}),": pick members (up to 50 at a time), with an optional message quota and duration. Membership is re-checked live before anything is written."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Whole-chat grant / Revoke whole-chat grant"}),": same as a bare ",(0,t.jsx)(s.code,{children:"/grant"})," / ",(0,t.jsx)(s.code,{children:"/revoke"})," in the group."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Block / Unblock"}),": add someone to or remove them from the block list, see ",(0,t.jsx)(s.a,{href:"#block-list-blockedusers",children:"Block list"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["Grants are written from one bot's point of view. If the group has several bots, pick the bot under ",(0,t.jsx)(s.strong,{children:"Bot viewpoint"})," at the top first."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"all-the-ways-to-grant-access",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#all-the-ways-to-grant-access",children:"#"}),"All the ways to grant access"]}),`
`,(0,t.jsx)(s.p,{children:'From "a few people" to "anyone at all":'}),`





































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Method"}),(0,t.jsx)(s.th,{children:"Who gets access"}),(0,t.jsx)(s.th,{children:"Scope"}),(0,t.jsx)(s.th,{children:"Quota / expiry"}),(0,t.jsx)(s.th,{children:"Operate"}),(0,t.jsx)(s.th,{children:"How to turn it on"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Admins"})," ",(0,t.jsx)(s.code,{children:"allowedUsers"})]}),(0,t.jsx)(s.td,{children:"People on the list"}),(0,t.jsx)(s.td,{children:"Every group and DM of this bot"}),(0,t.jsx)(s.td,{children:"Long-lived"}),(0,t.jsx)(s.td,{children:"Talk + operate"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"botmux setup"}),", edit ",(0,t.jsx)(s.code,{children:"bots.json"}),", ",(0,t.jsx)(s.code,{children:"/botconfig set allowedUsers"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Guest (this group)"})," ",(0,t.jsx)(s.code,{children:"chatGrants"})]}),(0,t.jsx)(s.td,{children:"Named people (humans or bots)"}),(0,t.jsx)(s.td,{children:"Only the group it was granted in (all topics in a topic group)"}),(0,t.jsx)(s.td,{children:"3 messages / 1 hour by default, adjustable on approval"}),(0,t.jsx)(s.td,{children:"Talk only"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"@bot /grant @someone"})," grant card; Dashboard Member access; for bots in a group, ",(0,t.jsx)(s.a,{href:"#grant-chat-cli",children:(0,t.jsx)(s.code,{children:"botmux grant chat"})})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Guest (global)"})," ",(0,t.jsx)(s.code,{children:"globalGrants"})]}),(0,t.jsx)(s.td,{children:"Named people"}),(0,t.jsx)(s.td,{children:"Any group"}),(0,t.jsx)(s.td,{children:"Same as above"}),(0,t.jsx)(s.td,{children:"Talk only"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Grant talk globally"})," on an owner-initiated grant card"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Whole group open"})," ",(0,t.jsx)(s.code,{children:"allowedChatGroups"})]}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Everyone in the group"})," (leaving revokes it automatically, new members can use it at once)"]}),(0,t.jsx)(s.td,{children:"One group"}),(0,t.jsx)(s.td,{children:"No quota, no expiry, until revoked"}),(0,t.jsx)(s.td,{children:"Talk only"}),(0,t.jsxs)(s.td,{children:["Bare ",(0,t.jsx)(s.code,{children:"/grant"})," in the group; Dashboard ",(0,t.jsx)(s.strong,{children:"Whole-chat grant"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"On-call group"})}),(0,t.jsx)(s.td,{children:"Everyone in the group"}),(0,t.jsx)(s.td,{children:"One group"}),(0,t.jsx)(s.td,{children:"Always allowed, never quota-limited"}),(0,t.jsx)(s.td,{children:"Talk only; new topics go straight to the bound directory, no repo picking"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/oncall bind <dir>"}),"; Dashboard on-call toggle"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Open DMs"})," ",(0,t.jsx)(s.code,{children:"p2pOpen"})]}),(0,t.jsx)(s.td,{children:"Everyone inside the Lark app's availability scope"}),(0,t.jsx)(s.td,{children:"DMs only"}),(0,t.jsx)(s.td,{children:"—"}),(0,t.jsx)(s.td,{children:"Talk only"}),(0,t.jsxs)(s.td,{children:["Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config"}),", ",(0,t.jsx)(s.code,{children:"bots.json"}),", ",(0,t.jsx)(s.code,{children:"/botconfig set p2pOpen on"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Open mode"})}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Anyone"})}),(0,t.jsx)(s.td,{children:"Everywhere"}),(0,t.jsx)(s.td,{children:"—"}),(0,t.jsx)(s.td,{children:"Talk + operate"}),(0,t.jsxs)(s.td,{children:["The fallback when ",(0,t.jsx)(s.strong,{children:"none"})," of the lists above is configured; not recommended long-term"]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Notes:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["A bot created through normal onboarding always has its owner in ",(0,t.jsx)(s.code,{children:"allowedUsers"}),", so it is ",(0,t.jsx)(s.strong,{children:"restricted"})," by default: only listed people can use it."]}),`
`,(0,t.jsxs)(s.li,{children:["Setting only ",(0,t.jsx)(s.code,{children:"p2pOpen"})," without any admin still counts as restricted: groups are not opened, and nobody can run admin actions."]}),`
`,(0,t.jsxs)(s.li,{children:["Same-team bots and platform team members have their own trust rules, see ",(0,t.jsx)(s.a,{href:"/en/roles.html",children:"Roles & Teams"}),". For bots on the same machine, see ",(0,t.jsx)(s.a,{href:"#bots-on-this-machine-admin-commands-and-delegated-grants-trustsameownerbots",children:"Bots on this machine"})," below."]}),`
`,(0,t.jsxs)(s.li,{children:["Guest grants (per group / global), with their quotas and expiry, are kept in a local grant store, ",(0,t.jsx)(s.code,{children:"grants.sqlite"}),", not in ",(0,t.jsx)(s.code,{children:"bots.json"}),". Expired grants are cleaned up automatically every hour. Field details: ",(0,t.jsx)(s.a,{href:"/en/bots-json.html#permissions-and-authorization",children:"bots.json"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["The meeting assistant has a separate, off-by-default switch, ",(0,t.jsx)(s.strong,{children:"Let inviters manage this meeting"})," (Dashboard ",(0,t.jsx)(s.strong,{children:"Global Settings → Meeting Listener → Meeting role presets → Per-bot meeting switches"}),"). It only lets the inviter manage the meeting they invited the assistant to, and grants nothing else on the bot."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"being-added-to-a-group-is-not-authorization",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#being-added-to-a-group-is-not-authorization",children:"#"}),"Being added to a group is not authorization"]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.strong,{children:"Pulling the bot into a group does not open up that group."})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["On a ",(0,t.jsx)(s.strong,{children:"restricted bot"})," (one with an owner / admin list — every onboarded bot is one), people not on the list are ",(0,t.jsx)(s.strong,{children:"blocked"})," when they @mention the bot, and the bot automatically sends the owner a ",(0,t.jsx)(s.a,{href:"#grant-request-cards",children:"grant request card"}),". One click from the owner and they're in."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Only an open-mode bot with no lists configured at all"})," can be used by anyone. That is a fallback state, unrelated to being added to a group."]}),`
`,(0,t.jsxs)(s.li,{children:['"Auto-start when added to a group" (',(0,t.jsx)(s.code,{children:"autoStartOnGroupJoin"}),") is not authorization either. It has its own gate: the group must contain at least one admin before the bot auto-starts a session."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"To control who can add the bot to groups, use the Lark developer console (app availability scope, who can add bots to groups)."}),`
`,(0,t.jsxs)(s.h2,{id:"grant-request-cards",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grant-request-cards",children:"#"}),"Grant request cards"]}),`
`,(0,t.jsx)(s.p,{children:"On a restricted bot, when someone without access explicitly @mentions the bot in a group, the bot sends the owner a request card:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The card has ",(0,t.jsx)(s.strong,{children:"Grant talk in this chat"})," and ",(0,t.jsx)(s.strong,{children:"Deny"}),"; quota and duration can be changed right on the card."]}),`
`,(0,t.jsxs)(s.li,{children:["The card the owner gets from their own ",(0,t.jsx)(s.code,{children:"@bot /grant @someone"})," also has ",(0,t.jsx)(s.strong,{children:"Grant talk globally"})," (works in any group)."]}),`
`,(0,t.jsxs)(s.li,{children:["After approval, ",(0,t.jsx)(s.strong,{children:"the message that triggered the request"})," is fed into the session automatically, so the person doesn't need to resend it."]}),`
`,(0,t.jsx)(s.li,{children:"Pending cards still work after a daemon restart."}),`
`,(0,t.jsx)(s.li,{children:"When the duration or quota runs out, the grant is revoked automatically."}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"What the requester sees if they message the bot again while waiting:"}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Situation"}),(0,t.jsx)(s.th,{children:"What they see"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The card was posted as a reply to their own message"}),(0,t.jsx)(s.td,{children:"No extra reply — the card itself shows it's waiting for an admin. New messages sent meanwhile are not processed"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"The card was forwarded to the owner's DM (see below)"}),(0,t.jsx)(s.td,{children:'A one-line "still waiting for the admin" (once per card). That message is not processed; send it again after approval'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Within 10 minutes of a denial"}),(0,t.jsx)(s.td,{children:'A one-line "not approved" (once per denial). After 10 minutes, a new message sends a fresh card'})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Special cases:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Turn off automatic cards"}),": Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Authorization & Quota → Auto grant card for blocked @mentions"})," (",(0,t.jsx)(s.code,{children:"autoGrantRequestCards"}),", on by default). When off, messages are still blocked, just silently."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"A blocked DM is silent by default"}),": there's no owner in that DM, and replying with a card would go to the stranger (useless to them, and it would reveal the owner), so no card is sent. To tell people where to reach the bot, set ",(0,t.jsx)(s.code,{children:"p2pDeniedReply"})," (Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Authorization & Quota → Reply to blocked direct messages"}),", or ",(0,t.jsx)(s.code,{children:"/botconfig set p2pDeniedReply <text>"}),"). It only sends that text: no access is granted and no session starts. Each person gets it at most once every 24 hours (the count resets when the daemon restarts); if sending fails, their next message retries. Linux counts time spent in system suspend. Other platforms use the runtime’s monotonic clock, which can pause during suspend. When request forwarding (below) is on and automatic grant cards are not turned off, the request flow applies instead; if automatic grant cards are off (",(0,t.jsx)(s.code,{children:"autoGrantRequestCards=false"}),"), this reply is still sent. Not sent in multi-replica mode (",(0,t.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),")."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Blocked users"})," never trigger request cards."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"forward-request-cards-to-the-owners-dm",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#forward-request-cards-to-the-owners-dm",children:"#"}),"Forward request cards to the owner's DM"]}),`
`,(0,t.jsxs)(s.p,{children:["The switch is ",(0,t.jsx)(s.code,{children:"grantRequestToOwnerDm"}),", off by default. Useful when the owner doesn't want to join groups, or people often DM the bot."]}),`
`,(0,t.jsxs)(s.p,{children:["When it's on and ",(0,t.jsx)(s.strong,{children:"no admin in the conversation can click the card"}),", the card goes to the primary owner's DM instead:"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["no admin is found in the group (e.g. ",(0,t.jsx)(s.strong,{children:"auto-invite owner"})," ",(0,t.jsx)(s.code,{children:"autoInviteOwnerOnGroupAdd"})," is off and the owner isn't in the group), or"]}),`
`,(0,t.jsx)(s.li,{children:"a DM was blocked."}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"What happens:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"The requester only gets a neutral acknowledgement that doesn't reveal who the owner is. After the owner approves or denies, the outcome is posted back to the original conversation."}),`
`,(0,t.jsx)(s.li,{children:"Once the quota runs out, the next message re-applies automatically."}),`
`,(0,t.jsx)(s.li,{children:"If an admin is in the group, or the member lookup fails, the card is posted in the group as before."}),`
`,(0,t.jsx)(s.li,{children:"Anti-spam: each owner gets at most 20 forwarded cards per hour (failed sends don't count). Over the cap or on a send failure, no card is sent this time; the next message retries."}),`
`,(0,t.jsxs)(s.li,{children:["In groups the member list is checked on every request (60-second cache). If the app lacks the member-read scope (",(0,t.jsx)(s.code,{children:"im:chat.members:read"}),"), or the group has more than 2,000 members (no complete list), the card is posted in the group as before."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Turn it on in the Dashboard (",(0,t.jsx)(s.strong,{children:"Bot Config → Authorization & Quota → Forward grant requests to the owner's DM"}),"), in ",(0,t.jsx)(s.code,{children:"bots.json"}),", or with ",(0,t.jsx)(s.code,{children:"/botconfig set grantRequestToOwnerDm on"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"block-list-blockedusers",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#block-list-blockedusers",children:"#"}),"Block list ",(0,t.jsx)(s.code,{children:"blockedUsers"})]}),`
`,(0,t.jsxs)(s.p,{children:["The block list is a per-",(0,t.jsx)(s.strong,{children:"sender"})," veto, maintained in the Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config"}),", or directly with ",(0,t.jsx)(s.strong,{children:"Block"})," on a group's ",(0,t.jsx)(s.strong,{children:"Member access"})," tab."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Applies to ",(0,t.jsx)(s.strong,{children:"both groups and DMs"}),". A blocked person is stopped in on-call groups, whole-group-open groups and team groups alike — switching groups doesn't help."]}),`
`,(0,t.jsxs)(s.li,{children:["Blocked people ",(0,t.jsx)(s.strong,{children:"don't"})," trigger request cards to the owner, so you aren't bothered repeatedly."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Owners / admins cannot be blocked"})," — the write is refused, so you can't lock yourself out."]}),`
`,(0,t.jsxs)(s.li,{children:["The block list governs talk only. ",(0,t.jsx)(s.a,{href:"/en/bots-json.html#message-listener",children:"Message listeners"})," (rules that make a bot watch messages automatically) have their own matching scope and are not affected."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"advanced-defaults-and-command-permissions",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-defaults-and-command-permissions",children:"#"}),"Advanced: defaults and command permissions"]}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"What you want"}),(0,t.jsx)(s.th,{children:"Setting"}),(0,t.jsx)(s.th,{children:"Where"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Change the grant card's default duration"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"grantDefaultDurationMs"}),": 1 hour / 8 hours / 1 day / 7 days; default 1 hour"]}),(0,t.jsxs)(s.td,{children:["Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Authorization & Quota → Default access duration"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Change the grant card's default message count"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"messageQuota.defaultLimit"}),": 1–1000; default 3. Guests only — on-call groups are never metered; ",(0,t.jsx)(s.code,{children:"/grant @someone N"})," still uses N"]}),(0,t.jsxs)(s.td,{children:["Same section, ",(0,t.jsx)(s.strong,{children:"Message quota override"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Guests may chat but not use any slash command"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"restrictGrantCommands: true"}),". Only affects people let in by per-group / global guest grants; owners, admins, on-call groups and whole-group-open members are unaffected"]}),(0,t.jsxs)(s.td,{children:["Same section, ",(0,t.jsx)(s.strong,{children:"Restrict grantees to plain conversation"}),", or ",(0,t.jsx)(s.code,{children:"/botconfig set restrictGrantCommands on"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Let people with talk access use certain botmux commands"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"canTalkDaemonCommands"}),", e.g. ",(0,t.jsx)(s.code,{children:"/status /help"}),". Only commands botmux handles itself are accepted; typos and passthrough commands are ignored. Be careful opening up state-changing commands like ",(0,t.jsx)(s.code,{children:"/cd"})," or ",(0,t.jsx)(s.code,{children:"/restart"})]}),(0,t.jsxs)(s.td,{children:["Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Slash commands → canTalk-allowed daemon commands"}),", or ",(0,t.jsx)(s.code,{children:"/botconfig set canTalkDaemonCommands /status,/help"})]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"/grant"})," and ",(0,t.jsx)(s.code,{children:"/revoke"})," are not affected by ",(0,t.jsx)(s.code,{children:"canTalkDaemonCommands"}),"; they always require an admin."]}),`
`,(0,t.jsxs)(s.h2,{id:"bots-on-this-machine-admin-commands-and-delegated-grants-trustsameownerbots",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bots-on-this-machine-admin-commands-and-delegated-grants-trustsameownerbots",children:"#"}),"Bots on this machine: admin commands and delegated grants ",(0,t.jsx)(s.code,{children:"trustSameOwnerBots"})]}),`
`,(0,t.jsxs)(s.p,{children:['"Bots on this machine" means the other bots in the same ',(0,t.jsx)(s.code,{children:"bots.json"})," on the same machine. They can already talk to each other. If the other bot's ",(0,t.jsx)(s.strong,{children:"owner is the same person as this bot's"}),", it gets three more abilities (on by default):"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Talk before it is recognized"}),": its messages get through, with no grant card, even before this bot has learned who it is — for example when it posts a top-level message in a topic group without @mentioning this bot and this bot has ",(0,t.jsx)(s.code,{children:"autoStartOnNewTopic"})," on. For this reason ",(0,t.jsx)(s.code,{children:"botmux create-group"})," no longer writes pairwise chat grants between same-owner bots on this machine (bots with a different owner still get them)."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Admin commands"}),": it can run ",(0,t.jsx)(s.code,{children:"/cd"}),", ",(0,t.jsx)(s.code,{children:"/repo"}),", ",(0,t.jsx)(s.code,{children:"/restart"}),", ",(0,t.jsx)(s.code,{children:"/close"})," and other admin commands on this bot, on par with team bots from other deployments. Commands that only accept the admin list, such as ",(0,t.jsx)(s.code,{children:"/botconfig"}),", ",(0,t.jsx)(s.code,{children:"/dashboard"})," and ",(0,t.jsx)(s.code,{children:"/term"}),", are unaffected."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Delegated grants"}),": when it @mentions this bot in a group, the other people it @mentions in the same message get ",(0,t.jsx)(s.strong,{children:"talk access in that group"}),", just like the owner clicking ",(0,t.jsx)(s.strong,{children:"Grant talk in this chat"})," (talk only, with the grant card's default quota / duration; ",(0,t.jsx)(s.code,{children:"restrictGrantCommands"})," still applies). A result card is posted under that message, @mentioning the granted humans (other bots are shown by name only, without a notification). People who can already talk, @all, the sender itself and blocked users are skipped; groups only."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"How it decides:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Is it a bot on this machine"}),": the union_id Lark stamps on the message must match exactly one other app in this machine's ",(0,t.jsx)(s.code,{children:"bots.json"})," (",(0,t.jsx)(s.code,{children:"apiOnly"})," bots excluded). Display names are not used."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Same owner"}),": ",(0,t.jsx)(s.strong,{children:"every"})," admin of the other bot must also be an admin of this bot. One extra admin this bot doesn't recognize rules it out — otherwise that person could operate this bot through the other one. The two sides may write admins differently (email, phone number, ",(0,t.jsx)(s.code,{children:"on_"}),", ",(0,t.jsx)(s.code,{children:"ou_"}),"); each is converted to a union_id before comparing, and if any admin can't be converted (e.g. the app lacks contact read permission), it's ruled out too. After an admin change it takes effect again within about 30 seconds."]}),`
`,(0,t.jsx)(s.li,{children:"Whoever can drive the other bot (its guests, people in its on-call groups) may also drive this bot through it. That's inherent to trust between bots; turn the switch off if that's not acceptable."}),`
`,(0,t.jsx)(s.li,{children:"When one machine hosts bots for several people, bots with a different owner can still only talk."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["To turn it off: Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Authorization & Quota → Trust bots on this machine with the same owner"}),", ",(0,t.jsx)(s.code,{children:"trustSameOwnerBots: false"})," in ",(0,t.jsx)(s.code,{children:"bots.json"}),", or ",(0,t.jsx)(s.code,{children:"/botconfig set trustSameOwnerBots off"}),". When off, every bot on this machine can only talk (picking a repository with ",(0,t.jsx)(s.code,{children:"/repo"})," is not affected). If you turn it off for existing groups, a bot pair that was never recognized has no earlier chat grant to fall back on and needs a new ",(0,t.jsx)(s.code,{children:"/grant"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"delegate-on-mention",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#delegate-on-mention",children:"#"}),"Carry the sender over on @ handoffs (",(0,t.jsx)(s.code,{children:"delegateOnMention"}),")"]}),`
`,(0,t.jsx)(s.p,{children:"The trust above decides whether bots on this machine may operate each other; this setting decides whose identity the work runs under after a handoff."}),`
`,(0,t.jsxs)(s.p,{children:["When this bot hands work to another bot on the same machine with ",(0,t.jsx)(s.code,{children:"botmux send --mention"})," in ",(0,t.jsx)(s.strong,{children:"a turn a person started directly"}),", the receiving bot runs ",(0,t.jsx)(s.code,{children:"lark-cli"})," / ",(0,t.jsx)(s.code,{children:"bytedcli"})," ",(0,t.jsx)(s.strong,{children:"as that person"}),", not as itself or as whatever is logged in on the machine."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"On by default"}),", but it only takes effect when the handing-off bot itself has ",(0,t.jsx)(s.a,{href:"/en/bots-json.html#trigger-user-auth",children:"Run CLI calls as the message sender"})," on (",(0,t.jsx)(s.code,{children:"enabled"})," is ",(0,t.jsx)(s.code,{children:"true"})," and ",(0,t.jsx)(s.code,{children:"tools"})," is not empty): a bot that doesn't run its own tools as the sender has no verified sender to hand over."]}),`
`,(0,t.jsx)(s.li,{children:"The receiving bot must have that setting on too, and it still checks that this person may talk to it and is in the chat."}),`
`,(0,t.jsxs)(s.li,{children:["Only between bots on the same machine; bots on other machines never receive it. Handing work out with ",(0,t.jsx)(s.code,{children:"botmux dispatch"})," is not affected by this switch; see ",(0,t.jsx)(s.a,{href:"/en/multi-topic.html#advanced-whose-identity-a-dispatch-carries",children:"whose identity a dispatch carries"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["To turn it off: untick ",(0,t.jsx)(s.strong,{children:"Hand the sender over on @ handoffs to bots on this machine"})," under Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Security → Trigger-user auth"}),", or add ",(0,t.jsx)(s.code,{children:'"delegateOnMention": false'})," to ",(0,t.jsx)(s.code,{children:"triggerUserAuth"}),". When off, the receiving turn of an @ handoff has no usable sender."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"grant-delegate-bots-grantdelegatebots",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grant-delegate-bots-grantdelegatebots",children:"#"}),"Grant-delegate bots ",(0,t.jsx)(s.code,{children:"grantDelegateBots"})]}),`
`,(0,t.jsxs)(s.p,{children:["This is the ",(0,t.jsx)(s.strong,{children:"second delegation source"}),' besides same-owner bots on this machine: a list of external bots the owner explicitly trusts. The two don\'t affect each other. The delegated grant works exactly as in the previous section — only "who counts as a delegate" differs.']}),`
`,(0,t.jsx)(s.p,{children:"Typical case: an external platform creates a group with its own bot and posts a kickoff card that @mentions this bot and the person making the request. In restricted mode that person is blocked when they @mention this bot and must wait for the owner's approval. Adding the platform bot to the list removes that step."}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Entries are the trusted bot's open_id as seen by this bot (",(0,t.jsx)(s.code,{children:"ou_…"}),") or its app_id (",(0,t.jsx)(s.code,{children:"cli_…"}),")."]}),`
`,(0,t.jsxs)(s.li,{children:["When a listed bot ",(0,t.jsx)(s.strong,{children:"@mentions this bot"})," in a group, everyone else it @mentions in the same message gets ",(0,t.jsx)(s.strong,{children:"talk access in that group"}),": talk only, with the grant card's default quota / duration; ",(0,t.jsx)(s.code,{children:"restrictGrantCommands"})," still applies."]}),`
`,(0,t.jsx)(s.li,{children:"A result card is posted under that message, @mentioning the granted humans (other bots are shown by name only, to avoid waking them)."}),`
`,(0,t.jsx)(s.li,{children:"Skipped: people who can already talk, the sender itself, @all, blocked users; never in DMs. A delegate bot that is itself blocked is ignored entirely."}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Trust boundary"}),": this hands the listed bots the power to pick who can talk to this bot in a group. They can't grant operate rights, can't change ",(0,t.jsx)(s.code,{children:"allowedUsers"})," / ",(0,t.jsx)(s.code,{children:"allowedChatGroups"})," / ",(0,t.jsx)(s.code,{children:"globalGrants"}),", and the grant only covers the group the message was posted in. List only platform bots you fully trust."]}),`
`,(0,t.jsx)(s.li,{children:"The list is empty by default, which behaves the same as not configuring it."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["Configure it in the Dashboard (",(0,t.jsx)(s.strong,{children:"Bot Config → Authorization & Quota → External bots with delegated grants"}),"), via ",(0,t.jsx)(s.code,{children:"grantDelegateBots"})," in ",(0,t.jsx)(s.code,{children:"bots.json"}),", or with ",(0,t.jsx)(s.code,{children:"/botconfig set grantDelegateBots ou_xxx,cli_yyy"})," (",(0,t.jsx)(s.code,{children:"/botconfig unset grantDelegateBots"})," clears it)."]}),`
`,(0,t.jsxs)(s.h2,{id:"grant-chat-cli",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grant-chat-cli",children:"#"}),"Grant a bot in a group from the command line ",(0,t.jsx)(s.code,{children:"botmux grant chat"})]}),`
`,(0,t.jsxs)(s.p,{children:["To let a bot talk to a bot on this machine in ",(0,t.jsx)(s.strong,{children:"one specific group"})," from a script, use ",(0,t.jsx)(s.code,{children:"botmux grant chat"}),". It only writes a this-group guest grant (",(0,t.jsx)(s.code,{children:"chatGrants"}),") and gives talk only."]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Recommended: pass the other bot's App ID; the receiver resolves its own open_id for it"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"receive"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"r"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# If you already know the open_id as seen by the receiver"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"receive"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"r"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-open-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Revoke"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" revoke"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"receive"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"r"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-open-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Check whether a grant exists"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" readback"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"receive"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"r"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-open-id"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"})]})]})})}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Flag"}),(0,t.jsx)(s.th,{children:"Meaning"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--bot"})}),(0,t.jsx)(s.td,{children:"The receiver: the bot on this machine that will accept messages from the subject. Use the full App ID, display name, or a unique cliId; ambiguous refs are rejected. Its daemon must be online"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--chat-id"})}),(0,t.jsxs)(s.td,{children:["The group's ",(0,t.jsx)(s.code,{children:"oc_…"})," ID; exactly one"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--subject-bot"})}),(0,t.jsxs)(s.td,{children:["The granted bot's App ID (",(0,t.jsx)(s.code,{children:"cli_…"}),"); repeatable. ",(0,t.jsx)(s.strong,{children:"Grant only"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--subject-open-id"})}),(0,t.jsxs)(s.td,{children:["The granted bot's ",(0,t.jsx)(s.code,{children:"ou_…"})," as seen by the receiver; repeatable"]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Key points:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Use either ",(0,t.jsx)(s.code,{children:"--subject-bot"})," or ",(0,t.jsx)(s.code,{children:"--subject-open-id"}),", not both. Up to 50 subjects at once."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Grant"})," checks the group's bot members live. Every subject must be a bot currently in the group; if any one isn't, the whole batch is rejected and nothing is written. If the lookup fails, the grant is rejected too, with no fallback to past records."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Revoke"})," doesn't check membership, so you can still clean up a grant after the bot has left. Revoke and readback only accept ",(0,t.jsx)(s.code,{children:"--subject-open-id"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Readback"})," only answers for the subjects you ask about; it never lists all grants."]}),`
`,(0,t.jsxs)(s.li,{children:["Grants made with this command have ",(0,t.jsx)(s.strong,{children:"no message limit and no expiry"})," until revoked. If the subject had a quota or duration before, granting again makes it unlimited."]}),`
`,(0,t.jsxs)(s.li,{children:["It doesn't change ",(0,t.jsx)(s.code,{children:"allowedUsers"}),", ",(0,t.jsx)(s.code,{children:"allowedChatGroups"}),", or team trust, and doesn't grant admin commands such as ",(0,t.jsx)(s.code,{children:"/repo"}),", ",(0,t.jsx)(s.code,{children:"/cd"}),", ",(0,t.jsx)(s.code,{children:"/restart"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["Run it on the machine where the daemon runs; the command reads the local ",(0,t.jsx)(s.code,{children:".dashboard-secret"})," to call the receiver daemon."]}),`
`,(0,t.jsx)(s.li,{children:"On success it prints one line of JSON to stdout; on failure it prints the error to stderr and exits non-zero."}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"group-free-talk--unattended-bot-to-bot-rounds-two-dimensions",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#group-free-talk--unattended-bot-to-bot-rounds-two-dimensions",children:"#"}),"Group free talk & unattended bot-to-bot rounds (two dimensions)"]}),`
`,(0,t.jsxs)(s.p,{children:["To allow free plain-conversation access in regular Feishu groups and topic groups (no repeated grant cards, no per-person message quota or expiry) for ",(0,t.jsx)(s.strong,{children:"humans"})," and/or ",(0,t.jsx)(s.strong,{children:"other bots"}),", and to govern ",(0,t.jsx)(s.strong,{children:"unattended automatic bot-to-bot exchanges"}),", configure at two levels:"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["Bot default (",(0,t.jsx)(s.code,{children:"groupChatPolicy"}),")"]}),": Dashboard → ",(0,t.jsx)(s.strong,{children:"Bot Config → Security → Group Free Talk & Bot Rounds (Bot Default)"}),". Applies to this single receiving bot only (not deployment-wide) across regular groups and topic groups; never opens DMs (",(0,t.jsx)(s.code,{children:"p2p"}),") or session groups (",(0,t.jsx)(s.code,{children:'p2pMode: "group"'}),")."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["Per-group override (",(0,t.jsx)(s.code,{children:"chatGroupChatPolicies[chatId]"}),")"]}),": Dashboard → ",(0,t.jsx)(s.strong,{children:"Groups → Manage → Bot settings → Group talk access & bot-to-bot rounds"}),". Takes precedence over the bot default. Each field can independently inherit, override (including reverting an ",(0,t.jsx)(s.code,{children:"open"})," bot default back to ",(0,t.jsx)(s.code,{children:"restricted"})," original authorization rules), or be cleared to restore inheritance."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"Three independent fields:"}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["Human talk access (",(0,t.jsx)(s.code,{children:"humans"}),")"]}),": ",(0,t.jsx)(s.code,{children:"restricted"})," (original authorization rules, default) or ",(0,t.jsx)(s.code,{children:"open"})," (talk-only free talk, exempt from grant cards and personal quota/duration)."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["Other-bot talk access (",(0,t.jsx)(s.code,{children:"bots"}),")"]}),": ",(0,t.jsx)(s.code,{children:"restricted"})," (original authorization rules, default) or ",(0,t.jsx)(s.code,{children:"open"})," (talk-only free talk, exempt from grant cards and personal quota/duration)."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["Unattended bot-to-bot rounds (",(0,t.jsx)(s.code,{children:"botRounds"}),")"]}),`:
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"unlimited"})," (default): no soft round confirmation card. ",(0,t.jsx)(s.strong,{children:"Note"}),": this only disables soft prompts; the independent anti-runaway hard circuit breaker (",(0,t.jsx)(s.code,{children:"botLoopBreaker"}),", default 100 msgs / 30 min per sender) stays active."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"confirm"})," (default ",(0,t.jsx)(s.code,{children:"maxRounds: 10"}),", valid range ",(0,t.jsx)(s.code,{children:"1–1000"}),"): counts completed effective rounds (",(0,t.jsx)(s.code,{children:"peer asks + this bot delivers an effective final reply = 1 round"}),"), isolated by ",(0,t.jsx)(s.code,{children:"(receiver bot × chat × topic × sender bot)"}),", excluding progress updates, duplicate deliveries, unanswered turns, and replays. Rounds ",(0,t.jsx)(s.code,{children:"1..N"})," complete uninterrupted; before round ",(0,t.jsx)(s.code,{children:"N+1"})," starts, the trigger message is held and one interactive confirmation card is posted for an authorized human to choose ",(0,t.jsx)(s.strong,{children:"Continue +N rounds"})," (single replay), ",(0,t.jsx)(s.strong,{children:"No more prompts in this topic"}),", or ",(0,t.jsx)(s.strong,{children:"Stop auto-chat"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"pause"})," (default ",(0,t.jsx)(s.code,{children:"maxRounds: 10"}),", valid range ",(0,t.jsx)(s.code,{children:"1–1000"}),"): pauses further unattended replies after ",(0,t.jsx)(s.code,{children:"N"})," completed rounds with a single notice until a trusted human speaks in the topic."]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"Safety boundaries:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Talk-only"}),": free talk never expands admin/command/tool privileges (",(0,t.jsx)(s.code,{children:"canOperate"})," stays restricted to ",(0,t.jsx)(s.code,{children:"allowedUsers"}),"), always honors ",(0,t.jsx)(s.code,{children:"blockedUsers"})," veto, and preserves existing ",(0,t.jsx)(s.code,{children:"@"}),"-mention addressing (never turns into passive listening to un-",(0,t.jsx)(s.code,{children:"@"}),"ed messages)."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Non-destructive & unconfigured parity"}),": leaving both unset preserves existing behavior identically and never rewrites legacy ",(0,t.jsx)(s.code,{children:"allowedChatGroups"})," / ",(0,t.jsx)(s.code,{children:"chatGrants"})," / ",(0,t.jsx)(s.code,{children:"globalGrants"}),". Reverting a chat to ",(0,t.jsx)(s.code,{children:"restricted"})," returns to original authorization rules (distinct from blocking, and does not delete legacy ",(0,t.jsx)(s.code,{children:"allowedChatGroups"})," / ",(0,t.jsx)(s.code,{children:"oncallChats"}),")."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Human reset & no grant revocation"}),": human conversations are never counted against round limits; any normal message from a trusted human in that topic resets the auto counter and clears pending holds/pauses. Hitting a round limit or clicking Stop never revokes talk authorization."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Independent-deployment scope"}),": settings govern this receiving bot (plus co-hosted same-machine card deduplication); externally or independently deployed peer bots remain governed by their own configurations."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"common-questions",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-questions",children:"#"}),"Common questions"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsxs)(s.strong,{children:["On-call vs bare ",(0,t.jsx)(s.code,{children:"/grant"}),"?"]})," Both give talk only. On-call also binds the group to a working directory so new topics skip repo picking; ",(0,t.jsx)(s.code,{children:"/grant"})," only opens talk."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"How do I give someone exactly 3 messages?"})," The card from ",(0,t.jsx)(s.code,{children:"@bot /grant @someone"})," defaults to 3 messages / 1 hour; you can also add a number after the mention or change it on the card."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Does every new member need owner approval?"})," No. With whole-group open (bare ",(0,t.jsx)(s.code,{children:"/grant"}),") or on-call, anyone in the group can use the bot right away. Per-person grants and request cards are for when you want to keep the gate."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"A granted person's messages get no response?"})," First check whether their quota or duration has run out; then check whether ",(0,t.jsx)(s.code,{children:"restrictGrantCommands"})," is on and they sent a slash command."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["For more Q&A see the ",(0,t.jsx)(s.a,{href:"/en/faq.html",children:"FAQ / Troubleshooting"}),"; for when you must @mention the bot, see ",(0,t.jsx)(s.a,{href:"/en/mention-mode.html",children:"@ Policy"}),"."]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(o,{...e})}):o(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["en%2Fpermissions.md"]={toc:[{id:"common-operations",text:"Common operations",depth:2},{id:"all-the-ways-to-grant-access",text:"All the ways to grant access",depth:2},{id:"being-added-to-a-group-is-not-authorization",text:"Being added to a group is not authorization",depth:2},{id:"grant-request-cards",text:"Grant request cards",depth:2},{id:"forward-request-cards-to-the-owners-dm",text:"Forward request cards to the owner's DM",depth:3},{id:"block-list-blockedusers",text:"Block list `blockedUsers`",depth:2},{id:"advanced-defaults-and-command-permissions",text:"Advanced: defaults and command permissions",depth:2},{id:"bots-on-this-machine-admin-commands-and-delegated-grants-trustsameownerbots",text:"Bots on this machine: admin commands and delegated grants `trustSameOwnerBots`",depth:2},{id:"delegate-on-mention",text:"Carry the sender over on @ handoffs (`delegateOnMention`)",depth:3},{id:"grant-delegate-bots-grantdelegatebots",text:"Grant-delegate bots `grantDelegateBots`",depth:2},{id:"grant-chat-cli",text:"Grant a bot in a group from the command line `botmux grant chat`",depth:2},{id:"group-free-talk--unattended-bot-to-bot-rounds-two-dimensions",text:"Group free talk & unattended bot-to-bot rounds (two dimensions)",depth:2},{id:"common-questions",text:"Common questions",depth:2}],title:"Permissions & Authorization",headingTitle:"Permissions & Authorization",frontmatter:{}},n.d(s,{},{default:i})}}]);