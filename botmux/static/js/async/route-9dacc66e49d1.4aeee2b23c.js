"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["6x"],{n(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function o(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"model-proxy-experimental",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#model-proxy-experimental",children:"#"}),"Model Proxy (Experimental)"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:"⚠️ Experimental: endpoints, fields and limits may change. It does not affect regular Feishu bots."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux model-proxy serve"})," starts an ",(0,r.jsx)(s.strong,{children:"authenticated, OpenAI Chat Completions–compatible endpoint"})," on ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),". Tools that only speak the OpenAI protocol (scripts built on the OpenAI SDK, code-review tools, and so on) can point their ",(0,r.jsx)(s.code,{children:"baseURL"})," here and call models through a CLI's ",(0,r.jsx)(s.strong,{children:"own login"})," (Codex, Claude Code, …) — no separate API key needed."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"Your tool (OpenAI SDK)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   │  HTTP + Bearer token, 127.0.0.1 only"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"botmux model-proxy (this page)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   │  local signed IPC"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"Dedicated core-only instance (apiOnly bot with its own native login)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   │"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"Native CLI model call (all tools disabled, inference only)"})})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"when-to-use-it",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-to-use-it",children:"#"}),"When to use it"]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"I want to…"}),(0,r.jsx)(s.th,{children:"Use this?"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Let an existing OpenAI-protocol tool reuse a CLI's model login"}),(0,r.jsx)(s.td,{children:"✅ That's what it's for"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:'My tool manages context and tool calls itself and only needs a "model endpoint"'}),(0,r.jsxs)(s.td,{children:["✅ Tool calls come back as ",(0,r.jsx)(s.strong,{children:"proposals"}),"; your tool executes them"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Have AI work and edit code in Feishu"}),(0,r.jsxs)(s.td,{children:["❌ Use a regular bot, see ",(0,r.jsx)(s.a,{href:"/en/quickstart.html",children:"Quick Start"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Drive a full CLI session over HTTP (read/write files, run commands)"}),(0,r.jsxs)(s.td,{children:["❌ See ",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only (apiOnly) API control"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Streaming, embeddings, images, audio, direct browser access"}),(0,r.jsx)(s.td,{children:"❌ Not supported yet"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Key points up front:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Loopback only"})," (",(0,r.jsx)(s.code,{children:"127.0.0.1"}),"). The config only accepts this address, so it is not reachable from the network."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"The CLI never touches your files"}),": native CLI tools are disabled on every call; it only does inference. Returned ",(0,r.jsx)(s.code,{children:"tool_calls"})," are proposals — execution stays with your tool."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No borrowed logins"}),": the proxy only uses the login in the dedicated bot directory you specify. It never picks up chat bots', the global, or other bots' credentials."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"quick-start",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quick-start",children:"#"}),"Quick start"]}),`
`,(0,r.jsxs)(s.h3,{id:"step-1-start-a-dedicated-core-only-instance",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-1-start-a-dedicated-core-only-instance",children:"#"}),"Step 1: Start a dedicated core-only instance"]}),`
`,(0,r.jsxs)(s.p,{children:["The proxy doesn't call models itself. It forwards requests to a ",(0,r.jsx)(s.strong,{children:"separate core-only instance"})," (a botmux that doesn't connect to Feishu and only serves local HTTP, see ",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only"}),"). That instance must:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Be its own process with its own data directory and port. ",(0,r.jsx)(s.strong,{children:"Do not reuse — or restart for this — a running Feishu bot daemon."})]}),`
`,(0,r.jsxs)(s.li,{children:["Have a bot ID of the form ",(0,r.jsx)(s.code,{children:"local_<name>"}),", using only letters, digits, ",(0,r.jsx)(s.code,{children:"_"})," and ",(0,r.jsx)(s.code,{children:"-"})," in the name (the proxy config rejects ",(0,r.jsx)(s.code,{children:"."}),")."]}),`
`,(0,r.jsx)(s.li,{children:"Use one of the supported CLIs below, with a native login completed in that bot's dedicated directory."}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" STATE_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$HOME/model-proxy-demo"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"     # pick a fresh directory"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_CORE_CLI"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"codex                  "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# or claude-code / pi / opencode"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_API_ONLY_BOT"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"local_reasoner"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_CORE_CODEX_AUTH_SYNC"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"isolated   "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Codex only"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_CORE_STATE_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$STATE_DIR/data"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_API_PORT"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"8930"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                   # pick a free port"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --api-only"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["This command runs in the foreground. Use another terminal for the next steps, and ",(0,r.jsx)(s.code,{children:"export STATE_DIR=..."})," again there (same directory as above)."]}),`
`,(0,r.jsxs)(s.p,{children:["Login files live under ",(0,r.jsx)(s.code,{children:"$STATE_DIR/bots/<bot ID>/<subdir>"}),":"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"CLI"}),(0,r.jsx)(s.th,{children:"Subdir"}),(0,r.jsx)(s.th,{children:"Login files needed"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"codex"})," / ",(0,r.jsx)(s.code,{children:"codex-app"})]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codex"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auth.json"}),", plus a ",(0,r.jsx)(s.code,{children:"models_cache.json"})," that contains the target model; ",(0,r.jsx)(s.code,{children:"BOTMUX_CORE_CODEX_AUTH_SYNC=isolated"})," is required"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claude-code"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claude"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:".credentials.json"})," (a login that only lives in the system keychain won't work)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pi"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pi"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auth.json"})," (API key or OAuth; executable helpers not supported)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auth.json"})," (API / OAuth records only)"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["For Codex, for example, log that directory in with ",(0,r.jsx)(s.code,{children:'CODEX_HOME="$STATE_DIR/bots/local_reasoner/codex" codex login'}),"."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:['Keep this instance "plain": no sandbox, no ',(0,r.jsx)(s.code,{children:"--backend"}),", no extra env vars, startup commands or wrapper. With any of these, the proxy refuses to start with ",(0,r.jsx)(s.code,{children:"inference_profile_unsupported"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"step-2-write-the-proxy-config-file",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-2-write-the-proxy-config-file",children:"#"}),"Step 2: Write the proxy config file"]}),`
`,(0,r.jsxs)(s.p,{children:["Save the following to a file, e.g. ",(0,r.jsx)(s.code,{children:"$STATE_DIR/model-proxy.json"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "port"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 8788"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "models"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "review-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "bot"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "local_reasoner"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<native-model-id>"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "deadlineMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 120000"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "clients"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "review-client"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "tokenEnv"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "BOTMUX_MODEL_PROXY_TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "models"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"review-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Lock it down so only you can read and write it, otherwise the proxy won't start:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" PROXY_CONFIG"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$STATE_DIR/model-proxy.json"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 600"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$PROXY_CONFIG"'})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["It must be a ",(0,r.jsxs)(s.strong,{children:["regular file owned by the current user with mode exactly ",(0,r.jsx)(s.code,{children:"0600"})]}),"."]}),`
`,(0,r.jsx)(s.li,{children:"Its directory (and the directories above it) must not be writable by other users."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"step-3-create-a-token-and-start-the-proxy",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-3-create-a-token-and-start-the-proxy",children:"#"}),"Step 3: Create a token and start the proxy"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# At least 32 characters, no whitespace; hand it to the tool over a secure channel"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_MODEL_PROXY_TOKEN"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$('}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" rand"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -hex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 32"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:')"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Point at the data directory of the Step 1 instance so the proxy can find it"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" SESSION_DATA_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$STATE_DIR/data"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" model-proxy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --config"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$PROXY_CONFIG"'})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"On success it prints one line of JSON:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"listening"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"http://127.0.0.1:8788/v1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"protocol"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"chat-completions-v1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["The proxy runs in the foreground. ",(0,r.jsx)(s.code,{children:"Ctrl+C"})," (SIGINT) or SIGTERM stops it and cancels calls still in flight."]}),`
`,(0,r.jsxs)(s.h3,{id:"step-4-connect-your-tool",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-4-connect-your-tool",children:"#"}),"Step 4: Connect your tool"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"javascript",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" OpenAI "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'openai'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" client"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" new"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" OpenAI"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"({"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  baseURL"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'http://127.0.0.1:8788/v1'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  apiKey"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" process"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"env"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"BOTMUX_MODEL_PROXY_TOKEN"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  maxRetries"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" // retries are your call; send an Idempotency-Key if you need dedup"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"});"})}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" result"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" client"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"chat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"completions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".create"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"({"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  model"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'review-model'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" // the alias from the config, not the native model name"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  messages"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ role"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'user'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" content"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Explain binary search in one sentence.'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"});"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"console"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".log"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"result"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".choices["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".content);"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"To check connectivity first, list the models this token can use:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" http://127.0.0.1:8788/v1/models"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer $BOTMUX_MODEL_PROXY_TOKEN"'})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"config-file-reference",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#config-file-reference",children:"#"}),"Config file reference"]}),`
`,(0,r.jsxs)(s.h3,{id:"top-level-fields",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#top-level-fields",children:"#"}),"Top-level fields"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Required"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"host"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:["Must be ",(0,r.jsx)(s.code,{children:"127.0.0.1"})," (the default)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"port"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:["Listening port, default ",(0,r.jsx)(s.code,{children:"8788"}),"; ",(0,r.jsx)(s.code,{children:"0"})," lets the OS pick one"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"models"})}),(0,r.jsx)(s.td,{children:"Yes"}),(0,r.jsxs)(s.td,{children:["Model ",(0,r.jsx)(s.strong,{children:"alias"})," table, at least one entry"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"clients"})}),(0,r.jsx)(s.td,{children:"Yes"}),(0,r.jsx)(s.td,{children:"Clients allowed to connect, 1–100"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Unknown fields in the config are rejected, not ignored."}),`
`,(0,r.jsxs)(s.h3,{id:"models-model-aliases",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#models-model-aliases",children:"#"}),(0,r.jsx)(s.code,{children:"models"}),": model aliases"]}),`
`,(0,r.jsxs)(s.p,{children:["Clients only see the alias (e.g. ",(0,r.jsx)(s.code,{children:"review-model"}),"), never which bot or native model is behind it."]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Required"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bot"})}),(0,r.jsx)(s.td,{children:"Yes"}),(0,r.jsxs)(s.td,{children:["Bot ID of the Step 1 dedicated instance, e.g. ",(0,r.jsx)(s.code,{children:"local_reasoner"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"model"})}),(0,r.jsx)(s.td,{children:"Yes"}),(0,r.jsx)(s.td,{children:"Native model name, as understood by the CLI"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasoningEffort"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:["Reasoning effort: ",(0,r.jsx)(s.code,{children:"none"})," / ",(0,r.jsx)(s.code,{children:"minimal"})," / ",(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"medium"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"xhigh"})," / ",(0,r.jsx)(s.code,{children:"max"})," / ",(0,r.jsx)(s.code,{children:"ultra"}),"; ultimately bounded by what the CLI supports"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"deadlineMs"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:["Per-call time limit, 100–300000 ms, default ",(0,r.jsx)(s.code,{children:"120000"}),"; returns 504 on timeout"]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"clients-clients-and-tokens",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#clients-clients-and-tokens",children:"#"}),(0,r.jsx)(s.code,{children:"clients"}),": clients and tokens"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"id"})}),(0,r.jsxs)(s.td,{children:["Client name (letters, digits, ",(0,r.jsx)(s.code,{children:"_"}),", ",(0,r.jsx)(s.code,{children:"-"}),"), must be unique"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tokenEnv"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Name of the env var holding the token"})," (starts with an uppercase letter, e.g. ",(0,r.jsx)(s.code,{children:"BOTMUX_MODEL_PROXY_TOKEN"}),"). The token itself never goes in the config file"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"models"})}),(0,r.jsxs)(s.td,{children:["Aliases this client may use; all must exist in ",(0,r.jsx)(s.code,{children:"models"})]})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Tokens must be at least 32 characters with no whitespace; different clients can't share a token."}),`
`,(0,r.jsxs)(s.li,{children:["The token is ",(0,r.jsx)(s.strong,{children:"unrelated"})," to the CLI's subscription credentials — it only decides which aliases are allowed."]}),`
`,(0,r.jsx)(s.li,{children:"Changing a token requires restarting the proxy."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"supported-endpoints-and-fields",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supported-endpoints-and-fields",children:"#"}),"Supported endpoints and fields"]}),`
`,(0,r.jsxs)(s.p,{children:["There are only two endpoints, both requiring ",(0,r.jsx)(s.code,{children:"Authorization: Bearer <token>"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /v1/models"}),": lists the aliases this token may use."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"POST /v1/chat/completions"}),": ",(0,r.jsx)(s.strong,{children:"non-streaming"})," chat completion; ",(0,r.jsx)(s.code,{children:"Content-Type"})," must be ",(0,r.jsx)(s.code,{children:"application/json"}),"."]}),`
`]}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Support"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"model"})}),(0,r.jsx)(s.td,{children:"Required; an alias that is in this client's allow list"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"messages"})}),(0,r.jsxs)(s.td,{children:["Five roles: ",(0,r.jsx)(s.code,{children:"system"})," / ",(0,r.jsx)(s.code,{children:"developer"})," / ",(0,r.jsx)(s.code,{children:"user"})," / ",(0,r.jsx)(s.code,{children:"assistant"})," / ",(0,r.jsx)(s.code,{children:"tool"}),"; content is a string or an array of ",(0,r.jsx)(s.code,{children:"text"})," parts only; up to 2000 messages"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tools"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"function"})," type only, up to 128; parameter schema must be an object"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tool_choice"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auto"})," / ",(0,r.jsx)(s.code,{children:"none"})," / ",(0,r.jsx)(s.code,{children:"required"})," / a specific function"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"parallel_tool_calls"})}),(0,r.jsxs)(s.td,{children:["When ",(0,r.jsx)(s.code,{children:"false"}),", at most one call proposal is returned"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"response_format"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"text"}),", ",(0,r.jsx)(s.code,{children:"json_object"}),", ",(0,r.jsx)(s.code,{children:"json_schema"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"stream"})," / ",(0,r.jsx)(s.code,{children:"n"})]}),(0,r.jsxs)(s.td,{children:["Omit them, or use ",(0,r.jsx)(s.code,{children:"stream: false"}),", ",(0,r.jsx)(s.code,{children:"n: 1"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"max_completion_tokens"})}),(0,r.jsxs)(s.td,{children:["Omitted or ",(0,r.jsx)(s.code,{children:"null"})," means no limit specified; an integer 1–128000 is ",(0,r.jsx)(s.strong,{children:"only supported by Claude Code"})," — other CLIs return 400 ",(0,r.jsx)(s.code,{children:"max_completion_tokens_unsupported"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Anything else"}),(0,r.jsxs)(s.td,{children:["Always 400 ",(0,r.jsx)(s.code,{children:"unsupported_or_invalid_parameter"}),", including ",(0,r.jsx)(s.code,{children:"temperature"}),", ",(0,r.jsx)(s.code,{children:"top_p"}),", ",(0,r.jsx)(s.code,{children:"max_tokens"}),", ",(0,r.jsx)(s.code,{children:"seed"}),", ",(0,r.jsx)(s.code,{children:"stop"}),", ",(0,r.jsx)(s.code,{children:"logprobs"}),", etc. — ",(0,r.jsx)(s.strong,{children:"never silently ignored"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Supported JSON Schema keywords for tool parameters and ",(0,r.jsx)(s.code,{children:"json_schema"}),": ",(0,r.jsx)(s.code,{children:"type"}),", ",(0,r.jsx)(s.code,{children:"properties"}),", ",(0,r.jsx)(s.code,{children:"required"}),", boolean ",(0,r.jsx)(s.code,{children:"additionalProperties"}),", ",(0,r.jsx)(s.code,{children:"items"}),", ",(0,r.jsx)(s.code,{children:"enum"}),", ",(0,r.jsx)(s.code,{children:"description"}),", ",(0,r.jsx)(s.code,{children:"title"}),", numeric bounds, string length, array length. ",(0,r.jsx)(s.code,{children:"$ref"}),", combinators like ",(0,r.jsx)(s.code,{children:"anyOf"}),"/",(0,r.jsx)(s.code,{children:"oneOf"}),", regex patterns and the like are not supported and are rejected."]}),`
`,(0,r.jsxs)(s.h3,{id:"multi-turn-tool-calls",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#multi-turn-tool-calls",children:"#"}),"Multi-turn tool calls"]}),`
`,(0,r.jsxs)(s.p,{children:["Same as with OpenAI: the model returns ",(0,r.jsx)(s.code,{children:"tool_calls"})," → your tool executes them → send the results back as ",(0,r.jsx)(s.code,{children:"tool"})," messages (with ",(0,r.jsx)(s.code,{children:"tool_call_id"}),") in the next request. The proxy checks that history is complete:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"tool_call_id"}),"s must be unique, and every call needs a matching result."]}),`
`,(0,r.jsx)(s.li,{children:"No other message may be inserted before all results are in."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["The model's answer is validated too: calling an unknown function, arguments that don't match the schema, violating ",(0,r.jsx)(s.code,{children:"tool_choice"}),", or invalid JSON when JSON was requested all return 502 instead of handing you a bad result as success."]}),`
`,(0,r.jsxs)(s.h3,{id:"what-comes-back",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-comes-back",children:"#"}),"What comes back"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["On success ",(0,r.jsx)(s.code,{children:"finish_reason"})," is ",(0,r.jsx)(s.code,{children:"stop"})," or ",(0,r.jsx)(s.code,{children:"tool_calls"}),". ",(0,r.jsx)(s.code,{children:"length"})," is never returned."]}),`
`,(0,r.jsx)(s.li,{children:"Tool call IDs are generated deterministically, so replaying an idempotent request keeps the same IDs."}),`
`,(0,r.jsxs)(s.li,{children:["The standard ",(0,r.jsx)(s.code,{children:"usage"})," field is always ",(0,r.jsx)(s.code,{children:"null"}),". Real usage is in ",(0,r.jsx)(s.code,{children:"botmux.native_invocation_usage"}),", which totals the ",(0,r.jsx)(s.strong,{children:"whole CLI invocation"})," (possibly including internal retries) and can't be treated as a single API bill. Some tools display ",(0,r.jsx)(s.code,{children:"null"})," as 0 — that doesn't mean nothing was consumed."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"idempotency-and-timeouts",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#idempotency-and-timeouts",children:"#"}),"Idempotency and timeouts"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["With an ",(0,r.jsx)(s.code,{children:"Idempotency-Key"})," header (alphanumerics and ",(0,r.jsx)(s.code,{children:"_.:-"}),", up to 128 chars), the same key + same request from the same client and alias replays the stored result without calling the CLI again; same key with a different request returns 409."]}),`
`,(0,r.jsx)(s.li,{children:"Two requests without a key are two independent calls."}),`
`,(0,r.jsx)(s.li,{children:"A client disconnect cancels the call; within one proxy process, if several connections wait on the same result, one disconnecting doesn't affect the others."}),`
`,(0,r.jsx)(s.li,{children:"Run one proxy process per inference bot."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"common-errors",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-errors",children:"#"}),"Common errors"]}),`
`,(0,r.jsxs)(s.p,{children:["Errors always look like ",(0,r.jsx)(s.code,{children:'{"error":{"message":"<code>","type":"...","param":...,"code":"<code>"}}'})," and never include CLI error output, credentials or local paths."]}),`





















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Status"}),(0,r.jsx)(s.th,{children:"Common causes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"400"}),(0,r.jsxs)(s.td,{children:["Unsupported or malformed field (check which field ",(0,r.jsx)(s.code,{children:"param"})," points to), incomplete tool history"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"401"}),(0,r.jsxs)(s.td,{children:["Wrong token or missing ",(0,r.jsx)(s.code,{children:"Authorization"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"403"}),(0,r.jsxs)(s.td,{children:["Alias not allowed for this token; or the request carries an ",(0,r.jsx)(s.code,{children:"Origin"})," header (direct browser access isn't supported)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"404"}),(0,r.jsx)(s.td,{children:"Unsupported endpoint"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"409"}),(0,r.jsx)(s.td,{children:"Idempotency key conflict, or the call was cancelled"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"413"}),(0,r.jsx)(s.td,{children:"Request body over 1 MB, or the assembled prompt is too long"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"415"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"Content-Type"})," isn't ",(0,r.jsx)(s.code,{children:"application/json"}),", or a content encoding was used"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"429"}),(0,r.jsx)(s.td,{children:"Inference instance is at capacity"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"502"}),(0,r.jsxs)(s.td,{children:["Inference failed or the model output failed validation, e.g. ",(0,r.jsx)(s.code,{children:"native_auth_missing"})," (dedicated directory not logged in), ",(0,r.jsx)(s.code,{children:"native_model_not_found"})," (wrong model name)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"503"}),(0,r.jsxs)(s.td,{children:["Dedicated instance not found (",(0,r.jsx)(s.code,{children:"inference_profile_offline"}),"), instance config doesn't qualify (",(0,r.jsx)(s.code,{children:"inference_profile_unsupported"}),"), transport failure"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"504"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"deadlineMs"})," exceeded"]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"faq",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["Startup fails with ",(0,r.jsx)(s.code,{children:"model_proxy_config_missing"})," or a permission error?"]}),`
Check that the `,(0,r.jsx)(s.code,{children:"--config"})," path exists, the file is ",(0,r.jsx)(s.code,{children:"chmod 600"}),", and its directory isn't writable by other users."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["Startup fails with ",(0,r.jsx)(s.code,{children:"model_proxy_token_requires_32_nonwhitespace_characters"}),"?"]}),`
The env var named by `,(0,r.jsx)(s.code,{children:"tokenEnv"})," isn't set, or the token is too short or contains whitespace."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["Getting ",(0,r.jsx)(s.code,{children:"inference_profile_offline"}),"?"]}),`
The proxy can't find the dedicated instance. Make sure it's running and that `,(0,r.jsx)(s.code,{children:"SESSION_DATA_DIR"})," points at its data directory (",(0,r.jsx)(s.code,{children:"$STATE_DIR/data"})," from Step 1) when you start the proxy."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Is it exactly the same as calling the model API directly?"}),`
Not exactly. Conversation roles and tool definitions are serialized into text for the CLI, then the response is rebuilt from structured output. Role order and tool associations are preserved, but this isn't native verbatim passthrough, and the CLI's internal prompts and retries also affect results.`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Can the output limit be used as a cost cap?"}),`
No. `,(0,r.jsx)(s.code,{children:"max_completion_tokens"})," only applies to Claude's generation request; the CLI's wrapping and retries also consume tokens."]}),`
`,(0,r.jsxs)(s.h2,{id:"related",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#related",children:"#"}),"Related"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only (apiOnly) API control"}),": starting the dedicated instance, data directory and security boundaries"]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/en/cli-commands.html",children:"CLI commands"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/en/adapters.html",children:"Supported CLIs"})}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["en%2Fmodel-proxy.md"]={toc:[{id:"when-to-use-it",text:"When to use it",depth:2},{id:"quick-start",text:"Quick start",depth:2},{id:"step-1-start-a-dedicated-core-only-instance",text:"Step 1: Start a dedicated core-only instance",depth:3},{id:"step-2-write-the-proxy-config-file",text:"Step 2: Write the proxy config file",depth:3},{id:"step-3-create-a-token-and-start-the-proxy",text:"Step 3: Create a token and start the proxy",depth:3},{id:"step-4-connect-your-tool",text:"Step 4: Connect your tool",depth:3},{id:"config-file-reference",text:"Config file reference",depth:2},{id:"top-level-fields",text:"Top-level fields",depth:3},{id:"models-model-aliases",text:"`models`: model aliases",depth:3},{id:"clients-clients-and-tokens",text:"`clients`: clients and tokens",depth:3},{id:"supported-endpoints-and-fields",text:"Supported endpoints and fields",depth:2},{id:"multi-turn-tool-calls",text:"Multi-turn tool calls",depth:3},{id:"what-comes-back",text:"What comes back",depth:3},{id:"idempotency-and-timeouts",text:"Idempotency and timeouts",depth:2},{id:"common-errors",text:"Common errors",depth:2},{id:"faq",text:"FAQ",depth:2},{id:"related",text:"Related",depth:2}],title:"Model Proxy (Experimental)",headingTitle:"Model Proxy (Experimental)",frontmatter:{}},n.d(s,{},{default:l})}}]);