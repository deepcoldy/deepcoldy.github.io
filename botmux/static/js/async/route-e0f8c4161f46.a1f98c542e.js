"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["il"],{OE(s,e,n){n.N(e);var r=n.r("A"),i=n.r("R");function o(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"本地-companion-api",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地-companion-api",children:"#"}),"本地 Companion API"]}),`
`,(0,r.jsxs)(e.p,{children:["Companion API 是一个",(0,r.jsx)(e.strong,{children:"只在本机可用"}),"的小接口，让你的本地工具（比如测试脚本、桌面伴侣程序）读写",(0,r.jsx)(e.strong,{children:"某一个"}),"测试 Bot 的两样东西："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"角色"}),"：这个 Bot 的默认角色（人设），以及它的注入方式；"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"运行配置"}),"：用哪个 CLI（Codex 或 TRAE）、哪个模型、什么思考强度。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"它默认关闭，开启时只绑定启动时指定的那一个 Bot。它不复用 Dashboard 的登录 token，也不能代理 Dashboard 的其它接口。"}),`
`,(0,r.jsxs)(e.h2,{id:"适合谁用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适合谁用",children:"#"}),"适合谁用"]}),`





















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"你想做的事"}),(0,r.jsx)(e.th,{children:"是否适合"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"用脚本自动切换测试 Bot 的人设、模型，跑对比测试"}),(0,r.jsx)(e.td,{children:"适合"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"在本机做一个伴侣程序，给测试 Bot 改配置"}),(0,r.jsx)(e.td,{children:"适合"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"管理生产 Bot、多个 Bot，或让远程服务调用"}),(0,r.jsxs)(e.td,{children:["不适合，请用 ",(0,r.jsx)(e.a,{href:"/dashboard.html",children:"Dashboard"})," 或 ",(0,r.jsx)(e.a,{href:"/api-task-trigger.html",children:"任务触发 API"})]})]})]})]}),`
`,(0,r.jsxs)(e.h2,{id:"第-1-步准备一个专用测试-bot",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-1-步准备一个专用测试-bot",children:"#"}),"第 1 步：准备一个专用测试 Bot"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.code,{children:"bots.json"})," 里准备一个",(0,r.jsx)(e.strong,{children:"和生产 Bot 分开"}),"的 Bot，满足下面三条："]}),`





















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"字段"}),(0,r.jsx)(e.th,{children:"要求"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"larkAppId"})}),(0,r.jsxs)(e.td,{children:["在 ",(0,r.jsx)(e.code,{children:"bots.json"})," 里只出现一次"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"sandbox"})}),(0,r.jsxs)(e.td,{children:["写成 ",(0,r.jsx)(e.code,{children:"true"}),"（开启",(0,r.jsx)(e.a,{href:"/sandbox.html",children:"白名单沙盒"}),"）。注意要写布尔值 ",(0,r.jsx)(e.code,{children:"true"}),"，写成字符串 ",(0,r.jsx)(e.code,{children:'"oncall"'}),"、",(0,r.jsx)(e.code,{children:'"scratch"'})," 或只开 ",(0,r.jsx)(e.code,{children:"readIsolation"})," 都不行"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"cliId"})}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"codex"})," 或 ",(0,r.jsx)(e.code,{children:"traex"}),"（",(0,r.jsx)(e.code,{children:"codex-app"})," 不行）"]})]})]})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_test"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppSecret"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "…"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"第-2-步准备密钥文件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-2-步准备密钥文件",children:"#"}),"第 2 步：准备密钥文件"]}),`
`,(0,r.jsx)(e.p,{children:"密钥是一段你自己生成的随机字符串，用来给请求签名。文件要求："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["放在",(0,r.jsx)(e.strong,{children:"绝对路径"}),"上，路径里不能经过符号链接；"]}),`
`,(0,r.jsx)(e.li,{children:"本身是普通文件，不是符号链接；"}),`
`,(0,r.jsxs)(e.li,{children:["属于当前用户，权限 ",(0,r.jsx)(e.code,{children:"0600"}),"；"]}),`
`,(0,r.jsx)(e.li,{children:"内容不为空，且不超过 1 KiB（首尾空白会被去掉）；"}),`
`,(0,r.jsxs)(e.li,{children:["所在目录也要属于当前用户，且组内和其它用户不能写（所以别放在 ",(0,r.jsx)(e.code,{children:"/tmp"})," 这类公共目录）。"]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" &&"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" chmod"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 700"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rand"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -base64"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 32"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets/botmux-companion"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 600"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.secrets/botmux-companion"})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"第-3-步启动",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-3-步启动",children:"#"}),"第 3 步：启动"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --companion-secret-file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$HOME/.secrets/botmux-companion"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --companion-bot"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx_test"})]})]})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"start"})," 和 ",(0,r.jsx)(e.code,{children:"restart"})," 都接受这两个选项，而且",(0,r.jsx)(e.strong,{children:"必须一起给"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["也可以用环境变量代替：",(0,r.jsx)(e.code,{children:"BOTMUX_COMPANION_SECRET_FILE"}),"、",(0,r.jsx)(e.code,{children:"BOTMUX_COMPANION_BOT_APP_ID"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 fleet 已经在运行，",(0,r.jsx)(e.code,{children:"start"})," 会直接报错，请改用 ",(0,r.jsx)(e.code,{children:"restart"})," 让选项生效。"]}),`
`,(0,r.jsx)(e.li,{children:"校验不通过时会拒绝启动。报错是固定文案，不会带出 app id、文件路径或密钥内容："}),`
`]}),`





















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"报错"}),(0,r.jsx)(e.th,{children:"原因"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"companion configuration requires both secret-file and bot selection"})}),(0,r.jsx)(e.td,{children:"两个选项只给了一个"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"companion_secret_invalid"})}),(0,r.jsx)(e.td,{children:"密钥文件不满足第 2 步的要求"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"companion bot selection must match exactly one isolated codex/traex Bot"})}),(0,r.jsx)(e.td,{children:"Bot 不存在、重复，或不满足第 1 步的要求"})]})]})]}),`
`,(0,r.jsxs)(e.h2,{id:"第-4-步发请求",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-4-步发请求",children:"#"}),"第 4 步：发请求"]}),`
`,(0,r.jsxs)(e.p,{children:["接口挂在 Dashboard 的本机端口上（默认 ",(0,r.jsx)(e.code,{children:"7891"}),"，实际端口记在 ",(0,r.jsx)(e.code,{children:"~/.botmux/.dashboard-port"}),"），路径都以 ",(0,r.jsx)(e.code,{children:"/__companion/v1/"})," 开头。"]}),`
`,(0,r.jsxs)(e.h3,{id:"签名方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#签名方法",children:"#"}),"签名方法"]}),`
`,(0,r.jsx)(e.p,{children:"每个请求都要带三个请求头："}),`





















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"请求头"}),(0,r.jsx)(e.th,{children:"内容"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"X-Botmux-Companion-Timestamp"})}),(0,r.jsx)(e.td,{children:"当前时间，毫秒级时间戳，和服务器相差不能超过 60 秒"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"X-Botmux-Companion-Nonce"})}),(0,r.jsx)(e.td,{children:"每次都不同的随机值，用过一次就不能再用"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"X-Botmux-Companion-Signature"})}),(0,r.jsx)(e.td,{children:"用密钥对下面的内容做 HMAC-SHA256，结果用 base64url 编码"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["参与签名的内容是五行，用 ",(0,r.jsx)(e.code,{children:"\\n"})," 连接："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"时间戳"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"nonce"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"请求方法（大写，如 GET / PUT）"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"路径（如 /__companion/v1/role，不带查询参数）"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"请求体的 sha256（十六进制；没有请求体就是空字符串的 sha256）"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"一个可以直接用的 Node.js 例子："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { createHash"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" createHmac"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" randomUUID } "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'node:crypto'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { readFileSync } "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'node:fs'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" secret"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" readFileSync"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"process"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"env"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"HOME"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/.secrets/botmux-companion`"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'utf8'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".trim"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" port"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" readFileSync"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"process"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"env"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"HOME"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/.botmux/.dashboard-port`"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'utf8'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".trim"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"async"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(method"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" path"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" body) {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" raw"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" body "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" undefined"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ?"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ''"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" :"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" JSON"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".stringify"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(body);"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" timestamp"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" String"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"Date"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".now"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"());"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" nonce"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" randomUUID"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" bodyHash"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" createHash"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sha256'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".update"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(raw)"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".digest"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'hex'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" signature"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" createHmac"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sha256'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" secret)"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    .update"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"([timestamp"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" nonce"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" method"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" path"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" bodyHash]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".join"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'\\n'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"))"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    .digest"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'base64url'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" fetch"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`http://127.0.0.1:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}${"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"path"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    method"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    headers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'content-type'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'application/json'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'X-Botmux-Companion-Timestamp'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" timestamp"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'X-Botmux-Companion-Nonce'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" nonce"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'X-Botmux-Companion-Signature'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" signature"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    body"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" raw "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"||"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" undefined"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  });"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  return"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"console"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".log"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'GET'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '/__companion/v1/health'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"));"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"接口一览",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接口一览",children:"#"}),"接口一览"]}),`



































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"接口"}),(0,r.jsx)(e.th,{children:"作用"}),(0,r.jsx)(e.th,{children:"请求体"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"GET /__companion/v1/health"})}),(0,r.jsx)(e.td,{children:"查看协议版本和支持的能力"}),(0,r.jsx)(e.td,{children:"无"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"GET /__companion/v1/role"})}),(0,r.jsx)(e.td,{children:"读取默认角色"}),(0,r.jsx)(e.td,{children:"无"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"PUT /__companion/v1/role"})}),(0,r.jsx)(e.td,{children:"写入默认角色"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"{requestId, role, injectMode}"})})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"GET /__companion/v1/runtime"})}),(0,r.jsx)(e.td,{children:"读取运行配置"}),(0,r.jsx)(e.td,{children:"无"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"PUT /__companion/v1/runtime"})}),(0,r.jsx)(e.td,{children:"修改运行配置"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"{requestId, provider, model?, reasoning?}"})})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["成功时返回 ",(0,r.jsx)(e.code,{children:'{"ok": true, ...}'}),"。",(0,r.jsx)(e.code,{children:"health"})," 返回协议版本 ",(0,r.jsx)(e.code,{children:"botmux.companion.v1"})," 和能力列表；读接口的结果在 ",(0,r.jsx)(e.code,{children:"value"})," 里；写接口返回 ",(0,r.jsx)(e.code,{children:"requestId"})," 和写入后的回读值 ",(0,r.jsx)(e.code,{children:"value"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"读写角色"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["读到的是 ",(0,r.jsx)(e.code,{children:"{role, injectMode, revision: null}"}),"。这里的角色就是 ",(0,r.jsx)(e.a,{href:"/roles.html",children:"角色与团队"})," 里的「默认角色」，和 ",(0,r.jsx)(e.code,{children:"/role team set"}),"、Dashboard 的「默认角色」编辑器是同一份。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"role"}),"：Markdown 文本，最大 32 KiB（UTF-8 字节）；传空字符串 ",(0,r.jsx)(e.code,{children:'""'})," 表示清除。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"injectMode"})," 可选 ",(0,r.jsx)(e.code,{children:"every"}),"（默认，每轮注入）、",(0,r.jsx)(e.code,{children:"once"}),"（仅首轮）或 ",(0,r.jsx)(e.code,{children:"compact"}),"（",(0,r.jsx)(e.a,{href:"/roles.html#%E7%BE%A4%E7%BA%A7%E5%BC%80%E5%85%B3",children:"首轮及会话压缩后发送"}),"）。"]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'PUT'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '/__companion/v1/role'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  requestId"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'role-20261105-001'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  role"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '你是一个严格的代码审查员。'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  injectMode"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'every'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"});"})})]})})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"读写运行配置"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["读到的是 ",(0,r.jsx)(e.code,{children:"{provider, model?, reasoning?}"}),"，没设置的字段不返回。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"provider"}),"：",(0,r.jsx)(e.code,{children:"codex"})," 或 ",(0,r.jsx)(e.code,{children:"traecli"}),"，分别对应 Botmux 里的 ",(0,r.jsx)(e.code,{children:"codex"})," 和 ",(0,r.jsx)(e.code,{children:"traex"}),"。传另一个值就会把 Bot 切到另一个 CLI。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"model"}),"：可选，最长 200 个字符；不传会清掉已设置的模型，回到 CLI 默认。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"reasoning"}),"：可选，思考强度，只能用该 CLI 和模型支持的档位（如 ",(0,r.jsx)(e.code,{children:"low"})," / ",(0,r.jsx)(e.code,{children:"medium"})," / ",(0,r.jsx)(e.code,{children:"high"})," / ",(0,r.jsx)(e.code,{children:"xhigh"}),"）；不传会清掉已设置的思考强度。"]}),`
`,(0,r.jsx)(e.li,{children:"每次写入都是整份覆盖：想保留原来的模型或思考强度，先读一次，再把它们一起写回去。"}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" call"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'PUT'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '/__companion/v1/runtime'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  requestId"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'runtime-20261105-001'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  provider"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'codex'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  model"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '<模型名>'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  reasoning"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'high'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"});"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"请求体只接受上面列出的字段，多一个都会被拒绝。"}),`
`,(0,r.jsxs)(e.h3,{id:"重试与-requestid",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重试与-requestid",children:"#"}),"重试与 requestId"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"requestId"})," 由你生成，8～128 个字符，只能包含字母、数字、",(0,r.jsx)(e.code,{children:"_"}),"、",(0,r.jsx)(e.code,{children:"-"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["同一个 ",(0,r.jsx)(e.code,{children:"requestId"})," 的",(0,r.jsx)(e.strong,{children:"成功"}),"写入会在 10 分钟内记住结果，重复发送不会重复执行，直接返回上次的结果。"]}),`
`,(0,r.jsxs)(e.li,{children:["失败或超时的结果不会记住，可以用同一个 ",(0,r.jsx)(e.code,{children:"requestId"})," 重试。"]}),`
`,(0,r.jsxs)(e.li,{children:["单次操作超过 10 秒会返回 ",(0,r.jsx)(e.code,{children:"timeout"}),"。这时底层操作可能还在进行，建议先读一次确认结果，再决定要不要重试。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"错误码",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#错误码",children:"#"}),"错误码"]}),`


















































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"HTTP 状态"}),(0,r.jsx)(e.th,{children:(0,r.jsx)(e.code,{children:"error"})}),(0,r.jsx)(e.th,{children:"含义"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"400"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"invalid_body"})}),(0,r.jsxs)(e.td,{children:["请求体不是合法 JSON、多了字段、字段值不合法或缺少 ",(0,r.jsx)(e.code,{children:"requestId"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"401"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"unauthorized"})}),(0,r.jsx)(e.td,{children:"缺请求头、时间戳超出 60 秒或签名不对"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"403"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"forbidden"})}),(0,r.jsx)(e.td,{children:"请求不是从本机（loopback）发出的"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"404"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"unknown_endpoint"})}),(0,r.jsx)(e.td,{children:"路径或方法不在上表里（带查询参数也算）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"404"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"companion_disabled"})}),(0,r.jsxs)(e.td,{children:["本次启动没有开启 Companion API，或 Dashboard 启动时校验 Bot / 密钥没通过（看 Dashboard 日志里的 ",(0,r.jsx)(e.code,{children:"[companion] disabled"}),"）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"409"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"replayed"})}),(0,r.jsx)(e.td,{children:"nonce 已经用过"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"413"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"body_too_large"})}),(0,r.jsx)(e.td,{children:"请求体超过 64 KiB"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"500"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"timeout"})," / ",(0,r.jsx)(e.code,{children:"operation_failed"})]}),(0,r.jsx)(e.td,{children:"操作超时或执行失败（比如绑定的 Bot 已不满足第 1 步）；临时问题可以重试"})]})]})]}),`
`,(0,r.jsxs)(e.h2,{id:"安全边界",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全边界",children:"#"}),"安全边界"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"只认本机"}),"：请求必须来自 ",(0,r.jsx)(e.code,{children:"127.0.0.1"})," 这类本机地址。如果你主动开启了平台隧道，隧道转进来的请求同样要过签名校验，签名是这条路径上真正的门槛。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"独立鉴权"}),"：签名校验在 Dashboard 普通登录之前单独进行，通过了也不会获得 Dashboard 管理员身份。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"范围固定"}),"：接口不接受 Bot ID、群 ID，也不接受任意配置、环境变量、URL、请求头或命令；所有操作都只作用于启动时绑定的那个 Bot，并且每次操作前都会重新确认它仍满足第 1 步的条件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"不泄露信息"}),"：角色文本只通过这个签名接口返回，不会出现在 Dashboard 的公开数据里；响应和报错都不包含密钥、文件路径或内部 ID。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(o,{...s})}):o(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fcompanion-api.md"]={toc:[{id:"适合谁用",text:"适合谁用",depth:2},{id:"第-1-步准备一个专用测试-bot",text:"第 1 步：准备一个专用测试 Bot",depth:2},{id:"第-2-步准备密钥文件",text:"第 2 步：准备密钥文件",depth:2},{id:"第-3-步启动",text:"第 3 步：启动",depth:2},{id:"第-4-步发请求",text:"第 4 步：发请求",depth:2},{id:"签名方法",text:"签名方法",depth:3},{id:"接口一览",text:"接口一览",depth:3},{id:"重试与-requestid",text:"重试与 requestId",depth:3},{id:"错误码",text:"错误码",depth:3},{id:"安全边界",text:"安全边界",depth:2}],title:"本地 Companion API",headingTitle:"本地 Companion API",frontmatter:{}},n.d(e,{},{default:l})}}]);