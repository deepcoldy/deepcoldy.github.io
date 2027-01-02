"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["qm"],{Oh(s,e,r){r.N(e);var n=r.r("A"),i=r.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"反馈数据存储与迁移",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#反馈数据存储与迁移",children:"#"}),"反馈数据存储与迁移"]}),`
`,(0,n.jsx)(e.p,{children:"botmux 会把「反馈数据」存在一个数据库里：用户对最终回答的评价、每一轮的执行结果、反馈 Webhook 的投递队列等。Dashboard 的「反馈分析」页看到的就是这些数据。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"默认用 SQLite"}),"：一个本机文件 ",(0,n.jsx)(e.code,{children:"botmux-feedback.sqlite"}),"，放在 botmux 数据目录里（默认 ",(0,n.jsx)(e.code,{children:"~/.botmux/data/"}),"）。不用装任何东西，绝大多数人一直用它就够了。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"可以换成 PostgreSQL"}),"：想集中存放、做备份或接入自己的分析系统时再换。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"也可以使用 Supabase"}),"：通过官方 JavaScript SDK 与事务 RPC 存储反馈，支持从 SQLite 或 PostgreSQL 迁入。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["换存储的工具是 ",(0,n.jsx)(e.code,{children:"botmux feedback storage"})," 命令和 Dashboard「反馈分析」页里的「反馈存储设置」面板，两边能做的事一样。"]}),`
`,(0,n.jsxs)(e.h2,{id:"我该怎么选",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我该怎么选",children:"#"}),"我该怎么选"]}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"我的情况"}),(0,n.jsx)(e.th,{children:"做法"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"刚装好，没特别需求"}),(0,n.jsxs)(e.td,{children:["第一次 ",(0,n.jsx)(e.code,{children:"botmux start"})," 问存储时直接回车，用 SQLite"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"刚装好，就想用 PostgreSQL"}),(0,n.jsxs)(e.td,{children:["第一次启动时输入 ",(0,n.jsx)(e.code,{children:"postgresql"}),"，再给出配置文件路径（见",(0,n.jsx)(e.a,{href:"#%E7%AC%AC-1-%E6%AD%A5%E5%87%86%E5%A4%87%E9%85%8D%E7%BD%AE%E6%96%87%E4%BB%B6",children:"第 1 步"}),"）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["已经在用 SQLite，",(0,n.jsx)(e.strong,{children:"还没有任何反馈数据"})]}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.a,{href:"#%E6%B2%A1%E6%9C%89%E6%97%A7%E6%95%B0%E6%8D%AE%E7%9B%B4%E6%8E%A5%E5%90%AF%E7%94%A8",children:"仅空库：直接启用"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["已经在用 SQLite，",(0,n.jsx)(e.strong,{children:"有历史数据要带走"})]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.a,{href:"#%E7%AC%AC-3-%E6%AD%A5%E8%BF%81%E7%A7%BB",children:"迁移"}),"（需要一段停机时间）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"已经在用 PostgreSQL，想迁到 Supabase"}),(0,n.jsx)(e.td,{children:"按下方 Supabase 流程迁移；保留原库，不自动回退"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"已经在用 PostgreSQL，想换回 SQLite 或换另一个 PostgreSQL 库"}),(0,n.jsxs)(e.td,{children:["目前不支持，见",(0,n.jsx)(e.a,{href:"#%E5%B8%B8%E8%A7%81%E9%97%AE%E9%A2%98",children:"常见问题"})]})]})]})]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"第一次启动时如果不是在交互终端里（比如脚本里跑），会直接用 SQLite，不会提问。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"supabase-接入与迁移",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supabase-接入与迁移",children:"#"}),"Supabase 接入与迁移"]}),`
`,(0,n.jsxs)(e.p,{children:["此后端使用 ",(0,n.jsx)(e.code,{children:"@supabase/supabase-js"}),`，将反馈修订、事件与投递队列联写封装成数据库事务函数。
服务端密钥只保存引用，不回显；使用独立 schema，不向匿名或普通登录用户开放。`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backend"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "supabase"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "supabase"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://PROJECT.supabase.co"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "keyRef"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "env:SUPABASE_KEY"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "schema"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux_feedback"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "requestTimeoutMs"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 10000"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"用私有环境变量提供服务端 secret key，不把密钥写进命令行或仓库。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"botmux feedback storage configure --config-file /secure/supabase.json"})," 仅保存候选，不切库。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"botmux feedback storage supabase-schema > /secure/supabase.sql"})," 导出绑定原安装身份的 SQL；由管理员检查并在目标项目执行，同时配置独立 schema 的 Data API 暴露。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"botmux feedback storage test"})," 验证保存的连接和安装身份。"]}),`
`,(0,n.jsxs)(e.li,{children:[`单独批准维护窗口后，在独立宿主进程运行
`,(0,n.jsx)(e.code,{children:"botmux feedback storage migrate --to supabase --yes --request-id ORIGINAL_REQUEST_ID"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["用 ",(0,n.jsx)(e.code,{children:"status"})," 查看真实结果；中断使用原 ",(0,n.jsx)(e.code,{children:"resume MIGRATION_ID"}),"，不重新提交未知操作。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:`SQLite 来源使用 WAL 一致快照，PostgreSQL 来源冻结原 schema 并直接导出；
两者都校验反馈表、ID、修订顺序、事件序列与投递状态后才切换。
原库与快照保留，已送达事件不重放。目标接收新写入后不可直接切回旧库。
上述命令是操作说明，不代表安装时自动执行迁移。`}),`
`,(0,n.jsxs)(e.h2,{id:"迁移前先知道这三点",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移前先知道这三点",children:"#"}),"迁移前先知道这三点"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"迁移期间会暂停服务"}),"：进入「维护窗口」后，新话题、新一轮对话和 ",(0,n.jsx)(e.code,{children:"botmux send"})," 都会被拒绝，重启的 daemon 也会先等着，直到迁移完成或取消。挑一个没人用的时间做。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不会自动回退"}),"：切到 PostgreSQL 之后，如果数据库出故障，botmux 不会自己切回 SQLite。原来的 SQLite 文件会保留，但已被标记为「退役」，不再写入。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"密码不能写在命令行或配置文件里"}),"：只能写「密钥引用」，见",(0,n.jsx)(e.a,{href:"#%E5%AF%86%E7%A0%81%E6%80%8E%E4%B9%88%E5%A1%AB",children:"密码怎么填"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"用命令行切换",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用命令行切换",children:"#"}),"用命令行切换"]}),`
`,(0,n.jsxs)(e.h3,{id:"第-1-步准备配置文件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-1-步准备配置文件",children:"#"}),"第 1 步：准备配置文件"]}),`
`,(0,n.jsxs)(e.p,{children:["新建一个 JSON 文件，比如 ",(0,n.jsx)(e.code,{children:"pg.json"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backend"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "postgresql"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "postgres"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "host"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "db.example.com"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "port"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 5432"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "database"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "user"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "schema"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux_feedback"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "passwordRef"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "env:BOTMUX_FEEDBACK_PG_PASSWORD"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tls"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "verify-full"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "connectTimeoutMs"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 5000"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"字段"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"host"})," / ",(0,n.jsx)(e.code,{children:"port"})," / ",(0,n.jsx)(e.code,{children:"database"})," / ",(0,n.jsx)(e.code,{children:"user"})]}),(0,n.jsx)(e.td,{children:"连接信息，都必填"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"schema"})}),(0,n.jsxs)(e.td,{children:["botmux 专用的 schema，填一个库里",(0,n.jsx)(e.strong,{children:"还不存在"}),"的名字，botmux 会自己建。只能是小写字母、数字、下划线，且不以数字开头"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"passwordRef"})}),(0,n.jsx)(e.td,{children:"密码的引用，不是密码本身，见下文"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"tls.mode"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"verify-full"}),"：校验服务器证书（推荐）；",(0,n.jsx)(e.code,{children:"disable"}),"：不加密"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"tls.caRef"})}),(0,n.jsxs)(e.td,{children:["可选，自定义 CA 证书的引用，写法同 ",(0,n.jsx)(e.code,{children:"passwordRef"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"connectTimeoutMs"})}),(0,n.jsx)(e.td,{children:"连接超时，100～60000 毫秒"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["文件里不能有多余字段（比如写一个 ",(0,n.jsx)(e.code,{children:"password"}),"），否则会被拒绝。"]}),`
`,(0,n.jsxs)(e.h3,{id:"第-2-步保存为候选配置并测试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-2-步保存为候选配置并测试",children:"#"}),"第 2 步：保存为候选配置并测试"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --config-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./pg.json"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" test"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"configure"})," 只把它存成「候选配置」，",(0,n.jsx)(e.strong,{children:"不会切换，也不会动数据"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"test"})," 会连一下数据库，并检查账号在这个库上有没有 ",(0,n.jsx)(e.code,{children:"CREATE"})," 权限（botmux 要用它建自己的 schema 和表）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"status"})," 显示当前生效的存储（",(0,n.jsx)(e.code,{children:"active"}),"）、候选配置（",(0,n.jsx)(e.code,{children:"candidate"}),"）和历次迁移任务。不带子命令直接跑 ",(0,n.jsx)(e.code,{children:"botmux feedback storage"})," 也是 ",(0,n.jsx)(e.code,{children:"status"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["命令输出都是 JSON；出错时输出 ",(0,n.jsx)(e.code,{children:'{"error":"feedback_..."}'}),"，退出码为 1。"]}),`
`,(0,n.jsxs)(e.h3,{id:"第-3-步迁移",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-3-步迁移",children:"#"}),"第 3 步：迁移"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" migrate"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --to"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" postgresql"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"--yes"})," 表示你确认进入维护窗口，不加会被拒绝。命令会一直跑到结束，输出类似："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"migrationId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"5dd49f52-..."'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"phase"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"complete"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"blockers"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"[]}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"phase"})," 是 ",(0,n.jsx)(e.code,{children:"complete"})," 表示成功（退出码 0），此后反馈数据就写进 PostgreSQL 了。中间会依次经过这些阶段："]}),`





































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"阶段"}),(0,n.jsx)(e.th,{children:"在做什么"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"preflight"})}),(0,n.jsx)(e.td,{children:"连接目标库、准备表结构"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"draining"})}),(0,n.jsx)(e.td,{children:"进入维护窗口，等进行中的对话结束（最多约 45 秒）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"snapshot"})}),(0,n.jsx)(e.td,{children:"给 SQLite 拍一份只读快照"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"importing"})}),(0,n.jsx)(e.td,{children:"把快照导入 PostgreSQL（目标库必须是空的）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"verifying"})}),(0,n.jsx)(e.td,{children:"逐表核对行数和内容"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"retiring"})," / ",(0,n.jsx)(e.code,{children:"activating"})]}),(0,n.jsx)(e.td,{children:"让 SQLite 退役、切换到 PostgreSQL"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"complete"})}),(0,n.jsx)(e.td,{children:"完成，维护窗口结束"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["如果 ",(0,n.jsx)(e.code,{children:"phase"})," 是 ",(0,n.jsx)(e.code,{children:"blocked"}),"，说明卡住了，看下一节。"]}),`
`,(0,n.jsxs)(e.h3,{id:"卡住了继续还是取消",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡住了继续还是取消",children:"#"}),"卡住了：继续还是取消"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"blocked"})," 时 ",(0,n.jsx)(e.code,{children:"blockers"})," 里会写原因。",(0,n.jsx)(e.strong,{children:"卡住之后维护窗口不会自动结束"}),"，新对话会一直被挡着，需要你二选一："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 解决问题后，从原任务继续（可以反复执行）"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" resume"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"migrationI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 放弃迁移，恢复原来的 SQLite"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cancel"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"migrationI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --reason"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "目标库权限不够，改天再迁"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --evidence"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ticket:1234"'})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"cancel"})," 必须带 ",(0,n.jsx)(e.code,{children:"--yes"}),"、",(0,n.jsx)(e.code,{children:"--reason"}),"（为什么取消）和 ",(0,n.jsx)(e.code,{children:"--evidence"}),"（你核对过的凭据，比如工单号），会记进审计记录。"]}),`
`,(0,n.jsxs)(e.li,{children:["取消只会恢复 SQLite，",(0,n.jsx)(e.strong,{children:"不会删除已经写进 PostgreSQL 的数据"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["SQLite 一旦被标记退役（",(0,n.jsx)(e.code,{children:"retiring"})," 阶段做完之后），就不能取消了，只能 ",(0,n.jsx)(e.code,{children:"resume"})," 把迁移做完。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["常见的 ",(0,n.jsx)(e.code,{children:"blockers"}),"："]}),`





























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"原因"}),(0,n.jsx)(e.th,{children:"怎么办"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"feedback_maintenance_not_ready"})}),(0,n.jsxs)(e.td,{children:["45 秒内没准备好：还有对话在跑、有 ",(0,n.jsx)(e.code,{children:"botmux send"})," 正在发或结果不明，或者某个 daemon 没响应。等对话跑完；结果不明的 send 先按",(0,n.jsx)(e.a,{href:"#%E6%8A%95%E9%80%92%E6%81%A2%E5%A4%8D%E9%A1%B9",children:"投递恢复项"}),"确认，再 ",(0,n.jsx)(e.code,{children:"resume"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"feedback_outbox_unsettled"})}),(0,n.jsxs)(e.td,{children:["有结果不明的 Webhook 投递，见",(0,n.jsx)(e.a,{href:"#%E6%8A%95%E9%80%92%E6%81%A2%E5%A4%8D%E9%A1%B9",children:"投递恢复项"}),"，确认后再 ",(0,n.jsx)(e.code,{children:"resume"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"feedback_storage_target_not_empty"})," / ",(0,n.jsx)(e.code,{children:"feedback_migration_target_not_empty"})]}),(0,n.jsx)(e.td,{children:"目标 schema 已经存在且不是 botmux 建的，或者里面已有反馈数据。换一个还不存在的 schema 名"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"feedback_storage_secret_missing"})}),(0,n.jsx)(e.td,{children:"密码引用读不到（环境变量没设或文件不存在）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"feedback_migration_database_or_io_error"})}),(0,n.jsxs)(e.td,{children:["数据库或磁盘出错，最常见的是连不上库或权限不够。先跑 ",(0,n.jsx)(e.code,{children:"test"})," 排查，修好后 ",(0,n.jsx)(e.code,{children:"resume"})]})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"没有旧数据直接启用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#没有旧数据直接启用",children:"#"}),"没有旧数据：直接启用"]}),`
`,(0,n.jsx)(e.p,{children:"如果 SQLite 里还没有任何反馈数据，可以跳过迁移："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --config-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./pg.json"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable-empty"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["只要 SQLite 里有一条数据，",(0,n.jsx)(e.code,{children:"enable-empty"})," 就会拒绝（",(0,n.jsx)(e.code,{children:"feedback_storage_migration_required"}),"），这时请用 ",(0,n.jsx)(e.code,{children:"migrate"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"密码怎么填",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#密码怎么填",children:"#"}),"密码怎么填"]}),`
`,(0,n.jsxs)(e.p,{children:["为了不让密码出现在命令历史和配置文件里，命令行",(0,n.jsx)(e.strong,{children:"拒绝"})," ",(0,n.jsx)(e.code,{children:"--password"})," 和 ",(0,n.jsx)(e.code,{children:"--token"})," 参数，配置文件里也只能写引用："]}),`

















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"写法"}),(0,n.jsx)(e.th,{children:"含义"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"env:变量名"})}),(0,n.jsxs)(e.td,{children:["从环境变量读，比如 ",(0,n.jsx)(e.code,{children:"env:BOTMUX_FEEDBACK_PG_PASSWORD"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"file:<id>"})}),(0,n.jsx)(e.td,{children:"读 botmux 数据目录里受保护的密钥文件。在 Dashboard 里填密码时自动生成，一般不用手写"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["用 ",(0,n.jsx)(e.code,{children:"env:"})," 时，运行 ",(0,n.jsx)(e.code,{children:"botmux feedback storage"})," 命令的终端和 botmux 服务本身的运行环境里",(0,n.jsx)(e.strong,{children:"都要有"}),"这个变量，否则切换后服务会读不到密码。嫌麻烦的话，在 Dashboard 面板里直接填密码更省事：密码会存成仅本机用户可读的文件，配置里只记引用，页面也不会回显。"]}),`
`,(0,n.jsxs)(e.h2,{id:"用-dashboard-切换",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用-dashboard-切换",children:"#"}),"用 Dashboard 切换"]}),`
`,(0,n.jsx)(e.p,{children:"打开 Dashboard「反馈分析」页，展开「反馈存储设置」。这个面板只有主机管理员能看到。"}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"截图来自较早版本，现在的面板在「后端」右边还多一个「认证方式」下拉框。"}),`
`]}),`
`,(0,n.jsx)(e.img,{src:"/img/feedback-storage-panel.png",alt:"反馈存储设置面板：后端选 PostgreSQL，填主机、端口、数据库、用户名、Schema、密码和 TLS，下方是保存候选配置、测试已保存连接、维护窗口确认勾选框和迁移按钮"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"「后端」选 PostgreSQL，「认证方式」选「用户名 / 密码」，填好连接信息。密码留空表示沿用上次保存的密码。"}),`
`,(0,n.jsx)(e.li,{children:"点「保存候选配置」，再点「测试已保存连接」。面板上会显示「当前生效: sqlite; 候选配置: postgresql」。"}),`
`,(0,n.jsxs)(e.li,{children:[`勾选「确认进入维护窗口」，然后：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"有历史数据：点「迁移并启用 PostgreSQL」；"}),`
`,(0,n.jsx)(e.li,{children:"没有数据：点「仅空库：直接启用」。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["迁移在后台跑，面板每隔几秒刷新一次，底部显示 ",(0,n.jsx)(e.code,{children:"<迁移 ID>: <阶段> <原因>"}),"。迁移期间配置项会锁住。"]}),`
`,(0,n.jsxs)(e.li,{children:["卡在 ",(0,n.jsx)(e.code,{children:"blocked"})," 时会出现「恢复原迁移任务」按钮（需要勾着确认框），作用等同 ",(0,n.jsx)(e.code,{children:"resume"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要取消迁移，展开下方「人工恢复与裁决」，填「操作原因」和「外部核对凭据」，保持上面的确认框勾着，点「取消迁移并恢复原库」。这个按钮只在有未结束的迁移时出现。"}),`
`,(0,n.jsx)(e.img,{src:"/img/feedback-storage-recovery.png",alt:"人工恢复与裁决区域：操作原因、外部核对凭据两个输入框，以及取消迁移并恢复原库、列出未知投递与发送租约两个按钮"}),`
`,(0,n.jsxs)(e.h2,{id:"投递恢复项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#投递恢复项",children:"#"}),"投递恢复项"]}),`
`,(0,n.jsx)(e.p,{children:"迁移前，botmux 要确认没有「发出去了但不知道结果」的操作，否则数据可能对不上。这类操作有两种："}),`

















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"类型"}),(0,n.jsx)(e.th,{children:"是什么"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"webhook"})}),(0,n.jsxs)(e.td,{children:["反馈 Webhook（Bot 配置里的 ",(0,n.jsx)(e.code,{children:"feedbackWebhooks"}),"）的一次投递，请求发出后没拿到明确结果"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"send"})}),(0,n.jsxs)(e.td,{children:["一次 ",(0,n.jsx)(e.code,{children:"botmux send"})," 的发送记录，进程中途退出，不知道消息到底发没发出去"]})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"查看："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" recovery"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"先去对端核对这条到底有没有送达（比如查 Webhook 接收方的日志、看飞书群里有没有那条消息），再记录你的结论："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" recovery"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" acknowledge"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --kind"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" webhook"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --fingerprint"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"fingerprin"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --reason"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "接收方日志里已有该事件"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --evidence"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ticket:1234"'})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--id"})," 和 ",(0,n.jsx)(e.code,{children:"--fingerprint"})," 从 ",(0,n.jsx)(e.code,{children:"recovery list"})," 的输出里复制。如果这期间状态变了，会提示 ",(0,n.jsx)(e.code,{children:"feedback_recovery_stale"}),"，重新 list 一次即可。"]}),`
`,(0,n.jsxs)(e.li,{children:["还在进行中的项（",(0,n.jsx)(e.code,{children:"live: true"}),"）不能确认，等它结束。"]}),`
`,(0,n.jsxs)(e.li,{children:["确认只是「记一笔」，",(0,n.jsx)(e.strong,{children:"不会重发"}),"，也不会结束维护窗口。确认完再 ",(0,n.jsx)(e.code,{children:"resume"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在 Dashboard 里，「人工恢复与裁决」区的「列出未知投递与发送租约」按钮做的是同一件事，每一项下面有「确认已核对该项结果」按钮（同样要先勾确认框、填原因和凭据）。"}),`
`,(0,n.jsxs)(e.h2,{id:"自动化安装",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化安装",children:"#"}),"自动化安装"]}),`
`,(0,n.jsxs)(e.p,{children:["脚本化部署时，可以设置环境变量 ",(0,n.jsx)(e.code,{children:"BOTMUX_FEEDBACK_CONFIG_FILE"})," 指向第 1 步的配置文件。",(0,n.jsx)(e.code,{children:"botmux start"})," 时会自动保存这份配置并按空库直接启用（等同 ",(0,n.jsx)(e.code,{children:"enable-empty"}),"），不会再交互提问；配置和当前生效的一样时什么都不做。"]}),`
`,(0,n.jsxs)(e.p,{children:["这只适合全新安装：SQLite 里已经有数据时会报 ",(0,n.jsx)(e.code,{children:"feedback_storage_migration_required"}),"，请改用",(0,n.jsx)(e.a,{href:"#%E7%AC%AC-3-%E6%AD%A5%E8%BF%81%E7%A7%BB",children:"迁移"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"常见问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"能从 PostgreSQL 换回 SQLite，或者换到另一个 PostgreSQL 吗？"}),`
目前不能。迁移只支持 SQLite → PostgreSQL。`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"迁移会停多久？"}),`
取决于数据量：要等进行中的对话结束，再导入并逐表核对。数据不多时通常很快。建议在低峰期做。`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"迁移后原来的 SQLite 文件还在吗？"}),`
在，`,(0,n.jsx)(e.code,{children:"botmux-feedback.sqlite"})," 会保留在数据目录里，但已退役，不再写入。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["报 ",(0,n.jsx)(e.code,{children:"feedback_storage_generation_conflict"}),"？"]}),`
配置在你操作期间被别处改过（比如另开了 Dashboard），重新 `,(0,n.jsx)(e.code,{children:"status"})," 看一下再操作。",(0,n.jsx)(e.code,{children:"enable-empty"})," 前忘了先 ",(0,n.jsx)(e.code,{children:"configure"})," 保存候选配置，也会报这个错。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"相关文档"}),"：",(0,n.jsx)(e.a,{href:"/bots-json.html",children:"Bot 配置（bots.json）"})," 里有最终回答反馈卡片的配置；",(0,n.jsx)(e.a,{href:"/dashboard.html",children:"Dashboard"})," 介绍了「反馈分析」页；其他命令见 ",(0,n.jsx)(e.a,{href:"/cli-commands.html",children:"CLI 命令"}),"。"]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Ffeedback-storage.md"]={toc:[{id:"我该怎么选",text:"我该怎么选",depth:2},{id:"supabase-接入与迁移",text:"Supabase 接入与迁移",depth:2},{id:"迁移前先知道这三点",text:"迁移前先知道这三点",depth:2},{id:"用命令行切换",text:"用命令行切换",depth:2},{id:"第-1-步准备配置文件",text:"第 1 步：准备配置文件",depth:3},{id:"第-2-步保存为候选配置并测试",text:"第 2 步：保存为候选配置并测试",depth:3},{id:"第-3-步迁移",text:"第 3 步：迁移",depth:3},{id:"卡住了继续还是取消",text:"卡住了：继续还是取消",depth:3},{id:"没有旧数据直接启用",text:"没有旧数据：直接启用",depth:3},{id:"密码怎么填",text:"密码怎么填",depth:2},{id:"用-dashboard-切换",text:"用 Dashboard 切换",depth:2},{id:"投递恢复项",text:"投递恢复项",depth:2},{id:"自动化安装",text:"自动化安装",depth:2},{id:"常见问题",text:"常见问题",depth:2}],title:"反馈数据存储与迁移",headingTitle:"反馈数据存储与迁移",frontmatter:{}},r.d(e,{},{default:c})}}]);