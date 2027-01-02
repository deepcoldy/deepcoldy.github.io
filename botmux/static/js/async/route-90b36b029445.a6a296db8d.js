"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["sw"],{bs(s,e,n){n.N(e);var r=n.r("A"),i=n.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"多话题协作模式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多话题协作模式",children:"#"}),"多话题协作模式"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.video,{src:"img/video-v4-multibot.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsx)(e.p,{children:"把一个大任务交给主 bot，它会："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"把任务拆成几个子项目；"}),`
`,(0,r.jsxs)(e.li,{children:["在群里为每个子项目开一条",(0,r.jsx)(e.strong,{children:"子话题"}),"，派一组 bot 进去并行干活（常见搭配：一个写代码、一个 review）；"]}),`
`,(0,r.jsxs)(e.li,{children:["用一张",(0,r.jsx)(e.strong,{children:"飞书任务清单"}),"当大家共享的进度板；"]}),`
`,(0,r.jsx)(e.li,{children:"等各组干完，把结果收齐、汇总给你。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["一个普通群就变成了并行工作台。它建立在 ",(0,r.jsx)(e.a,{href:"/multi-bot.html",children:"多机器人协作"})," 之上。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780419243796_multitopic-board.png",alt:"多话题协作 · 飞书任务面板当共享进度板"})}),`
`,(0,r.jsxs)(e.h2,{id:"什么时候用它",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么时候用它",children:"#"}),"什么时候用它"]}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"你的需求"}),(0,r.jsx)(e.th,{children:"用什么"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:["一个长期项目，要",(0,r.jsx)(e.strong,{children:"多个 bot 分工"}),"、各自在独立话题里推进，主 bot 持续跟进并最终验收"]}),(0,r.jsx)(e.td,{children:"多话题协作（本页）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"只是把下一步或一个专项交给另一个 bot"}),(0,r.jsxs)(e.td,{children:["在当前话题里直接 @ 它接力（见 ",(0,r.jsx)(e.a,{href:"/multi-bot.html",children:"多机器人协作"}),"），",(0,r.jsx)(e.strong,{children:"不会"}),"新开话题"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"一个有边界的多步任务，跑完就结束、产出一份交付物（如「调研后出报告」）"}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.a,{href:"/workflow.html",children:"Workflow"})})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"想在群里置顶一张卡，集中显示目标、待办、阻塞和各子任务状态"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.a,{href:"/project-card.html",children:"项目进度卡"}),"（可以和本页叠加用）"]})]})]})]}),`
`,(0,r.jsxs)(e.h2,{id:"怎么用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么用",children:"#"}),"怎么用"]}),`
`,(0,r.jsx)(e.p,{children:"跟主 bot 说一句就行，比如："}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"「用多话题协作模式，把 ×× 拆成几个子项目并行做」"}),`
`,(0,r.jsx)(e.p,{children:"「你来当编排，协调几个 bot 并行推进这个需求」"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"接下来主 bot 会按这个顺序走："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"你提需求"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  │"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  ▼"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"① 主 bot 拆子项目，发一版「子项目 ↔ bot」分配方案 ──► 等你确认（可改、可手动指派）"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  │"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  ▼"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"② 建飞书任务清单，每个子项目一条任务，并把你加为成员 ──► 你在「飞书任务」里就能看到"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  │"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  ▼"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"③ 每个子项目开一条子话题，把对应 bot 拉进去开干"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  │"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  ▼"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"④ 子 bot 干完：在任务清单里标完成，再把回报发回主 bot 的话题"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  │"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  ▼"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"⑤ 主 bot 收齐结果，推进下一批（有依赖的话），最后给你一份总汇总"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["你全程只需要三件事：",(0,r.jsx)(e.strong,{children:"说需求 → 确认分配 → 看进度 / 收结果"}),"。开话题、分工、互相回报都在 bot 之间自动完成。没经过你确认，主 bot 不会建进度板，也不会派活。"]}),`
`,(0,r.jsxs)(e.h2,{id:"开始前准备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始前准备",children:"#"}),"开始前准备"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"把要参与的 bot 拉进这个群"}),"，并确保它们能被 @ 到（见 ",(0,r.jsx)(e.a,{href:"/multi-bot.html",children:"多机器人协作"}),"）。主 bot 派活前会先查一遍群里有哪些可协作的 bot。"]}),`
`,(0,r.jsxs)(e.li,{children:["其余的不用预先配置：在哪个仓库干活，主 bot 派活时会替每个子 bot 定好工作目录，子 bot 起会话后直接进目录，不会弹「选仓库」卡。如果某个子 bot 已经配了默认工作目录，或它自己在这个群绑了 ",(0,r.jsx)(e.a,{href:"/oncall.html",children:"OnCall"}),"，主 bot 可以不替它指定，它直接用自己的目录。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"协作过程中",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#协作过程中",children:"#"}),"协作过程中"]}),`





















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"想做什么"}),(0,r.jsx)(e.th,{children:"怎么做"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"看整体进度"}),(0,r.jsx)(e.td,{children:"打开飞书任务里的那张任务清单；或打开下面的「任务树卡片」"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"看某个子项目的细节"}),(0,r.jsx)(e.td,{children:"点进它的子话题，和平常一样看 bot 干活"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"调整计划、改派、追问进展"}),(0,r.jsxs)(e.td,{children:["在",(0,r.jsx)(e.strong,{children:"主 bot 的话题"}),"里跟它说，它会把话转进对应子话题"]})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"小提示：子 bot 的会话只在自己的子话题里。主 bot 跟子 bot 说话也会进对应子话题，不会在主群里 @ 它（在主群 @ 只会另起一个没有上下文的新会话）。"}),`
`,(0,r.jsxs)(e.h2,{id:"任务树卡片可选默认关闭",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#任务树卡片可选默认关闭",children:"#"}),"任务树卡片（可选，默认关闭）"]}),`
`,(0,r.jsxs)(e.p,{children:["开启后，主 bot 第一次派活时，会在它自己的话题里发一张",(0,r.jsx)(e.strong,{children:"任务树卡片"}),"：每个子话题占一行，显示状态、最后一句进展和「打开话题」链接。之后子话题被接手、回报、完成或失败时，这张卡会",(0,r.jsx)(e.strong,{children:"原地更新"}),"，不会刷屏。"]}),`
`,(0,r.jsx)(e.p,{children:"卡片上的状态："}),`

































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"状态"}),(0,r.jsx)(e.th,{children:"含义"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"🔵 在跑"}),(0,r.jsx)(e.td,{children:"子 bot 正在干活"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"🟠 等人"}),(0,r.jsx)(e.td,{children:"卡住了，需要有人处理"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"🟢 已完成"}),(0,r.jsx)(e.td,{children:"子项目完成"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"🔴 失败"}),(0,r.jsx)(e.td,{children:"子项目失败，或派发没成功 / 子 bot 迟迟没接单"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"⚪ 已派发"}),(0,r.jsx)(e.td,{children:"已派出，还没被接手"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"⚫ 已关闭"}),(0,r.jsx)(e.td,{children:"子话题已关闭"})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"review 类子话题会带「［审查］」标记。卡片头部还可以显示需求 ID 和需求链接。"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"怎么开"}),"：Dashboard「全局设置 → 通用设置 → 多话题协作」，打开「派发子任务时发送任务树卡片」。前提是「启用多话题协作」已打开。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"改完约 2 秒生效，不用重启。"}),`
`,(0,r.jsx)(e.li,{children:"运行在沙箱里的会话，要从下一个新会话开始才完全按新设置走。"}),`
`,(0,r.jsx)(e.li,{children:"关着时，不发卡片，派活行为和没有这个功能时完全一样。"}),`
`,(0,r.jsxs)(e.li,{children:["部署环境也可以设环境变量 ",(0,r.jsx)(e.code,{children:"BOTMUX_DISPATCH_TASK_TREE_CARD_ENABLED=true"}),"，环境变量优先于 Dashboard 设置。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"开启与关闭多话题协作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开启与关闭多话题协作",children:"#"}),"开启与关闭多话题协作"]}),`
`,(0,r.jsxs)(e.p,{children:["多话题协作",(0,r.jsx)(e.strong,{children:"默认关闭"}),"。需要时，在 Dashboard「全局设置 → 通用设置 → 多话题协作」打开「启用多话题协作」，从下一个会话开始生效，不用重启。升级前已在配置里显式写过 ",(0,r.jsx)(e.code,{children:"multiTopic.enabled: true"})," 的环境会继续保持开启，不受默认值变化影响。"]}),`
`,(0,r.jsxs)(e.p,{children:["开启后，bot 会拿到编排技能（",(0,r.jsx)(e.code,{children:"botmux-orchestrate"}),"）并可以新开子项目话题。关掉以后："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["bot 不再拿到编排技能（",(0,r.jsx)(e.code,{children:"botmux-orchestrate"}),"），也就不会主动开子话题；"]}),`
`,(0,r.jsx)(e.li,{children:"新开子项目话题会被拒绝；"}),`
`,(0,r.jsxs)(e.li,{children:["往",(0,r.jsx)(e.strong,{children:"已有"}),"话题追加内容仍然可用，普通的 bot 接力不受影响。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["部署环境也可以设 ",(0,r.jsx)(e.code,{children:"BOTMUX_MULTI_TOPIC_ENABLED=true"})," 强制开启、",(0,r.jsx)(e.code,{children:"=false"})," 强制关闭，环境变量优先于 Dashboard 设置。"]}),`
`,(0,r.jsxs)(e.h2,{id:"进阶命令参考",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进阶命令参考",children:"#"}),"进阶：命令参考"]}),`
`,(0,r.jsx)(e.p,{children:"这些命令主要由 bot 自己调用，一般不用你手动敲。想了解或排查时可以参考："}),`













































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"命令"}),(0,r.jsx)(e.th,{children:"作用"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:'botmux dispatch --title "<标题>" --bot-app <应用ID[:角色]> --brief-file <文件>'})}),(0,r.jsxs)(e.td,{children:["新开一条子项目话题，把 bot 派进去；",(0,r.jsx)(e.code,{children:"--bot-app"})," 可重复写多个"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"botmux dispatch ... --repo <目录>"})}),(0,r.jsxs)(e.td,{children:["新话题单 ",(0,r.jsx)(e.code,{children:"--bot-app"})," 由目标 daemon 校验并锁定绝对目录，可同时指定 ",(0,r.jsx)(e.code,{children:"--model"}),"。经典 ",(0,r.jsx)(e.code,{children:"--bot"})," 使用话题内的 ",(0,r.jsx)(e.code,{children:"/repo"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"botmux dispatch ... --repo <目录> --standby"})}),(0,r.jsx)(e.td,{children:"只把 bot 拉起来、定好目录待命，不派具体任务"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:'botmux dispatch --into <话题根消息ID> --bot-app <应用ID> --brief "<内容>"'})}),(0,r.jsx)(e.td,{children:"往已有子话题追加一条（追问、补任务、激活待命的 bot）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"botmux dispatch ... --kind review"})}),(0,r.jsx)(e.td,{children:"在任务树里把这个子话题标成「审查」（默认是任务）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"botmux dispatch ... --task-id <需求ID> --task-url <https 链接>"})}),(0,r.jsx)(e.td,{children:"把需求 ID / 链接显示在任务树卡片头部"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"botmux dispatch ... --model <模型> --reasoning-effort <强度>"})}),(0,r.jsxs)(e.td,{children:["为单个 ",(0,r.jsx)(e.code,{children:"--bot-app"})," 的新话题指定模型和推理强度。双方 daemon 需支持三阶段直连；目标 CLI 需支持所选规格"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"botmux dispatch tree [--root <派发根消息ID>] [--json]"})}),(0,r.jsxs)(e.td,{children:["手动刷新任务树卡片，并打印文字版；",(0,r.jsx)(e.code,{children:"--json"})," 输出结构化任务树（节点、状态汇总、需求）；",(0,r.jsx)(e.code,{children:"--root"})," 只看一个子任务，文字版与 ",(0,r.jsx)(e.code,{children:"--json"})," 都适用——卡片开关关闭时文字版也只读过滤并在末尾附开启提示，派发根不存在时非 0 退出；不带 ",(0,r.jsx)(e.code,{children:"--root"})," 的纯文字命令在功能没开时只提示开关位置，",(0,r.jsx)(e.code,{children:"--json"})," 任何时候都可只读查看任务树"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:'botmux report --status <状态> "<进展>"'})}),(0,r.jsxs)(e.td,{children:["子 bot 把进展发回主 bot；状态可选 ",(0,r.jsx)(e.code,{children:"pending"})," ",(0,r.jsx)(e.code,{children:"in_progress"})," ",(0,r.jsx)(e.code,{children:"blocked"})," ",(0,r.jsx)(e.code,{children:"completed"})," ",(0,r.jsx)(e.code,{children:"failed"})]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["直连派单的根消息同时是首轮 kickoff。Worker 启动后，CLI 用目标 Bot 查询一次话题 ID。普通群中根消息尚无话题回复时，回执可以返回 ",(0,r.jsx)(e.code,{children:"success: true"})," 和 ",(0,r.jsx)(e.code,{children:"threadId: null"}),"。无 ",(0,r.jsx)(e.code,{children:"--repo"})," 的模型派单支持默认的 relay 投递及任务树参数；带 ",(0,r.jsx)(e.code,{children:"--repo"})," 时使用默认任务树设置。完整参数用 ",(0,r.jsx)(e.code,{children:"botmux dispatch --help"})," 查看。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"botmux dispatch tree --json"})," 向 ",(0,r.jsx)(e.code,{children:"stdout"})," 输出脚本可直接消费的结构化任务树："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "success"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sess_..."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "title"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "编排会话标题"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "requirement"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"id"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "REQ-1"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "url"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://..."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summary"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"total"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "running"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "waiting"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "done"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "failed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "dispatched"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "closed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "nodes"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"dispatchRoot"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_..."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "title"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "子任务"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "kind"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "task"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "running"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "otherMachine"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "lastLine"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "已接单"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "updatedAt"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-11-03T01:00:00.000Z"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "targetChatId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_..."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "threadId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "omt_..."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "card"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "posted"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "messageId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"summary"})," 始终包含全部状态计数（没有的为 0）；",(0,r.jsx)(e.code,{children:"--root <om_...>"})," 只保留一个子任务并重算 ",(0,r.jsx)(e.code,{children:"summary"}),"。",(0,r.jsx)(e.code,{children:"requirement"})," 为可选字段；",(0,r.jsx)(e.code,{children:"nodes[]"})," 每项中的 ",(0,r.jsx)(e.code,{children:"lastLine"}),"、",(0,r.jsx)(e.code,{children:"updatedAt"}),"、",(0,r.jsx)(e.code,{children:"targetChatId"}),"、",(0,r.jsx)(e.code,{children:"threadId"})," 为可选字段。JSON 视图只读取任务树数据，不包含宿主机配置或凭据；任务树卡片开关关闭时也能读取，此时 ",(0,r.jsx)(e.code,{children:"card.enabled"})," 为 ",(0,r.jsx)(e.code,{children:"false"}),"，若 daemon 返回提示则附带 ",(0,r.jsx)(e.code,{children:"card.hint"}),"，且不会发卡片或写卡片记录。"]}),`
`,(0,r.jsxs)(e.p,{children:["连接旧版 daemon（忽略 ",(0,r.jsx)(e.code,{children:"includeTree"}),"、未返回 ",(0,r.jsx)(e.code,{children:"tree"}),"）时，",(0,r.jsx)(e.code,{children:"--json"})," 向 ",(0,r.jsx)(e.code,{children:"stdout"})," 输出降级结果而不会伪造节点（传 ",(0,r.jsx)(e.code,{children:"--root"})," 时则以 ",(0,r.jsx)(e.code,{children:'errorCode: "tree_unavailable"'})," 非 0 退出）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "success"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sess_..."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "enabled"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "text"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "..."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "nodes"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" []"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "nodeCount"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "partial"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "reason"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tree_unavailable"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["降级结果中 ",(0,r.jsx)(e.code,{children:"hint"})," 与 ",(0,r.jsx)(e.code,{children:"text"})," 仅在 daemon 返回时出现，",(0,r.jsx)(e.code,{children:"nodes"})," 保持数组类型（",(0,r.jsx)(e.code,{children:"[]"}),"），daemon 上报的节点数放在 ",(0,r.jsx)(e.code,{children:"nodeCount"}),"。失败时向 ",(0,r.jsx)(e.code,{children:"stderr"})," 输出 ",(0,r.jsx)(e.code,{children:'{ "success": false, "errorCode": "...", "detail": "..." }'}),"（",(0,r.jsx)(e.code,{children:"stdout"})," 为空）并以非 0 退出。"]}),`
`,(0,r.jsxs)(e.h2,{id:"进阶派活时用谁的身份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进阶派活时用谁的身份",children:"#"}),"进阶：派活时用谁的身份"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 bot 开了按人授权（",(0,r.jsx)(e.code,{children:"triggerUserAuth"}),"，即 lark-cli 等工具按「本轮发消息的人」的个人授权执行），主 bot 用 ",(0,r.jsx)(e.code,{children:"--bot-app"})," 派活时，会把",(0,r.jsx)(e.strong,{children:"当前这一轮发起人"}),"的身份一并交给子 bot。几条规则："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"子 bot 那边仍会自己核对：这个人在它的应用下是否对得上、是否在群里、是否授权过对应工具。"}),`
`,(0,r.jsxs)(e.li,{children:["只有真人发起的当前这一轮才能带身份。如果这一轮已经结束，需要带身份的派活会直接被拒绝（错误码 ",(0,r.jsx)(e.code,{children:"dispatch_turn_unproven"}),"），不会悄悄当成「没身份」派出去。"]}),`
`,(0,r.jsx)(e.li,{children:"不会用会话 Owner 或之前发过消息的人顶替当前发起人。普通的 bot 消息也不会因此获得真人权限。"}),`
`,(0,r.jsxs)(e.li,{children:["想让子 bot 帮人建定时任务，需要额外加 ",(0,r.jsx)(e.code,{children:"--delegate schedule:create"}),"，并且宿主策略允许，详见 ",(0,r.jsx)(e.a,{href:"/schedule.html",children:"定时任务"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsxs)(e.p,{children:["相关：",(0,r.jsx)(e.a,{href:"/multi-bot.html",children:"多机器人协作"})," 是它的基础；用 ",(0,r.jsx)(e.a,{href:"/roles.html",children:"角色与团队"})," 给 bot 设角色（谁写、谁 review）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"多个-bot-在同一工作话题协作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个-bot-在同一工作话题协作",children:"#"}),"多个 Bot 在同一工作话题协作"]}),`
`,(0,r.jsxs)(e.p,{children:["使用 ",(0,r.jsx)(e.code,{children:"--bot-app"})," 核验回报时，主控和目标 daemon 须属于同一套 Botmux 部署（fleet），并能读写同一个 Botmux 数据目录（",(0,r.jsx)(e.code,{children:"SESSION_DATA_DIR"}),"）。目标 daemon 核验回报者的当前轮次并将结果写入该目录；主控 daemon 从中读取结果，发布正文并刷新任务树卡。"]}),`
`,(0,r.jsx)(e.p,{children:"在飞书群的主控会话运行以下命令。每个 App 单独接单；群顶层只有一个工作话题根，开启任务树卡片时还会出现一张按目标分行的汇总卡。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dispatch"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --shared-thread"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" review-42"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "评审 #42"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --bot-app"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_a:正确性"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot-app"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_b:兼容性"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --brief-file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./brief.md"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["同一来源会话重跑相同命令，可恢复未完成的派发并读取各行回执；同一键修改简报、目标、角色或目录会报冲突。等待接单超时后重试会核实原 kickoff。目标须在线且支持共享协议。要为稳定 App 指定工作目录，可加 ",(0,r.jsx)(e.code,{children:"--repo /absolute/path"}),"；沿用目标 Bot 的目录和来源授权。单独使用 ",(0,r.jsx)(e.code,{children:"--bot ou_xxx"})," 的兼容批次只提供投递回执。"]}),`
`,(0,r.jsx)(e.p,{children:"目标 Bot 在收到任务的回合按简报中的 run 和 row 回报。每次新进展取新报告 ID；重试同一次回报用原 ID 和原正文。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" report"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --shared-run"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" RUN_ID"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --shared-row"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cli_a"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --report-id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" final-1"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --status"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" completed"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --content-file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./result.md"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["状态支持 ",(0,r.jsx)(e.code,{children:"in_progress"}),"、",(0,r.jsx)(e.code,{children:"blocked"}),"、",(0,r.jsx)(e.code,{children:"completed"})," 和 ",(0,r.jsx)(e.code,{children:"failed"}),"。目标 daemon 保存结果后，主控 daemon 在工作话题发布正文；回执的 ",(0,r.jsx)(e.code,{children:"pending"})," 表示正文尚待发布。已完成或失败的行保留终态。任务树开关关闭时返回 ",(0,r.jsx)(e.code,{children:'card: "disabled"'}),"。默认只公开回报；创建时加 ",(0,r.jsx)(e.code,{children:"--result-delivery publish-and-relay"})," 可同时唤醒原主控会话。回执分别记录正文与主控投递结果。旧版单任务的 ",(0,r.jsx)(e.code,{children:"report --dispatch-root"})," 继续使用原协议。"]}),`
`,(0,r.jsxs)(e.h4,{id:"测试群验收",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试群验收",children:"#"}),"测试群验收"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["开启任务树卡片，使用上面的双 App 示例，换一个新的请求键，并加上 ",(0,r.jsx)(e.code,{children:"--result-delivery publish-and-relay"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["让 A 在接单回合报告 ",(0,r.jsx)(e.code,{children:"completed"}),"，B 在自己的接单回合报告 ",(0,r.jsx)(e.code,{children:"blocked"}),"。检查群里有一个工作话题和一张顶层卡，卡上分两行显示 A、B 各自的状态，两份报告正文都出现在同一个工作话题中。"]}),`
`,(0,r.jsx)(e.li,{children:"打开原主控会话，确认两份报告均作为新输入送达。话题内出现正文可验证公开发布，原主控收到新输入可验证回注。"}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["zh%2Fmulti-topic.md"]={toc:[{id:"什么时候用它",text:"什么时候用它",depth:2},{id:"怎么用",text:"怎么用",depth:2},{id:"开始前准备",text:"开始前准备",depth:2},{id:"协作过程中",text:"协作过程中",depth:2},{id:"任务树卡片可选默认关闭",text:"任务树卡片（可选，默认关闭）",depth:2},{id:"开启与关闭多话题协作",text:"开启与关闭多话题协作",depth:2},{id:"进阶命令参考",text:"进阶：命令参考",depth:2},{id:"进阶派活时用谁的身份",text:"进阶：派活时用谁的身份",depth:2},{id:"多个-bot-在同一工作话题协作",text:"多个 Bot 在同一工作话题协作",depth:3},{id:"测试群验收",text:"测试群验收",depth:4}],title:"多话题协作模式",headingTitle:"多话题协作模式",frontmatter:{}},n.d(e,{},{default:o})}}]);