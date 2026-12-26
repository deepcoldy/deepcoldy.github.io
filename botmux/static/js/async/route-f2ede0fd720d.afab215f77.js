"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["a"],{t3(s,e,r){r.N(e);var n=r.r("A"),d=r.r("R");function i(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"文件与网络沙盒sandbox",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文件与网络沙盒sandbox",children:"#"}),"文件与网络沙盒（Sandbox）"]}),`
`,(0,n.jsxs)(e.p,{children:["沙盒用来限制 Bot 背后的 CLI 能碰到宿主机上的哪些东西：防止它读到不该读的密钥，或者把你的环境改坏。每个 Bot 单独设置，",(0,n.jsx)(e.strong,{children:"Linux 和 macOS 都支持"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"先选一档",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先选一档",children:"#"}),"先选一档"]}),`
`,(0,n.jsx)(e.p,{children:"文件沙盒只有一个开关，分三档："}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"档位（配置值）"}),(0,n.jsx)(e.th,{children:"一句话"}),(0,n.jsx)(e.th,{children:"能读什么"}),(0,n.jsx)(e.th,{children:"写到哪里"}),(0,n.jsx)(e.th,{children:"适合谁"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["关闭（",(0,n.jsx)(e.code,{children:"off"}),"，缺省）"]}),(0,n.jsx)(e.td,{children:"不隔离"}),(0,n.jsx)(e.td,{children:"全部宿主文件"}),(0,n.jsx)(e.td,{children:"直接写宿主"}),(0,n.jsx)(e.td,{children:"只有你自己用、完全信任的环境"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["白名单隔离（",(0,n.jsx)(e.code,{children:"oncall"}),"）"]}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.strong,{children:"防泄密"})}),(0,n.jsx)(e.td,{children:"只有白名单里的路径，其余文件在沙盒里根本不存在"}),(0,n.jsx)(e.td,{children:"白名单里的可写路径，写入直接落到宿主"}),(0,n.jsx)(e.td,{children:"把 Bot 分享给群成员、外部协作者"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["scratch 一次性（",(0,n.jsx)(e.code,{children:"scratch"}),"）"]}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.strong,{children:"防改坏"})}),(0,n.jsx)(e.td,{children:"整个真实文件系统（只遮住 botmux 自己的凭证）"}),(0,n.jsx)(e.td,{children:"写进一次性副本，会话结束就丢弃，宿主不受影响"}),(0,n.jsx)(e.td,{children:"你自己跑高风险命令、试验性重构、编译不可信代码"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"怎么选："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"会有别人用这个 Bot"}),"（群成员、Oncall 值班、多人授权）→ 选",(0,n.jsx)(e.strong,{children:"白名单隔离"}),"。私钥、Token、其它代码库、其它 Bot 的数据默认都看不到。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"只有你自己用，但担心命令把机器搞乱"})," → 选 ",(0,n.jsx)(e.strong,{children:"scratch"}),"。不用配白名单，所有工具照常可用，改坏了直接丢。"]}),`
`,(0,n.jsxs)(e.li,{children:["⚠️ ",(0,n.jsx)(e.strong,{children:"scratch 只隔离写入，不隔离凭据"}),"：agent 仍能读到这台机器上的密钥，以及其他人的 token 和登录态（如 ",(0,n.jsx)(e.code,{children:"~/.botmux/data/"})," 下的 ",(0,n.jsx)(e.code,{children:"user-token-*"}),"、",(0,n.jsx)(e.code,{children:"lark-cli-home/"}),"）。多人共用的 Bot 不要用 scratch。"]}),`
`]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["沙盒只管「CLI 能访问哪些文件」，不管「谁能和 Bot 对话」。谁能对话由 ",(0,n.jsx)(e.a,{href:"/oncall.html",children:"Oncall 模式"})," 和 ",(0,n.jsx)(e.a,{href:"/permissions.html",children:"权限与授权"})," 决定。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"怎么开启",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么开启",children:"#"}),"怎么开启"]}),`
`,(0,n.jsxs)(e.h3,{id:"在-dashboard-里切换推荐",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-dashboard-里切换推荐",children:"#"}),"在 Dashboard 里切换（推荐）"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"打开 Dashboard →「Bot 配置」→ 选中要改的 Bot。"}),`
`,(0,n.jsxs)(e.li,{children:["找到「",(0,n.jsx)(e.strong,{children:"文件沙盒"}),"」，在「关闭 / 白名单隔离 / scratch 一次性」里选一个。"]}),`
`,(0,n.jsx)(e.li,{children:"切到白名单隔离或 scratch 时，确认弹窗会再说明一次这一档的效果，点「切换」。切回关闭不弹窗。"}),`
`,(0,n.jsx)(e.li,{children:"选 scratch 时还可以选存储方式：「内存即焚」或「磁盘」。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"Dashboard 会顺手帮你检查："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["这个 Bot 被多人使用（开了 Oncall 值班、整群授权、多个 ",(0,n.jsx)(e.code,{children:"allowedUsers"}),"，或开了按触发人鉴权）却没开白名单隔离时，会提示「建议开启白名单隔离」，并告诉你当前 CLI 是否已验证可用。"]}),`
`,(0,n.jsx)(e.li,{children:"选 scratch 时，会按这台机器的条件提示「不能用 scratch」或「只能用磁盘存储」，以及缺哪些依赖、怎么装。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"在-botsjson-里写",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-botsjson-里写",children:"#"}),"在 ",(0,n.jsx)(e.code,{children:"bots.json"})," 里写"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "public-oncall"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sandbox"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sandboxPaths"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"deny"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/.kube"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "my-scratch"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sandbox"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "scratch"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "scratchStorage"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tmpfs"'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["不写 ",(0,n.jsx)(e.code,{children:"sandbox"}),"，或写 ",(0,n.jsx)(e.code,{children:"false"}),"，就是关闭；写 ",(0,n.jsx)(e.code,{children:"true"})," 等于 ",(0,n.jsx)(e.code,{children:'"oncall"'}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["旧字段 ",(0,n.jsx)(e.code,{children:"readIsolation: true"})," 按白名单隔离处理，daemon 启动时会自动迁移。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"改了之后什么时候生效",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改了之后什么时候生效",children:"#"}),"改了之后什么时候生效"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"只对新会话生效。"})," 会话在第一次启动时把沙盒模式记下来，之后一直用这一份。已经在跑的会话保持创建时的模式，",(0,n.jsx)(e.code,{children:"/restart"})," 或重启 daemon 都不会改。想马上用新模式，新开一个话题。"]}),`
`,(0,n.jsx)(e.p,{children:"怎么确认当前会话开没开沙盒："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"飞书里的会话卡片会多一行小字「🛡️ 沙盒：白名单隔离」或「🛡️ 沙盒：scratch 一次性」。没开沙盒就没有这一行。"}),`
`,(0,n.jsx)(e.li,{children:"Dashboard 会话列表和看板里，如果会话记下的沙盒模式和 Bot 当前配置不一样，会标「沙盒与配置不一致」，鼠标悬停能看到两边分别是什么（例如「会话为 关闭，当前配置为 白名单隔离」）。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"「沙盒与配置不一致」不是报错，意思是：你在会话启动后改了这个 Bot 的沙盒模式，这个会话还在按旧模式跑。"}),`

















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"想要"}),(0,n.jsx)(e.th,{children:"怎么做"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"这个会话也用新模式"}),(0,n.jsxs)(e.td,{children:["新开一个话题。",(0,n.jsx)(e.code,{children:"/restart"})," 不会切换模式，标记也不会消失"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"保持旧模式继续用"}),(0,n.jsx)(e.td,{children:"不用处理，会话照常工作"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"还没启动过的会话（比如还在选仓库）不会显示这个标记。"}),`
`,(0,n.jsxs)(e.h3,{id:"用环境变量强制开整台机器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用环境变量强制开整台机器",children:"#"}),"用环境变量强制开（整台机器）"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"BOTMUX_SANDBOX"})," 适合测试或统一加固，对本机所有 Bot 生效："]}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"取值"}),(0,n.jsx)(e.th,{children:"效果"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"1"})," 或 ",(0,n.jsx)(e.code,{children:"oncall"})]}),(0,n.jsx)(e.td,{children:"所有 Bot 强制白名单隔离"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"scratch"})}),(0,n.jsx)(e.td,{children:"所有 Bot 强制 scratch"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["不设、空、",(0,n.jsx)(e.code,{children:"0"}),"、",(0,n.jsx)(e.code,{children:"false"})]}),(0,n.jsxs)(e.td,{children:["不强制，每个 Bot 按自己的 ",(0,n.jsx)(e.code,{children:"sandbox"})," 配置"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"其它值"}),(0,n.jsx)(e.td,{children:"报错，拒绝启动"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["这个变量",(0,n.jsx)(e.strong,{children:"只能强制开，不能全局关"}),"：设成 ",(0,n.jsx)(e.code,{children:"0"})," 不会关掉 Bot 自己开的沙盒。"]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"白名单隔离oncall",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#白名单隔离oncall",children:"#"}),"白名单隔离（",(0,n.jsx)(e.code,{children:"oncall"}),"）"]}),`
`,(0,n.jsxs)(e.p,{children:["CLI 被关在一个按会话生成的文件白名单里，读和写都只能碰白名单里的路径。群成员怎么诱导模型，也碰不到你的私钥、其它代码库或飞书应用凭证。常和 ",(0,n.jsx)(e.a,{href:"/oncall.html",children:"Oncall 模式"})," 一起用。"]}),`
`,(0,n.jsxs)(e.h3,{id:"沙盒里能看到什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#沙盒里能看到什么",children:"#"}),"沙盒里能看到什么"]}),`









































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"路径"}),(0,n.jsx)(e.th,{children:"沙盒里的样子"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["工作目录（",(0,n.jsx)(e.code,{children:"workingDir"}),"）"]}),(0,n.jsx)(e.td,{children:"可读写，改动直接落到宿主"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"系统工具、动态库、CLI 本身"}),(0,n.jsx)(e.td,{children:"只读"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"/tmp"}),"、",(0,n.jsx)(e.code,{children:"/run"}),"、",(0,n.jsx)(e.code,{children:"/var/tmp"}),"、",(0,n.jsx)(e.code,{children:"/dev/shm"})]}),(0,n.jsx)(e.td,{children:"会话私有的空目录，和宿主不通"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"~/.ssh"}),"、",(0,n.jsx)(e.code,{children:"~/.aws"}),"、共享的 ",(0,n.jsx)(e.code,{children:"~/.lark-cli"})]}),(0,n.jsx)(e.td,{children:"遮住，看不到"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"~/.botmux"}),"（botmux 数据目录）"]}),(0,n.jsxs)(e.td,{children:["只露出本会话需要的部分（本 Bot 自己的 ",(0,n.jsx)(e.code,{children:"bots/<appId>/"}),"、",(0,n.jsx)(e.code,{children:"botmux"})," 命令和插件、本会话的记录）；",(0,n.jsx)(e.code,{children:"bots.json"}),"、Dashboard 密钥、其它 Bot 的目录都不可读写"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"botmux 安装目录"}),(0,n.jsxs)(e.td,{children:["只读，用来运行 ",(0,n.jsx)(e.code,{children:"botmux"})," 命令；如果是 git 仓库，没被 git 跟踪的文件（",(0,n.jsx)(e.code,{children:".env"}),"、登录态、",(0,n.jsx)(e.code,{children:"data/"})," 等）和 ",(0,n.jsx)(e.code,{children:".git"})," 会被遮住"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"家目录其它内容"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"不会整体挂进来"}),"，除非它在工作目录里"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"网络"}),(0,n.jsxs)(e.td,{children:["默认",(0,n.jsx)(e.strong,{children:"不限制"}),"，和宿主一样，见",(0,n.jsx)(e.a,{href:"#%E7%BD%91%E7%BB%9C%E6%B2%99%E7%9B%92",children:"网络沙盒"})]})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"几个要注意的地方："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"把工作目录指到具体项目"}),"（如 ",(0,n.jsx)(e.code,{children:"~/proj"}),"）。",(0,n.jsx)(e.code,{children:"workingDir"})," 缺省是 ",(0,n.jsx)(e.code,{children:"~"}),"，这时家目录里其它没被遮住的内容都在白名单里、都可写。"]}),`
`,(0,n.jsxs)(e.li,{children:["工作目录不能放在 botmux 数据目录里面（本 Bot 自己的 ",(0,n.jsx)(e.code,{children:"bots/<appId>/"})," 除外），否则会话拒绝启动。"]}),`
`,(0,n.jsxs)(e.li,{children:["Linux 上私有的 ",(0,n.jsx)(e.code,{children:"/run"})," 里还有几项运行必需的只读挂载：命令中转目录 ",(0,n.jsx)(e.code,{children:"/run/sbxbin"}),"、MCP 插件网关的 socket 目录（启用网关时）、软链到 ",(0,n.jsx)(e.code,{children:"/run"})," 下的 ",(0,n.jsx)(e.code,{children:"/etc/resolv.conf"}),"、位于 ",(0,n.jsx)(e.code,{children:"/run"})," 下的 CLI / 解释器目录（如 fnm、nvm 的 multishell 目录）。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"加白名单或加遮罩sandboxpaths",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加白名单或加遮罩sandboxpaths",children:"#"}),"加白名单或加遮罩（",(0,n.jsx)(e.code,{children:"sandboxPaths"}),"）"]}),`
`,(0,n.jsx)(e.p,{children:"想让沙盒多看到几个目录，或多遮住几个敏感路径："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandboxPaths"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    // 额外可读写的目录"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "readWrite"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/shared-output"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    // 额外只读的目录（共享源码、文档等）"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "readOnly"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/srv/shared-libs"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/docs/runbooks"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    // 额外遮住的敏感路径"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "deny"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/.kube"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/opt/confidential"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"规则："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"必须写绝对路径"}),"（以 ",(0,n.jsx)(e.code,{children:"/"})," 或 ",(0,n.jsx)(e.code,{children:"~/"})," 开头）。相对路径会按会话工作目录解析，",(0,n.jsx)(e.code,{children:".."})," 可能就指到了家目录，所以三类里都不接受。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["「可读写」里不能放根目录 ",(0,n.jsx)(e.code,{children:"/"}),"、家目录、botmux 数据目录，以及它们的上级目录"]}),"：这等于把整个磁盘或所有凭据交给沙盒。",(0,n.jsx)(e.code,{children:"~/projects/foo"})," 这种具体目录没问题。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["Linux 上「只读」里不能放 ",(0,n.jsx)(e.code,{children:"/"})," 或 ",(0,n.jsx)(e.code,{children:"/run"})]}),"：沙盒需要的挂载点会建不出来，会话一启动就退出。改成具体目录，如 ",(0,n.jsx)(e.code,{children:"/usr"}),"、",(0,n.jsx)(e.code,{children:"/opt/工具目录"}),"、",(0,n.jsx)(e.code,{children:"/run/lock"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["Dashboard 保存时会直接拒绝上面这些写法并说明原因。手改 ",(0,n.jsx)(e.code,{children:"bots.json"})," 写进去的旧配置，启动时会自动降级：家目录 / 数据目录从可读写降为只读，可读写里的 ",(0,n.jsx)(e.code,{children:"/"})," 和相对路径直接忽略；Linux 上只读里的 ",(0,n.jsx)(e.code,{children:"/"}),"、",(0,n.jsx)(e.code,{children:"/run"})," 也会忽略。"]}),`
`,(0,n.jsxs)(e.li,{children:["还不存在的 ",(0,n.jsx)(e.code,{children:"readWrite"})," / ",(0,n.jsx)(e.code,{children:"readOnly"})," 路径启动时会被忽略；要放行一个还没创建的文件，放行它已存在的父目录。"]}),`
`,(0,n.jsxs)(e.li,{children:["旧字段 ",(0,n.jsx)(e.code,{children:"sandboxHidePaths"}),"、",(0,n.jsx)(e.code,{children:"sandboxReadonlyPaths"})," 仍能读，daemon 启动时会自动迁移到 ",(0,n.jsx)(e.code,{children:"deny"})," / ",(0,n.jsx)(e.code,{children:"readOnly"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"各-cli-的数据目录放在哪",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#各-cli-的数据目录放在哪",children:"#"}),"各 CLI 的数据目录放在哪"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Claude Code（含同源的 Seed）和 Codex"}),"：配置、会话记录、记忆写到这个 Bot 的专属目录 ",(0,n.jsx)(e.code,{children:"<BOTMUX_HOME>/bots/<appId>/"}),"（",(0,n.jsx)(e.code,{children:".../claude"}),"、",(0,n.jsx)(e.code,{children:".../codex"}),"），不读写你全局的 ",(0,n.jsx)(e.code,{children:"~/.claude"}),"、",(0,n.jsx)(e.code,{children:"~/.codex"}),"。Dashboard 会显示「增强 CLI 数据隔离」。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"其它 CLI"}),"（Cursor、Antigravity、Grok、Kimi 等）：仍用宿主上的全局数据目录，按各自适配器声明的路径挂进沙盒（有的整个目录可写，有的只挂凭证文件）。"]}),`
`,(0,n.jsxs)(e.li,{children:["配了 ",(0,n.jsx)(e.code,{children:"wrapperCli"})," 时不做这一步重定向，CLI 用自己原本的数据目录。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"哪些-cli-已验证可用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪些-cli-已验证可用",children:"#"}),"哪些 CLI 已验证可用"]}),`
`,(0,n.jsxs)(e.p,{children:["以下 CLI 在 Linux 上实测过白名单隔离（tmux 和 pty 后端都测了启动、对话、shell 工具、工作目录读写、联网、",(0,n.jsx)(e.code,{children:"botmux send"})," 和凭证隔离）："]}),`
`,(0,n.jsx)(e.p,{children:"Claude Code、Codex、Antigravity、OpenCode、Pi、oh-my-pi、Grok、Kimi。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Codex App"})," 在 Linux 上不支持白名单隔离，会拒绝启动，请改用 Codex。"]}),`
`,(0,n.jsx)(e.li,{children:"其它 CLI 没有逐一验证，开启前先在测试会话里试一下。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"和-wrappercli-一起用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#和-wrappercli-一起用",children:"#"}),"和 ",(0,n.jsx)(e.code,{children:"wrapperCli"})," 一起用"]}),`
`,(0,n.jsxs)(e.p,{children:["配了启动前缀 ",(0,n.jsx)(e.code,{children:"wrapperCli"})," 的 Bot 也能开沙盒（pty / tmux 后端）。wrapper 本身在沙盒里运行，受同一套白名单约束："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"botmux 只自动放行 wrapper 的可执行文件本身，以及它要调用的 CLI。"}),`
`,(0,n.jsxs)(e.li,{children:["wrapper 依赖的其它目录（安装目录、解释器、配置）要自己加进 ",(0,n.jsx)(e.code,{children:"sandboxPaths"}),"：只读放 ",(0,n.jsx)(e.code,{children:"readOnly"}),"，需要写的放 ",(0,n.jsx)(e.code,{children:"readWrite"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["缺路径时，会话会在启动前点名缺了什么；如果 wrapper 启动后马上退出，话题里也会提示去补 ",(0,n.jsx)(e.code,{children:"sandboxPaths"}),"。scratch 下则提示检查 ",(0,n.jsx)(e.code,{children:"scratchDenyPaths"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"多账号与凭证",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多账号与凭证",children:"#"}),"多账号与凭证"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["Codex 独立登录态（",(0,n.jsx)(e.code,{children:'codexAuthSync: "isolated"'}),"）"]}),"：",(0,n.jsx)(e.code,{children:"CODEX_HOME"})," 指向 ",(0,n.jsx)(e.code,{children:"<BOTMUX_HOME>/bots/<appId>/codex"}),"，不读也不改全局 ",(0,n.jsx)(e.code,{children:"~/.codex"}),"。关闭沙盒和白名单隔离下都能用；",(0,n.jsxs)(e.strong,{children:["不能和 ",(0,n.jsx)(e.code,{children:"scratch"})," 或 ",(0,n.jsx)(e.code,{children:"wrapperCli"})," 一起配"]}),"（会拒绝启动）。会话绑定了非旧式 Codex 实例时，以实例自己的认证方式为准。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["Codex 的 ",(0,n.jsx)(e.code,{children:"config.toml"})]}),"：Codex 用 Bot 专属目录时（白名单隔离，或 ",(0,n.jsx)(e.code,{children:'codexAuthSync: "isolated"'}),"；scratch 和配了 ",(0,n.jsx)(e.code,{children:"wrapperCli"})," 时不算），里面的 ",(0,n.jsx)(e.code,{children:"config.toml"})," 在第一个新会话启动时从宿主 ",(0,n.jsx)(e.code,{children:"~/.codex/config.toml"})," 复制一次，之后宿主改动不会自动同步。Dashboard「Codex 登录凭证」里会显示路径，可以点「从宿主重新同步」（旧文件先备份为 ",(0,n.jsx)(e.code,{children:"config.toml.bak-<时间>"}),"），下个新会话生效。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Codex 全局指令"}),"：新的独立目录会同时复制宿主已有的 ",(0,n.jsx)(e.code,{children:"AGENTS.md"})," 和 ",(0,n.jsx)(e.code,{children:"AGENTS.override.md"}),"，保留两个文件，由 Codex 按原生优先级选择。已有 Bot 和后续冷启动保留各自的定制；需要更新时使用「从宿主重新同步」，确认框会列出要替换的指令文件，每个旧文件先备份为 ",(0,n.jsx)(e.code,{children:"<文件名>.bak-<时间>"})," 并保持私有权限。宿主没有的文件不会清除 Bot 的副本。更新对新会话生效。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["Claude 按 Bot 分账号（",(0,n.jsx)(e.code,{children:"credentialsSourceDir"}),"）"]}),"：",(0,n.jsx)(e.code,{children:"claude-code"})," Bot 每次冷启动都从这个目录取 OAuth 凭证，白名单隔离（oncall）或关闭沙盒时可用；非沙盒 Bot 会因此使用 Bot 专属数据目录（不增加文件读写限制）。不能和 ",(0,n.jsx)(e.code,{children:'codexAuthSync: "isolated"'})," 或 ",(0,n.jsx)(e.code,{children:"scratch"})," 同时配。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"lark-cli"}),"：沙盒遮住了共享的 ",(0,n.jsx)(e.code,{children:"~/.lark-cli"}),"。想在沙盒里用 lark-cli，机器要先按 Bot 拆分配置，见 ",(0,n.jsx)(e.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/lark-cli-per-bot.md",rel:"noopener noreferrer",target:"_blank",children:"lark-cli 按 bot 隔离配置"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"credentials-source-dir",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#credentials-source-dir",children:"#"}),"一机多账号：给 Claude Bot 配独立账号"]}),`
`,(0,n.jsxs)(e.p,{children:["默认情况下，同一台机器上的沙盒 Bot 都从本机共享登录（",(0,n.jsx)(e.code,{children:"~/.claude/.credentials.json"})," 或钥匙串）取凭证，等于大家用同一个 Claude 账号。想让某个 Bot 用另一个账号："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"准备一个账号目录，按 CLI 分子目录放凭证，例如："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"~/accounts/acct-b/"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"└── claude/"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    └── .credentials.json"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["给这个 Bot 配 ",(0,n.jsx)(e.code,{children:"credentialsSourceDir"}),"：",(0,n.jsx)(e.code,{children:"bots.json"})," 里写 ",(0,n.jsx)(e.code,{children:'"credentialsSourceDir": "~/accounts/acct-b"'}),"，或在飞书里发 ",(0,n.jsx)(e.code,{children:"/botconfig set credentialsSourceDir ~/accounts/acct-b"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["新会话生效（已有会话 ",(0,n.jsx)(e.code,{children:"/restart"}),"）。之后每次冷启动，botmux 都把这个目录里的凭证复制进 Bot 自己的数据目录。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"限制："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["目前只支持 ",(0,n.jsx)(e.code,{children:"claude-code"})]}),"，白名单隔离（oncall）或关闭沙盒时可用，scratch 会拒绝启动。未开沙盒时，CLI 数据目录重定向到 ",(0,n.jsx)(e.code,{children:"<BOTMUX_HOME>/bots/<appId>/claude"}),"，只换目录，不增加文件读写限制；旧会话转写/记忆不迁移，全局 ",(0,n.jsx)(e.code,{children:"settings.json"})," 只继承 ",(0,n.jsx)(e.code,{children:"env"}),"，",(0,n.jsx)(e.code,{children:"CLAUDE.md"}),"、skills、plugins 不带过去。数据目录无法重定向（比如配了 ",(0,n.jsx)(e.code,{children:"wrapperCli"}),"）也会拒绝启动。"]}),`
`,(0,n.jsxs)(e.li,{children:["来源目录不存在、不可读或凭证无效时",(0,n.jsx)(e.strong,{children:"拒绝启动"}),"，不会悄悄退回共享登录。"]}),`
`,(0,n.jsxs)(e.li,{children:["不能和 ",(0,n.jsx)(e.code,{children:'codexAuthSync: "isolated"'})," 同时配。Codex 分账号用 ",(0,n.jsx)(e.code,{children:'codexAuthSync: "isolated"'}),"，见上一条。"]}),`
`,(0,n.jsxs)(e.li,{children:["botmux 只在冷启动时复制，",(0,n.jsx)(e.strong,{children:"不负责刷新"}),"来源目录里的 token。来源目录要由你自己（或外部脚本）保持有效。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"/botconfig unset credentialsSourceDir"})," 恢复用共享登录。"]}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"scratch-一次性沙盒",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scratch-一次性沙盒",children:"#"}),"scratch 一次性沙盒"]}),`
`,(0,n.jsx)(e.p,{children:"给你自己用的「可随时丢弃」的执行环境。"}),`
`,(0,n.jsxs)(e.h3,{id:"它是怎么工作的",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#它是怎么工作的",children:"#"}),"它是怎么工作的"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"读：零配置"}),"。看到的是完整的真实文件系统，编译器、全局 npm / pip 包、",(0,n.jsx)(e.code,{children:"~/.gitconfig"}),"、项目配置都照常可用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"写：全部落进副本"}),"。改 ",(0,n.jsx)(e.code,{children:"/etc"}),"、装全局包、改家目录或项目文件，都写到一层独立的副本（Copy-on-Write，写时复制）里，会话结束就丢弃。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Linux"}),"：基于 overlayfs，宿主磁盘",(0,n.jsx)(e.strong,{children:"零写入"}),"。daemon 是 root 时用内核 overlayfs，不是 root 时自动改用 ",(0,n.jsx)(e.code,{children:"fuse-overlayfs"}),"。单独挂载的数据盘（如 ",(0,n.jsx)(e.code,{children:"/data00"}),"）：root 下各自套一层副本；非 root 下在沙盒里只读，",(0,n.jsx)(e.strong,{children:"工作目录要放在根文件系统上"}),"，否则会话拒绝启动。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"macOS"}),"：用 APFS 克隆复制家目录和项目（只占改动的空间），系统路径只读。但 ",(0,n.jsx)(e.code,{children:"~/Library/{Caches,Application Support,Logs}"})," 和 ",(0,n.jsx)(e.code,{children:"/private/tmp"}),"、",(0,n.jsx)(e.code,{children:"/private/var/folders"})," 等系统临时目录",(0,n.jsx)(e.strong,{children:"仍写真实磁盘"}),"，不在「即焚」范围内。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"存储方式和参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#存储方式和参数",children:"#"}),"存储方式和参数"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "scratch"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  // tmpfs（默认，放内存）或 disk（放磁盘）"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scratchStorage"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tmpfs"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  // tmpfs 容量上限，单位 MB；0 = 内核默认，约一半内存"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scratchTmpfsSizeMb"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 4096"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  // 额外遮住的路径（botmux 自己的凭证已默认遮住）"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scratchDenyPaths"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/.ssh"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`




















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"存储"}),(0,n.jsx)(e.th,{children:"特点"}),(0,n.jsx)(e.th,{children:"要求"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"tmpfs"}),"「内存即焚」（默认）"]}),(0,n.jsx)(e.td,{children:"放内存，会话关闭或机器重启就清空"}),(0,n.jsxs)(e.td,{children:["Linux 上 ",(0,n.jsx)(e.strong,{children:"daemon 必须以 root 运行"}),"；非 root 请用 ",(0,n.jsx)(e.code,{children:"disk"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"disk"}),"「磁盘」"]}),(0,n.jsx)(e.td,{children:"放磁盘，daemon 重启后能续跑；会话正常关闭时自动清理"}),(0,n.jsx)(e.td,{children:"无"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"macOS 上固定用 APFS 克隆，没有内存 / 磁盘之分。"}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"网络沙盒",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络沙盒",children:"#"}),"网络沙盒"]}),`
`,(0,n.jsxs)(e.p,{children:["文件沙盒",(0,n.jsx)(e.strong,{children:"默认不限制网络"}),"，沙盒里的网络和代理与宿主一样。要限制，加下面任一项。"]}),`
`,(0,n.jsxs)(e.h3,{id:"完全断网sandboxnetwork-false",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完全断网sandboxnetwork-false",children:"#"}),"完全断网（",(0,n.jsx)(e.code,{children:"sandboxNetwork: false"}),"）"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sandboxNetwork"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"false"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"CLI 在一个没有外部网络的命名空间里运行。适合纯本地、离线的任务。"}),`
`,(0,n.jsxs)(e.h3,{id:"按目标-ip-放行sandboxnetworkpolicy",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按目标-ip-放行sandboxnetworkpolicy",children:"#"}),"按目标 IP 放行（",(0,n.jsx)(e.code,{children:"sandboxNetworkPolicy"}),"）"]}),`
`,(0,n.jsxs)(e.p,{children:["只想让沙盒访问特定的内网接口或代理时用。",(0,n.jsx)(e.strong,{children:"只支持 Linux + pty 后端 + 白名单隔离。"})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backendType"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "pty"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandboxNetworkPolicy"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "public"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allow"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "private"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allowlist"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "rules"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cidr"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "10.20.0.0/16"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "protocol"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tcp"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "ports"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"443"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"] }]"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "dnsServers"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1.1.1.1"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["公网（",(0,n.jsx)(e.code,{children:"public"}),"）和内网（",(0,n.jsx)(e.code,{children:"private"}),"）分开设，每区可选 ",(0,n.jsx)(e.code,{children:"allow"}),"（全放行）、",(0,n.jsx)(e.code,{children:"block"}),"（全阻断）、",(0,n.jsx)(e.code,{children:"allowlist"}),"（只放行规则里的）、",(0,n.jsx)(e.code,{children:"denylist"}),"（只阻断规则里的）。"]}),`
`,(0,n.jsx)(e.li,{children:"规则只认 IP / CIDR，可以限定 TCP / UDP 端口；不支持域名。"}),`
`,(0,n.jsx)(e.li,{children:"过滤在内核里做（nftables + slirp4netns），看的是真实数据包的目标 IP。"}),`
`,(0,n.jsx)(e.li,{children:"在 Dashboard 里：「Bot 配置」→「目标 IP 网络策略」，编辑后点「保存策略」，不用了点「清除网络策略」。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["可信代理出口（",(0,n.jsx)(e.code,{children:'proxyMode: "trusted-egress"'}),"）"]}),"：普通会话可显式把代理后的业务目标控制交给可信出口；代理自身的连接仍受目标 IP 和端口规则约束。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"启用前确认两件事"}),"，否则会话「能启动但上不了网」或「直接起不来」："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["DNS 必须显式填 ",(0,n.jsx)(e.code,{children:"dnsServers"}),"。"]})," 配了策略后，沙盒里的 ",(0,n.jsx)(e.code,{children:"/etc/resolv.conf"})," 只包含 ",(0,n.jsx)(e.code,{children:"dnsServers"})," 里的地址，slirp4netns 自带的 DNS 转发也关闭；不填就没有任何 DNS，所有域名解析失败（",(0,n.jsx)(e.code,{children:"getaddrinfo EAI_AGAIN"}),"），",(0,n.jsx)(e.strong,{children:"全放行的策略也一样"}),"。填宿主 ",(0,n.jsx)(e.code,{children:"/etc/resolv.conf"})," 里的 nameserver 即可（宿主用 systemd-resolved 时那里是 ",(0,n.jsx)(e.code,{children:"127.0.0.53"}),"，沙盒访问不到，要填 ",(0,n.jsx)(e.code,{children:"/run/systemd/resolve/resolv.conf"})," 里的上游地址）；这些地址即使在 ",(0,n.jsx)(e.code,{children:"private"})," 段被阻断，也只放行它们的 53 端口。Dashboard 未配置时的默认模板会自动带上宿主当前的 nameserver。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"普通会话使用代理时要显式选择可信出口。"})," daemon 或 Bot 的 ",(0,n.jsx)(e.code,{children:"env"})," 里有 ",(0,n.jsx)(e.code,{children:"HTTP_PROXY"})," / ",(0,n.jsx)(e.code,{children:"HTTPS_PROXY"})," / ",(0,n.jsx)(e.code,{children:"ALL_PROXY"}),"（含小写）时，非全放行的策略默认拒绝启动会话：代理会替 CLI 解析并转发目标，内核规则看到的只是代理地址。确认代理出口本身可信后可加 ",(0,n.jsx)(e.code,{children:'"proxyMode": "trusted-egress"'}),"，并配置允许连接代理的 TCP 地址和端口；或者移除这些代理变量。启动前会解析每个代理端点的全部 A/AAAA 地址，任何地址被分区规则或有序 drop 拒绝、端口或协议不匹配、DNS 无有效结果、URL 无效时都拒绝启动。loopback 和网络网关别名不能作为代理出口。检查不会改写环境变量，也不会扩宽内核规则；代理后的目标控制仍由代理 ACL 负责。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["插件为会话冻结了",(0,n.jsx)(e.strong,{children:"受保护 HTTP 出站策略"}),"时，目前只支持 ",(0,n.jsx)(e.code,{children:"codex"})," CLI 的受保护模型桥，其它 CLI 会在启动前明确拒绝。此模式不能与通用 ",(0,n.jsx)(e.code,{children:'proxyMode: "trusted-egress"'})," 共用，也不能向任务注入通用代理变量；冲突会直接报错，请移除任务代理并清除通用代理委托配置，模型连接使用受保护模型桥。该桥只转发已授权的模型服务连接，不是通用 HTTP/CONNECT 代理。受保护目标的直连限制按冻结的 IP 和端口加入原策略，其它目的地址继续遵循各自已有规则。"]}),`
`,(0,n.jsxs)(e.p,{children:["认证 token 位于 socket 目录的独立 ",(0,n.jsx)(e.code,{children:"egress-private"})," 子目录，以 ",(0,n.jsx)(e.code,{children:"0700"})," 目录和 ",(0,n.jsx)(e.code,{children:"0600"})," 文件保护；任务文件沙箱同时遮罩 ",(0,n.jsx)(e.code,{children:"/run/botmux-mcp/egress-private"})," 与其宿主规范路径。模型及声明的本地服务桥在文件沙箱外读取 token，任务本身只看到 socket。runner 必须成功安装 nft 规则后才通知就绪、启动桥和执行任务；安装失败退出，不使用一个环境开关或策略存在布尔值冒充安装证明。守卫的请求决策和未登记写候选警告进入日志，不记录 query、请求头或正文。"]}),`
`,(0,n.jsxs)(e.p,{children:["任务的共享业务读取使用 ",(0,n.jsx)(e.code,{children:"BOTMUX_PROTECTED_EGRESS_PROTOCOL=shared-read-v1"}),"，由沙箱随 socket 注入。支持此协议的 CLI 使用本机已有的业务登录凭据，不读取守卫 token；请求标记 ",(0,n.jsx)(e.code,{children:"x-botmux-egress-client: shared-read-v1"})," 仅选择共享出口，不代表用户身份或写授权。守卫必须显式启用该协议，仍校验冻结的策略与目标，并拦截 ",(0,n.jsx)(e.code,{children:"denyRoutes"})," 中的写请求；POST 查询同样可用，无需另建只读操作注册表。业务请求中的 Botmux 内部头会被清理，带认证 token 或 ",(0,n.jsx)(e.code,{children:"x-botmux-loopback-*"})," 的共享请求直接拒绝，不能经该出口调用宿主机内部身份服务。既有模型和受控飞书身份桥仍使用私有 token，不受此共享协议影响。受保护写入仍须走插件并逐次校验当前真人身份与能力，不借用本机共享读身份。"]}),`
`,(0,n.jsx)(e.p,{children:"部署此协议需同时更新 Botmux 与调用方 CLI；旧的持久 CLI 可能保留启动时的环境，安装重启后请新开话题验证。未知协议或缺少必需 socket 时调用方必须报错，不得回退到受保护目标直连；未使用 Botmux 或请求非受保护目标时保持原有行为。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"denyRoutes"})," 对受保护路径的大小写等价变体同样拒绝。pathname 不接受 ",(0,n.jsx)(e.code,{children:"%"})," 编码、",(0,n.jsx)(e.code,{children:";"})," matrix 参数、空白、重复分隔符及点路径等歧义形式；目前没有安全编码白名单。合法 pathname 和 query 原样转发，合法读取接口无需逐项注册；未登记的变更候选仍可放行并产生告警，因此必须维护完整写路由登记。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"剩余边界风险"}),"：本模式按冻结的有限 IP/端口拒绝直连，保留其它私网排障直连，不采用出站默认全封。同主机名的其它 A/AAAA 记录、CDN 或未冻结的替代地址仍可能绕过守卫；不能将本模式视为完整域名隔离或已消除全部写入旁路。需要绝对防绕过时，当前不要使用默认全封（block 不接受例外规则，而受保护模型桥只在模型 host 就是受保护目标时才建立，会让独立模型网关不可达），应把公网段配置为 allowlist 单出口：将模型 host 等必需地址显式列入白名单，或由服务端/网络层提供可证明完整的权限边界。守卫上游当前只尝试 ",(0,n.jsx)(e.code,{children:"frozenAddresses[0]"}),"，尚无多地址故障转移，尤其不能盲目重试可能已执行的写请求。"]}),`
`,(0,n.jsx)(e.p,{children:"关闭会清理当前实例的认证文件；稳定路径已被后继实例轮换时会保留后继文件。跨进程在“比较文件内容 → unlink”之间同时轮换仍有可用性竞态，尚不具备原子条件删除保证；同 session 的跨进程重叠启停需串行化，进一步协议硬化留作后续。"}),`
`,(0,n.jsx)(e.p,{children:"其它限制："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["宿主 ",(0,n.jsx)(e.code,{children:"PATH"})," 上要有 ",(0,n.jsx)(e.code,{children:"slirp4netns"}),"（支持 ",(0,n.jsx)(e.code,{children:"--disable-host-loopback"}),"、",(0,n.jsx)(e.code,{children:"--disable-dns"}),"）、",(0,n.jsx)(e.code,{children:"nft"}),"、",(0,n.jsx)(e.code,{children:"ip"}),"、",(0,n.jsx)(e.code,{children:"unshare"}),"（支持 ",(0,n.jsx)(e.code,{children:"--kill-child"}),"、",(0,n.jsx)(e.code,{children:"--mount-proc"}),"），bwrap 要支持 ",(0,n.jsx)(e.code,{children:"--add-seccomp-fd"})," 和 ",(0,n.jsx)(e.code,{children:"--disable-userns"}),"。不会自动安装，缺任何一项会话都拒绝启动。"]}),`
`,(0,n.jsx)(e.li,{children:"Bot 没单独设后端时用 daemon 默认后端（tmux），要在 Dashboard「会话后端」里改成 pty。"}),`
`,(0,n.jsx)(e.li,{children:"配了策略后，切换沙盒模式或后端会被拒绝，要先「清除网络策略」。"}),`
`,(0,n.jsx)(e.li,{children:"策略在话题创建时就定下来。清除或修改后，已有话题（包括 daemon 重启后恢复的）仍按旧策略，要新开话题才生效。"}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"沙盒里能做什么不能做什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#沙盒里能做什么不能做什么",children:"#"}),"沙盒里能做什么、不能做什么"]}),`
`,(0,n.jsxs)(e.h3,{id:"botmux-send-照常可用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-send-照常可用",children:"#"}),(0,n.jsx)(e.code,{children:"botmux send"})," 照常可用"]}),`
`,(0,n.jsxs)(e.p,{children:["Linux 上，沙盒里的 CLI 调 ",(0,n.jsx)(e.code,{children:"botmux send"})," 发文字、卡片、图片或附件时，请求先写进会话私有的中转目录，由沙盒外的 daemon 代为发送。macOS 的白名单隔离默认由沙盒里的 CLI 自己调飞书，发送前先向 daemon 核实本轮的来源。"]}),`
`,(0,n.jsxs)(e.p,{children:["注意：白名单隔离默认",(0,n.jsx)(e.strong,{children:"能读到"}),"这个 Bot 自己的飞书 App Secret（",(0,n.jsx)(e.code,{children:"<BOT_HOME>/send-cred.json"}),"），",(0,n.jsx)(e.code,{children:"botmux history"}),"、",(0,n.jsx)(e.code,{children:"botmux quoted"})," 等命令就是靠它直连飞书的。能指使 agent 的人因此可以让它直接用这个密钥换应用身份的 token，绕开 daemon 的所有检查。不希望这样时，打开下面的 ",(0,n.jsx)(e.code,{children:"sandboxWithholdBotSecret"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["发到本话题以外的地方（",(0,n.jsx)(e.code,{children:"--top-level"})," 发群顶层、",(0,n.jsx)(e.code,{children:"--chat-id"})," 跨群、",(0,n.jsx)(e.code,{children:"--into"})," 发到某条消息的话题）也可以，但目标由 daemon 重新核实："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"本会话所在的群总是允许；"}),`
`,(0,n.jsx)(e.li,{children:"其它群必须是这个 Bot 在里面的普通群（不是单聊、不是外部群），并且本轮发消息的人（没有真人时是会话 owner）也在那个群里、有和 Bot 对话的权限；"}),`
`,(0,n.jsx)(e.li,{children:"查不到这些信息时一律拒绝。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"withhold-bot-secret",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#withhold-bot-secret",children:"#"}),"不把 Bot 密钥放进沙盒（",(0,n.jsx)(e.code,{children:"sandboxWithholdBotSecret"}),"）"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sandbox"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"oncall"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sandboxWithholdBotSecret"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"开启后："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["沙盒里读不到 ",(0,n.jsx)(e.code,{children:"send-cred.json"}),"，agent 拿不到这个 Bot 的 App Secret，也就换不到应用身份的 token；"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"botmux send"}),"、",(0,n.jsx)(e.code,{children:"botmux dispatch"}),"、",(0,n.jsx)(e.code,{children:"botmux history"}),"、",(0,n.jsx)(e.code,{children:"botmux quoted"})," 都写进会话中转目录，由 daemon 在沙盒外执行。macOS 也因此用上和 Linux 一样的中转；"]}),`
`,(0,n.jsxs)(e.li,{children:["daemon 执行 ",(0,n.jsx)(e.code,{children:"history"})," 时固定读本会话；执行 ",(0,n.jsx)(e.code,{children:"quoted"})," 时，被引用的消息必须在本会话所在的群里，否则拒绝。引用消息里的图片和文件由 daemon 下载后传回，放在会话中转目录里；"]}),`
`,(0,n.jsxs)(e.li,{children:["经中转的 ",(0,n.jsx)(e.code,{children:"history"})," 只支持 ",(0,n.jsx)(e.code,{children:"--limit"}),"（最多 100）、",(0,n.jsx)(e.code,{children:"--scope"}),"、",(0,n.jsx)(e.code,{children:"--with-card-json"}),"；",(0,n.jsx)(e.code,{children:"quoted"})," 一次只读一条，支持 ",(0,n.jsx)(e.code,{children:"--raw"}),"。其它选项会直接报错；"]}),`
`,(0,n.jsxs)(e.li,{children:["沙盒里看不到宿主其它进程的参数和环境（macOS 下拒绝对其它进程的 process-info 与 ",(0,n.jsx)(e.code,{children:"kern.procargs"})," 查询）；"]}),`
`,(0,n.jsxs)(e.li,{children:["本 Bot 的附件目录 ",(0,n.jsx)(e.code,{children:"attachments/<appId>"})," 在沙盒里变成只读（入站附件照常可读；写入都由 daemon 完成）；"]}),`
`,(0,n.jsxs)(e.li,{children:["会话里 ",(0,n.jsx)(e.code,{children:"lark-cli"})," 的 Bot 身份（默认身份和 ",(0,n.jsx)(e.code,{children:"--as bot"}),"）不可用，",(0,n.jsx)(e.code,{children:"--as user"})," 照常；其它需要在沙盒里直连飞书的命令（例如 ",(0,n.jsx)(e.code,{children:"botmux bots list"}),"）会失败。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["只对白名单隔离（",(0,n.jsx)(e.code,{children:"oncall"}),"）生效，scratch 沙盒不受影响。和其它沙盒选项一样，在会话创建时定下来，改了之后对新会话生效。"]}),`
`,(0,n.jsxs)(e.h3,{id:"宿主管理命令要回宿主执行",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#宿主管理命令要回宿主执行",children:"#"}),"宿主管理命令要回宿主执行"]}),`
`,(0,n.jsxs)(e.p,{children:["沙盒看不到宿主上的 supervisor / daemon 进程。在沙盒里跑 ",(0,n.jsx)(e.code,{children:"botmux status / logs / start / stop / restart / start-bot / stop-bot"})," 时，会提示「当前在 botmux 沙盒内」，请到宿主终端执行。",(0,n.jsx)(e.strong,{children:"fleet 多半正常运行，不要因此重启。"})]}),`
`,(0,n.jsxs)(e.h3,{id:"通用限制两种沙盒都适用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用限制两种沙盒都适用",children:"#"}),"通用限制（两种沙盒都适用）"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不能 adopt"}),"：沙盒只能包住从头启动的 CLI，",(0,n.jsx)(e.code,{children:"/adopt"})," 会被拒绝，请新开会话。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Codex RPC 输入不启用"}),"：沙盒下 Codex 走普通终端输入（不用 ",(0,n.jsx)(e.code,{children:"codexRpcInput"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动态单卡不启用"}),"：沙盒会话固定用默认卡片模式，见",(0,n.jsx)(e.a,{href:"/cards.html",children:"卡片"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Skill 是启动时的快照"}),"：会话启动时把已启用的受管 skill 复制一份给它，之后更新 skill 要 ",(0,n.jsx)(e.code,{children:"/restart"})," 或新开会话。链接安装（",(0,n.jsx)(e.code,{children:"local-link"}),"）和 CLI 原生 skill 目录里的 skill 在白名单隔离下不可用，",(0,n.jsx)(e.code,{children:"botmux skill show"})," 会提示改用复制安装。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"沙盒里装的东西不落到宿主"}),"：让 CLI 装全局 skill、全局包或改全局配置，白名单隔离下要么写不进去、要么写到 Bot 专属目录；scratch 下写进一次性副本。要全局生效的安装请在宿主上做（Dashboard 或宿主 shell）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"子代理也在沙盒里"}),"：CLI 派生的子代理和子进程继承同一套文件和网络限制。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["零注入（",(0,n.jsx)(e.code,{children:'promptInjection: "none"'}),"）"]}),"：白名单隔离完全支持；scratch 下 Cursor 和 Antigravity 不支持（转写写在一次性副本里采集不到），其它 CLI 正常。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"支持哪些会话后端",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持哪些会话后端",children:"#"}),"支持哪些会话后端"]}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"后端"}),(0,n.jsx)(e.th,{children:"开沙盒后"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"pty、tmux、hc"}),(0,n.jsx)(e.td,{children:"正常支持"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"zellij、herdr、zmx 等其它本地持久后端"}),(0,n.jsxs)(e.td,{children:["建不出同样的文件边界，",(0,n.jsx)(e.strong,{children:"拒绝启动"}),"，请换成 pty 或 tmux"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Riff、remote-runner 等远端后端"}),(0,n.jsxs)(e.td,{children:["CLI 在远端执行，本地沙盒",(0,n.jsx)(e.strong,{children:"不生效"}),"（会话照常启动，隔离由远端负责）；但同时配了 ",(0,n.jsx)(e.code,{children:"sandboxNetworkPolicy"})," 会拒绝启动"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"mojo"}),(0,n.jsx)(e.td,{children:"确认整个在远端执行时同远端后端；在本机执行时同本地后端，开沙盒拒绝启动"})]})]})]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"linux-namespace",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#linux-namespace",children:"#"}),"容器 / 受限主机上的前置条件"]}),`
`,(0,n.jsx)(e.p,{children:"Linux 沙盒依赖内核命名空间（namespace），Docker 等容器和加固过的主机经常默认挡住。按档位核对："}),`



































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"需要的能力"}),(0,n.jsx)(e.th,{children:"白名单隔离"}),(0,n.jsx)(e.th,{children:"scratch"}),(0,n.jsx)(e.th,{children:"网络策略"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"bwrap + 非特权 user namespace + mount / PID namespace"}),(0,n.jsx)(e.td,{children:"✅"}),(0,n.jsx)(e.td,{children:"✅"}),(0,n.jsx)(e.td,{children:"✅"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["root：内核 overlayfs；非 root：",(0,n.jsx)(e.code,{children:"fuse-overlayfs"})," + ",(0,n.jsx)(e.code,{children:"/dev/fuse"})]}),(0,n.jsx)(e.td,{}),(0,n.jsx)(e.td,{children:"✅"}),(0,n.jsx)(e.td,{})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["root（用 ",(0,n.jsx)(e.code,{children:'scratchStorage: "tmpfs"'})," 时；非 root 用 ",(0,n.jsx)(e.code,{children:'"disk"'}),"）"]}),(0,n.jsx)(e.td,{}),(0,n.jsx)(e.td,{children:"✅"}),(0,n.jsx)(e.td,{})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["bwrap 支持 ",(0,n.jsx)(e.code,{children:"--add-seccomp-fd"}),"、",(0,n.jsx)(e.code,{children:"--disable-userns"}),"，及上节的网络工具"]}),(0,n.jsx)(e.td,{}),(0,n.jsx)(e.td,{}),(0,n.jsx)(e.td,{children:"✅"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"补充说明："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"用哪个 bwrap"}),"：优先用系统包的 ",(0,n.jsx)(e.code,{children:"/usr/bin/bwrap"}),"、",(0,n.jsx)(e.code,{children:"/bin/bwrap"}),"，都没有才用 ",(0,n.jsx)(e.code,{children:"PATH"})," 上的并在日志里警告一次。Codex 会在 ",(0,n.jsx)(e.code,{children:"~/.local/bin/bwrap"})," 放一份自带版本，它排在前面时沙盒会话会一启动就退出；用系统包管理器装 ",(0,n.jsx)(e.code,{children:"bubblewrap"})," 即可。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"setuid 的系统 bwrap"}),"（如 Debian 10 自带的 ",(0,n.jsx)(e.code,{children:"/usr/bin/bwrap"})," 0.3.1）：它以 root 身份创建沙盒的 user namespace，botmux 以普通用户运行时，内核不允许它读取沙盒里 CLI 进程的 ",(0,n.jsx)(e.code,{children:"/proc/<pid>/fd"}),"，同一个 uid 也不行。TRAE（",(0,n.jsx)(e.code,{children:"traex"}),"）会改从内核锁表 ",(0,n.jsx)(e.code,{children:"/proc/locks"})," 认出自己的会话，回复照常采集；其它靠进程打开的文件定位会话记录的 CLI 在这类主机上可能采集不到回复，话题里的提示会写明是「权限被拒」，worker 日志里有具体进程和原因。不需要、也不要为此去掉 setuid 位或放宽内核设置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"软链的系统目录"}),"：",(0,n.jsx)(e.code,{children:"/opt"}),"、",(0,n.jsx)(e.code,{children:"/usr"}),"、",(0,n.jsx)(e.code,{children:"/etc"})," 本身是软链时，沙盒会在里面重建同样的软链。真实路径是同名目录（如 ",(0,n.jsx)(e.code,{children:"/opt -> /data00/opt"}),"）时，照旧把它只读挂进去；指向别处（如整块数据盘的根 ",(0,n.jsx)(e.code,{children:"/opt -> /data00"}),"）时只重建软链、不放行目标——目标下只有工作目录、CLI 运行时和 ",(0,n.jsx)(e.code,{children:"sandboxPaths"})," 显式授权的部分可见，不会因为基线放行 ",(0,n.jsx)(e.code,{children:"/opt"})," 就把整块盘暴露出去。会话要用 ",(0,n.jsx)(e.code,{children:"/opt"})," 下的工具链时，把对应子目录加进 ",(0,n.jsx)(e.code,{children:"sandboxPaths.readOnly"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不会去掉 PID 隔离降级运行"}),"：同机其它 Bot 的进程环境里有明文凭据，没有 PID 隔离时沙盒能通过 ",(0,n.jsx)(e.code,{children:"/proc"})," 读到。所以普通部署挂不上 procfs 就拒绝启动（仅核心专用部署 ",(0,n.jsx)(e.code,{children:"BOTMUX_CORE_ONLY=1"})," 允许）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["botmux ",(0,n.jsx)(e.strong,{children:"不会"}),"在沙盒起不来时裸跑 CLI，而是拒绝启动会话。常见报错："]}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"报错"}),(0,n.jsx)(e.th,{children:"意思"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"sandbox requested but could not be established (bwrap missing or setup failed)"})}),(0,n.jsx)(e.td,{children:"白名单隔离起不来"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"scratch 沙箱没能建立：<原因>。<修法>"})}),(0,n.jsxs)(e.td,{children:["scratch 起不来，话题里直接给出原因和修法（缺依赖、非 root 用了内存存储、",(0,n.jsx)(e.code,{children:"/dev/fuse"})," 不可用、存储设置与会话不一致等）。只有机器重启导致内存存储丢失这一种要新开会话"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'[scratch-sandbox] tmpfs upper slot mount failed (non-root host? use scratchStorage "disk")'})}),(0,n.jsx)(e.td,{children:"非 root 主机用了内存存储"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"[scratch-sandbox] missing deps (...)"})}),(0,n.jsx)(e.td,{children:"缺 bubblewrap 或 fuse-overlayfs，且没法自动安装（只有 root 或免密 sudo 时才会尝试）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"bubblewrap cannot establish the required user/mount/PID namespaces"})}),(0,n.jsx)(e.td,{children:"主机探测失败，常见于容器"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"[device-credential-isolation] ... credential-only bubblewrap could not be established"})}),(0,n.jsx)(e.td,{children:"接入了托管平台、持有设备凭据的机器，不管开没开沙盒都会用 bwrap 遮住凭据；这条说明 bwrap 在这台机器上用不了"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"排查步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#排查步骤",children:"#"}),"排查步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"直接试 bwrap："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"bwrap"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --unshare-user"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --unshare-pid"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bind"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --proc"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /proc"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" &&"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" echo"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ok"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"失败说明命名空间被挡了，先解决这一步，botmux 这边不用改。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"看非特权 user namespace 是否被关："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"cat /proc/sys/user/max_user_namespaces"}),"，为 ",(0,n.jsx)(e.code,{children:"0"})," 表示禁用；"]}),`
`,(0,n.jsxs)(e.li,{children:["部分发行版还有 ",(0,n.jsx)(e.code,{children:"/proc/sys/kernel/unprivileged_userns_clone"}),"，为 ",(0,n.jsx)(e.code,{children:"0"})," 表示禁用；"]}),`
`,(0,n.jsxs)(e.li,{children:["较新的 Ubuntu 可能用 AppArmor（",(0,n.jsx)(e.code,{children:"kernel.apparmor_restrict_unprivileged_userns"}),"）限制。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在容器里：默认 seccomp 配置可能拦截 ",(0,n.jsx)(e.code,{children:"clone"})," / ",(0,n.jsx)(e.code,{children:"unshare"}),"，AppArmor / SELinux 可能拦截 ",(0,n.jsx)(e.code,{children:"mount"}),"。按容器运行时放宽，例如 ",(0,n.jsx)(e.code,{children:"--security-opt seccomp=..."}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["scratch 非 root：确认 ",(0,n.jsx)(e.code,{children:"ls -l /dev/fuse"})," 存在、",(0,n.jsx)(e.code,{children:"fuse-overlayfs"})," 已安装；容器要把设备传进去（如 ",(0,n.jsx)(e.code,{children:"--device /dev/fuse"}),"）。scratch 以 root 运行时，容器还需要挂载能力（如 ",(0,n.jsx)(e.code,{children:"--cap-add SYS_ADMIN"}),"）。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["网络策略：",(0,n.jsx)(e.code,{children:"bwrap --help"})," 里要有 ",(0,n.jsx)(e.code,{children:"--add-seccomp-fd"})," 和 ",(0,n.jsx)(e.code,{children:"--disable-userns"}),"，太旧就升级 bubblewrap。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"放宽容器隔离会削弱容器本身的安全边界，请按你的环境权衡。"}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"容易混淆的三件事",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#容易混淆的三件事",children:"#"}),"容易混淆的三件事"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Oncall 目录 ≠ 沙盒"}),"：",(0,n.jsx)(e.code,{children:"/oncall bind <目录>"})," 只是把 Bot 在本群锚定到一个工作目录、让群成员能直接对话，",(0,n.jsx)(e.strong,{children:"不限制"})," CLI 能读写哪些文件。要限制，另开白名单隔离。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"CLI 免审批 ≠ 关闭沙盒"}),"：botmux 默认给 CLI 加的免审批参数（",(0,n.jsx)(e.code,{children:"--dangerously-*"}),"、",(0,n.jsx)(e.code,{children:"--yolo"})," 等，可用 ",(0,n.jsx)(e.code,{children:"disableCliBypass"})," 关掉）只关掉 CLI ",(0,n.jsx)(e.strong,{children:"自带"}),"的审批 / 沙盒；botmux 的文件沙盒在 CLI 外层，照样生效。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:[(0,n.jsx)(e.code,{children:"/grant"})," 只给对话权"]}),"：它让成员能和 Bot 对话，不给 ",(0,n.jsx)(e.code,{children:"/cd"}),"、",(0,n.jsx)(e.code,{children:"/restart"})," 等操作权，也不改变沙盒和凭证。详见",(0,n.jsx)(e.a,{href:"/permissions.html",children:"权限与授权"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.hr,{}),`
`,(0,n.jsxs)(e.h2,{id:"多人共用一个-bot-时隔离是叠出来的",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多人共用一个-bot-时隔离是叠出来的",children:"#"}),"多人共用一个 Bot 时，隔离是叠出来的"]}),`
`,(0,n.jsx)(e.p,{children:"没有哪一层能全包，按需要叠加："}),`



























































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"层"}),(0,n.jsx)(e.th,{children:"隔离了什么"}),(0,n.jsx)(e.th,{children:"没隔离什么"}),(0,n.jsx)(e.th,{children:"在哪配"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"会话"}),(0,n.jsx)(e.td,{children:"每个话题一个独立 CLI 进程、独立上下文和会话记录"}),(0,n.jsx)(e.td,{children:"文件：各会话看到同一份宿主文件，指向同一目录时能看到彼此的改动；账号：共用 Bot 的模型账号与凭证"}),(0,n.jsx)(e.td,{children:"自动（每个新话题一个会话）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"worktree"}),(0,n.jsx)(e.td,{children:"每个话题在独立的 git worktree / 分支上改代码，互不覆盖"}),(0,n.jsx)(e.td,{children:"文件访问范围不变，仍能读写 worktree 外的宿主文件"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"/tw"}),"、",(0,n.jsx)(e.code,{children:"/repo wt <仓库> [分支]"}),"，见",(0,n.jsx)(e.a,{href:"/slash-commands.html",children:"斜杠命令"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"文件沙盒：关闭"}),(0,n.jsx)(e.td,{children:"无"}),(0,n.jsx)(e.td,{children:"全部"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"sandbox"})," 不写 / ",(0,n.jsx)(e.code,{children:"false"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"文件沙盒：白名单隔离"}),(0,n.jsx)(e.td,{children:"白名单以外的读写；凭证、其它仓库、其它 Bot 的数据；Claude 家族与 Codex 的数据目录按 Bot 分开"}),(0,n.jsxs)(e.td,{children:["白名单内（含工作目录）的写入直接落宿主，",(0,n.jsx)(e.code,{children:"workingDir"})," 为缺省 ",(0,n.jsx)(e.code,{children:"~"})," 时整个家目录都在白名单里；其它 CLI 仍用宿主全局数据目录；网络默认不限；同一 Bot 的会话共用模型账号和 CLI 数据目录"]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:'sandbox: "oncall"'})," + ",(0,n.jsx)(e.code,{children:"sandboxPaths"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"文件沙盒：scratch"}),(0,n.jsx)(e.td,{children:"写入（落在一次性副本里）；botmux 自身凭证"}),(0,n.jsx)(e.td,{children:"读：宿主大部分文件可读，包括他人的 token；macOS 上缓存 / 偏好和系统临时目录仍写真实磁盘；网络默认不限"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:'sandbox: "scratch"'})," + ",(0,n.jsx)(e.code,{children:"scratchStorage"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"按人工具凭据"}),(0,n.jsxs)(e.td,{children:["lark-cli 等受管工具按",(0,n.jsx)(e.strong,{children:"本轮发消息的人"}),"自己的授权执行，未授权就拒绝，不借用 owner 或别人的登录"]}),(0,n.jsx)(e.td,{children:"模型账号、文件访问和其它未受管工具仍是机器 / Bot 身份"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"triggerUserAuth"}),"；飞书侧个人授权用 ",(0,n.jsx)(e.code,{children:"/login"}),"，其它受管工具未授权时会收到授权链接"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"模型账号"}),(0,n.jsxs)(e.td,{children:["不同 Bot 用不同模型账号（Claude：",(0,n.jsx)(e.code,{children:"credentialsSourceDir"}),"，oncall 或关闭沙盒时可用；Codex：",(0,n.jsx)(e.code,{children:'codexAuthSync: "isolated"'}),"）"]}),(0,n.jsx)(e.td,{children:"按 Bot 分、不按人分：同一个 Bot 的使用者共用一个模型账号"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"bots.json"})," 对应字段"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"系统用户"}),(0,n.jsx)(e.td,{children:"系统级文件权限、进程、家目录完全分开"}),(0,n.jsx)(e.td,{children:"botmux 不提供这一层：一个 daemon 下所有 Bot 和会话都是同一个系统用户"}),(0,n.jsxs)(e.td,{children:["每个系统用户各自部署一套 botmux（各自的 ",(0,n.jsx)(e.code,{children:"~/.botmux"}),"）"]})]})]})]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...d.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(i,{...s})}):i(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Fsandbox.md"]={toc:[{id:"先选一档",text:"先选一档",depth:2},{id:"怎么开启",text:"怎么开启",depth:2},{id:"在-dashboard-里切换推荐",text:"在 Dashboard 里切换（推荐）",depth:3},{id:"在-botsjson-里写",text:"在 `bots.json` 里写",depth:3},{id:"改了之后什么时候生效",text:"改了之后什么时候生效",depth:3},{id:"用环境变量强制开整台机器",text:"用环境变量强制开（整台机器）",depth:3},{id:"白名单隔离oncall",text:"白名单隔离（`oncall`）",depth:2},{id:"沙盒里能看到什么",text:"沙盒里能看到什么",depth:3},{id:"加白名单或加遮罩sandboxpaths",text:"加白名单或加遮罩（`sandboxPaths`）",depth:3},{id:"各-cli-的数据目录放在哪",text:"各 CLI 的数据目录放在哪",depth:3},{id:"哪些-cli-已验证可用",text:"哪些 CLI 已验证可用",depth:3},{id:"和-wrappercli-一起用",text:"和 `wrapperCli` 一起用",depth:3},{id:"多账号与凭证",text:"多账号与凭证",depth:3},{id:"credentials-source-dir",text:"一机多账号：给 Claude Bot 配独立账号",depth:4},{id:"scratch-一次性沙盒",text:"scratch 一次性沙盒",depth:2},{id:"它是怎么工作的",text:"它是怎么工作的",depth:3},{id:"存储方式和参数",text:"存储方式和参数",depth:3},{id:"网络沙盒",text:"网络沙盒",depth:2},{id:"完全断网sandboxnetwork-false",text:"完全断网（`sandboxNetwork: false`）",depth:3},{id:"按目标-ip-放行sandboxnetworkpolicy",text:"按目标 IP 放行（`sandboxNetworkPolicy`）",depth:3},{id:"沙盒里能做什么不能做什么",text:"沙盒里能做什么、不能做什么",depth:2},{id:"botmux-send-照常可用",text:"`botmux send` 照常可用",depth:3},{id:"withhold-bot-secret",text:"不把 Bot 密钥放进沙盒（`sandboxWithholdBotSecret`）",depth:3},{id:"宿主管理命令要回宿主执行",text:"宿主管理命令要回宿主执行",depth:3},{id:"通用限制两种沙盒都适用",text:"通用限制（两种沙盒都适用）",depth:3},{id:"支持哪些会话后端",text:"支持哪些会话后端",depth:3},{id:"linux-namespace",text:"容器 / 受限主机上的前置条件",depth:2},{id:"排查步骤",text:"排查步骤",depth:3},{id:"容易混淆的三件事",text:"容易混淆的三件事",depth:2},{id:"多人共用一个-bot-时隔离是叠出来的",text:"多人共用一个 Bot 时，隔离是叠出来的",depth:2}],title:"文件与网络沙盒（Sandbox）",headingTitle:"文件与网络沙盒（Sandbox）",frontmatter:{}},r.d(e,{},{default:c})}}]);