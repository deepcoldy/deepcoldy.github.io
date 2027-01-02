"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["yl"],{uz(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function o(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"botsjson-configuration",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botsjson-configuration",children:"#"}),"bots.json Configuration"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"~/.botmux/bots.json"})," is the bot configuration file. It is an array, and each entry is one bot. Each bot runs in its own daemon process."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"larkAppId"})," and ",(0,r.jsx)(s.code,{children:"larkAppSecret"})," are all you need to get started. Every other field is optional; add them as you need them."]}),`
`,(0,r.jsxs)(s.h2,{id:"how-to-change-the-config",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-change-the-config",children:"#"}),"How to change the config"]}),`
`,(0,r.jsxs)(s.p,{children:["All three ways edit the same ",(0,r.jsx)(s.code,{children:"bots.json"}),". Use whichever is handy:"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Way"}),(0,r.jsx)(s.th,{children:"Good for"}),(0,r.jsx)(s.th,{children:"Takes effect"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:'Dashboard "Bot Config" page'}),(0,r.jsx)(s.td,{children:"Day-to-day changes (recommended)"}),(0,r.jsx)(s.td,{children:"Most settings apply on save; a few (CLI, environment variables) apply to new sessions"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Send ",(0,r.jsx)(s.code,{children:"/botconfig set <field> <value>"})," in Feishu"]}),(0,r.jsx)(s.td,{children:"Changing one thing from a chat"}),(0,r.jsxs)(s.td,{children:["Same as above; ",(0,r.jsx)(s.code,{children:"/botconfig help"})," lists the fields you can change, ",(0,r.jsx)(s.code,{children:"/botconfig get"})," shows current values"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Edit the file by hand"}),(0,r.jsx)(s.td,{children:"Bulk edits, advanced fields"}),(0,r.jsxs)(s.td,{children:["Run ",(0,r.jsx)(s.code,{children:"botmux restart"})," afterwards"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["To create your first bot, run ",(0,r.jsx)(s.code,{children:"botmux setup"}),". It walks you through it and writes this file for you."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["File location: the path in the ",(0,r.jsx)(s.code,{children:"BOTS_CONFIG"})," environment variable if set, otherwise ",(0,r.jsx)(s.code,{children:"~/.botmux/bots.json"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["This page covers per-bot settings only. Machine-wide switches such as auto-update, idle cleanup and the global layer of session environment variables live in ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"}),"; see ",(0,r.jsx)(s.a,{href:"/en/global-settings.html",children:"Global settings"}),"."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/codex-compatible-runtime-dashboard.png",alt:'Dashboard "Bot Config" page with five tabs: Common / Sessions / Permissions & Security / Message Cards / Advanced'})}),`
`,(0,r.jsxs)(s.h2,{id:"examples",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#examples",children:"#"}),"Examples"]}),`
`,(0,r.jsx)(s.p,{children:"Minimal config:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"larkAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "larkAppSecret"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Two bots, one on Claude Code and one on Codex:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_bot1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppSecret"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "secret_1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-main"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sonnet"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "lang"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "workingDir"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "allowedUsers"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"alice@company.com"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "allowedChatGroups"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"oc_xxx_team"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "p2pOpen"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oncallChats"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx_oncall"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "workingDir"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects/foo"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_bot2"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppSecret"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "secret_2"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "gpt-5-codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "workingDir"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/work"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "autoStartOnNewTopic"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"want-to-do-x--which-field",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#want-to-do-x--which-field",children:"#"}),"Want to do X → which field"]}),`









































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"What you want"}),(0,r.jsx)(s.th,{children:"Field"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Switch CLI / model"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"cliId"}),", ",(0,r.jsx)(s.code,{children:"model"}),", ",(0,r.jsx)(s.code,{children:"reasoningEffort"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Run a bot on GLM or a third-party model provider"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"env"})," (see ",(0,r.jsx)(s.a,{href:"#glm-provider",children:"GLM / third-party providers"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Open new topics straight in one directory, no repo picker card"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"defaultWorkingDir"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Choose who the admins are"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"allowedUsers"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Let everyone in a group talk to the bot"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"allowedChatGroups"})," or ",(0,r.jsx)(s.code,{children:"oncallChats"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Let anyone DM the bot"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"p2pOpen"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Block someone"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"blockedUsers"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Limit which files the agent can read and write"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"sandbox"})," (see ",(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"File sandbox"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The live card is too noisy"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"disableStreamingCard"}),", ",(0,r.jsx)(s.code,{children:"hiddenStreamingCardButtons"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Keep host paths and local addresses out of replies for a bot others use"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"hideLocalAddresses"})," (see ",(0,r.jsx)(s.a,{href:"#hide-local-addresses",children:"Hide development host addresses"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Let the model choose plain text, rich text or a card"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"adaptiveReplies: true"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"One card per turn for both progress and answer"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'replyCardMode: "unified"'})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Start working without being @-mentioned"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"autoStartOnNewTopic"}),", ",(0,r.jsx)(s.code,{children:"autoStartOnGroupJoin"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"DM the owner a welcome message when the bot first comes online"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"welcomeMessage"})," (see ",(0,r.jsx)(s.a,{href:"#welcome-message",children:"Welcome message"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Watch an alert group and handle every alert"}),(0,r.jsxs)(s.td,{children:["Group message listener (see ",(0,r.jsx)(s.a,{href:"#message-listener",children:"Group message listener"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Continue on another CLI / model when quota runs out"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"quotaFallbackChain"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Hand off to another bot when quota runs out"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"quotaFallbackBot"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Stop botmux from adding anything to the prompt"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'promptInjection: "none"'})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Control how much memory sessions use"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"maxLiveWorkers"}),", ",(0,r.jsx)(s.code,{children:"idleSuspendMinutes"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Track spend and get budget alerts"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"pricing"}),", ",(0,r.jsx)(s.code,{children:"budget"})," (see ",(0,r.jsx)(s.a,{href:"#budget",children:"Spend and budget"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Remind the owner when a session keeps waiting on a person"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"sessionOwnerReminder"})," (see ",(0,r.jsx)(s.a,{href:"#reminders",children:"Waiting and no-progress reminders"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Use international Lark"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'brand: "lark"'})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Route only this Bot through a custom OpenAPI gateway"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"openApiBaseUrl"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Temporarily disable a Bot while preserving its array slot"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"disabled: true"})," (see ",(0,r.jsx)(s.a,{href:"#disabling-one-bot",children:"Disabling one Bot"}),")"]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"required",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#required",children:"#"}),"Required"]}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"larkAppId"})}),(0,r.jsx)(s.td,{children:"Feishu app App ID"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"larkAppSecret"})}),(0,r.jsx)(s.td,{children:"Feishu app App Secret"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["The optional ",(0,r.jsx)(s.code,{children:"brand"})," says which platform the app belongs to: ",(0,r.jsx)(s.code,{children:"feishu"})," (default, Feishu in China) or ",(0,r.jsx)(s.code,{children:"lark"})," (international Lark). API hosts and authorization links follow it. ",(0,r.jsx)(s.code,{children:"botmux setup"})," detects it and writes it for you. A bot is bound to one tenant; to switch platforms, set up another bot."]}),`
`,(0,r.jsxs)(s.p,{children:["The optional ",(0,r.jsx)(s.code,{children:"openApiBaseUrl"})," overrides OpenAPI and WS handshake origins for this Bot only, for example ",(0,r.jsx)(s.code,{children:'"openApiBaseUrl": "https://open-api.example.com"'}),". It takes precedence over brand environment variables, user global settings, and platform defaults without affecting other Bots or the official console host. Use ",(0,r.jsx)(s.code,{children:"/botconfig set openApiBaseUrl https://open-api.example.com"})," to set it and ",(0,r.jsx)(s.code,{children:"/botconfig unset openApiBaseUrl"})," to clear it. Saving hot-switches Client/WSClient immediately without restarting or interrupting sessions; manual ",(0,r.jsx)(s.code,{children:"bots.json"})," edits are picked up by the daemon's 30-second reconciliation. See ",(0,r.jsx)(s.a,{href:"/en/global-settings.html#custom-openapi-base-urls",children:"Global settings"})," for full precedence and URL validation."]}),`
`,(0,r.jsxs)(s.h2,{id:"disabling-one-bot",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#disabling-one-bot",children:"#"}),"Disabling one Bot"]}),`
`,(0,r.jsxs)(s.p,{children:["Add ",(0,r.jsx)(s.code,{children:'"disabled": true'})," to the entry and run ",(0,r.jsx)(s.code,{children:"botmux restart"}),". The supervisor's start, restart and watchdog paths will not launch that Bot, and ",(0,r.jsx)(s.code,{children:"botmux start-bot"})," cannot override the flag. Remove the field or set it to ",(0,r.jsx)(s.code,{children:"false"}),", then restart to enable it again."]}),`
`,(0,r.jsxs)(s.p,{children:["Disabling affects process launch only: the entry and its credentials stay in place. It keeps its original array index, so later Bots keep the same ",(0,r.jsx)(s.code,{children:"BOTMUX_BOT_INDEX"}),", default process name (",(0,r.jsx)(s.code,{children:"botmux-<index>"}),") and log filenames. A disabled row with stale credentials or a removed CLI also does not block startup preflight for the other Bots."]}),`
`,(0,r.jsxs)(s.p,{children:["This is different from ",(0,r.jsx)(s.code,{children:"apiOnly"}),": ",(0,r.jsx)(s.code,{children:"apiOnly: true"})," still starts a core-only daemon and serves its HTTP control API, but does not connect to Feishu; ",(0,r.jsx)(s.code,{children:"disabled: true"})," starts no Bot daemon at all."]}),`
`,(0,r.jsxs)(s.h2,{id:"cli-and-model",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-and-model",children:"#"}),"CLI and model"]}),`





















































































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"name"})}),(0,r.jsxs)(s.td,{children:["Process name suffix: ",(0,r.jsx)(s.code,{children:"claude-main"})," gives the process ",(0,r.jsx)(s.code,{children:"botmux-claude-main"}),". Defaults to ",(0,r.jsx)(s.code,{children:"botmux-<index>"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"displayName"})}),(0,r.jsx)(s.td,{children:"Nickname shown in the Dashboard. Display only; it does not rename the app in Feishu"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cliId"})}),(0,r.jsxs)(s.td,{children:["Which CLI to run. Defaults to ",(0,r.jsx)(s.code,{children:"claude-code"}),". See ",(0,r.jsx)(s.a,{href:"/en/adapters.html",children:"Multi-CLI adapters"})," for the options. ",(0,r.jsx)(s.code,{children:"gemini"})," has been removed: a bot still set to ",(0,r.jsx)(s.code,{children:'"gemini"'})," refuses to start and tells you to switch to ",(0,r.jsx)(s.code,{children:'"antigravity"'})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"model"})}),(0,r.jsxs)(s.td,{children:["Model passed to the CLI at launch (e.g. ",(0,r.jsx)(s.code,{children:"claude --model opus"}),"); empty means the CLI's own default. Several bots on the same CLI can run different models. It is read every time a session starts or resumes, so after a change, existing sessions without a per-group model pick up the new model on their next resume"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"customModels"})}),(0,r.jsxs)(s.td,{children:["Up to 50 extra model IDs for the Feishu pickers in ",(0,r.jsx)(s.code,{children:"/models"}),", ",(0,r.jsx)(s.code,{children:"/models default"}),", ",(0,r.jsx)(s.code,{children:"/botconfig"}),", and the reply-card model menu. For example, ",(0,r.jsx)(s.code,{children:'["gateway/model-v2:1"]'}),". IDs are case-sensitive, start with an ASCII letter or digit, support ",(0,r.jsx)(s.code,{children:"."}),", ",(0,r.jsx)(s.code,{children:"_"}),", ",(0,r.jsx)(s.code,{children:":"}),", ",(0,r.jsx)(s.code,{children:"/"}),", and ",(0,r.jsx)(s.code,{children:"-"}),", and are limited to 64 characters. List models your CLI or gateway accepts"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"customModelsOnly"})}),(0,r.jsxs)(s.td,{children:["Set to ",(0,r.jsx)(s.code,{children:"true"})," to offer only ",(0,r.jsx)(s.code,{children:"customModels"})," in these Feishu pickers for the bot's configured runtime. An empty list offers no named models. The default is to add ",(0,r.jsx)(s.code,{children:"customModels"})," to the runtime catalog. Your CLI or gateway still validates which models it can run"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasoningEffort"})}),(0,r.jsxs)(s.td,{children:["Default reasoning effort for new sessions: ",(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"medium"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"xhigh"})," / ",(0,r.jsx)(s.code,{children:"max"})," / ",(0,r.jsx)(s.code,{children:"ultra"}),". Supported CLIs: Claude Code, Codex, Codex App, TraeX, Grok, Kimi, ZCode, Doubao, CodeBuddy Code, ",(0,r.jsx)(s.code,{children:"remote-runner"}),". Checked against the CLI and model; unsupported combinations are ignored. For example, Kimi only applies with model ",(0,r.jsx)(s.code,{children:"kimi-code/k3"})," or ",(0,r.jsx)(s.code,{children:"kimi-code/k3-256k"}),", and only has ",(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"max"}),"; Claude's Haiku models take no reasoning effort"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"groupDefaultModels"})}),(0,r.jsxs)(s.td,{children:["Per-group default model for new topics; Codex and Claude Code for now. See ",(0,r.jsx)(s.a,{href:"#group-default-models",children:"Per-group default model"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"serviceTier"})}),(0,r.jsxs)(s.td,{children:["Codex only: speed tier for new sessions, ",(0,r.jsx)(s.code,{children:"default"})," / ",(0,r.jsx)(s.code,{children:"priority"})," / ",(0,r.jsx)(s.code,{children:"ultrafast"}),". Empty keeps Codex's own setting"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexProfile"})}),(0,r.jsx)(s.td,{children:"Codex only: Codex config profile name; the Dashboard can scan and list them"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"modelBackendVariant"})}),(0,r.jsxs)(s.td,{children:["TraeX only: backend variant ",(0,r.jsx)(s.code,{children:"standard"})," / ",(0,r.jsx)(s.code,{children:"max"}),". Empty keeps the TraeX global setting"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"nativeSubagentRuntime"})}),(0,r.jsx)(s.td,{children:"TraeX only: model and reasoning effort for TraeX's native subagents. See below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"wrapperCli"})}),(0,r.jsxs)(s.td,{children:["Launch prefix, e.g. ",(0,r.jsx)(s.code,{children:'"aiden x claude"'}),". botmux builds the launch command as ",(0,r.jsx)(s.code,{children:"<wrapperCli> <CLI args>"}),", which suits enterprise gateways, ccr and similar launchers. See ",(0,r.jsx)(s.a,{href:"/en/adapters.html",children:"Multi-CLI adapters"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cliRuntime"})}),(0,r.jsxs)(s.td,{children:["Describes a Codex-compatible distribution. See ",(0,r.jsx)(s.a,{href:"#codex-runtime",children:"Codex-compatible distributions"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cliPathOverride"})}),(0,r.jsxs)(s.td,{children:["Legacy CLI executable override, still supported. Use ",(0,r.jsx)(s.code,{children:"cliRuntime"})," for new Codex-compatible distributions"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cliConfigDir"})}),(0,r.jsxs)(s.td,{children:["Claude Code only: launch with ",(0,r.jsx)(s.code,{children:"CLAUDE_CONFIG_DIR=<dir>"}),", so settings, login and transcripts all come from that directory. New sessions only"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"disableCliBypass"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," stops botmux from adding approval-bypass flags such as ",(0,r.jsx)(s.code,{children:"--yolo"})," and ",(0,r.jsx)(s.code,{children:"--dangerously-*"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"promptCache"})}),(0,r.jsxs)(s.td,{children:["Claude Code only: prompt-cache lifetime and idle keep-alive, e.g. ",(0,r.jsx)(s.code,{children:'{"ttl":"1h","keepalive":{"enabled":true}}'}),". Fields you leave out follow the global setting; off by default"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claudeCode"})}),(0,r.jsxs)(s.td,{children:["Claude Code only: opt-in MCP isolation, e.g. ",(0,r.jsx)(s.code,{children:'{"isolation":{"strictMcpConfig":true,"allowedMcpServers":["my-server"]}}'}),". Strict mode passes ",(0,r.jsx)(s.code,{children:"--strict-mcp-config"})," with an ",(0,r.jsx)(s.code,{children:"--mcp-config"})," allowlist built from the named servers plus the botmux gateway server. Named servers must be defined in the top-level user-scope ",(0,r.jsx)(s.code,{children:"mcpServers"})," of the CLI config file (",(0,r.jsx)(s.code,{children:"~/.claude.json"}),", or ",(0,r.jsx)(s.code,{children:"<cliConfigDir>/.claude.json"}),"); project/local-scoped servers (the default ",(0,r.jsx)(s.code,{children:"claude mcp add"})," scope) are not read and fail the spawn. Off by default"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"providerRecovery"})}),(0,r.jsxs)(s.td,{children:["Claude Code only: continue automatically after a transient model-service failure, e.g. ",(0,r.jsx)(s.code,{children:'{"enabled":true,"maxWaitMinutes":30}'}),". Fields you leave out follow the global setting; off by default. See ",(0,r.jsx)(s.a,{href:"/en/global-settings.html#provider-recovery",children:"Global settings: auto-continue after provider failures"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"skillInjection"})}),(0,r.jsxs)(s.td,{children:["How botmux's built-in skills reach the CLI: ",(0,r.jsx)(s.code,{children:"prompt"})," (per session), ",(0,r.jsx)(s.code,{children:"global"})," (installed into the CLI's global skills dir), or ",(0,r.jsx)(s.code,{children:"off"}),". If unset, it follows the global setting, which defaults to ",(0,r.jsx)(s.code,{children:"prompt"}),". See ",(0,r.jsx)(s.a,{href:"/en/skill-cli.html",children:"Skills"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"customPassthroughCommands"})}),(0,r.jsxs)(s.td,{children:["Extra slash commands passed through to the CLI, e.g. ",(0,r.jsx)(s.code,{children:'["/export"]'}),". Entries that would clash with botmux's own commands are dropped. ",(0,r.jsx)(s.code,{children:"/list-slash-command"})," shows the full list. See ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"disabledPassthroughCommands"})}),(0,r.jsxs)(s.td,{children:["Per-bot list of passthrough slash commands to disable, e.g. ",(0,r.jsx)(s.code,{children:'["/usage", "/diff"]'}),". Matching commands are blocked in Lark with a notice instead of reaching the CLI; overrides ",(0,r.jsx)(s.code,{children:"customPassthroughCommands"})," on conflict (deny-wins); daemon commands cannot be disabled. See ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bareRenamePassthrough"})}),(0,r.jsxs)(s.td,{children:["Off by default. When ",(0,r.jsx)(s.code,{children:"true"}),", a ",(0,r.jsx)(s.code,{children:"/rename"})," without a title goes to the CLI as is, and the CLI names the session from the conversation (Claude Code only for now, adopted sessions included). See ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html#rename-cli",children:"Slash commands"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"startupCommands"})}),(0,r.jsxs)(s.td,{children:["Commands sent to the CLI after it starts and before the first message, e.g. ",(0,r.jsx)(s.code,{children:'["/effort ultracode"]'}),". Re-sent on every fresh start and resume"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"quotaFallbackChain"})}),(0,r.jsxs)(s.td,{children:["When CLI quota runs out, the same bot moves the session to the next CLI / model and continues. Off by default. See ",(0,r.jsx)(s.a,{href:"#quota-fallback-chain",children:"Quota CLI / model switch"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"quotaFallbackBot"})}),(0,r.jsxs)(s.td,{children:["Hand the session to another bot when CLI quota runs out. Off by default. See ",(0,r.jsx)(s.a,{href:"#quota-fallback",children:"Quota handoff"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexCapacityRecovery"})}),(0,r.jsx)(s.td,{children:"Codex / Codex App only: automatically continue after an explicit model-capacity error. Off by default; at most two recovery inputs per task. Ordinary rate limits and exhausted quota don't count"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexTransientRecovery"})}),(0,r.jsx)(s.td,{children:"Codex / Codex App only: automatically continue after a model-gateway/upstream 5xx (such as 503) or a dropped connection, after 15/30/60/120/240 seconds — at most five times. Off by default; at most five recovery inputs per task. Authentication, invalid-request, rate-limit and exhausted-quota errors don't count"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexListenerTransientRecovery"})}),(0,r.jsxs)(s.td,{children:["Bot-sent automatic listener messages on Codex CLI only: continue after a model-gateway/upstream 5xx (including a native terminal with only ",(0,r.jsx)(s.code,{children:"internal_server_error"}),") or a dropped connection, preserving the original message's app, chat and sender-bot identity, after 15/30/60/120/240 seconds — at most five times. Off by default; ordinary inputs, Codex App and scheduled tasks gain no recovery from this switch. Authentication, invalid-request, rate-limit and exhausted-quota errors don't count"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"suppressDeliveredFinalFailureNotice"})}),(0,r.jsx)(s.td,{children:'Experimental, off by default. Once a turn\'s final answer has been delivered, a later model-service error no longer posts a "model connection failed" notice'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"turnTimeoutMs"})}),(0,r.jsx)(s.td,{children:"dsh / MiniMax only: per-turn time limit (ms, positive integer). Unset by default, meaning no limit. dsh: an idle watchdog that ends the turn after this long with no new events, plus a hard cap of 4x this value; MiniMax: total execution time for the turn, not reset by model output or tool progress, and time spent waiting for a human doesn't count. Other CLIs ignore it"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexRpcInput"})}),(0,r.jsxs)(s.td,{children:["Experimental, Codex / TraeX only: send input over app-server JSON-RPC instead of typing into the terminal. ",(0,r.jsx)(s.code,{children:"true"})," on, ",(0,r.jsx)(s.code,{children:"false"})," off; if unset it follows the Dashboard global switch. ",(0,r.jsx)(s.code,{children:"/stop"})," (use ",(0,r.jsx)(s.code,{children:"/close"})," instead) and ",(0,r.jsx)(s.code,{children:"/fast"})," are not supported in this mode. Can't be combined with ",(0,r.jsx)(s.code,{children:"existingAppServer"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexAppCleanInput"})}),(0,r.jsx)(s.td,{children:"Experimental, Codex App only: the user message shown in Codex App contains only what the user wrote. See below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexBrowser"})}),(0,r.jsx)(s.td,{children:"Experimental, Codex App only: lets sessions drive Chrome / Edge through the locally installed Codex browser plugin. See below"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"group-default-models",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#group-default-models",children:"#"}),"Per-group default model for new topics"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"groupDefaultModels"})," lets one bot default to different models in different groups:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupDefaultModels"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_team"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your-codex-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "reasoningEffort"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "high"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" } }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:'The easier route is Dashboard "Group Management → New topic default model", per bot. No restart needed after saving.'}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"A new topic records the group model at creation time. Later changes to the group setting only affect new topics; existing topics keep their model across restarts and resumes."}),`
`,(0,r.jsx)(s.li,{children:"Each CLI is recorded separately, so a topic that switches CLI won't pass a Claude model name to Codex."}),`
`,(0,r.jsx)(s.li,{children:"Priority: model given explicitly at trigger time > the group model recorded by the topic > the bot model for the same CLI > the CLI's own default."}),`
`,(0,r.jsx)(s.li,{children:"DMs, group-wide shared sessions in regular groups, and adopted external sessions don't use this setting."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"traex-native-subagents-nativesubagentruntime",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#traex-native-subagents-nativesubagentruntime",children:"#"}),"TraeX native subagents (",(0,r.jsx)(s.code,{children:"nativeSubagentRuntime"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["This only affects new subagents created by TraeX's native ",(0,r.jsx)(s.code,{children:"spawn_agent"}),", not the parent agent. ",(0,r.jsx)(s.code,{children:"model"})," and ",(0,r.jsx)(s.code,{children:"reasoningEffort"})," are each optional:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Leave one out: the value from the subagent request is passed through."}),`
`,(0,r.jsxs)(s.li,{children:["Set it to ",(0,r.jsx)(s.code,{children:'{ "mode": "custom", "value": "..." }'}),": always use that value."]}),`
`,(0,r.jsxs)(s.li,{children:["Leaving both out: delete the whole field. ",(0,r.jsx)(s.code,{children:"inherit"})," is not a valid mode."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Switching to another CLI removes this field automatically."}),`
`,(0,r.jsxs)(s.h3,{id:"quota-fallback-chain",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quota-fallback-chain",children:"#"}),"Quota CLI / model switch"]}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"quotaFallbackChain"}),", when a session hits a quota limit the same bot moves it, in place, to the next CLI and model and continues the interrupted request. The chain starts from the bot's own ",(0,r.jsx)(s.code,{children:"cliId"})," and ",(0,r.jsx)(s.code,{children:"model"})," and walks ",(0,r.jsx)(s.code,{children:"steps"})," in order."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-opus-5-5"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "quotaFallbackChain"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "kinds"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"usage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "steps"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "traex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "GPT-6.1-Sol"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "traex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "DeepSeek-V4.1-Flash"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsxs)(s.td,{children:["Only ",(0,r.jsx)(s.code,{children:"true"})," turns it on"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"kinds"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"usage"})," (usage cap) and/or ",(0,r.jsx)(s.code,{children:"rate"})," (rate limit); both if omitted. Claude Code quota exhaustion is only recognized as ",(0,r.jsx)(s.code,{children:"rate"}),", so with ",(0,r.jsx)(s.code,{children:"usage"})," alone Claude never switches. The optional ",(0,r.jsx)(s.code,{children:"refusal"})," (API safety refusal) is off by default and must be listed explicitly; see below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"steps"})}),(0,r.jsxs)(s.td,{children:["Ordered switch steps, each with a ",(0,r.jsx)(s.code,{children:"cliId"}),"; omit ",(0,r.jsx)(s.code,{children:"model"})," to use that CLI's default model. A step that stays on the same CLI must name a model"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"notice"})}),(0,r.jsxs)(s.td,{children:['Only decides where two progress notices go: the "retrying" notice while a rate limit without a reset time is retried on the same CLI, and "switched". ',(0,r.jsx)(s.code,{children:"thread"})," (default; omitted or ",(0,r.jsx)(s.code,{children:"null"}),") posts in the current topic; ",(0,r.jsx)(s.code,{children:"owner-dm"})," only DMs the bot owner (see ",(0,r.jsx)(s.code,{children:"ownerOpenId"}),") and posts nothing in the topic, starting the DM with the session title (or the first 8 characters of the session ID when it has none); ",(0,r.jsx)(s.code,{children:"owner-dm"})," reuses the topic only when the session's immutable first-sender record proves the 1:1 peer is the owner (an ordinary owner DM); sessions that cannot prove the peer (for example a scheduled task targeting another user's p2p chat) fail closed by DMing the owner instead of posting to that chat; ",(0,r.jsx)(s.code,{children:"off"})," only logs. Without a bot owner nothing is sent and only a log line is written. An unknown value logs a warning and falls back to ",(0,r.jsx)(s.code,{children:"thread"}),", and the chain stays on; the dashboard refuses to save one. The failed-switch resend notice, the quota notice and the backup-bot handoff are unaffected and still go to the topic. Note: with ",(0,r.jsx)(s.code,{children:"owner-dm"})," / ",(0,r.jsx)(s.code,{children:"off"}),", the group sees no feedback during the few minutes of same-CLI retries"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Good to know:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"A rate limit without a reset time (e.g. a bare 429) is first retried on the same CLI 5 times, with the delay doubling from 30 seconds; a limit with a reset time or a quota error code switches at once."}),`
`,(0,r.jsxs)(s.li,{children:["A model change on the same CLI resumes the native conversation. A CLI change starts a new native conversation whose first message is a handoff: read the previous CLI's session file, then the topic with ",(0,r.jsx)(s.code,{children:"botmux history"}),", check the working directory, and continue the interrupted request from where it stopped."]}),`
`,(0,r.jsxs)(s.li,{children:["The continued request runs as its original sender and replies in the original topic; once the switch is done a notice is sent as set by ",(0,r.jsx)(s.code,{children:"notice"})," (in the topic by default). When the switch cannot start (for example a newer message is already waiting, or the original sender is unknown), the usual owner notice and backup-bot handoff happen instead."]}),`
`,(0,r.jsxs)(s.li,{children:["A different CLI starts with its own local sign-in and without this bot's ",(0,r.jsx)(s.code,{children:"env"}),". The chain cannot return to a CLI it has left."]}),`
`,(0,r.jsx)(s.li,{children:"A session only moves forward and never switches back; it stays on its step across daemon restarts. New sessions start from the bot's own configuration."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.strong,{children:["Switch the model on an API safety refusal (",(0,r.jsx)(s.code,{children:"refusal"}),", off by default)"]})}),`
`,(0,r.jsxs)(s.p,{children:["On an API safety refusal Claude Code first falls back between its own models; when that is refused too and the turn ends on the refusal error, the session stops there. With ",(0,r.jsx)(s.code,{children:"refusal"})," in ",(0,r.jsx)(s.code,{children:"kinds"}),", that turn moves on to the next step's model instead:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"quotaFallbackChain"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "kinds"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"usage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "refusal"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "steps"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<another model on the same endpoint>"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Only the turn's final result counts: the refusal error record Claude Code writes to its transcript (an API error with ",(0,r.jsx)(s.code,{children:"stop_reason"})," ",(0,r.jsx)(s.code,{children:"refusal"}),"). A turn that fell back mid-way and then answered does not switch; a model declining in an ordinary reply does not switch; a gateway that rewrites the refusal into a plain error, leaving no such structured record, does not switch either."]}),`
`,(0,r.jsx)(s.li,{children:"Only the model changes, on the same CLI: when the next step is another CLI, nothing switches and the original error stays. Resuming the native conversation and continuing the interrupted request work as for a quota switch, and the topic notice says the switch from one model to the other was caused by a safety refusal."}),`
`,(0,r.jsx)(s.li,{children:"When the switch takes over, the refused turn posts no failure card; the topic shows the switch notice and the continued answer. Only turns in a Lark topic switch: turns from HTTP calls, async triggers or duty runs do not, and their callers get the failure as usual."}),`
`,(0,r.jsxs)(s.li,{children:["When the switch does not go ahead (for example a newer message is already waiting, or the original sender is unknown), the turn fails as usual, exactly as without ",(0,r.jsx)(s.code,{children:"refusal"}),"; when a newer message arrives after the old CLI has already exited, the topic says this turn was not continued so it can be resent."]}),`
`,(0,r.jsxs)(s.li,{children:["The notice of a successful refusal switch follows ",(0,r.jsx)(s.code,{children:"notice"})," like a quota switch; a failed switch, or a turn not continued because a newer message arrived mid-switch, asks for a resend and stays in the topic whatever ",(0,r.jsx)(s.code,{children:"notice"})," says."]}),`
`,(0,r.jsx)(s.li,{children:"At most one refusal switch per turn: if the new model refuses this turn too, or resuming fails (for example the endpoint does not accept the earlier conversation), the error stays with the user with the usual failure notice (the owner is mentioned when the resume cannot start); the chain is not walked any further."}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Once on, the whole conversation is sent to the service behind the next model"})," (for example another model behind the ",(0,r.jsx)(s.code,{children:"ANTHROPIC_BASE_URL"})," gateway). Use it where false refusals are common and that is acceptable."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"quota-fallback",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quota-fallback",children:"#"}),"Quota handoff"]}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"quotaFallbackBot"}),", when the current CLI is confirmed to be out of quota, the daemon really ",(0,r.jsx)(s.code,{children:"@"}),"-mentions a backup bot in the original session so it can take over. It doesn't call the exhausted model again and leaves the existing quota notice card alone."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/quota-fallback-dashboard.png",alt:'Quota handoff settings under Dashboard "Bot Config → Advanced"'})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "quotaFallbackBot"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "targetAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_backup"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "kinds"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"usage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "message"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The primary bot is out of quota. Please take over this session and continue from the context."'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsxs)(s.td,{children:["Only ",(0,r.jsx)(s.code,{children:"true"})," turns it on"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"targetAppId"})}),(0,r.jsxs)(s.td,{children:["The backup bot's Feishu App ID (starts with ",(0,r.jsx)(s.code,{children:"cli_"}),"). Don't use ",(0,r.jsx)(s.code,{children:"ou_xxx"}),": an open_id is only valid for the app that issued it"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"kinds"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"usage"})," (usage cap) and/or ",(0,r.jsx)(s.code,{children:"rate"})," (rate limit); both if omitted"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"message"})}),(0,r.jsxs)(s.td,{children:["What to say when handing off; a default is used if omitted. Up to 1000 characters, no ",(0,r.jsx)(s.code,{children:"<at>"})," tags"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Good to know:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The backup bot must be configured on this machine and actually be in the group right now. Bots on other machines, the bot itself, and bots not in the group are skipped."}),`
`,(0,r.jsx)(s.li,{children:"Group sessions hand off in the original group, topic sessions in the original topic. The backup bot reads the history itself."}),`
`,(0,r.jsx)(s.li,{children:"One handoff per source bot and quota type every 5 minutes. A daemon restart doesn't replay old handoffs."}),`
`,(0,r.jsxs)(s.li,{children:["Saving checks the handoff chain and rejects handing off to itself or loops like ",(0,r.jsx)(s.code,{children:"A → B → C → A"}),". If a hand edit introduces a loop, ",(0,r.jsx)(s.code,{children:"botmux start/restart"}),' skips the bots in the loop and starts the rest; the Dashboard flags them and lets you fix them under "Advanced → Quota-limit handoff".']}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/quota-fallback-cycle-recovery-dashboard.png",alt:"The Dashboard flags bots skipped because of a handoff loop and opens the fix directly"})}),`
`,(0,r.jsxs)(s.h3,{id:"codex-runtime",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-runtime",children:"#"}),"Codex-compatible distributions"]}),`
`,(0,r.jsxs)(s.p,{children:["Some CLIs are independent distributions of Codex: same flags, interaction, session resume and login, but a different binary and release line. They don't need a new ",(0,r.jsx)(s.code,{children:"cliId"}),". Keep ",(0,r.jsx)(s.code,{children:'cliId: "codex"'})," and describe the distribution with ",(0,r.jsx)(s.code,{children:"cliRuntime"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliPathOverride"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "vendor-codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliRuntime"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "vendor-codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "displayName"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Vendor Codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "executable"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "vendor-codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "update"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"provider"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "npm"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "packageName"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "@vendor/codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:'The easier way: in Dashboard "Bot Config → Common → Agent config", pick "Custom Compatible", fill it in and save (that\'s the screenshot at the top of this page).'}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"id"})}),(0,r.jsxs)(s.td,{children:["Stable identity: letters, digits, ",(0,r.jsx)(s.code,{children:"."}),", ",(0,r.jsx)(s.code,{children:"_"}),", ",(0,r.jsx)(s.code,{children:"-"}),", up to 64 characters. Renaming it counts as switching distributions"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"executable"})}),(0,r.jsxs)(s.td,{children:["An executable name or path, not a shell command; don't put arguments in it. The Dashboard runs ",(0,r.jsx)(s.code,{children:"--version"})," on save, and the output must contain an ",(0,r.jsx)(s.code,{children:"X.Y.Z"})," version"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"displayName"})}),(0,r.jsxs)(s.td,{children:["Name shown on cards, status and the Dashboard; defaults to ",(0,r.jsx)(s.code,{children:"id"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"update.provider"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auto"}),': only trusts an npm package that maps exactly to this binary, otherwise marks it "unmanaged" and never compares against official Codex versions; ',(0,r.jsx)(s.code,{children:"self"}),": uses the version info the CLI reports; ",(0,r.jsx)(s.code,{children:"npm"}),": requires ",(0,r.jsx)(s.code,{children:"packageName"}),"; ",(0,r.jsx)(s.code,{children:"none"}),": no update checks"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cliRuntime"})," only supports ",(0,r.jsx)(s.code,{children:'cliId: "codex"'})," for now and can't be combined with ",(0,r.jsx)(s.code,{children:"wrapperCli"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["When writing it by hand, also set a ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," identical to ",(0,r.jsx)(s.code,{children:"executable"})," (as above). It lets an older botmux downgrade safely; missing or different values fail validation. The Dashboard writes it for you."]}),`
`,(0,r.jsxs)(s.li,{children:["Old configs with only ",(0,r.jsx)(s.code,{children:"cliPathOverride"}),' keep working. The Dashboard shows them as read-only compatibility mode and can migrate them to "Custom Compatible".']}),`
`,(0,r.jsx)(s.li,{children:"Each session remembers the distribution it started with. Changing only the model affects new sessions; switching CLI, distribution or wrapper closes active sessions still on the old launch identity, so they never resume on the wrong binary."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"glm-provider",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#glm-provider",children:"#"}),"GLM / third-party providers"]}),`
`,(0,r.jsxs)(s.p,{children:["To run one bot on GLM Coding Plan (or another Anthropic-compatible provider) while another stays on official Claude, give the first one an ",(0,r.jsx)(s.code,{children:"env"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "env"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ANTHROPIC_BASE_URL"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://api.z.ai/api/anthropic"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ANTHROPIC_AUTH_TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your GLM Coding Plan key"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["For the GLM China site use ",(0,r.jsx)(s.code,{children:"https://open.bigmodel.cn/api/anthropic"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["For OpenAI-protocol CLIs such as Codex, set ",(0,r.jsx)(s.code,{children:"OPENAI_BASE_URL"})," / ",(0,r.jsx)(s.code,{children:"OPENAI_API_KEY"})," instead."]}),`
`,(0,r.jsxs)(s.li,{children:["Each bot's ",(0,r.jsx)(s.code,{children:"env"})," only goes into its own sessions and never leaks to other bots."]}),`
`,(0,r.jsxs)(s.li,{children:["Values are stored in plain text in ",(0,r.jsx)(s.code,{children:"bots.json"})," and the process environment; this is not a secret vault. Config queries in Feishu are masked, the Dashboard masks by default, and only the local owner can reveal the raw value."]}),`
`,(0,r.jsx)(s.li,{children:"Changes apply to new sessions."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["For more (global layer, removing a variable, strict inheritance) see ",(0,r.jsx)(s.a,{href:"#session-env",children:"Session environment"})," below."]}),`
`,(0,r.jsxs)(s.h3,{id:"clean-codex-app-input-experimental",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#clean-codex-app-input-experimental",children:"#"}),"Clean Codex App input (experimental)"]}),`
`,(0,r.jsxs)(s.p,{children:["By default botmux combines context such as the sender and attachment paths with the user's text before sending it to Codex App, so the user message in the App looks cluttered. With ",(0,r.jsx)(s.code,{children:"codexAppCleanInput"})," on, the App shows only what the user wrote, and the context goes through the hidden ",(0,r.jsx)(s.code,{children:"additionalContext"})," instead."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set codexAppCleanInput on"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set codexAppCleanInput off"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Or in the config:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex-app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "codexAppCleanInput"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Only applies to botmux-managed sessions actually running ",(0,r.jsx)(s.code,{children:"codex-app"}),"; external sessions taken over with ",(0,r.jsx)(s.code,{children:"/adopt"})," are unaffected."]}),`
`,(0,r.jsxs)(s.li,{children:["Needs Codex CLI ",(0,r.jsx)(s.code,{children:">= 0.135"}),"; older or unrecognized versions fall back to the combined prompt."]}),`
`,(0,r.jsx)(s.li,{children:"If Codex App explicitly rejects the experimental fields, botmux retries once the old way and turns clean mode off for that run. Network errors, timeouts and the like are not retried, to avoid running a task twice."}),`
`,(0,r.jsx)(s.li,{children:"Takes effect from the next message dispatched to Codex. Queued or running messages and existing history are not rewritten."}),`
`,(0,r.jsx)(s.li,{children:"This only tidies up what the App shows. It is not privacy scrubbing: the context may still be in the raw session records."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"codex-app-browser-bridge-experimental",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-browser-bridge-experimental",children:"#"}),"Codex App browser bridge (experimental)"]}),`
`,(0,r.jsxs)(s.p,{children:["When botmux runs Codex over the app-server protocol, it doesn't get Codex App's built-in Chrome tool. ",(0,r.jsx)(s.code,{children:"codexBrowser"}),' fills that gap: new sessions can drive Chrome / Edge through the locally installed Codex browser plugin. Toggle it in Dashboard "Bot Config → Advanced → Codex App".']}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex-app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "codexBrowser"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"Full form:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"codexBrowser"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "family"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "chrome"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "autoApproveOrigins"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" } }"})]})})})}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"family"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"chrome"})," or ",(0,r.jsx)(s.code,{children:"edge"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pluginRoot"})}),(0,r.jsxs)(s.td,{children:["Custom plugin directory (absolute path); when set, only this one is used. Usually not needed; by default the newest complete version is picked from the official plugin cache under ",(0,r.jsx)(s.code,{children:"CODEX_HOME"})," (or ",(0,r.jsx)(s.code,{children:"~/.codex"}),") and the plugin bundled with the Codex / ChatGPT desktop app"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoApproveOrigins"})}),(0,r.jsx)(s.td,{children:'Stop asking for approval site by site when visiting HTTP/HTTPS sites. Off by default; login credentials, uploads/downloads, browsing history and full devtools access are not covered, and nothing is saved as "always allow"'})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Requirements and limits:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The Codex browser extension must be installed and enabled in Chrome / Edge for the same OS user, and the browser runtime that ships with the Codex desktop app must be installed. If the runtime is in a non-default location, point to it with the ",(0,r.jsx)(s.code,{children:"BOTMUX_CODEX_NODE_REPL_PATH"})," environment variable."]}),`
`,(0,r.jsx)(s.li,{children:'Actions that need confirmation (site access, upload, download) become Feishu approval cards. Only people who can talk to the bot can choose "Allow for this session / Always allow / Deny". Denial, timeout or an unreachable daemon all count as deny.'}),`
`,(0,r.jsx)(s.li,{children:"The tool doesn't expose arbitrary JavaScript, raw CDP, cookies, local storage, browsing history or the clipboard. Secure sign-in flows that need a password are never downgraded to an ordinary Feishu card."}),`
`,(0,r.jsx)(s.li,{children:"Sessions that are already running must be restarted or resumed to load the new tool."}),`
`,(0,r.jsxs)(s.li,{children:["Can't be combined with ",(0,r.jsx)(s.code,{children:"existingAppServer"}),", ",(0,r.jsx)(s.code,{children:"sandbox"})," or ",(0,r.jsx)(s.code,{children:"readIsolation"}),"; conflicts fail at startup."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"working-directory",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#working-directory",children:"#"}),"Working directory"]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"workingDir"})}),(0,r.jsx)(s.td,{children:"Default working directory; comma-separate several. botmux looks downward from here for git repos (up to 3 levels), never upward"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"workingDirs"})}),(0,r.jsxs)(s.td,{children:["Array form, e.g. ",(0,r.jsx)(s.code,{children:'["~/a", "~/b"]'}),"; takes priority over ",(0,r.jsx)(s.code,{children:"workingDir"})," when set"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"defaultWorkingDir"})}),(0,r.jsxs)(s.td,{children:["New topics open straight in this directory and skip the repo picker card (unless there's an oncall binding or another bot in the same chat is already working in a directory). You can still switch with ",(0,r.jsx)(s.code,{children:"/cd"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"defaultWorkingDirAutoWorktree"})}),(0,r.jsxs)(s.td,{children:["Together with ",(0,r.jsx)(s.code,{children:"defaultWorkingDir"})," (must be a git repo): each new session first gets its own worktree based on the remote default branch. Falls back to ",(0,r.jsx)(s.code,{children:"defaultWorkingDir"})," if that fails"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botToBotSameDir"})}),(0,r.jsxs)(s.td,{children:["On by default: when the bot is @-mentioned into a topic where another bot is already working, it reuses that directory instead of showing the repo picker. Set ",(0,r.jsx)(s.code,{children:"false"})," to turn off"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Topics using the bot default pick up the current directory the next time the CLI starts. Reconnecting to a running terminal keeps its directory. Choosing a directory with ",(0,r.jsx)(s.code,{children:"/cd"}),", ",(0,r.jsx)(s.code,{children:"/repo <directory>"}),", or the repo picker pins that choice, even if it matches the current default."]}),`
`,(0,r.jsxs)(s.p,{children:["Older sessions did not record how their directory was selected. They follow releases only when the old and current paths share the same installation root and bot name and differ only in the revision in ",(0,r.jsx)(s.code,{children:"versions/<40 lowercase hex digits>/bots/<bot name>"}),". This includes older sessions where someone explicitly chose that exact release directory. Other saved paths stay unchanged."]}),`
`,(0,r.jsxs)(s.h2,{id:"sessions-and-runtime",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sessions-and-runtime",children:"#"}),"Sessions and runtime"]}),`









































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"backendType"})}),(0,r.jsxs)(s.td,{children:["Session backend: ",(0,r.jsx)(s.code,{children:"tmux"})," (default), ",(0,r.jsx)(s.code,{children:"zellij"})," (≥ 0.44), ",(0,r.jsx)(s.code,{children:"herdr"}),", ",(0,r.jsx)(s.code,{children:"zmx"}),", ",(0,r.jsx)(s.code,{children:"hc"})," (Linux or macOS, explicit opt-in, bring your own herdr-core ≥ 0.1.19), ",(0,r.jsx)(s.code,{children:"pty"}),". If a persistent backend like tmux isn't available on the machine, you get a card asking you to install it; botmux never silently falls back to pty. ",(0,r.jsx)(s.code,{children:"pty"})," is used only when set explicitly, and its sessions don't survive a daemon restart. See ",(0,r.jsx)(s.a,{href:"/en/tmux.html",children:"tmux backend"}),", ",(0,r.jsx)(s.a,{href:"/en/zmx.html",children:"ZMX backend"}),", ",(0,r.jsx)(s.a,{href:"/en/hc.html",children:"hc backend"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"herdrIdlePollMaxMs"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"herdr"})," backend only: the cap (ms) the screen-read interval doubles up to while the pane is unchanged. Default 5000, accepts 500–120000; an invalid value is ignored and the default kept. New output, a new message or a status change returns it to 500 ms at once. Raise it (e.g. 30000) when one machine keeps many sessions live, to cut herdr child processes; the trade-off is that output an idle session produces on its own can reach the chat up to that much later. Adopted external panes are not affected and stay at 5000. Applies to new sessions"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"launchShell"})}),(0,r.jsxs)(s.td,{children:["Shell used to launch the CLI, overriding the daemon's ",(0,r.jsx)(s.code,{children:"$SHELL"}),". Use ",(0,r.jsx)(s.code,{children:"zsh"})," / ",(0,r.jsx)(s.code,{children:"bash"})," / ",(0,r.jsx)(s.code,{children:"fish"})," / ",(0,r.jsx)(s.code,{children:"sh"})," or an absolute path. For when the login shell's rc file does something like ",(0,r.jsx)(s.code,{children:"exec zsh"})," and the session never starts (you see ",(0,r.jsx)(s.code,{children:"parse error"})," in the terminal). Once set, put PATH, nvm and so on in that shell's rc file (",(0,r.jsx)(s.code,{children:"~/.config/fish/config.fish"})," for fish). Applies to new tmux / zellij / zmx / hc sessions"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"lang"})}),(0,r.jsxs)(s.td,{children:["UI language ",(0,r.jsx)(s.code,{children:"zh"})," / ",(0,r.jsx)(s.code,{children:"en"}),"; falls back to the ",(0,r.jsx)(s.code,{children:"BOTMUX_LANG"})," / ",(0,r.jsx)(s.code,{children:"LANG"})," environment variables"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"p2pMode"})}),(0,r.jsxs)(s.td,{children:["DM mode: ",(0,r.jsx)(s.code,{children:"chat"})," (default, one continuous session), ",(0,r.jsx)(s.code,{children:"thread"})," (each DM message starts its own session), ",(0,r.jsx)(s.code,{children:"group"})," (each DM message gets its own session group). See ",(0,r.jsx)(s.a,{href:"/en/group.html",children:"Group modes"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"regularGroupReplyMode"})}),(0,r.jsxs)(s.td,{children:["Default reply shape after @bot in regular groups: ",(0,r.jsx)(s.code,{children:"chat-topic"})," (default: top-level @-mentions share one continuous session, and each native topic opened in the group gets its own session), ",(0,r.jsx)(s.code,{children:"chat"})," (the whole group shares one session, native topics fold into it too), ",(0,r.jsx)(s.code,{children:"new-topic"})," (each @ opens a topic), ",(0,r.jsx)(s.code,{children:"shared"})," (replies go in a topic but share one session). Override per group with ",(0,r.jsx)(s.code,{children:"/reply-mode"}),". See ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"regularGroupMentionMode"})}),(0,r.jsxs)(s.td,{children:["When an @ is required: ",(0,r.jsx)(s.code,{children:"always"})," (default), ",(0,r.jsx)(s.code,{children:"topic"}),", ",(0,r.jsx)(s.code,{children:"never"}),", ",(0,r.jsx)(s.code,{children:"ambient"}),". Override per group with ",(0,r.jsx)(s.code,{children:"/mention-mode"}),". See ",(0,r.jsx)(s.a,{href:"/en/mention-mode.html",children:"Mention mode"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"maxLiveWorkers"})}),(0,r.jsx)(s.td,{children:"Max sessions kept live at once, default 30. Beyond that, the least recently used sessions are suspended (background processes exit to free memory; the next message resumes them)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"idleSuspendMinutes"})}),(0,r.jsx)(s.td,{children:"Suspend a session after it has been idle this many minutes. Unset by default, meaning idle sessions never time out"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoCompact"})}),(0,r.jsxs)(s.td,{children:["Compact automatically by context usage while the session is idle, e.g. ",(0,r.jsx)(s.code,{children:'{"enabled":true,"threshold":75,"maxTokens":250000,"notify":"all"}'}),". ",(0,r.jsx)(s.code,{children:"threshold"})," (1–100) is a context percentage and ",(0,r.jsx)(s.code,{children:"maxTokens"})," a token cap; reaching either one compacts, and ",(0,r.jsx)(s.code,{children:"maxTokens: 0"})," or ",(0,r.jsx)(s.code,{children:"null"})," drops a machine-wide cap. ",(0,r.jsx)(s.code,{children:"notify"}),": ",(0,r.jsx)(s.code,{children:"all"})," (default, posts a status card in the topic when a compaction starts) or ",(0,r.jsx)(s.code,{children:"none"})," (compacts without that card, and a compaction that does not finish is only logged); streaming cards are not affected. Unset fields inherit ",(0,r.jsx)(s.code,{children:"dashboard.autoCompactEnabled"})," / ",(0,r.jsx)(s.code,{children:"autoCompactThreshold"})," / ",(0,r.jsx)(s.code,{children:"autoCompactMaxTokens"})," / ",(0,r.jsx)(s.code,{children:"autoCompactNotify"})," in ",(0,r.jsx)(s.code,{children:"config.json"}),"; off when neither layer sets it"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"idleAutoCompact"})}),(0,r.jsxs)(s.td,{children:["Default and notices for idle auto-compact (",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:(0,r.jsx)(s.code,{children:"/idlecompact"})}),"), e.g. ",(0,r.jsx)(s.code,{children:'{"enabled":true,"minutes":50,"notify":"compacted"}'}),". ",(0,r.jsx)(s.code,{children:"enabled"})," / ",(0,r.jsx)(s.code,{children:"minutes"})," (1–59, default 55) apply only to sessions that have no setting of their own; a session set with ",(0,r.jsx)(s.code,{children:"/idlecompact on|off|minutes"})," or the card button (an explicit off included) keeps its own. ",(0,r.jsx)(s.code,{children:"notify"})," applies to all of this bot's sessions: ",(0,r.jsx)(s.code,{children:"all"})," (default, every notice), ",(0,r.jsx)(s.code,{children:"compacted"}),' (no "skipped, context too small" notice; completed compacts and failures still posted), ',(0,r.jsx)(s.code,{children:"none"})," (nothing posted, log only). Unset fields inherit the ",(0,r.jsx)(s.a,{href:"/en/global-settings.html#idle-auto-compact",children:"global setting"}),"; with neither layer set it behaves as before: off by default, every notice posted"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"env"})}),(0,r.jsxs)(s.td,{children:["Environment variables for this bot's sessions, ",(0,r.jsx)(s.code,{children:'{ "KEY": "value" }'}),". See ",(0,r.jsx)(s.a,{href:"#glm-provider",children:"GLM / third-party providers"})," above and ",(0,r.jsx)(s.a,{href:"#session-env",children:"Session environment"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"envUnset"})}),(0,r.jsxs)(s.td,{children:["Inherited variable names to remove from this bot's sessions, e.g. ",(0,r.jsx)(s.code,{children:'["HTTPS_PROXY"]'}),". ",(0,r.jsx)(s.code,{children:"PATH"})," / ",(0,r.jsx)(s.code,{children:"HOME"})," and botmux-reserved variables can't be removed"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"envPolicy"})}),(0,r.jsxs)(s.td,{children:["Process environment inheritance. Inherits the host environment by default; ",(0,r.jsx)(s.code,{children:"strict"})," keeps only a baseline plus the names you list. See ",(0,r.jsx)(s.a,{href:"#strict-env",children:"Strict process environment"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionOwnerReminder"})}),(0,r.jsx)(s.td,{children:'When a topic session stays in a "waiting on a person" state, periodically @-mention the session owner in the topic. Off by default. See below'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"noProgressNotify"})}),(0,r.jsx)(s.td,{children:"Post a reminder in Feishu when a turn shows no confirmed progress for a long time. On by default for Codex App (90 seconds); Codex CLI must opt in. See below"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"reminders",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reminders",children:"#"}),"Waiting and no-progress reminders"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"longTaskReminder"})})," sends an independent status card to the original chat or topic while an executing task remains unfinished. Configure it in ",(0,r.jsx)(s.strong,{children:"Bot Defaults → Message cards → Long-running task cards"}),"; saves apply immediately."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"longTaskReminder"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "thresholdMinutes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "intervalMinutes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["Disabled by default. Both windows default to 10 minutes and accept integers from 1 to 10080. Timing starts at the observed native execution write, excluding queued and idle time. Progress and follow-up messages do not reset the running turn. Scans run every 30 seconds; repeats start at the previous successful delivery and missed cycles are not replayed. Failed sends retry after one minute using the same delivery ID. Completion, cancellation, worker exit or session closure stops reminders. Chat, DM and topic sessions are supported; document comments and headless sessions are excluded. Silent, meeting-driven and suppressed replay turns keep their auxiliary-UI restrictions; reminder cards do not invoke ",(0,r.jsx)(s.code,{children:"outbound.send"})," hooks. Preferences persist, but execution timing requires a current worker observation and is never inferred across daemon restarts."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"sessionOwnerReminder"})}),": when a session sits in a state that needs a person and nothing changes, it @-mentions the session owner in the original topic at a fixed interval."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionOwnerReminder"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "intervalMinutes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "text"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "This session is waiting for you. Please follow up."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "states"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"idle"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "dormant"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "pending_repo"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tui_prompt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "agent_attention"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "limited"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "quietHours"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "start"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "end"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "09:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsx)(s.td,{children:"Turn it on; off by default"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"intervalMinutes"})}),(0,r.jsx)(s.td,{children:"Reminder interval in minutes, default 30, range 1–10080"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"text"})}),(0,r.jsxs)(s.td,{children:["Reminder text, up to 500 characters, no ",(0,r.jsx)(s.code,{children:"<at>"})," tags"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"states"})}),(0,r.jsxs)(s.td,{children:["Which states trigger reminders: ",(0,r.jsx)(s.code,{children:"idle"})," (CLI idle), ",(0,r.jsx)(s.code,{children:"dormant"})," (session suspended), ",(0,r.jsx)(s.code,{children:"pending_repo"})," (waiting for a repo choice), ",(0,r.jsx)(s.code,{children:"tui_prompt"})," (waiting for a terminal choice), ",(0,r.jsx)(s.code,{children:"agent_attention"})," (the agent asked for a person), ",(0,r.jsx)(s.code,{children:"limited"})," (quota limited). Pick at least one when enabled"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"quietHours"})}),(0,r.jsxs)(s.td,{children:["Optional. Off by default. If enabled, the default window is 22:00 to 09:00 the next day. Use ",(0,r.jsx)(s.code,{children:"HH:mm"})," in the Botmux service's local time zone. The window can cross midnight"]})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Only sessions split by topic are reminded (topic groups, topics inside regular groups, and DMs with ",(0,r.jsx)(s.code,{children:'p2pMode: "thread"'}),"). A session shared by a whole group or a whole DM is not reminded. The session needs an owner."]}),`
`,(0,r.jsxs)(s.li,{children:["While the state stays the same, it reminds once every ",(0,r.jsx)(s.code,{children:"intervalMinutes"}),"; a state change or a new message in the session restarts the timer."]}),`
`,(0,r.jsx)(s.li,{children:"Quiet hours include the start time and end at the specified end time. Session activity and state are still tracked during the window. The first scan after it ends sends reminders that are still due."}),`
`,(0,r.jsxs)(s.li,{children:["Include ",(0,r.jsx)(s.code,{children:"enabled"}),", ",(0,r.jsx)(s.code,{children:"intervalMinutes"}),", ",(0,r.jsx)(s.code,{children:"text"}),", and ",(0,r.jsx)(s.code,{children:"states"})," when configuring by hand. If you provide ",(0,r.jsx)(s.code,{children:"quietHours"}),", include all three of its fields and use different start and end times. An invalid configuration makes the full reminder setting count as unset."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"noProgressNotify"})}),": posts a reminder card when a turn shows no confirmed progress for a long time. It's only a reminder: it never restarts, interrupts or retries the task."]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsxs)(s.td,{children:["Default ",(0,r.jsx)(s.code,{children:"true"}),". ",(0,r.jsx)(s.code,{children:"false"})," only mutes the Feishu reminder; the stalled state in the Dashboard and the ",(0,r.jsx)(s.code,{children:"session.requires_attention"})," ",(0,r.jsx)(s.a,{href:"/en/hooks.html",children:"hook"})," still work"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cliEnabled"})}),(0,r.jsxs)(s.td,{children:["Codex CLI only: ",(0,r.jsx)(s.code,{children:"true"})," turns reminders on; off by default. Once on, it reminds at ",(0,r.jsx)(s.code,{children:"timeoutMs"})," (default 5 minutes) and again at 15 minutes (or 3x ",(0,r.jsx)(s.code,{children:"timeoutMs"}),", whichever is larger)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"timeoutMs"})}),(0,r.jsx)(s.td,{children:"Threshold for the first reminder (ms), integer, range 10000–3600000. Codex App defaults to 90000 (90 seconds)"})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Codex App has it on without any config; Codex CLI needs ",(0,r.jsx)(s.code,{children:'{"cliEnabled": true}'}),". Other CLIs are unaffected."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"timeoutMs"})," applies from the next worker process. While the session waits on a person (ask card, terminal choice, agent attention request), the Codex CLI timer pauses."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"permissions-and-authorization",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#permissions-and-authorization",children:"#"}),"Permissions and authorization"]}),`
`,(0,r.jsxs)(s.p,{children:["For the full permission model see ",(0,r.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions"}),"."]}),`









































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"allowedUsers"})}),(0,r.jsxs)(s.td,{children:["Admin list: can run admin commands and press card buttons. Prefer full email, phone number or ",(0,r.jsx)(s.code,{children:"on_xxx"}),". An ",(0,r.jsx)(s.code,{children:"ou_xxx"})," is only valid for the app that issued it, so don't copy it from another bot. If ",(0,r.jsx)(s.code,{children:"allowedChatGroups"})," is set, you need at least one admin"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ownerOpenId"})}),(0,r.jsxs)(s.td,{children:["Explicit primary admin ",(0,r.jsx)(s.code,{children:"ou_xxx"}),". Only counts while it is still in ",(0,r.jsx)(s.code,{children:"allowedUsers"}),"; defaults to the first person in ",(0,r.jsx)(s.code,{children:"allowedUsers"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ownerUnionId"})}),(0,r.jsxs)(s.td,{children:["Explicit primary admin by ",(0,r.jsx)(s.code,{children:"on_xxx"}),", which can be copied between one person's bots. Only counts while the same ",(0,r.jsx)(s.code,{children:"on_xxx"})," is listed in ",(0,r.jsx)(s.code,{children:"allowedUsers"})," and resolves; together with ",(0,r.jsx)(s.code,{children:"ownerOpenId"}),", both must name the same person, otherwise no primary admin is set explicitly"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"allowedChatGroups"})}),(0,r.jsxs)(s.td,{children:["Groups (",(0,r.jsx)(s.code,{children:"oc_xxx"}),") where anyone can talk to the bot. Admin actions still require ",(0,r.jsx)(s.code,{children:"allowedUsers"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"groupChatPolicy"})}),(0,r.jsxs)(s.td,{children:["Per-bot default policy for regular/topic groups: ",(0,r.jsx)(s.code,{children:'{ "humans"?: "open" | "restricted", "bots"?: "open" | "restricted", "botRounds"?: { "mode": "unlimited" | "confirm" | "pause", "maxRounds"?: 1..1000 } }'}),". Talk-only; excludes DMs and session groups; never expands admin rights; ",(0,r.jsx)(s.code,{children:"botLoopBreaker"})," remains independent. Requires at least one admin in ",(0,r.jsx)(s.code,{children:"allowedUsers"}),' when free talk is enabled. After clicking "Continue (+N)", the extended window stays active while ',(0,r.jsx)(s.code,{children:"maxRounds"})," is unchanged; raising ",(0,r.jsx)(s.code,{children:"maxRounds"})," immediately relaxes up to the new cap, while lowering ",(0,r.jsx)(s.code,{children:"maxRounds"})," or switching to ",(0,r.jsx)(s.code,{children:"pause"})," immediately enforces the new cap (preserving completed counts and never auto-approving held messages)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"chatGroupChatPolicies"})}),(0,r.jsxs)(s.td,{children:["Per-chat override map: ",(0,r.jsx)(s.code,{children:'{ "oc_xxx": { "humans"?, "bots"?, "botRounds"? } }'}),". Wins over ",(0,r.jsx)(s.code,{children:"groupChatPolicy"}),"; supports per-field inheritance and reverse overrides (",(0,r.jsx)(s.code,{children:"open"})," → ",(0,r.jsx)(s.code,{children:"restricted"}),"). Removing a field or chat restores inheritance"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"nativeOwnerSendEnabled"})}),(0,r.jsxs)(s.td,{children:["Per-bot tri-state switch for native Feishu ",(0,r.jsx)(s.code,{children:"im:message.send_as_user"}),". Unset by default: keeps new Session History native owner-send disabled (never auto-enables when OAuth exists) while preserving existing explicitly configured Steward / AI Twin native paths. ",(0,r.jsx)(s.code,{children:"true"})," enables native owner-send after explicit preview and confirmation. Explicit ",(0,r.jsx)(s.code,{children:"false"})," enforces server-side blocking across every native ",(0,r.jsx)(s.code,{children:"send_as_user"})," entry scoped to this Bot (Session History, direct private-Bot send, platform send, Steward, and AI Twin native paths) without affecting ordinary Bot replies, ",(0,r.jsx)(s.code,{children:"imUserBridge"})," plugins, or other Bots"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"p2pOpen"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," lets anyone within the Feishu app's availability scope DM the bot (talk only). Groups are unaffected"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"oncallChats"})}),(0,r.jsxs)(s.td,{children:["Oncall bindings: ",(0,r.jsx)(s.code,{children:'[{ "chatId": "oc_xxx", "workingDir": "~/projects/foo" }]'}),". See ",(0,r.jsx)(s.a,{href:"/en/oncall.html",children:"Oncall"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"defaultOncall"})}),(0,r.jsxs)(s.td,{children:["Auto-bind oncall on the first new topic in a new group: ",(0,r.jsx)(s.code,{children:'{ "enabled": true, "workingDir": "~/foo", "since": <epoch ms> }'}),". Groups that existed before ",(0,r.jsx)(s.code,{children:"since"})," are unaffected"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"blockedUsers"})}),(0,r.jsxs)(s.td,{children:["Blocklist (same formats as ",(0,r.jsx)(s.code,{children:"allowedUsers"}),"). Applies in groups and DMs and beats every allow rule; blocked people don't trigger access request cards. Admins can't be blocked"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"globalGrants"})," / ",(0,r.jsx)(s.code,{children:"chatGrants"})]}),(0,r.jsxs)(s.td,{children:["Per-person talk grants (global / per group). Usually written by ",(0,r.jsx)(s.code,{children:"/grant"})," cards and kept in the grant store, see ",(0,r.jsx)(s.a,{href:"#grant-store",children:"Grant store"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"messageQuota"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'{ "defaultLimit": N }'}),": how many messages a guest let in by a grant card can send; 3 if not set. Oncall groups have no quota; ",(0,r.jsx)(s.code,{children:"/grant @user N"})," always uses N"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"grantDefaultDurationMs"})}),(0,r.jsx)(s.td,{children:"Default validity of new grant cards (ms); 1 hour if not set"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"restrictGrantCommands"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"}),": people allowed in only by a per-person grant can't use any slash command, just chat"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"canTalkDaemonCommands"})}),(0,r.jsxs)(s.td,{children:["Open the listed botmux commands (e.g. ",(0,r.jsx)(s.code,{children:"/status"}),") to anyone who can talk to the bot; by default they're admin-only. See ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoGrantRequestCards"})}),(0,r.jsxs)(s.td,{children:["On by default: when someone without access @-mentions the bot, send an access request card to the admins. ",(0,r.jsx)(s.code,{children:"false"})," ignores them silently"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"p2pDeniedReply"})}),(0,r.jsxs)(s.td,{children:["Unset by default. Text (up to 500 characters) sent when someone without talk permission DMs the bot, e.g. which group to @ it in. It grants no access, and each person gets it at most once every 24 hours; see ",(0,r.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"grantRequestToOwnerDm"})}),(0,r.jsxs)(s.td,{children:["Off by default. With ",(0,r.jsx)(s.code,{children:"true"}),", if nobody in the conversation can act on the request card (e.g. no admin in the group, or a blocked DM), the card goes to the primary admin's DM instead"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"trustSameOwnerBots"})}),(0,r.jsxs)(s.td,{children:["On by default: other bots on this machine with the same admins can run admin commands, and people they name when @-mentioning this bot get talk access in that group. With ",(0,r.jsx)(s.code,{children:"false"}),", same-machine bots can only talk"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"grantDelegateBots"})}),(0,r.jsxs)(s.td,{children:["Extra external bots to trust (",(0,r.jsx)(s.code,{children:"ou_"})," or ",(0,r.jsx)(s.code,{children:"cli_"}),"). When a listed bot @-mentions this bot, people named in the same message get talk access in that group (talk only). Empty by default"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"acceptSlashFromBots"})}),(0,r.jsxs)(s.td,{children:["On by default: accept slash commands sent by other bots via ",(0,r.jsx)(s.code,{children:"botmux send --slash"}),". With ",(0,r.jsx)(s.code,{children:"false"})," those messages are treated as plain text. Humans are unaffected"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"allowArbitraryMention"})}),(0,r.jsxs)(s.td,{children:["Off by default. When on, the model can ",(0,r.jsx)(s.code,{children:"botmux send --mention"})," anyone in the group (membership is checked), not just the person who sent this turn"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoInviteOwnerOnGroupAdd"})}),(0,r.jsxs)(s.td,{children:["On by default: when the bot is added to a new group, it pulls the primary admin in too. Set ",(0,r.jsx)(s.code,{children:"false"})," for cases like alert platforms creating many incident groups"]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"file-sandbox-and-credentials",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#file-sandbox-and-credentials",children:"#"}),"File sandbox and credentials"]}),`
`,(0,r.jsxs)(s.p,{children:["Details in ",(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"File sandbox"}),"."]}),`

































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sandbox"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'"oncall"'})," (or ",(0,r.jsx)(s.code,{children:"true"}),"): allowlist isolation, the agent can only read and write the project and its own home; ",(0,r.jsx)(s.code,{children:'"scratch"'}),": throwaway draft, the agent can read the whole machine but every write goes to a temporary layer; ",(0,r.jsx)(s.code,{children:"false"})," / ",(0,r.jsx)(s.code,{children:'"off"'}),": no isolation"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sandboxPaths"})}),(0,r.jsxs)(s.td,{children:["Extra paths under allowlist isolation: ",(0,r.jsx)(s.code,{children:'{ "readWrite": [...], "readOnly": [...], "deny": [...] }'}),". Legacy ",(0,r.jsx)(s.code,{children:"sandboxHidePaths"})," and ",(0,r.jsx)(s.code,{children:"sandboxReadonlyPaths"})," are still read and migrated automatically at startup"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"scratchStorage"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"scratch"})," only: ",(0,r.jsx)(s.code,{children:'"tmpfs"'})," (default, in memory, gone on restart) or ",(0,r.jsx)(s.code,{children:'"disk"'})," (on disk, can resume after a daemon restart)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"scratchTmpfsSizeMb"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"scratch"})," + tmpfs only: size cap in MB; default ",(0,r.jsx)(s.code,{children:"0"})," uses the kernel default (about half of RAM)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"scratchDenyPaths"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"scratch"})," only: extra paths to hide. botmux's own credentials are always hidden"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sandboxNetwork"})}),(0,r.jsxs)(s.td,{children:["Default ",(0,r.jsx)(s.code,{children:"true"})," keeps network access; ",(0,r.jsx)(s.code,{children:"false"})," cuts ordinary outbound network"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sandboxNetworkPolicy"})}),(0,r.jsx)(s.td,{children:"Advanced network policy that filters target IPs separately for public and private ranges"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sandboxWithholdBotSecret"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"oncall"})," only, off by default. When on, the sandbox cannot read this bot's Lark App Secret; ",(0,r.jsx)(s.code,{children:"botmux send"})," / ",(0,r.jsx)(s.code,{children:"history"})," / ",(0,r.jsx)(s.code,{children:"quoted"})," are all carried out by the daemon outside the sandbox. See ",(0,r.jsx)(s.a,{href:"/en/sandbox.html#withhold-bot-secret",children:"File sandbox"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"credentialsSourceDir"})}),(0,r.jsxs)(s.td,{children:["A ",(0,r.jsx)(s.code,{children:"claude-code"})," bot copies its login from this directory on every cold start instead of using the machine's shared login, with allowlist isolation (",(0,r.jsx)(s.code,{children:"oncall"}),") or the sandbox off; ",(0,r.jsx)(s.code,{children:"scratch"})," refuses to start. An unsandboxed bot switches to its own CLI data directory. Useful for several accounts on one machine"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexAuthSync"})}),(0,r.jsxs)(s.td,{children:["Codex login policy: ",(0,r.jsx)(s.code,{children:"shared"})," (default) uses the global login; ",(0,r.jsx)(s.code,{children:"isolated"})," always uses this bot's own ",(0,r.jsx)(s.code,{children:"CODEX_HOME"})," and never reads or copies global credentials"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"triggerUserAuth"})}),(0,r.jsxs)(s.td,{children:["Off by default. When on, tools such as ",(0,r.jsx)(s.code,{children:"lark-cli"})," in the session run with the authorization of the person who sent the message; people who haven't authorized get an authorization link"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"larkToolBinding"})}),(0,r.jsxs)(s.td,{children:["On by default: ",(0,r.jsx)(s.code,{children:"lark-cli"})," in the session uses the current bot's app identity, and ",(0,r.jsx)(s.code,{children:"--as user"})," / ",(0,r.jsx)(s.code,{children:"--profile"})," can switch. ",(0,r.jsx)(s.code,{children:"false"})," injects no bot credentials at all"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"docCommentEditPolicy"})}),(0,r.jsxs)(s.td,{children:["Who can trigger direct document edits by mentioning the bot in a Feishu document comment: ",(0,r.jsx)(s.code,{children:"owner"})," (default), ",(0,r.jsx)(s.code,{children:"allowed-users"}),", ",(0,r.jsx)(s.code,{children:"doc-editors"})," (verifies Feishu edit permission, fail-closed), or ",(0,r.jsx)(s.code,{children:"always"}),". Takes effect immediately"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"docCommentNotifyOwner"})}),(0,r.jsxs)(s.td,{children:["On by default: DM the bot owner whenever someone else mentions the bot in a document comment (refuses if the DM fails). Set ",(0,r.jsx)(s.code,{children:"false"})," to skip owner notifications and reply directly. Takes effect immediately"]})]})]})]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["The ZMX backend can't enforce the file sandbox; sandboxed combinations are refused at startup. See ",(0,r.jsx)(s.a,{href:"/en/zmx.html",children:"ZMX backend"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"protected-local-mcp-capabilities",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#protected-local-mcp-capabilities",children:"#"}),"Protected local MCP capabilities"]}),`
`,(0,r.jsxs)(s.p,{children:["A local stdio MCP server can request one optional protected capability in its plugin-private ",(0,r.jsx)(s.code,{children:"mcp/index.json"}),". The capability ID is opaque to Botmux; use a non-business-specific fixture such as:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "transport"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "stdio"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"node"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "./mcp/server.js"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "protectedCapability"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "fixture.secret.v1"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"protectedCapability"})," is not supported for streamable HTTP MCP servers; a plugin descriptor that combines them is rejected. The descriptor does not supply the secret source, principal policy, or containment rules; those bindings come only from machine-level configuration."]}),`
`,(0,r.jsxs)(s.p,{children:["Within ",(0,r.jsx)(s.code,{children:"bots.json"}),", the ",(0,r.jsx)(s.code,{children:"plugins"})," array only enables installed plugins for that bot:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "plugins"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"fixture-plugin"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Do not put protected capability bindings, secret sources, secret values, or rollout state in ",(0,r.jsx)(s.code,{children:"bots.json"}),". Operators bind the opaque capability ID in the machine-level ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "protectedMcpCapabilities"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "fixture.secret.v1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "allowedPluginIds"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"fixture-plugin"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "secret"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "source"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "file"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "path"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ".botmux/secrets/fixture-protected-secret"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "principal"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "verified-human-email"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "containmentProfile"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "local-stdio-secret-v1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "isolation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "protectedHomePaths"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'".fixture-credential"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "redactEnv"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"FIXTURE_AUTH_TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Missing ",(0,r.jsx)(s.code,{children:"enabled"})," defaults to disabled; only JSON boolean ",(0,r.jsx)(s.code,{children:"true"})," enables the binding. Non-boolean values such as ",(0,r.jsx)(s.code,{children:'"true"'})," or ",(0,r.jsx)(s.code,{children:"1"})," reject the entire record. Secrets support only ",(0,r.jsx)(s.code,{children:'{ "source": "file", "path": "<Home-relative path>" }'}),", rooted at the daemon account's trusted Home. Absolute paths, ",(0,r.jsx)(s.code,{children:"."}),"/",(0,r.jsx)(s.code,{children:".."})," components, and symlinks are rejected. Operators must preprovision a nonempty regular file owned by the current user with exact mode ",(0,r.jsx)(s.code,{children:"0600"}),", at most 64 KiB. Botmux never repairs unsafe files and never captures or caches secrets at daemon startup. It reads the file before each new worker fork, pinning directory fds and opening each component without following symlinks so an intermediate replacement cannot redirect the read."]}),`
`,(0,r.jsxs)(s.p,{children:["The secret reaches an authorized MCP only through the one-shot fd channel, never argv, generic environments, or logs. Rotation takes effect on the next worker fork; an existing MCP retains its startup secret until that session is recreated. Every valid configured secret file is automatically denied in all relevant session sandboxes, including bots without the matching plugin and disabled capabilities. Additional ",(0,r.jsx)(s.code,{children:"protectedHomePaths"})," remain scoped to matching plugins. Current configuration supplies the ",(0,r.jsx)(s.code,{children:"redactEnv"})," names and recognizable valid names from rejected legacy ",(0,r.jsx)(s.code,{children:'source: "env"'})," records for worker, model, and generic plugin environment redaction; legacy environment sources grant no write capability. Machine configuration changes follow the global configuration's short cache refresh rules."]}),`
`,(0,r.jsxs)(s.p,{children:["At MCP process startup, Botmux uses the ordinary stdio transport without a protected secret file descriptor if the capability is disabled or not provisioned, the plugin is outside ",(0,r.jsx)(s.code,{children:"allowedPluginIds"}),", the configured containment prerequisites are not satisfied, or the daemon cannot provide the one-shot channel. The server can still start and expose read-only tools. A ",(0,r.jsx)(s.code,{children:"tools/call"})," on that connection receives neither ",(0,r.jsx)(s.code,{children:"botmuxTrustedPrincipal"})," nor ",(0,r.jsx)(s.code,{children:"botmuxGrantedCapabilities"}),"; the plugin must fail closed for protected writes."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"principal"})," is evaluated for each ",(0,r.jsx)(s.code,{children:"tools/call"}),", not when the MCP process starts. If the global binding, plugin allowlist, containment prerequisites, and daemon channel all succeeded at startup, the long-lived process may already hold the one-shot secret even when a later call lacks its required verified human principal or other call-time grant condition. Botmux omits ",(0,r.jsx)(s.code,{children:"botmuxTrustedPrincipal"})," and ",(0,r.jsx)(s.code,{children:"botmuxGrantedCapabilities"})," from that call, and the plugin must reject the protected write. For ",(0,r.jsx)(s.strong,{children:"every"})," protected write, the plugin must freshly validate ",(0,r.jsx)(s.code,{children:"botmuxTrustedPrincipal"})," and confirm that ",(0,r.jsx)(s.code,{children:"botmuxGrantedCapabilities"})," contains the exact capability ID. It must never cache or reuse a principal, capability, or authorization result from an earlier call; any missing, mismatched, or stale field must fail closed. Isolation paths and environment redaction remain active for a matching enabled plugin even while the capability itself is disabled."]}),`
`,(0,r.jsxs)(s.p,{children:["To migrate legacy environment secrets, provision the safe file and change the configuration to ",(0,r.jsx)(s.code,{children:'source: "file"'}),", then remove the old variable from the daemon launch source and restart the daemon. Deleting ",(0,r.jsx)(s.code,{children:"process.env"})," cannot erase an old process's ",(0,r.jsx)(s.code,{children:"/proc/<pid>/environ"}),". Before adding or changing secret paths, terminate and recreate old CLI sessions so their file denies cover the new paths; a hot update cannot revoke access already granted to old processes. Prefer rotation via atomic replacement at a fixed protected path. Protected files or other isolation requirements disable bare-host one-shot title generation and retain placeholder titles; ordinary session reads are unaffected."]}),`
`,(0,r.jsx)(s.p,{children:"A restarted stdio MCP process currently cannot receive the one-shot secret again and falls back to read-only; recreate the session to restore protected capabilities. User-visible errors from the different policy collection entry points remain a follow-up."}),`
`,(0,r.jsxs)(s.h3,{id:"trigger-user-auth",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#trigger-user-auth",children:"#"}),"Run CLI calls as the message sender (",(0,r.jsx)(s.code,{children:"triggerUserAuth"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Off by default."})," When on, ",(0,r.jsx)(s.code,{children:"lark-cli"})," / ",(0,r.jsx)(s.code,{children:"bytedcli"})," in this bot's sessions run with the authorization of whoever sent the current message, not whatever is logged in on the machine. Useful when several people share one bot: each message reads docs, checks calendars or calls internal platforms as its own sender."]}),`
`,(0,r.jsxs)(s.p,{children:["Pick one way to turn it on. It ",(0,r.jsx)(s.strong,{children:"takes effect for new sessions"})," (",(0,r.jsx)(s.code,{children:"/restart"})," an existing one):"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Dashboard"}),": ",(0,r.jsx)(s.strong,{children:"Bot Config → Security → Trigger-user auth"}),", switch on ",(0,r.jsx)(s.strong,{children:"Run CLI calls as the message sender"})," and tick the tools it should cover."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"In Lark"})," (admins): ",(0,r.jsx)(s.code,{children:'/botconfig set triggerUserAuth {"enabled":true,"tools":["lark-cli","bytedcli"]}'}),"; turn it off with ",(0,r.jsx)(s.code,{children:"/botconfig unset triggerUserAuth"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"bots.json"}),":"]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"triggerUserAuth"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "tools"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"lark-cli"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bytedcli"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"Rules:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Only ",(0,r.jsx)(s.code,{children:'"enabled": true'})," turns it on. Leaving out ",(0,r.jsx)(s.code,{children:"tools"})," covers every tool; an unknown tool name is an error rather than a silent downgrade."]}),`
`,(0,r.jsxs)(s.li,{children:["Optional ",(0,r.jsx)(s.code,{children:"capabilities"})," switches each capability separately: ",(0,r.jsx)(s.code,{children:"lark-user"})," (Feishu user identity, ",(0,r.jsx)(s.code,{children:"lark-cli --as user"}),"), ",(0,r.jsx)(s.code,{children:"bytecloud"})," (ByteCloud: bytedcli, codebase, git push and bitscli / bits-cli, one switch) and ",(0,r.jsx)(s.code,{children:"meego"})," (",(0,r.jsx)(s.code,{children:"bytedcli meego"})," only; the standalone ",(0,r.jsx)(s.code,{children:"meegle"})," command is not governed). An unknown value is an error. When absent it is derived from ",(0,r.jsx)(s.code,{children:"tools"})," (",(0,r.jsx)(s.code,{children:"lark-cli"})," → ",(0,r.jsx)(s.code,{children:"lark-user"}),", ",(0,r.jsx)(s.code,{children:"bytedcli"})," → ",(0,r.jsx)(s.code,{children:"bytecloud"})," + ",(0,r.jsx)(s.code,{children:"meego"}),"). With ",(0,r.jsx)(s.code,{children:"bytecloud"})," or ",(0,r.jsx)(s.code,{children:"meego"})," left off the matching commands stay native: they run on this machine's own login with no botmux involvement. With ",(0,r.jsx)(s.code,{children:"lark-user"})," left off there are two cases: a legacy config that only sets ",(0,r.jsx)(s.code,{children:"tools"})," (with no ",(0,r.jsx)(s.code,{children:"capabilities"}),") keeps the upstream behavior, where ",(0,r.jsx)(s.code,{children:"lark-cli --as user"})," uses the current turn sender's own authorization; only when ",(0,r.jsx)(s.code,{children:"capabilities"})," is set explicitly without ",(0,r.jsx)(s.code,{children:"lark-user"})," does ",(0,r.jsx)(s.code,{children:"lark-cli --as user"})," run natively on this machine's own lark-cli config and login, with botmux injecting no credentials and issuing no authorization request (",(0,r.jsx)(s.code,{children:"botmux auth request"})," returns ",(0,r.jsx)(s.code,{children:"lark_user_auth_disabled"})," for lark-cli)."]}),`
`,(0,r.jsxs)(s.li,{children:["When someone who hasn't authorized makes a call, the command is refused and the refusal carries an authorization link. The AI can also send that person a link itself with ",(0,r.jsx)(s.code,{children:"botmux auth request"})," (see ",(0,r.jsx)(s.a,{href:"/en/cli-commands.html#agent-auth-request",children:"Agent-initiated authorization"}),"), or ask them to send ",(0,r.jsx)(s.code,{children:"/login"})," in the topic. Retry after authorizing."]}),`
`,(0,r.jsxs)(s.li,{children:["It never falls back to running as the bot or as anyone else, and there is no machine-login fallback option; a legacy ",(0,r.jsx)(s.code,{children:"fallback"})," field in old configs is ignored. ",(0,r.jsx)(s.code,{children:"bytedcli"})," has no bot identity, so an unauthorized call simply fails."]}),`
`,(0,r.jsxs)(s.li,{children:["Optional fields: ",(0,r.jsx)(s.code,{children:"credentialSource"})," (",(0,r.jsx)(s.code,{children:"auto"})," by default / ",(0,r.jsx)(s.code,{children:"platform"})," ",(0,r.jsx)(s.a,{href:"/en/platform.html",children:"central platform"})," only / ",(0,r.jsx)(s.code,{children:"local"})," local QR login only), ",(0,r.jsx)(s.code,{children:"delegateOnMention"})," (default ",(0,r.jsx)(s.code,{children:"true"}),", see ",(0,r.jsx)(s.a,{href:"/en/permissions.html#delegate-on-mention",children:"Carry the sender over on @ handoffs"}),"), ",(0,r.jsx)(s.code,{children:"allowSpeakerSwitch"})," (default ",(0,r.jsx)(s.code,{children:"false"}),": when ",(0,r.jsx)(s.code,{children:"true"}),", a multi-speaker topic lets you prefix a single command with ",(0,r.jsx)(s.code,{children:"BOTMUX_AS=<open_id>"})," to run it as another speaker of the current turn; when off, the default, ",(0,r.jsx)(s.code,{children:"BOTMUX_AS"})," is always refused), ",(0,r.jsx)(s.code,{children:"allowTalkPrincipal"})," (default ",(0,r.jsx)(s.code,{children:"false"}),": a call with no sender, such as a background job or a wake-up, runs as the last person who drove the session, and by default only if that person may operate the bot. When ",(0,r.jsx)(s.code,{children:"true"}),", someone who may only talk to the bot qualifies too; if that permission comes from an allowed chat group, on-call or a per-chat grant, their membership of that chat is looked up on every use, and having left it or a failed lookup refuses. Bots on the hosted transport already allow this and need no setting), ",(0,r.jsx)(s.code,{children:"gitHost"})," (git pushes to that code host also authenticate as the current turn's sender)."]}),`
`,(0,r.jsxs)(s.li,{children:["Set ",(0,r.jsx)(s.code,{children:"triggerUserAuth.gitCommitIdentity: true"})," on a shared Linux host to use the verified turn actor as the default Git author and committer for ",(0,r.jsx)(s.code,{children:"commit"}),", ",(0,r.jsx)(s.code,{children:"commit-tree"}),", ",(0,r.jsx)(s.code,{children:"merge"}),", ",(0,r.jsx)(s.code,{children:"cherry-pick"}),", ",(0,r.jsx)(s.code,{children:"revert"}),", ",(0,r.jsx)(s.code,{children:"rebase"}),", ",(0,r.jsx)(s.code,{children:"am"})," and ",(0,r.jsx)(s.code,{children:"pull"}),". The session PATH wrapper resolves the actor on each invocation and refuses these commands if verification fails (including fast-forward pulls). Git retains original authors during replay and honors explicit identity overrides. Ambient ",(0,r.jsx)(s.code,{children:"GIT_AUTHOR_*"})," / ",(0,r.jsx)(s.code,{children:"GIT_COMMITTER_*"})," identity environment variables are cleared on the governed path so shell profiles cannot override the attested actor. Absolute Git paths and aliases are outside this wrapper’s coverage. Governed commands do not currently support ",(0,r.jsx)(s.code,{children:"BOTMUX_AS"})," and refuse it. Oncall with networking disabled, or slirp isolating the daemon loopback, is rejected at session startup. The option defaults to false and takes effect on session spawn; it is also available as a toggle in the bot's Security section of the Dashboard."]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"legacy-user-token",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#legacy-user-token",children:"#"}),"Upgrade note: old-format authorizations need a fresh ",(0,r.jsx)(s.code,{children:"/login"})]}),`
`,(0,r.jsxs)(s.p,{children:["Since v3.20, the Lark user authorizations botmux stores itself are kept per app and per authorizing person (",(0,r.jsx)(s.code,{children:"~/.botmux/data/user-token-<appId>-<openId>.json"}),"). The older files (",(0,r.jsx)(s.code,{children:"user-token-<appId>.json"}),", ",(0,r.jsx)(s.code,{children:"user-token.json"}),") don't say who authorized them, so nothing that has to act as a specific person uses them any more."]}),`
`,(0,r.jsxs)(s.p,{children:["A bot that only has an old-format authorization loses those user-identity features. ",(0,r.jsxs)(s.strong,{children:["Have the person send ",(0,r.jsx)(s.code,{children:"/login"})," once in a topic"]})," to restore them. ",(0,r.jsx)(s.code,{children:"/login"})," only refreshes the stored authorization; running CLI calls as the sender still has to be turned on separately as described above."]}),`
`,(0,r.jsxs)(s.h2,{id:"cards-and-terminal",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cards-and-terminal",children:"#"}),"Cards and terminal"]}),`
`,(0,r.jsxs)(s.p,{children:["What the cards look like and what each switch does: see ",(0,r.jsx)(s.a,{href:"/en/cards.html",children:"Live streaming cards"}),"."]}),`





























































































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardMermaid"})}),(0,r.jsxs)(s.td,{children:["Enable Mermaid in final Feishu replies. Off by default. Requires a ",(0,r.jsx)(s.a,{href:"/en/cards.html#reply-mermaid",children:"sandboxed Linux renderer"}),"."]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardMermaidMaxDiagrams"})}),(0,r.jsx)(s.td,{children:"Distinct diagrams per final reply, 1–32. Default 4."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardMermaidTimeoutSeconds"})}),(0,r.jsx)(s.td,{children:"Shared render and upload deadline, 1–60 seconds. Default 10."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardMermaidCacheHours"})}),(0,r.jsx)(s.td,{children:"Image key lifetime, 0–720 hours. Default 168. Zero disables caching."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardMermaidMaxWidth"})}),(0,r.jsx)(s.td,{children:"Default 360 px. 278–580 px for Mermaid images in Feishu cards. Set to 0 for full width. Click to preview. Width changes reuse cached images. The durable primary outbox stores a single layout and always uses full-width images"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"adaptiveReplies"})}),(0,r.jsxs)(s.td,{children:["Off by default. Set to ",(0,r.jsx)(s.code,{children:"true"})," to prefer chat bubbles in Lark default mode and let the model choose rich text or cards when needed. Has no effect in dynamic single-card mode."]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardMode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"legacy"})," (default): progress and answer are sent separately; ",(0,r.jsx)(s.code,{children:"unified"}),": a turn's progress, tool calls and final answer all update one card. Works for non-sandboxed Claude Code / Codex / Grok / TraeX / Pi / Kimi sessions, from the next turn"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardShowTools"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"unified"})," only: ",(0,r.jsx)(s.code,{children:"false"})," hides tool calls on the card; thinking summaries and progress still show"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardFinalAsNewMessageAfterMs"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"unified"})," only, off by default: once a turn has run this long since its question, the final answer goes out as a new message instead of being edited into the card already on screen, because Lark does not notify anyone when a card is edited. Milliseconds, range 0 to 7 days, for example ",(0,r.jsx)(s.code,{children:"300000"})," (5 minutes); ",(0,r.jsx)(s.code,{children:"0"})," always sends a new message. Faster turns keep the answer on the card. The wait starts at each question, queued follow-ups included, and a daemon restart does not reset it. The original card stays behind as a one-line status plus the collapsed activity, unless ",(0,r.jsx)(s.code,{children:"settledReplyCardProcess"})," says otherwise: ",(0,r.jsx)(s.code,{children:"strip"})," later removes the activity and ",(0,r.jsx)(s.code,{children:"recall"})," withdraws the card. If Lark permanently refuses an answer's card update (for example the card is past its edit window), that answer goes out as a new message even before the wait is over. Failure notices still update the card. Applies to both ",(0,r.jsx)(s.code,{children:"botmux send --response-kind final"})," and answers botmux forwards on its own. Also settable with ",(0,r.jsx)(s.code,{children:"/botconfig set replyCardFinalAsNewMessageAfterMs 300000"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"settledReplyCardProcess"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"unified"}),' only: what to do with the "📋 Activity" panel of a normally finished turn after a delay. ',(0,r.jsx)(s.code,{children:"keep"})," (default) leaves it; ",(0,r.jsx)(s.code,{children:"strip"})," re-renders the card without the panel, keeping the answer and footer; ",(0,r.jsx)(s.code,{children:"recall"}),' withdraws the whole card (Lark leaves a grey "message recalled" notice) ',(0,r.jsx)(s.strong,{children:"only when"})," the answer already went out as its own message (for example ",(0,r.jsx)(s.code,{children:"botmux send --response-kind final"}),") or the turn deliberately sent nothing (",(0,r.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"}),", so the card has no answer); otherwise it falls back to ",(0,r.jsx)(s.code,{children:"strip"}),". Failed, stopped, waiting-for-input cards, cards with an unanswered question and cards in oncall groups are never touched; running cards are unaffected. Also settable with ",(0,r.jsx)(s.code,{children:"/botconfig set settledReplyCardProcess strip"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"settledReplyCardProcessDelayMs"})}),(0,r.jsxs)(s.td,{children:["How long to wait (cards that ",(0,r.jsx)(s.code,{children:"recall"})," withdraws entirely use ",(0,r.jsx)(s.code,{children:"settledReplyCardRecallDelayMs"})," below), counted from the end of the turn, before the option above applies. Milliseconds, default ",(0,r.jsx)(s.code,{children:"600000"})," (10 minutes), range 0 to 7 days. Very short delays (a few seconds) risk racing a late next-step hint or answer against a card that is already gone; keep it at minutes. After a daemon restart, unprocessed cards that are not yet due are scheduled for their remaining time and cards overdue by at most 24 hours are processed right away; cards overdue for longer stay as they are"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"settledReplyCardRecallDelayMs"})}),(0,r.jsxs)(s.td,{children:["Separate delay for cards that ",(0,r.jsx)(s.code,{children:"recall"})," withdraws entirely (the turn deliberately sent nothing, or the answer went out as its own message). Milliseconds, default ",(0,r.jsx)(s.code,{children:"10000"}),' (10 seconds), same range as above. These cards are the most confusing ones to leave in a thread, hence the much shorter default; if an answer has landed on the card by the time it fires, the card is not stripped early but handled with the delay above. Recall uses Lark\'s public recall-message API, which leaves a "message recalled" notice in the chat']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"disableStreamingCard"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," stops sending the live terminal status card. The web terminal still runs and final answers are still sent"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"silentTurnReceipt"})}),(0,r.jsxs)(s.td,{children:["Default on: when a turn that explicitly @-mentioned the bot ends with ",(0,r.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"}),", the chat gets a 「已处理完毕」 auto receipt so the sender can tell deliberate silence from an unresponsive bot. ",(0,r.jsx)(s.code,{children:"false"})," stops posting that receipt (replays of the same turn stay silent too); required-answer warnings still go out. Meant for fleets with heavy bot-to-bot @ traffic where these receipts pile up as noise. Toggle it in Dashboard under ",(0,r.jsx)(s.strong,{children:"Bot Config → Task Cards"}),", or run ",(0,r.jsx)(s.code,{children:"/botconfig set silentTurnReceipt off"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"silentTurnRecheck"})}),(0,r.jsxs)(s.td,{children:["Off by default. With ",(0,r.jsx)(s.code,{children:"true"}),", a turn a person addressed directly to this bot (an @ or a DM; an un-@'d topic message does not count) that ends with ",(0,r.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"})," without any ",(0,r.jsx)(s.code,{children:"botmux send"})," starts one more turn asking the model to look at that message again and reply now if it should. At most once per message; if it still decides no reply is needed, the turn stays silent as usual (the receipt is posted only then). Turns with newer messages waiting, stopped turns, messages from bots, replies on the owner's behalf, message-listener input, required-reply turns (a missing answer has its own warning), and scheduled / trigger / HTTP turns are not rechecked. Each recheck costs one extra turn: search the log for ",(0,r.jsx)(s.code,{children:"[silent-recheck]"}),"; its turnId starts with ",(0,r.jsx)(s.code,{children:"bmx-silent-recheck:"}),". Also ",(0,r.jsx)(s.code,{children:"/botconfig set silentTurnRecheck on"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"hiddenStreamingCardButtons"})}),(0,r.jsxs)(s.td,{children:["Hide buttons on the live card: ",(0,r.jsx)(s.code,{children:"output"}),", ",(0,r.jsx)(s.code,{children:"terminal"}),", ",(0,r.jsx)(s.code,{children:"writeLink"}),", ",(0,r.jsx)(s.code,{children:"compact"}),", ",(0,r.jsx)(s.code,{children:"stop"}),", ",(0,r.jsx)(s.code,{children:"close"}),". E.g. ",(0,r.jsx)(s.code,{children:'["terminal", "writeLink", "close"]'}),". Also ",(0,r.jsx)(s.code,{children:"/botconfig set hiddenStreamingCardButtons terminal,close"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"streamingCardCommandButtons"})}),(0,r.jsxs)(s.td,{children:["Claude Code sessions only: up to 4 extra live-card buttons, each typing one fixed slash command into the session, e.g. ",(0,r.jsx)(s.code,{children:'[{"label": "📊 Context", "command": "/context"}]'}),". ",(0,r.jsx)(s.code,{children:"label"})," is at most 24 characters; ",(0,r.jsx)(s.code,{children:"command"})," must be a single-line slash command. A click while the session is busy is queued and sent once it is free; it is not sent (and the session says so) if the session switches conversation, the buttons change, or the clicker loses operate permission in the meantime. Unset by default: the card is unchanged. See ",(0,r.jsx)(s.a,{href:"/en/cards.html#command-buttons",children:"Live streaming card"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claudeEffortApplyNow"})}),(0,r.jsxs)(s.td,{children:["Claude Code only: after an effort pick on the live card, an idle session reloads in place (",(0,r.jsx)(s.code,{children:"--resume"}),", conversation kept) so the new effort applies right away. Off by default: the pick is saved for this session and applies at its next launch"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claudeAdvisorButton"})}),(0,r.jsxs)(s.td,{children:["Claude Code only: an Advisor dropdown on the live card (follow default / on / off) that applies to that session only and never changes Claude Code's global settings; a pick reloads the session in place (conversation kept). Off by default. See ",(0,r.jsx)(s.a,{href:"/en/cards.html#advisor-picker",children:"Live streaming card"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claudeAdvisorButtonModel"})}),(0,r.jsxs)(s.td,{children:["Advisor model the dropdown's ",(0,r.jsx)(s.strong,{children:"On"})," uses, such as ",(0,r.jsx)(s.code,{children:"fable"}),", ",(0,r.jsx)(s.code,{children:"opus"}),", ",(0,r.jsx)(s.code,{children:"sonnet"})," or a full model id. Default ",(0,r.jsx)(s.code,{children:"opus"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pinStreamingCard"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," pins the current live status card; off by default. A failed pin doesn't affect anything else. Turn it off for one group with ",(0,r.jsx)(s.code,{children:"/card pin off"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"streamingCardAutoTitle"})}),(0,r.jsxs)(s.td,{children:["Prefer the manual session title or the CLI's native AI-summarized title (Antigravity, Claude Code / Aiden / Seed / Relay [Genius is currently excluded], and Codex) in the live card header and follow updates as the CLI refreshes its summary; off by default. Until a title is available the header falls back to the current-turn user input; reading local metadata adds no model calls. Codex adopt/external historical sessions without a replayable native-title event keep the fallback instead of backfilling an existing title. Configurable in Dashboard card behavior, via ",(0,r.jsx)(s.code,{children:"/botconfig set streamingCardAutoTitle on"}),", or ",(0,r.jsx)(s.code,{children:"botmux setup add/edit --streaming-card-auto-title true"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cotEnabled"})}),(0,r.jsxs)(s.td,{children:['Off for adaptive replies, on otherwise. Explicit settings take precedence. Show the model\'s thinking and tool calls live as a native Feishu "thinking" message. Turn off for one group with ',(0,r.jsx)(s.code,{children:"/cot off"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"usageDisplay"})}),(0,r.jsxs)(s.td,{children:["Where Context / Token usage shows: ",(0,r.jsx)(s.code,{children:"streaming"})," (default, live card body), ",(0,r.jsx)(s.code,{children:"footer"})," (answer card footer), ",(0,r.jsx)(s.code,{children:"off"}),". Display only; usage accounting is unaffected. Legacy ",(0,r.jsx)(s.code,{children:"showUsageInCardFooter: false"})," means ",(0,r.jsx)(s.code,{children:"off"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"showUsageQuota"})}),(0,r.jsxs)(s.td,{children:["Whether to show ",(0,r.jsx)(s.code,{children:"5h"})," / ",(0,r.jsx)(s.code,{children:"7d"})," rolling account quota in the card usage line; on by default. Set ",(0,r.jsx)(s.code,{children:"false"})," to hide ",(0,r.jsx)(s.code,{children:"5h"})," / ",(0,r.jsx)(s.code,{children:"7d"})," while keeping context usage, token stats, custom extensions, and model info. Display only"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cardFooterExtension"})}),(0,r.jsxs)(s.td,{children:["Append a few custom text segments after the usage, produced by a command you configure: ",(0,r.jsx)(s.code,{children:'{"command": "<command>", "refreshSeconds": 60}'}),". The command runs via ",(0,r.jsx)(s.code,{children:"/bin/sh -c"}),", one copy per bot; ",(0,r.jsx)(s.code,{children:"refreshSeconds"})," defaults to 60, range 10–3600. Output is read line by line (or as ",(0,r.jsx)(s.code,{children:'{"segments": [...]}'}),"), up to 4 segments of up to 40 characters each. A command that takes over 3 seconds counts as failed; failures keep the last result, and after 10 minutes without a success the text is hidden. See ",(0,r.jsx)(s.a,{href:"/en/cards.html",children:"Live streaming cards"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"brandLabel"})}),(0,r.jsxs)(s.td,{children:["Card signature. Empty shows the default ",(0,r.jsx)(s.code,{children:"botmux"})," link; ",(0,r.jsx)(s.code,{children:'""'}),' hides it; any other text is shown as-is (markdown allowed). If the master switch in Dashboard "Global Settings → Feishu cards" is off, no bot shows a signature']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardActions"})}),(0,r.jsx)(s.td,{children:"Show a compact action menu (open terminal / switch model / close session) on ordinary answer cards. Off by default"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"askOptionLayout"})}),(0,r.jsxs)(s.td,{children:["No longer changes the layout: question cards now show one checkbox row per option. Existing ",(0,r.jsx)(s.code,{children:"compact"})," / ",(0,r.jsx)(s.code,{children:"vertical"})," values are still accepted"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"writableTerminalLinkInCard"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"}),' puts a writable terminal link directly in the card (anyone who can see the card can drive the terminal). By default it\'s behind a "get write link" button and sent privately to whoever clicks']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"goalStatusCard"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," makes Codex / TRAE sessions post one goal status card when a native goal is set, updated in place with the status and the CLI-counted elapsed time. Off by default. Silent, private-reply, document and meeting sessions never show it"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"privateCard"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," makes ",(0,r.jsx)(s.code,{children:"/card"})," send a private card visible only to admins; regular groups only, and it doesn't refresh live"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"silentTurnReactions"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," stops adding the GoGoGo / ✅ reactions in sessions with the live card turned off"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"suppressResumeSuccessNotice"})}),(0,r.jsxs)(s.td,{children:["Set to ",(0,r.jsx)(s.code,{children:"true"})," to skip the standard Feishu success message when you resume a session. Card updates, recovery progress, errors, and warnings about missing history still appear. Defaults to ",(0,r.jsx)(s.code,{children:"false"}),"."]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"receivedReactionEmoji"})," / ",(0,r.jsx)(s.code,{children:"doneReactionEmoji"})]}),(0,r.jsxs)(s.td,{children:['Replace the "received" / "done" reactions (Feishu emoji_type); defaults ',(0,r.jsx)(s.code,{children:"GoGoGo"})," / ",(0,r.jsx)(s.code,{children:"DONE"}),". Setting both to the same value avoids an early ✅ when a CLI is judged idle too soon"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reactionEventTrigger"})}),(0,r.jsxs)(s.td,{children:["Consume Feishu message reaction events (",(0,r.jsx)(s.code,{children:"im.message.reaction.created_v1"}),"); off by default. Set to ",(0,r.jsx)(s.code,{children:"true"})," (all emojis) or ",(0,r.jsx)(s.code,{children:'{"enabled": true, "emojis": ["OK"]}'})," (exact case-sensitive Feishu ",(0,r.jsx)(s.code,{children:"emoji_type"})," allowlist). Only authorized human reactions on messages authored by this bot are forwarded, and only into the owning active session in the same group or direct chat (never spawns a new session or resurrects a closed one)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"feedback"})}),(0,r.jsxs)(s.td,{children:['Collect "usable / progress / wrong" feedback on final answer cards; off by default. See ',(0,r.jsx)(s.a,{href:"#feedback",children:"Final answer feedback"})," below"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:'In Dashboard "Bot Config → Message Cards → Live card buttons" you can tick which buttons to show:'}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/streaming-card-button-settings.png",alt:"Live card button settings"})}),`
`,(0,r.jsxs)(s.h3,{id:"answer-card-footer",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#answer-card-footer",children:"#"}),"Answer card footer"]}),`
`,(0,r.jsxs)(s.p,{children:['The footer is the small line at the bottom of an answer card: signature, model, usage, recipients, voice button and so on. Each part can be toggled on its own, in Dashboard "Bot Config → Message Cards" or with ',(0,r.jsx)(s.code,{children:"/botconfig set <field> on|off"}),"."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/reply-footer-settings.png",alt:"Reply card footer settings in the Dashboard"})}),`





















































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Default"}),(0,r.jsx)(s.th,{children:"Controls"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterEnabled"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsx)(s.td,{children:"Master switch for the whole footer (including the divider and voice button)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterBrand"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsxs)(s.td,{children:["Brand signature, still subject to ",(0,r.jsx)(s.code,{children:"brandLabel"})," and the global signature switch"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterConsole"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsx)(s.td,{children:"Platform console entry in the footer; appears only with remote access on, a bound central platform, and the brand signature shown. Turning it off does not affect remote terminal access"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterModel"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsx)(s.td,{children:"Model name, reasoning effort and backend tier in final reply footers and the progress summary of unified Feishu cards"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterUsage"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsxs)(s.td,{children:["Usage in the footer; shows with ",(0,r.jsx)(s.code,{children:'usageDisplay: "footer"'})," (or alongside ",(0,r.jsx)(s.code,{children:"costDisplay"})," / ",(0,r.jsx)(s.code,{children:"replyFooterTokens"})," / ",(0,r.jsx)(s.code,{children:"replyFooterTemplate"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterTokens"})}),(0,r.jsx)(s.td,{children:"off"}),(0,r.jsxs)(s.td,{children:["Show session-cumulative token usage (",(0,r.jsx)(s.code,{children:"Total ↑… ↓…"}),") and cache hit rate (",(0,r.jsx)(s.code,{children:"Cache hit …%"}),") in reply footers; independent of ",(0,r.jsx)(s.code,{children:"usageDisplay"})," without leaking context or quota metrics, still governed by ",(0,r.jsx)(s.code,{children:"replyFooterEnabled"})," / ",(0,r.jsx)(s.code,{children:"replyFooterUsage"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterQuotaRemaining"})}),(0,r.jsx)(s.td,{children:"off"}),(0,r.jsxs)(s.td,{children:["Render 5h / 7d account quota in reply footers as remaining percentage (",(0,r.jsx)(s.code,{children:"5h 98% left · 7d 17% left"}),") instead of used percentage"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterQuotaReset"})}),(0,r.jsx)(s.td,{children:"off"}),(0,r.jsxs)(s.td,{children:["Append compact reset countdowns (e.g. ",(0,r.jsx)(s.code,{children:"5h 2% (4h17m) · 7d 83% (2d)"}),") beside 5h / 7d account quota in reply footers when a future reset timestamp is present"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterTemplate"})}),(0,r.jsx)(s.td,{children:"unset (default layout)"}),(0,r.jsxs)(s.td,{children:["Custom reply footer template (≤256 chars) supporting ",(0,r.jsx)(s.code,{children:"{model}"}),", ",(0,r.jsx)(s.code,{children:"{cost}"}),", ",(0,r.jsx)(s.code,{children:"{tokens}"}),", ",(0,r.jsx)(s.code,{children:"{tokensRaw}"}),", ",(0,r.jsx)(s.code,{children:"{inputTokens}"}),", ",(0,r.jsx)(s.code,{children:"{outputTokens}"}),", ",(0,r.jsx)(s.code,{children:"{cacheHit}"}),", ",(0,r.jsx)(s.code,{children:"{cacheHitPct}"}),", ",(0,r.jsx)(s.code,{children:"{context}"}),", ",(0,r.jsx)(s.code,{children:"{quota}"}),", ",(0,r.jsx)(s.code,{children:"{quotaRemaining}"}),", ",(0,r.jsx)(s.code,{children:"{quota5hPct}"}),", ",(0,r.jsx)(s.code,{children:"{quota5hRemainingPct}"}),", ",(0,r.jsx)(s.code,{children:"{quota5hReset}"}),", ",(0,r.jsx)(s.code,{children:"{quota7dPct}"}),", ",(0,r.jsx)(s.code,{children:"{quota7dRemainingPct}"}),", ",(0,r.jsx)(s.code,{children:"{quota7dReset}"}),", ",(0,r.jsx)(s.code,{children:"{credits}"}),", ",(0,r.jsx)(s.code,{children:"{extension}"}),", ",(0,r.jsx)(s.code,{children:"{waiting}"}),", ",(0,r.jsx)(s.code,{children:"{duration}"}),", ",(0,r.jsx)(s.code,{children:"{timing}"}),", ",(0,r.jsx)(s.code,{children:"{usage}"}),", ",(0,r.jsx)(s.code,{children:"{session}"}),", ",(0,r.jsx)(s.code,{children:"{contextSharing}"}),", ",(0,r.jsx)(s.code,{children:"{brand}"}),", ",(0,r.jsx)(s.code,{children:"{console}"}),", and ",(0,r.jsx)(s.code,{children:"{extra}"})," (from ",(0,r.jsx)(s.code,{children:"botmux send --footer-extra"}),"); empty segments and empty brackets collapse automatically, and recipients always stay last"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterRecipients"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsx)(s.td,{children:'"Sent to" and its @ notification; @-mentions in the body are unaffected'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterSession"})}),(0,r.jsx)(s.td,{children:"off"}),(0,r.jsx)(s.td,{children:"Session name. A named session shows only its name in its own chat/thread; an unnamed session shows the first 8 characters of its ID, replaced by that short ID when leaving the session. Omitted without a usable short ID"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterContextSharing"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsxs)(s.td,{children:["Show this bot's missed-message hint and history-lookup status for the group in reply footers and the live status card; rendered only for ",(0,r.jsx)(s.code,{children:"/context-sharing"})," on/strict and hidden when off; never shown in DMs. Display only"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterVoice"})}),(0,r.jsx)(s.td,{children:"on"}),(0,r.jsx)(s.td,{children:'The "voice summary" button when a voice service is configured'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyFooterCompact"})}),(0,r.jsx)(s.td,{children:"off"}),(0,r.jsxs)(s.td,{children:["Compact footer: shorter branding, durations and reasoning effort (medium → med, minimal → min), waits use the ⏳ symbol, the session name or short session ID (with ",(0,r.jsx)(s.code,{children:"replyFooterSession"})," on) comes first, keeps @-mentions, and omits the routine completion status. When timing is enabled, waits are shown only after 5 seconds. Authorization waits, silent turns and error handling are unaffected"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"showReplyTiming"})}),(0,r.jsx)(s.td,{children:"off"}),(0,r.jsx)(s.td,{children:"Wait and run time; omitted when no reliable timing is available"})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Turning the master switch off doesn't clear the individual settings; turning it back on restores them. If every part is off or empty, the footer and divider are left out entirely."}),`
`,(0,r.jsxs)(s.li,{children:["Changes apply to new answers; cards already sent stay as they are. After editing ",(0,r.jsx)(s.code,{children:"bots.json"})," by hand, restart the daemon."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"feedback",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#feedback",children:"#"}),"Final answer feedback"]}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"feedback.enabled: true"}),', final answer cards get three buttons (default "Conclusion usable / Effective progress / Conclusion wrong") with three fixed meanings, ',(0,r.jsx)(s.code,{children:"positive / progress / negative"}),'. Button labels, styles, order, the follow-up reasons after "wrong" and the comment box are all configurable.']}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "feedback"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "visibleSemantics"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"positive"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "progress"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "negative"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "buttons"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "conclusive_usable"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Conclusion usable"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "semantic"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "positive"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "style"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "primary"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "effective_progress"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Effective progress"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "semantic"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "progress"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "style"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "default"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "incorrect"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Conclusion wrong"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "semantic"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "negative"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "style"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "danger"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "negativeFollowup"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "reasons"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "wrong_result"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Wrong conclusion or result"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "comment"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "required"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "maxLength"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["To take up less space, add ",(0,r.jsx)(s.code,{children:'"buttonPlacement": "footer"'})," (same row as the signature) and ",(0,r.jsx)(s.code,{children:'"buttonVariant": "plain"'})," (no border), and give each button an ",(0,r.jsx)(s.code,{children:"icon"})," (a Feishu icon token such as ",(0,r.jsx)(s.code,{children:"thumbsup_outlined"}),") and a ",(0,r.jsx)(s.code,{children:"color"})," (such as ",(0,r.jsx)(s.code,{children:"green"}),"). The buttons then show as icons only, stay on the signature row on a phone too, and the chosen one gets a ✓."]}),`
`,(0,r.jsxs)(s.p,{children:['Edit it visually in Dashboard "Bot Config → Message Cards → Final answer feedback", or with ',(0,r.jsx)(s.code,{children:"/botconfig set feedback '<json>'"}),". By default feedback is stored locally in ",(0,r.jsx)(s.code,{children:"botmux-feedback.sqlite"}),' and can be reviewed on the Dashboard "Feedback" page. To switch to PostgreSQL or migrate the data, see ',(0,r.jsx)(s.a,{href:"/en/feedback-storage.html",children:"Feedback storage & migration"}),". Implementation notes: ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/feedback-capability-current-implementation.md",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.code,{children:"docs/feedback-capability-current-implementation.md"})}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"reply-delivery-and-prompt-injection",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reply-delivery-and-prompt-injection",children:"#"}),"Reply delivery and prompt injection"]}),`





































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyDelivery"})}),(0,r.jsxs)(s.td,{children:["How the final answer reaches Feishu. ",(0,r.jsx)(s.code,{children:"send"})," (default for every CLI except Doubao): the model runs ",(0,r.jsx)(s.code,{children:"botmux send"})," itself; ",(0,r.jsx)(s.code,{children:"transcript"})," (auto-forward final reply, off by default and opt-in; default for Doubao): botmux takes the turn's last answer from the CLI's session record and sends it. See below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"senderTag"})}),(0,r.jsxs)(s.td,{children:["On by default: every message forwarded to the CLI carries a ",(0,r.jsx)(s.code,{children:"<sender ... />"})," tag saying who spoke. Only ",(0,r.jsx)(s.code,{children:"false"})," turns it off"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"senderTagHideEmail"})}),(0,r.jsxs)(s.td,{children:["Off by default. When on, the ",(0,r.jsx)(s.code,{children:"<sender>"})," tag leaves out the email; name and ID stay"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"hideLocalAddresses"})}),(0,r.jsxs)(s.td,{children:["Off by default: model replies reach Feishu as written. When on, host paths and local service addresses are kept out of replies. See ",(0,r.jsx)(s.a,{href:"#hide-local-addresses",children:"Hide development host addresses"})," below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"promptInjection"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'"default"'})," (default) or ",(0,r.jsx)(s.code,{children:'"none"'}),". ",(0,r.jsx)(s.code,{children:"none"})," is zero-injection mode: botmux adds no system prompt or reminders, passes only the task and attachments, and forwards the final answer automatically. See below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"topicUnavailablePolicy"})}),(0,r.jsxs)(s.td,{children:["What to do when the original topic is unavailable. See ",(0,r.jsx)(s.a,{href:"/en/topic-unavailable-policy.html",children:"Topic unavailable policy"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"turnResults"})}),(0,r.jsxs)(s.td,{children:["Structured per-turn results for external systems to read. See ",(0,r.jsx)(s.a,{href:"/en/turn-results.html",children:"Turn results"})]})]})]})]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["For Claude Code on local backends with the ",(0,r.jsx)(s.code,{children:"UserPromptSubmit"})," hook installed, per-turn context injection via hook is now enabled by default (falling back automatically to inline when zero-injection is set, on remote backends, in non-loopback sandboxes, or when the hook is absent). Legacy ",(0,r.jsx)(s.code,{children:"envelopeInjection"})," entries in existing ",(0,r.jsx)(s.code,{children:"bots.json"})," files are compatibly ignored without errors."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"recovering-an-empty-codex-reply",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#recovering-an-empty-codex-reply",children:"#"}),"Recovering an empty Codex reply"]}),`
`,(0,r.jsx)(s.p,{children:"Enable both fields in the selected bot entry and reload that bot. The setting applies to newly accepted messages."}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "durableImReplies"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "imEmptyReplyRecovery"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"durableImReplies"})," tracks receipts for turns that require a reply. ",(0,r.jsx)(s.code,{children:"imEmptyReplyRecovery"})," defaults to off. When a human DM or an explicit group mention ends with an empty Codex answer, Botmux first checks for a delivered or pending original reply. A complete final text attributable to that exact turn can be delivered once to the original destination. With partial evidence, the user sees verified progress and delivery remains incomplete. Recovery uses existing evidence and never reruns the original task. It skips automatic delivery when a human starts a newer turn, a previous delivery has an unknown outcome, or background work is still running."]}),`
`,(0,r.jsxs)(s.p,{children:["Delivering recovered text and reporting verified progress both work without a model. To rank multiple progress items, configure a bot-specific loopback model proxy under ",(0,r.jsx)(s.code,{children:"<dataDir>/im-delivery-model-proxy/<larkAppId>/"}),". Bind the proxy to ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),". Its ",(0,r.jsx)(s.code,{children:"config.json"})," must restrict that client to the alias ",(0,r.jsx)(s.code,{children:"im-delivery-<larkAppId>"})," mapped to the original model. Store its private client credential in ",(0,r.jsx)(s.code,{children:"client-token"})," and set both files to mode ",(0,r.jsx)(s.code,{children:"0600"}),"."]}),`
`,(0,r.jsxs)(s.h3,{id:"auto-forward-final-reply-replydelivery-transcript",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#auto-forward-final-reply-replydelivery-transcript",children:"#"}),"Auto-forward final reply (",(0,r.jsx)(s.code,{children:'replyDelivery: "transcript"'}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["Every CLI except Doubao defaults to ",(0,r.jsx)(s.code,{children:"send"}),", where the model runs ",(0,r.jsx)(s.code,{children:"botmux send"})," to post its answer to Feishu. Doubao defaults to ",(0,r.jsx)(s.code,{children:"transcript"})," (its tool commands run in an account-wide resident process, so a model-run ",(0,r.jsx)(s.code,{children:"botmux send"})," can land in the wrong topic; see ",(0,r.jsx)(s.a,{href:"/en/adapters.html",children:"CLI Adapters"}),")."]}),`
`,(0,r.jsxs)(s.p,{children:["For CLIs whose session record botmux can read, you can opt in to ",(0,r.jsx)(s.strong,{children:"Auto-forward final reply"})," (",(0,r.jsx)(s.code,{children:'replyDelivery: "transcript"'}),"): botmux automatically takes the turn's last answer from the CLI's session record and posts it to Feishu, so the model can just answer directly."]}),`
`,(0,r.jsxs)(s.p,{children:["Compared with ",(0,r.jsx)(s.code,{children:"send"}),", three things change:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:['The system prompt switches to "your final assistant message is automatically forwarded back to Lark by botmux" and no longer teaches ',(0,r.jsx)(s.code,{children:"botmux send"})," as a required reply channel or forbids progress updates. Only the multi-bot collaboration block keeps ",(0,r.jsx)(s.code,{children:"botmux send --mention"})," / ",(0,r.jsx)(s.code,{children:"--mention-back"})," for replying to or @-mentioning another bot; attachments, cards, and cross-chat usage stay on-demand in the built-in ",(0,r.jsx)(s.code,{children:"botmux-send"})," skill."]}),`
`,(0,r.jsxs)(s.li,{children:["No more ",(0,r.jsx)(s.code,{children:"<botmux_reminder>"})," each turn."]}),`
`,(0,r.jsxs)(s.li,{children:["In DMs, or 1:1 groups with only the admin and this bot, messages are no longer wrapped in ",(0,r.jsx)(s.code,{children:"<user_message>"})," and ",(0,r.jsx)(s.code,{children:"<sender/>"}),"; the model sees the raw text."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Supported CLIs: Claude Code, Codex, TraeX, CoCo, Hermes, MTR, Pi, Oh My Pi, ebsd, Grok, Cursor, Doubao. Other CLIs (Antigravity, OpenCode, Relay, codex-app, …) do not support it; Antigravity only captures answers in zero-injection mode, so setting it explicitly is rejected. If you set ",(0,r.jsx)(s.code,{children:"transcript"})," and later switch to an unsupported CLI, runtime falls back to ",(0,r.jsx)(s.code,{children:"send"})," and no answer is lost. Under ",(0,r.jsx)(s.code,{children:'sandbox: "scratch"'})," only Claude Code, Codex and TraeX session records are readable from the host; every other CLI falls back to ",(0,r.jsx)(s.code,{children:"send"})," there at runtime (an explicit ",(0,r.jsx)(s.code,{children:"transcript"})," is rejected for Cursor and Doubao). The oncall sandbox has one exception: Hermes' adapter does not mount ",(0,r.jsx)(s.code,{children:"~/.hermes/state.db"})," into the host, so it also falls back to ",(0,r.jsx)(s.code,{children:"send"})," at runtime; other CLIs are unaffected by oncall."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"How to turn it on"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Dashboard"}),': open "Bot Config → Advanced → Reply Delivery" and turn on ',(0,r.jsx)(s.strong,{children:"Auto-forward final reply"})," (turning it on writes ",(0,r.jsx)(s.code,{children:'replyDelivery: "transcript"'}),", turning it off writes ",(0,r.jsx)(s.code,{children:'replyDelivery: "send"'}),"; greyed out when the current CLI or sandbox doesn't support it)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"bots.json"})}),": set it explicitly on the bot entry:"]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"replyDelivery"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "transcript"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Lark command"}),":"]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set replyDelivery transcript   # turn on auto-forward final reply"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set replyDelivery send         # explicitly use botmux send (not recommended for Doubao)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig unset replyDelivery            # back to this CLI's default (send except Doubao)"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["After changing ",(0,r.jsx)(s.code,{children:"replyDelivery"}),", the per-turn reminder and wrapper change from the next turn; the system prompt and how the final reply is forwarded follow the CLI process, so they switch after ",(0,r.jsx)(s.code,{children:"/restart"})," or when the session relaunches its CLI. When a restarted daemon re-attaches a CLI that kept running (tmux and other persistent backends), that CLI keeps the mode it was launched with."]}),`
`,(0,r.jsxs)(s.li,{children:["When upgrading from v3.59.25–v3.59.29 (where ",(0,r.jsx)(s.code,{children:"transcript"})," was temporarily the default): bots without an explicit ",(0,r.jsx)(s.code,{children:"replyDelivery"})," return to ",(0,r.jsx)(s.code,{children:"send"})," on new sessions or ",(0,r.jsx)(s.code,{children:"/restart"}),", while surviving persistent panes keep their launch mode without dropping replies. Bots with an explicit ",(0,r.jsx)(s.code,{children:'"transcript"'})," stay enabled."]}),`
`,(0,r.jsxs)(s.li,{children:["When a legacy pane has no launch snapshot, the compatibility value inferred on its first reattach is frozen into the session record; later daemon reattachments no longer recompute it from live config, and only a CLI switch invalidates it. If you edited ",(0,r.jsx)(s.code,{children:"replyDelivery"})," ",(0,r.jsx)(s.strong,{children:"before that first post-upgrade reattach"})," without restarting the CLI, no evidence can exactly recover its historical config: run ",(0,r.jsx)(s.code,{children:"/restart"})," once so its prompt and forwarding gate converge on the new config."]}),`
`,(0,r.jsxs)(s.li,{children:["Bot-to-bot collaboration is unchanged: replying to or @-mentioning another bot still takes ",(0,r.jsx)(s.code,{children:"botmux send --mention"})," (or ",(0,r.jsx)(s.code,{children:"--mention-back"}),"); the final reply card does not @ the other bot."]}),`
`,(0,r.jsxs)(s.li,{children:["Silent scheduled tasks are unchanged: their final reply never reaches the chat, and the model still runs ",(0,r.jsx)(s.code,{children:"botmux send"})," when the notify condition is met."]}),`
`,(0,r.jsxs)(s.li,{children:["Cost: 1:1 sessions lose the ",(0,r.jsx)(s.code,{children:"<user_message>"})," / ",(0,r.jsx)(s.code,{children:"<sender>"})," structure, so ",(0,r.jsx)(s.code,{children:"/adopt"})," no longer recognizes them as botmux's own sessions by content (exclusion by session ID still applies)."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"turning-off-the-sender-tag-sendertag-false",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turning-off-the-sender-tag-sendertag-false",children:"#"}),"Turning off the sender tag (",(0,r.jsx)(s.code,{children:"senderTag: false"}),")"]}),`
`,(0,r.jsx)(s.p,{children:"Without it the model can't tell who is speaking: in multi-person sessions it can't tell speakers apart or address people by name. Useful for CLIs that copy the tag into their replies, or when you don't want each message's identity in the CLI's records."}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set senderTag off"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set senderTag on"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Applies from the next turn; queued messages and history are not changed."}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"botmux send --mention-back"})," (mention the person who sent this turn) is unaffected; it uses the daemon's own record of who triggered the turn."]}),`
`,(0,r.jsxs)(s.li,{children:["Trade-off: Dashboard session insights can no longer tell the sender type from the tag, and ",(0,r.jsx)(s.code,{children:"/adopt"})," loses one clue for recognizing botmux sessions."]}),`
`,(0,r.jsx)(s.li,{children:'The Dashboard "Speaker Tag" switch writes this field.'}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"hide-local-addresses",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hide-local-addresses",children:"#"}),"Hide development host addresses (",(0,r.jsx)(s.code,{children:"hideLocalAddresses"}),")"]}),`
`,(0,r.jsx)(s.p,{children:"Feishu users read replies in their own client and cannot open files or services on the development host. Turn this on for a bot other people use; keep the default (off) for a bot only you use whose replies should show troubleshooting paths."}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set hideLocalAddresses on"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/botconfig set hideLocalAddresses off"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"When off (the default), replies and cards are sent as written and no related rule is added to prompts. When on:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Before model output reaches Feishu (",(0,r.jsx)(s.code,{children:"botmux send"}),", the automatically forwarded final answer, unified reply cards, native thinking messages and document comment replies), absolute host paths, local schemes such as ",(0,r.jsx)(s.code,{children:"file://"})," and local service addresses are replaced: source files under the working directory become repository-relative paths, everything else becomes an internal-file label, and skill links keep only their name. System paths that name no user file, such as ",(0,r.jsx)(s.code,{children:"/dev/null"})," and ",(0,r.jsx)(s.code,{children:"/proc"}),", stay."]}),`
`,(0,r.jsx)(s.li,{children:"The system prompt gets the full rule once per session and every turn's reminder gets one sentence, asking the model to leave such addresses out and deliver files as attachments or reachable links."}),`
`,(0,r.jsxs)(s.li,{children:["A card whose button or link points at this host is refused and the model gets ",(0,r.jsx)(s.code,{children:"LOCAL_ADDRESS_OUTBOUND_REJECTED"}),"; botmux's own Web terminal and Dashboard links are sent as usual."]}),`
`,(0,r.jsx)(s.li,{children:"Reply processing and the per-turn reminder apply immediately; the full rule in the system prompt applies from the next new session."}),`
`,(0,r.jsx)(s.li,{children:'The Dashboard switch "Bot Config → Message Cards → Development host addresses" writes this field.'}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"zero-prompt-injection",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zero-prompt-injection",children:"#"}),"Zero prompt injection (",(0,r.jsx)(s.code,{children:'promptInjection: "none"'}),")"]}),`
`,(0,r.jsx)(s.p,{children:"For multi-agent pipelines where a lead bot hands out work and sub-bots just execute, or whenever you don't want botmux adding anything to the prompt."}),`
`,(0,r.jsx)(s.p,{children:"To turn it on:"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:'Dashboard: enable "Zero injection" in "Bot Config → Advanced".'}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"bots.json"}),": set ",(0,r.jsx)(s.code,{children:'"promptInjection": "none"'})," on the bot; set ",(0,r.jsx)(s.code,{children:'"default"'})," or remove the field to go back."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"There are two entry points for existing sessions; the target mode is listed in a confirmation dialog before submission:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"One bot"}),': in Bot Config → Advanced → Zero injection, use "Apply to existing sessions" to update that bot\'s sessions to its saved mode.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Agent scope"}),": when an agent manages zero injection, save and sync it in Agent Config → Zero injection, then use the same button to update every linked and synced bot."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"For the one-bot and agent entries, the server re-derives the scope from the latest saved configuration and compares it with the confirmed snapshot, asking for re-confirmation if the mode or linked bots changed. Running sessions cold-update after their tasks and replies settle, then resume the same native conversation. Dormant and closed sessions save the new mode; manually paused sessions stay paused. Results are shown per bot and session; one offline bot or a bot removed during the update is reported as a per-bot failure without blocking the others. Pending updates are persisted and survive daemon restarts. The change applies to future input and keeps native conversation history. New sessions use the bot's defaults."}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Upgrade migration"}),": the former global/multi-bot batch entry at the top of the Bot Config page (which allowed choosing a one-off mode without changing the default for new sessions), together with the ",(0,r.jsx)(s.code,{children:"{mode}"})," / ",(0,r.jsx)(s.code,{children:"{mode,botIds}"})," request shapes, has been removed. Old Dashboard tabs or custom callers sending those requests now receive HTTP 400. To update existing sessions in bulk, first save the target mode on each Bot (or on the Agent that manages zero injection), then use the per-Bot / Agent entry above to apply it to existing sessions. That mode also becomes the default for new sessions of those Bots; the one-off mode that applied only to existing sessions is no longer supported."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"What happens:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only the task and attachments are passed"}),": no botmux system prompt, per-turn reminders, identity info, role, whiteboard, memory or skill catalog. The CLI's own system prompt and the project's ",(0,r.jsx)(s.code,{children:"AGENTS.md"})," are still handled by the CLI."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Answers are forwarded automatically"}),": the final answer is taken from the CLI's session record and sent back to Feishu, mentioning the person who sent the task by default. Names of other bots in the group (like ",(0,r.jsx)(s.code,{children:"@Reviewer"}),") become real Feishu mentions."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Supported CLIs"}),": Claude Code, Codex, TraeX, CoCo, Hermes, MTR, Pi, Oh My Pi, ebsd, Grok, Cursor, Doubao, Antigravity. Local backends only: tmux / pty / zellij / herdr / zmx / hc (Antigravity doesn't support zmx). Cursor and Antigravity don't support the ",(0,r.jsx)(s.code,{children:"scratch"})," sandbox. Hermes doesn't support the ",(0,r.jsx)(s.code,{children:"oncall"})," sandbox (",(0,r.jsx)(s.code,{children:"~/.hermes/state.db"})," is not mounted into the host). Remote backends and v3 workflows are not supported yet."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Technical details: ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/zero-prompt-injection.md",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.code,{children:"docs/zero-prompt-injection.md"})}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"session-tag",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-tag",children:"#"}),"Session attribution tag card (",(0,r.jsx)(s.code,{children:"sessionTag"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["Off by default. Only an explicit ",(0,r.jsx)(s.code,{children:'"enabled": true'})," runs ",(0,r.jsx)(s.code,{children:"optionsCommand"})," and posts an attribution card when a new session first starts its CLI. Resume, daemon-restart restore and adopt never fetch options again. Dashboard → Bot Config → Message Cards → Session attribution tag card edits the switch, commands and timeout. Group ",(0,r.jsx)(s.code,{children:"/config"})," cannot change these executable paths or the switch."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sessionTag"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "optionsCommand"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "python3 /opt/session_tag.py options"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "submitCommand"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "python3 /opt/session_tag.py submit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "relatedTopicsHint"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Both commands follow the ",(0,r.jsx)(s.a,{href:"/en/hooks.html",children:"Hooks"})," contract: no shell, a minimal environment without app secrets, JSON on stdin, and process-group termination on timeout. ",(0,r.jsx)(s.code,{children:"timeoutMs"})," defaults to 5000 and is capped at 60000. Command drafts are preserved while disabled; enabling requires both commands."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"optionsCommand"})," receives ",(0,r.jsx)(s.code,{children:'{ "event", "session_id", "lark_app_id", "chat_id", "root_message_id", "scope", "owner_open_id", "working_dir", "title" }'})," and must print exactly one JSON object on stdout."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"submitCommand"})," additionally receives ",(0,r.jsx)(s.code,{children:'"selection": { "path": ["level-1 value", "level-2 value (optional)"], "toggles": { "<key>": true } }'})," and an increasing ",(0,r.jsx)(s.code,{children:'"seq"'}),". Empty ",(0,r.jsx)(s.code,{children:"path"})," means cleared. Durable ",(0,r.jsx)(s.code,{children:"submittedSeq"})," tracks delivery; failures use backoff, and daemon restart resubmits undelivered selections."]}),`
`,(0,r.jsx)(s.li,{children:"Two levels plus toggle buttons are supported. Recommended level-1 options sort first with ⭐; the list always ends in None / clear. Caps: 60 level-1 options, 40 children each, 400 children total, and 6 toggles."}),`
`,(0,r.jsx)(s.li,{children:"Options failure, timeout, or invalid output logs a warning, sends no card, and never blocks session startup. Submission is serialized per session and keeps only the newest pending selection."}),`
`,(0,r.jsx)(s.li,{children:"Only the session starter or a user with operator permission can change it. Cards carry a session id and nonce; stale cards and other sessions are rejected."}),`
`,(0,r.jsxs)(s.li,{children:["Card id, option snapshot, selection and submission progress live on the session record. Callbacks do not rerun ",(0,r.jsx)(s.code,{children:"optionsCommand"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Passing the 14-day edit window or withdrawing the card sets ",(0,r.jsx)(s.code,{children:"cardExpired"}),". ",(0,r.jsx)(s.code,{children:"/tag resend"})," posts a replacement from the stored snapshot and rotates the nonce. ",(0,r.jsx)(s.code,{children:"/tag"})," or ",(0,r.jsx)(s.code,{children:"/tag status"})," reads it; ",(0,r.jsx)(s.code,{children:"/tag clear"})," clears it, but asks you to wait if a submission is still running."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Example options output:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Choose session attribution"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "note"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Leave empty if none"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "placeholder"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Pick one"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "options"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "value"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "proj-a"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "text"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Core service performance"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "recommended"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "children"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"value"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "proj-a-cache"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "text"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cache path"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "toggles"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "security"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "text"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Security checks"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "default"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Inside a session, ",(0,r.jsx)(s.code,{children:"botmux tag get"})," reads the live metadata and ",(0,r.jsx)(s.code,{children:"botmux tag get --json"})," prints JSON. The CLI launch environment also exposes ",(0,r.jsx)(s.code,{children:"BOTMUX_SESSION_TAG_PATH"})," as a JSON array such as ",(0,r.jsx)(s.code,{children:'["proj-a","proj-a-cache"]'}),". It follows the snapshot on the next CLI launch, is absent with no selection, and is cleared by ",(0,r.jsx)(s.code,{children:'promptInjection: "none"'}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["The topic index also synchronizes this selection path. ",(0,r.jsx)(s.code,{children:"botmux topic search --tag proj-a"})," without keywords lists topics under ",(0,r.jsx)(s.code,{children:"proj-a"})," and its child paths, most recently active first. Add ",(0,r.jsx)(s.code,{children:"--exact-tag"})," for a full-path match only, or ",(0,r.jsx)(s.code,{children:"--exclude-anchor <anchor>"})," to omit the current topic. Keywords and the existing ",(0,r.jsx)(s.code,{children:"--since"}),", ",(0,r.jsx)(s.code,{children:"--until"}),", ",(0,r.jsx)(s.code,{children:"--bot"}),", ",(0,r.jsx)(s.code,{children:"--limit"}),", and ",(0,r.jsx)(s.code,{children:"--format"})," options can be combined with tag filtering. Visibility filtering still applies first; tags never widen it."]}),`
`,(0,r.jsxs)(s.p,{children:["The related-topic catalog is off by default. Both ",(0,r.jsx)(s.code,{children:'"enabled": true'})," and ",(0,r.jsx)(s.code,{children:'"relatedTopicsHint": true'})," must be explicit before botmux offers it once on a new session's opening turn, or on the turn after a tag is first set or changed. The catalog has at most 5 items and 1200 characters. It contains only title, anchor, open/closed status, and last-active time—never historical message bodies. Details are fetched on demand with ",(0,r.jsx)(s.code,{children:"botmux topic show"})," or ",(0,r.jsx)(s.code,{children:"botmux topic search"}),". Core blocks such as whiteboards, senders, and mentions take priority; the catalog sheds items and then disappears entirely when space is tight. Zero prompt injection, meeting-receiver sessions, and invisible permission domains are always skipped. Whether or not personal-assistant mode is enabled, a private session with ",(0,r.jsx)(s.code,{children:"assistantOwnerOpenId"})," is visible only to a current session owned by the same owner. Personal-assistant mode additionally requires that owner on the current session and limits results to topics with the same ",(0,r.jsx)(s.code,{children:"assistantOwnerOpenId"}),'. The switch is also available in Dashboard under Bot Config → Cards → Session attribution tag card (the "Related-topics catalog hint" row below the command and timeout settings); it stays disabled until the master tag-card switch above is enabled. It can also be set directly in ',(0,r.jsx)(s.code,{children:"bots.json"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"proactive-start",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#proactive-start",children:"#"}),"Proactive start"]}),`
`,(0,r.jsx)(s.p,{children:'By default a bot only starts working when @-mentioned. These fields make it more proactive; all of them can be set under "Proactive Start" in Dashboard "Bot Config → Common → Default Working Directory".'}),`









































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoStartOnNewTopic"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"}),": in topic groups, the first message of every new topic starts a session without an @ (no effect in regular groups)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoStartOnGroupJoin"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"}),": when the bot is added to a new group that contains an admin, it starts working right away. Subscribe the app to the ",(0,r.jsx)(s.code,{children:"im.chat.member.bot.added_v1"})," event in the Feishu developer console"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoStartOnGroupJoinPrompt"})}),(0,r.jsx)(s.td,{children:"First task when auto-starting on group join. If empty, the bot looks at the group's context first and reports that it's ready if nobody has assigned anything"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoStartOnGroupJoinSeed"})}),(0,r.jsx)(s.td,{children:"Text of the opening message posted on join; a built-in text is used if empty"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoStartOnGroupJoinGateRequired"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"}),": auto-start on join also needs a matching ",(0,r.jsx)(s.code,{children:"chat.bot_added"})," sync ",(0,r.jsx)(s.a,{href:"/en/hooks.html",children:"hook"})," to explicitly allow it, otherwise nothing happens. Useful when only specific groups should auto-start"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoStartOnGroupJoinAnchor"})}),(0,r.jsxs)(s.td,{children:["Where the join session lives in a regular group. Default ",(0,r.jsx)(s.code,{children:'"reply-mode"'})," follows the group's reply mode; ",(0,r.jsx)(s.code,{children:'"latest-message"'})," skips the opening message and starts the session in the thread of the newest existing message (system events, recalled messages and this bot's own messages are skipped). Useful when another platform posts a context message and then adds the bot. Falls back to the default when there is no usable message or the read fails. Topic groups and ",(0,r.jsx)(s.code,{children:"new-topic"})," mode are unaffected. Anchoring on a message sent by another bot (e.g. a platform card) also requires the ",(0,r.jsx)(s.code,{children:"im:message.group_msg.include_bot:read"})," scope; without it only user messages are listed"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoStartExcludedChats"})}),(0,r.jsx)(s.td,{children:"Groups where auto-start (join and new topic) never happens; @-mentions still work"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"groupJoinCommandEnabled"})," / ",(0,r.jsx)(s.code,{children:"groupJoinCommand"})]}),(0,r.jsxs)(s.td,{children:["When the bot is added to any group, run a command on this machine directly: no session, no model. Independent of ",(0,r.jsx)(s.code,{children:"autoStartOnGroupJoin"}),", and no admin needs to be in the group. Also needs the ",(0,r.jsx)(s.code,{children:"im.chat.member.bot.added_v1"})," subscription"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"groupJoinCommand"})," runs the same way as ",(0,r.jsx)(s.a,{href:"/en/hooks.html",children:"Hooks"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["No shell; for pipes or redirects write ",(0,r.jsx)(s.code,{children:"bash -c '…'"}),". Only a minimal set of environment variables is passed (no app secrets)."]}),`
`,(0,r.jsxs)(s.li,{children:["stdin receives JSON ",(0,r.jsx)(s.code,{children:'{event:"chat.bot_added", larkAppId, chatId, operatorOpenId, emittedAt}'}),"; the environment variables ",(0,r.jsx)(s.code,{children:"BOTMUX_JOIN_CHAT_ID"})," / ",(0,r.jsx)(s.code,{children:"BOTMUX_JOIN_LARK_APP_ID"})," / ",(0,r.jsx)(s.code,{children:"BOTMUX_JOIN_OPERATOR_OPEN_ID"})," are also set."]}),`
`,(0,r.jsx)(s.li,{children:"It's killed if it hasn't finished after 10 minutes."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"welcome-message",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#welcome-message",children:"#"}),"Welcome message (",(0,r.jsx)(s.code,{children:"welcomeMessage"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["Set it to some text and the bot DMs its primary admin (see ",(0,r.jsx)(s.code,{children:"ownerOpenId"}),") once after it first comes online. Set it with ",(0,r.jsx)(s.code,{children:'--welcome-message "…"'})," or ",(0,r.jsx)(s.code,{children:"--welcome-message-file <file>"})," on ",(0,r.jsx)(s.code,{children:"botmux setup add"})," / ",(0,r.jsx)(s.code,{children:"botmux setup edit"}),"; ",(0,r.jsx)(s.code,{children:"--welcome-message -"})," on edit clears it. It can't be edited in the Dashboard yet. The value of ",(0,r.jsx)(s.code,{children:"--welcome-message"})," is always sent as written, so text starting with ",(0,r.jsx)(s.code,{children:"@"})," is never treated as a file path."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Delivery is recorded in ",(0,r.jsx)(s.code,{children:"welcome-sent/<AppID>.json"})," under the daemon data dir. Once sent, restarts don't resend it, and neither does changing the text. Deleting that file makes it send again, but Feishu dedupes a resend less than 1 hour after the previous one."]}),`
`,(0,r.jsx)(s.li,{children:"A failed send, or an admin who can't be resolved yet, doesn't block startup; the next start retries."}),`
`,(0,r.jsxs)(s.li,{children:["Core-only (",(0,r.jsx)(s.code,{children:"apiOnly"}),") bots and multi-replica deployments (",(0,r.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),", where replicas don't share the delivery record) don't send it; the daemon log says why."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"message-listener",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#message-listener",children:"#"}),"Group message listener"]}),`
`,(0,r.jsxs)(s.p,{children:["Have the bot watch a group: matching messages start a session without an @. The typical use is ",(0,r.jsx)(s.strong,{children:"alert handling"}),": your monitoring system already posts alerts to a group through its own bot. Add this bot to that group, turn on the listener, and every alert gets investigated automatically, with no ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook"})," needed."]}),`
`,(0,r.jsx)(s.p,{children:'The recommended place is the Dashboard "Message Listener" page:'}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Global listener settings"}),": one set of rules applied to every group this bot is in, including groups it joins later."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Group listener settings"}),': each group can "Use global settings", "Turn off listening" or use "Custom settings".']}),`
`,(0,r.jsxs)(s.li,{children:["You can ",(0,r.jsx)(s.strong,{children:"preview"})," which messages from the last 24 hours would match, and do a ",(0,r.jsx)(s.strong,{children:"trial run"})," (the bot really replies in the group)."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["In ",(0,r.jsx)(s.code,{children:"bots.json"})," this maps to two fields:"]}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"globalMessageListener"})}),(0,r.jsx)(s.td,{children:"The global rule, a listener config as described below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"groupMessageListenerOverrides"})}),(0,r.jsxs)(s.td,{children:["Per-group exceptions keyed by ",(0,r.jsx)(s.code,{children:"chat_id"}),". Either ",(0,r.jsx)(s.code,{children:'{ "mode": "disabled" }'})," (don't listen in this group) or ",(0,r.jsx)(s.code,{children:'{ "mode": "custom", "listener": { ...listener config } }'})," (use this group's own rule)"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["The legacy ",(0,r.jsx)(s.code,{children:"messageListeners"})," field (keyed by ",(0,r.jsx)(s.code,{children:"chat_id"}),") is still read and treated as per-group custom rules."]}),`
`,(0,r.jsx)(s.p,{children:"A listener config contains:"}),`

















































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsxs)(s.td,{children:["Whether it's on. ",(0,r.jsx)(s.code,{children:"prompt"})," is required when enabled"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"prompt"})}),(0,r.jsx)(s.td,{children:"Tells the bot which messages to handle and how to reply"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"name"})}),(0,r.jsx)(s.td,{children:"Optional name shown in the Dashboard"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyCardTitle"})}),(0,r.jsx)(s.td,{children:"Optional reply card title"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"workingDir"})}),(0,r.jsx)(s.td,{children:"Optional working directory for the sessions it starts; defaults to the bot's"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replyPolicy.mode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"thread"})," (default): reply in a new topic under the matched message; ",(0,r.jsx)(s.code,{children:"chat"}),": reply directly in the group"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autoCloseAfterCompletion"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"true"})," closes the session once the task completes successfully"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"senderPolicy.mode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"all_except_excluded"})," (default): handle every sender except the excluded ones; ",(0,r.jsx)(s.code,{children:"include_only"}),": only handle senders in ",(0,r.jsx)(s.code,{children:"includeSenderOpenIds"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"senderPolicy.includeSenderTypes"})}),(0,r.jsxs)(s.td,{children:["Which senders: ",(0,r.jsx)(s.code,{children:'["user"]'}),", ",(0,r.jsx)(s.code,{children:'["bot"]'})," or both. ",(0,r.jsxs)(s.strong,{children:["To listen to an alert bot you must include ",(0,r.jsx)(s.code,{children:'"bot"'})]})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"senderPolicy.includeSenderOpenIds"})," / ",(0,r.jsx)(s.code,{children:"excludeSenderOpenIds"})]}),(0,r.jsxs)(s.td,{children:["Exact senders to include / exclude by ",(0,r.jsx)(s.code,{children:"open_id"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"senderPolicy.excludeSelf"})}),(0,r.jsxs)(s.td,{children:["Default ",(0,r.jsx)(s.code,{children:"true"}),": always ignore the bot's own messages, so it never triggers itself"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"messagePolicy.includeMsgTypes"})}),(0,r.jsxs)(s.td,{children:["Message types to watch; text and rich text (",(0,r.jsx)(s.code,{children:"post"}),") by default"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"contentPolicy.includeKeywords"})}),(0,r.jsx)(s.td,{children:"Keyword filter, case-insensitive substring match"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"contentPolicy.excludeKeywords"})}),(0,r.jsxs)(s.td,{children:["Hard exclusion keywords: any case-insensitive substring hit skips the message. It takes precedence over positive keywords and real @mentions and is unaffected by ",(0,r.jsx)(s.code,{children:"matchMode"}),"; absent or empty list means no exclusion"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"contentPolicy.includeMentionedOpenIds"})}),(0,r.jsxs)(s.td,{children:["Match on who the message really @-mentions (",(0,r.jsx)(s.code,{children:"ou_xxx"}),", open_ids as seen by this app)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"contentPolicy.matchMode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"any"})," (default): any condition matches; ",(0,r.jsx)(s.code,{children:"all"}),": every condition must match"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"contentPolicy.resolveDocumentTitles"})}),(0,r.jsxs)(s.td,{children:["Default ",(0,r.jsx)(s.code,{children:"false"}),". When keywords don't match, look up the ",(0,r.jsx)(s.strong,{children:"title"})," of Feishu doc links in the message with the bot's identity and match against that (the body isn't read)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"precheck"})}),(0,r.jsxs)(s.td,{children:["Optional local inbound precheck hook, writable only directly in ",(0,r.jsx)(s.code,{children:"bots.json"}),"; Dashboard/IPC cannot add, change, or clear it. See below"]})]})]})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "globalMessageListener"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Alert listener"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "prompt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Every alert in this group is a production incident. Identify the affected service and suggest a first direction; if it\'s a false alarm, explain why."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "senderPolicy"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "all_except_excluded"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "includeSenderTypes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bot"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupMessageListenerOverrides"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_xxx_chat"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "disabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Good to know:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only top-level group messages"}),": replies inside existing topics are ignored; messages that @ the bot go through the normal @ flow and don't trigger twice."]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"Each matched message starts its own session."})}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Up to about 30 seconds of delay"}),": Feishu pushes some messages in real time; messages from other bots and messages that don't @ the bot are picked up by a history poll every 30 seconds. So for third-party alert bots, the default ",(0,r.jsx)(s.code,{children:"all_except_excluded"})," plus ",(0,r.jsx)(s.code,{children:'"bot"'})," is the safest choice: the history API may not return an ",(0,r.jsx)(s.code,{children:"open_id"})," for third-party bots, so exact ",(0,r.jsx)(s.code,{children:"open_id"})," matching can miss them."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Matching doc titles"}),": only HTTPS ",(0,r.jsx)(s.code,{children:"docx"})," / ",(0,r.jsx)(s.code,{children:"wiki"})," links. The app needs the published scopes ",(0,r.jsx)(s.code,{children:"drive:drive.metadata:readonly"})," (read doc titles) and ",(0,r.jsx)(s.code,{children:"wiki:node:read"})," (or ",(0,r.jsx)(s.code,{children:"wiki:wiki:readonly"}),"). Without permission, or if the bot can't see the doc, it falls back to the message text."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"local-inbound-precheck-hook-optional",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#local-inbound-precheck-hook-optional",children:"#"}),"Local inbound precheck hook (optional)"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"precheck"})," lets a host-side external program run a quick decision before a matched listener message starts a new topic session. It is off by default and runs only when ",(0,r.jsx)(s.code,{children:"enabled: true"})," and ",(0,r.jsx)(s.code,{children:"command"})," is a non-empty array of strings. Replies in an existing session, direct @-mentions of the bot, cross-topic follow-ups, and durable-primary dispatch do not run the hook."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Security boundary"}),": the command runs with the daemon's privileges via direct ",(0,r.jsx)(s.code,{children:"spawn"})," (",(0,r.jsx)(s.code,{children:"shell: false"}),"), so only a trusted operator who can edit the local ",(0,r.jsx)(s.code,{children:"bots.json"})," should configure it. Dashboard/IPC listener saves and preview requests reject any body containing a ",(0,r.jsx)(s.code,{children:"precheck"})," field (",(0,r.jsx)(s.code,{children:"403 precheck_local_config_only"}),"). Saving the listener form without that field preserves an existing ",(0,r.jsx)(s.code,{children:"precheck"}),'; a group switching from "inherit global settings" to custom also inherits the global rule\'s ',(0,r.jsx)(s.code,{children:"precheck"}),' once. Switching to "turn off listening" or deleting the custom rule still removes the whole rule under the existing semantics.']}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"cwd"})," accepts only local ",(0,r.jsx)(s.code,{children:"precheck.cwd"}),"; when omitted, the child inherits the daemon process working directory. The Dashboard-editable listener ",(0,r.jsx)(s.code,{children:"workingDir"}),", bot ",(0,r.jsx)(s.code,{children:"defaultWorkingDir"}),", and ",(0,r.jsx)(s.code,{children:"defaultOncall.workingDir"})," are all ignored for hooks, so a Dashboard writer cannot change where a relative script is executed. A leading ",(0,r.jsx)(s.code,{children:"~"})," is expanded for the cwd and executable path. For relative executables or cwd-dependent files, set a trusted ",(0,r.jsx)(s.code,{children:"precheck.cwd"})," explicitly or use an absolute (or ",(0,r.jsx)(s.code,{children:"~/"}),"-prefixed) executable path in ",(0,r.jsx)(s.code,{children:"command"}),"."]}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsxs)(s.td,{children:["Default ",(0,r.jsx)(s.code,{children:"false"}),"; run only when explicitly set to ",(0,r.jsx)(s.code,{children:"true"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"command"})}),(0,r.jsx)(s.td,{children:"Non-empty argv array; the first item is the executable. No shell is involved"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cwd"})}),(0,r.jsx)(s.td,{children:"Optional local working directory"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"timeoutMs"})}),(0,r.jsxs)(s.td,{children:["Per-run timeout; default ",(0,r.jsx)(s.code,{children:"3000"}),", hard cap ",(0,r.jsx)(s.code,{children:"5000"}),". Non-numeric, ",(0,r.jsx)(s.code,{children:"0"}),", negative, or other invalid values use the default; positive values are floored and at least ",(0,r.jsx)(s.code,{children:"1"}),"ms"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"shadowOnly"})}),(0,r.jsxs)(s.td,{children:["When ",(0,r.jsx)(s.code,{children:"true"}),", log the decision and always continue to session start; never reply, skip, or invoke ",(0,r.jsx)(s.code,{children:"releaseCommand"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"releaseCommand"})}),(0,r.jsxs)(s.td,{children:["Optional idempotent rollback argv. Best-effort when reply delivery fails, an ",(0,r.jsx)(s.code,{children:"allow"})," is not admitted, or the precheck result is ambiguous. Default timeout ",(0,r.jsx)(s.code,{children:"1500ms"})]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"The program receives one line of UTF-8 JSON on stdin:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "lark_app_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_example"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "chat_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_example_chat"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "root_message_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_session_anchor"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "thread_root_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_thread_root"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "message_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_inbound_message"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "listener_name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "example-listener"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Card title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "card_text"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Resolved card text"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "shadow_only"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"root_message_id"})," matches the topic anchor used by the ensuing session; ",(0,r.jsx)(s.code,{children:"thread_root_id"})," is Lark's original thread root (equal to ",(0,r.jsx)(s.code,{children:"message_id"})," outside a thread). The program writes one JSON line to stdout:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:'{"action":"allow"}'}),": continue with the normal session flow."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:'{"action":"reply_and_skip","reply_text":"…"}'}),": send a reply and skip starting a session. Optional ",(0,r.jsx)(s.code,{children:"kind"})," and ",(0,r.jsx)(s.code,{children:"reason"})," are recorded in logs. ",(0,r.jsx)(s.code,{children:'"skip_reply": true'})," skips silently without sending a reply."]}),`
`,(0,r.jsxs)(s.li,{children:["Unknown extra fields are ignored. Empty stdout, invalid JSON, an unknown action, missing ",(0,r.jsx)(s.code,{children:"reply_text"}),", a non-zero exit, timeout, output overflow, or spawn failure all ",(0,r.jsx)(s.strong,{children:"fail open"}),": the reason is logged and the normal session flow continues. stdout is capped at 128 KiB and stderr at 16 KiB; the whole child process group is cleaned up after exit or timeout. Ambiguous outcomes that may have mutated state (timeout, non-zero exit, protocol error, etc.) also invoke ",(0,r.jsx)(s.code,{children:"releaseCommand"}),", except for spawn failures. Shadow mode never invokes it."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"releaseCommand"})," receives one JSON line with ",(0,r.jsx)(s.code,{children:"lark_app_id"}),", ",(0,r.jsx)(s.code,{children:"chat_id"}),", ",(0,r.jsx)(s.code,{children:"root_message_id"}),", ",(0,r.jsx)(s.code,{children:"thread_root_id"}),", ",(0,r.jsx)(s.code,{children:"message_id"}),", ",(0,r.jsx)(s.code,{children:"listener_name"}),", and ",(0,r.jsx)(s.code,{children:"release_reason"}),". Reasons are ",(0,r.jsx)(s.code,{children:"precheck_uncertain"}),", ",(0,r.jsx)(s.code,{children:"reply_error"}),", ",(0,r.jsx)(s.code,{children:"reply_uncertain"}),", ",(0,r.jsx)(s.code,{children:"not_admitted"}),", and ",(0,r.jsx)(s.code,{children:"handle_new_topic_failed"}),". Rollback failures are logged only and never block inbound dispatch. If the listener rule is disabled/replaced while the command is running, or the history-poll pass is aborted, the returned decision no longer sends a reply or starts a session; an ",(0,r.jsx)(s.code,{children:"allow"})," that was not admitted still gets a best-effort ",(0,r.jsx)(s.code,{children:"not_admitted"})," rollback."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"reply_and_skip"})," follows the listener's ",(0,r.jsx)(s.code,{children:"replyPolicy.mode"}),": ",(0,r.jsx)(s.code,{children:"thread"})," replies in the original topic, ",(0,r.jsx)(s.code,{children:"chat"})," replies to the message, and ",(0,r.jsx)(s.code,{children:"none"})," sends nothing. Reply text is rendered as a Card 2.0 card and automatically falls back to plain text when the serialized Lark request exceeds 30KB. A deterministic reply UUID is derived from the bot and message so Lark can deduplicate retries."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupMessageListenerOverrides"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_example_chat"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "custom"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "listener"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "prompt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Analyze matched events and reply in the original thread."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "replyPolicy"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "thread"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "precheck"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/usr/local/bin/listener-precheck"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "releaseCommand"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/usr/local/bin/listener-precheck"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "--release"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "shadowOnly"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"summary-command",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#summary-command",children:"#"}),"Summary command"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"summaryRange"})}),(0,r.jsxs)(s.td,{children:["How much history ",(0,r.jsx)(s.code,{children:"@bot /summary"})," reads. ",(0,r.jsx)(s.code,{children:"limit"}),": last N messages in regular groups, default 50; ",(0,r.jsx)(s.code,{children:"sinceHours"}),": last N hours in regular groups, default 24. ",(0,r.jsx)(s.code,{children:"0"})," means no limit on that dimension. Topic groups always read the current topic"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"summaryMemory"})}),(0,r.jsxs)(s.td,{children:["Off by default. When on, ",(0,r.jsx)(s.code,{children:"/summary"}),' writes the summary as a "problem solved" record appended to a memory file; later sessions can reuse the earlier conclusion when the key conditions match exactly']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"summaryMemoryPath"})}),(0,r.jsxs)(s.td,{children:["Memory file path, default ",(0,r.jsx)(s.code,{children:"summary.md"}),". Relative paths are resolved from the current project root"]})]})]})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summaryRange"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"limit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sinceHours"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 24"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summaryMemory"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summaryMemoryPath"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "docs/summary.md"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Only an explicit ",(0,r.jsx)(s.code,{children:"@bot /summary"}),' triggers a summary; keywords never do. The Dashboard "/summary range" settings write these fields.']}),`
`,(0,r.jsxs)(s.li,{children:["If there was an earlier ",(0,r.jsx)(s.code,{children:"@same bot /summary"}),", this one only covers messages after it."]}),`
`,(0,r.jsxs)(s.li,{children:["With ",(0,r.jsx)(s.code,{children:"summaryMemory"})," on, text after ",(0,r.jsx)(s.code,{children:"/summary"})," marks the starting point: the summary starts at the most recent message containing that text. If it isn't found you get an error rather than a wider range. Such an explicit starting point can be older than ",(0,r.jsx)(s.code,{children:"sinceHours"}),", so leave it out if you don't want old content read. With ",(0,r.jsx)(s.code,{children:"summaryMemory"})," off, the text only tells the model what to focus on."]}),`
`,(0,r.jsxs)(s.li,{children:["If the sandbox is on and the memory file is outside the working directory, add its ",(0,r.jsx)(s.strong,{children:"existing parent directory"})," to ",(0,r.jsx)(s.code,{children:"sandboxPaths.readWrite"}),", or the sandbox will block the write."]}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"contentTriggers"})," (old keyword / regex triggers without @) no longer has any effect and is only parsed for compatibility with old files. Use ",(0,r.jsx)(s.code,{children:"summaryRange"})," instead."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"budget",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#budget",children:"#"}),"Spend and budget"]}),`
`,(0,r.jsx)(s.p,{children:"botmux can estimate each bot's spend (in CNY) from token usage and send a DM when monthly spend crosses a budget line."}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "pricing"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "usdCny"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 7.2"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "models"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "my-gateway-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"input"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "output"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 15"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "cacheRead"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.3"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "budget"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "monthlyCny"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 500"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "alertThresholdPercent"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"50"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"pricing"}),": how cost is calculated"]})}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"usdCny"})}),(0,r.jsx)(s.td,{children:"USD to CNY exchange rate, default 7.2"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"models"})}),(0,r.jsxs)(s.td,{children:["Your own model prices, added to or overriding the built-in table. Keys are model names or model family prefixes (e.g. ",(0,r.jsx)(s.code,{children:"claude-sonnet-4"}),"). Prices are in ",(0,r.jsx)(s.strong,{children:"USD per 1M tokens"}),": ",(0,r.jsx)(s.code,{children:"input"})," and ",(0,r.jsx)(s.code,{children:"output"})," are required, ",(0,r.jsx)(s.code,{children:"cacheRead"})," and ",(0,r.jsx)(s.code,{children:"cacheWrite"})," are optional and fall back to the ",(0,r.jsx)(s.code,{children:"input"})," price"]})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Cost is only calculated when ",(0,r.jsx)(s.code,{children:"pricing"})," is set. ",(0,r.jsx)(s.code,{children:'{ "usdCny": 7.2 }'})," is enough to use the built-in table (common Claude, GPT and Gemini models)."]}),`
`,(0,r.jsxs)(s.li,{children:["Models found in neither the built-in table nor ",(0,r.jsx)(s.code,{children:"models"})," are not priced; botmux never guesses a price."]}),`
`,(0,r.jsx)(s.li,{children:"Spend accumulates from when you turn it on; earlier usage is not counted."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"budget"}),": monthly budget"]})}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"monthlyCny"})}),(0,r.jsx)(s.td,{children:"Monthly budget (CNY), must be positive. Missing or invalid turns the whole budget feature off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"alertThresholdPercent"})}),(0,r.jsxs)(s.td,{children:["Alert lines (percent), default ",(0,r.jsx)(s.code,{children:"[80]"}),". Each line alerts at most once a month; crossing several at once sends one alert, for the highest line"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"hardStop"})}),(0,r.jsxs)(s.td,{children:["Default ",(0,r.jsx)(s.code,{children:"false"}),". ",(0,r.jsx)(s.code,{children:"true"})," currently only adds a 100% alert line. It ",(0,r.jsx)(s.strong,{children:"does not block new tasks"}),"; pause sessions yourself once over budget"]})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Alerts are sent by DM to the primary admin set in ",(0,r.jsx)(s.code,{children:"ownerOpenId"}),". Without ",(0,r.jsx)(s.code,{children:"ownerOpenId"})," they only go to the log."]}),`
`,(0,r.jsx)(s.li,{children:"Spend is counted per calendar month (UTC) and resets on the 1st."}),`
`,(0,r.jsxs)(s.li,{children:["The budget relies on the amounts ",(0,r.jsx)(s.code,{children:"pricing"})," produces: without ",(0,r.jsx)(s.code,{children:"pricing"}),", spend stays at 0 and no alert ever fires."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"voice",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#voice",children:"#"}),"Voice"]}),`













`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsx)(s.tbody,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"voice"})}),(0,r.jsxs)(s.td,{children:["This bot's voice engine config, merged field by field over the global ",(0,r.jsx)(s.code,{children:"voice"})," in ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"}),'. With usable voice credentials, answer cards get a "🔊 Voice summary" button. See ',(0,r.jsx)(s.a,{href:"/en/voice.html",children:"Voice summary"})]})]})})]}),`
`,(0,r.jsxs)(s.h2,{id:"vc-meeting-agent",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vc-meeting-agent",children:"#"}),"Lark meeting agent"]}),`
`,(0,r.jsxs)(s.p,{children:["A Lark-connected bot ",(0,r.jsx)(s.strong,{children:"can be invited into video meetings by default"})," (core-only ",(0,r.jsx)(s.code,{children:"apiOnly"})," bots excepted). It listens in, syncs the transcript, and, depending on its meeting role, posts text or speaks in the meeting."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Prerequisites"}),": the app needs ",(0,r.jsx)(s.code,{children:"vc:meeting.bot.join:write"})," (join / leave), ",(0,r.jsx)(s.code,{children:"vc:meeting.meetingevent:read"})," (read meeting events) and ",(0,r.jsx)(s.code,{children:"vc:meeting.message:write"})," (in-meeting text), plus ",(0,r.jsx)(s.code,{children:"vc:meeting.bot.realtime:write"})," for realtime voice; the event subscription must include ",(0,r.jsx)(s.code,{children:"vc.bot.meeting_invited_v1"}),", ",(0,r.jsx)(s.code,{children:"vc.bot.meeting_activity_v1"}),", ",(0,r.jsx)(s.code,{children:"vc.bot.meeting_ended_v1"})," and ",(0,r.jsx)(s.code,{children:"vc.meeting.participant_meeting_joined_v1"}),". Missing scopes are logged as an error at startup and DMed to the admin; event subscriptions can't be queried through any Lark API, so the daemon only reminds you to check them, and a missing event just means no meeting pushes arrive, with no error."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"How to use it"}),":"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"Invite the bot from a Lark video meeting."}),`
`,(0,r.jsxs)(s.li,{children:["The bot DMs the owner (or ",(0,r.jsx)(s.code,{children:"vcMeetingAgent.attentionTargetOpenId"}),", if set) a confirmation card, valid for 30 minutes by default (",(0,r.jsx)(s.code,{children:"inviteTtlMs"}),")."]}),`
`,(0,r.jsxs)(s.li,{children:["After confirmation the bot joins and creates a meeting listener group that syncs the transcript; set ",(0,r.jsx)(s.code,{children:"vcMeetingAgent.listenerChatId"})," to use an existing group instead."]}),`
`,(0,r.jsxs)(s.li,{children:["What it does in the meeting is decided by meeting roles, see the next section. To let someone give the bot instructions while it listens to the meeting, use ",(0,r.jsx)(s.code,{children:"/vc-auth @member"})," (",(0,r.jsx)(s.code,{children:"/vc-auth revoke @member"})," to undo, ",(0,r.jsx)(s.code,{children:"/vc-auth list"})," to view)."]}),`
`,(0,r.jsxs)(s.li,{children:["To prepare ahead: send ",(0,r.jsx)(s.code,{children:"/vc prepare <meeting link or number>"})," in a regular group to make it the meeting prep group, add background and pre-read docs there, and the same Agent session is reused once the meeting starts (see ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"}),")."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Speaking in the meeting"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Text and voice are ",(0,r.jsx)(s.strong,{children:"sent directly by default, without per-message approval"}),". For per-message approval, set ",(0,r.jsx)(s.code,{children:"textOutputPolicy"})," / ",(0,r.jsx)(s.code,{children:"voiceOutputPolicy"})," to ",(0,r.jsx)(s.code,{children:"approval"})," under ",(0,r.jsx)(s.code,{children:"vcMeetingAgent.meetingConsumer"}),"; ",(0,r.jsx)(s.code,{children:"deny"})," turns that channel off."]}),`
`,(0,r.jsxs)(s.li,{children:["Realtime voice is on by default but only connects when the bot actually needs to speak; turn it off with ",(0,r.jsx)(s.code,{children:"vcMeetingAgent.realtimeVoice.enabled: false"}),". Speaking also needs the realtime scope above and in-meeting AI speaking permission; without them it fails with a clear warning and never sends audio."]}),`
`,(0,r.jsxs)(s.li,{children:["Speech is synthesized with the engine configured for ",(0,r.jsx)(s.a,{href:"/en/voice.html",children:"voice summaries"})," (MiniMax, Volcengine / Doubao, and others)."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Turning it off"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["One bot: ",(0,r.jsx)(s.code,{children:'"vcMeetingAgent": { "enabled": false }'})," in ",(0,r.jsx)(s.code,{children:"bots.json"}),", or turn off ",(0,r.jsx)(s.strong,{children:"Receive meeting events"})," for that bot under ",(0,r.jsx)(s.strong,{children:"Global Settings → Meeting Agent → Meeting Listener → Meeting role presets → Per-bot meeting switches"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The whole machine: Dashboard ",(0,r.jsx)(s.strong,{children:"Global Settings → Meeting Agent → Meeting Listener"}),", turn off ",(0,r.jsx)(s.strong,{children:"Allow meeting listener features on this machine"})," (",(0,r.jsx)(s.code,{children:"vcMeetingAgent.enabled: false"})," in ",(0,r.jsx)(s.code,{children:"config.json"}),"). Meetings already running usually finish naturally."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"meeting-roles",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#meeting-roles",children:"#"}),"Meeting roles"]}),`
`,(0,r.jsx)(s.p,{children:'When the bot is invited into a Feishu video meeting, it can act in a "meeting role", such as syncing key information, taking minutes or facilitating. Manage roles in Dashboard "Global Settings → Meeting role presets":'}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Presets are shared by all bots: whichever bot is invited runs the selected role, so presets don't name an executing bot."}),`
`,(0,r.jsx)(s.li,{children:'Built-in templates: Important information sync, Meeting minutes and action items, Meeting facilitator, Solution review and risk challenge, Interview and requirement insights. "Use this template" makes an editable copy; later template updates don\'t touch your copy.'}),`
`,(0,r.jsx)(s.li,{children:'"Per-bot meeting switches" let you turn off meeting events for a bot or pick its default role.'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"A role has two independent output settings:"}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Setting"}),(0,r.jsx)(s.th,{children:"Values"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"responseMode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"silent"}),": automatic output is never posted to the group; ",(0,r.jsx)(s.code,{children:"listener_thread"}),": may post to the meeting listener group (needs the ",(0,r.jsx)(s.code,{children:"listener.output.request"})," capability)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"listenerDelivery.placement"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auto"})," (default): follow the current session's group / topic; ",(0,r.jsx)(s.code,{children:"chat"}),": post each update as a top-level group message; ",(0,r.jsx)(s.code,{children:"topic"}),": the first update becomes a fixed topic and later ones reply in it"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["In ",(0,r.jsx)(s.code,{children:"listener_thread"})," mode the agent decides whether there's anything new worth posting; botmux only posts the text it chooses to publish, and nothing on malformed output."]}),`
`,(0,r.jsxs)(s.p,{children:["You can also write roles by hand in one bot's ",(0,r.jsx)(s.code,{children:"vcMeetingAgent.meetingConsumer.consumerProfiles"}),"; that bot then stops using the shared presets. Hand-written roles need ",(0,r.jsx)(s.code,{children:"agentAppId"})," to say which bot executes them:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "important-sync"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "agentAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_your_agent_app_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "label"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Important information sync"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "role"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "important-information-sync"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "instructions"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Keep listening and only publish new information that matters to collaborators in the group: confirmed conclusions or decisions, status changes, clear blockers or risks, and items people need to know or act on. Ignore discussion, repetition and unconfirmed guesses. Each time, publish only what is new since last time."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "filter"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"activityTypes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"transcript_received"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "chat_received"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "responseMode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "listener_thread"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "listenerDelivery"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"placement"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "topic"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "capabilities"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"listener.output.request"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "meeting.read"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Add the role id to ",(0,r.jsx)(s.code,{children:"defaultConsumerIds"})," and set ",(0,r.jsx)(s.code,{children:"defaultMode"})," to ",(0,r.jsx)(s.code,{children:"agents"})," to enable it by default when a meeting starts; otherwise enable it from the selection card shown during the meeting."]}),`
`,(0,r.jsxs)(s.h2,{id:"session-env",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-env",children:"#"}),"Session environment (global and per-bot layers)"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/session-env-dashboard.png",alt:"Dashboard session environment view"})}),`
`,(0,r.jsx)(s.p,{children:"A session's environment is built up layer by layer in this order; later layers override earlier ones:"}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Order"}),(0,r.jsx)(s.th,{children:"Layer"}),(0,r.jsx)(s.th,{children:"Stored in"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"1"}),(0,r.jsx)(s.td,{children:"Inherited baseline"}),(0,r.jsx)(s.td,{children:"—"}),(0,r.jsxs)(s.td,{children:["The daemon's own environment, with sensitive entries removed (Feishu app credentials, ",(0,r.jsx)(s.code,{children:"GITHUB_TOKEN"}),", etc.) and filtered by ",(0,r.jsx)(s.code,{children:"envPolicy"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"2"}),(0,r.jsx)(s.td,{children:"Global layer"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'sessionEnv: { "set": {…}, "unset": […] }'})," in ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"})]}),(0,r.jsx)(s.td,{children:"Applies to every bot"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"3"}),(0,r.jsx)(s.td,{children:"Bot layer"}),(0,r.jsxs)(s.td,{children:["This bot's ",(0,r.jsx)(s.code,{children:"env"})," (set) and ",(0,r.jsx)(s.code,{children:"envUnset"})," (remove)"]}),(0,r.jsx)(s.td,{children:"Overrides the global layer"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"4"}),(0,r.jsx)(s.td,{children:"botmux reserved"}),(0,r.jsx)(s.td,{children:"Fixed list"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"BOTMUX*"}),", ",(0,r.jsx)(s.code,{children:"LARK_APP_*"}),", ",(0,r.jsx)(s.code,{children:"SESSION_DATA_DIR"}),", ",(0,r.jsx)(s.code,{children:"TMPDIR"})," / ",(0,r.jsx)(s.code,{children:"TMP"})," / ",(0,r.jsx)(s.code,{children:"TEMP"}),", etc. Injected last; no layer can change them"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Managing it in the Dashboard"}),': the global layer is in "Global Settings → Session environment", the bot layer in "Bot Config → Advanced → Launch environment → Session environment". The table lists each variable\'s name, effective value and source (host / global / this bot). You can set, override, remove, or restore inheritance, and paste many at once. By default only variables changed in this layer are listed; inherited ones collapse into a "N inherited, expand" row. Credential-like values are masked; only the local owner can reveal them.']}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"When it applies"}),': new sessions, no daemon restart needed. Running sessions keep the environment they started with; the page lists sessions "still on the old environment", and restarting them picks up the change. To see what a running session\'s CLI actually got, use "More → View session environment" in the session drawer (read-only, masked, Linux only).']}),`
`,(0,r.jsx)(s.p,{children:"Rules:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Within a layer, a variable is either "set" or "removed". "Restore inheritance" deletes this layer\'s entry, so the value falls back to the layer below.'}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"PATH"})," and ",(0,r.jsx)(s.code,{children:"HOME"})," can be overridden but not removed."]}),`
`,(0,r.jsx)(s.li,{children:"A layer's sets and removes together are capped at 4 KB (tmux limits single command length). Saving more is rejected; an old config that's already over can always be made smaller."}),`
`,(0,r.jsx)(s.li,{children:"For tmux / zellij / zmx / hc sessions, removal is the last step of session startup, so same-named variables from the tmux server's global environment or shell startup files are removed too."}),`
`,(0,r.jsxs)(s.li,{children:["With lark-cli app binding on, botmux takes over ",(0,r.jsx)(s.code,{children:"ZDOTDIR"})," / ",(0,r.jsx)(s.code,{children:"BASH_ENV"}),"; with trigger-user auth on, also ",(0,r.jsx)(s.code,{children:"GIT_ASKPASS"})," / ",(0,r.jsx)(s.code,{children:"GIT_CONFIG_*"}),". These can't be set or removed on that bot."]}),`
`,(0,r.jsxs)(s.li,{children:["No migration needed: ",(0,r.jsx)(s.code,{children:"env"}),' is the bot layer\'s "set". Without ',(0,r.jsx)(s.code,{children:"envUnset"})," / ",(0,r.jsx)(s.code,{children:"sessionEnv"}),", everything works as before."]}),`
`,(0,r.jsxs)(s.li,{children:["riff / mojo sessions don't run on this machine; only this bot's ",(0,r.jsx)(s.code,{children:"env"})," goes with them, and the global layer and removals don't apply."]}),`
`,(0,r.jsxs)(s.li,{children:["Env set in a CLI's own config file (e.g. Claude's ",(0,r.jsx)(s.code,{children:"~/.claude/settings.json"}),") is injected by the CLI after it starts and isn't affected by removal."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"tmux server global environment"}),': a tmux server freezes a global environment when it starts, and every new pane inherits it. Below "Global Settings → Session environment" you\'ll see the default server and the ',(0,r.jsx)(s.code,{children:"tmux -L botmux"}),' server used for managed sessions. The local owner can remove a variable from a server\'s global environment (with confirmation); it only affects panes created afterwards. To remove something for good, use "remove" above.']}),`
`,(0,r.jsxs)(s.h3,{id:"strict-env",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#strict-env",children:"#"}),"Strict process environment (opt in)"]}),`
`,(0,r.jsxs)(s.p,{children:["By default (no ",(0,r.jsx)(s.code,{children:"envPolicy"}),", or ",(0,r.jsx)(s.code,{children:'{ "mode": "inherit" }'}),") the host environment is inherited, minus known sensitive entries. Strict mode only lets through an exact allowlist of names:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "envPolicy"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "strict"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "inherit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"HTTPS_PROXY"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "NODE_EXTRA_CA_CERTS"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "TOOLCHAIN_ROOT"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "env"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"OPENAI_API_KEY"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<this bot\'s model credential>"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Layer"}),(0,r.jsx)(s.th,{children:"Rule"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"System baseline"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"PATH"}),", ",(0,r.jsx)(s.code,{children:"HOME"}),", ",(0,r.jsx)(s.code,{children:"USER"}),", ",(0,r.jsx)(s.code,{children:"LOGNAME"}),", ",(0,r.jsx)(s.code,{children:"SHELL"}),", temp dirs, locale, terminal and XDG paths, etc.; full list in ",(0,r.jsx)(s.code,{children:"src/core/env-policy.ts"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Extra inheritance"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"inherit"})," takes exact names only, no wildcards. Proxies, CAs, toolchains and model auth must be listed here or set in this bot's ",(0,r.jsx)(s.code,{children:"env"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"This bot's injection"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"env"})," overrides inherited values of the same name and only goes into this bot's sessions"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Internal identity"}),(0,r.jsxs)(s.td,{children:["botmux injects session, owner and other internal variables last; ",(0,r.jsx)(s.code,{children:"BOTMUX*"}),", ",(0,r.jsx)(s.code,{children:"__OWNER_OPEN_ID"}),", ",(0,r.jsx)(s.code,{children:"CODEX_HOME"})," and the like can't be forged through ",(0,r.jsx)(s.code,{children:"env"})," or ",(0,r.jsx)(s.code,{children:"inherit"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Adapter variables such as ",(0,r.jsx)(s.code,{children:"TRAE_HOME"})," and ",(0,r.jsx)(s.code,{children:"CLI_EXTRA_ARGS"})," aren't inherited automatically in strict mode either; list them in ",(0,r.jsx)(s.code,{children:"inherit"})," or set them in ",(0,r.jsx)(s.code,{children:"env"})," if you need them."]}),`
`,(0,r.jsx)(s.p,{children:"How to set it:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Dashboard: "Inherit host environment" above "Bot Config → Advanced → Launch environment → Session environment".'}),`
`,(0,r.jsxs)(s.li,{children:["CLI: ",(0,r.jsx)(s.code,{children:'botmux env-policy set \'{"mode":"strict","inherit":["HTTPS_PROXY"]}\''})," (pick the bot with ",(0,r.jsx)(s.code,{children:"--bot"}),"); ",(0,r.jsx)(s.code,{children:"unset"})," restores the default."]}),`
`,(0,r.jsxs)(s.li,{children:["Feishu: ",(0,r.jsx)(s.code,{children:'/botconfig set envPolicy {"mode":"strict"}'}),"."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Bad formats, unknown fields and reserved names are rejected outright, never silently downgraded."}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"When it applies"}),": on the next cold start of a session. Offline CLI edits only change the file; the daemon reads it on its next start. When the daemon restarts and restores sessions whose policy no longer matches, it closes the old session first and starts fresh; if it can't confirm the old one is gone, it refuses to start. Environment a CLI has already read can't be revoked."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Coverage"}),": strict mode covers PTY, tmux, zellij, zmx and hc sessions started by botmux, plus local Codex / TraeX App Servers and helper processes such as title generation. tmux / zellij / hc no longer load the ",(0,r.jsx)(s.code,{children:"launchShell"})," startup files and launch the CLI with a clean environment, so PATH, nvm, mise and the like must come from the baseline or your explicit config. ",(0,r.jsx)(s.code,{children:"TERM"})," defaults to ",(0,r.jsx)(s.code,{children:"xterm-256color"})," when missing."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Not supported"}),": Herdr, Riff, Mojo, Forge launch mode, adopted external processes and external App Servers can't provide the same isolation yet; strict mode refuses them. Config and credential files the CLI reads itself, file permissions and cloud accounts are outside this policy."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"With a network policy"}),": if ",(0,r.jsx)(s.code,{children:"sandboxNetworkPolicy"})," is also set, proxy variables (",(0,r.jsx)(s.code,{children:"HTTP_PROXY"})," / ",(0,r.jsx)(s.code,{children:"HTTPS_PROXY"})," / ",(0,r.jsx)(s.code,{children:"ALL_PROXY"})," and lowercase forms) must also satisfy the table below. Strict inheritance only decides whether a variable reaches the CLI; it doesn't grant network access."]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Network config"}),(0,r.jsx)(s.th,{children:"Proxy variables"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["No network policy; or ",(0,r.jsx)(s.code,{children:"proxyMode"})," unset and both public and private are ",(0,r.jsx)(s.code,{children:"allow"})]}),(0,r.jsxs)(s.td,{children:["Not rejected by the network policy; in strict mode they still need to be listed in ",(0,r.jsx)(s.code,{children:"inherit"})," or set in ",(0,r.jsx)(s.code,{children:"env"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"proxyMode"})," unset and either zone is ",(0,r.jsx)(s.code,{children:"block"})," / ",(0,r.jsx)(s.code,{children:"allowlist"})," / ",(0,r.jsx)(s.code,{children:"denylist"})]}),(0,r.jsx)(s.td,{children:"Any non-empty proxy value refuses to start"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'proxyMode: "reject"'})}),(0,r.jsx)(s.td,{children:"Any non-empty proxy value refuses to start"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'proxyMode: "trusted-egress"'})}),(0,r.jsx)(s.td,{children:"Explicitly allowed proxies may stay; network rules must allow the proxy's IP and port, and the final targets are governed by the proxy's own ACL"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["General proxy delegation in this table applies only to ordinary sessions. A frozen protected HTTP egress policy explicitly rejects ",(0,r.jsx)(s.code,{children:"trusted-egress"})," and task proxy variables; adding that mode repeatedly cannot resolve the error. Model connections must use the protected model bridge, currently supported only by Codex. See ",(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"network sandbox documentation"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"trusted-egress"})," neither creates a proxy, grants environment variables nor guarantees the CLI uses it. Authorizing an exit does not restrict destinations behind it. If a model requires a proxy, do not simply remove its ",(0,r.jsx)(s.code,{children:"inherit"})," grant to pass validation: explicitly trust the exit and configure endpoint rules plus deployment-layer ACLs, or first establish direct model authentication, permitted destination CIDRs/ports and DNS. Persistent backends such as tmux, adopt and external App Servers remain rejected regardless of ",(0,r.jsx)(s.code,{children:"trusted-egress"})," or ",(0,r.jsx)(s.code,{children:"envPolicy"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["The network policy itself requires Linux, the local PTY backend and ",(0,r.jsx)(s.code,{children:'sandbox: "oncall"'}),". See ",(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"File and network sandbox"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"auto-maintained-fields-dont-edit",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#auto-maintained-fields-dont-edit",children:"#"}),"Auto-maintained fields (don't edit)"]}),`
`,(0,r.jsx)(s.p,{children:"botmux writes these itself. They're listed here so you can read the file:"}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"defaultOncallAutoboundChats"})}),(0,r.jsxs)(s.td,{children:["Groups already auto-bound by ",(0,r.jsx)(s.code,{children:"defaultOncall"}),". Once recorded, a group is never auto-bound again, even after unbinding"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"noCardChats"})}),(0,r.jsxs)(s.td,{children:["Groups where ",(0,r.jsx)(s.code,{children:"/card off"})," turned off the live card"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"noPinStreamingCardChats"})}),(0,r.jsxs)(s.td,{children:["Groups where ",(0,r.jsx)(s.code,{children:"/card pin off"})," turned off live card pinning"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"noCotChats"})}),(0,r.jsxs)(s.td,{children:["Groups where ",(0,r.jsx)(s.code,{children:"/cot off"})," turned off the thinking message"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"chatReplyModes"})," / ",(0,r.jsx)(s.code,{children:"chatMentionModes"})]}),(0,r.jsxs)(s.td,{children:["Per-group settings written by ",(0,r.jsx)(s.code,{children:"/reply-mode"})," and ",(0,r.jsx)(s.code,{children:"/mention-mode"})]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"grant-store",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grant-store",children:"#"}),"Grant store (",(0,r.jsx)(s.code,{children:"grants.sqlite"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["Per-person talk grants are not kept in ",(0,r.jsx)(s.code,{children:"bots.json"})," but in ",(0,r.jsx)(s.code,{children:"<data dir>/grants.sqlite"})," (default ",(0,r.jsx)(s.code,{children:"~/.botmux/data/grants.sqlite"}),"): ",(0,r.jsx)(s.code,{children:"chatGrants"}),", ",(0,r.jsx)(s.code,{children:"globalGrants"}),", and their message quotas and expiry. This keeps ",(0,r.jsx)(s.code,{children:"bots.json"})," from growing every time several bots create a group together."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["At daemon startup, if ",(0,r.jsx)(s.code,{children:"bots.json"})," still has these fields (left from before an upgrade, or written by hand), they're merged into the grant store and removed from ",(0,r.jsx)(s.code,{children:"bots.json"}),"; for the same entry the store wins. Before the first removal, the whole ",(0,r.jsx)(s.code,{children:"bots.json"})," is backed up as ",(0,r.jsx)(s.code,{children:"bots.json.bak-grants-v1"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Grants are only reclaimed automatically when they ",(0,r.jsx)(s.strong,{children:"expire"}),": at daemon startup and every hour after. To revoke early use ",(0,r.jsx)(s.code,{children:"/revoke"})," or the grant card."]}),`
`,(0,r.jsxs)(s.li,{children:["In multi-replica mode (",(0,r.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),") grants stay in ",(0,r.jsx)(s.code,{children:"bots.json"}),". Don't switch back and forth between modes: after switching to primary, grants in the grant store are not read."]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["en%2Fbots-json.md"]={toc:[{id:"how-to-change-the-config",text:"How to change the config",depth:2},{id:"examples",text:"Examples",depth:2},{id:"want-to-do-x--which-field",text:"Want to do X → which field",depth:2},{id:"required",text:"Required",depth:2},{id:"disabling-one-bot",text:"Disabling one Bot",depth:2},{id:"cli-and-model",text:"CLI and model",depth:2},{id:"group-default-models",text:"Per-group default model for new topics",depth:3},{id:"traex-native-subagents-nativesubagentruntime",text:"TraeX native subagents (`nativeSubagentRuntime`)",depth:3},{id:"quota-fallback-chain",text:"Quota CLI / model switch",depth:3},{id:"quota-fallback",text:"Quota handoff",depth:3},{id:"codex-runtime",text:"Codex-compatible distributions",depth:3},{id:"glm-provider",text:"GLM / third-party providers",depth:3},{id:"clean-codex-app-input-experimental",text:"Clean Codex App input (experimental)",depth:3},{id:"codex-app-browser-bridge-experimental",text:"Codex App browser bridge (experimental)",depth:3},{id:"working-directory",text:"Working directory",depth:2},{id:"sessions-and-runtime",text:"Sessions and runtime",depth:2},{id:"reminders",text:"Waiting and no-progress reminders",depth:3},{id:"permissions-and-authorization",text:"Permissions and authorization",depth:2},{id:"file-sandbox-and-credentials",text:"File sandbox and credentials",depth:2},{id:"protected-local-mcp-capabilities",text:"Protected local MCP capabilities",depth:3},{id:"trigger-user-auth",text:"Run CLI calls as the message sender (`triggerUserAuth`)",depth:3},{id:"legacy-user-token",text:"Upgrade note: old-format authorizations need a fresh `/login`",depth:4},{id:"cards-and-terminal",text:"Cards and terminal",depth:2},{id:"answer-card-footer",text:"Answer card footer",depth:3},{id:"feedback",text:"Final answer feedback",depth:3},{id:"reply-delivery-and-prompt-injection",text:"Reply delivery and prompt injection",depth:2},{id:"recovering-an-empty-codex-reply",text:"Recovering an empty Codex reply",depth:3},{id:"auto-forward-final-reply-replydelivery-transcript",text:'Auto-forward final reply (`replyDelivery: "transcript"`)',depth:3},{id:"turning-off-the-sender-tag-sendertag-false",text:"Turning off the sender tag (`senderTag: false`)",depth:3},{id:"hide-local-addresses",text:"Hide development host addresses (`hideLocalAddresses`)",depth:3},{id:"zero-prompt-injection",text:'Zero prompt injection (`promptInjection: "none"`)',depth:3},{id:"session-tag",text:"Session attribution tag card (`sessionTag`)",depth:2},{id:"proactive-start",text:"Proactive start",depth:2},{id:"welcome-message",text:"Welcome message (`welcomeMessage`)",depth:3},{id:"message-listener",text:"Group message listener",depth:2},{id:"local-inbound-precheck-hook-optional",text:"Local inbound precheck hook (optional)",depth:3},{id:"summary-command",text:"Summary command",depth:2},{id:"budget",text:"Spend and budget",depth:2},{id:"voice",text:"Voice",depth:2},{id:"vc-meeting-agent",text:"Lark meeting agent",depth:2},{id:"meeting-roles",text:"Meeting roles",depth:2},{id:"session-env",text:"Session environment (global and per-bot layers)",depth:2},{id:"strict-env",text:"Strict process environment (opt in)",depth:3},{id:"auto-maintained-fields-dont-edit",text:"Auto-maintained fields (don't edit)",depth:2},{id:"grant-store",text:"Grant store (`grants.sqlite`)",depth:3}],title:"bots.json Configuration",headingTitle:"bots.json Configuration",frontmatter:{}},n.d(s,{},{default:t})}}]);