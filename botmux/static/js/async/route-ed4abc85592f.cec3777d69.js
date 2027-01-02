"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["k"],{qH(s,e,n){n.N(e);var r=n.r("A"),i=n.r("R");function d(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"生命周期-hooks",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生命周期-hooks",children:"#"}),"生命周期 Hooks"]}),`
`,(0,r.jsxs)(e.p,{children:["Hooks 让 botmux 在关键时刻",(0,r.jsx)(e.strong,{children:"调用你自己的命令"}),"：收到新话题、会话启动或退出、需要人处理、一轮回复结束……你可以借此发通知、记审计日志、自动更新 skills，或者在消息进入 CLI 前做一道自定义校验。"]}),`
`,(0,r.jsx)(e.p,{children:"Hook 分两种："}),`























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"类型"}),(0,r.jsx)(e.th,{children:"写法"}),(0,r.jsx)(e.th,{children:"botmux 会不会等它"}),(0,r.jsx)(e.th,{children:"适合做什么"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"通知（默认）"}),(0,r.jsxs)(e.td,{children:["不写 ",(0,r.jsx)(e.code,{children:"mode"}),"，或 ",(0,r.jsx)(e.code,{children:'"mode": "async"'})]}),(0,r.jsx)(e.td,{children:"不等。命令失败、超时、不存在都只写日志，不影响收发消息"}),(0,r.jsx)(e.td,{children:"推送通知、审计、统计、触发外部流程"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"裁决（闸）"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:'"mode": "sync"'}),"，只有 ",(0,r.jsx)(e.code,{children:"prompt.submit"}),"、",(0,r.jsx)(e.code,{children:"chat.bot_added"}),"、",(0,r.jsx)(e.code,{children:"outbound.submit"})," 支持"]}),(0,r.jsx)(e.td,{children:"等它给出「放行 / 拒绝」"}),(0,r.jsx)(e.td,{children:"消息进 CLI 前做权限或内容校验；决定入群后是否自动开工；自动转发的回复发出前做检查"})]})]})]}),`
`,(0,r.jsxs)(e.h2,{id:"5-分钟上手把事件写进本地日志",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-分钟上手把事件写进本地日志",children:"#"}),"5 分钟上手：把事件写进本地日志"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"写一个最简单的 hook 脚本，把收到的 JSON 追加到日志："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/bin"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/bin/botmux-hook-log.sh"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"'SH'"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'{ echo "== $BOTMUX_HOOK_EVENT $(date)"; cat; echo; } >> /tmp/botmux-hook.log'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"SH"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" +x"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/bin/botmux-hook-log.sh"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["写配置文件 ",(0,r.jsx)(e.code,{children:"~/.botmux/data/hooks.json"}),"（",(0,r.jsx)(e.code,{children:"command"})," 建议写绝对路径，hook 拿到的 ",(0,r.jsx)(e.code,{children:"PATH"})," 是 daemon 的，不一定和你终端里的一样）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.botmux/data"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.botmux/data/hooks.json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"JSON"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  { "event": "session.start", "command": "$HOME/bin/botmux-hook-log.sh" },'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  { "event": "turn.finished", "command": "$HOME/bin/botmux-hook-log.sh" }'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"JSON"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在飞书里发条消息，然后看日志："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"tail"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/botmux-hook.log"})]})})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["改 ",(0,r.jsx)(e.code,{children:"hooks.json"})," ",(0,r.jsx)(e.strong,{children:"不用重启 daemon"}),"：每次触发事件时 botmux 都会检查文件，内容变了就自动重新读取。"]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsxs)(e.p,{children:["源码仓库的 ",(0,r.jsx)(e.code,{children:"examples/hooks/"})," 里还有现成示例：",(0,r.jsx)(e.code,{children:"echo-to-log.sh"}),"（写日志）、",(0,r.jsx)(e.code,{children:"osascript-notify.sh"}),"（macOS 通知中心）、",(0,r.jsx)(e.code,{children:"http-webhook.sh"}),"（转发到 HTTP 地址）、",(0,r.jsx)(e.code,{children:"prompt-gate.sh"}),"（同步闸）、",(0,r.jsx)(e.code,{children:"outbound-gate.sh"}),"（出站闸）。npm 安装包里不带这个目录，需要的话从 GitHub 仓库复制。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置写在哪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置写在哪",children:"#"}),"配置写在哪"]}),`
`,(0,r.jsx)(e.p,{children:"按优先级从高到低，只取第一个生效的："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["环境变量 ",(0,r.jsx)(e.code,{children:"BOTMUX_HOOKS_JSON"}),"：直接放一个 JSON 数组"]}),`
`,(0,r.jsxs)(e.li,{children:["环境变量 ",(0,r.jsx)(e.code,{children:"BOTMUX_HOOKS_FILE"}),"：指向某个 JSON 文件"]}),`
`,(0,r.jsxs)(e.li,{children:["默认文件 ",(0,r.jsx)(e.code,{children:"~/.botmux/data/hooks.json"}),"（若设置了 ",(0,r.jsx)(e.code,{children:"SESSION_DATA_DIR"}),"，则是该目录下的 ",(0,r.jsx)(e.code,{children:"hooks.json"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["文件内容是一个数组，每一项是一条 hook。同一个事件可以挂多条。JSON 解析失败时整份配置都不生效，日志里会有 ",(0,r.jsx)(e.code,{children:"[hooks] Failed to load hook config"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置字段",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置字段",children:"#"}),"配置字段"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.requires_attention"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/absolute/path/to/your-hook --flag value"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 5000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "filter"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"chatId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "redact"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"fullContentEvents"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"session.requires_attention"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`























































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"字段"}),(0,r.jsx)(e.th,{children:"必填"}),(0,r.jsx)(e.th,{children:"说明"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"event"})}),(0,r.jsx)(e.td,{children:"是"}),(0,r.jsx)(e.td,{children:"订阅的事件名，见下面的「事件一览」。写错的条目会被忽略"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"command"})}),(0,r.jsx)(e.td,{children:"是"}),(0,r.jsxs)(e.td,{children:["要执行的命令，可以带参数（支持引号）。",(0,r.jsx)(e.strong,{children:"不经 shell"}),"，见下文「执行环境」"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"timeoutMs"})}),(0,r.jsx)(e.td,{children:"否"}),(0,r.jsxs)(e.td,{children:["超时毫秒数，默认 ",(0,r.jsx)(e.code,{children:"5000"}),"。超时先对整个进程组发 ",(0,r.jsx)(e.code,{children:"SIGTERM"}),"，250ms 后一律对整个进程组发 ",(0,r.jsx)(e.code,{children:"SIGKILL"}),"（外层包装脚本已退出也照发，忽略 ",(0,r.jsx)(e.code,{children:"SIGTERM"})," 的子进程同样会被杀）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"mode"})}),(0,r.jsx)(e.td,{children:"否"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"async"}),"（默认，通知）或 ",(0,r.jsx)(e.code,{children:"sync"}),"（裁决）。",(0,r.jsx)(e.code,{children:"sync"})," 只对 ",(0,r.jsx)(e.code,{children:"prompt.submit"}),"、",(0,r.jsx)(e.code,{children:"chat.bot_added"}),"、",(0,r.jsx)(e.code,{children:"outbound.submit"})," 有效，写在其它事件上会被当成 ",(0,r.jsx)(e.code,{children:"async"}),"，日志里有告警"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"onError"})}),(0,r.jsx)(e.td,{children:"否"}),(0,r.jsxs)(e.td,{children:["只对 ",(0,r.jsx)(e.code,{children:"sync"})," 有用：hook 自己出故障（超时、找不到命令、崩溃）时怎么办。默认 ",(0,r.jsx)(e.code,{children:"allow"}),"（放行），可改 ",(0,r.jsx)(e.code,{children:"deny"}),"（拒绝）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"filter.larkAppId"})}),(0,r.jsx)(e.td,{children:"否"}),(0,r.jsx)(e.td,{children:"只对某个（或某几个）Bot 应用生效。字符串或数组"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"filter.chatId"})}),(0,r.jsx)(e.td,{children:"否"}),(0,r.jsx)(e.td,{children:"只对某个（或某几个）群生效。字符串或数组"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"filter.senderOpenId"})}),(0,r.jsx)(e.td,{children:"否"}),(0,r.jsxs)(e.td,{children:["只对某个（或某几个）发送者生效。没有发送者的事件（如 ",(0,r.jsx)(e.code,{children:"session.start"}),"）不会匹配"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"redact.fullContentEvents"})}),(0,r.jsx)(e.td,{children:"否"}),(0,r.jsx)(e.td,{children:"默认长文本会被截断；列在这里的事件给这条 hook 传全文"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"filter"})," 里的多个条件要",(0,r.jsx)(e.strong,{children:"同时满足"}),"；一个条件里写数组表示「其中任意一个」。事件里没有对应字段时，该条件不匹配。"]}),`
`,(0,r.jsxs)(e.h2,{id:"事件一览",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件一览",children:"#"}),"事件一览"]}),`











































































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"事件"}),(0,r.jsx)(e.th,{children:"什么时候触发"}),(0,r.jsx)(e.th,{children:"额外字段"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"topic.new"})}),(0,r.jsx)(e.td,{children:"收到新话题或新的 @ 消息"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"messageId"}),"、",(0,r.jsx)(e.code,{children:"senderOpenId"}),"、",(0,r.jsx)(e.code,{children:"senderType"}),"、",(0,r.jsx)(e.code,{children:"msgType"}),"、",(0,r.jsx)(e.code,{children:"content"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"thread.reply"})}),(0,r.jsx)(e.td,{children:"已有话题里收到回复"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"messageId"}),"、",(0,r.jsx)(e.code,{children:"rootId"}),"、",(0,r.jsx)(e.code,{children:"parentId"}),"、",(0,r.jsx)(e.code,{children:"senderOpenId"}),"、",(0,r.jsx)(e.code,{children:"senderType"}),"、",(0,r.jsx)(e.code,{children:"msgType"}),"、",(0,r.jsx)(e.code,{children:"sessionId"}),"、",(0,r.jsx)(e.code,{children:"content"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"prompt.submit"})}),(0,r.jsxs)(e.td,{children:["消息通过内置权限检查、",(0,r.jsx)(e.strong,{children:"即将交给 CLI 之前"}),"。可当通知，也可当闸"]}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"messageId"}),"、",(0,r.jsx)(e.code,{children:"senderOpenId"}),"、",(0,r.jsx)(e.code,{children:"senderUnionId"}),"、",(0,r.jsx)(e.code,{children:"memberUnionId"}),"、",(0,r.jsx)(e.code,{children:"botSender"}),"、",(0,r.jsx)(e.code,{children:"talkReason"}),"、",(0,r.jsx)(e.code,{children:"content"}),"、",(0,r.jsx)(e.code,{children:"attachments"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"outbound.submit"})}),(0,r.jsxs)(e.td,{children:["botmux 自动转发一段回复",(0,r.jsx)(e.strong,{children:"之前"}),"。可当通知，也可当闸，见",(0,r.jsx)(e.a,{href:"#%E5%87%BA%E7%AB%99%E9%97%B8%E8%87%AA%E5%8A%A8%E8%BD%AC%E5%8F%91%E7%9A%84%E5%9B%9E%E5%A4%8D%E5%8F%91%E5%87%BA%E5%89%8D%E5%85%88%E8%BF%87%E4%BD%A0%E7%9A%84%E6%A3%80%E6%9F%A5",children:"出站闸"})]}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"outputKind"}),"、",(0,r.jsx)(e.code,{children:"turnId"}),"、",(0,r.jsx)(e.code,{children:"sessionId"}),"、",(0,r.jsx)(e.code,{children:"content"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"outbound.send"})}),(0,r.jsx)(e.td,{children:"botmux 发出一条普通消息之后"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"messageId"}),"、",(0,r.jsx)(e.code,{children:"msgType"}),"、",(0,r.jsx)(e.code,{children:"uuid"}),"、",(0,r.jsx)(e.code,{children:"content"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"outbound.reply"})}),(0,r.jsx)(e.td,{children:"botmux 在话题里回复之后"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"messageId"}),"、",(0,r.jsx)(e.code,{children:"replyId"}),"、",(0,r.jsx)(e.code,{children:"msgType"}),"、",(0,r.jsx)(e.code,{children:"replyInThread"}),"、",(0,r.jsx)(e.code,{children:"uuid"}),"、",(0,r.jsx)(e.code,{children:"content"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"schedule.fired"})}),(0,r.jsx)(e.td,{children:"一次定时任务检查并提交结束（成功、跳过或出错）"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"id"}),"、",(0,r.jsx)(e.code,{children:"name"}),"、",(0,r.jsx)(e.code,{children:"schedule"}),"、",(0,r.jsx)(e.code,{children:"status"}),"、",(0,r.jsx)(e.code,{children:"error"}),"、",(0,r.jsx)(e.code,{children:"rootMessageId"}),"、",(0,r.jsx)(e.code,{children:"runAt"}),"；多群任务另有 ",(0,r.jsx)(e.code,{children:"chatIds"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"session.start"})}),(0,r.jsx)(e.td,{children:"会话进程启动成功（含恢复、adopt）"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"reason"}),"、",(0,r.jsx)(e.code,{children:"pid"}),"；adopt 时另有 ",(0,r.jsx)(e.code,{children:"adoptedFrom"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"session.exit"})}),(0,r.jsx)(e.td,{children:"会话进程退出、崩溃，或会话被关闭"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"reason"}),"、",(0,r.jsx)(e.code,{children:"code"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"session.idle"})}),(0,r.jsx)(e.td,{children:"会话进入或离开空闲"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"prevState"}),"、",(0,r.jsx)(e.code,{children:"newState"}),"、",(0,r.jsx)(e.code,{children:"transition"}),"（",(0,r.jsx)(e.code,{children:"enter"})," / ",(0,r.jsx)(e.code,{children:"exit"}),"）、",(0,r.jsx)(e.code,{children:"source"}),"、",(0,r.jsx)(e.code,{children:"content"}),"（当时的屏幕文字）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"session.requires_attention"})}),(0,r.jsxs)(e.td,{children:["出现需要人处理的情况（",(0,r.jsx)(e.code,{children:"reason"})," 见下文）"]}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"reason"}),"，以及按情况带的 ",(0,r.jsx)(e.code,{children:"message"}),"、",(0,r.jsx)(e.code,{children:"kind"}),"、",(0,r.jsx)(e.code,{children:"errorCode"}),"、",(0,r.jsx)(e.code,{children:"turnId"})," / ",(0,r.jsx)(e.code,{children:"logicalTurnId"})," 等"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"turn.finished"})}),(0,r.jsx)(e.td,{children:"一轮回复结束（成功、失败或取消）"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"turnId"}),"、",(0,r.jsx)(e.code,{children:"status"}),"、",(0,r.jsx)(e.code,{children:"terminalStatus"}),"、",(0,r.jsx)(e.code,{children:"senderOpenId"}),"、",(0,r.jsx)(e.code,{children:"dispatchAttempt"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"chat.bot_added"})}),(0,r.jsxs)(e.td,{children:["Bot 被拉进一个群（飞书后台要订阅 ",(0,r.jsx)(e.code,{children:"im.chat.member.bot.added_v1"}),"）"]}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"operatorOpenId"}),"（拉 Bot 的人）；同步闸另有 ",(0,r.jsx)(e.code,{children:"chatName"}),"、",(0,r.jsx)(e.code,{children:"chatDescription"}),"、",(0,r.jsx)(e.code,{children:"chatMode"}),"、",(0,r.jsx)(e.code,{children:"chatFetchStatus"})]})]})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"每个事件都有的字段",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每个事件都有的字段",children:"#"}),"每个事件都有的字段"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["payload 以 JSON 写到命令的 ",(0,r.jsx)(e.strong,{children:"stdin"}),"，同时设置环境变量 ",(0,r.jsx)(e.code,{children:"BOTMUX_HOOK_EVENT=<事件名>"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["都包含 ",(0,r.jsx)(e.code,{children:"event"}),"、",(0,r.jsx)(e.code,{children:"emittedAt"}),"（ISO 时间）。"]}),`
`,(0,r.jsxs)(e.li,{children:["大多数事件还带 ",(0,r.jsx)(e.code,{children:"larkAppId"}),"、",(0,r.jsx)(e.code,{children:"chatId"}),"；会话类事件（",(0,r.jsx)(e.code,{children:"session.*"}),"）还会带 ",(0,r.jsx)(e.code,{children:"sessionId"}),"、",(0,r.jsx)(e.code,{children:"chatType"}),"、",(0,r.jsx)(e.code,{children:"scope"}),"、",(0,r.jsx)(e.code,{children:"anchor"}),"、",(0,r.jsx)(e.code,{children:"title"}),"、",(0,r.jsx)(e.code,{children:"cliId"}),"、",(0,r.jsx)(e.code,{children:"workingDir"}),"、",(0,r.jsx)(e.code,{children:"hasHistory"}),"、",(0,r.jsx)(e.code,{children:"spawnedAt"}),"、",(0,r.jsx)(e.code,{children:"lastMessageAt"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"长文本会被截断",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#长文本会被截断",children:"#"}),"长文本会被截断"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"content"}),"、",(0,r.jsx)(e.code,{children:"message"}),"、",(0,r.jsx)(e.code,{children:"description"}),"、",(0,r.jsx)(e.code,{children:"finalOutput"}),"、",(0,r.jsx)(e.code,{children:"lastScreenContent"})," 超过 ",(0,r.jsx)(e.strong,{children:"600 字符"}),"时会被截断。这些字段旁边总会附带 ",(0,r.jsx)(e.code,{children:"xxxLength"}),"（原长度）和 ",(0,r.jsx)(e.code,{children:"xxxTruncated"}),"（是否被截断）。想要全文：把事件写进这条 hook 的 ",(0,r.jsx)(e.code,{children:"redact.fullContentEvents"}),"。同步闸例外，总是拿全文（见下文）。"]}),`
`,(0,r.jsxs)(e.h3,{id:"几个事件的细节",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#几个事件的细节",children:"#"}),"几个事件的细节"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"session.exit"})}),"：",(0,r.jsx)(e.code,{children:"reason"})," 为 ",(0,r.jsx)(e.code,{children:"graceful"}),"（退出码 0）、",(0,r.jsx)(e.code,{children:"exit_code_<N>"}),"，或 ",(0,r.jsx)(e.code,{children:"dashboard_close"}),"（会话被主动关闭，例如在 Dashboard 里关掉；此时没有 ",(0,r.jsx)(e.code,{children:"code"})," 字段）。daemon 自己停机时不发这个事件。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"session.idle"})}),"：同一会话、同一状态 10 秒内只发一次，避免抖动刷屏。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"schedule.fired"})}),"：",(0,r.jsx)(e.code,{children:"status"})," 取值与任务的「上次状态」一致："]}),`





















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:(0,r.jsx)(e.code,{children:"status"})}),(0,r.jsx)(e.th,{children:"含义"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"ok"})}),(0,r.jsxs)(e.td,{children:["已交给执行器。",(0,r.jsx)(e.strong,{children:"不代表"}),"模型已经做完或消息已送达"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"error"})}),(0,r.jsxs)(e.td,{children:["前置检查或提交时出错，原因在 ",(0,r.jsx)(e.code,{children:"error"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"skipped"})}),(0,r.jsx)(e.td,{children:"前置条件没通过，没有调用模型"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["跳过不消耗重复次数，也不删除任务。一次性任务被跳过后保持启用，至少 30 秒后再检查；周期任务按原周期继续。如果你的脚本只认 ",(0,r.jsx)(e.code,{children:"ok"})," / ",(0,r.jsx)(e.code,{children:"error"}),"，记得加上 ",(0,r.jsx)(e.code,{children:"skipped"})," 分支，别把它当成功。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"turn.finished"})}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"status"})," 是简化结果：",(0,r.jsx)(e.code,{children:"success"})," 或 ",(0,r.jsx)(e.code,{children:"error"}),"；",(0,r.jsx)(e.code,{children:"terminalStatus"})," 是原始结果：",(0,r.jsx)(e.code,{children:"completed"}),"、",(0,r.jsx)(e.code,{children:"failed"}),"、",(0,r.jsx)(e.code,{children:"cancelled"})," 或 ",(0,r.jsx)(e.code,{children:"ambiguous"}),"（取消和失败可以用它区分）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"senderOpenId"})," 是这一轮的发起人；拿不到时字段直接不出现，不会拿会话 owner 顶替。"]}),`
`,(0,r.jsxs)(e.li,{children:["同一轮（同一次投递尝试）在一个 daemon 进程里只发一次；daemon 重启后可能再收到一次，脚本最好按 ",(0,r.jsx)(e.code,{children:"sessionId"})," + ",(0,r.jsx)(e.code,{children:"turnId"})," + ",(0,r.jsx)(e.code,{children:"dispatchAttempt"})," 去重。同一轮重试时 ",(0,r.jsx)(e.code,{children:"dispatchAttempt"})," 会不同，各自都会发。"]}),`
`,(0,r.jsxs)(e.li,{children:["会话进程没正常结束一轮就退出时，不会补发这一条（退出本身走 ",(0,r.jsx)(e.code,{children:"session.exit"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:["它只是「这一轮结束了」的通知，不带耗时和用量。需要这些信息请用 Bot 配置 ",(0,r.jsx)(e.code,{children:"feedbackWebhooks"})," 里的 ",(0,r.jsx)(e.code,{children:"turn.completed"})," 出站事件。"]}),`
`,(0,r.jsxs)(e.li,{children:["同样的通知也会出现在 daemon 本机的 ",(0,r.jsx)(e.code,{children:"GET /api/events"})," 事件流里。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"会议（VC）接收会话"}),"不会触发 ",(0,r.jsx)(e.code,{children:"session.*"})," 和 ",(0,r.jsx)(e.code,{children:"turn.finished"})," hook，因为它处理的是会议里的外部内容。"]}),`
`,(0,r.jsxs)(e.h3,{id:"sessionrequires_attention-的-reason",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sessionrequires_attention-的-reason",children:"#"}),"session.requires_attention 的 reason"]}),`













































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:(0,r.jsx)(e.code,{children:"reason"})}),(0,r.jsx)(e.th,{children:"什么情况"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"user_notify"})}),(0,r.jsx)(e.td,{children:"会话进程发出需要你处理的提示，例如输入没能提交给 CLI"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"agent_request"})}),(0,r.jsxs)(e.td,{children:["Agent 用 ",(0,r.jsx)(e.code,{children:"botmux send --attention"})," 举手求助；",(0,r.jsx)(e.code,{children:"kind"})," 为 ",(0,r.jsx)(e.code,{children:"authz"})," / ",(0,r.jsx)(e.code,{children:"decision"})," / ",(0,r.jsx)(e.code,{children:"blocked"})," / ",(0,r.jsx)(e.code,{children:"help"}),"，",(0,r.jsx)(e.code,{children:"message"})," 是原因"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"stuck_warning"})}),(0,r.jsxs)(e.td,{children:["会话看起来卡在某个界面上，另有 ",(0,r.jsx)(e.code,{children:"elapsedMs"}),"、",(0,r.jsx)(e.code,{children:"matchedPattern"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"worker_start_failed"}),"、",(0,r.jsx)(e.code,{children:"worker_fork_error"})]}),(0,r.jsx)(e.td,{children:"会话进程没能启动"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"ordinary_turn_recovery_exhausted"})}),(0,r.jsx)(e.td,{children:"一轮失败后自动重试用完，仍未成功"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"task_continuation_stopped"})}),(0,r.jsx)(e.td,{children:"自动续跑停了下来"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"claude_terminal_failure_unrecovered"})}),(0,r.jsx)(e.td,{children:"这一轮执行失败（CLI 报错或中途退出）且没能自动恢复。名字里的 claude 是历史原因，其它 CLI 也会发"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"card_content_rejected"}),"、",(0,r.jsx)(e.code,{children:"content_audit_blocked"})]}),(0,r.jsx)(e.td,{children:"最终回复被飞书拒收（卡片格式或内容审核）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"topic_send_blocked"})}),(0,r.jsxs)(e.td,{children:["原话题已不可用，消息停止发送（见",(0,r.jsx)(e.a,{href:"/topic-unavailable-policy.html",children:"原话题不可用时停止发送"}),"）"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["以后可能会增加新的 ",(0,r.jsx)(e.code,{children:"reason"}),"，脚本里请给未知值留一个默认分支。"]}),`
`,(0,r.jsxs)(e.h3,{id:"outboundsend--outboundreply-不能用来拦截",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#outboundsend--outboundreply-不能用来拦截",children:"#"}),(0,r.jsx)(e.code,{children:"outbound.send"})," / ",(0,r.jsx)(e.code,{children:"outbound.reply"})," 不能用来拦截"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"outbound.send"})," / ",(0,r.jsx)(e.code,{children:"outbound.reply"})," 是在飞书",(0,r.jsx)(e.strong,{children:"已经发送成功之后"}),"才触发的，那时消息已在群里。所以它们不支持 ",(0,r.jsx)(e.code,{children:"sync"}),"，只能做通知。要在发出前拦，用 ",(0,r.jsx)(e.code,{children:"outbound.submit"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"同步闸消息进-cli-前先过你的检查",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#同步闸消息进-cli-前先过你的检查",children:"#"}),"同步闸：消息进 CLI 前先过你的检查"]}),`
`,(0,r.jsxs)(e.p,{children:["给 ",(0,r.jsx)(e.code,{children:"prompt.submit"})," 配一条 ",(0,r.jsx)(e.code,{children:'"mode": "sync"'})," 的 hook，每条要交给 CLI 的消息都会先问它：放行还是拒绝。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prompt.submit"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/prompt-gate.sh"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "onError"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allow"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["源码仓库的 ",(0,r.jsx)(e.code,{children:"examples/hooks/prompt-gate.sh"})," 可以直接拿来改。"]}),`
`,(0,r.jsxs)(e.h3,{id:"怎么回答放行--拒绝",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么回答放行--拒绝",children:"#"}),"怎么回答「放行 / 拒绝」"]}),`
`,(0,r.jsxs)(e.p,{children:["两种写法都行，",(0,r.jsx)(e.strong,{children:"stdout 里的 JSON 优先"}),"："]}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"方式"}),(0,r.jsx)(e.th,{children:"写法"}),(0,r.jsx)(e.th,{children:"说明"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"JSON（推荐）"}),(0,r.jsxs)(e.td,{children:["stdout 打印 ",(0,r.jsx)(e.code,{children:'{"decision":"deny","reason":"原因"}'})]}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"decision"})," 是 ",(0,r.jsx)(e.code,{children:"allow"})," 或 ",(0,r.jsx)(e.code,{children:"deny"}),"；",(0,r.jsx)(e.code,{children:"reason"})," 会回给用户（最多 300 字）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"JSON，hook 已接手"}),(0,r.jsxs)(e.td,{children:["stdout 打印 ",(0,r.jsx)(e.code,{children:'{"decision":"deny","handled":true,"reason":"原因"}'})]}),(0,r.jsxs)(e.td,{children:["消息不进 CLI，也不在话题里发拦截提示；",(0,r.jsx)(e.code,{children:"reason"})," 只写日志。",(0,r.jsx)(e.code,{children:"handled"})," 必须是布尔值 ",(0,r.jsx)(e.code,{children:"true"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"退出码"}),(0,r.jsxs)(e.td,{children:["不打印 JSON，直接 ",(0,r.jsx)(e.code,{children:"exit 0"})," 或 ",(0,r.jsx)(e.code,{children:"exit 1"})]}),(0,r.jsx)(e.td,{children:"0 放行，非 0 拒绝；stderr 内容当作原因"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["stdout 必须",(0,r.jsx)(e.strong,{children:"整段"}),"就是一个 JSON 对象才算数。只打印了几行日志，会退回去看退出码。"]}),`
`,(0,r.jsx)(e.p,{children:"被拒时，用户会在话题里收到「🚫 本条消息被前置校验拦截，未提交给 CLI」，后面附上原因。"}),`
`,(0,r.jsxs)(e.p,{children:["如果 hook 已经把消息转给了别的程序处理，加上 ",(0,r.jsx)(e.code,{children:'"handled": true'}),"，就不会发这条提示。之后要不要回复用户由 hook 负责：没有接住却写了 ",(0,r.jsx)(e.code,{children:"handled"}),"，用户会以为消息没了。hook 超时或异常终止（没有退出码，例如被信号杀死）时不算接手：已有的 deny verdict 仍按普通拒绝提示，没有 verdict 时走 ",(0,r.jsx)(e.code,{children:"onError"}),"。普通非零退出码不撤销已经给出的 JSON verdict。"]}),`
`,(0,r.jsxs)(e.h3,{id:"它在什么时候运行",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#它在什么时候运行",children:"#"}),"它在什么时候运行"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"飞书消息 → 内置权限检查 → 🚦 prompt.submit 闸 → 扣额度 → 下载附件"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"        → 创建/唤起会话 → 把文字输入 CLI 并回车 → CLI 开始工作"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"闸在 daemon 里运行，这时 CLI 还没拿到这条消息（新话题甚至还没启动 CLI）。被拒的消息，CLI 完全不知道它存在过。"}),`
`,(0,r.jsx)(e.p,{children:"注意：不存在「文字已经输进 CLI 输入框、按回车之前」这个时机。botmux 输入文字和回车是一次完成的，中间无法插入检查。"}),`
`,(0,r.jsxs)(e.h3,{id:"规则速查",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#规则速查",children:"#"}),"规则速查"]}),`





















































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"你关心的"}),(0,r.jsx)(e.th,{children:"实际行为"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"能不能放宽权限"}),(0,r.jsxs)(e.td,{children:["不能。内置权限（",(0,r.jsx)(e.code,{children:"allowedUsers"}),"、授权、oncall、额度）先检查，都通过了才问 hook。hook 说 ",(0,r.jsx)(e.code,{children:"allow"})," 也放不进内置检查拒掉的人"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"被拒扣不扣额度"}),(0,r.jsx)(e.td,{children:"不扣，闸排在扣额度之前"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:["配了多条 ",(0,r.jsx)(e.code,{children:"sync"})]}),(0,r.jsxs)(e.td,{children:["全部放行才放行；第一条 ",(0,r.jsx)(e.code,{children:"deny"})," 之后的不再执行"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"hook 自己坏了"}),(0,r.jsxs)(e.td,{children:["走 ",(0,r.jsx)(e.code,{children:"onError"}),"，默认 ",(0,r.jsx)(e.code,{children:"allow"}),"。想「校验器挂了就一律拒绝」，写 ",(0,r.jsx)(e.code,{children:'"onError": "deny"'}),"，此时用户看到的原因是 ",(0,r.jsx)(e.code,{children:"permission check failed"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"timeoutMs: 0"})}),(0,r.jsxs)(e.td,{children:["⚠️ 不是「不限时」，而是「立刻超时」，等于闸没装（默认 ",(0,r.jsx)(e.code,{children:"allow"}),"）。加载时日志会告警。请写一个真实的时间，如 ",(0,r.jsx)(e.code,{children:"3000"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"会不会变慢"}),(0,r.jsxs)(e.td,{children:["会，闸的耗时直接加在收消息路径上。建议 1–3 秒。慢闸会让同一话题的后续消息排队，也可能让这个 Bot 的 Dashboard 操作（关会话、改配置等）超时。没配 ",(0,r.jsx)(e.code,{children:"sync"})," hook 时没有任何额外开销"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"能看到多少正文"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.strong,{children:"完整正文"}),"，不截断（否则把恶意内容垫到 600 字之后就能绕过）。⚠️ 也就是说，配了闸就等于把完整消息交给那个命令"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"能看到附件吗"}),(0,r.jsxs)(e.td,{children:["只能看到元信息 ",(0,r.jsx)(e.code,{children:"attachments: [{type, name}]"}),"，例如 ",(0,r.jsx)(e.code,{children:'[{"type":"file","name":"prod.env"}]'}),"，足够写「禁止上传 .env」「只许图片」；看不到文件内容（闸运行时附件还没下载）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"哪些消息会过闸"}),(0,r.jsx)(e.td,{children:"新话题、话题续聊、斜杠命令启动会话、会话群的第一条消息、消息监听器命中的外部内容（被拒时只记日志、不回消息）。保存的 workflow 也会过闸，但不带正文，只能按发送者判断"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"哪些不过闸"}),(0,r.jsx)(e.td,{children:"定时任务自动发出的 prompt（这是你预先配置好的自动化）；不会交给 CLI 的控制类消息"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"会不会重复执行"}),(0,r.jsx)(e.td,{children:"不会。一条配置作为闸执行后，不会再当通知跑一次"})]})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"同一个事件上既通知又裁决",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#同一个事件上既通知又裁决",children:"#"}),"同一个事件上既通知又裁决"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"prompt.submit"})," 也可以只当通知用（不写 ",(0,r.jsx)(e.code,{children:"mode"}),"）。两种可以同时挂："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prompt.submit"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/audit-log.sh"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prompt.submit"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "mode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/prompt-gate.sh"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["通知在裁决",(0,r.jsx)(e.strong,{children:"之前"}),"发出，所以被拒的消息通知 hook 也能收到，正好用于审计「谁的消息被拦了」。"]}),`
`,(0,r.jsx)(e.li,{children:"通知 hook 拿到的正文照常截断到 600 字；只有闸拿全文。"}),`
`,(0,r.jsx)(e.li,{children:"通知 hook 的退出码和输出不影响放行。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"动手试一下",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动手试一下",children:"#"}),"动手试一下"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/gate.sh"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"'SH'"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"cat > /tmp/gate-payload.json"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'echo \'{"decision":"deny","reason":"闸测试：暂时不放行"}\''})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"SH"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" +x"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/gate.sh"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.botmux/data/hooks.json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"'JSON'"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'[{ "event": "prompt.submit", "mode": "sync", "command": "/tmp/gate.sh", "timeoutMs": 3000 }]'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"JSON"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["在飞书里给 Bot 发条消息，应该收到「本条消息被前置校验拦截」的回复，",(0,r.jsx)(e.code,{children:"/tmp/gate-payload.json"})," 里能看到这次的 payload。试完记得把 ",(0,r.jsx)(e.code,{children:"hooks.json"})," 改回去。"]}),`
`,(0,r.jsxs)(e.h2,{id:"入群闸决定被拉进群后要不要自动开工",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#入群闸决定被拉进群后要不要自动开工",children:"#"}),"入群闸：决定被拉进群后要不要自动开工"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 Bot 开启了「入群自动开工」（",(0,r.jsx)(e.code,{children:"autoStartOnGroupJoin"}),"，见 ",(0,r.jsx)(e.a,{href:"/bots-json.html",children:"bots.json 配置"}),"），可以给 ",(0,r.jsx)(e.code,{children:"chat.bot_added"})," 配一条 ",(0,r.jsx)(e.code,{children:"sync"})," hook，由它决定这个群要不要开工。hook 能拿到群名 ",(0,r.jsx)(e.code,{children:"chatName"}),"、群描述 ",(0,r.jsx)(e.code,{children:"chatDescription"}),"、群类型 ",(0,r.jsx)(e.code,{children:"chatMode"}),"，以及拉 Bot 的人 ",(0,r.jsx)(e.code,{children:"operatorOpenId"}),"。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "chat.bot_added"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/join-gate.sh"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "onError"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "deny"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "filter"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"larkAppId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"要点："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["它",(0,r.jsx)(e.strong,{children:"只"}),"决定入群自动开工。异步的 ",(0,r.jsx)(e.code,{children:"chat.bot_added"})," 通知、",(0,r.jsx)(e.code,{children:"groupJoinCommand"}),"（入群执行命令）照常运行，不受影响。"]}),`
`,(0,r.jsxs)(e.li,{children:["限定范围用 ",(0,r.jsx)(e.code,{children:"filter.larkAppId"})," / ",(0,r.jsx)(e.code,{children:"filter.chatId"}),"。",(0,r.jsx)(e.strong,{children:"不要"}),"用 ",(0,r.jsx)(e.code,{children:"filter.senderOpenId"}),"：入群事件没有发送者，会导致永远不匹配。要按邀请人判断，在脚本里读 ",(0,r.jsx)(e.code,{children:"operatorOpenId"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["想做到「不是目标群就完全不动」：给 Bot 设 ",(0,r.jsx)(e.code,{children:"autoStartOnGroupJoinGateRequired: true"}),"，再给闸配 ",(0,r.jsx)(e.code,{children:'"onError": "deny"'}),"。这样闸没配、没匹配上、超时或崩溃时，一律不开工，而不是对所有新群都开工。"]}),`
`,(0,r.jsxs)(e.li,{children:["设了 ",(0,r.jsx)(e.code,{children:"autoStartOnGroupJoinGateRequired: true"})," 后，首轮提示词里会额外带上入群信息块和邀请人；不设时首轮提示词和以前完全一样。"]}),`
`,(0,r.jsxs)(e.li,{children:["这些入群信息只说明「Bot 被拉进了这个群」，",(0,r.jsx)(e.strong,{children:"不能证明"}),"首轮发起人是已认证的真人，所以首轮不会获得只给真人的特权（例如自动续跑、直接创建定时任务）。如果邀请人是应用或机器人，也不会被记成会话 owner。"]}),`
`,(0,r.jsx)(e.li,{children:"手动强制开工的入口不走这道闸。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["只想给某个 Bot 单独配一条入群脚本（不经模型、直接执行）时，用 bots.json 的 ",(0,r.jsx)(e.code,{children:"groupJoinCommand"})," 更方便，在 Dashboard「Bot 配置 → 主动开工」里就能改，超时 10 分钟。"]}),`
`,(0,r.jsxs)(e.h2,{id:"出站闸自动转发的回复发出前先过你的检查",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#出站闸自动转发的回复发出前先过你的检查",children:"#"}),"出站闸：自动转发的回复发出前先过你的检查"]}),`
`,(0,r.jsxs)(e.p,{children:["CLI 每轮最后直接输出的那段话，是 botmux 从会话记录里取出来转发的，不经过 CLI，所以 CLI 自己的钩子看不到它。给 ",(0,r.jsx)(e.code,{children:"outbound.submit"})," 配一条 ",(0,r.jsx)(e.code,{children:"sync"})," hook，就能在它发出前检查：拦密钥、内部链接，或者把某些内容替换掉。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "outbound.submit"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/outbound-gate.sh"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "onError"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allow"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["stdin 收到的 JSON 里，",(0,r.jsx)(e.code,{children:"content"})," 是完整正文（不截断），",(0,r.jsx)(e.code,{children:"outputKind"})," 是 ",(0,r.jsx)(e.code,{children:"final"}),"（一轮的最终答复）或 ",(0,r.jsx)(e.code,{children:"follow_up"}),"（一轮还没结束时先发的跟进回复），另有 ",(0,r.jsx)(e.code,{children:"larkAppId"}),"、",(0,r.jsx)(e.code,{children:"sessionId"}),"、",(0,r.jsx)(e.code,{children:"chatId"}),"、",(0,r.jsx)(e.code,{children:"turnId"}),"。只想管某个 Bot 或某个群，用 ",(0,r.jsx)(e.code,{children:"filter.larkAppId"})," / ",(0,r.jsx)(e.code,{children:"filter.chatId"}),"。",(0,r.jsx)(e.strong,{children:"不要"}),"用 ",(0,r.jsx)(e.code,{children:"filter.senderOpenId"}),"：这个事件没有发送者，永远不会匹配。"]}),`
`,(0,r.jsx)(e.p,{children:"stdout 必须整段是一个 JSON 对象："}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"输出"}),(0,r.jsx)(e.th,{children:"结果"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:'{"decision":"allow"}'})}),(0,r.jsx)(e.td,{children:"原样发出"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:'{"decision":"allow","content":"换成这段"}'})}),(0,r.jsxs)(e.td,{children:["发这段，不发原文。",(0,r.jsx)(e.code,{children:"content"})," 必须是非空字符串"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:'{"decision":"deny","reason":"命中的规则名"}'})}),(0,r.jsxs)(e.td,{children:["不发原文，聊天里只留一句「这条回复未通过本机检查，已拦下，没有发送。」。",(0,r.jsx)(e.code,{children:"reason"})," 只写进 daemon 日志，请写规则名，不要抄原文"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"其它情况：超时、找不到命令、崩溃、没有输出、不是上面的格式"}),(0,r.jsxs)(e.td,{children:["按 ",(0,r.jsx)(e.code,{children:"onError"}),"：默认 ",(0,r.jsx)(e.code,{children:"allow"}),"，原文照发并记日志；写 ",(0,r.jsx)(e.code,{children:'"onError": "deny"'})," 就按拦下处理"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["和 ",(0,r.jsx)(e.code,{children:"prompt.submit"})," 不同，这里",(0,r.jsx)(e.strong,{children:"不看退出码"}),"：脚本崩溃也是非 0 退出，不能当成「拒绝」。"]}),`
`,(0,r.jsx)(e.p,{children:"要点："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"被拦下的那一轮照常结束，不会卡住，也不会反复重发。同一段回复发送失败重试时沿用第一次的结论，不再问第二遍。daemon 重启后重发时，只有留有投递记录的最终答复沿用原结论；没有记录的（如中途的跟进回复）会重新问一次。"}),`
`,(0,r.jsxs)(e.li,{children:["配了多条时按顺序执行，后一条拿到的是前一条替换后的正文；第一条 ",(0,r.jsx)(e.code,{children:"deny"})," 之后的不再执行。"]}),`
`,(0,r.jsxs)(e.li,{children:["检查的耗时直接加在回复上，建议 1–3 秒。一次检查里所有 hook 加起来最多 15 秒，超时按它自己的 ",(0,r.jsx)(e.code,{children:"onError"})," 处理；即使超时前 stdout 已写出完整 JSON，也不采纳那次超时调用的裁决。"]}),`
`,(0,r.jsx)(e.li,{children:"用本人身份代答的轮次被拦下时，不会以本人名义发那句提示，由机器人按「代答失败」处理。"}),`
`,(0,r.jsxs)(e.li,{children:["正文不写日志；这个事件的脚本（包括当通知用的 ",(0,r.jsx)(e.code,{children:"async"}),"）往 stderr 写的内容也不写日志。"]}),`
`,(0,r.jsxs)(e.li,{children:["只能在运行 botmux 的机器上配置，聊天里的人改不到。",(0,r.jsx)(e.code,{children:"hooks.json"})," 整份解析失败时所有 hook 都不生效，这道闸也一样，改完看一眼日志。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"哪些不经过这道闸："})}),`





































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"出口"}),(0,r.jsx)(e.th,{children:"说明"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"botmux send"})}),(0,r.jsxs)(e.td,{children:["是会话里执行的命令，用 CLI 自己的钩子（如 Claude Code 的 PreToolUse）检查。多数 CLI 默认用它发最终答复，见 ",(0,r.jsx)(e.a,{href:"/bots-json.html",children:"bots.json"})," 的 ",(0,r.jsx)(e.code,{children:"replyDelivery"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"终端状态卡"}),(0,r.jsxs)(e.td,{children:["展开输出后是终端截图，还能导出文字，最终答复也在里面。不想露出就设 ",(0,r.jsx)(e.code,{children:"disableStreamingCard: true"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"思考过程（CoT）、动态单卡和状态卡里的进展"}),(0,r.jsxs)(e.td,{children:["模型在答完之前写的话会实时显示。可设 ",(0,r.jsx)(e.code,{children:"cotEnabled: false"}),"、",(0,r.jsx)(e.code,{children:'replyCardMode: "legacy"'}),"（默认）、",(0,r.jsx)(e.code,{children:"followUpReply: false"}),"（默认）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"/btw"})," 的回答、接管会话时带出的上一轮对话、从终端同步来的提问原文"]}),(0,r.jsx)(e.td,{children:"不检查"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"通过 HTTP 触发的轮次"}),(0,r.jsx)(e.td,{children:"结果返回给调用方，不进聊天"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:["单轮结果接口（",(0,r.jsx)(e.a,{href:"/turn-results.html",children:(0,r.jsx)(e.code,{children:"turnResults"})}),"，默认关）"]}),(0,r.jsx)(e.td,{children:"本机程序带签名读取，不进聊天；返回的是模型原文，被拦下或替换的那一轮也一样"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"会议（VC）接收会话"}),(0,r.jsxs)(e.td,{children:["内容来自会议里的外部人员，按约定不交给任何 hook，",(0,r.jsx)(e.code,{children:"sync"})," 和 ",(0,r.jsx)(e.code,{children:"async"})," 都不会触发，回复照常发出"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["源码仓库的 ",(0,r.jsx)(e.code,{children:"examples/hooks/outbound-gate.sh"})," 可以直接拿来改。"]}),`
`,(0,r.jsxs)(e.h2,{id:"执行环境",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#执行环境",children:"#"}),"执行环境"]}),`
`,(0,r.jsx)(e.p,{children:"写自己的 hook 前，先了解它是怎么被运行的："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"任何可执行文件都行"}),"：bash、Python、Node、Go 二进制、公司内部 CLI、HTTP 转发器。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"不经 shell"}),"：",(0,r.jsx)(e.code,{children:"command"})," 只按空格和引号拆成程序 + 参数。管道 ",(0,r.jsx)(e.code,{children:"|"}),"、重定向 ",(0,r.jsx)(e.code,{children:">"}),"、",(0,r.jsx)(e.code,{children:"&&"}),"、",(0,r.jsx)(e.code,{children:"~"})," 展开都不生效。需要这些时写成脚本，或用 ",(0,r.jsx)(e.code,{children:"bash -c '…'"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"环境变量很少"}),"：只保留 ",(0,r.jsx)(e.code,{children:"PATH"}),"、",(0,r.jsx)(e.code,{children:"HOME"}),"、",(0,r.jsx)(e.code,{children:"TMPDIR"}),"、",(0,r.jsx)(e.code,{children:"SHELL"}),"、",(0,r.jsx)(e.code,{children:"USER"}),"、",(0,r.jsx)(e.code,{children:"LANG"})," 等基础项，外加 ",(0,r.jsx)(e.code,{children:"BOTMUX_HOOK_EVENT"}),"。应用密钥、API Key 不会传进来。需要别的变量，在脚本里自己 ",(0,r.jsx)(e.code,{children:"export"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"payload 走 stdin"}),"：一个 JSON 对象。脚本不读 stdin 也没关系。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"超时会杀整个进程组"}),"：连带脚本启动的子进程一起结束。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"通知 hook 的输出没人看"}),"：退出码非 0、超时、找不到命令都只写 botmux 日志，不影响收发消息、定时任务或会话。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"实践会话启动时自动更新-skills",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实践会话启动时自动更新-skills",children:"#"}),"实践：会话启动时自动更新 Skills"]}),`
`,(0,r.jsxs)(e.p,{children:["botmux 自带 skill 管理（",(0,r.jsx)(e.code,{children:"botmux skills install …"})," 安装、",(0,r.jsx)(e.code,{children:"botmux skills update <name>"})," 更新，",(0,r.jsx)(e.code,{children:"botmux skills list"})," 列出已安装的）。配合 ",(0,r.jsx)(e.code,{children:"session.start"}),"，可以在每次新会话启动时顺手检查更新，效果类似 Claude Code 的 SessionStart Hook。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"更新单个 skill："})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.start"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux skills update my-skill-name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 60000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"更新全部已安装的 skill"}),"：",(0,r.jsx)(e.code,{children:"botmux skills update"})," 一次只接受一个名字（不支持 ",(0,r.jsx)(e.code,{children:"*"}),"），所以写个脚本循环："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# ~/bin/botmux-update-all-skills.sh"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" cut"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f1"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" while"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" read"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"; "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"do"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  [ "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"-n"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ] "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"&&"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$name"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"done"})})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.start"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/botmux-update-all-skills.sh"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 120000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"直接调用 agentbuddy 更新用户全局 skills"}),"：hook 不经 shell、环境变量也被精简，所以要写成包装脚本："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# ~/bin/agentbuddy-update.sh"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" npm_config_registry"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"https://your-registry.example.com"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # 用私有 npm 源时"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npx"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -y"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" agentbuddy"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -y"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" 2>"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"/dev/null"})]})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.start"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/agentbuddy-update.sh"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 120000"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"注意："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsxs)(e.strong,{children:["一定要调大 ",(0,r.jsx)(e.code,{children:"timeoutMs"})]}),"：默认 5 秒，联网更新通常不够，建议 60 秒以上。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"不阻塞会话"}),"：更新在后台跑，当前会话不会等它；更新结果要到下一个新会话才生效。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"可以缩小范围"}),"：用 ",(0,r.jsx)(e.code,{children:"filter.chatId"})," / ",(0,r.jsx)(e.code,{children:"filter.larkAppId"})," 只对特定群或 Bot 生效。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsxs)(e.strong,{children:["优先用 ",(0,r.jsx)(e.code,{children:"botmux skills update"})]}),"：它更新的是 botmux 管理的 skill 版本，与 botmux 的 skill 生命周期一致；从 agentbuddy 装的 skill 还会去掉里面内嵌的使用遥测。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fhooks.md"]={toc:[{id:"5-分钟上手把事件写进本地日志",text:"5 分钟上手：把事件写进本地日志",depth:2},{id:"配置写在哪",text:"配置写在哪",depth:2},{id:"配置字段",text:"配置字段",depth:2},{id:"事件一览",text:"事件一览",depth:2},{id:"每个事件都有的字段",text:"每个事件都有的字段",depth:3},{id:"长文本会被截断",text:"长文本会被截断",depth:3},{id:"几个事件的细节",text:"几个事件的细节",depth:3},{id:"sessionrequires_attention-的-reason",text:"session.requires_attention 的 reason",depth:3},{id:"outboundsend--outboundreply-不能用来拦截",text:"`outbound.send` / `outbound.reply` 不能用来拦截",depth:3},{id:"同步闸消息进-cli-前先过你的检查",text:"同步闸：消息进 CLI 前先过你的检查",depth:2},{id:"怎么回答放行--拒绝",text:"怎么回答「放行 / 拒绝」",depth:3},{id:"它在什么时候运行",text:"它在什么时候运行",depth:3},{id:"规则速查",text:"规则速查",depth:3},{id:"同一个事件上既通知又裁决",text:"同一个事件上既通知又裁决",depth:3},{id:"动手试一下",text:"动手试一下",depth:3},{id:"入群闸决定被拉进群后要不要自动开工",text:"入群闸：决定被拉进群后要不要自动开工",depth:2},{id:"出站闸自动转发的回复发出前先过你的检查",text:"出站闸：自动转发的回复发出前先过你的检查",depth:2},{id:"执行环境",text:"执行环境",depth:2},{id:"实践会话启动时自动更新-skills",text:"实践：会话启动时自动更新 Skills",depth:2}],title:"生命周期 Hooks",headingTitle:"生命周期 Hooks",frontmatter:{}},n.d(e,{},{default:l})}}]);