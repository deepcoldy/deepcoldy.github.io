"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["h"],{KA(s,e,n){n.N(e);var i=n.r("A"),r=n.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",input:"input",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"插件plugin开发与发布",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#插件plugin开发与发布",children:"#"}),"插件（Plugin）开发与发布"]}),`
`,(0,i.jsxs)(e.p,{children:["Botmux 插件就是",(0,i.jsx)(e.strong,{children:"一个 npm 包"}),"。装上之后，它可以给 Agent 加 Skill 和 MCP 工具，给 ",(0,i.jsx)(e.code,{children:"botmux"})," 命令行加子命令，给 Dashboard 加页面，跑一个常驻的后台服务，还能注册飞书里的 ",(0,i.jsx)(e.code,{children:"/斜杠指令"})," 和卡片按钮。"]}),`
`,(0,i.jsx)(e.p,{children:"先看你要做什么："}),`





















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"我想…"}),(0,i.jsx)(e.th,{children:"看这里"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"装一个现成的插件、给某个 Bot 开启"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.a,{href:"#%E5%AE%89%E8%A3%85%E5%92%8C%E7%AE%A1%E7%90%86%E6%8F%92%E4%BB%B6",children:"安装和管理插件"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"从零写一个插件"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.a,{href:"#%E4%BA%94%E5%88%86%E9%92%9F%E4%B8%8A%E6%89%8B",children:"五分钟上手"})," → ",(0,i.jsx)(e.a,{href:"#%E5%BC%80%E5%8F%91%E5%90%84%E7%B1%BB%E6%89%A9%E5%B1%95",children:"开发各类扩展"})]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"把插件发到 npm、登记到插件市场"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.a,{href:"#%E5%8F%91%E5%B8%83%E5%88%B0-npm",children:"发布到 npm"})," → ",(0,i.jsx)(e.a,{href:"#%E7%99%BB%E8%AE%B0%E6%8F%92%E4%BB%B6%E5%B8%82%E5%9C%BA",children:"登记插件市场"})]})]})]})]}),`
`,(0,i.jsxs)(e.blockquote,{children:[`
`,(0,i.jsx)(e.p,{children:"安装第三方插件就等于信任它的作者：插件代码以运行 Botmux 的系统用户身份执行。Dashboard 的确认安装会跳过 npm 生命周期脚本；普通 CLI 安装仍可能运行这些脚本。只装你信得过的包，目录收录不代表安全背书。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"插件能提供什么",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#插件能提供什么",children:"#"}),"插件能提供什么"]}),`
`,(0,i.jsxs)(e.p,{children:["插件按",(0,i.jsx)(e.strong,{children:"固定目录"}),"交付能力，Botmux 安装时自动扫描，不需要额外注册。所有入口都在构建产物 ",(0,i.jsx)(e.code,{children:"dist/"})," 里："]}),`























































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"能力"}),(0,i.jsx)(e.th,{children:"用途"}),(0,i.jsxs)(e.th,{children:["安装后入口（相对 ",(0,i.jsx)(e.code,{children:"dist/"}),"）"]})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Skill"}),(0,i.jsx)(e.td,{children:"给 Agent 的操作说明"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"skills/<name>/SKILL.md"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"MCP"}),(0,i.jsx)(e.td,{children:"给 Agent 的工具（每个插件最多一个 server）"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"mcp/index.json"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"CLI 命令"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"botmux <命令>"})," 形式的运维入口"]}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"cli/index.js"})," + ",(0,i.jsx)(e.code,{children:"cli/commands.json"})]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Dashboard 页面"}),(0,i.jsx)(e.td,{children:"Dashboard 里的插件专属页"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"dashboard/index.js"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Dashboard 设置"}),(0,i.jsx)(e.td,{children:"插件页读写配置的服务端适配器（可选）"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"server/settings.js"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Host Service"}),(0,i.jsx)(e.td,{children:"常驻后台进程，比如本地 HTTP 服务"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"service/index.js"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"飞书斜杠指令"}),(0,i.jsxs)(e.td,{children:["群里发 ",(0,i.jsx)(e.code,{children:"/xxx"})," 直接交给插件处理"]}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"commands/index.json"}),"（需要 Host Service）"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"卡片按钮回调"}),(0,i.jsx)(e.td,{children:"插件发的卡片，按钮点击交给插件处理"}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"card-actions/index.json"}),"（需要 Host Service）"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"外部 Webhook"}),(0,i.jsxs)(e.td,{children:["接收外部系统的 HTTP ",(0,i.jsx)(e.code,{children:"POST"})," 回调并原样转发给插件服务"]}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"webhooks/index.json"}),"（需要 Host Service）"]})]})]})]}),`
`,(0,i.jsx)(e.p,{children:"没有通用的 daemon/worker 钩子。长期运行的逻辑放进 Host Service，给 Agent 的能力放进 MCP 或 Skill，给人用的运维入口放进 CLI 命令。"}),`
`,(0,i.jsxs)(e.h2,{id:"五分钟上手",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#五分钟上手",children:"#"}),"五分钟上手"]}),`
`,(0,i.jsxs)(e.p,{children:["开发插件需要 ",(0,i.jsx)(e.strong,{children:"Node.js 22+"}),"，并且 ",(0,i.jsx)(e.code,{children:"npm"})," 在 ",(0,i.jsx)(e.code,{children:"PATH"})," 里：生成器会用 npm 搭脚手架、装依赖、跑测试。（这只是开发插件的要求，Botmux 本身是自包含二进制，不需要 Node，见 ",(0,i.jsx)(e.a,{href:"/quickstart.html",children:"快速接入"}),"。）"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. 装好 botmux（任选一种）"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# npm install -g botmux@latest"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. 生成插件项目"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" init"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cd"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" botmux-plugin-my-plugin"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. 以开发模式安装并启用"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ."}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --link"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 4. 试一下示例命令"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin:hello"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"plugin init"})," 会基于官方模板生成项目，并自动跑完 ",(0,i.jsx)(e.code,{children:"npm install"}),"、",(0,i.jsx)(e.code,{children:"npm test"}),"（",(0,i.jsx)(e.code,{children:"git init"})," 尽力而为，失败不影响）。默认得到："]}),`





























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"项"}),(0,i.jsx)(e.th,{children:"默认值"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"目录名"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"botmux-plugin-my-plugin"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"npm 包名"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"@botmux-ai/plugin-my-plugin"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Plugin ID"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"my-plugin"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"CLI 命令前缀"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"my-plugin:"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"示例"}),(0,i.jsx)(e.td,{children:"每种基础扩展各一个"})]})]})]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"@botmux-ai"})," 是官方 npm 组织。你没有这个 scope 的发布权限时，把 ",(0,i.jsx)(e.code,{children:"package.json"})," 的 ",(0,i.jsx)(e.code,{children:"name"})," 改成你自己的包名，比如 ",(0,i.jsx)(e.code,{children:"@your-org/plugin-my-plugin"}),"。Plugin ID 可以保持 ",(0,i.jsx)(e.code,{children:"my-plugin"}),"，但安装第三方包时要写完整包名。"]}),`
`,(0,i.jsxs)(e.h2,{id:"安装和管理插件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装和管理插件",children:"#"}),"安装和管理插件"]}),`
`,(0,i.jsxs)(e.h3,{id:"安装",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装",children:"#"}),"安装"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 第三方包：写完整包名，建议固定精确版本"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @your-org/plugin-my-plugin@1.2.3"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 官方短 ID：自动展开为 @botmux-ai/plugin-my-plugin"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 本地目录或打好的 tarball"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./path/to/plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "file:/absolute/path/plugin-package.tgz"'})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["安装只做三件事：下载、校验 manifest、扫描扩展入口并把 ",(0,i.jsx)(e.code,{children:"dist/"})," 存到 ",(0,i.jsx)(e.code,{children:"~/.botmux/plugins/<id>/"}),"。",(0,i.jsx)(e.strong,{children:"安装不会执行插件代码，也不会启动 Service"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"启用选择对哪些-bot-生效",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用选择对哪些-bot-生效",children:"#"}),"启用：选择对哪些 Bot 生效"]}),`
`,(0,i.jsx)(e.p,{children:"安装后还要启用，插件才会出现在会话里："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 机器默认：对所有 Bot 生效（包括以后新加的 Bot）"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 只对某个 Bot 生效；all = 给当前所有 Bot 各写一份"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"index"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"all"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 关闭"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" disable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" disable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"index"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"all"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["不带 ",(0,i.jsx)(e.code,{children:"--bot"})," 就是机器默认作用域（写在 ",(0,i.jsx)(e.code,{children:"~/.botmux/config.json"})," 的 ",(0,i.jsx)(e.code,{children:"plugins"}),"），不需要 ",(0,i.jsx)(e.code,{children:"--global"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["按 Bot 启用写在 ",(0,i.jsx)(e.code,{children:"bots.json"})," 对应 Bot 的 ",(0,i.jsx)(e.code,{children:"plugins"})," 字段，和机器默认是",(0,i.jsx)(e.strong,{children:"叠加"}),"关系。"]}),`
`,(0,i.jsx)(e.li,{children:"已经在机器默认启用的插件，要先关掉机器默认，才能按 Bot 单独配置。"}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"启用、禁用或更新后，请新开一个会话"}),"。已在运行的 CLI 不会热加载新的 Skill/MCP。飞书斜杠指令例外：下一条消息就生效。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"botmux plugin list"})," 查看已安装插件和机器默认是否启用。"]}),`
`,(0,i.jsxs)(e.h3,{id:"在-dashboard-里管理",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-dashboard-里管理",children:"#"}),"在 Dashboard 里管理"]}),`
`,(0,i.jsx)(e.p,{children:"Dashboard 侧栏的「插件」页有「已安装」和「发现」两个视图，沿用 Dashboard 的深浅主题。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"「已安装」支持搜索和来源筛选，默认显示名称、介绍、适用范围、启用状态和管理入口。"}),`
`,(0,i.jsx)(e.li,{children:"「管理」保留机器默认、按 Bot 启用、插件设置与侧栏固定；技术能力、包信息和后台服务控制收进默认折叠的「高级设置」。"}),`
`,(0,i.jsxs)(e.li,{children:["「发现」读取 ",(0,i.jsx)(e.a,{href:"https://github.com/botmux-ai/plugin-market",rel:"noopener noreferrer",target:"_blank",children:"插件目录"}),"，支持搜索、详情和安装。目录暂不可达时显示缓存或明确的不可用状态。"]}),`
`,(0,i.jsx)(e.li,{children:"安装前展示 npm 包名、精确版本和 SHA-512 完整性。确认只对当前管理身份有效，五分钟过期；期间插件记录改变、被替换或管理凭证失效，需要重新确认。安装不会自动启用插件。"}),`
`,(0,i.jsx)(e.li,{children:"卸载前必须关闭全部启用范围并停止后台服务，再确认所卸载的软件包与版本。确认后的检查还会在实际落盘前重做。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["安装和卸载只开放给本机管理身份，并校验 CSRF。目录浏览与安装依赖网络，安装还要求 ",(0,i.jsx)(e.code,{children:"npm"})," 和 ",(0,i.jsx)(e.code,{children:"tar"})," 在 ",(0,i.jsx)(e.code,{children:"PATH"})," 中。插件包必须预先构建 ",(0,i.jsx)(e.code,{children:"dist/"}),"，不能依赖安装脚本生成运行时文件。"]}),`
`,(0,i.jsxs)(e.p,{children:["插件卡片的介绍来自 npm ",(0,i.jsx)(e.code,{children:"package.json"})," 的 ",(0,i.jsx)(e.code,{children:"description"}),"；可选的 ",(0,i.jsx)(e.code,{children:"botmux.audience"})," 用于显示适用人群或前提条件。这些字段只是展示信息，不能代替插件自身的鉴权检查。"]}),`
`,(0,i.jsxs)(e.p,{children:["插件自带的页面在 ",(0,i.jsx)(e.code,{children:"#/plugins/<plugin-id>"}),"。更多 Dashboard 说明见 ",(0,i.jsx)(e.a,{href:"/dashboard.html",children:"Dashboard"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"管理-host-service",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理-host-service",children:"#"}),"管理 Host Service"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # 或 --all"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" stop"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"Service 有两种模式（在 manifest 里声明）："}),`

















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"模式"}),(0,i.jsx)(e.th,{children:"行为"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"manual"}),"（默认）"]}),(0,i.jsxs)(e.td,{children:["只在你显式 ",(0,i.jsx)(e.code,{children:"plugin service start"})," 时启动"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"auto"})}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"botmux start"})," / ",(0,i.jsx)(e.code,{children:"botmux restart"})," 时自动确保在线"]})]})]})]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"botmux stop"})," 默认",(0,i.jsx)(e.strong,{children:"保留"}),"插件 Service；",(0,i.jsx)(e.code,{children:"botmux stop --with-plugin"})," 才会一起停掉 auto Service。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"botmux restart"})," 默认不先停 auto Service，",(0,i.jsx)(e.code,{children:"botmux restart --with-plugin"})," 会先停再启动。"]}),`
`,(0,i.jsxs)(e.li,{children:["Service 由 Botmux 内置的 supervisor 托管，不需要另装 PM2。日志在 ",(0,i.jsx)(e.code,{children:"~/.botmux/plugin-supervisor/logs/<plugin-id>-out.log"})," 和 ",(0,i.jsx)(e.code,{children:"-err.log"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"更新和卸载",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新和卸载",children:"#"}),"更新和卸载"]}),`
`,(0,i.jsxs)(e.p,{children:["更新就是重新 install 一个新版本。插件有 Service 时要先停掉，Botmux ",(0,i.jsx)(e.strong,{children:"不会"}),"在安装、更新、卸载时帮你隐式停止 Service，Service 还在跑会直接报错："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" stop"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @your-org/plugin-my-plugin@1.2.4"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"卸载："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" stop"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" uninstall"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["卸载会清掉所有作用域的启用记录，并删除整个 ",(0,i.jsx)(e.code,{children:"~/.botmux/plugins/<id>/"}),"（包括插件配置），需要保留请先备份。还有其他已启用插件依赖它时，卸载会被拒绝。帮助里的 ",(0,i.jsx)(e.code,{children:"--force"})," 目前绕不过依赖检查和 Service 保护。"]}),`
`,(0,i.jsxs)(e.h3,{id:"按-bot-调整插件-mcp-的运行参数",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按-bot-调整插件-mcp-的运行参数",children:"#"}),"按 Bot 调整插件 MCP 的运行参数"]}),`
`,(0,i.jsxs)(e.p,{children:["想给某个 Bot 的插件 MCP 换一套环境变量或单独设超时，在 ",(0,i.jsx)(e.a,{href:"/bots-json.html",children:"bots.json"})," 里给这个 Bot 加 ",(0,i.jsx)(e.code,{children:"pluginRuntime"}),"："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "plugins"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"reporting"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "pluginRuntime"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "reporting"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "env"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"PROFILE"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "production"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "toolTimeoutMs"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 120000"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"字段"}),(0,i.jsx)(e.th,{children:"说明"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"env"})}),(0,i.jsx)(e.td,{children:"只注入这个 Bot 下该插件的本地 stdio MCP 进程，不会进入模型 CLI 的环境"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"toolTimeoutMs"})}),(0,i.jsx)(e.td,{children:"这个插件每次工具调用的总超时（毫秒，正整数）；不填用 MCP SDK 默认值"})]})]})]}),`
`,(0,i.jsxs)(e.p,{children:["机器级上限在 ",(0,i.jsx)(e.code,{children:"~/.botmux/config.json"})," 的 ",(0,i.jsx)(e.code,{children:"mcpGatewayMaxToolTimeoutMs"}),"，默认 ",(0,i.jsx)(e.code,{children:"600000"}),"（10 分钟）。",(0,i.jsx)(e.code,{children:"toolTimeoutMs"})," 不能超过这个上限，超过时新会话准备插件环境会报错。改完后在下一次 CLI 冷启动或新会话里生效。"]}),`
`,(0,i.jsxs)(e.h2,{id:"packagejson-与-manifest",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#packagejson-与-manifest",children:"#"}),(0,i.jsx)(e.code,{children:"package.json"})," 与 manifest"]}),`
`,(0,i.jsxs)(e.p,{children:["插件根目录的 ",(0,i.jsx)(e.code,{children:"package.json"})," 既是 npm 包描述，也是插件 manifest（",(0,i.jsx)(e.code,{children:"botmux"})," 字段）。完整示例："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "@your-org/plugin-my-plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "version"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0.1.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "description"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Botmux plugin: My Plugin."'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "module"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "keywords"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"botmux-plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scripts"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "build"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "node ./scripts/build.mjs"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "validate"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "node ./scripts/validate.mjs"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "test"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "npm run build && npm run validate"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "prepublishOnly"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "npm test"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "botmux"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "my-plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "displayName"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "My Plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "dependencies"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "plugins"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"another-plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "service"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "manual"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "files"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"dist/"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "publishConfig"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "registry"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://registry.npmjs.org/"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "access"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "public"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "license"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "MIT"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(e.p,{children:"安装时会校验："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"version"})," 是合法 SemVer；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"keywords"})," 里有 ",(0,i.jsx)(e.code,{children:"botmux-plugin"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"botmux.id"})," 符合 ",(0,i.jsx)(e.code,{children:"^[a-z][a-z0-9._-]{0,63}$"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["包里有 ",(0,i.jsx)(e.code,{children:"dist/"})," 目录；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"service.mode"})," 只能是 ",(0,i.jsx)(e.code,{children:"manual"})," 或 ",(0,i.jsx)(e.code,{children:"auto"}),"（不写默认 ",(0,i.jsx)(e.code,{children:"manual"}),"）；"]}),`
`,(0,i.jsx)(e.li,{children:"每个扩展入口都存在且格式正确。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"botmux.dependencies.plugins"})," 只写 Plugin ID，不支持版本范围。启用插件时，它依赖的插件必须已安装，并且在同一作用域已启用；还被别的已启用插件依赖的插件，不能禁用或卸载。"]}),`
`,(0,i.jsxs)(e.p,{children:["建议把 ",(0,i.jsx)(e.code,{children:"files"})," 限制为 ",(0,i.jsx)(e.code,{children:"dist/"}),"，发布前用 ",(0,i.jsx)(e.code,{children:"npm pack --dry-run"})," 检查。npm 仍会自动带上 ",(0,i.jsx)(e.code,{children:"package.json"}),"、README 和 LICENSE，这些文件也要确认没有敏感信息。"]}),`
`,(0,i.jsxs)(e.h2,{id:"开发各类扩展",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开发各类扩展",children:"#"}),"开发各类扩展"]}),`
`,(0,i.jsxs)(e.h3,{id:"cli-命令",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-命令",children:"#"}),"CLI 命令"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"src/cli/index.js"})," 默认导出一个「命令名 → handler」的对象。官方模板构建时会同时生成 ",(0,i.jsx)(e.code,{children:"dist/cli/index.js"})," 和命令索引 ",(0,i.jsx)(e.code,{children:"dist/cli/commands.json"}),"："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "my-plugin:hello"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Print a hello response."'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    run"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(ctx) {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      return"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" JSON"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:".stringify"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"({"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        pluginId"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" ctx"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:".pluginId"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        version"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" ctx"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:".version"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        args"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" ctx"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:".args"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      });"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"};"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["用户直接 ",(0,i.jsx)(e.code,{children:"botmux my-plugin:hello [参数...]"})," 调用。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["命令名要符合 ",(0,i.jsx)(e.code,{children:"^[a-z][a-z0-9._:-]{0,63}$"}),"。Botmux 不会自动加命名空间，两个已启用插件有同名命令时会直接报冲突，所以统一用 ",(0,i.jsx)(e.code,{children:"<plugin-id>:"})," 做前缀。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"run"})," 返回字符串会打印出来，返回数字会作为退出码。"]}),`
`,(0,i.jsxs)(e.li,{children:["在宿主终端里运行时，只查找",(0,i.jsx)(e.strong,{children:"机器默认"}),"启用的插件；在 Agent 会话里运行时，按当前会话启用的插件查找。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"ctx"})," 里可以用："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"pluginId"}),"、",(0,i.jsx)(e.code,{children:"pluginDir"}),"、",(0,i.jsx)(e.code,{children:"packageName"}),"、",(0,i.jsx)(e.code,{children:"version"}),"、",(0,i.jsx)(e.code,{children:"manifest"}),"、",(0,i.jsx)(e.code,{children:"args"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"api.logger"}),"、",(0,i.jsx)(e.code,{children:"api.resolve(relativePath)"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"api.config.get/set/replace"}),"：读写插件私有配置 ",(0,i.jsx)(e.code,{children:"~/.botmux/plugins/<id>/config.json"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"api.settingsPath"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"skill",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#skill",children:"#"}),"Skill"]}),`
`,(0,i.jsxs)(e.p,{children:["开发时写在 ",(0,i.jsx)(e.code,{children:"skills/<skill-name>/SKILL.md"}),"，构建后必须在 ",(0,i.jsx)(e.code,{children:"dist/skills/<skill-name>/SKILL.md"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"启用或更新后，已经在跑的 Agent 不会热加载新 Skill。新开一个会话，Botmux 会为这个 CLI 进程重新生成插件和 Skill 快照。"}),`
`,(0,i.jsxs)(e.h3,{id:"mcp",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mcp",children:"#"}),"MCP"]}),`
`,(0,i.jsxs)(e.p,{children:["每个插件最多提供一个 MCP server，在 ",(0,i.jsx)(e.code,{children:"dist/mcp/index.json"})," 里声明。支持两种传输方式。"]}),`
`,(0,i.jsx)(e.p,{children:"本地进程（stdio）："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "transport"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "stdio"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "command"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"node"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "./mcp/server.js"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "env"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(e.p,{children:"远程 HTTP（Streamable HTTP）："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "transport"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "streamable-http"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://example.com/mcp"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "headers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(e.p,{children:"注意事项："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["只支持 ",(0,i.jsx)(e.code,{children:"stdio"})," 和 ",(0,i.jsx)(e.code,{children:"streamable-http"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["MCP 名字自动用 Plugin ID，不用另写 ",(0,i.jsx)(e.code,{children:"name"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"./..."})," 路径相对安装后的 ",(0,i.jsx)(e.code,{children:"dist/"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["不支持 ",(0,i.jsx)(e.code,{children:"${VAR}"})," 这类字符串模板；需要按 Bot 换参数时用上面的 ",(0,i.jsx)(e.a,{href:"#%E6%8C%89-bot-%E8%B0%83%E6%95%B4%E6%8F%92%E4%BB%B6-mcp-%E7%9A%84%E8%BF%90%E8%A1%8C%E5%8F%82%E6%95%B0",children:(0,i.jsx)(e.code,{children:"pluginRuntime"})}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["本地 MCP 的运行依赖要打包进 ",(0,i.jsx)(e.code,{children:"dist/"}),"，不要依赖开发目录的 ",(0,i.jsx)(e.code,{children:"node_modules"}),"；"]}),`
`,(0,i.jsx)(e.li,{children:"不要把真实 token、Cookie 或密钥写进包里，运行时从受控环境或插件私有配置读取。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Botmux 通过统一的 MCP Gateway 把当前会话启用的所有插件 MCP 聚合给 Agent。不同插件的工具重名时，Gateway 会自动加前缀区分。插件集合和凭证快照按 CLI 进程固定，改了启用状态或配置要新开会话。"}),`
`,(0,i.jsxs)(e.p,{children:["Codex（",(0,i.jsx)(e.code,{children:"codex"}),"）和 Codex App（",(0,i.jsx)(e.code,{children:"codex-app"}),"）使用同一个 Codex 目录时，共用 ",(0,i.jsx)(e.code,{children:"config.toml"})," 中的 ",(0,i.jsx)(e.code,{children:"[mcp_servers.botmux]"})," 入口。每个会话通过自己的 Gateway 连接调用插件，无需为 Codex App 单独注册 MCP 服务器。"]}),`
`,(0,i.jsxs)(e.h4,{id:"可信调用身份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可信调用身份",children:"#"}),"可信调用身份"]}),`
`,(0,i.jsxs)(e.p,{children:["当一轮对话由真实飞书用户触发时，Gateway 在转发 ",(0,i.jsx)(e.code,{children:"tools/call"})," 时会附上一份",(0,i.jsx)(e.strong,{children:"由宿主盖章、模型伪造不了"}),"的调用身份，方便插件按人做权限控制或审计。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"在哪里读："})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["MCP 请求的 ",(0,i.jsx)(e.code,{children:"_meta.botmuxTrustedCaller"}),"（stdio 和 streamable-http 都有）。常用字段："]}),`





























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"字段"}),(0,i.jsx)(e.th,{children:"含义"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"requestUserOpenId"})," / ",(0,i.jsx)(e.code,{children:"requestUserUnionId"})]}),(0,i.jsx)(e.td,{children:"触发这一轮的用户"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"requestLarkAppId"})}),(0,i.jsx)(e.td,{children:"当前 Bot 的飞书应用 ID"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"senderType"})}),(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"user"})," 或 ",(0,i.jsx)(e.code,{children:"bot"}),"：这一轮是真人还是另一个 Bot 发起的；判断不出来时不带"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"source"})," / ",(0,i.jsx)(e.code,{children:"taskId"})]}),(0,i.jsxs)(e.td,{children:["不带 ",(0,i.jsx)(e.code,{children:"source"})," = 普通的飞书消息；",(0,i.jsx)(e.code,{children:"schedule_creator"})," = 定时任务以其创建者/认领人身份运行（",(0,i.jsx)(e.code,{children:"taskId"})," 是任务 ID）；",(0,i.jsx)(e.code,{children:"failed_turn_recovery"})," = 自动重试一轮失败的请求，不代表有新的人工操作"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"turnId"})," / ",(0,i.jsx)(e.code,{children:"dispatchAttempt"})]}),(0,i.jsx)(e.td,{children:"这一轮的标识和投递次数，可用于幂等"})]})]})]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["streamable-http 还会带请求头：",(0,i.jsx)(e.code,{children:"x-botmux-trusted-open-id"}),"、",(0,i.jsx)(e.code,{children:"x-botmux-trusted-union-id"}),"、",(0,i.jsx)(e.code,{children:"x-botmux-trusted-app-id"}),"，以及 ",(0,i.jsx)(e.code,{children:"x-botmux-turn-id"}),"、",(0,i.jsx)(e.code,{children:"x-botmux-dispatch-attempt"}),"。请求头里",(0,i.jsx)(e.strong,{children:"没有"})," ",(0,i.jsx)(e.code,{children:"source"}),"、",(0,i.jsx)(e.code,{children:"taskId"}),"、",(0,i.jsx)(e.code,{children:"senderType"}),"，需要这些信息时读 ",(0,i.jsx)(e.code,{children:"_meta"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"怎么用才安全："})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsxs)(e.strong,{children:["只信带 ",(0,i.jsx)(e.code,{children:"botmux"})," 命名空间的键。"]})," Gateway 转发前会无条件删掉模型自己塞进 ",(0,i.jsx)(e.code,{children:"_meta"})," 的、以 ",(0,i.jsx)(e.code,{children:"botmux"})," 开头的键，以及传入的 ",(0,i.jsx)(e.code,{children:"x-botmux-trusted-*"})," 头，所以模型冒充不了别人。"]}),`
`,(0,i.jsxs)(e.li,{children:["不要读裸键（比如没有命名空间的 ",(0,i.jsx)(e.code,{children:"requestUserUnionId"})," 或自定义的 ",(0,i.jsx)(e.code,{children:"trustedCaller"}),"）当身份，这些键不在清理范围，模型可以随便填。"]}),`
`,(0,i.jsxs)(e.li,{children:["不是每一轮都有用户身份：拿不到发送者 ID 的轮次不会带 ",(0,i.jsx)(e.code,{children:"requestUserOpenId"})," / ",(0,i.jsx)(e.code,{children:"requestUserUnionId"}),"（",(0,i.jsx)(e.code,{children:"botmuxTrustedCaller"})," 里可能只有 ",(0,i.jsx)(e.code,{children:"turnId"}),"）。对「没有这些用户字段」要 ",(0,i.jsx)(e.strong,{children:"fail-closed"}),"（拒绝需要身份的操作），不要退回去用模型自报的值。"]}),`
`,(0,i.jsxs)(e.li,{children:["要确认「这是真人刚刚发起的」，就检查 ",(0,i.jsx)(e.code,{children:'senderType === "user"'})," 并且没有 ",(0,i.jsx)(e.code,{children:"source"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"身份由宿主按轮注入。不要把它展示给用户，也不要和传输 token 一起写进日志。"}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"敏感结果不经过模型",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#敏感结果不经过模型",children:"#"}),"敏感结果不经过模型"]}),`
`,(0,i.jsxs)(e.p,{children:["有些工具结果（比如业务数据、报表文件）不适合交给模型。本地 stdio MCP 可以在工具返回的 ",(0,i.jsx)(e.code,{children:"_meta.botmuxHostDelivery"})," 里声明一份结果，由 Botmux 直接交付给发起人："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "deliveryId"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "report-20261105-0001"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "markdown"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "## 本月报表\\n…"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "files"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"path"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "report.xlsx"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["群里会出现一张「结果已生成」卡片，点「查看或下载」进入宿主提供的受控页面，",(0,i.jsx)(e.strong,{children:"只有这次请求的发起人能看"}),"，入口有有效期；"]}),`
`,(0,i.jsxs)(e.li,{children:["模型只拿到一个回执（",(0,i.jsx)(e.code,{children:"delivered"}),"、",(0,i.jsx)(e.code,{children:"deliveryId"}),"、",(0,i.jsx)(e.code,{children:"fileCount"}),"），看不到原始结果；"]}),`
`,(0,i.jsxs)(e.li,{children:["附件必须放在 ",(0,i.jsx)(e.code,{children:"~/.botmux/plugins/<id>/outbound/"})," 下，交付成功后源文件会被删除；最多 8 个文件，单个 ≤ 8 MiB、总计 ≤ 16 MiB；"]}),`
`,(0,i.jsx)(e.li,{children:"只对本地 stdio MCP 开放，并且这一轮必须带有真人的可信身份；条件不满足时工具调用直接报错。"}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"botmuxTrustedCaller.hostCapabilities"})," 包含 ",(0,i.jsx)(e.code,{children:"result_delivery_v1"})," 时表示当前宿主支持这个能力。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"dashboard-页面",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-页面",children:"#"}),"Dashboard 页面"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"src/dashboard/index.js"})," 默认导出一个组件："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" PluginDashboard"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"({ pluginId"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" api }) {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  return"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `Dashboard loaded for "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"pluginId"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["页面路由固定为 ",(0,i.jsx)(e.code,{children:"#/plugins/<plugin-id>"}),"。",(0,i.jsx)(e.code,{children:"api"})," 提供："]}),`

































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"方法"}),(0,i.jsx)(e.th,{children:"作用"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"react"})}),(0,i.jsx)(e.td,{children:"宿主的 React 实例，请复用它，不要再打包一份 React"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"getServiceStatus()"})}),(0,i.jsx)(e.td,{children:"查看本插件 Service 的状态"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"startService()"})," / ",(0,i.jsx)(e.code,{children:"stopService()"})," / ",(0,i.jsx)(e.code,{children:"restartService()"})]}),(0,i.jsx)(e.td,{children:"控制本插件 Service"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"getSettings()"})," / ",(0,i.jsx)(e.code,{children:"saveSettings(value)"})]}),(0,i.jsx)(e.td,{children:"通过设置适配器读写配置"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"serviceFetch(path, init?)"})}),(0,i.jsxs)(e.td,{children:["经 Dashboard 管理员鉴权与 CSRF 校验的同源代理请求本插件本地 HTTP Service（",(0,i.jsx)(e.code,{children:"/api/plugins/<plugin-id>/service/..."}),"），远程 HTTPS 隧道下也能直接调用"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"listBots()"})}),(0,i.jsx)(e.td,{children:"列出可管理的 Bot"})]})]})]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsxs)(e.strong,{children:["通过 ",(0,i.jsx)(e.code,{children:"serviceFetch"})," 调用本地 Host Service"]}),"：当用户通过远程 HTTPS 隧道打开 Dashboard 时，浏览器无法直连 ",(0,i.jsx)(e.code,{children:"127.0.0.1:<port>"}),"。插件前端调用 ",(0,i.jsx)(e.code,{children:"api.serviceFetch('/status')"})," 或 ",(0,i.jsx)(e.code,{children:"api.serviceFetch('/tasks', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(...) })"}),"："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["宿主自动把相对路径归一化到 ",(0,i.jsx)(e.code,{children:"/api/plugins/<plugin-id>/service/..."}),"（拒绝绝对 URL、",(0,i.jsx)(e.code,{children:"//"})," 与 ",(0,i.jsx)(e.code,{children:".."})," 路径穿越），携带同源会话凭证、",(0,i.jsx)(e.code,{children:"redirect: 'manual'"})," 与 ",(0,i.jsx)(e.code,{children:"x-botmux-csrf"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["Dashboard 服务端校验管理员身份（",(0,i.jsx)(e.code,{children:"canManageHost"}),"）、阻断顶层文档导航、对 ",(0,i.jsx)(e.code,{children:"POST"}),"/",(0,i.jsx)(e.code,{children:"PUT"}),"/",(0,i.jsx)(e.code,{children:"PATCH"}),"/",(0,i.jsx)(e.code,{children:"DELETE"})," 强制同源 + CSRF 校验（对 ",(0,i.jsx)(e.code,{children:"GET"}),"/",(0,i.jsx)(e.code,{children:"HEAD"})," 同样拦截跨站/同站非同源请求），并禁止代理访问内部宿主回调路径（",(0,i.jsx)(e.code,{children:"/botmux/*"}),"、",(0,i.jsx)(e.code,{children:"card-actions"})," 与 ",(0,i.jsx)(e.code,{children:"commands"})," 的 ",(0,i.jsx)(e.code,{children:"endpoint"}),"），再经 ",(0,i.jsx)(e.code,{children:"node:http"})," 直连 ",(0,i.jsx)(e.code,{children:"127.0.0.1:<port>"}),"（绕过环境代理），剥离浏览器 Cookie/CSRF 头并自动注入 ",(0,i.jsx)(e.code,{children:"Authorization: Bearer <BOTMUX_PLUGIN_CARD_ACTION_TOKEN>"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["支持 JSON、二进制、",(0,i.jsx)(e.code,{children:"FormData"})," 与 SSE 流式响应，且不占用 ",(0,i.jsx)(e.code,{children:"withPluginServiceLock"}),"；上游若使用 SSE，请每 15–25 秒发送 ",(0,i.jsx)(e.code,{children:": keepalive\\n\\n"})," 心跳以防反代空闲超时；"]}),`
`,(0,i.jsxs)(e.li,{children:["响应头会自动清除 ",(0,i.jsx)(e.code,{children:"Set-Cookie"}),"/",(0,i.jsx)(e.code,{children:"Access-Control-*"})," 并附加 ",(0,i.jsx)(e.code,{children:"Content-Security-Policy: default-src 'none'; sandbox"}),"、",(0,i.jsx)(e.code,{children:"X-Content-Type-Options: nosniff"}),"；上游返回 ",(0,i.jsx)(e.code,{children:"401"})," 时不会触发 Dashboard 自身的重登弹窗。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"设置适配器"}),"：要用 ",(0,i.jsx)(e.code,{children:"getSettings"})," / ",(0,i.jsx)(e.code,{children:"saveSettings"}),"，插件需要提供 ",(0,i.jsx)(e.code,{children:"dist/server/settings.js"}),"，同时导出两个函数："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" getSettings"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(api"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { config"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" PluginConfigApi"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" })"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" unknown"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" Promise"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"unknown"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">;"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" saveSettings"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"(api"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { config"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" PluginConfigApi"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" value"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" unknown"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" unknown"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" Promise"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"unknown"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">;"})]})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["注入的 ",(0,i.jsx)(e.code,{children:"api"})," ",(0,i.jsxs)(e.strong,{children:["只有 ",(0,i.jsx)(e.code,{children:"config"})]}),"：",(0,i.jsx)(e.code,{children:"get(key?)"}),"、",(0,i.jsx)(e.code,{children:"set(key, value)"}),"、",(0,i.jsx)(e.code,{children:"replace(object)"})," 和 ",(0,i.jsx)(e.code,{children:"path"}),"。没有 ",(0,i.jsx)(e.code,{children:"logger"}),"、",(0,i.jsx)(e.code,{children:"resolve"}),"、",(0,i.jsx)(e.code,{children:"settingsPath"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["只挑能在浏览器里展示的字段返回，不要原样回传 ",(0,i.jsx)(e.code,{children:"config.json"})," 或敏感信息。"]}),`
`,(0,i.jsxs)(e.li,{children:["返回值要能 JSON 序列化；返回 ",(0,i.jsx)(e.code,{children:"null"}),"/",(0,i.jsx)(e.code,{children:"undefined"})," 时浏览器收到 ",(0,i.jsx)(e.code,{children:'{ "ok": true }'}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["错误码：请求 JSON 不合法 → 400；插件不存在或没有适配器 → 404；方法不支持 → 405；保存时插件刚被更新或替换 → 409 ",(0,i.jsx)(e.code,{children:"plugin_settings_stale"}),"，刷新后重试；适配器抛错、导出不对或结果无法序列化 → 500，错误码统一为 ",(0,i.jsx)(e.code,{children:"plugin_settings_failed"}),"，不会暴露原始异常。"]}),`
`,(0,i.jsx)(e.li,{children:"安装扫描时不会执行适配器代码，导出是否正确在请求时才检查。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Dashboard 代码运行在安装 Botmux 的系统用户权限范围内。不要把敏感配置渲染进页面或打到浏览器日志里。"}),`
`,(0,i.jsxs)(e.h3,{id:"host-service",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#host-service",children:"#"}),"Host Service"]}),`
`,(0,i.jsx)(e.p,{children:"要提供 Service，下面两条缺一不可："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"package.json"})," 里有 ",(0,i.jsx)(e.code,{children:"botmux.service.mode"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"dist/service/index.js"})," 存在。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "manual"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  port"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 9360"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  pm2"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    script"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "./service/server.js"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    env"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      PORT"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "9360"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    autorestart"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  urls"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"({ host"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" port }) {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    return"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      openUrl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `http://"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"host"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/`"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      healthUrl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `http://"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"host"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/health`"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    };"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"};"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"pm2"})," 这个字段名只是为了兼容老插件保留的，实际由 Botmux 内置 supervisor 解析，不需要装 PM2。支持 ",(0,i.jsx)(e.code,{children:"script"}),"、",(0,i.jsx)(e.code,{children:"args"}),"、",(0,i.jsx)(e.code,{children:"cwd"}),"、",(0,i.jsx)(e.code,{children:"env"}),"、",(0,i.jsx)(e.code,{children:"autorestart"}),"、",(0,i.jsx)(e.code,{children:"killTimeoutMs"}),"、",(0,i.jsx)(e.code,{children:"watchDelayMs"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["导出里的 ",(0,i.jsx)(e.code,{children:"mode"})," 如果写了，必须和 manifest 一致。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"urls()"})," 拿到的 ",(0,i.jsx)(e.code,{children:"host"})," 已经是能直接拼进 URL 的格式（IPv6 自带方括号）。"]}),`
`,(0,i.jsxs)(e.li,{children:["Service 进程会拿到以下宿主环境变量（由宿主强制覆盖，无法通过 ",(0,i.jsx)(e.code,{children:"pm2.env"}),` 伪造）：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_ID"}),"：插件 ID；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_DIR"}),"：运行时目录（",(0,i.jsx)(e.code,{children:"~/.botmux/plugins/<id>/dist"}),"）；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_HOME"}),"：插件私有主目录（",(0,i.jsx)(e.code,{children:"~/.botmux/plugins/<id>"}),"）；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"BOTMUX_DATA_DIR"}),"：当前实际生效的 Botmux 数据目录（按 ",(0,i.jsx)(e.code,{children:"SESSION_DATA_DIR"})," > ",(0,i.jsx)(e.code,{children:"~/.botmux/.data-dir"})," > ",(0,i.jsx)(e.code,{children:"~/.botmux/data"})," 解析），无需硬编码 ",(0,i.jsx)(e.code,{children:"~/.botmux"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"BOTMUX_BIN"}),"：当前可直接执行的 ",(0,i.jsx)(e.code,{children:"botmux"})," CLI 入口绝对路径（独立二进制版指向二进制本身，源码/开发态指向当前 wrapper），无需依赖 ",(0,i.jsx)(e.code,{children:"PATH"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"PORT"}),"、",(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_CARD_ACTION_TOKEN"})," 与 ",(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_WEBHOOK_TOKEN"}),"：当插件声明了 ",(0,i.jsx)(e.code,{children:"commands"}),"、",(0,i.jsx)(e.code,{children:"card-actions"})," 或 ",(0,i.jsx)(e.code,{children:"webhooks"})," 时必须提供固定 ",(0,i.jsx)(e.code,{children:"port"}),"，宿主自动注入 ",(0,i.jsx)(e.code,{children:"PORT"})," 与每插件独立的 43 字符回环 Bearer Token（其中 ",(0,i.jsx)(e.code,{children:"webhooks"})," 使用独立的 ",(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_WEBHOOK_TOKEN"}),"，与内部宿主回调/Dashboard 代理使用的 ",(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_CARD_ACTION_TOKEN"})," 隔离）；仅声明了有效 ",(0,i.jsx)(e.code,{children:"port"}),"（供 Dashboard ",(0,i.jsx)(e.code,{children:"serviceFetch"})," 代理）的 HTTP 服务同样会自动获得 ",(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_CARD_ACTION_TOKEN"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"用单文件版 Botmux 时，JS 脚本由它内嵌的 Bun 执行，不需要另装 Node。"}),`
`,(0,i.jsxs)(e.li,{children:["用 ",(0,i.jsx)(e.code,{children:"--link"})," 开发时，",(0,i.jsx)(e.code,{children:"dist/"})," 有变化（存在 ",(0,i.jsx)(e.code,{children:"dist/botmux-build/"})," 时只看它）Service 会自动重启。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"飞书斜杠指令",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞书斜杠指令",children:"#"}),"飞书斜杠指令"]}),`
`,(0,i.jsxs)(e.p,{children:["插件可以注册自己的飞书指令，比如在群里发 ",(0,i.jsx)(e.code,{children:"/work-bind status"}),"，消息不会进 CLI，而是直接交给插件的 Host Service，插件返回的文字或卡片由 Botmux 发回群里。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"声明"}),"：提供 ",(0,i.jsx)(e.code,{children:"dist/commands/index.json"}),"，并且插件必须有 Host Service："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "endpoint"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/botmux/commands/v1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "commands"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/work-bind"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "description"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "绑定或查看本群的工作项"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"name"})," 必须是小写的 ",(0,i.jsx)(e.code,{children:"/xxx"}),"（字母、数字、",(0,i.jsx)(e.code,{children:":"})," ",(0,i.jsx)(e.code,{children:"_"})," ",(0,i.jsx)(e.code,{children:"-"}),"），每个插件 1–16 条，不能重复；"]}),`
`,(0,i.jsxs)(e.li,{children:["不能和 Botmux 内置指令或 CLI 透传指令（如 ",(0,i.jsx)(e.code,{children:"/help"}),"、",(0,i.jsx)(e.code,{children:"/close"}),"、",(0,i.jsx)(e.code,{children:"/compact"}),"）同名，安装时就会被拒绝；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"description"})," 可选，最多 120 字，会显示在 ",(0,i.jsx)(e.code,{children:"/help"})," 末尾的「🧩 插件指令」一节；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"endpoint"})," 是相对路径，Botmux 自己拼成 ",(0,i.jsx)(e.code,{children:"http://127.0.0.1:<port><endpoint>"}),"，所以 Service 定义里",(0,i.jsxs)(e.strong,{children:["必须写固定的 ",(0,i.jsx)(e.code,{children:"port"})]}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"用户这边的行为："})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"发送者需要有和这个 Bot 对话的权限；不建会话、不进 CLI、不扣额度；"}),`
`,(0,i.jsxs)(e.li,{children:["普通群如果要求 @ Bot 才响应（见 ",(0,i.jsx)(e.a,{href:"/mention-mode.html",children:"@ 模式"}),"），插件指令也一样要 @；"]}),`
`,(0,i.jsx)(e.li,{children:"两个已启用插件声明了同名指令时，这条指令会被停用，并回复「多个插件同时声明了指令」；"}),`
`,(0,i.jsxs)(e.li,{children:["Bot 的 ",(0,i.jsx)(e.code,{children:"customPassthroughCommands"})," 里有同名指令时，以透传为准；"]}),`
`,(0,i.jsx)(e.li,{children:"插件服务离线、超时（10 秒）或返回不合法时，回复「插件指令暂不可用」，不会退回去当普通消息发给 CLI；"}),`
`,(0,i.jsx)(e.li,{children:"启用或禁用插件后，下一条消息就生效，不用重启。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"请求和响应"}),"：Botmux 向 endpoint 发 ",(0,i.jsx)(e.code,{children:"POST"}),"，带 ",(0,i.jsx)(e.code,{children:"Authorization: Bearer <token>"}),"（token 在 Service 的环境变量 ",(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_CARD_ACTION_TOKEN"})," 里，和卡片回调共用），只发一次、不重试："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "eventId"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_xxx"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkAppId"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "command"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/work-bind"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "args"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "status"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "chat"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"chatId"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatType"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "group"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "anchor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_xxx"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sender"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"openId"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ou_xxx"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "unionId"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on_xxx"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "privileges"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"canOperate"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "canTalk"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "locale"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zh"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"eventId"})," 是触发消息的 ID，用来做幂等；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"args"})," 已经去掉了开头的指令名；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"privileges"})," 由宿主当场计算：",(0,i.jsx)(e.code,{children:"canOperate"})," 表示能管理这个 Bot，",(0,i.jsx)(e.code,{children:"canTalk"})," 表示能和它对话。",(0,i.jsx)(e.strong,{children:"权限只看这里"}),"，不要从 ",(0,i.jsx)(e.code,{children:"args"})," 推断身份或权限。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"插件返回："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "reply"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"text"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "已绑定"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" } }"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"reply"})," 可以是 ",(0,i.jsx)(e.code,{children:'{ "text": "…" }'}),"（最多 4000 字）、",(0,i.jsx)(e.code,{children:'{ "card": { … } }'}),"，或者省略（不回复）。卡片里的按钮回调只能用本插件在 ",(0,i.jsx)(e.code,{children:"card-actions"})," 里声明过的 action。"]}),`
`,(0,i.jsxs)(e.h3,{id:"卡片按钮回调",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡片按钮回调",children:"#"}),"卡片按钮回调"]}),`
`,(0,i.jsx)(e.p,{children:"插件发的卡片上的按钮，点击后可以交给插件处理。"}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"声明"}),"：提供 ",(0,i.jsx)(e.code,{children:"dist/card-actions/index.json"}),"，同样需要 Host Service 和固定 ",(0,i.jsx)(e.code,{children:"port"}),"："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "endpoint"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/botmux/card-actions/v1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "actions"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"my-plugin.confirm"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "actionPrefixes"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"my-plugin."'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"actions"}),"（精确匹配）、",(0,i.jsx)(e.code,{children:"actionPrefixes"}),"（前缀匹配）与 ",(0,i.jsx)(e.code,{children:'"microFeedback": true'})," 至少声明一个；selector 不能和 Botmux 自己的按钮 action 或保留的 ",(0,i.jsx)(e.code,{children:"botmux.micro_feedback."})," 命名空间重叠；"]}),`
`,(0,i.jsxs)(e.li,{children:["只需标准「接受 / 稍后提醒 / 不再提示 / 纠正」人机微反馈回流的主动型插件，可以只声明 ",(0,i.jsx)(e.code,{children:'"microFeedback": true'})," 而不写自定义 selector；点击按卡片发送来源（provenance）路由回该插件，多个同类插件可在同一 Bot 共存；"]}),`
`,(0,i.jsxs)(e.li,{children:["按钮的 action 名取自按钮 ",(0,i.jsx)(e.code,{children:"value.action"}),"，没有时取按钮的 ",(0,i.jsx)(e.code,{children:"name"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["在会话里发带插件按钮的卡片：",(0,i.jsx)(e.code,{children:"botmux send --plugin-card-action my-plugin --card-file card.json"}),"（只能和 ",(0,i.jsx)(e.code,{children:"--card-file"})," / ",(0,i.jsx)(e.code,{children:"--card-json"})," 一起用）。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["点击后，Botmux 把操作者、卡片上下文、按钮值和表单值 ",(0,i.jsx)(e.code,{children:"POST"})," 到 endpoint（同一个 Bearer token），并附带宿主算好的 ",(0,i.jsx)(e.code,{children:"privileges"}),"。插件可以返回："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ack"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "toast"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "success"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "content"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "已确认"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "card"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"schema"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "body"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {} }"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"toast"})," 是点击后的轻提示（",(0,i.jsx)(e.code,{children:"success"})," / ",(0,i.jsx)(e.code,{children:"info"})," / ",(0,i.jsx)(e.code,{children:"warning"})," / ",(0,i.jsx)(e.code,{children:"error"}),"），",(0,i.jsx)(e.code,{children:"card"})," 用来原地更新卡片，都可省略。插件仍要在每次点击时自己校验 ",(0,i.jsx)(e.code,{children:"privileges"}),"，不能把发卡时的权限当成点击时的授权。"]}),`
`,(0,i.jsxs)(e.h3,{id:"外部-webhook",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#外部-webhook",children:"#"}),"外部 Webhook"]}),`
`,(0,i.jsxs)(e.p,{children:["插件可以声明外部 Webhook 路由，直接复用 Dashboard 现有的 HTTPS 隧道或公网入口接收第三方系统的 ",(0,i.jsx)(e.code,{children:"POST"})," 回调，并由宿主转发到插件本地 HTTP 服务。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"声明"}),"：提供 ",(0,i.jsx)(e.code,{children:"dist/webhooks/index.json"}),"，必须同时具备 Host Service 与固定 ",(0,i.jsx)(e.code,{children:"port"}),"（无此声明的插件默认不暴露任何 Webhook 路由）："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "maxBodyBytes"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1048576"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "routes"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"path"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/events"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"path"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/hooks"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "prefix"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "endpoint"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/internal/hooks"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "maxBodyBytes"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 524288"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"routes"})," 至少 1 条、最多 32 条，",(0,i.jsx)(e.code,{children:"path"})," 必须以 ",(0,i.jsx)(e.code,{children:"/"})," 开头、不含尾部 ",(0,i.jsx)(e.code,{children:"/"}),"、",(0,i.jsx)(e.code,{children:"//"}),"、",(0,i.jsx)(e.code,{children:"\\"}),"、空白或 ",(0,i.jsx)(e.code,{children:"."}),"/",(0,i.jsx)(e.code,{children:".."})," 段，且不能重复；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"prefix: true"}),"（可选）表示按路径段边界匹配 ",(0,i.jsx)(e.code,{children:"path"})," 及 ",(0,i.jsx)(e.code,{children:"path/*"}),"（精确匹配优先，其次最长前缀）；未设置时只做精确匹配；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"endpoint"}),"（可选）指定转发到插件本地服务的上游路径；省略时沿用请求匹配到的相对路径（前缀匹配时自动拼接后续后缀与原始 query string）；前缀路由禁止把 ",(0,i.jsx)(e.code,{children:"endpoint"})," 设为 ",(0,i.jsx)(e.code,{children:"/"}),"，且任何路由不得与 ",(0,i.jsx)(e.code,{children:"/botmux/*"}),"、",(0,i.jsx)(e.code,{children:"commands.endpoint"})," 或 ",(0,i.jsx)(e.code,{children:"card-actions.endpoint"})," 重叠；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"maxBodyBytes"}),"（可选）支持在顶层或单条路由配置请求体字节上限，默认 ",(0,i.jsx)(e.code,{children:"1048576"}),"（1 MiB），硬上限 5 MiB；超限直接返回 ",(0,i.jsx)(e.code,{children:"413"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"入口路径与转发约定"}),"：外部请求打到 ",(0,i.jsx)(e.code,{children:"POST /webhook/plugin/<plugin-id><path>"}),"（挂在 Dashboard 鉴权中间件之前）："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["仅放行 ",(0,i.jsx)(e.code,{children:"POST"}),"（其他方法返回 ",(0,i.jsx)(e.code,{children:"405"}),"）；未安装插件或未声明路由返回 ",(0,i.jsx)(e.code,{children:"404"}),"；本地服务未运行或回环令牌不可用返回 ",(0,i.jsx)(e.code,{children:"503"}),"；路径穿越或非法 framing 返回 ",(0,i.jsx)(e.code,{children:"400"}),"；触发入口限流返回 ",(0,i.jsx)(e.code,{children:"429"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"原始请求体逐字节保真"}),"：宿主不做 JSON 解析/重序列化，也不解压 ",(0,i.jsx)(e.code,{children:"Content-Encoding"}),"，将原始字节流与外部请求头（含自定义签名头，如 HMAC 签名头）原样经 ",(0,i.jsx)(e.code,{children:"node:http"})," 直连 ",(0,i.jsx)(e.code,{children:"127.0.0.1:<port>"})," 转发；"]}),`
`,(0,i.jsxs)(e.li,{children:["宿主剥离外部 ",(0,i.jsx)(e.code,{children:"Cookie"}),"、",(0,i.jsx)(e.code,{children:"x-botmux-*"})," 与 hop-by-hop 头，注入独立的 Webhook 回环令牌 ",(0,i.jsx)(e.code,{children:"Authorization: Bearer <BOTMUX_PLUGIN_WEBHOOK_TOKEN>"}),"（若外部请求带有 ",(0,i.jsx)(e.code,{children:"Authorization"}),"，原值放在 ",(0,i.jsx)(e.code,{children:"x-botmux-webhook-forwarded-authorization"}),"），并附带 ",(0,i.jsx)(e.code,{children:"x-botmux-webhook-plugin-id"}),"、",(0,i.jsx)(e.code,{children:"x-botmux-webhook-route"}),"、",(0,i.jsx)(e.code,{children:"x-botmux-webhook-original-path"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"安全责任边界"}),"：Botmux 核心保持厂商中立，不内置任何具体厂商的签名算法。插件服务端必须同时验证两道防线：① 校验 ",(0,i.jsx)(e.code,{children:"Authorization: Bearer <BOTMUX_PLUGIN_WEBHOOK_TOKEN>"})," 确认请求来自宿主（该令牌与内部回调/Dashboard 代理使用的 ",(0,i.jsx)(e.code,{children:"BOTMUX_PLUGIN_CARD_ACTION_TOKEN"})," 独立隔离）；② 基于原始请求体字节自行完成第三方 Webhook 签名校验（例如 HMAC-SHA256 恒定时间比对）与防重放。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"本地构建与验收",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地构建与验收",children:"#"}),"本地构建与验收"]}),`
`,(0,i.jsx)(e.p,{children:"开发时："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" test"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ."}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --link"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin:hello"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"--link"})," 只用于本地目录，它把插件运行目录链接到当前项目的 ",(0,i.jsx)(e.code,{children:"dist/"}),"。改了源码还是要重新 build；新增或删除扩展入口后，重新 ",(0,i.jsx)(e.code,{children:"plugin install"})," 一次，让 Botmux 重新扫描。"]}),`
`,(0,i.jsx)(e.p,{children:"发布前，用真正的 tarball 再验一遍："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ci"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" test"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pack"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --dry-run"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pack"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "file:/absolute/path/plugin-package.tgz"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" my-plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 没有 Service 的插件跳过"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["验收的重点不是「仓库里能跑」，而是解压后的 ",(0,i.jsx)(e.code,{children:"dist/"})," 离开源码和 ",(0,i.jsx)(e.code,{children:"node_modules"})," 也能正常工作。"]}),`
`,(0,i.jsxs)(e.h2,{id:"发布到-npm",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发布到-npm",children:"#"}),"发布到 npm"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"补齐仓库信息，确认包名在你能控制的 npm scope 下："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "repository"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "git"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "git+https://github.com/your-org/botmux-plugin-my-plugin.git"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "homepage"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://github.com/your-org/botmux-plugin-my-plugin#readme"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "bugs"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://github.com/your-org/botmux-plugin-my-plugin/issues"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["确认登录状态（更新已有包时，可再用 ",(0,i.jsx)(e.code,{children:"npm owner ls <包名>"})," 确认 owner；首次发布时包还不存在，这条会返回 404，跳过即可）："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" whoami"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --registry=https://registry.npmjs.org/"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"发布 scoped 公开包："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" publish"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --access"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" public"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --registry=https://registry.npmjs.org/"})]})})})}),`
`,(0,i.jsx)(e.p,{children:"发布要满足账户或包的 2FA 策略。长期跑 CI 时优先用 npm Trusted Publishing（OIDC），不要保存长期有效的写 token。如果账户用的是安全密钥/Passkey，而旧版 npm CLI 只让你输 OTP，可以临时用新版 CLI，它会给出一个浏览器确认链接："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npx"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" npm@latest"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" publish"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --access"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" public"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --registry=https://registry.npmjs.org/"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"发布后验证："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" view"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @your-org/plugin-my-plugin@1.2.3"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  version"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dist.tarball"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dist.shasum"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dist.integrity"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --json"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --registry=https://registry.npmjs.org/"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" view"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @your-org/plugin-my-plugin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dist-tags"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --json"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --registry=https://registry.npmjs.org/"})]})]})})}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"npm 上已发布的版本不能覆盖，任何修复都要升版本号。"}),`
`,(0,i.jsxs)(e.h2,{id:"登记插件市场",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#登记插件市场",children:"#"}),"登记插件市场"]}),`
`,(0,i.jsxs)(e.h3,{id:"市场和-npm-是两回事",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#市场和-npm-是两回事",children:"#"}),"市场和 npm 是两回事"]}),`
`,(0,i.jsxs)(e.p,{children:["Botmux Plugin Market（",(0,i.jsx)(e.code,{children:"https://github.com/botmux-ai/plugin-market"}),"）是一个独立的静态仓库，只存插件的发现信息，不托管代码，也不是安全背书。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["发到 npm ",(0,i.jsx)(e.strong,{children:"不会"}),"自动登记市场；"]}),`
`,(0,i.jsxs)(e.li,{children:["当前 Botmux 安装插件时",(0,i.jsx)(e.strong,{children:"不读"}),"市场索引：",(0,i.jsx)(e.code,{children:"botmux plugin install <短 ID>"})," 只是按约定展开成 ",(0,i.jsx)(e.code,{children:"@botmux-ai/plugin-<短 ID>"}),"，第三方插件即使登记了，也要用完整包名安装；"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"botmux plugin search"}),"、",(0,i.jsx)(e.code,{children:"info"}),"、",(0,i.jsx)(e.code,{children:"register"}),"、",(0,i.jsx)(e.code,{children:"publish"})," 还没有实现；"]}),`
`,(0,i.jsxs)(e.li,{children:["市场条目里的 ",(0,i.jsx)(e.code,{children:"compatibility.botmux"})," 目前只是元数据，安装器不会检查。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"提交登记",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提交登记",children:"#"}),"提交登记"]}),`
`,(0,i.jsx)(e.p,{children:"先确保 npm 包已经公开可读。外部贡献者 fork 市场仓库："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"gh"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" repo"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" fork"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" botmux-ai/plugin-market"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --clone"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cd"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugin-market"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"git"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" switch"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -c"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" register-my-plugin"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["新增 ",(0,i.jsx)(e.code,{children:"plugins/my-plugin.json"}),"："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "my-plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "package"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "@your-org/plugin-my-plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "displayName"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "My Plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "description"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "一句话说明插件解决什么问题。"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "repo"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://github.com/your-org/botmux-plugin-my-plugin"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "docs"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://github.com/your-org/botmux-plugin-my-plugin#readme"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "categories"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"mcp"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "productivity"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "compatibility"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "botmux"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ">=3.8.0"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`





























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"字段"}),(0,i.jsx)(e.th,{children:"要求"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"id"}),"、",(0,i.jsx)(e.code,{children:"package"}),"、",(0,i.jsx)(e.code,{children:"displayName"}),"、",(0,i.jsx)(e.code,{children:"description"}),"、",(0,i.jsx)(e.code,{children:"repo"}),"、",(0,i.jsx)(e.code,{children:"categories"}),"、",(0,i.jsx)(e.code,{children:"compatibility.botmux"})]}),(0,i.jsx)(e.td,{children:"必填"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"docs"})}),(0,i.jsx)(e.td,{children:"可选"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"repo"}),"、",(0,i.jsx)(e.code,{children:"docs"})]}),(0,i.jsx)(e.td,{children:"必须是 HTTPS URL"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"categories"})}),(0,i.jsxs)(e.td,{children:["每项符合 ",(0,i.jsx)(e.code,{children:"^[a-z][a-z0-9-]{0,31}$"}),"，不能重复"]})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"package"})}),(0,i.jsxs)(e.td,{children:["用官方 scope 时必须正好是 ",(0,i.jsx)(e.code,{children:"@botmux-ai/plugin-<id>"})]})]})]})]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:">=3.8.0"})," 只是占位，请按插件实际用到的 Botmux 能力和你测过的版本填写。"]}),`
`,(0,i.jsx)(e.p,{children:"生成索引、校验并提 PR："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" build"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" test"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"git"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" plugins/my-plugin.json"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" index.json"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"git"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" commit"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "feat: register my-plugin"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"git"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" push"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -u"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" origin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" register-my-plugin"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"gh"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pr"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" create"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --repo"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" botmux-ai/plugin-market"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --head"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" YOUR_GITHUB_USER:register-my-plugin"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["把 ",(0,i.jsx)(e.code,{children:"YOUR_GITHUB_USER"})," 换成你的 GitHub 用户名。PR 里要",(0,i.jsx)(e.strong,{children:"同时"}),"包含条目文件和重新生成的 ",(0,i.jsx)(e.code,{children:"index.json"}),"；只跑 ",(0,i.jsx)(e.code,{children:"npm test"})," 不跑 ",(0,i.jsx)(e.code,{children:"npm run build"})," 时，索引过期会导致校验失败。"]}),`
`,(0,i.jsxs)(e.h2,{id:"安全与发布清单",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全与发布清单",children:"#"}),"安全与发布清单"]}),`
`,(0,i.jsx)(e.p,{children:"安装插件等于信任它的代码："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"npm 安装可能执行包的生命周期脚本；"}),`
`,(0,i.jsx)(e.li,{children:"CLI、MCP、Dashboard、Service 都以运行 Botmux 的系统用户权限执行；"}),`
`,(0,i.jsx)(e.li,{children:"生产环境只装可信发布者的包，固定精确版本，核对 registry integrity；"}),`
`,(0,i.jsxs)(e.li,{children:["不要把 token、Cookie、私钥、浏览器 Profile、日志或用户数据打进 ",(0,i.jsx)(e.code,{children:"dist/"}),"；"]}),`
`,(0,i.jsxs)(e.li,{children:["不要让 ",(0,i.jsx)(e.code,{children:"dist/"})," 依赖仓库源码、开发目录或没声明的全局包；"]}),`
`,(0,i.jsx)(e.li,{children:"市场登记只是发现渠道，代替不了代码审计。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"发布前逐项确认："}),`
`,(0,i.jsxs)(e.ul,{className:"contains-task-list",children:[`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," ",(0,i.jsx)(e.code,{children:"npm ci && npm test"})," 通过；"]}),`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," ",(0,i.jsx)(e.code,{children:"dist/"})," 自包含，离开源码和 ",(0,i.jsx)(e.code,{children:"node_modules"})," 能运行；"]}),`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," ",(0,i.jsx)(e.code,{children:"npm pack --dry-run"})," 不含敏感文件；"]}),`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," manifest、各扩展入口都通过校验；"]}),`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," Service 导出的 ",(0,i.jsx)(e.code,{children:"mode"})," 和 manifest 一致；用了斜杠指令、卡片回调或外部 Webhook 时写了固定 ",(0,i.jsx)(e.code,{children:"port"}),"；"]}),`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," 本地目录和真实 tarball 都装过、验过；"]}),`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," npm 发布后核对版本、dist-tag 和 integrity；"]}),`
`,(0,i.jsxs)(e.li,{className:"task-list-item",children:[(0,i.jsx)(e.input,{type:"checkbox",disabled:!0})," 市场条目跑过 ",(0,i.jsx)(e.code,{children:"npm run build && npm test"}),"，PR 同时包含条目文件和 ",(0,i.jsx)(e.code,{children:"index.json"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"参考",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#参考",children:"#"}),"参考"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/deepcoldy/botmux",rel:"noopener noreferrer",target:"_blank",children:"Botmux 源码"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/botmux-ai/botmux-plugin-template",rel:"noopener noreferrer",target:"_blank",children:"官方 Plugin 模板"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/botmux-ai/plugin-market",rel:"noopener noreferrer",target:"_blank",children:"Botmux Plugin Market"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"https://github.com/botmux-ai/botmux-plugin-agent-chrome",rel:"noopener noreferrer",target:"_blank",children:"Agent Chrome 插件示例"}),"：把 MCP、Skill、Service 打包成一个插件、按会话隔离的完整例子"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/",rel:"noopener noreferrer",target:"_blank",children:"npm：发布 scoped public package"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://docs.npmjs.com/trusted-publishers/",rel:"noopener noreferrer",target:"_blank",children:"npm：Trusted Publishing"})}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["zh%2Fplugins.md"]={toc:[{id:"插件能提供什么",text:"插件能提供什么",depth:2},{id:"五分钟上手",text:"五分钟上手",depth:2},{id:"安装和管理插件",text:"安装和管理插件",depth:2},{id:"安装",text:"安装",depth:3},{id:"启用选择对哪些-bot-生效",text:"启用：选择对哪些 Bot 生效",depth:3},{id:"在-dashboard-里管理",text:"在 Dashboard 里管理",depth:3},{id:"管理-host-service",text:"管理 Host Service",depth:3},{id:"更新和卸载",text:"更新和卸载",depth:3},{id:"按-bot-调整插件-mcp-的运行参数",text:"按 Bot 调整插件 MCP 的运行参数",depth:3},{id:"packagejson-与-manifest",text:"`package.json` 与 manifest",depth:2},{id:"开发各类扩展",text:"开发各类扩展",depth:2},{id:"cli-命令",text:"CLI 命令",depth:3},{id:"skill",text:"Skill",depth:3},{id:"mcp",text:"MCP",depth:3},{id:"可信调用身份",text:"可信调用身份",depth:4},{id:"敏感结果不经过模型",text:"敏感结果不经过模型",depth:4},{id:"dashboard-页面",text:"Dashboard 页面",depth:3},{id:"host-service",text:"Host Service",depth:3},{id:"飞书斜杠指令",text:"飞书斜杠指令",depth:3},{id:"卡片按钮回调",text:"卡片按钮回调",depth:3},{id:"外部-webhook",text:"外部 Webhook",depth:3},{id:"本地构建与验收",text:"本地构建与验收",depth:2},{id:"发布到-npm",text:"发布到 npm",depth:2},{id:"登记插件市场",text:"登记插件市场",depth:2},{id:"市场和-npm-是两回事",text:"市场和 npm 是两回事",depth:3},{id:"提交登记",text:"提交登记",depth:3},{id:"安全与发布清单",text:"安全与发布清单",depth:2},{id:"参考",text:"参考",depth:2}],title:"插件（Plugin）开发与发布",headingTitle:"插件（Plugin）开发与发布",frontmatter:{}},n.d(e,{},{default:o})}}]);