"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["z"],{YW(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function l(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"模型协议代理实验",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模型协议代理实验",children:"#"}),"模型协议代理（实验）"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:"⚠️ 实验性功能：接口、字段和限制以后可能调整。不影响普通飞书机器人的使用。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux model-proxy serve"})," 会在本机 ",(0,r.jsx)(s.code,{children:"127.0.0.1"})," 起一个",(0,r.jsx)(s.strong,{children:"带鉴权的 OpenAI Chat Completions 兼容入口"}),"。只会说 OpenAI 协议的工具（比如用 OpenAI SDK 写的脚本、代码评审工具），把 ",(0,r.jsx)(s.code,{children:"baseURL"})," 指过来，就能直接用 CLI（Codex、Claude Code 等）",(0,r.jsx)(s.strong,{children:"自己的登录"}),"去调模型，不需要另外申请 API key。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"你的工具（OpenAI SDK）"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   │  HTTP + Bearer token，只走 127.0.0.1"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"botmux model-proxy（本页）"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   │  本机签名 IPC"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"独立的 core-only 实例（apiOnly 机器人，有自己的原生登录）"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   │"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"CLI 原生模型调用（工具全部关闭，只做推理）"})})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"适合什么场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适合什么场景",children:"#"}),"适合什么场景"]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"我想…"}),(0,r.jsx)(s.th,{children:"用这个吗"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"让一个已有的 OpenAI 协议工具复用 CLI 的模型登录"}),(0,r.jsx)(s.td,{children:"✅ 就是为这个设计的"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"工具自己管上下文和工具调用，只缺一个「模型入口」"}),(0,r.jsxs)(s.td,{children:["✅ 工具调用会作为",(0,r.jsx)(s.strong,{children:"建议"}),"返回，由你的工具自己执行"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"让 AI 在飞书里干活、改代码"}),(0,r.jsxs)(s.td,{children:["❌ 用普通机器人即可，见",(0,r.jsx)(s.a,{href:"/quickstart.html",children:"快速开始"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"用 HTTP 驱动一个完整的 CLI 会话（能读写文件、跑命令）"}),(0,r.jsxs)(s.td,{children:["❌ 看 ",(0,r.jsx)(s.a,{href:"/api-core-only.html",children:"Core-only（apiOnly）API 控制"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"流式输出、Embeddings、图像、音频、浏览器直连"}),(0,r.jsx)(s.td,{children:"❌ 暂不支持"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"几个要点先说清："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"只监听本机回环"}),"（",(0,r.jsx)(s.code,{children:"127.0.0.1"}),"），配置里也只能写这个地址，外网访问不到。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"CLI 不会动你的文件"}),"：每次调用都关掉 CLI 的原生工具，只做推理。返回的 ",(0,r.jsx)(s.code,{children:"tool_calls"})," 只是建议，执行权在你的工具手里。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"不借用别的登录"}),"：代理只用你指定的那个专用机器人目录里的登录，不会去拿聊天机器人、全局登录或其它机器人的凭据。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"快速上手",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快速上手",children:"#"}),"快速上手"]}),`
`,(0,r.jsxs)(s.h3,{id:"第-1-步起一个专用的-core-only-实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-1-步起一个专用的-core-only-实例",children:"#"}),"第 1 步：起一个专用的 core-only 实例"]}),`
`,(0,r.jsxs)(s.p,{children:["代理本身不调模型，它把请求转给一个",(0,r.jsx)(s.strong,{children:"独立的 core-only 实例"}),"（一种不连飞书、只走本机 HTTP 的 botmux，见 ",(0,r.jsx)(s.a,{href:"/api-core-only.html",children:"Core-only"}),"）。这个实例要满足："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["是独立进程，有自己的数据目录和端口。",(0,r.jsx)(s.strong,{children:"不要复用、也不要为此重启正在跑的飞书机器人 daemon。"})]}),`
`,(0,r.jsxs)(s.li,{children:["机器人 ID 形如 ",(0,r.jsx)(s.code,{children:"local_<名字>"}),"，名字里只用字母、数字、",(0,r.jsx)(s.code,{children:"_"}),"、",(0,r.jsx)(s.code,{children:"-"}),"（代理配置不接受 ",(0,r.jsx)(s.code,{children:"."}),"）。"]}),`
`,(0,r.jsx)(s.li,{children:"用下表里已经接通的 CLI，并且在该机器人的专用目录里完成原生登录。"}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" STATE_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$HOME/model-proxy-demo"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"     # 自己选一个新目录"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_CORE_CLI"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"codex                  "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 或 claude-code / pi / opencode"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_API_ONLY_BOT"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"local_reasoner"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_CORE_CODEX_AUTH_SYNC"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"isolated   "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 仅 Codex 需要"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_CORE_STATE_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$STATE_DIR/data"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_API_PORT"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"8930"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                   # 选一个空闲端口"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --api-only"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["这个命令在前台运行，后面的步骤请另开一个终端，并在新终端里重新 ",(0,r.jsx)(s.code,{children:"export STATE_DIR=..."}),"（和上面同一个目录）。"]}),`
`,(0,r.jsxs)(s.p,{children:["登录文件放在 ",(0,r.jsx)(s.code,{children:"$STATE_DIR/bots/<机器人 ID>/<子目录>"})," 下："]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"CLI"}),(0,r.jsx)(s.th,{children:"子目录"}),(0,r.jsx)(s.th,{children:"需要的登录文件"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"codex"})," / ",(0,r.jsx)(s.code,{children:"codex-app"})]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codex"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auth.json"}),"，以及包含目标模型的 ",(0,r.jsx)(s.code,{children:"models_cache.json"}),"；必须设置 ",(0,r.jsx)(s.code,{children:"BOTMUX_CORE_CODEX_AUTH_SYNC=isolated"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claude-code"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claude"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:".credentials.json"}),"（只存在系统钥匙串里的登录不行）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pi"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pi"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auth.json"}),"（API key 或 OAuth，不支持可执行 helper）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auth.json"}),"（仅 API / OAuth 记录）"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["以 Codex 为例，可以用 ",(0,r.jsx)(s.code,{children:'CODEX_HOME="$STATE_DIR/bots/local_reasoner/codex" codex login'})," 登录这个目录。"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["这个实例必须保持「干净」：不要开沙盒、不要设 ",(0,r.jsx)(s.code,{children:"--backend"}),"、不要给它配额外的环境变量、启动命令或 wrapper。带了这些配置时，代理启动会直接报 ",(0,r.jsx)(s.code,{children:"inference_profile_unsupported"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"第-2-步写代理配置文件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-2-步写代理配置文件",children:"#"}),"第 2 步：写代理配置文件"]}),`
`,(0,r.jsxs)(s.p,{children:["把下面的内容存成一个文件，比如 ",(0,r.jsx)(s.code,{children:"$STATE_DIR/model-proxy.json"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "port"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 8788"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "models"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "review-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "bot"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "local_reasoner"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<原生模型名>"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "deadlineMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 120000"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "clients"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "review-client"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "tokenEnv"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "BOTMUX_MODEL_PROXY_TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "models"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"review-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"保存后把权限收紧到只有自己能读写，否则代理拒绝启动："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" PROXY_CONFIG"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$STATE_DIR/model-proxy.json"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 600"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$PROXY_CONFIG"'})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["文件必须是",(0,r.jsxs)(s.strong,{children:["属于当前用户的普通文件，权限正好是 ",(0,r.jsx)(s.code,{children:"0600"})]}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"它所在的目录（以及上层目录）不能被其他用户写。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"第-3-步生成-token-并启动代理",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-3-步生成-token-并启动代理",children:"#"}),"第 3 步：生成 token 并启动代理"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# token 至少 32 个字符、不含空白；通过安全渠道交给要接入的工具"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_MODEL_PROXY_TOKEN"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$('}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" rand"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -hex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 32"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:')"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 指向第 1 步那个实例的数据目录，代理靠它找到实例"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" SESSION_DATA_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$STATE_DIR/data"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" model-proxy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --config"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$PROXY_CONFIG"'})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"启动成功会打印一行 JSON："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"listening"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"http://127.0.0.1:8788/v1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"protocol"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"chat-completions-v1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["代理在前台运行，",(0,r.jsx)(s.code,{children:"Ctrl+C"}),"（SIGINT）或 SIGTERM 退出，退出时会取消还在跑的调用。"]}),`
`,(0,r.jsxs)(s.h3,{id:"第-4-步在工具里接入",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-4-步在工具里接入",children:"#"}),"第 4 步：在工具里接入"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"javascript",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" OpenAI "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'openai'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" client"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" new"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" OpenAI"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"({"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  baseURL"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'http://127.0.0.1:8788/v1'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  apiKey"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" process"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"env"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"BOTMUX_MODEL_PROXY_TOKEN"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  maxRetries"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" // 要不要重试由你决定；需要去重就带 Idempotency-Key"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"});"})}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" result"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" client"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"chat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"completions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".create"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"({"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  model"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'review-model'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" // 写配置里的别名，不是原生模型名"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  messages"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ role"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'user'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" content"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '用一句话解释二分查找。'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"});"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"console"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".log"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"result"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".choices["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".content);"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"想先确认连通，可以列一下这个 token 能用的模型："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" http://127.0.0.1:8788/v1/models"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer $BOTMUX_MODEL_PROXY_TOKEN"'})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"配置文件详解",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置文件详解",children:"#"}),"配置文件详解"]}),`
`,(0,r.jsxs)(s.h3,{id:"顶层字段",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#顶层字段",children:"#"}),"顶层字段"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"必填"}),(0,r.jsx)(s.th,{children:"说明"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"host"})}),(0,r.jsx)(s.td,{children:"否"}),(0,r.jsxs)(s.td,{children:["只能是 ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),"（默认值）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"port"})}),(0,r.jsx)(s.td,{children:"否"}),(0,r.jsxs)(s.td,{children:["监听端口，默认 ",(0,r.jsx)(s.code,{children:"8788"}),"；写 ",(0,r.jsx)(s.code,{children:"0"})," 让系统随机分配"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"models"})}),(0,r.jsx)(s.td,{children:"是"}),(0,r.jsxs)(s.td,{children:["模型",(0,r.jsx)(s.strong,{children:"别名"}),"表，至少一项"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"clients"})}),(0,r.jsx)(s.td,{children:"是"}),(0,r.jsx)(s.td,{children:"允许接入的客户端，1–100 个"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"配置里出现未知字段会直接报错，不会被忽略。"}),`
`,(0,r.jsxs)(s.h3,{id:"models模型别名",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#models模型别名",children:"#"}),(0,r.jsx)(s.code,{children:"models"}),"：模型别名"]}),`
`,(0,r.jsxs)(s.p,{children:["客户端只看到别名（例如 ",(0,r.jsx)(s.code,{children:"review-model"}),"），看不到背后是哪个机器人、哪个原生模型。"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"必填"}),(0,r.jsx)(s.th,{children:"说明"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bot"})}),(0,r.jsx)(s.td,{children:"是"}),(0,r.jsxs)(s.td,{children:["第 1 步那个专用实例的机器人 ID，例如 ",(0,r.jsx)(s.code,{children:"local_reasoner"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"model"})}),(0,r.jsx)(s.td,{children:"是"}),(0,r.jsx)(s.td,{children:"原生模型名，由 CLI 自己识别"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasoningEffort"})}),(0,r.jsx)(s.td,{children:"否"}),(0,r.jsxs)(s.td,{children:["思考强度：",(0,r.jsx)(s.code,{children:"none"})," / ",(0,r.jsx)(s.code,{children:"minimal"})," / ",(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"medium"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"xhigh"})," / ",(0,r.jsx)(s.code,{children:"max"})," / ",(0,r.jsx)(s.code,{children:"ultra"}),"，最终受 CLI 能力约束"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"deadlineMs"})}),(0,r.jsx)(s.td,{children:"否"}),(0,r.jsxs)(s.td,{children:["单次调用的时限，100–300000 毫秒，默认 ",(0,r.jsx)(s.code,{children:"120000"}),"；超时返回 504"]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"clients客户端与-token",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#clients客户端与-token",children:"#"}),(0,r.jsx)(s.code,{children:"clients"}),"：客户端与 token"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"说明"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"id"})}),(0,r.jsxs)(s.td,{children:["客户端名字（字母、数字、",(0,r.jsx)(s.code,{children:"_"}),"、",(0,r.jsx)(s.code,{children:"-"}),"），不能重复"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tokenEnv"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"存 token 的环境变量名"}),"（大写字母开头，如 ",(0,r.jsx)(s.code,{children:"BOTMUX_MODEL_PROXY_TOKEN"}),"）。token 本身不写进配置文件"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"models"})}),(0,r.jsxs)(s.td,{children:["这个客户端能用的别名列表，必须都在 ",(0,r.jsx)(s.code,{children:"models"})," 里"]})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"token 至少 32 个字符、不含空白；不同客户端的 token 不能相同。"}),`
`,(0,r.jsxs)(s.li,{children:["这个 token 和 CLI 的订阅凭据",(0,r.jsx)(s.strong,{children:"没有关系"}),"，它只决定「能用哪些别名」。"]}),`
`,(0,r.jsx)(s.li,{children:"换 token 要重启代理。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的接口和字段",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的接口和字段",children:"#"}),"支持的接口和字段"]}),`
`,(0,r.jsxs)(s.p,{children:["只有两个接口，都要带 ",(0,r.jsx)(s.code,{children:"Authorization: Bearer <token>"}),"："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /v1/models"}),"：列出当前 token 能用的别名。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"POST /v1/chat/completions"}),"：",(0,r.jsx)(s.strong,{children:"非流式"}),"对话补全，",(0,r.jsx)(s.code,{children:"Content-Type"})," 必须是 ",(0,r.jsx)(s.code,{children:"application/json"}),"。"]}),`
`]}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"支持情况"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"model"})}),(0,r.jsx)(s.td,{children:"必填，写别名，且必须在该客户端的授权列表里"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"messages"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"system"})," / ",(0,r.jsx)(s.code,{children:"developer"})," / ",(0,r.jsx)(s.code,{children:"user"})," / ",(0,r.jsx)(s.code,{children:"assistant"})," / ",(0,r.jsx)(s.code,{children:"tool"})," 五种角色，内容是字符串或只含 ",(0,r.jsx)(s.code,{children:"text"})," 的数组；最多 2000 条"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tools"})}),(0,r.jsxs)(s.td,{children:["只支持 ",(0,r.jsx)(s.code,{children:"function"})," 类型，最多 128 个；参数 schema 必须是 object"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tool_choice"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"auto"})," / ",(0,r.jsx)(s.code,{children:"none"})," / ",(0,r.jsx)(s.code,{children:"required"})," / 指定某个函数"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"parallel_tool_calls"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"false"})," 时最多返回一个调用建议"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"response_format"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"text"}),"、",(0,r.jsx)(s.code,{children:"json_object"}),"、",(0,r.jsx)(s.code,{children:"json_schema"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"stream"})," / ",(0,r.jsx)(s.code,{children:"n"})]}),(0,r.jsxs)(s.td,{children:["只能省略，或 ",(0,r.jsx)(s.code,{children:"stream: false"}),"、",(0,r.jsx)(s.code,{children:"n: 1"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"max_completion_tokens"})}),(0,r.jsxs)(s.td,{children:["省略或 ",(0,r.jsx)(s.code,{children:"null"})," 表示不指定上限；1–128000 的整数",(0,r.jsx)(s.strong,{children:"只有 Claude Code 支持"}),"，其它 CLI 返回 400 ",(0,r.jsx)(s.code,{children:"max_completion_tokens_unsupported"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"其它字段"}),(0,r.jsxs)(s.td,{children:["一律 400 ",(0,r.jsx)(s.code,{children:"unsupported_or_invalid_parameter"}),"，包括 ",(0,r.jsx)(s.code,{children:"temperature"}),"、",(0,r.jsx)(s.code,{children:"top_p"}),"、",(0,r.jsx)(s.code,{children:"max_tokens"}),"、",(0,r.jsx)(s.code,{children:"seed"}),"、",(0,r.jsx)(s.code,{children:"stop"}),"、",(0,r.jsx)(s.code,{children:"logprobs"})," 等，",(0,r.jsx)(s.strong,{children:"不会悄悄忽略"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["工具参数和 ",(0,r.jsx)(s.code,{children:"json_schema"})," 支持的 JSON Schema 关键字：",(0,r.jsx)(s.code,{children:"type"}),"、",(0,r.jsx)(s.code,{children:"properties"}),"、",(0,r.jsx)(s.code,{children:"required"}),"、布尔型 ",(0,r.jsx)(s.code,{children:"additionalProperties"}),"、",(0,r.jsx)(s.code,{children:"items"}),"、",(0,r.jsx)(s.code,{children:"enum"}),"、",(0,r.jsx)(s.code,{children:"description"}),"、",(0,r.jsx)(s.code,{children:"title"}),"、数值上下界、字符串长度、数组长度。",(0,r.jsx)(s.code,{children:"$ref"}),"、",(0,r.jsx)(s.code,{children:"anyOf"}),"/",(0,r.jsx)(s.code,{children:"oneOf"})," 这类组合、正则等不支持，会直接报错。"]}),`
`,(0,r.jsxs)(s.h3,{id:"多轮工具调用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多轮工具调用",children:"#"}),"多轮工具调用"]}),`
`,(0,r.jsxs)(s.p,{children:["和 OpenAI 的用法一样：模型返回 ",(0,r.jsx)(s.code,{children:"tool_calls"})," → 你的工具执行 → 把结果作为 ",(0,r.jsx)(s.code,{children:"tool"})," 消息（带 ",(0,r.jsx)(s.code,{children:"tool_call_id"}),"）放回下一次请求。代理会检查历史是否完整："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"tool_call_id"})," 不能重复，每个调用都要有对应的结果。"]}),`
`,(0,r.jsx)(s.li,{children:"结果没回齐之前，不能插入别的消息。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["模型的回答也会被校验：调用了不存在的函数、参数不符合 schema、违反 ",(0,r.jsx)(s.code,{children:"tool_choice"}),"，或要求 JSON 却返回了非法 JSON，都返回 502，而不是把坏结果当成功交给你。"]}),`
`,(0,r.jsxs)(s.h3,{id:"返回内容",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#返回内容",children:"#"}),"返回内容"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["成功时 ",(0,r.jsx)(s.code,{children:"finish_reason"})," 是 ",(0,r.jsx)(s.code,{children:"stop"})," 或 ",(0,r.jsx)(s.code,{children:"tool_calls"}),"。不会返回 ",(0,r.jsx)(s.code,{children:"length"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"工具调用 ID 是稳定生成的，同一个幂等请求重放时 ID 不变。"}),`
`,(0,r.jsxs)(s.li,{children:["标准的 ",(0,r.jsx)(s.code,{children:"usage"})," 字段固定是 ",(0,r.jsx)(s.code,{children:"null"}),"。真实用量放在 ",(0,r.jsx)(s.code,{children:"botmux.native_invocation_usage"})," 里，它是",(0,r.jsx)(s.strong,{children:"整次 CLI 调用"}),"的汇总（可能包含内部重试），不能当成单次 API 账单。有些工具会把 ",(0,r.jsx)(s.code,{children:"null"})," 显示成 0，这不代表没有消耗。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"幂等与超时",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#幂等与超时",children:"#"}),"幂等与超时"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["带 ",(0,r.jsx)(s.code,{children:"Idempotency-Key"})," 请求头（字母数字和 ",(0,r.jsx)(s.code,{children:"_.:-"}),"，最长 128）时，同一客户端、同一别名下相同的 key + 相同的请求会直接重放结果，不会再调一次 CLI；key 相同但请求不同返回 409。"]}),`
`,(0,r.jsx)(s.li,{children:"不带 key 的两次请求是两次独立调用。"}),`
`,(0,r.jsx)(s.li,{children:"客户端断开连接会取消调用；同一个代理进程里，多个等待同一结果的连接只断一个不会影响其它的。"}),`
`,(0,r.jsx)(s.li,{children:"建议每个推理机器人只跑一个代理进程。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"常见错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见错误",children:"#"}),"常见错误"]}),`
`,(0,r.jsxs)(s.p,{children:["错误格式统一为 ",(0,r.jsx)(s.code,{children:'{"error":{"message":"<错误码>","type":"...","param":...,"code":"<错误码>"}}'}),"，不会带出 CLI 的报错输出、凭据或本机路径。"]}),`





















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"状态码"}),(0,r.jsx)(s.th,{children:"常见原因"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"400"}),(0,r.jsxs)(s.td,{children:["字段不支持或格式不对（看 ",(0,r.jsx)(s.code,{children:"param"})," 指向哪个字段）、工具历史不完整"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"401"}),(0,r.jsxs)(s.td,{children:["token 不对或没带 ",(0,r.jsx)(s.code,{children:"Authorization"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"403"}),(0,r.jsxs)(s.td,{children:["别名不在这个 token 的授权里；或请求带了 ",(0,r.jsx)(s.code,{children:"Origin"})," 头（不支持浏览器直连）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"404"}),(0,r.jsx)(s.td,{children:"访问了不支持的接口"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"409"}),(0,r.jsx)(s.td,{children:"幂等 key 冲突，或该调用已被取消"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"413"}),(0,r.jsx)(s.td,{children:"请求体超过 1 MB，或拼出的提示词太长"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"415"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"Content-Type"})," 不是 ",(0,r.jsx)(s.code,{children:"application/json"}),"，或带了压缩编码"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"429"}),(0,r.jsx)(s.td,{children:"推理实例容量已满"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"502"}),(0,r.jsxs)(s.td,{children:["推理失败或模型输出没通过校验，例如 ",(0,r.jsx)(s.code,{children:"native_auth_missing"}),"（专用目录没登录）、",(0,r.jsx)(s.code,{children:"native_model_not_found"}),"（模型名不对）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"503"}),(0,r.jsxs)(s.td,{children:["找不到专用实例（",(0,r.jsx)(s.code,{children:"inference_profile_offline"}),"）、实例配置不符合要求（",(0,r.jsx)(s.code,{children:"inference_profile_unsupported"}),"）、通信失败"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"504"}),(0,r.jsxs)(s.td,{children:["超过 ",(0,r.jsx)(s.code,{children:"deadlineMs"})]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"常见问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["启动时报 ",(0,r.jsx)(s.code,{children:"model_proxy_config_missing"})," 或权限相关错误？"]}),`
检查 `,(0,r.jsx)(s.code,{children:"--config"})," 路径是否存在、文件是否 ",(0,r.jsx)(s.code,{children:"chmod 600"}),"、所在目录有没有被其他用户可写。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["启动时报 ",(0,r.jsx)(s.code,{children:"model_proxy_token_requires_32_nonwhitespace_characters"}),"？"]}),`
`,(0,r.jsx)(s.code,{children:"tokenEnv"})," 指向的环境变量没设置，或者 token 太短、有空格。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["报 ",(0,r.jsx)(s.code,{children:"inference_profile_offline"}),"？"]}),`
代理没找到专用实例。确认实例正在运行，并且启动代理时 `,(0,r.jsx)(s.code,{children:"SESSION_DATA_DIR"})," 指向实例的数据目录（第 1 步的 ",(0,r.jsx)(s.code,{children:"$STATE_DIR/data"}),"）。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"和直接调模型 API 效果完全一样吗？"}),`
不完全一样。对话角色和工具定义会先被整理成文本交给 CLI，再从结构化输出里还原成响应。角色顺序和工具关联会保留，但这不是原生的逐字透传，CLI 内部的提示词和重试也会影响结果。`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"输出上限能当费用上限用吗？"}),`
不能。`,(0,r.jsx)(s.code,{children:"max_completion_tokens"})," 只作用于 Claude 的生成请求，CLI 内部的封装和重试也会消耗 token。"]}),`
`,(0,r.jsxs)(s.h2,{id:"相关文档",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关文档",children:"#"}),"相关文档"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/api-core-only.html",children:"Core-only（apiOnly）API 控制"}),"：专用实例怎么启动、数据目录和安全边界"]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/cli-commands.html",children:"CLI 命令速查"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/adapters.html",children:"支持的 CLI"})}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Fmodel-proxy.md"]={toc:[{id:"适合什么场景",text:"适合什么场景",depth:2},{id:"快速上手",text:"快速上手",depth:2},{id:"第-1-步起一个专用的-core-only-实例",text:"第 1 步：起一个专用的 core-only 实例",depth:3},{id:"第-2-步写代理配置文件",text:"第 2 步：写代理配置文件",depth:3},{id:"第-3-步生成-token-并启动代理",text:"第 3 步：生成 token 并启动代理",depth:3},{id:"第-4-步在工具里接入",text:"第 4 步：在工具里接入",depth:3},{id:"配置文件详解",text:"配置文件详解",depth:2},{id:"顶层字段",text:"顶层字段",depth:3},{id:"models模型别名",text:"`models`：模型别名",depth:3},{id:"clients客户端与-token",text:"`clients`：客户端与 token",depth:3},{id:"支持的接口和字段",text:"支持的接口和字段",depth:2},{id:"多轮工具调用",text:"多轮工具调用",depth:3},{id:"返回内容",text:"返回内容",depth:3},{id:"幂等与超时",text:"幂等与超时",depth:2},{id:"常见错误",text:"常见错误",depth:2},{id:"常见问题",text:"常见问题",depth:2},{id:"相关文档",text:"相关文档",depth:2}],title:"模型协议代理（实验）",headingTitle:"模型协议代理（实验）",frontmatter:{}},n.d(s,{},{default:c})}}]);