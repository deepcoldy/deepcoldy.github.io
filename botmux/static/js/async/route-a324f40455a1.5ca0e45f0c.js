"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["hh"],{OJ(s,e,n){n.N(e);var r=n.r("A"),i=n.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"lark-机器人使用-tsp--clientassertion-接入",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lark-机器人使用-tsp--clientassertion-接入",children:"#"}),"Lark 机器人使用 TSP / clientAssertion 接入"]}),`
`,(0,r.jsxs)(e.p,{children:["本文说明 botmux 如何用 ByteDance TSP 方式绑定 Lark / 飞书机器人，替代传统的 ",(0,r.jsx)(e.code,{children:"appId + App Secret"})," 凭据方式。"]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"示例里的 PSM 均为占位符，请替换成你自己的服务 PSM，不要直接复制。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"适用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适用场景",children:"#"}),"适用场景"]}),`
`,(0,r.jsx)(e.p,{children:"默认接入方式是："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppSecret"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xxx"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["当应用希望关闭 App Secret，或统一使用 TSP 托管凭据时，可以改用 ",(0,r.jsx)(e.code,{children:"clientAssertion"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "clientAssertion"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tsp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "psm"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your.service.psm"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"clientAssertion"})," 按 bot 独立配置；同一台机器上可以一个 bot 走 TSP，另一个 bot 继续走 App Secret。"]}),`
`,(0,r.jsxs)(e.h2,{id:"凭据优先级",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#凭据优先级",children:"#"}),"凭据优先级"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["配置了 ",(0,r.jsx)(e.code,{children:"clientAssertion"}),"：优先使用 ",(0,r.jsx)(e.code,{children:"clientAssertionProvider"}),"，不使用 ",(0,r.jsx)(e.code,{children:"larkAppSecret"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["没配置 ",(0,r.jsx)(e.code,{children:"clientAssertion"}),"：继续使用原来的 ",(0,r.jsx)(e.code,{children:"larkAppSecret"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["可以在灰度期同时保留 ",(0,r.jsx)(e.code,{children:"larkAppSecret"})," 和 ",(0,r.jsx)(e.code,{children:"clientAssertion"}),"；实际生效的是 ",(0,r.jsx)(e.code,{children:"clientAssertion"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要验证关闭 App Secret 后仍可用，可以删除或重置 App Secret 后观察 WS 是否仍为 ",(0,r.jsx)(e.code,{children:"connected"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"node-运行时配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#node-运行时配置",children:"#"}),"Node 运行时配置"]}),`
`,(0,r.jsx)(e.p,{children:"如果 botmux 使用 Node/dist 方式运行，可以使用内置 TSP provider："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "clientAssertion"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tsp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "psm"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your.service.psm"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "in-process"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "env"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "BOE"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "runtimeEnv"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ByteDance"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"mode"})," 不填时等同于 ",(0,r.jsx)(e.code,{children:"auto"}),"：Node runtime 默认使用 in-process provider。"]}),`
`,(0,r.jsxs)(e.h2,{id:"bun-binary-推荐配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bun-binary-推荐配置",children:"#"}),"Bun binary 推荐配置"]}),`
`,(0,r.jsxs)(e.p,{children:["Bun standalone binary 直接加载 TSP/ZTI helper 时，可能触发原生 NAPI / libuv 兼容问题。推荐在 Bun binary 下使用 ",(0,r.jsx)(e.code,{children:"external-node"})," 模式，把 TSP/ZTI helper 隔离到 Node 子进程："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "clientAssertion"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tsp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "psm"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your.service.psm"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "external-node"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "env"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "BOE"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "runtimeEnv"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ByteDance"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "helperCwd"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/path/to/botmux"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "doas"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "env"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "boe"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "type"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zti"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"字段说明："}),`





















































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"字段"}),(0,r.jsx)(e.th,{children:"说明"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"identity"})}),(0,r.jsxs)(e.td,{children:["身份类型：",(0,r.jsx)(e.code,{children:"workload"}),"（默认，服务 PSM 身份）或 ",(0,r.jsx)(e.code,{children:"personal"}),"（个人 ZTI 身份，",(0,r.jsx)(e.code,{children:"psm"})," 可省，且 ",(0,r.jsx)(e.code,{children:"doas"})," 自动省略 ",(0,r.jsx)(e.code,{children:"--psm"})," 并默认启用 ",(0,r.jsx)(e.code,{children:"--no-interaction"}),"）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"psm"})}),(0,r.jsxs)(e.td,{children:["已在 TSP 平台绑定 Lark 应用的服务 PSM；",(0,r.jsx)(e.code,{children:'identity: "personal"'})," 时可省略（自动从 ",(0,r.jsx)(e.code,{children:"SEC_TOKEN_STRING"})," 的 JWT ",(0,r.jsx)(e.code,{children:"sub"})," 解析），也可显式填用户名"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"mode"})}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"auto"})," / ",(0,r.jsx)(e.code,{children:"in-process"})," / ",(0,r.jsx)(e.code,{children:"external-node"}),"；Bun binary 建议 ",(0,r.jsx)(e.code,{children:"external-node"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"env"})}),(0,r.jsxs)(e.td,{children:["传给 TSP SDK 的环境，例如 ",(0,r.jsx)(e.code,{children:"CN"}),"、",(0,r.jsx)(e.code,{children:"BOE"}),"、",(0,r.jsx)(e.code,{children:"I18N-TT"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"runtimeEnv"})}),(0,r.jsxs)(e.td,{children:["TSP runtime，例如 ",(0,r.jsx)(e.code,{children:"ByteDance"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"helperCwd"})}),(0,r.jsxs)(e.td,{children:["Node helper 的工作目录，应指向安装了 ",(0,r.jsx)(e.code,{children:"@byted/tsp-creds-provider"})," 的目录"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"doas.env"})}),(0,r.jsxs)(e.td,{children:["doas/ZTI 区域，例如 ",(0,r.jsx)(e.code,{children:"boe"}),"、",(0,r.jsx)(e.code,{children:"row"}),"、",(0,r.jsx)(e.code,{children:"cn"})," 等，按实际环境选择"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"doas.type"})}),(0,r.jsxs)(e.td,{children:["doas token 类型，通常为 ",(0,r.jsx)(e.code,{children:"zti"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"doas.noInteraction"})}),(0,r.jsxs)(e.td,{children:["可选，传给 ",(0,r.jsx)(e.code,{children:"doas"})," 的 ",(0,r.jsx)(e.code,{children:"--no-interaction"}),"（",(0,r.jsx)(e.code,{children:'identity: "personal"'})," 默认 ",(0,r.jsx)(e.code,{children:"true"}),"，避免后台进程阻塞等待交互登录）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"nodeBin"})}),(0,r.jsxs)(e.td,{children:["可选，指定 Node 可执行文件；不填时使用 ",(0,r.jsx)(e.code,{children:"node"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"timeoutMs"})}),(0,r.jsx)(e.td,{children:"可选，external helper 超时时间，默认 15 秒"})]})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"个人身份personal--user-federated与自定义-oauth-域名",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#个人身份personal--user-federated与自定义-oauth-域名",children:"#"}),"个人身份（Personal / User-federated）与自定义 OAuth 域名"]}),`
`,(0,r.jsxs)(e.p,{children:["若应用绑定的是个人 ZTI 身份（无服务 PSM），或需要使用自定义的 OAuth 换票基址，可以在 ",(0,r.jsx)(e.code,{children:"clientAssertion"})," 顶层配置 ",(0,r.jsx)(e.code,{children:"oauthBaseUrl"})," 并将 ",(0,r.jsx)(e.code,{children:"tsp.identity"})," 设为 ",(0,r.jsx)(e.code,{children:'"personal"'}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "clientAssertion"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oauthBaseUrl"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://oauth.example.com"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tsp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "identity"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "personal"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "external-node"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "env"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "CN"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "runtimeEnv"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ByteDance"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "helperCwd"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/path/to/tsp-deps"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "doas"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "env"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cn"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "type"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zti"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"clientAssertion"})," 内置按 ",(0,r.jsx)(e.code,{children:"(appId, aud)"})," 的断言缓存与到期前主动续期（结合并发请求 single-flight 去重），",(0,r.jsx)(e.code,{children:"Lark.Client"}),"（OAuth 换票）与 ",(0,r.jsx)(e.code,{children:"Lark.WSClient"}),"（长连接发现）各自独立缓存并自动续期。"]}),`
`,(0,r.jsxs)(e.h2,{id:"运行前提",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行前提",children:"#"}),"运行前提"]}),`
`,(0,r.jsx)(e.p,{children:"使用 TSP 前，请确认："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"TSP 平台已创建身份并绑定 Lark 应用。"}),`
`,(0,r.jsx)(e.li,{children:"PSM 与 Lark App ID 对应关系正确。"}),`
`,(0,r.jsx)(e.li,{children:"doas/ZTI 能为该 PSM 生成有效 token。"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"doas.env"})," 与服务运行环境匹配。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"env"})," / ",(0,r.jsx)(e.code,{children:"runtimeEnv"})," 与 TSP 平台环境匹配。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果使用 ",(0,r.jsx)(e.code,{children:"external-node"}),"，机器上有可用的 Node，并且 ",(0,r.jsx)(e.code,{children:"helperCwd"})," 下能解析到 ",(0,r.jsx)(e.code,{children:"@byted/tsp-creds-provider"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["botmux 公共包不会内置 ",(0,r.jsx)(e.code,{children:"@byted/tsp-creds-provider"}),"；使用 TSP 的内部部署方需要在 botmux 运行目录或 ",(0,r.jsx)(e.code,{children:"helperCwd"})," 目录自行安装该 SDK 及其内部依赖。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"可以先验证 doas："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"doas"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --psm"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" your.service.psm"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" zti"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --env"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" boe"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --print-env"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" SEC_TOKEN_STRING"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  env"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" grep"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" SEC_TOKEN_STRING"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"如果这个命令拿不到 token，botmux 也无法通过 TSP 鉴权。"}),`
`,(0,r.jsxs)(e.h2,{id:"安装-tsp-sdk",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-tsp-sdk",children:"#"}),"安装 TSP SDK"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"@byted/tsp-creds-provider"})," 是内部 TSP SDK，不属于 botmux 公共 npm 依赖。使用 TSP 的部署环境需要自行安装，例如在 botmux 运行目录或 ",(0,r.jsx)(e.code,{children:"helperCwd"})," 指向的目录安装："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"bun"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @byted/tsp-creds-provider@1.2.3"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --registry"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"internal-registr"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"y"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 或使用 npm/pnpm/yarn，在内部 registry 下安装同一 SDK"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"不使用 TSP、仍走 App Secret 的 bot 不需要安装这个 SDK。"}),`
`,(0,r.jsxs)(e.h2,{id:"验证方式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#验证方式",children:"#"}),"验证方式"]}),`
`,(0,r.jsxs)(e.p,{children:["修改 ",(0,r.jsx)(e.code,{children:"~/.botmux/bots.json"})," 后重启："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --with-plugin"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["状态中对应 bot 的 ",(0,r.jsx)(e.code,{children:"LARK WS"})," 应该为 ",(0,r.jsx)(e.code,{children:"connected"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"如果 App Secret 已经重置或关闭，但 WS 仍能重连成功，并且机器人可以正常收发消息，说明当前机器人已经通过 TSP/clientAssertion 工作。"}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.code,{children:"external-node"})," 模式下，TSP SDK 的成功日志来自 helper 子进程；botmux 默认只把失败摘要写入主日志，不保证能在 botmux 日志中看到 TSP SDK 的成功字符串。"]}),`
`,(0,r.jsxs)(e.h2,{id:"常见问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,r.jsxs)(e.h3,{id:"no-valid-jwt-svid-token-exist",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#no-valid-jwt-svid-token-exist",children:"#"}),(0,r.jsx)(e.code,{children:"no valid jwt-svid token exist"})]}),`
`,(0,r.jsxs)(e.p,{children:["doas/ZTI 没有为当前 PSM 产出可用 token。检查 doas 登录态、PSM 权限、",(0,r.jsx)(e.code,{children:"doas.env"}),"、ZTI service registration。"]}),`
`,(0,r.jsxs)(e.h3,{id:"workload-id-in-token-does-not-match-psm",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#workload-id-in-token-does-not-match-psm",children:"#"}),(0,r.jsx)(e.code,{children:"workload id in token does not match psm"})]}),`
`,(0,r.jsxs)(e.p,{children:["ZTI token 里的 workload identity 与配置的 ",(0,r.jsx)(e.code,{children:"psm"})," 不一致。需要使用和 TSP 绑定一致的 PSM。"]}),`
`,(0,r.jsxs)(e.h3,{id:"endpoint-discovery-failed",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#endpoint-discovery-failed",children:"#"}),(0,r.jsx)(e.code,{children:"endpoint discovery failed"})]}),`
`,(0,r.jsx)(e.p,{children:"WS 端点发现失败，可能是 client assertion 获取失败、TSP 环境不匹配、doas token 不可用或网络问题。先看前面的 client assertion 日志。"}),`
`,(0,r.jsxs)(e.h3,{id:"bun-binary-出现-unsupported-uv-function-uv_poll_init",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bun-binary-出现-unsupported-uv-function-uv_poll_init",children:"#"}),"Bun binary 出现 ",(0,r.jsx)(e.code,{children:"unsupported uv function: uv_poll_init"})]}),`
`,(0,r.jsxs)(e.p,{children:["说明 Bun 主进程直接加载了 ZTI helper 的 NAPI 模块。改用 ",(0,r.jsx)(e.code,{children:'mode: "external-node"'}),"，让 TSP/ZTI helper 在 Node 子进程里运行。"]}),`
`,(0,r.jsxs)(e.h3,{id:"external-helper-找不到依赖",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#external-helper-找不到依赖",children:"#"}),"external helper 找不到依赖"]}),`
`,(0,r.jsxs)(e.p,{children:["确认 ",(0,r.jsx)(e.code,{children:"helperCwd"})," 指向 botmux 项目或安装目录，且该目录下存在依赖。例如："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"helperCwd"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/path/to/botmux"'})]})})})}),`
`,(0,r.jsxs)(e.h2,{id:"回滚到-app-secret",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#回滚到-app-secret",children:"#"}),"回滚到 App Secret"]}),`
`,(0,r.jsxs)(e.p,{children:["删除 ",(0,r.jsx)(e.code,{children:"clientAssertion"}),"，保留或恢复 ",(0,r.jsx)(e.code,{children:"larkAppSecret"}),"，然后重启："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppSecret"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xxx"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --with-plugin"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["未配置 ",(0,r.jsx)(e.code,{children:"clientAssertion"})," 的 bot 不会启动 TSP helper，也不会调用 doas。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["zh%2Flark-tsp-client-assertion.md"]={toc:[{id:"适用场景",text:"适用场景",depth:2},{id:"凭据优先级",text:"凭据优先级",depth:2},{id:"node-运行时配置",text:"Node 运行时配置",depth:2},{id:"bun-binary-推荐配置",text:"Bun binary 推荐配置",depth:2},{id:"个人身份personal--user-federated与自定义-oauth-域名",text:"个人身份（Personal / User-federated）与自定义 OAuth 域名",depth:3},{id:"运行前提",text:"运行前提",depth:2},{id:"安装-tsp-sdk",text:"安装 TSP SDK",depth:2},{id:"验证方式",text:"验证方式",depth:2},{id:"常见问题",text:"常见问题",depth:2},{id:"no-valid-jwt-svid-token-exist",text:"`no valid jwt-svid token exist`",depth:3},{id:"workload-id-in-token-does-not-match-psm",text:"`workload id in token does not match psm`",depth:3},{id:"endpoint-discovery-failed",text:"`endpoint discovery failed`",depth:3},{id:"bun-binary-出现-unsupported-uv-function-uv_poll_init",text:"Bun binary 出现 `unsupported uv function: uv_poll_init`",depth:3},{id:"external-helper-找不到依赖",text:"external helper 找不到依赖",depth:3},{id:"回滚到-app-secret",text:"回滚到 App Secret",depth:2}],title:"Lark 机器人使用 TSP / clientAssertion 接入",headingTitle:"Lark 机器人使用 TSP / clientAssertion 接入",frontmatter:{}},n.d(e,{},{default:o})}}]);