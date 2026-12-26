"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[6],{w(e,s,r){r.N(s);var n=r.r("A"),i=r.r("R");function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"local-companion-api",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#local-companion-api",children:"#"}),"Local Companion API"]}),`
`,(0,n.jsxs)(s.p,{children:["The Companion API is a small, ",(0,n.jsx)(s.strong,{children:"local-only"})," interface. It lets your own tools on the same machine (test scripts, a desktop companion app, and so on) read and change two things on ",(0,n.jsx)(s.strong,{children:"one"})," test Bot:"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Role"}),": the Bot's default role (persona) and how it is injected;"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Runtime"}),": which CLI it uses (Codex or TRAE), which model, and which reasoning level."]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"It is off by default. When on, it is bound to the single Bot you name at startup. It does not reuse Dashboard login tokens and cannot proxy any other Dashboard route."}),`
`,(0,n.jsxs)(s.h2,{id:"who-its-for",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#who-its-for",children:"#"}),"Who it's for"]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"What you want to do"}),(0,n.jsx)(s.th,{children:"Good fit?"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Script persona/model switches on a test Bot for comparison runs"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Build a local companion app that tweaks a test Bot"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Manage production Bots, several Bots, or call it from a remote service"}),(0,n.jsxs)(s.td,{children:["No. Use the ",(0,n.jsx)(s.a,{href:"/en/dashboard.html",children:"Dashboard"})," or the ",(0,n.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"Task Trigger API"})]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"step-1-prepare-a-dedicated-test-bot",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-1-prepare-a-dedicated-test-bot",children:"#"}),"Step 1: Prepare a dedicated test Bot"]}),`
`,(0,n.jsxs)(s.p,{children:["In ",(0,n.jsx)(s.code,{children:"bots.json"}),", set up a Bot that is ",(0,n.jsx)(s.strong,{children:"separate from your production Bots"})," and meets all three rules:"]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Field"}),(0,n.jsx)(s.th,{children:"Requirement"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"larkAppId"})}),(0,n.jsxs)(s.td,{children:["Appears only once in ",(0,n.jsx)(s.code,{children:"bots.json"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sandbox"})}),(0,n.jsxs)(s.td,{children:["Set to ",(0,n.jsx)(s.code,{children:"true"})," (turns on the ",(0,n.jsx)(s.a,{href:"/en/sandbox.html",children:"allowlist sandbox"}),"). It must be the boolean ",(0,n.jsx)(s.code,{children:"true"}),"; the strings ",(0,n.jsx)(s.code,{children:'"oncall"'})," / ",(0,n.jsx)(s.code,{children:'"scratch"'}),", or ",(0,n.jsx)(s.code,{children:"readIsolation"})," alone, are rejected"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cliId"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"codex"})," or ",(0,n.jsx)(s.code,{children:"traex"})," (",(0,n.jsx)(s.code,{children:"codex-app"})," is not accepted)"]})]})]})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_test"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppSecret"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "…"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"step-2-prepare-the-secret-file",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-2-prepare-the-secret-file",children:"#"}),"Step 2: Prepare the secret file"]}),`
`,(0,n.jsx)(s.p,{children:"The secret is a random string you generate yourself; it is used to sign requests. The file must:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["live at an ",(0,n.jsx)(s.strong,{children:"absolute path"})," that does not go through any symlink;"]}),`
`,(0,n.jsx)(s.li,{children:"be a regular file, not a symlink;"}),`
`,(0,n.jsxs)(s.li,{children:["be owned by the current user with mode ",(0,n.jsx)(s.code,{children:"0600"}),";"]}),`
`,(0,n.jsx)(s.li,{children:"be non-empty and at most 1 KiB (leading/trailing whitespace is trimmed);"}),`
`,(0,n.jsxs)(s.li,{children:["sit in a directory that is also owned by the current user and not writable by group or others (so not a shared directory like ",(0,n.jsx)(s.code,{children:"/tmp"}),")."]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:" &&"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" chmod"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 700"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" rand"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -base64"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 32"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets/botmux-companion"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 600"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets/botmux-companion"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"step-3-start",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-3-start",children:"#"}),"Step 3: Start"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" restart"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --companion-secret-file"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$HOME/.secrets/botmux-companion"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --companion-bot"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx_test"})]})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Both ",(0,n.jsx)(s.code,{children:"start"})," and ",(0,n.jsx)(s.code,{children:"restart"})," accept these options, and they ",(0,n.jsx)(s.strong,{children:"must be given together"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["You can use environment variables instead: ",(0,n.jsx)(s.code,{children:"BOTMUX_COMPANION_SECRET_FILE"})," and ",(0,n.jsx)(s.code,{children:"BOTMUX_COMPANION_BOT_APP_ID"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["If the fleet is already running, ",(0,n.jsx)(s.code,{children:"start"})," errors out; use ",(0,n.jsx)(s.code,{children:"restart"})," to apply the options."]}),`
`,(0,n.jsx)(s.li,{children:"If validation fails, startup is refused. Errors are fixed strings and never include the app id, file path, or secret:"}),`
`]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Error"}),(0,n.jsx)(s.th,{children:"Cause"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"companion configuration requires both secret-file and bot selection"})}),(0,n.jsx)(s.td,{children:"Only one of the two options was given"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"companion_secret_invalid"})}),(0,n.jsx)(s.td,{children:"The secret file doesn't meet Step 2"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"companion bot selection must match exactly one isolated codex/traex Bot"})}),(0,n.jsx)(s.td,{children:"The Bot is missing, duplicated, or doesn't meet Step 1"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"step-4-send-requests",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-4-send-requests",children:"#"}),"Step 4: Send requests"]}),`
`,(0,n.jsxs)(s.p,{children:["The API lives on the Dashboard's local port (default ",(0,n.jsx)(s.code,{children:"7891"}),"; the actual port is written to ",(0,n.jsx)(s.code,{children:"~/.botmux/.dashboard-port"}),"). All paths start with ",(0,n.jsx)(s.code,{children:"/__companion/v1/"}),"."]}),`
`,(0,n.jsxs)(s.h3,{id:"signing",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#signing",children:"#"}),"Signing"]}),`
`,(0,n.jsx)(s.p,{children:"Every request carries three headers:"}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Header"}),(0,n.jsx)(s.th,{children:"Content"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"X-Botmux-Companion-Timestamp"})}),(0,n.jsx)(s.td,{children:"Current time in epoch milliseconds, within 60 seconds of the server clock"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"X-Botmux-Companion-Nonce"})}),(0,n.jsx)(s.td,{children:"A fresh random value for every request; each can be used only once"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"X-Botmux-Companion-Signature"})}),(0,n.jsx)(s.td,{children:"HMAC-SHA256 of the material below using the secret, base64url-encoded"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["The signed material is five lines joined with ",(0,n.jsx)(s.code,{children:"\\n"}),":"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"timestamp"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"nonce"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"METHOD (uppercase, e.g. GET / PUT)"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"path (e.g. /__companion/v1/role, no query string)"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"sha256 of the request body (hex; with no body, the sha256 of the empty string)"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"A ready-to-use Node.js example:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { createHash"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" createHmac"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" randomUUID } "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'node:crypto'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { readFileSync } "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'node:fs'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" secret"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" readFileSync"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"process"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"env"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"HOME"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/.secrets/botmux-companion`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'utf8'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".trim"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" port"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" readFileSync"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"process"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"env"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"HOME"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/.botmux/.dashboard-port`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'utf8'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".trim"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"async"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(method"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" path"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" body) {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" raw"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" body "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" undefined"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ?"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ''"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" :"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" JSON"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".stringify"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(body);"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" timestamp"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" String"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"Date"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".now"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"());"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" nonce"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" randomUUID"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" bodyHash"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" createHash"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sha256'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".update"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(raw)"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".digest"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'hex'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" signature"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" createHmac"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sha256'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" secret)"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    .update"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"([timestamp"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" nonce"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" method"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" path"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" bodyHash]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".join"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'\\n'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"))"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    .digest"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'base64url'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" fetch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`http://127.0.0.1:"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"path"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    method"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    headers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'content-type'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'application/json'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'X-Botmux-Companion-Timestamp'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" timestamp"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'X-Botmux-Companion-Nonce'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" nonce"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'X-Botmux-Companion-Signature'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" signature"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    body"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" raw "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"||"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" undefined"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  });"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".json"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"console"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".log"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'GET'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '/__companion/v1/health'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"routes",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#routes",children:"#"}),"Routes"]}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Route"}),(0,n.jsx)(s.th,{children:"Purpose"}),(0,n.jsx)(s.th,{children:"Body"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"GET /__companion/v1/health"})}),(0,n.jsx)(s.td,{children:"Protocol version and capabilities"}),(0,n.jsx)(s.td,{children:"none"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"GET /__companion/v1/role"})}),(0,n.jsx)(s.td,{children:"Read the default role"}),(0,n.jsx)(s.td,{children:"none"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"PUT /__companion/v1/role"})}),(0,n.jsx)(s.td,{children:"Write the default role"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"{requestId, role, injectMode}"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"GET /__companion/v1/runtime"})}),(0,n.jsx)(s.td,{children:"Read the runtime config"}),(0,n.jsx)(s.td,{children:"none"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"PUT /__companion/v1/runtime"})}),(0,n.jsx)(s.td,{children:"Change the runtime config"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"{requestId, provider, model?, reasoning?}"})})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["Success responses look like ",(0,n.jsx)(s.code,{children:'{"ok": true, ...}'}),". ",(0,n.jsx)(s.code,{children:"health"})," returns the protocol version ",(0,n.jsx)(s.code,{children:"botmux.companion.v1"})," and a capability list; read routes put the result in ",(0,n.jsx)(s.code,{children:"value"}),"; write routes return the ",(0,n.jsx)(s.code,{children:"requestId"})," plus the read-back ",(0,n.jsx)(s.code,{children:"value"})," after the write."]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"Reading and writing the role"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["A read returns ",(0,n.jsx)(s.code,{children:"{role, injectMode, revision: null}"}),'. This role is the "default role" from ',(0,n.jsx)(s.a,{href:"/en/roles.html",children:"Roles & Teams"}),", the same one written by ",(0,n.jsx)(s.code,{children:"/role team set"})," and the Dashboard's default-role editor."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"role"}),": Markdown text, up to 32 KiB (UTF-8 bytes); an empty string ",(0,n.jsx)(s.code,{children:'""'})," clears it."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"injectMode"})," accepts ",(0,n.jsx)(s.code,{children:"every"})," (every turn, the default), ",(0,n.jsx)(s.code,{children:"once"})," (first turn only) or ",(0,n.jsx)(s.code,{children:"compact"})," (",(0,n.jsx)(s.a,{href:"/en/roles.html#per-group-switches",children:"first turn and after compaction"}),")."]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'PUT'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '/__companion/v1/role'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  requestId"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'role-20261105-001'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  role"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'You are a strict code reviewer.'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  injectMode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'every'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"});"})})]})})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"Reading and writing the runtime"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["A read returns ",(0,n.jsx)(s.code,{children:"{provider, model?, reasoning?}"}),"; unset fields are omitted."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"provider"}),": ",(0,n.jsx)(s.code,{children:"codex"})," or ",(0,n.jsx)(s.code,{children:"traecli"}),", mapped to Botmux ",(0,n.jsx)(s.code,{children:"codex"})," and ",(0,n.jsx)(s.code,{children:"traex"}),". Sending the other value switches the Bot to the other CLI."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"model"}),": optional, at most 200 characters; omitting it clears any configured model and falls back to the CLI default."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"reasoning"}),": optional reasoning level; only levels supported by that CLI and model are accepted (e.g. ",(0,n.jsx)(s.code,{children:"low"})," / ",(0,n.jsx)(s.code,{children:"medium"})," / ",(0,n.jsx)(s.code,{children:"high"})," / ",(0,n.jsx)(s.code,{children:"xhigh"}),"); omitting it clears any configured level."]}),`
`,(0,n.jsx)(s.li,{children:"Each write replaces the whole runtime config: to keep the current model or reasoning level, read first and send them back together."}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'PUT'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '/__companion/v1/runtime'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  requestId"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'runtime-20261105-001'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  provider"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'codex'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  model"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '<model-name>'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  reasoning"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'high'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"});"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"Bodies accept only the fields listed above; any extra field is rejected."}),`
`,(0,n.jsxs)(s.h3,{id:"retries-and-requestid",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#retries-and-requestid",children:"#"}),"Retries and requestId"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["You generate ",(0,n.jsx)(s.code,{children:"requestId"}),": 8–128 characters, letters, digits, ",(0,n.jsx)(s.code,{children:"_"})," and ",(0,n.jsx)(s.code,{children:"-"})," only."]}),`
`,(0,n.jsxs)(s.li,{children:["A ",(0,n.jsx)(s.strong,{children:"successful"})," write is remembered by ",(0,n.jsx)(s.code,{children:"requestId"})," for 10 minutes; resending it does not run the operation again and returns the earlier result."]}),`
`,(0,n.jsxs)(s.li,{children:["Failed or timed-out results are not remembered, so you can retry with the same ",(0,n.jsx)(s.code,{children:"requestId"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["An operation that takes longer than 10 seconds returns ",(0,n.jsx)(s.code,{children:"timeout"}),". The underlying change may still be in progress, so read the current value first before deciding to retry."]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"error-codes",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#error-codes",children:"#"}),"Error codes"]}),`


















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"HTTP status"}),(0,n.jsx)(s.th,{children:(0,n.jsx)(s.code,{children:"error"})}),(0,n.jsx)(s.th,{children:"Meaning"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"400"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"invalid_body"})}),(0,n.jsxs)(s.td,{children:["Body is not valid JSON, has extra fields, has invalid values, or lacks ",(0,n.jsx)(s.code,{children:"requestId"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"401"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"unauthorized"})}),(0,n.jsx)(s.td,{children:"Missing headers, timestamp outside 60 seconds, or bad signature"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"403"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"forbidden"})}),(0,n.jsx)(s.td,{children:"The request did not come from loopback"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"404"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"unknown_endpoint"})}),(0,n.jsx)(s.td,{children:"Path or method not in the table above (a query string counts too)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"404"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"companion_disabled"})}),(0,n.jsxs)(s.td,{children:["The Companion API was not enabled for this run, or the Dashboard's own Bot/secret check failed at startup (look for ",(0,n.jsx)(s.code,{children:"[companion] disabled"})," in the Dashboard log)"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"409"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replayed"})}),(0,n.jsx)(s.td,{children:"The nonce was already used"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"413"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"body_too_large"})}),(0,n.jsx)(s.td,{children:"Body exceeds 64 KiB"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"500"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"timeout"})," / ",(0,n.jsx)(s.code,{children:"operation_failed"})]}),(0,n.jsx)(s.td,{children:"The operation timed out or failed (for example, the bound Bot no longer meets Step 1); transient failures can be retried"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"security-boundaries",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#security-boundaries",children:"#"}),"Security boundaries"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Local only"}),": requests must come from a loopback address such as ",(0,n.jsx)(s.code,{children:"127.0.0.1"}),". If you explicitly enable the platform tunnel, requests arriving through it still have to pass signature checks; the signature is the real gate on that path."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Separate auth"}),": signatures are checked before, and independently of, normal Dashboard auth. Passing them grants no Dashboard admin identity."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Fixed scope"}),": no Bot ID, chat ID, arbitrary settings, env vars, URLs, headers, or commands are accepted. Every operation targets only the Bot bound at startup, and each one re-checks that the Bot still meets Step 1."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"No leaks"}),": role text is returned only through this signed API and never appears in Dashboard/public data; responses and errors never contain the secret, file paths, or internal IDs."]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["en%2Fcompanion-api.md"]={toc:[{id:"who-its-for",text:"Who it's for",depth:2},{id:"step-1-prepare-a-dedicated-test-bot",text:"Step 1: Prepare a dedicated test Bot",depth:2},{id:"step-2-prepare-the-secret-file",text:"Step 2: Prepare the secret file",depth:2},{id:"step-3-start",text:"Step 3: Start",depth:2},{id:"step-4-send-requests",text:"Step 4: Send requests",depth:2},{id:"signing",text:"Signing",depth:3},{id:"routes",text:"Routes",depth:3},{id:"retries-and-requestid",text:"Retries and requestId",depth:3},{id:"error-codes",text:"Error codes",depth:3},{id:"security-boundaries",text:"Security boundaries",depth:2}],title:"Local Companion API",headingTitle:"Local Companion API",frontmatter:{}},r.d(s,{},{default:l})}}]);