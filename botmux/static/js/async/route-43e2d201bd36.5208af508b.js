"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["xb"],{b0(e,s,r){r.N(s);var d=r.r("A"),n=r.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"faq--排错",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq--排错",children:"#"}),"FAQ / 排错"]}),`
`,(0,d.jsxs)(s.blockquote,{children:[`
`,(0,d.jsxs)(s.p,{children:["汇总自 README 和交流群里的高频问题，持续补充。更多坑见 ",(0,d.jsx)(s.a,{href:"/pitfalls.html",children:"常见踩坑"}),"。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"本页按主题分组："}),`

























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"想解决"}),(0,d.jsx)(s.th,{children:"看这里"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"机器人不回、别人用不了、结果没发出来"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%B8%8D%E5%9B%9E%E5%A4%8D%E6%80%8E%E4%B9%88%E6%8E%92%E6%9F%A5",children:"机器人不回复"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"授权、@ 策略、拉群"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#%E6%9D%83%E9%99%90%E4%B8%8E-",children:"权限与 @"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"重启、休眠、打断、目录、手机终端打不开"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#%E4%BC%9A%E8%AF%9D",children:"会话"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"登录报错、升级、字体、wrapper"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#%E5%AE%89%E8%A3%85%E4%B8%8E%E7%8E%AF%E5%A2%83",children:"安装与环境"})})]})]})]}),`
`,(0,d.jsxs)(s.h2,{id:"机器人不回复怎么排查",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#机器人不回复怎么排查",children:"#"}),"机器人不回复怎么排查？"]}),`
`,(0,d.jsxs)(s.p,{children:["先按",(0,d.jsx)(s.strong,{children:"症状"}),"对号入座，不同症状根因不同："]}),`



































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"症状"}),(0,d.jsx)(s.th,{children:"大概率原因"}),(0,d.jsx)(s.th,{children:"跳转"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["发消息",(0,d.jsx)(s.strong,{children:"完全没反应"}),"（连表情都没有）"]}),(0,d.jsx)(s.td,{children:"事件订阅、发版或长连接没通"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#a-%E5%AE%8C%E5%85%A8%E6%94%B6%E4%B8%8D%E5%88%B0%E6%B6%88%E6%81%AF",children:"A. 完全收不到消息"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["只有",(0,d.jsx)(s.strong,{children:"我（owner）"}),"能触发，别人 @ 它弹授权卡或不回"]}),(0,d.jsx)(s.td,{children:"别人没有对话权"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#b-%E5%88%AB%E4%BA%BA%E7%94%A8%E4%B8%8D%E4%BA%86",children:"B. 别人用不了"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["群里",(0,d.jsx)(s.strong,{children:"必须 @ 才回"}),"，想免 @"]}),(0,d.jsx)(s.td,{children:"群的 @ 策略"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#b-%E5%88%AB%E4%BA%BA%E7%94%A8%E4%B8%8D%E4%BA%86",children:"B. 别人用不了"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["卡片显示「工作中」，终端里有输出，但",(0,d.jsx)(s.strong,{children:"结果没发到飞书"})]}),(0,d.jsxs)(s.td,{children:["send 模式下模型没调用 ",(0,d.jsx)(s.code,{children:"botmux send"}),"，或开启「自动转发最终回复」后没采集到会话记录"]}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#c-%E7%BB%88%E7%AB%AF%E6%9C%89%E8%BE%93%E5%87%BA%E4%BD%86%E6%B2%A1%E5%8F%91%E9%A3%9E%E4%B9%A6",children:"C. 终端有输出但没发飞书"})})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["会话",(0,d.jsx)(s.strong,{children:"起不来"}),"，首条消息报 ",(0,d.jsx)(s.code,{children:"zsh: parse error"})]}),(0,d.jsx)(s.td,{children:"登录 shell 的启动文件切了 shell"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.a,{href:"#%E4%BC%9A%E8%AF%9D%E8%B5%B7%E4%B8%8D%E6%9D%A5",children:"会话起不来"})})]})]})]}),`
`,(0,d.jsxs)(s.h3,{id:"a-完全收不到消息",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-完全收不到消息",children:"#"}),"A. 完全收不到消息"]}),`
`,(0,d.jsx)(s.p,{children:"按顺序检查（PersonalAgent 默认已配好，一般不用动）："}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"事件订阅"}),"：开放平台 → 事件与回调，订阅 ",(0,d.jsx)(s.code,{children:"im.message.receive_v1"})," 和 ",(0,d.jsx)(s.code,{children:"card.action.trigger"}),"，方式选「长连接（WebSocket）」，并确认 daemon 在运行。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"机器人能力"}),"：开放平台 → 应用功能 → 机器人，已开通。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"发版"}),"：应用要创建并发布过版本（可用范围选「仅自己可见」会自动通过）。改了权限或事件后，",(0,d.jsx)(s.strong,{children:"必须重新发版"}),"才生效。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"长连接被占"}),"：确认没有别的程序在用同一个应用的长连接。"]}),`
`,(0,d.jsxs)(s.li,{children:["都确认后，在干净的 shell 里执行 ",(0,d.jsx)(s.code,{children:"botmux restart"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.blockquote,{children:[`
`,(0,d.jsxs)(s.p,{children:["想让 agent 帮你查，见 ",(0,d.jsx)(s.a,{href:"/pitfalls.html",children:"常见踩坑"})," 里的「排查通用手法」：用 ",(0,d.jsx)(s.code,{children:"botmux logs"})," 找到启动命令在本地复现，再用 Web 终端看真实报错。"]}),`
`]}),`
`,(0,d.jsxs)(s.h4,{id:"manual-open-platform-setup",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#manual-open-platform-setup",children:"#"}),"手动补全开放平台配置"]}),`
`,(0,d.jsx)(s.p,{children:"以下情况需要自己去开放平台补配置："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["setup 加了 ",(0,d.jsx)(s.code,{children:"botmux setup --no-open-platform-auto"}),"，明确跳过自动配置；"]}),`
`,(0,d.jsx)(s.li,{children:"自动配置失败。"}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["setup 会列出要补的几项和对应链接：开启机器人能力、配置长连接事件订阅、导入权限、配置重定向 URL、创建并发布版本。完整权限清单写在 ",(0,d.jsx)(s.code,{children:"~/.botmux/lark-scopes.json"}),"；Lark 国际版写在 ",(0,d.jsx)(s.code,{children:"~/.botmux/lark-scopes.lark.json"}),"，已去掉 Lark 后台批量导入不接受的权限，导入时用这份。可用范围选「仅自己可见」，版本一般会自动通过审核。普通消息必需的机器人能力、",(0,d.jsx)(s.code,{children:"im.message.receive_v1"}),"、",(0,d.jsx)(s.code,{children:"card.action.trigger"})," 和发版检查见上面的清单。"]}),`
`,(0,d.jsxs)(s.h4,{id:"ai-diagnostics",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-diagnostics",children:"#"}),"让 AI 做只读诊断"]}),`
`,(0,d.jsx)(s.p,{children:"可以让已安装的 AI CLI 帮你读状态和日志、给出最可能原因。先把排查任务存成变量："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsx)(s.code,{children:(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"DIAG"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'botmux 在飞书群收不到消息，请只读排查（别改任何东西），依次执行并给出最可能原因+修复步骤：botmux status（daemon 在跑吗）；botmux logs --lines 150 --no-follow（找 WebSocket 连接失败、token 鉴权、权限报错 401/403/411/400、CLI spawn 失败）；cat ~/.botmux/bots.json（确认 AppID/Secret/CLI 配置）；判断长连接是否被公司网/代理/防火墙挡住。最后给结论。'"})]})})})}),`
`,(0,d.jsx)(s.p,{children:"再按你安装的 CLI 选一条运行："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsxs)(s.code,{children:[(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"claude"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --allowedTools"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bash"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Claude Code"})]}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"codex"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                         # Codex"})]}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"coco"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -p"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --yolo"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                    # TRAE CLI 1.0 / CoCo（旧版）"})]}),`
`,(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cursor-agent"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$DIAG"'}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                    # Cursor"})]})]})})}),`
`,(0,d.jsxs)(s.p,{children:["这些都是非交互模式，跑完直接打印结论。",(0,d.jsx)(s.code,{children:"--allowedTools"})," / ",(0,d.jsx)(s.code,{children:"--yolo"})," 只是让 agent 能执行命令读日志。"]}),`
`,(0,d.jsxs)(s.p,{children:["手动排查时，先看 ",(0,d.jsx)(s.code,{children:"botmux status"}),"；改过配置就执行 ",(0,d.jsx)(s.code,{children:"botmux restart"}),"。权限不全或用了旧应用建的机器人时，建议用最新 ",(0,d.jsx)(s.code,{children:"botmux setup"})," 扫码重建；长连接出不去时，",(0,d.jsx)(s.code,{children:"botmux logs"})," 通常会有连接错误。更多见",(0,d.jsx)(s.a,{href:"/pitfalls.html",children:"常见踩坑"}),"。"]}),`
`,(0,d.jsxs)(s.h4,{id:"optional-events",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#optional-events",children:"#"}),"可选事件：编辑补 @、撤回同步、群解散"]}),`
`,(0,d.jsxs)(s.p,{children:["下面几个事件缺了",(0,d.jsx)(s.strong,{children:"不影响普通消息"}),"，只影响对应的小功能。新建的机器人会自动订阅；老机器人在启动时，botmux 会借本机已有的开放平台登录状态尝试补上。"]}),`





















`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"事件"}),(0,d.jsx)(s.th,{children:"用途"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"im.message.updated_v1"})}),(0,d.jsx)(s.td,{children:"编辑一条之前没 @ 机器人的消息、补上 @ 后触发任务"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"im.message.recalled_v1"})}),(0,d.jsxs)(s.td,{children:["群聊上下文共享（",(0,d.jsx)(s.code,{children:"/context-sharing"}),"）里，撤回的消息同步从记录中标记掉。只在开了这个功能时才会去补"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"im.chat.disbanded_v1"})}),(0,d.jsxs)(s.td,{children:["群被解散后，结束机器人在这个群里的会话（和 ",(0,d.jsx)(s.code,{children:"/close"})," 一样，之后还能恢复，不删 worktree）。缺了的话，要等 daemon 下次重启时才会把这些会话关掉"]})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"注意："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["启动时补订阅只会在现有的长连接配置里加事件，",(0,d.jsx)(s.strong,{children:"不会"}),"改接收方式、改权限或发布版本。日志里「更新请求成功」不代表已经生效。正式应用请到开放平台检查待发布的改动、发布版本，再找一条没触发过的消息编辑补 @ 验证。"]}),`
`,(0,d.jsxs)(s.li,{children:["如果发送者是靠「团队成员」身份获得发言权限的，编辑消息还要查通讯录拿到对方的 ",(0,d.jsx)(s.code,{children:"union_id"}),"。这需要应用有通讯录读取权限（默认权限清单里有 ",(0,d.jsx)(s.code,{children:"contact:user.id:readonly"}),"），且对方在应用可见范围内。查不到时只按消息原作者的 ",(0,d.jsx)(s.code,{children:"open_id"})," 判断权限，不会借用编辑人的身份。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"b-别人用不了",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#b-别人用不了",children:"#"}),"B. 别人用不了"]}),`
`,(0,d.jsx)(s.p,{children:"botmux 的权限分两层："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"对话权"}),"：谁能跟它说话。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"操作权"}),"：谁能用 ",(0,d.jsx)(s.code,{children:"/cd"}),"、",(0,d.jsx)(s.code,{children:"/restart"}),"、",(0,d.jsx)(s.code,{children:"/close"})," 这类管理命令、点卡片按钮。"]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["默认只有 ",(0,d.jsx)(s.code,{children:"allowedUsers"})," 名单里的人有对话权，别人 @ 它会被拦，并给 owner 发一张授权申请卡。",(0,d.jsx)(s.strong,{children:"把 bot 拉进群不会自动授权任何人。"})]}),`

































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"想做"}),(0,d.jsx)(s.th,{children:"这样做"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"让整个群都能用"}),(0,d.jsxs)(s.td,{children:["群里发 ",(0,d.jsx)(s.code,{children:"@bot /grant"}),"，或在 Dashboard「群组管理」里打开群的管理弹窗，点「整群授权」"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"只给某个人试用"}),(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"@bot /grant @某人"}),"，默认 3 条消息 / 1 小时，卡片上可改"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"一次给多个人授权"}),(0,d.jsx)(s.td,{children:"Dashboard 群成员列表多选，批量授权（最多 50 人）"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"群里不 @ 也能回"}),(0,d.jsxs)(s.td,{children:["用 ",(0,d.jsx)(s.code,{children:"/mention-mode"})," 改 @ 策略，见下文 ",(0,d.jsx)(s.a,{href:"#%E4%B8%BA%E4%BB%80%E4%B9%88%E7%BE%A4%E9%87%8C%E5%BF%85%E9%A1%BB--%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E4%B8%8D%E8%83%BD%E5%85%8D-",children:"能不能免 @"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"值班答疑，每个工单一个群"}),(0,d.jsxs)(s.td,{children:["用 ",(0,d.jsx)(s.a,{href:"/oncall.html",children:"Oncall 模式"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"拉黑某人"}),(0,d.jsxs)(s.td,{children:["Dashboard「Bot 配置」里的黑名单 ",(0,d.jsx)(s.code,{children:"blockedUsers"}),"，群聊和私聊都会拦，也不再弹申请卡"]})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["完整规则见 ",(0,d.jsx)(s.a,{href:"/permissions.html",children:"权限与授权"}),"。"]}),`
`,(0,d.jsxs)(s.h3,{id:"c-终端有输出但没发飞书",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#c-终端有输出但没发飞书",children:"#"}),"C. 终端有输出但没发飞书"]}),`
`,(0,d.jsx)(s.p,{children:"终端里打印出来的内容不等于发到了飞书。先看这个 bot 的回复方式："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"默认（send）模式"}),"（除 Doubao 外所有 CLI 的默认）：模型必须执行 ",(0,d.jsx)(s.code,{children:"botmux send"}),`，群里才看得到。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["每条都要带 ",(0,d.jsx)(s.code,{children:"--mention-back"}),"、",(0,d.jsx)(s.code,{children:"--mention"}),"、",(0,d.jsx)(s.code,{children:"--no-mention"})," 三者之一，否则会报错、不发送。"]}),`
`,(0,d.jsxs)(s.li,{children:["只用 ",(0,d.jsx)(s.code,{children:"echo"})," / ",(0,d.jsx)(s.code,{children:"print"}),"，或者忘了调 ",(0,d.jsx)(s.code,{children:"botmux send"}),"，就什么都不会发出。"]}),`
`,(0,d.jsxs)(s.li,{children:["多行内容用 heredoc 传，别写成 ",(0,d.jsx)(s.code,{children:'"第一行\\n第二行"'}),"。"]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"自动转发最终回复"}),"（",(0,d.jsx)(s.code,{children:'replyDelivery: "transcript"'}),"，按需显式开启，Doubao 默认开启）：botmux 从 CLI 的会话记录里取本轮最后的回答发出去。没发出来，通常是会话记录没采集到——群里会有「botmux 没读到这一轮」之类的提示，打开 Web 终端看结果；也可以用 ",(0,d.jsx)(s.code,{children:"/botconfig set replyDelivery send"})," 改回让模型自己发。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"另外两种情况也不需要模型自己发："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:(0,d.jsx)(s.code,{children:"codex-app"})}),"（Codex App 协议）：最终回复由 botmux 自动转发。常规回复别再调 ",(0,d.jsx)(s.code,{children:"botmux send"}),"，否则会发两遍；只在中途推进度、发附件、跨 bot @ 时才用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"零注入模式"}),"（",(0,d.jsx)(s.code,{children:'promptInjection: "none"'}),"）：botmux 从 CLI 的对话记录里自动取最终回答发回飞书，见 ",(0,d.jsx)(s.a,{href:"/bots-json.html",children:"bots.json 配置"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"权限与-",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限与-",children:"#"}),"权限与 @"]}),`
`,(0,d.jsxs)(s.h3,{id:"权限怎么分谁能操作",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限怎么分谁能操作",children:"#"}),"权限怎么分？谁能操作？"]}),`



































`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"来源"}),(0,d.jsx)(s.th,{children:"给的权限"}),(0,d.jsx)(s.th,{children:"说明"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"allowedUsers"})}),(0,d.jsx)(s.td,{children:"操作权 + 对话权"}),(0,d.jsxs)(s.td,{children:["owner 和管理员。能用管理命令、点按钮，改 ",(0,d.jsx)(s.code,{children:"/card"})," ",(0,d.jsx)(s.code,{children:"/cot"})," ",(0,d.jsx)(s.code,{children:"/mention-mode"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"allowedChatGroups"}),"（",(0,d.jsx)(s.code,{children:"@bot /grant"}),"）"]}),(0,d.jsx)(s.td,{children:"对话权"}),(0,d.jsx)(s.td,{children:"整群，不限额、不过期"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"Oncall 群"}),(0,d.jsx)(s.td,{children:"对话权"}),(0,d.jsx)(s.td,{children:"整群放行，并把群绑定到一个工作目录"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"chatGrants"})," / ",(0,d.jsx)(s.code,{children:"globalGrants"}),"（",(0,d.jsx)(s.code,{children:"/grant @某人"}),"）"]}),(0,d.jsx)(s.td,{children:"对话权"}),(0,d.jsx)(s.td,{children:"按人，默认 3 条 / 1 小时"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"blockedUsers"})}),(0,d.jsx)(s.td,{children:"全部拒绝"}),(0,d.jsx)(s.td,{children:"优先于上面所有放行规则"})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["额度、有效期和申请卡的细节见 ",(0,d.jsx)(s.a,{href:"/permissions.html",children:"权限与授权"}),"。"]}),`
`,(0,d.jsxs)(s.h3,{id:"怎么让整个群都能用",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么让整个群都能用",children:"#"}),"怎么让整个群都能用？"]}),`
`,(0,d.jsxs)(s.p,{children:["在群里发 ",(0,d.jsx)(s.code,{children:"@bot /grant"}),"（等同于 ",(0,d.jsx)(s.code,{children:"/grant all"}),"）："]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["这个群会加入 ",(0,d.jsx)(s.code,{children:"allowedChatGroups"}),"，群里所有人马上能对话，不限条数、不过期。"]}),`
`,(0,d.jsx)(s.li,{children:"新成员自动生效，退群的人自动失去权限。"}),`
`,(0,d.jsx)(s.li,{children:"话题群按整个群生效，覆盖群里所有话题。"}),`
`,(0,d.jsxs)(s.li,{children:["收回用 ",(0,d.jsx)(s.code,{children:"@bot /revoke"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["Dashboard「群组管理」的群管理弹窗里也有「整群授权」按钮。注意它只给对话权，操作权仍然只在 ",(0,d.jsx)(s.code,{children:"allowedUsers"}),"。"]}),`
`,(0,d.jsxs)(s.h3,{id:"只想让某人先试几条怎么配",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只想让某人先试几条怎么配",children:"#"}),"只想让某人先试几条怎么配？"]}),`
`,(0,d.jsxs)(s.p,{children:["发 ",(0,d.jsx)(s.code,{children:"@bot /grant @某人"}),"，bot 会回一张授权卡，默认",(0,d.jsx)(s.strong,{children:"每人 3 条 / 1 小时"}),"。"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["想直接指定条数：",(0,d.jsx)(s.code,{children:"@bot /grant @某人 20"}),"。"]}),`
`,(0,d.jsx)(s.li,{children:"有效期可选 1 小时、8 小时、1 天、7 天、永久；额度留空表示不限。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"oncall-和-grant-有什么区别",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#oncall-和-grant-有什么区别",children:"#"}),"Oncall 和 ",(0,d.jsx)(s.code,{children:"/grant"})," 有什么区别？"]}),`
`,(0,d.jsx)(s.p,{children:"两者都只给对话权、都不限额。区别在于工作目录："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"/oncall bind <目录>"})," 会把群绑定到一个目录，新话题跳过选仓库，直接开工。适合值班答疑。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"/grant"})," 只放开对话，不绑目录。适合让群成员在已经选好仓库的话题里提问。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"为什么群里必须--机器人能不能免-",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么群里必须--机器人能不能免-",children:"#"}),"为什么群里必须 @ 机器人？能不能免 @？"]}),`
`,(0,d.jsxs)(s.p,{children:["默认策略是 ",(0,d.jsx)(s.code,{children:"always"}),"：群里只有明确 @ 它才回，避免多个 bot、多个人的群里抢答。群里发 ",(0,d.jsx)(s.code,{children:"/mention-mode"})," 可以改："]}),`

























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"模式"}),(0,d.jsx)(s.th,{children:"效果"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"always"}),"（默认）"]}),(0,d.jsx)(s.td,{children:"必须 @"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"topic"})}),(0,d.jsx)(s.td,{children:"在它自己的话题里回复免 @"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"never"})}),(0,d.jsx)(s.td,{children:"全群免 @"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"ambient"})}),(0,d.jsx)(s.td,{children:"免 @，但有人点名别人时它不插话"})]})]})]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"修改需要操作权，只能在普通群设置。"}),`
`,(0,d.jsxs)(s.li,{children:["「1 个人 + 1 个 bot」的群默认免 @，这个例外可以用 ",(0,d.jsx)(s.code,{children:"soloGroupMentionBypass"})," 关掉。"]}),`
`,(0,d.jsxs)(s.li,{children:["另有几种免 @ 的例外（消息监听器、免 @ 命令等），完整说明见 ",(0,d.jsx)(s.a,{href:"/mention-mode.html",children:"@ 策略"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"多个机器人怎么协作",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个机器人怎么协作",children:"#"}),"多个机器人怎么协作？"]}),`
`,(0,d.jsx)(s.p,{children:"默认就支持，把要协作的 bot 拉进同一个群即可："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"群里只有你和一个 bot：直接说话，不用 @。"}),`
`,(0,d.jsx)(s.li,{children:"多个 bot 或多个人的群：@ 你想交给的那个 bot。"}),`
`,(0,d.jsx)(s.li,{children:"bot 之间接力（比如一个写、一个 review）：由 bot 互相 @ 触发，你只需把活交给第一个。"}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["详见 ",(0,d.jsx)(s.a,{href:"/multi-bot.html",children:"多机器人协作"}),"。"]}),`
`,(0,d.jsxs)(s.h3,{id:"能禁止别人把-bot-拉进群吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能禁止别人把-bot-拉进群吗",children:"#"}),"能禁止别人把 bot 拉进群吗？"]}),`
`,(0,d.jsx)(s.p,{children:"不能在 botmux 里禁止。「谁能把机器人加进群」由飞书平台控制（应用可用范围、群机器人添加权限）。bot 这边能做的是："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"拉进群也不自动开工"}),"：Dashboard「Bot 配置 → 主动开工」里关掉「被拉进新群自动开工」（",(0,d.jsx)(s.code,{children:"autoStartOnGroupJoin"}),"）。即使开着，也要求群里至少有一个 ",(0,d.jsx)(s.code,{children:"allowedUsers"})," 里的人。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"保持限制"}),"：拉群不等于授权，没权限的人 @ 它会被拦，owner 收到申请卡。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"不把 owner 拉进新群"}),"：bot 被拉进新群时默认会把 owner 也拉进去（",(0,d.jsx)(s.code,{children:"autoInviteOwnerOnGroupAdd"}),"）。告警或 oncall 平台批量建群、不想打扰 owner 时，可以在「Bot 配置 → 主动开工」关掉「自动拉管理员进群」，或发 ",(0,d.jsx)(s.code,{children:"/botconfig set autoInviteOwnerOnGroupAdd off"}),"，或改 ",(0,d.jsx)(s.code,{children:"bots.json"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"把-bot-拉进新群能看之前的聊天记录吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#把-bot-拉进新群能看之前的聊天记录吗",children:"#"}),"把 bot 拉进新群，能看之前的聊天记录吗？"]}),`
`,(0,d.jsx)(s.p,{children:"能。直接跟它说「看下历史聊天」，或者引用某条消息。前提是飞书应用的权限开全（包括读取群消息）。"}),`
`,(0,d.jsxs)(s.h3,{id:"普通群消息太多能改成话题群吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#普通群消息太多能改成话题群吗",children:"#"}),"普通群消息太多，能改成话题群吗？"]}),`
`,(0,d.jsx)(s.p,{children:"能，但要群主或群管理员操作：群设置 → 群管理 → 群消息形式 → 选「话题消息」。机器人没法替你改群设置。"}),`
`,(0,d.jsxs)(s.h2,{id:"会话",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话",children:"#"}),"会话"]}),`
`,(0,d.jsxs)(s.h3,{id:"daemon-重启会丢上下文吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#daemon-重启会丢上下文吗",children:"#"}),"daemon 重启会丢上下文吗？"]}),`
`,(0,d.jsxs)(s.p,{children:["用默认的 tmux 后端就不会。CLI 一直跑在 tmux 里，",(0,d.jsx)(s.code,{children:"botmux restart"})," 之后下一条消息会自动接回原来的进程。"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["没装 tmux 时，botmux ",(0,d.jsx)(s.strong,{children:"不会"}),"悄悄改用 pty，而是弹卡片让你先装 tmux。"]}),`
`,(0,d.jsxs)(s.li,{children:["只有显式配置 ",(0,d.jsx)(s.code,{children:"BACKEND_TYPE=pty"}),"（或单个 bot 配 ",(0,d.jsx)(s.code,{children:'backendType: "pty"'}),"）才会用 pty。pty 会话",(0,d.jsx)(s.strong,{children:"扛不过 daemon 重启"}),"，重启后要重新拉起。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"cli-中途被重启进行中的工作会怎样",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-中途被重启进行中的工作会怎样",children:"#"}),"CLI 中途被重启，进行中的工作会怎样？"]}),`
`,(0,d.jsx)(s.p,{children:"CLI 意外退出（崩溃、tmux server 掉线等）后，botmux 会用原来的上下文重新拉起它，并读旧进程留下的对话记录（transcript），检查有没有被打断的工作："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"上一轮还没做完"}),"，比如 review 做到一半；"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"后台任务跟着旧进程一起没了"}),"，比如 Claude Code 的后台命令、Monitor、后台子代理。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"如果有，恢复后的 CLI 会先收到一段说明（刚重启过、哪些后台任务中断了、请核对后继续），话题里也会出现一条提示。没有被打断的工作就什么都不发。"}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"休眠后或 daemon 重启后冷启动时也会做同样的检查，说明会放在下一条消息前面交给 CLI。像 Pi 这样把首条消息放进启动参数的 CLI，只发话题提示。"}),`
`,(0,d.jsx)(s.li,{children:"只看对话记录，不读屏幕。目前支持 Claude Code，以及 Pi、Codex 等有结构化记录的 CLI（这些只判断回合是否做完）。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsx)(s.strong,{children:"没送进 CLI 的消息不会丢："})}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"首条消息作为启动参数交给 CLI、CLI 还没开始处理就退出了的，重启后会重新输入一次。"}),`
`,(0,d.jsx)(s.li,{children:"daemon 重启时还排在队列里的消息，会由同一会话的下一个 worker 补投。"}),`
`,(0,d.jsx)(s.li,{children:"超过 24 小时的消息不再补投，改为在话题里说明没送达；补投途中又遇到重启、无法确认是否送达的，也会说明。"}),`
`,(0,d.jsx)(s.li,{children:"已经送进 CLI、CLI 也开始处理了的消息，重启后不会再输入一遍，而是用上面的说明提醒它接着做。只有重启后只能开新会话、旧上下文没了时，才会重新输入。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"会话不关会一直占内存吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话不关会一直占内存吗",children:"#"}),"会话不关会一直占内存吗？"]}),`
`,(0,d.jsx)(s.p,{children:"不会无限增长。每个 bot 有两道自动回收，被回收的会话叫「休眠」：CLI 进程退出、释放内存，但话题还在，下一条消息会从磁盘记录恢复上下文（通常几秒）。"}),`




















`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"规则"}),(0,d.jsx)(s.th,{children:"默认"}),(0,d.jsx)(s.th,{children:"在哪改"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"最大常驻会话数：超出后，最久没用的会话自动休眠"}),(0,d.jsx)(s.td,{children:"30"}),(0,d.jsxs)(s.td,{children:["Dashboard「Bot 配置 → 会话常驻上限」，或 ",(0,d.jsx)(s.code,{children:"bots.json"})," 的 ",(0,d.jsx)(s.code,{children:"maxLiveWorkers"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"空闲自动休眠：持续空闲超过 N 分钟就休眠"}),(0,d.jsx)(s.td,{children:"关闭"}),(0,d.jsxs)(s.td,{children:["同一处的「空闲自动休眠（分钟）」，或 ",(0,d.jsx)(s.code,{children:"bots.json"})," 的 ",(0,d.jsx)(s.code,{children:"idleSuspendMinutes"})]})]})]})]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"正在出答案的会话不会被打断。"}),`
`,(0,d.jsx)(s.li,{children:"主回合已结束、但后台任务还在跑的会话（卡片显示「⏳ 主回合已结束 · 后台子任务运行中」）也不会被休眠，因为休眠会杀掉这些任务，恢复后也找不回来。"}),`
`,(0,d.jsx)(s.li,{children:"接管的外部终端（adopt）和不能恢复的会话不受影响。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"想手动清理："}),`

























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"想做"}),(0,d.jsx)(s.th,{children:"命令"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"预览、再批量休眠 7 天没动的会话"}),(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"botmux maintenance suspend-idle --older-than 7d --dry-run"}),"，确认后把 ",(0,d.jsx)(s.code,{children:"--dry-run"})," 换成 ",(0,d.jsx)(s.code,{children:"--yes"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"关闭某个会话"}),(0,d.jsxs)(s.td,{children:["话题里发 ",(0,d.jsx)(s.code,{children:"/close"}),"，或 ",(0,d.jsx)(s.code,{children:"botmux delete <id>"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"关闭全部会话"}),(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"botmux delete all"}),"，或在 Dashboard 批量关闭"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"清理进程已退出的会话"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux delete stopped"})})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["更多命令见 ",(0,d.jsx)(s.a,{href:"/cli-commands.html",children:"CLI 命令"}),"。"]}),`
`,(0,d.jsxs)(s.h3,{id:"会话在跑能追问或打断吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话在跑能追问或打断吗",children:"#"}),"会话在跑，能追问或打断吗？"]}),`
`,(0,d.jsx)(s.p,{children:"可以追问。新消息怎么处理，看是谁发的："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"真人发的"}),"：马上交给 CLI。能在忙时接收输入的 CLI（如 Claude Code、Codex）可能把它并进当前这一轮，当作补充；ZCode 会停下当前这一轮、改做新消息；其它 CLI 会排队，这一轮结束后再输入。群里把「群内多人消息串行处理」设为「全部排队」时，真人消息一律排队；设为「只排别人的」时，当前轮发起人的补充在没有其他人排队时仍按上述规则处理；若前面已有其他人的消息排队，则按到达顺序排在后面，其他人的消息排队并在当前轮结束后自动执行。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"其它 Bot 发的"}),"：默认排队，这一轮结束后再按顺序输入，不会并进这一轮。Bot 确实要插话，得把 ",(0,d.jsx)(s.code,{children:"@steer"})," 写在正文的第一个语义行。这个行为由「",(0,d.jsx)(s.strong,{children:"Bot 间消息串行排队"}),"」开关控制：Dashboard「全局设置 → Bot 间消息」里的全局开关默认开启；也可以在「Bot 默认设置 → 跨 Bot」里对单个 Bot 选择「跟随全局（当前：开启/关闭）/ 开启 / 关闭」。把全局或某个 Bot 设为关闭后，其它 Bot 的消息就和真人一样，在支持忙时输入的 CLI（如 Claude Code、Codex、Codex App、Remote Runner）上可直接插入当前回合；即使关闭，对方仍可在正文首行写 ",(0,d.jsx)(s.code,{children:"@steer"})," 显式插队，该指令会被正常剥离、不会传给模型。设置保存后实时生效，无需重启。群里的「群内多人消息串行处理」是独立开关，不受此开关影响。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"想马上停下来纠偏："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["点卡片上的「⏹ 停止」，或在话题里发 ",(0,d.jsx)(s.code,{children:"/stop"}),"。它只中断当前这一轮，会话和上下文都保留。"]}),`
`,(0,d.jsxs)(s.li,{children:["卡片展开终端截图时，也可以点 ",(0,d.jsx)(s.code,{children:"Esc"}),"、",(0,d.jsx)(s.code,{children:"^C"})," 快捷键；Web 终端里同样可以直接按键。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"停下后再发新的要求即可。"}),`
`,(0,d.jsxs)(s.h3,{id:"工作目录--仓库选错了",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作目录--仓库选错了",children:"#"}),"工作目录 / 仓库选错了？"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"workingDir"})," 会从这个目录",(0,d.jsx)(s.strong,{children:"往下"}),"找 git 仓库（最多 3 层），不会往上找。指向一个放很多仓库的目录（如 ",(0,d.jsx)(s.code,{children:"~/projects"}),"）会列出全部；指向单个仓库只列这个仓库（含它的 worktree）。"]}),`
`,(0,d.jsxs)(s.li,{children:["临时换目录：",(0,d.jsx)(s.code,{children:"/cd <路径>"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:["想跳过选仓库卡片，直接进某个仓库：配 ",(0,d.jsx)(s.code,{children:"defaultWorkingDir"}),"（副作用见 ",(0,d.jsx)(s.a,{href:"/pitfalls.html",children:"常见踩坑"}),"）。"]}),`
`,(0,d.jsxs)(s.li,{children:["别把 ",(0,d.jsx)(s.code,{children:"workingDir"})," 设成 ",(0,d.jsx)(s.code,{children:"~"}),"，要扫的目录太多。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.code,{children:"/repo"})," 的编号会变，指定仓库时用 ",(0,d.jsx)(s.code,{children:"/repo <项目名>"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"会话起不来",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话起不来",children:"#"}),"会话起不来"]}),`
`,(0,d.jsxs)(s.p,{children:["症状：会话一直起不来，或者首条消息报 ",(0,d.jsx)(s.code,{children:"zsh: parse error near '\\n'"}),"。"]}),`
`,(0,d.jsxs)(s.p,{children:["多半是登录 shell（",(0,d.jsx)(s.code,{children:"$SHELL"}),"，常见是 bash）的启动文件里有「切到另一个 shell」的逻辑，最典型的是 ",(0,d.jsx)(s.code,{children:"~/.bashrc"})," 里："]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsx)(s.code,{children:(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [ "}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"-t"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ]; "}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"then"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" exec"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" zsh"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"; "}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"fi"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # chsh 不生效时常见的写法"})]})})})}),`
`,(0,d.jsxs)(s.p,{children:["botmux 在 tmux 里用 ",(0,d.jsx)(s.code,{children:"<$SHELL> -i -c '…启动 CLI'"})," 拉起会话。",(0,d.jsx)(s.code,{children:"-i"})," 会加载这个启动文件，",(0,d.jsx)(s.code,{children:"exec zsh"})," 把 shell 换掉了，真正启动 CLI 的命令没机会执行，于是首条消息被打进了一个空 shell。botmux 能识别这种情况，会发一张诊断卡，不再把消息打进空 shell。"]}),`
`,(0,d.jsx)(s.p,{children:"两种修法，选一个："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsxs)(s.strong,{children:["配 ",(0,d.jsx)(s.code,{children:"launchShell"}),"（推荐）"]}),"：让这个 bot 直接用目标 shell 启动，绕开会跳转的启动文件。"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["飞书里发 ",(0,d.jsx)(s.code,{children:"/botconfig set launchShell zsh"}),"；"]}),`
`,(0,d.jsx)(s.li,{children:"或在 Dashboard「Bot 配置 → 启动 Shell」里填；"}),`
`,(0,d.jsxs)(s.li,{children:["或在 ",(0,d.jsx)(s.code,{children:"bots.json"})," 里加 ",(0,d.jsx)(s.code,{children:'"launchShell": "zsh"'}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["PATH、nvm 等要写进所选 shell 自己的启动文件（如 ",(0,d.jsx)(s.code,{children:".zshrc"}),"；fish 写 ",(0,d.jsx)(s.code,{children:"~/.config/fish/config.fish"}),"）。"]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[`
`,(0,d.jsxs)(s.p,{children:[(0,d.jsx)(s.strong,{children:"改启动文件"}),"：给跳转加个条件，只在手动开终端时才切：",(0,d.jsx)(s.code,{children:'[ -z "$BASH_EXECUTION_STRING" ] && [ -t 1 ] && exec zsh'}),"（PATH、nvm 等放在这行前面）。"]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["改完执行 ",(0,d.jsx)(s.code,{children:"botmux restart"}),"，再发一条消息。这个问题只影响要靠 shell 拉起的后端（",(0,d.jsx)(s.code,{children:"tmux"})," / ",(0,d.jsx)(s.code,{children:"zellij"})," / ",(0,d.jsx)(s.code,{children:"zmx"})," / ",(0,d.jsx)(s.code,{children:"hc"}),"）；",(0,d.jsx)(s.code,{children:"pty"})," 后端直接启动 CLI，不受影响。"]}),`
`,(0,d.jsxs)(s.h3,{id:"手机上驾驶舱或终端打不开",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手机上驾驶舱或终端打不开",children:"#"}),"手机上驾驶舱或终端打不开？"]}),`
`,(0,d.jsxs)(s.p,{children:["电脑上正常、手机上驾驶舱空白或终端一直不出来时，在手机浏览器里打开 ",(0,d.jsx)(s.code,{children:"<你的 Dashboard 地址>/workbench-doctor"}),"。"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsx)(s.li,{children:"这个诊断页不需要登录，会自动检查服务版本、登录状态（Cookie）、终端链接和实时连接。"}),`
`,(0,d.jsx)(s.li,{children:"跑完截一张图发给机器人或维护者，就能看出是网络、登录状态还是旧缓存的问题。"}),`
`,(0,d.jsx)(s.li,{children:"页面不显示任何 token 或密钥，截图可以放心发。"}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["每项检查的含义见 ",(0,d.jsx)(s.a,{href:"/workbench.html#%E6%89%8B%E6%9C%BA%E6%89%93%E4%B8%8D%E5%BC%80%E7%94%A8%E8%87%AA%E5%8A%A9%E8%AF%8A%E6%96%AD%E9%A1%B5",children:"驾驶舱 · 手机打不开？用自助诊断页"}),"。"]}),`
`,(0,d.jsxs)(s.h2,{id:"安装与环境",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装与环境",children:"#"}),"安装与环境"]}),`
`,(0,d.jsxs)(s.h3,{id:"怎么升级",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么升级",children:"#"}),"怎么升级？"]}),`
`,(0,d.jsxs)(s.p,{children:["最稳的办法是",(0,d.jsx)(s.strong,{children:"重跑安装命令"}),"，不管当初怎么装的（npm / pnpm 全局安装也适用）："]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsx)(s.code,{children:(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["它会把 ",(0,d.jsx)(s.code,{children:"~/.botmux/bin/botmux"})," 原地换成新版本。下载后先在本机试跑，跑不起来就报错并",(0,d.jsx)(s.strong,{children:"保留旧版本"}),"。"]}),`
`,(0,d.jsx)(s.li,{children:"可以重复执行，不会重复写 PATH，也不需要 Node。"}),`
`,(0,d.jsxs)(s.li,{children:["装完",(0,d.jsx)(s.strong,{children:"开一个新终端"}),"再执行 ",(0,d.jsx)(s.code,{children:"botmux restart"}),"。安装脚本把 ",(0,d.jsx)(s.code,{children:"~/.botmux/bin"})," 放到了 PATH 最前面，新终端才能保证用上新版本。"]}),`
`,(0,d.jsxs)(s.li,{children:["会话里的 ",(0,d.jsx)(s.code,{children:"botmux"})," 命令始终跟 daemon 同版本，不用单独升级。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"已经是 v3.18.0 及以上的版本，也可以直接用内置命令："}),`





















`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"想做"}),(0,d.jsx)(s.th,{children:"命令"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"升到最新正式版"}),(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"botmux update"}),"（",(0,d.jsx)(s.code,{children:"botmux upgrade"})," 同义）"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"切到预览版"}),(0,d.jsxs)(s.td,{children:[(0,d.jsx)(s.code,{children:"botmux update canary"}),"（也支持 ",(0,d.jsx)(s.code,{children:"beta"}),"、",(0,d.jsx)(s.code,{children:"rc"}),"、",(0,d.jsx)(s.code,{children:"next"}),"）"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"装指定版本"}),(0,d.jsx)(s.td,{children:(0,d.jsx)(s.code,{children:"botmux update 3.28.0"})})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["用 curl 装指定版本（回滚、锁版本也一样；版本号要带 ",(0,d.jsx)(s.code,{children:"v"}),"）："]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsx)(s.code,{children:(0,d.jsxs)(s.span,{className:"line",children:[(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" BOTMUX_VERSION"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"v3.18.8"}),(0,d.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,d.jsxs)(s.blockquote,{children:[`
`,(0,d.jsxs)(s.p,{children:["⚠️ ",(0,d.jsx)(s.code,{children:"BOTMUX_VERSION"})," 要写在管道",(0,d.jsxs)(s.strong,{children:["右边的 ",(0,d.jsx)(s.code,{children:"sh"})," 前面"]}),"。写成 ",(0,d.jsx)(s.code,{children:"BOTMUX_VERSION=… curl … | sh"})," 时变量只传给了 curl，",(0,d.jsx)(s.code,{children:"sh"})," 收不到，会悄悄装成最新版。"]}),`
`]}),`
`,(0,d.jsxs)(s.h4,{id:"为什么-v3180-之前的老版本只能用-curl-升",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么-v3180-之前的老版本只能用-curl-升",children:"#"}),"为什么 v3.18.0 之前的老版本只能用 curl 升？"]}),`
`,(0,d.jsxs)(s.p,{children:["v3.18.0 起，npm 包从「Node + 源码」改成了",(0,d.jsx)(s.strong,{children:"平台二进制"}),"，",(0,d.jsx)(s.code,{children:"node-pty"})," 也移出了依赖。老版本的 ",(0,d.jsx)(s.code,{children:"botmux upgrade"})," 是交给 npm 去装的：npm 跨过这个版本时会删掉旧目录里的 ",(0,d.jsx)(s.code,{children:"node-pty"}),"，而旧 daemon 重启时还要加载它，结果报 ",(0,d.jsx)(s.code,{children:"ERR_MODULE_NOT_FOUND"}),"，所有 bot 都起不来（输出里可能已经显示「正在重启以应用更新」）。curl 直接放下新二进制，不依赖旧目录，所以是跨这个版本唯一稳妥的方式。不确定自己是哪种安装方式，就统一用 curl。"]}),`
`,(0,d.jsxs)(s.h3,{id:"报-please-run-login--api-error-403-怎么办",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报-please-run-login--api-error-403-怎么办",children:"#"}),"报 ",(0,d.jsx)(s.code,{children:"Please run /login · API Error: 403"})," 怎么办？"]}),`
`,(0,d.jsx)(s.p,{children:"先分清是哪一边要登录："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"飞书授权被拒"}),"（用户身份调飞书 API 失败）：在话题里发 ",(0,d.jsx)(s.code,{children:"/login"}),"，点授权链接，然后把浏览器跳转后的地址（",(0,d.jsx)(s.code,{children:"http://127.0.0.1:9768/callback?..."}),"，页面打不开是正常的）复制回话题。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"模型网关返回 403"}),"：跟飞书无关，多半是环境变量或网关 token 的问题。常见原因是 bash 用户把变量写在 ",(0,d.jsx)(s.code,{children:".bash_profile"})," 里，",(0,d.jsx)(s.code,{children:"bash -i"})," 读不到（见 ",(0,d.jsx)(s.a,{href:"/pitfalls.html",children:"常见踩坑"}),"）。"]}),`
`]}),`
`,(0,d.jsx)(s.p,{children:(0,d.jsxs)(s.strong,{children:["macOS 上 claude 反复要求 ",(0,d.jsx)(s.code,{children:"/login"})]})}),`
`,(0,d.jsxs)(s.p,{children:["claude 的登录 token 存在两个地方，两边不一致是 macOS 上报 ",(0,d.jsx)(s.code,{children:"Please run /login"})," 的主要原因："]}),`

















`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"存储位置"}),(0,d.jsx)(s.th,{children:"谁会用"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["钥匙串条目 ",(0,d.jsx)(s.code,{children:"Claude Code-credentials"})]}),(0,d.jsx)(s.td,{children:"在图形界面里跑的 claude，以及 botmux 默认（非隔离）配置"})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsxs)(s.td,{children:["文件 ",(0,d.jsx)(s.code,{children:"~/.claude/.credentials.json"})]}),(0,d.jsxs)(s.td,{children:["通过 SSH 跑 ",(0,d.jsx)(s.code,{children:"/login"})," 时只能写到这里"]})]})]})]}),`
`,(0,d.jsxs)(s.p,{children:["只要钥匙串条目存在，claude 就只读钥匙串，不读文件。所以会出现「SSH 里 ",(0,d.jsx)(s.code,{children:"/login"})," 成功了（只写进了文件），图形界面和 bot 却还在用钥匙串里的旧 token」。再加上 claude 刷新 token 时会轮换，谁先刷新就把另一边的作废，于是大家一起掉登录。"]}),`
`,(0,d.jsx)(s.p,{children:"建议统一只用文件这一份："}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsx)(s.li,{children:"不要在图形界面里用 claude code，它会往钥匙串写 token。"}),`
`,(0,d.jsxs)(s.li,{children:["统一通过 SSH 跑 ",(0,d.jsx)(s.code,{children:"/login"})," 更新 token。"]}),`
`,(0,d.jsx)(s.li,{children:"钥匙串里如果已经有旧条目，删掉它。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"botmux-history-报-400或飞书网关报-411",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-history-报-400或飞书网关报-411",children:"#"}),(0,d.jsx)(s.code,{children:"botmux history"})," 报 400，或飞书网关报 411？"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"400"}),"：通常是飞书应用缺权限（如 ",(0,d.jsx)(s.code,{children:"im:message.group_msg"}),"），把权限清单全部开通。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"411"}),"：旧版本发 GET 请求时带了空 body，被飞书网关拒绝。升级到新版本即可。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"支持-lark-国际版larksuitecom吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持-lark-国际版larksuitecom吗",children:"#"}),"支持 Lark 国际版（larksuite.com）吗？"]}),`
`,(0,d.jsx)(s.p,{children:"支持。飞书（feishu.cn）和 Lark 国际版（larksuite.com）都能用："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["扫码创建应用时会",(0,d.jsx)(s.strong,{children:"自动识别"}),"是国内还是国际版；手动粘贴 AppID / Secret 时会让你选一次。"]}),`
`,(0,d.jsx)(s.li,{children:"每个 bot 按自己的版本连对应的域名。同一台机器可以同时跑飞书和 Lark 的 bot，登录凭证互不干扰。"}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"飞书里的-cli-更新提醒可以一键更新吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞书里的-cli-更新提醒可以一键更新吗",children:"#"}),"飞书里的 CLI 更新提醒可以一键更新吗？"]}),`
`,(0,d.jsx)(s.p,{children:"可以。主机器人会检查宿主机上为 Bot 配置的 CLI，并把发现的新版本发给主人的私聊。可识别的安装会显示「一键更新」，更新中、成功和失败都回写到原卡。安装结束后，Botmux 会复查同一启动路径的版本。更新操作不会主动重启 Botmux 或会话。"}),`

























`,(0,d.jsxs)(s.table,{children:[(0,d.jsx)(s.thead,{children:(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.th,{children:"CLI"}),(0,d.jsx)(s.th,{children:"支持一键更新的宿主机安装"})]})}),(0,d.jsxs)(s.tbody,{children:[(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"Codex / Codex App"}),(0,d.jsxs)(s.td,{children:["官方 ",(0,d.jsx)(s.code,{children:"@openai/codex"})," 的可写 npm 全局安装，包括自定义 npm prefix"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"Claude Code"}),(0,d.jsxs)(s.td,{children:["官方 ",(0,d.jsx)(s.code,{children:"@anthropic-ai/claude-code"})," 的可写 npm 全局安装"]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"Antigravity CLI"}),(0,d.jsxs)(s.td,{children:["官方脚本默认位置的 ",(0,d.jsx)(s.code,{children:"agy"}),"，调用 ",(0,d.jsx)(s.code,{children:"agy update"})]})]}),(0,d.jsxs)(s.tr,{children:[(0,d.jsx)(s.td,{children:"Cursor CLI"}),(0,d.jsxs)(s.td,{children:["官方脚本默认位置的 ",(0,d.jsx)(s.code,{children:"agent"})," 或 ",(0,d.jsx)(s.code,{children:"cursor-agent"}),"，调用 ",(0,d.jsx)(s.code,{children:"update --channel cursor"})]})]})]})]}),`
`,(0,d.jsx)(s.p,{children:"自定义 wrapper、远端运行器、Claude Code 原生安装或系统包管理器安装请继续使用原安装方式。Cursor 发布号的日期相同且构建哈希不同时，Botmux 不推断升级顺序。"}),`
`,(0,d.jsxs)(s.h3,{id:"能用-ccr自定义网关或-wrapper-启动-cli-吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能用-ccr自定义网关或-wrapper-启动-cli-吗",children:"#"}),"能用 ccr、自定义网关或 wrapper 启动 CLI 吗？"]}),`
`,(0,d.jsxs)(s.p,{children:["能。写一个把参数（",(0,d.jsx)(s.code,{children:'"$@"'}),"）原样传下去的 wrapper 脚本，在 ",(0,d.jsx)(s.code,{children:"botmux setup"})," 编辑机器人时，把 ",(0,d.jsx)(s.code,{children:"cliPathOverride"})," 设成这个脚本的路径。"]}),`
`,(0,d.jsxs)(s.h3,{id:"截图里中文--emoji-显示成方块",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#截图里中文--emoji-显示成方块",children:"#"}),"截图里中文 / emoji 显示成方块？"]}),`
`,(0,d.jsxs)(s.p,{children:["缺中文字体。Debian / Ubuntu 上 daemon 会尝试自动安装 ",(0,d.jsx)(s.code,{children:"fonts-noto-cjk"})," 和 ",(0,d.jsx)(s.code,{children:"fonts-noto-color-emoji"}),"（需要 root 或免密 sudo）；其它 Linux 请手动装 Noto CJK 和 Noto Color Emoji，然后重启 daemon。"]}),`
`,(0,d.jsxs)(s.h3,{id:"原来-cliid-gemini-的-bot-起不来了",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#原来-cliid-gemini-的-bot-起不来了",children:"#"}),"原来 ",(0,d.jsx)(s.code,{children:'cliId: "gemini"'})," 的 bot 起不来了？"]}),`
`,(0,d.jsxs)(s.p,{children:["Gemini CLI 已下线，",(0,d.jsx)(s.code,{children:"gemini"})," 适配器已移除。这个 bot 会拒绝启动并提示改用 Antigravity，其它 bot 照常运行。迁移步骤："]}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsxs)(s.li,{children:["装好 ",(0,d.jsx)(s.code,{children:"agy"}),"，用 Google 账号登录（或在 ",(0,d.jsx)(s.code,{children:"~/.gemini/antigravity-cli/settings.json"})," 里设 ",(0,d.jsx)(s.code,{children:'modelProvider: "gemini"'}),"，并提供 ",(0,d.jsx)(s.code,{children:"GEMINI_API_KEY"}),"）。"]}),`
`,(0,d.jsxs)(s.li,{children:["把 ",(0,d.jsx)(s.code,{children:"cliId"})," 改成 ",(0,d.jsx)(s.code,{children:'"antigravity"'}),"（改 ",(0,d.jsx)(s.code,{children:"bots.json"})," 或用 ",(0,d.jsx)(s.code,{children:"botmux setup"}),"）。"]}),`
`,(0,d.jsxs)(s.li,{children:["执行 ",(0,d.jsx)(s.code,{children:"botmux restart"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.p,{children:["原来的 ",(0,d.jsx)(s.code,{children:"cliPathOverride"})," / ",(0,d.jsx)(s.code,{children:"wrapperCli"}),"（如 ",(0,d.jsx)(s.code,{children:"ttadk gemini"}),"）、Gemini 的 ",(0,d.jsx)(s.code,{children:"model"})," 名和 ",(0,d.jsx)(s.code,{children:"GEMINI_CLI_HOME"})," 不会沿用。详见 ",(0,d.jsx)(s.a,{href:"/adapters.html",children:"CLI 适配器"}),"。"]}),`
`,(0,d.jsxs)(s.h3,{id:"coco-忙的时候发的消息丢了",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#coco-忙的时候发的消息丢了",children:"#"}),"CoCo 忙的时候发的消息丢了？"]}),`
`,(0,d.jsxs)(s.p,{children:["升级到 ",(0,d.jsx)(s.strong,{children:"CoCo 0.120.32 或更高版本"}),"。忙时发的消息要进 CoCo 自己的队列，依赖这个版本的行为。"]}),`
`,(0,d.jsxs)(s.h3,{id:"windows-能用吗",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#windows-能用吗",children:"#"}),"Windows 能用吗？"]}),`
`,(0,d.jsxs)(s.p,{children:["不支持原生 Windows：daemon 只能跑在类 Unix 系统上，也没有 Windows 版的安装包（curl 和 npm 都装不上）。请在 ",(0,d.jsx)(s.strong,{children:"WSL2"})," 里安装，WSL2 里按 Linux 的方式装即可。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Ffaq.md"]={toc:[{id:"机器人不回复怎么排查",text:"机器人不回复怎么排查？",depth:2},{id:"a-完全收不到消息",text:"A. 完全收不到消息",depth:3},{id:"manual-open-platform-setup",text:"手动补全开放平台配置",depth:4},{id:"ai-diagnostics",text:"让 AI 做只读诊断",depth:4},{id:"optional-events",text:"可选事件：编辑补 @、撤回同步、群解散",depth:4},{id:"b-别人用不了",text:"B. 别人用不了",depth:3},{id:"c-终端有输出但没发飞书",text:"C. 终端有输出但没发飞书",depth:3},{id:"权限与-",text:"权限与 @",depth:2},{id:"权限怎么分谁能操作",text:"权限怎么分？谁能操作？",depth:3},{id:"怎么让整个群都能用",text:"怎么让整个群都能用？",depth:3},{id:"只想让某人先试几条怎么配",text:"只想让某人先试几条怎么配？",depth:3},{id:"oncall-和-grant-有什么区别",text:"Oncall 和 `/grant` 有什么区别？",depth:3},{id:"为什么群里必须--机器人能不能免-",text:"为什么群里必须 @ 机器人？能不能免 @？",depth:3},{id:"多个机器人怎么协作",text:"多个机器人怎么协作？",depth:3},{id:"能禁止别人把-bot-拉进群吗",text:"能禁止别人把 bot 拉进群吗？",depth:3},{id:"把-bot-拉进新群能看之前的聊天记录吗",text:"把 bot 拉进新群，能看之前的聊天记录吗？",depth:3},{id:"普通群消息太多能改成话题群吗",text:"普通群消息太多，能改成话题群吗？",depth:3},{id:"会话",text:"会话",depth:2},{id:"daemon-重启会丢上下文吗",text:"daemon 重启会丢上下文吗？",depth:3},{id:"cli-中途被重启进行中的工作会怎样",text:"CLI 中途被重启，进行中的工作会怎样？",depth:3},{id:"会话不关会一直占内存吗",text:"会话不关会一直占内存吗？",depth:3},{id:"会话在跑能追问或打断吗",text:"会话在跑，能追问或打断吗？",depth:3},{id:"工作目录--仓库选错了",text:"工作目录 / 仓库选错了？",depth:3},{id:"会话起不来",text:"会话起不来",depth:3},{id:"手机上驾驶舱或终端打不开",text:"手机上驾驶舱或终端打不开？",depth:3},{id:"安装与环境",text:"安装与环境",depth:2},{id:"怎么升级",text:"怎么升级？",depth:3},{id:"为什么-v3180-之前的老版本只能用-curl-升",text:"为什么 v3.18.0 之前的老版本只能用 curl 升？",depth:4},{id:"报-please-run-login--api-error-403-怎么办",text:"报 `Please run /login · API Error: 403` 怎么办？",depth:3},{id:"botmux-history-报-400或飞书网关报-411",text:"`botmux history` 报 400，或飞书网关报 411？",depth:3},{id:"支持-lark-国际版larksuitecom吗",text:"支持 Lark 国际版（larksuite.com）吗？",depth:3},{id:"飞书里的-cli-更新提醒可以一键更新吗",text:"飞书里的 CLI 更新提醒可以一键更新吗？",depth:3},{id:"能用-ccr自定义网关或-wrapper-启动-cli-吗",text:"能用 ccr、自定义网关或 wrapper 启动 CLI 吗？",depth:3},{id:"截图里中文--emoji-显示成方块",text:"截图里中文 / emoji 显示成方块？",depth:3},{id:"原来-cliid-gemini-的-bot-起不来了",text:'原来 `cliId: "gemini"` 的 bot 起不来了？',depth:3},{id:"coco-忙的时候发的消息丢了",text:"CoCo 忙的时候发的消息丢了？",depth:3},{id:"windows-能用吗",text:"Windows 能用吗？",depth:3}],title:"FAQ / 排错",headingTitle:"FAQ / 排错",frontmatter:{}},r.d(s,{},{default:l})}}]);