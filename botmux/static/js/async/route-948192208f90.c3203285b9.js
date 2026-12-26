"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["gf"],{k4(e,r,s){s.N(r);var c=s.r("A"),d=s.r("R"),h=s.r("DZ");function n(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d.R(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(r.h1,{id:"hc-会话后端herdr-core",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hc-会话后端herdr-core",children:"#"}),"hc 会话后端（herdr-core）"]}),`
`,(0,c.jsxs)(r.p,{children:[(0,c.jsx)(r.a,{href:"https://github.com/herdrdev/herdr-core",rel:"noopener noreferrer",target:"_blank",children:"herdr-core"}),"（命令名 ",(0,c.jsx)(r.code,{children:"herdr-core"})," / ",(0,c.jsx)(r.code,{children:"hc"}),"）是一个无界面的终端服务：终端由一个常驻的 core 进程托管，客户端通过本地 socket 创建、读取和接入它们。把 botmux 的会话后端设成 ",(0,c.jsx)(r.code,{children:"hc"})," 后，CLI 跑在 hc 的终端里：daemon 重启时 CLI 不会断，浏览器里照样有 Web 终端，你也可以用 ",(0,c.jsx)(r.code,{children:"botmux list"})," 在本机终端接入同一个会话。"]}),`
`,(0,c.jsx)(r.p,{children:"先看它适不适合你："}),`





























`,(0,c.jsxs)(r.table,{children:[(0,c.jsx)(r.thead,{children:(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.th,{children:"你想要"}),(0,c.jsx)(r.th,{children:"用 hc？"})]})}),(0,c.jsxs)(r.tbody,{children:[(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"一台机器上跑很多会话，tmux server 占满了一个 CPU 核"}),(0,c.jsx)(r.td,{children:"适合"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"CLI 常驻、daemon 重启不丢，浏览器里用 Web 终端"}),(0,c.jsx)(r.td,{children:"适合，和 tmux 一样"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsxs)(r.td,{children:["开文件沙盒（",(0,c.jsx)(r.code,{children:"sandbox"}),"）"]}),(0,c.jsx)(r.td,{children:"可以，和 tmux 一样"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsxs)(r.td,{children:["用 ",(0,c.jsx)(r.code,{children:"/adopt"})," 接入已有的终端会话"]}),(0,c.jsx)(r.td,{children:"不行，用 tmux / Herdr / Zellij"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"daemon 跑在 macOS 上"}),(0,c.jsx)(r.td,{children:"可以，使用官方签名的 herdr-core 归档"})]})]})]}),`
`,(0,c.jsxs)(r.p,{children:["默认后端仍是 tmux，但 ",(0,c.jsx)(r.strong,{children:"tmux 缺失、探针失败或运行环境拒绝时，botmux 会自动准备并兜底到 hc"}),"。hc 已内置集成，不再需要手工安装；也可以继续显式选择 hc。只有 tmux 和 hc 都不可用时才会拒绝启动会话。"]}),`
`,(0,c.jsxs)(r.h2,{id:"为什么要换",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么要换",children:"#"}),"为什么要换"]}),`
`,(0,c.jsx)(r.p,{children:"tmux 的所有会话都由一个单线程的 tmux server 处理，botmux 还要定时抓屏来读取画面。会话一多，这个 server 进程就成了瓶颈：在 200 个终端、每个每秒刷新 5 次的压测里，tmux server 约占 32% 个 CPU 核，算上 botmux 的轮询抓屏约 59%；同样负载下 hc 分别约为 8% 和 11%。每秒 20 次刷新时，tmux 在 66% 左右封顶，hc 约 33%–36%。"}),`
`,(0,c.jsx)(r.p,{children:"hc 把输出主动推给 botmux，botmux 在本地维护一份屏幕镜像，读屏不再需要逐个会话轮询。会话不多时两者没有明显差别，继续用 tmux 即可。"}),`
`,(0,c.jsxs)(r.h2,{id:"1-准备-herdr-core",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-准备-herdr-core",children:"#"}),"1. 准备 herdr-core"]}),`
`,(0,c.jsxs)(r.p,{children:["支持 ",(0,c.jsx)(r.strong,{children:"Linux 和 macOS"}),"，最低可用版本为 ",(0,c.jsx)(r.strong,{children:"herdr-core 0.1.19"}),"，内置固定版本为 ",(0,c.jsx)(r.strong,{children:"0.1.23"}),"。"]}),`
`,(0,c.jsx)(r.p,{children:"botmux 按下面的顺序找可执行文件，用第一个找到的："}),`
`,(0,c.jsxs)(r.ol,{children:[`
`,(0,c.jsxs)(r.li,{children:["环境变量 ",(0,c.jsx)(r.code,{children:"BOTMUX_HC_BIN"})," 指定的绝对路径。设置了它就只认它，不再往下找，也不会因为这个路径不可用而触发下载。"]}),`
`,(0,c.jsxs)(r.li,{children:["内嵌释放或托管在 botmux 数据根的 ",(0,c.jsx)(r.code,{children:"bin/herdr-core"}),"（默认 ",(0,c.jsx)(r.code,{children:"~/.botmux/bin/herdr-core"}),"；改过数据目录时跟着变）。"]}),`
`,(0,c.jsxs)(r.li,{children:[(0,c.jsx)(r.code,{children:"PATH"})," 里的 ",(0,c.jsx)(r.code,{children:"herdr-core"}),"。"]}),`
`,(0,c.jsxs)(r.li,{children:[(0,c.jsx)(r.code,{children:"PATH"})," 里的 ",(0,c.jsx)(r.code,{children:"hc"}),"。"]}),`
`]}),`
`,(0,c.jsxs)(r.p,{children:["如果前一步没有可用二进制，botmux 会释放编译版内嵌的 0.1.23，或从固定地址下载对应平台的 0.1.23 归档。归档与二进制都经过精确 SHA256 校验，验证 ",(0,c.jsx)(r.code,{children:"--version"})," 后原子安装到第 2 个位置；Linux 为全静态二进制，glibc 与 musl 共用，macOS 使用官方签名版本。已有来源不明的二进制不会被覆盖，用户自己的 ",(0,c.jsx)(r.code,{children:"~/.local/bin/hc"})," 也不会被修改。"]}),`
`,(0,c.jsxs)(r.p,{children:["若要显式指定自己的版本，只需把 ",(0,c.jsx)(r.code,{children:"BOTMUX_HC_BIN"})," 设为绝对路径。也可用运行 botmux daemon 的",(0,c.jsx)(r.strong,{children:"同一个系统用户"}),"检查："]}),`
`,(0,c.jsx)(c.Fragment,{children:(0,c.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,c.jsx)(r.code,{children:(0,c.jsxs)(r.span,{className:"line",children:[(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"/path/to/herdr-core"}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" --version"}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 要输出 hc 0.1.19 或更高"})]})})})}),`
`,(0,c.jsx)(r.p,{children:"只查版本不会启动任何 core；不要用这个二进制随手跑别的子命令，原因见下面的「botmux 的私有 core」。"}),`
`,(0,c.jsxs)(r.h2,{id:"2-开启-hc",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-开启-hc",children:"#"}),"2. 开启 hc"]}),`
`,(0,c.jsxs)(r.p,{children:[(0,c.jsx)(r.strong,{children:"只给某个 bot 用（推荐）"}),"，两种方式任选："]}),`
`,(0,c.jsxs)(r.ul,{children:[`
`,(0,c.jsxs)(r.li,{children:[`
`,(0,c.jsxs)(r.p,{children:["Dashboard →「Bot 配置」→ 该 bot 的「后端类型」选 ",(0,c.jsx)(r.code,{children:"hc"}),"。对之后的新会话生效，正在跑的会话保持原来的后端。"]}),`
`]}),`
`,(0,c.jsxs)(r.li,{children:[`
`,(0,c.jsxs)(r.p,{children:["在 ",(0,c.jsx)(r.code,{children:"~/.botmux/bots.json"})," 里给这个 bot 加 ",(0,c.jsx)(r.code,{children:"backendType"}),"："]}),`
`,(0,c.jsx)(c.Fragment,{children:(0,c.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,c.jsxs)(r.code,{children:[(0,c.jsx)(r.span,{className:"line",children:(0,c.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,c.jsxs)(r.span,{className:"line",children:[(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex-hc"'}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,c.jsxs)(r.span,{className:"line",children:[(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,c.jsxs)(r.span,{className:"line",children:[(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backendType"'}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "hc"'})]}),`
`,(0,c.jsx)(r.span,{className:"line",children:(0,c.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,c.jsxs)(r.p,{children:["改完执行 ",(0,c.jsx)(r.code,{children:"botmux restart"}),"。"]}),`
`]}),`
`]}),`
`,(0,c.jsxs)(r.p,{children:[(0,c.jsx)(r.strong,{children:"整台部署都默认用 hc"}),"：在 ",(0,c.jsx)(r.code,{children:"~/.botmux/.env"})," 里设置，然后 ",(0,c.jsx)(r.code,{children:"botmux restart"}),"。"]}),`
`,(0,c.jsx)(c.Fragment,{children:(0,c.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,c.jsx)(r.code,{children:(0,c.jsxs)(r.span,{className:"line",children:[(0,c.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"BACKEND_TYPE"}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"hc"})]})})})}),`
`,(0,c.jsxs)(r.p,{children:["单个 bot 的 ",(0,c.jsx)(r.code,{children:"backendType"})," 优先于这个全局默认。"]}),`
`,(0,c.jsx)(r.p,{children:"每次新建 hc 会话前，botmux 都会检查 herdr-core 能不能执行、版本够不够。默认 tmux 的会话会先检查 tmux；只有 tmux 不可用且没有可重连的 tmux 会话时才自动兜底 hc，并记录日志、冻结实际后端与终端地址。两者都不可用时直接拒绝启动，并在话题里说明双方原因。"}),`
`,(0,c.jsx)(r.p,{children:"daemon 启动时也会准备并检查 hc：tmux 不可用但 hc 可用时不再中止启动，而是提示已自动兜底；只有 tmux 与 hc 都不可用，或所有 bot 与活跃会话都明确只使用不可用的 hc 时，才会硬失败。"}),`
`,(0,c.jsxs)(r.p,{children:["历史配置里的 ",(0,c.jsx)(r.code,{children:'backendType: "pty"'})," / ",(0,c.jsx)(r.code,{children:"BACKEND_TYPE=pty"})," 会在读取时自动映射为 hc 并告警一次。新增或编辑配置不再提供 pty。"]}),`
`,(0,c.jsx)(r.p,{children:"Dashboard 的后端选择在浅色与深色主题下均只列有效后端："}),`
`,(0,c.jsxs)(r.p,{children:[(0,c.jsx)(r.img,{src:"/img/hc-backend-dashboard-light.png",alt:"浅色主题下的会话后端选择"}),`
`,(0,c.jsx)(r.img,{src:"/img/hc-backend-dashboard-dark.png",alt:"深色主题下的会话后端选择"})]}),`
`,(0,c.jsx)(h.P,{type:"warning",title:"切换前确认旧会话",children:(0,c.jsxs)(r.p,{children:[`
每个会话记住自己创建时用的后端，改 bot 的 `,(0,c.jsx)(r.code,{children:"backendType"})," 不会搬动已有会话。例外是很早期版本创建、没有记录后端的会话：它们会跟随 bot 的新设置，原来的 tmux 会话就接不回来了，下一条消息会冷启动。"]})}),`
`,(0,c.jsxs)(r.h2,{id:"3-botmux-的私有-core",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-botmux-的私有-core",children:"#"}),"3. botmux 的私有 core"]}),`
`,(0,c.jsx)(r.p,{children:"botmux 只用它自己的 hc core，和你自己在用的 hc 完全分开："}),`

























`,(0,c.jsxs)(r.table,{children:[(0,c.jsx)(r.thead,{children:(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.th,{children:"项目"}),(0,c.jsx)(r.th,{children:"botmux 的 core"})]})}),(0,c.jsxs)(r.tbody,{children:[(0,c.jsxs)(r.tr,{children:[(0,c.jsxs)(r.td,{children:["core 名（",(0,c.jsx)(r.code,{children:"HC_SESSION"}),"）"]}),(0,c.jsx)(r.td,{children:(0,c.jsx)(r.code,{children:"botmux"})})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"socket"}),(0,c.jsxs)(r.td,{children:["优先用 ",(0,c.jsx)(r.code,{children:"$XDG_RUNTIME_DIR/herdr-core/botmux.sock"}),"。未设置时，Linux 用 ",(0,c.jsx)(r.code,{children:"/run/user/<uid>/herdr-core/botmux.sock"}),"，macOS 默认用 ",(0,c.jsx)(r.code,{children:"~/.botmux/hc/botmux.sock"}),"（随 botmux 数据根目录变化）"]})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"配置目录"}),(0,c.jsxs)(r.td,{children:[(0,c.jsx)(r.code,{children:"~/.botmux/hc/config"}),"，其中的 ",(0,c.jsx)(r.code,{children:"herdr-core/config.toml"})," 由 botmux 写入"]})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"状态目录"}),(0,c.jsxs)(r.td,{children:["socket 同目录下的 ",(0,c.jsx)(r.code,{children:"botmux.state"})]})]})]})]}),`
`,(0,c.jsxs)(r.ul,{children:[`
`,(0,c.jsxs)(r.li,{children:["你自己的 core（通常是 ",(0,c.jsx)(r.code,{children:"default"}),"）和 ",(0,c.jsx)(r.code,{children:"~/.config/herdr-core"})," 里的配置不会被 botmux 读取、连接或修改。"]}),`
`,(0,c.jsxs)(r.li,{children:["botmux 调用 hc 时会去掉继承来的 ",(0,c.jsx)(r.code,{children:"HC_*"})," 变量，再显式指定上面这几项，所以你 shell 里的 ",(0,c.jsx)(r.code,{children:"HC_SESSION"}),"、",(0,c.jsx)(r.code,{children:"HC_SOCKET"})," 不会把会话带到别的 core。"]}),`
`,(0,c.jsx)(r.li,{children:"同一个系统用户下的所有 bot daemon 共用这一个 core。每个终端都带着所属会话的完整 ID 作为标签，botmux 在接回、关闭之前都会核对标签，不会动别的会话的终端。"}),`
`,(0,c.jsxs)(r.li,{children:["终端里的 CLI 看到的 ",(0,c.jsx)(r.code,{children:"XDG_CONFIG_HOME"})," / ",(0,c.jsx)(r.code,{children:"XDG_STATE_HOME"})," 是 daemon 原来的值，不是 botmux 给 core 用的私有目录。"]}),`
`,(0,c.jsxs)(r.li,{children:["socket 路径最长 107 字节。",(0,c.jsx)(r.code,{children:"XDG_RUNTIME_DIR"})," 太长时，新会话会被拒绝并提示换一个更短的目录。"]}),`
`]}),`
`,(0,c.jsx)(h.P,{type:"warning",title:"不要手动对 botmux 的 socket 跑 hc 命令",children:(0,c.jsxs)(r.p,{children:[`
hc 的任何命令在连不上 core 时都会自己启动一个，而新 core 会把启动它的那个进程的环境带给之后的每个终端。手动对 botmux 的 socket 执行 hc 命令，就可能用你 shell 的环境（包括其中的 `,(0,c.jsx)(r.code,{children:"HC_*"})," 设置）拉起 botmux 的 core。查看或接入会话请用 ",(0,c.jsx)(r.code,{children:"botmux list"}),"：它调用 hc 时会去掉 ",(0,c.jsx)(r.code,{children:"HC_*"})," 变量并固定 botmux 的私有配置，接入前还会确认终端属于这个会话。"]})}),`
`,(0,c.jsxs)(r.h2,{id:"4-在本机进入同一个会话",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-在本机进入同一个会话",children:"#"}),"4. 在本机进入同一个会话"]}),`
`,(0,c.jsx)(c.Fragment,{children:(0,c.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,c.jsx)(r.code,{children:(0,c.jsxs)(r.span,{className:"line",children:[(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,c.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" list"})]})})})}),`
`,(0,c.jsxs)(r.p,{children:["列表会显示每个会话实际用的后端，hc 会话显示为 ",(0,c.jsx)(r.code,{children:"hc: bmx-xxxxxxxx"}),"。选中一条按 Enter 即可接入，按 ",(0,c.jsx)(r.strong,{children:"Ctrl+\\"})," 断开（断开不影响会话）。会话正在休眠时，会先恢复再接入。"]}),`
`,(0,c.jsx)(r.p,{children:"接入前 botmux 会直接查询 core，确认这个终端还活着、标签属于这个会话，再按核对过的终端地址接入。下面几种情况会直接拒绝，而不是开一个空 shell 冒充原来的 CLI："}),`
`,(0,c.jsxs)(r.ul,{children:[`
`,(0,c.jsx)(r.li,{children:"botmux 的 core 没在运行；"}),`
`,(0,c.jsx)(r.li,{children:"终端已经结束或不存在；"}),`
`,(0,c.jsx)(r.li,{children:"同名终端属于别的会话。"}),`
`]}),`
`,(0,c.jsx)(r.p,{children:"macOS 上，飞书卡片的「💻 打开 …」可用时，也会通过同样的所有权核对接入 hc 会话。"}),`
`,(0,c.jsxs)(r.p,{children:["在 Dashboard 的 ",(0,c.jsx)(r.strong,{children:"Bot 配置 → 高级 → 会话后端"})," 开启 ",(0,c.jsx)(r.strong,{children:"自动创建 Herdr 标签页"}),"，或在对应的 ",(0,c.jsx)(r.code,{children:"bots.json"})," 条目中设置 ",(0,c.jsx)(r.code,{children:'"hcHerdrTabs": true'}),"。该开关按 bot 设置，默认关闭，仅对 hc 会话生效。下次启动会话或由新 worker 重新接入时，botmux 会在私有 core 上按工作目录登记原生 Space，每个话题一个 Tab。"]}),`
`,(0,c.jsxs)(r.p,{children:["新标签页使用 Botmux 的会话标题。没有标题时显示 hc 会话名（",(0,c.jsx)(r.code,{children:"bmx-<会话 ID 前 8 位>"}),"）。登记时 Herdr App 可以尚未连接。把私有 core 添加为 Herdr App 的 Machine 后即可查看已登记的标签页。关闭开关后，从下次启动会话或由新 worker 重新接入起停止登记。现有标签页可在 Herdr App 中管理，同一 worker 短线重连会保留停放状态。终端恢复由 botmux 管理。"]}),`
`,(0,c.jsxs)(r.h2,{id:"5-会话的生命周期",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-会话的生命周期",children:"#"}),"5. 会话的生命周期"]}),`
`,(0,c.jsxs)(r.p,{children:["每个会话对应一个固定名字的 hc 终端：",(0,c.jsx)(r.code,{children:"bmx-<会话 ID 前 8 位>"}),"，标签里记着完整的会话 ID。"]}),`






























`,(0,c.jsxs)(r.table,{children:[(0,c.jsx)(r.thead,{children:(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.th,{children:"发生了什么"}),(0,c.jsx)(r.th,{children:"CLI 会怎样"}),(0,c.jsx)(r.th,{children:"botmux 怎么处理"})]})}),(0,c.jsxs)(r.tbody,{children:[(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:(0,c.jsx)(r.code,{children:"botmux restart"})}),(0,c.jsx)(r.td,{children:"继续运行"}),(0,c.jsx)(r.td,{children:"重新接上，不重启 CLI"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"hc core 重启或崩溃"}),(0,c.jsx)(r.td,{children:"继续运行"}),(0,c.jsx)(r.td,{children:"自动重连，确认终端还是这个会话的之后接回并刷新画面"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"机器重启，终端没了"}),(0,c.jsx)(r.td,{children:"已经退出"}),(0,c.jsx)(r.td,{children:"会话记录保留；下一条消息到来时自动接着之前的对话启动"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsxs)(r.td,{children:[(0,c.jsx)(r.code,{children:"/close"}),"、关闭按钮或 ",(0,c.jsx)(r.code,{children:"botmux delete"})]}),(0,c.jsx)(r.td,{children:"被结束"}),(0,c.jsx)(r.td,{children:"核对标签后结束并移除这个终端；标签不符的终端不会被动"})]})]})]}),`
`,(0,c.jsxs)(r.p,{children:["daemon 不在线时执行 ",(0,c.jsx)(r.code,{children:"botmux delete"}),"，如果终端标签不符、herdr-core 不可用或查询没有结果，会拒绝删除并保留会话，而不是把会话标成已关闭、留下无人管的 CLI。"]}),`
`,(0,c.jsxs)(r.p,{children:["终端所在的 core（socket）在会话第一次创建时就被记录下来。之后即使 daemon 的环境变了（比如 ",(0,c.jsx)(r.code,{children:"XDG_RUNTIME_DIR"})," 不一样了），botmux 仍会到原来的 core 找它。"]}),`
`,(0,c.jsxs)(r.p,{children:["Linux 上，",(0,c.jsx)(r.code,{children:"XDG_RUNTIME_DIR"})," 是 ",(0,c.jsx)(r.code,{children:"/run/user/<uid>"})," 时，hc 会用 systemd 用户单元托管 core 和终端。macOS 本地会话由 hc 通过 launchd 启动 core。"]}),`
`,(0,c.jsx)(h.P,{type:"warning",title:"升级 herdr-core",children:(0,c.jsx)(r.p,{children:`
替换磁盘上的二进制不会替换已经在跑的 core。如果正在运行的 botmux core 低于 0.1.19，新会话会被拒绝，错误信息里有这个 core 的 socket 和 pid。botmux 不会自动重启它，因为结束 core 会结束里面所有的终端；确认没有要保留的会话后，结束这个进程再重试。`})}),`
`,(0,c.jsxs)(r.h2,{id:"6-和-tmux-相比的差别与限制",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#6-和-tmux-相比的差别与限制",children:"#"}),"6. 和 tmux 相比的差别与限制"]}),`
`,(0,c.jsxs)(r.ul,{children:[`
`,(0,c.jsxs)(r.li,{children:[(0,c.jsxs)(r.strong,{children:["不支持 ",(0,c.jsx)(r.code,{children:"/adopt"})]}),"：botmux 不扫描 hc 里的终端，要接入已有的外部会话，用 tmux / Herdr / Zellij。"]}),`
`,(0,c.jsxs)(r.li,{children:[(0,c.jsx)(r.strong,{children:"没有 tmux 的 copy mode"}),"：Web 终端的滚动由浏览器保留的回滚缓冲提供；worker 重新接上时，最多补回约 3000 行历史。"]}),`
`,(0,c.jsxs)(r.li,{children:[(0,c.jsx)(r.strong,{children:"空窗期的终端尺寸"}),"：没有 worker 接着时（比如 daemon 重启的那几秒），终端保持 160×50，不会被拉成别的尺寸。"]}),`
`,(0,c.jsxs)(r.li,{children:[(0,c.jsxs)(r.strong,{children:["严格进程环境、",(0,c.jsx)(r.code,{children:"launchShell"}),"、会话环境变量的「去掉」"]}),"：和 tmux 一样，都在终端启动脚本里生效。"]}),`
`]}),`
`,(0,c.jsxs)(r.h2,{id:"7-尚待上游修复的问题",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#7-尚待上游修复的问题",children:"#"}),"7. 尚待上游修复的问题"]}),`
`,(0,c.jsx)(r.p,{children:"botmux 已经绕开了下面这些问题，上游修好后可以去掉相应的规避："}),`
`,(0,c.jsxs)(r.ul,{children:[`
`,(0,c.jsxs)(r.li,{children:["观察者接入或断开时，会把终端尺寸打回 core 的默认尺寸（",(0,c.jsx)(r.a,{href:"https://github.com/herdrdev/herdr-core/pull/199",rel:"noopener noreferrer",target:"_blank",children:"herdrdev/herdr-core#199"}),"）。"]}),`
`,(0,c.jsxs)(r.li,{children:["状态目录不同的 core 在绑定 socket 前会无条件删掉已有的 socket，抢走正在服务的 core（",(0,c.jsx)(r.a,{href:"https://github.com/herdrdev/herdr-core/pull/200",rel:"noopener noreferrer",target:"_blank",children:"herdrdev/herdr-core#200"}),"）。botmux 因此把状态目录固定在 socket 旁边。"]}),`
`,(0,c.jsx)(r.li,{children:"接入时带历史，历史和屏幕接缝处会多出一行空行。"}),`
`,(0,c.jsx)(r.li,{children:"还在和上游讨论的功能：关闭「连不上就自动启动 core」、创建终端时删除环境变量、不抢尺寸的输入客户端。"}),`
`]}),`
`,(0,c.jsxs)(r.h2,{id:"8-排错",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#8-排错",children:"#"}),"8. 排错"]}),`





























`,(0,c.jsxs)(r.table,{children:[(0,c.jsx)(r.thead,{children:(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.th,{children:"现象"}),(0,c.jsx)(r.th,{children:"先查什么"})]})}),(0,c.jsxs)(r.tbody,{children:[(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"新会话起不来，提示 herdr-core 不可用"}),(0,c.jsxs)(r.td,{children:["用 daemon 的同一用户执行 ",(0,c.jsx)(r.code,{children:"~/.botmux/bin/herdr-core --version"}),"（或你放的位置），确认输出 ",(0,c.jsx)(r.code,{children:"hc 0.1.19"})," 以上；设置了 ",(0,c.jsx)(r.code,{children:"BOTMUX_HC_BIN"})," 时只会用它"]})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"提示 core 版本低于 0.1.19"}),(0,c.jsx)(r.td,{children:"见上面的「升级 herdr-core」"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsx)(r.td,{children:"提示运行目录不存在或 socket 路径过长"}),(0,c.jsxs)(r.td,{children:["检查 daemon 环境里的 ",(0,c.jsx)(r.code,{children:"XDG_RUNTIME_DIR"}),"：目录要存在，路径要足够短"]})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsxs)(r.td,{children:[(0,c.jsx)(r.code,{children:"botmux list"})," 接入时提示终端已结束或不存在"]}),(0,c.jsx)(r.td,{children:"在飞书里给这个会话发一条消息，会话会接着之前的对话启动，然后再接入"})]}),(0,c.jsxs)(r.tr,{children:[(0,c.jsxs)(r.td,{children:["用自己的 ",(0,c.jsx)(r.code,{children:"hc ls"})," 看不到 ",(0,c.jsx)(r.code,{children:"bmx-*"})," 终端"]}),(0,c.jsxs)(r.td,{children:["正常：它们在 botmux 的私有 core 里，不在你的 ",(0,c.jsx)(r.code,{children:"default"})," core"]})]})]})]}),`
`,(0,c.jsxs)(r.h2,{id:"给贡献者",children:[(0,c.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#给贡献者",children:"#"}),"给贡献者"]}),`
`,(0,c.jsxs)(r.p,{children:["默认的单元测试不需要 herdr-core。会启动真实 hc 的用例需要用 ",(0,c.jsx)(r.code,{children:"BOTMUX_HC_TEST_BIN"})," 指定一个 0.1.19 以上的二进制，没有时自动跳过；这些用例都在私有的临时 ",(0,c.jsx)(r.code,{children:"XDG_RUNTIME_DIR"})," 里运行，不会碰到 ",(0,c.jsx)(r.code,{children:"/run/user/<uid>"})," 下的真实 socket。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...d.R(),...e.components};return r?(0,c.jsx)(r,{...e,children:(0,c.jsx)(n,{...e})}):n(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["zh%2Fhc.md"]={toc:[{id:"为什么要换",text:"为什么要换",depth:2},{id:"1-准备-herdr-core",text:"1. 准备 herdr-core",depth:2},{id:"2-开启-hc",text:"2. 开启 hc",depth:2},{id:"3-botmux-的私有-core",text:"3. botmux 的私有 core",depth:2},{id:"4-在本机进入同一个会话",text:"4. 在本机进入同一个会话",depth:2},{id:"5-会话的生命周期",text:"5. 会话的生命周期",depth:2},{id:"6-和-tmux-相比的差别与限制",text:"6. 和 tmux 相比的差别与限制",depth:2},{id:"7-尚待上游修复的问题",text:"7. 尚待上游修复的问题",depth:2},{id:"8-排错",text:"8. 排错",depth:2},{id:"给贡献者",text:"给贡献者",depth:2}],title:"hc 会话后端（herdr-core）",headingTitle:"hc 会话后端（herdr-core）",frontmatter:{}},s.d(r,{},{default:i})}}]);