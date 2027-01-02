"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["9rx"],{QA(e,d,s){s.N(d);var r=s.r("A"),c=s.r("R");function n(e){let d={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(d.h1,{id:"斜杠命令",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#斜杠命令",children:"#"}),"斜杠命令"]}),`
`,(0,r.jsxs)(d.p,{children:["在话题里直接发这些命令即可，由 daemon 拦截处理。只有",(0,r.jsx)(d.a,{href:"#-%E9%80%8F%E4%BC%A0%E7%BB%99%E5%BA%95%E5%B1%82-cli",children:"透传章节"}),"里白名单内的命令会",(0,r.jsx)(d.strong,{children:"原样透传"}),"给底层 CLI；其余 daemon 不认识的 ",(0,r.jsx)(d.code,{children:"/xxx"})," 会被当作普通对话文本按普通消息转发。随时发 ",(0,r.jsx)(d.code,{children:"/help"})," 查看完整清单。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-会话管理",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-会话管理",children:"#"}),"📌 会话管理"]}),`

























































































































































































































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/repo"})}),(0,r.jsx)(d.td,{children:"仓库待选时用默认 workingDir 启动；会话进行中则弹项目选择卡片"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/repo <N>"})}),(0,r.jsx)(d.td,{children:"切换到上次扫描的第 N 个项目"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/repo <路径|项目名>"})}),(0,r.jsx)(d.td,{children:"直接指定路径或 workingDir 下的一级项目名"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/repo wt <编号|项目名|路径> [分支]"})}),(0,r.jsx)(d.td,{children:"基于远端默认分支新建 worktree 并在里面打开会话；不写分支时自动按语义命名"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/cd <路径>"})}),(0,r.jsx)(d.td,{children:"切换工作目录并重启 CLI 进程"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/status"})}),(0,r.jsx)(d.td,{children:"查看会话信息（运行时间、终端地址等）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/models"})}),(0,r.jsx)(d.td,{children:"顶层消息直接选择机器人的默认模型及思考强度，新会话生效（仅管理员）；强度选项随模型变化，可恢复 CLI 默认。模型/强度不兼容时保留旧设置并提示先恢复默认强度。已有话题内选择模型会显式固定到本话题（来源 card），切换时需空闲；没有高优先级覆盖时透传后重启 CLI；有覆盖时只保存并显示实际启动选择，不承诺重启必应用 pin。通过 existingAppServer 共享的 Codex 话题例外。卡片只列出当前线程服务商提供的可见模型。选择后直接更新空闲线程，桌面端和飞书后续轮次共用该设置，不固定话题模型，也不重启 CLI。读取失败时不展示内置候选，更新结果未确认时请先在 Codex 中核对。其他接管会话、远端后端及正在迁移或重启的会话拒绝应用。 本地托管 TraeX 话题还可保存当前模型的会话思考强度；选择后点击“应用并重载会话”，空闲时恢复原生会话上下文，不改机器人或 CLI 默认配置。重载会停止该会话的后台终端任务。 模型下拉框为每个候选标注负载：本地原生 TRAE CLI 使用模型目录返回的百分比，支持超过 100%；没有数据、读取失败或其它 CLI 显示“负载未知”。负载只反映读取时的快照，重新打开 /models 刷新；数值不参与模型切换或思考强度的校验。"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/modelpin <model> [effort]"})," / ",(0,r.jsx)(d.code,{children:"/modelpin --follow-bot"})]}),(0,r.jsxs)(d.td,{children:["显式固定当前话题的模型与可选推理强度，或解除固定。仅有命令操作权限的人可修改；不创建会话。固定参与恢复、重启及 Codex ",(0,r.jsx)(d.code,{children:"/clear"})," 的启动配置；dispatch/trigger 覆盖仍有更高优先级，界面显示被覆盖及实际启动模型/强度。空闲时设置会重启 CLI 应用；忙碌时保存为下次启动设置。解除后恢复原有的群默认快照 → bot 默认模型解析顺序。同模型省略 effort 保留原 pin effort，换模型不复制旧 pin effort；匹配模型的后续会话强度修改会同步更新 pin。无 pin 解除无副作用。Dashboard 可单清或按 bot 原子批清（含关闭会话），忙碌时列出阻塞会话及原因，整批不提交，可稍后重试。"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/tag [status|resend|clear]"})}),(0,r.jsxs)(d.td,{children:["查询当前会话的只读归属标签；",(0,r.jsx)(d.code,{children:"resend"})," 用已保存的选项快照重发新卡并轮换 nonce，用于 14 天编辑窗口后或原卡撤回后；",(0,r.jsx)(d.code,{children:"clear"})," 清空当前标签。仅作用于已有会话，不创建会话。"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/lane status"})}),(0,r.jsxs)(d.td,{children:["查看本人的独立 principal lane，包括分支、worktree、脏状态和未推送提交数（打开 ",(0,r.jsx)(d.a,{href:"/global-settings.html#xpi",children:"XPI 实验开关"}),"后可用）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/lane close"})}),(0,r.jsx)(d.td,{children:"安全关闭本人的独立 principal lane：有运行中/排队任务或未提交文件时拒绝，回收前先推送未发布提交，且不会自动合并或删除分支"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/retry"})}),(0,r.jsx)(d.td,{children:"重试最近一个失败或被中断的 turn（10s 冷却）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/rewind [n|n confirm]"})}),(0,r.jsxs)(d.td,{children:["回退会话上下文：不带参数列出最近检查点；",(0,r.jsx)(d.code,{children:"n"})," 预览、",(0,r.jsx)(d.code,{children:"n confirm"})," 回退到第 n 轮之前。仅 Claude Code，执行前自动备份 transcript，下条消息冷启动续上下文"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/idlecompact [on|off|分钟]"})}),(0,r.jsxs)(d.td,{children:["本会话闲置自动压缩：开启后 CLI 闲置 N 分钟（默认 55，可设 1–59）自动发送 ",(0,r.jsx)(d.code,{children:"/compact"}),"，趁 1 小时提示缓存未过期压缩上下文；上下文低于 100k tokens 时跳过。后台任务（如 CI 守望脚本）在跑时照样压缩，任务继续运行、回报照常送达；有提问还没人回答、或在等人完成授权时不压缩，等完后重新计时；Claude Code 会话的缓存按最后一次实际请求计时（后台任务唤醒、定时任务也算），错过时机后若有新请求重新读热缓存，会在那时补压。不带参数查看状态，等价于流式卡片「⏲️ 闲置自动压缩」按钮。支持 Claude Code、tmux/hc 后端且未开 RPC 输入的 Codex，以及 Qoder CLI（remote-runner、adopted 等会话除外）。Bot 或全局可设成默认开启、调整通知，见 ",(0,r.jsx)(d.a,{href:"/global-settings.html#idle-auto-compact",children:(0,r.jsx)(d.code,{children:"idleAutoCompact"})})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/queue <消息>"})}),(0,r.jsx)(d.td,{children:"Codex App 活会话：将文字消息作为独立一轮排队，等当前任务结束后执行；空闲时直接开始。支持多行纯文本，暂不支持富文本和附件；需对话权限（canTalk：管理员与被授权在该会话对话的成员均可使用，grant 命令限制等显式约束仍生效）。无会话、尚未就绪或其它 CLI 会明确拒绝。开启 trigger-user 按人凭证时会在接纳前刷新本轮身份；但后续消息可覆盖单槽凭证，等待轮的 bytedcli/lark-cli 仍可能被 turn-mismatch 拒绝，需要重试。"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/stop"})}),(0,r.jsx)(d.td,{children:"中断当前 turn，保留会话；等价于流式卡片里的「停止」按钮"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/restart"})}),(0,r.jsx)(d.td,{children:"重启 CLI 进程（保留 session 上下文）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/close"})}),(0,r.jsx)(d.td,{children:"关闭会话并发送可恢复卡片（含 CLI 自身 resume 命令）。关闭后再发消息会开新会话"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/resume [会话id]"})}),(0,r.jsxs)(d.td,{children:["本话题/本群",(0,r.jsx)(d.strong,{children:"没有会话"}),"时恢复已关闭的会话：不带参数恢复这里最近关闭的一个；带别处的会话 id 时像 ",(0,r.jsx)(d.code,{children:"/fork"})," 一样复制到这里继续（继承完整上下文，原会话不动；仅支持可 fork 的 CLI；Codex / TraeX 的已关闭会话无法确认启动形态，需到原处恢复）。",(0,r.jsx)(d.strong,{children:"有会话时"}),"原样交给 CLI 自带的 ",(0,r.jsx)(d.code,{children:"/resume"}),"。有对话权限即可使用；跨位置复制凭会话 id（只在原聊天可见、不可猜），信任级别同 ",(0,r.jsx)(d.code,{children:"/fork"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/dismiss"})}),(0,r.jsxs)(d.td,{children:["卡片确认后关闭群内本机 Bot 的全部会话，再解散整个群。专属会话群：只能在顶层发，仅建群者本人且具备操作权限；普通群和话题群：需要操作权限，并且 Bot 是群主、是群里唯一的 Bot，否则直接回复没有权限、不关任何会话。代码与 worktree 保留；私聊、adopt 会话不支持。只想关闭会话、保留群聊请用 ",(0,r.jsx)(d.code,{children:"/close"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/cleanup-wt <ID>"})}),(0,r.jsx)(d.td,{children:"worktree 最终删除失败后重试已持久化的清理任务；删除前会重新校验权限、活动会话、worktree 身份和安全状态"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/fork <任务>"})}),(0,r.jsxs)(d.td,{children:["继承当前会话上下文，在同一聊天中创建独立话题。原会话忙时排队，空闲后自动执行。BotMux 重启后需重发排队中的指令。适用于私聊、话题群及普通群的会话话题。Antigravity 专属群可在顶层发送，排队提示、执行卡片和结果都发在以指令消息为根的话题中。",(0,r.jsx)(d.a,{href:"#fork-session",children:"支持范围与示例"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/btw <问题>"}),"（Codex App）"]}),(0,r.jsx)(d.td,{children:"在已启动的本机 Codex App 会话中复用上下文提一个简短的纯文本旁问。有当前聊天的对话权限即可使用，遵循该聊天的命令限制、内容规则和消息额度。旁问在临时分支作答，主任务可以继续，回答发在旁问消息下。升级 Botmux 后，仍连接旧 runner 的话题需要重启该会话才能使用。"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/btw <问题>"}),"（Antigravity）"]}),(0,r.jsx)(d.td,{children:"在本机交互会话中发起旁问，复用当前会话上下文，在指令消息下的话题回复。主任务可继续执行，旁问和回答留在独立转录中。"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/forklist"})}),(0,r.jsx)(d.td,{children:"重发当前会话的分身任务面板，显示运行/结束状态和子话题链接"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/rename <标题>"})}),(0,r.jsxs)(d.td,{children:["重命名当前 Botmux 会话，并同步运行中的 Codex/Claude 原生会话名；开启 ",(0,r.jsx)(d.code,{children:"bareRenamePassthrough"})," 后，Claude Code 会话不带标题时由 Claude 自动起名"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/fork --create <新群名>"})}),(0,r.jsxs)(d.td,{children:["在源会话内发起，把当前上下文复制到新建群，源会话可以继续使用。",(0,r.jsx)(d.a,{href:"#fork-session",children:"支持范围与示例"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/card"})}),(0,r.jsxs)(d.td,{children:["手动召唤当前会话的流式卡片（关流式时也能召唤并恢复实时刷新；私密卡片模式下改发仅授权人可见的静态快照）。",(0,r.jsx)(d.code,{children:"/card off"}),"、",(0,r.jsx)(d.code,{children:"/card on"})," 控制本群是否出流式卡；",(0,r.jsx)(d.code,{children:"/card pin off"}),"、",(0,r.jsx)(d.code,{children:"/card pin on"}),"、",(0,r.jsx)(d.code,{children:"/card pin status"})," 控制当前群的流式卡片置顶开关。仅 ",(0,r.jsx)(d.code,{children:"allowedUsers"})," 可执行（开关影响全群，飞书没有按人视图）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/cot"})}),(0,r.jsxs)(d.td,{children:["CoT 开关：",(0,r.jsx)(d.code,{children:"/cot off"})," 关闭本群的思考与工具过程，",(0,r.jsx)(d.code,{children:"/cot on"})," 恢复，",(0,r.jsx)(d.code,{children:"/cot show"})," 在开关关闭时临时展示一次当前回合，",(0,r.jsx)(d.code,{children:"/cot status"})," 查看状态（bot 级总开关 ",(0,r.jsx)(d.code,{children:"cotEnabled"})," 默认 on；支持 claude-code / codex / traex）。仅 ",(0,r.jsx)(d.code,{children:"allowedUsers"})," 可执行"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/mention-mode [always|topic|never|ambient|status]"})}),(0,r.jsxs)(d.td,{children:["群聊的 @ 策略：什么时候可以不 @ 也回应。查询需对话权、修改需操作权；",(0,r.jsx)(d.strong,{children:"普通群和话题群可设"}),"（私聊/会话群会被拒绝）。四模式语义与各条免 @ 例外见 ",(0,r.jsx)(d.a,{href:"/mention-mode.html",children:"@ 策略"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/assistant [status|claim|owner @某人]"})}),(0,r.jsxs)(d.td,{children:["个人助理模式（bot 配置 ",(0,r.jsx)(d.code,{children:"assistantMode"}),"）下群的归属：不带参数查看本群的助理主人；",(0,r.jsx)(d.code,{children:"claim"})," 认领一个还没有主人（或主人已退群）的群；",(0,r.jsx)(d.code,{children:"owner @某人"})," 由 bot 管理员指定主人。私聊不需要认领。详见 ",(0,r.jsx)(d.a,{href:"/assistant-mode.html",children:"个人助理模式"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/term"})}),(0,r.jsx)(d.td,{children:"获取当前会话的「可操作终端」（带写权限）链接，私密发给 owner（群内仅你可见，话题/单聊回退私信，不在群里暴露）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/quote"})}),(0,r.jsx)(d.td,{children:"弹出本群话题选择卡，选一个就把那个话题的聊天记录读进当前会话。补的是飞书本身的缺口——飞书的「引用」只能引单条消息，没有「引用整个话题」的入口。读完只回一句确认（多少条、时间跨度、主题），等你下一条指令"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/quote <指令>"})}),(0,r.jsx)(d.td,{children:"同上，但选完话题直接执行你的指令，省一个来回。话题内容仍然会被明确标注为「资料而不是指令」注入"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/sessions"})}),(0,r.jsx)(d.td,{children:"列出当前机器人在本群的活跃话题会话，可直接回到原话题（旧会话安全降级为定位通知）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/dashboard [模块]"})}),(0,r.jsxs)(d.td,{children:["在飞书里打开 Dashboard 控制卡片。模块：",(0,r.jsx)(d.code,{children:"overview"}),"（跨 bot 总览，默认）、",(0,r.jsx)(d.code,{children:"sessions"}),"（会话）、",(0,r.jsx)(d.code,{children:"groups"}),"（群组）、",(0,r.jsx)(d.code,{children:"schedules"}),"（定时任务）、",(0,r.jsx)(d.code,{children:"settings"}),"（全局设置）、",(0,r.jsx)(d.code,{children:"link"}),"（管理首页链接，同 ",(0,r.jsx)(d.code,{children:"/dash"}),"）、",(0,r.jsx)(d.code,{children:"help"}),"。除 ",(0,r.jsx)(d.code,{children:"link"})," 外，卡片都私信给你，话题里只回一句确认。仅 ",(0,r.jsx)(d.code,{children:"allowedUsers"})," 可用。网页端的多会话视图见",(0,r.jsx)(d.a,{href:"/workbench.html",children:"驾驶舱"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/dash"})}),(0,r.jsxs)(d.td,{children:["等价于 ",(0,r.jsx)(d.code,{children:"/dashboard link"}),"：私密返回当前 Dashboard 管理首页完整链接（本机直连时形如 ",(0,r.jsx)(d.code,{children:"http://<主机>:<端口>/?t=<token>#/"}),"；开启远程访问或配置反代时改用对应地址；普通群仅你可见的临时卡，话题群/话题回复/单聊走私聊；仅 allowedUsers；",(0,r.jsx)(d.code,{children:"/dash"})," 与 ",(0,r.jsx)(d.code,{children:"/dashboard link"})," 在群里免 @ 也能用；不创建会话或 worktree；token 轮换后重发即得新链接）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/dashboard trae-login [status|cancel]"})}),(0,r.jsxs)(d.td,{children:["管理员通过私聊完成 Linux 宿主的原生 TRAE CLI 企业登录（需 flock/setpriv）；授权后仅在本机器人私聊发送 ",(0,r.jsx)(d.code,{children:"/dashboard trae-login complete <请求ID> <完整回调URL>"}),"，再用 status 核验。无需模型或活跃会话，10 分钟超时；不先退出已有账号。远程、wrapper、Forge、沙箱和设备隔离环境不支持。共享 TRAE_HOME 的会话使用同一登录账号。"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@机器人 /project enable|status|roles|disable"})}),(0,r.jsx)(d.td,{children:"在当前普通群启用、查看、配置 Agent 角色或退出项目群模式（仅 owner/allowedUsers；不占用会话槽位）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@机器人 /context-sharing on|on-demand|strict|off|status"})}),(0,r.jsx)(d.td,{children:"开启、切换查阅权限、关闭或查看本群漏读提示与历史查阅（默认关闭；仅 owner/allowedUsers；不启动额外模型回合）。开启（on/strict）时状态显示在回复页脚和实时状态卡，off 时不显示"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/insight"})}),(0,r.jsx)(d.td,{children:"owner 专用：在当前会话即时回一张「本会话洞察摘要」卡片（聚合指标 + 规则建议；动作 span 明细 / 逐轮对账 / 对话回放在 Dashboard「洞察」页看）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/vc prepare <会议链接或会议号> [--qa auto|off]"})}),(0,r.jsxs)(d.td,{children:["将当前普通群设为会议准备群，开会后复用同一 Agent 会话；",(0,r.jsx)(d.code,{children:"--qa"})," 控制会中自动问答（默认 ",(0,r.jsx)(d.code,{children:"auto"}),"）。需在普通群的群聊会话里发，话题会话不支持。",(0,r.jsx)(d.code,{children:"/vc"})," 各子命令仅 bot owner 可用"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/vc status [会议号]"})}),(0,r.jsx)(d.td,{children:"查看会议准备记录；带会议号只看这一场"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/vc off [会议号|all]"})}),(0,r.jsxs)(d.td,{children:["解除绑定：不带参数解除当前群，带会议号解除这一场，",(0,r.jsx)(d.code,{children:"all"})," 解除全部"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/introduce"})}),(0,r.jsxs)(d.td,{children:["让本群机器人互相登记 ",(0,r.jsx)(d.code,{children:"open_id"}),"，用于协作时精确 @ 对方"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@机器人 /summary"})}),(0,r.jsxs)(d.td,{children:["读取当前话题（或普通群配置范围内）的历史消息并生成总结（默认最近 50 条 / 24 小时）。若该 bot 开启了 ",(0,r.jsx)(d.code,{children:"summaryMemory"}),"，总结会追加写入配置的记忆文件（",(0,r.jsx)(d.code,{children:"summaryMemoryPath"}),"，默认 ",(0,r.jsx)(d.code,{children:"summary.md"}),"），且 ",(0,r.jsx)(d.code,{children:"/summary"})," 后跟随的文字会作为「只总结从这条起」的硬边界；未开启记忆时，后随文字仅作为本次总结的侧重提示"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"[标题] /t [/repo <仓库> | /repo wt <仓库> [分支]] [/model <模型>] [/effort <档位>] [<首轮任务>]"}),"（别名 ",(0,r.jsx)(d.code,{children:"/topic"}),"）"]}),(0,r.jsxs)(d.td,{children:["普通群内强制新开话题，一条消息把标题、仓库（或在仓库上新建 worktree）、模型、推理强度、首轮任务一次交代完。换行等价于空格；标题写在 ",(0,r.jsx)(d.code,{children:"/t"})," ",(0,r.jsx)(d.strong,{children:"之前"}),"（飞书话题列表显示的是原消息，机器人改不了）；带空格的路径用双引号；任一项写错整条不生效并回一句用法错误。裸 ",(0,r.jsx)(d.code,{children:"/t"})," 进入话题设置"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/th [<首轮任务>]"}),"、",(0,r.jsx)(d.code,{children:"/tw [<首轮任务>]"}),"（等价 ",(0,r.jsx)(d.code,{children:"/t here …"})," / ",(0,r.jsx)(d.code,{children:"/t worktree …"}),"）"]}),(0,r.jsxs)(d.td,{children:["生命周期变体：",(0,r.jsx)(d.code,{children:"/th"})," 在",(0,r.jsx)(d.strong,{children:"当前群会话的工作目录"}),"里开新话题；",(0,r.jsx)(d.code,{children:"/tw"})," 先从该目录建一个按话题确定性命名、可被多 bot 共享的 worktree 再开话题。可与标题、",(0,r.jsx)(d.code,{children:"/model"}),"、",(0,r.jsx)(d.code,{children:"/effort"})," 同用，但",(0,r.jsxs)(d.strong,{children:["不与 ",(0,r.jsx)(d.code,{children:"/repo"})," 同用"]}),"（一个说用当前目录、一个点名仓库，相斥即拒）。首轮任务也可以是技能或斜杠命令（",(0,r.jsx)(d.code,{children:"/th /goal …"}),"、",(0,r.jsx)(d.code,{children:"/th /status"})," 等），与 ",(0,r.jsx)(d.code,{children:"/t"})," 后跟命令同样处理，只是目录换成当前群会话目录；",(0,r.jsx)(d.code,{children:"/tw"})," 后不能直接跟 daemon 命令（",(0,r.jsx)(d.code,{children:"/status"})," ",(0,r.jsx)(d.code,{children:"/cd"})," ",(0,r.jsx)(d.code,{children:"/close"})," ",(0,r.jsx)(d.code,{children:"/help"})," 等，worktree 还没建好，会直接回提示）。写了标题或 ",(0,r.jsx)(d.code,{children:"/model"})," ",(0,r.jsx)(d.code,{children:"/effort"})," 时，后面的 ",(0,r.jsx)(d.code,{children:"/xxx"})," 仍按头部指令校验，与 ",(0,r.jsx)(d.code,{children:"/t"})," 相同"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/issue"})}),(0,r.jsxs)(d.td,{children:["打开 Issue Board 看板卡片，直接在卡片上领取 botmux 平台任务：选好仓库后自动建群、拉你进去、绑定平台任务并开工。需要本机已绑定平台，且发起人在该 bot 的 ",(0,r.jsx)(d.code,{children:"allowedUsers"})," 里；卡片只有发起人能操作"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/issue status"})}),(0,r.jsxs)(d.td,{children:["在任务群里发，查这个群绑着哪条平台任务、现在什么状态：平台状态 / 领取人 / 本机绑定 / 有没有回写还堵在发件箱里。只读，同样限该 bot 的 ",(0,r.jsx)(d.code,{children:"allowedUsers"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/issue done"})}),(0,r.jsxs)(d.td,{children:["在任务群里发，",(0,r.jsx)(d.strong,{children:"验收通过"}),"，把任务推到平台终态。agent 交付只能到「待验收」，标完成是人的决策。完成后 claim 被平台清掉，这条领取不能再释放。同样限该 bot 的 ",(0,r.jsx)(d.code,{children:"allowedUsers"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/issue release"})}),(0,r.jsxs)(d.td,{children:["在领取任务时建出来的那个群里发，把任务退回平台「待领取」，别人可以重新领。群和会话",(0,r.jsx)(d.strong,{children:"不会自动解散"}),"，对话记录保留。同样限该 bot 的 ",(0,r.jsx)(d.code,{children:"allowedUsers"})]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/sessions"})," 卡片示意："]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.img,{src:"/img/sessions-command-card.png",alt:"当前群活跃话题会话卡片"})}),`
`,(0,r.jsxs)(d.p,{children:["裸 ",(0,r.jsx)(d.code,{children:"/t"})," 的选仓/固定目录分支见",(0,r.jsx)(d.a,{href:"/session-model.html",children:"会话与话题模型"}),"。"]}),`
`,(0,r.jsx)(d.p,{children:"指令头的几条指令："}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"/repo <路径|项目名>"})," —— 直接钉仓库，跳过选仓卡片。注意",(0,r.jsx)(d.strong,{children:"只吃一个 token"}),"：带空格的路径要写成 ",(0,r.jsx)(d.code,{children:'/repo "~/Code/my project"'}),"。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"/repo"}),"（不带参数）—— 直接在默认工作目录开会话，等同选仓卡片上的「直接开始」。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"/repo wt <路径|项目名> [分支]"})," —— 先在该仓库上新建一个 worktree（基于远端默认分支），再在里面开会话。分支可省略（按标题/首轮任务自动命名）；写了分支时",(0,r.jsx)(d.strong,{children:"只认与仓库同一行、长得像分支名的下一个词"}),"（",(0,r.jsx)(d.code,{children:"ci/temp_split"})," 这类），中文正文不会被误吃，但英文开头的正文请换行再写。分支名不合法、目标目录已存在都会在开话题前拒绝；git 侧创建失败则话题已建、会话停在待选仓状态。创建还在进行时重发会提示进行中；失败之后在话题内发 ",(0,r.jsx)(d.code,{children:"/repo <路径|项目名>"})," 或 ",(0,r.jsx)(d.code,{children:"/repo wt <仓库> [分支]"})," 即可，此前的消息已暂存。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"/model <模型>"})," —— 本次启动用哪个模型。只对启动参数里带得动模型的 CLI 有效，带不动的会被拒绝而不是静默忽略。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"/effort <档位>"})," —— 推理强度（",(0,r.jsx)(d.code,{children:"low"}),"/",(0,r.jsx)(d.code,{children:"medium"}),"/",(0,r.jsx)(d.code,{children:"high"}),"/",(0,r.jsx)(d.code,{children:"xhigh"}),"/",(0,r.jsx)(d.code,{children:"max"}),"/",(0,r.jsx)(d.code,{children:"ultra"}),"），按本次实际使用的模型校验。"]}),`
`]}),`
`,(0,r.jsx)(d.p,{children:"整条消息可以写成一行，也可以换行分开，结果一样："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(d.code,{children:(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"botmux 日常运维 /t /repo botmux /model sonnet 看一下 daemon 日志里的重启记录"})})})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(d.code,{children:[(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"botmux 日常运维"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"/t"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"/repo botmux"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"/model sonnet"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"看一下 daemon 日志里的重启记录"})})]})})}),`
`,(0,r.jsxs)(d.p,{children:["不写首轮任务时（如 ",(0,r.jsx)(d.code,{children:"/t /repo botmux"}),"），CLI 会空跑起来等你的下一条消息，不会自说自话。"]}),`
`,(0,r.jsx)(d.p,{children:"几条边界："}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["指令头只在",(0,r.jsx)(d.strong,{children:"新话题的第一条消息"}),"里生效。进行中的话题里要换仓库/模型/推理档位，请分别单独发 ",(0,r.jsx)(d.code,{children:"/repo"}),"、",(0,r.jsx)(d.code,{children:"/model"}),"、",(0,r.jsx)(d.code,{children:"/effort"}),"；改标题用 ",(0,r.jsx)(d.code,{children:"/rename"}),"。"]}),`
`,(0,r.jsxs)(d.li,{children:["头部的 ",(0,r.jsx)(d.code,{children:"/repo wt"})," 不接受编号形式（编号只在选仓卡片上有意义）；会话内的 ",(0,r.jsx)(d.code,{children:"/repo wt <编号|项目名> [分支]"})," 仍可用。"]}),`
`,(0,r.jsxs)(d.li,{children:["会话中途单独发的 ",(0,r.jsx)(d.code,{children:"/repo"})," 仍然吃整行，与头部里的单 token 规则不同。"]}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:["Codex 容量不足自动续跑",(0,r.jsx)(d.strong,{children:"默认关闭"}),"。管理员可用 ",(0,r.jsx)(d.code,{children:"/botconfig set codexCapacityRecovery on"})," 开启，",(0,r.jsx)(d.code,{children:"/botconfig set codexCapacityRecovery off"})," 关闭。开启后，Botmux 管理的 Codex / Codex App 飞书会话遇到明确的模型容量错误（",(0,r.jsx)(d.code,{children:"server_overloaded"}),"）时，会在 15 秒、45 秒后各自动续跑一次。每次续跑会向原生会话追加一条恢复提示（每个任务最多两条），可能保留在模型上下文中，关闭开关不会删除已有历史。关闭时若存在待执行的恢复，会保存取消状态并只提示一次；重新开启或重启不会自动恢复这条旧任务。这不是只针对 modelhub 的识别，也不保证错误会在短时间内恢复。续跑沿用当前会话进度，不重发原始任务；新消息、",(0,r.jsx)(d.code,{children:"/stop"})," 或关闭会话会停止旧轮恢复。进程重启后，尚未执行的恢复与交接结果未知的恢复均停止并提示人工继续；已在执行的任务仍可正常交付成功结果，但晚到的容量失败不会再自动续跑，避免重放未能保存的取消操作。两次仍未恢复时显示失败卡，可稍后点击重试继续。普通 503、断流（由下方 ",(0,r.jsx)(d.code,{children:"codexTransientRecovery"})," 单独控制）、鉴权和限额错误不进入这条恢复链，外部 adopt、HTTP 和会议接收会话也不受影响。"]}),`
`,(0,r.jsxs)(d.p,{children:["Codex 网关暂态故障自动续跑同样",(0,r.jsx)(d.strong,{children:"默认关闭"}),"，与容量续跑相互独立：",(0,r.jsx)(d.code,{children:"/botconfig set codexTransientRecovery on"})," 开启，",(0,r.jsx)(d.code,{children:"off"})," 关闭，无需重启会话：开启从下一条用户消息起生效，关闭会让进行中的等待到期即停止并提示一次。开启后，Codex / Codex App 飞书会话遇到模型网关/上游 5xx（如 ",(0,r.jsx)(d.code,{children:"503 Service Unavailable"}),"）或连接中断时，会在 15、30、60、120、240 秒后依次自动续跑，最多 5 次；续跑期间不发失败卡，任一次成功就不再提示，5 次仍未恢复时只发一张失败卡。续跑方式、取消条件和重启语义与容量续跑相同；每个任务最多追加五条恢复提示。两个开关同时开启时，容量错误也按这条 5 次阶梯续跑。"]}),`
`,(0,r.jsxs)(d.p,{children:["自动监听收到的 bot 消息另有独立开关 ",(0,r.jsx)(d.code,{children:"codexListenerTransientRecovery"}),"，",(0,r.jsx)(d.strong,{children:"默认关闭"}),"，可用 ",(0,r.jsx)(d.code,{children:"/botconfig set codexListenerTransientRecovery on|off"})," 即时修改。它只给 Codex CLI 的这类监听轮次增加上述暂态故障续跑，包括原生失败终态只带 ",(0,r.jsx)(d.code,{children:"internal_server_error"}),"、没有 HTTP 状态的情况；续跑仍绑定原消息的应用、群、监听配置版本和发送 bot 身份，监听配置变化后不会续跑旧轮。普通输入、Codex App 和定时任务不因这个开关获得续跑；鉴权、请求无效、限流和额度错误仍直接失败。"]}),`
`,(0,r.jsxs)(d.h3,{id:"fork-session",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fork-session",children:"#"}),"在飞书里分叉当前会话"]}),`
`,(0,r.jsxs)(d.p,{children:["在源会话所在的话题里发送 ",(0,r.jsx)(d.code,{children:"/fork 根据刚才的讨论列出回归用例"}),"。新话题会继承已有上下文，并把“根据刚才的讨论列出回归用例”作为第一项任务。你可以在原话题继续原来的工作。若想在独立群里继续，可在源会话发送 ",(0,r.jsx)(d.code,{children:"/fork --create 回归验证"}),"，然后到新群发任务。"]}),`
`,(0,r.jsxs)(d.p,{children:["这两种形式支持 Claude 系（Claude Code、Seed、Relay）、Grok、终端模式的 Codex / TraeX、本机终端模式的 Antigravity，以及连接共享 App Server 的 Codex 会话。共享 App Server 源会话的分身由服务器基于源线程最后一个已结束轮次创建；如果该线程正在服务器上执行一轮（例如由 Codex Desktop 或其他客户端发起），",(0,r.jsx)(d.code,{children:"/fork"})," 会提示源会话忙、请等该轮结束后重发，本次不会加入排队。本机 Codex App 会话、Hybrid RPC 模式的 Codex / TraeX 和其他纯远端后端不支持分叉；通过 ",(0,r.jsx)(d.code,{children:"/adopt"})," 从外部 Codex App 导入的线程仍在分叉边界之外。"]}),`
`,(0,r.jsxs)(d.p,{children:["BotMux 从 ",(0,r.jsx)(d.strong,{children:"v3.57.0"})," 起支持 Antigravity 原生分叉。请选择本机 agy 终端模式。Antigravity 的 ACP 模式、远端后端和 ",(0,r.jsx)(d.code,{children:"scratch"})," 沙箱均不支持分叉。在 agy 终端内直接输入 ",(0,r.jsx)(d.code,{children:"/fork"})," 会复制当前会话，原生命令的可选参数是目标项目 ID。要给分身布置任务，请在飞书话题里发送 ",(0,r.jsx)(d.code,{children:"/fork <任务>"}),"。"]}),`
`,(0,r.jsxs)(d.h3,{id:"rename-cli",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rename-cli",children:"#"}),"改会话名、给新会话换 CLI（",(0,r.jsx)(d.code,{children:"/rename"}),"、",(0,r.jsx)(d.code,{children:"/cli"}),"）"]}),`
`,(0,r.jsxs)(d.p,{children:["两条命令都默认可用，需要操作权限（管理员 / ",(0,r.jsx)(d.code,{children:"allowedUsers"}),"，或用 ",(0,r.jsx)(d.code,{children:"canTalkDaemonCommands"})," 放开）。"]}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.code,{children:"/rename <标题>"})}),"：在已有会话里发，改 Botmux 会话名（Dashboard、",(0,r.jsx)(d.code,{children:"/sessions"})," 列表跟着变），运行中的 Codex / Claude Code 会同步改原生会话名。飞书群名、话题名不变。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsxs)(d.strong,{children:[(0,r.jsx)(d.code,{children:"/rename"}),"（不带标题）"]}),"：默认只回用法提示。在 Dashboard「Bot 配置 → Slash 命令」打开「不带标题的 /rename 交给 CLI 起名」（",(0,r.jsx)(d.code,{children:"bots.json"})," 的 ",(0,r.jsx)(d.code,{children:"bareRenamePassthrough"}),"，也可以 ",(0,r.jsx)(d.code,{children:"/botconfig set bareRenamePassthrough on"}),"）后，Claude Code 会话里（含接管的 adopt 会话）会把 ",(0,r.jsx)(d.code,{children:"/rename"})," 原样交给 Claude，由它根据对话自动起名。只改 Claude 自己的会话名，Botmux 会话标题不变。Claude Code 没在运行时会提示无法起名；其它 CLI 照旧回复用法。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:(0,r.jsx)(d.code,{children:"/cli <cliId>"})}),"：只给",(0,r.jsx)(d.strong,{children:"还没启动 CLI"})," 的会话选 CLI，例如在新话题里第一条就发 ",(0,r.jsx)(d.code,{children:"/cli codex"}),"，再发任务，这个会话就用 Codex 跑，Bot 的默认 CLI 不变。",(0,r.jsx)(d.code,{children:"cliId"})," 取值见",(0,r.jsx)(d.a,{href:"/adapters.html#%E6%94%AF%E6%8C%81%E7%9A%84-cli--agent",children:"支持的 CLI"}),"。也可以写程序名或简写，不区分大小写：",(0,r.jsx)(d.code,{children:"/cli cc"})," 或 ",(0,r.jsx)(d.code,{children:"/cli claude"})," 选 Claude Code，",(0,r.jsx)(d.code,{children:"/cli omp"})," 选 Oh My Pi，",(0,r.jsx)(d.code,{children:"/cli agy"})," 选 Antigravity；完整 ",(0,r.jsx)(d.code,{children:"cliId"})," 优先，所以 ",(0,r.jsx)(d.code,{children:"/cli codex"})," 选的是 Codex 而不是同样跑 ",(0,r.jsx)(d.code,{children:"codex"})," 的 Codex App。一个简写对应多个 CLI（如 ",(0,r.jsx)(d.code,{children:"trae"})," 同时是 TRAE CLI 的新旧两代）时不替你选，会列出候选让你改发完整 ID。只发 ",(0,r.jsx)(d.code,{children:"/cli"})," 列出全部可选 CLI 和简写。以下情况会被拒绝：会话已有历史或 CLI 已经起来、接管（adopt）的会话、排队中的会话、Bot 配了 ",(0,r.jsx)(d.code,{children:"env"}),"、用 Riff 后端、选的是 ",(0,r.jsx)(d.code,{children:"riff"}),"，以及所选 CLI 和 Bot 的零注入（",(0,r.jsx)(d.code,{children:'promptInjection: "none"'}),"）或 ",(0,r.jsx)(d.code,{children:"codexRpcInput"})," 不兼容。",(0,r.jsx)(d.code,{children:"/cli"})," 不在 ",(0,r.jsx)(d.code,{children:"/help"})," 里显示。"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"群负责人agent-工具",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#群负责人agent-工具",children:"#"}),"群负责人（Agent 工具）"]}),`
`,(0,r.jsxs)(d.p,{children:["在普通群里 @ 目标机器人说“执行 botmux manager set”即可设置负责人；取消用“执行 botmux manager clear”，查询可让机器人运行 ",(0,r.jsx)(d.code,{children:"botmux manager status"}),"。这不是 daemon 的 ",(0,r.jsx)(d.code,{children:"/manager"})," 斜杠命令，而是内置 ",(0,r.jsx)(d.code,{children:"botmux-chat-manager"})," skill 调用会话 IPC。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"默认关闭，按机器人单独开启"}),"：在 Dashboard「机器人配置 → 会话与 @ 策略」里打开「群负责人（默认接待者）」（或 ",(0,r.jsx)(d.code,{children:"/botconfig set chatManagerEnabled on"}),"）后，该机器人才会在会话内提供这个工具、并允许 ",(0,r.jsx)(d.code,{children:"set"}),"。关闭后该机器人不再免 @ 接话、也不能 ",(0,r.jsx)(d.code,{children:"set"}),"；但不会自动改群名或群描述，",(0,r.jsx)(d.code,{children:"clear"})," 与 ",(0,r.jsx)(d.code,{children:"status"})," 仍可用，已保存的负责人记录保留（重新打开即恢复）。"]}),`
`,(0,r.jsx)(d.p,{children:"设置/取消要求当前轮真实发送者明确命中该机器人的管理员名单。会话 owner、其他机器人、定时任务和过期轮次不能代替真人授权。只作用于当前普通群，不支持跨群指定目标，也不接管自动管理的会话群。"}),`
`,(0,r.jsx)(d.p,{children:"负责人接有对话权限的人的群顶层未 @ 消息；只点名其他成员时让路，@all 不算转交。群名追加机器人名，取消时保留人工改名。原有 ambient、never 和 reply-mode 独立生效；负责人是群级身份与交接，不是新的响应模式，也不保证全群只有一个机器人回复。"}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"负责人接的消息开不开话题"}),"：默认不开，免 @ 接下的顶层消息照旧平铺回复。回复模式为 ",(0,r.jsx)(d.code,{children:"shared"})," 的普通群里，想让它像 @ 本机器人那样把回复挂到那条消息下面的话题，在 Dashboard 同一处打开「群负责人接的消息也开话题」（或 ",(0,r.jsx)(d.code,{children:"/botconfig set chatManagerSharedTopic on"}),"）。会话仍是群里同一个；要先打开「群负责人」；其它回复模式不受影响。话题里继续说话要不要 @，仍按本群的「群聊 @ 策略」：默认「必须 @」时话题内续话也要 @，配成「话题内免 @」、",(0,r.jsx)(d.code,{children:"never"})," 或 ",(0,r.jsx)(d.code,{children:"ambient"})," 后才可免 @ 续话。"]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.img,{src:"/img/chat-manager-shared-topic-dashboard.png",alt:"Dashboard 中「群负责人接的消息也开话题」开关"})}),`
`,(0,r.jsx)(d.p,{children:"切换时先让旧负责人 clear，成功后再让新负责人 set。每次负责人免 @ 放行都核对群描述标记，读取失败不沿用旧状态；必须同时存在本地管理员启用记录。描述超长拒绝，不截断人写的说明。"}),`
`,(0,r.jsxs)(d.p,{children:["飞书没有跨机器条件写入，不承诺并发抢占的强一致性。网络异常或 ",(0,r.jsx)(d.code,{children:"chat_update_unconfirmed"})," 后先查 status。本地记录在数据目录 ",(0,r.jsx)(d.code,{children:"chat-managers/"})," 下，权限 0600，应随数据目录备份。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-回复模式reply-mode",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-回复模式reply-mode",children:"#"}),"💬 回复模式（",(0,r.jsx)(d.code,{children:"/reply-mode"}),"）"]}),`
`,(0,r.jsxs)(d.p,{children:["控制 bot 被 @ 触发时如何开会话。无参数（或 ",(0,r.jsx)(d.code,{children:"status"}),"）查看当前模式；带参数修改需 ",(0,r.jsx)(d.code,{children:"canOperate"}),"，仅查看需 ",(0,r.jsx)(d.code,{children:"canTalk"}),"。群聊中均需 @ 目标 bot 才生效，多 bot 群须 @ 到具体 bot。仅普通群与 1:1 私聊支持；话题群无需设置（本就是话题），命令会被拒绝。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"私聊（1:1 DM）"}),"——模式对该 bot 的",(0,r.jsx)(d.strong,{children:"所有 DM 生效"}),"（bot 级全局配置，非 per-chat），但不同用户与该 bot 的 DM 仍各自隔离会话、互不共享。可选 ",(0,r.jsx)(d.code,{children:"chat"})," / ",(0,r.jsx)(d.code,{children:"topic"})," / ",(0,r.jsx)(d.code,{children:"group"}),"（",(0,r.jsx)(d.code,{children:"new-topic"})," 是 ",(0,r.jsx)(d.code,{children:"topic"})," 的兼容别名）："]}),`

























`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/reply-mode"})," ",(0,r.jsx)(d.code,{children:"/reply-mode status"})]}),(0,r.jsx)(d.td,{children:"查看当前私聊会话模式"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode chat"})}),(0,r.jsxs)(d.td,{children:["每个 1:1 私聊内部扁平连续会话，同一 DM 的消息共用一个会话（",(0,r.jsx)(d.strong,{children:"默认"}),"）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/reply-mode topic"})," ",(0,r.jsx)(d.code,{children:"/reply-mode new-topic"})]}),(0,r.jsxs)(d.td,{children:["每条",(0,r.jsx)(d.strong,{children:"顶层"})," DM 开独立会话/线程；同一已有 thread 内的回复继续该 thread 会话"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode group"})}),(0,r.jsxs)(d.td,{children:["每条",(0,r.jsx)(d.strong,{children:"顶层"})," DM 自动创建一个「你+bot」专属会话群并把会话落在群里（AI 自动命名；会话关闭后回群再说话会开新会话，要接着聊点关闭卡「恢复会话」或发 ",(0,r.jsx)(d.code,{children:"/resume"}),"；详见私聊会话模式 ",(0,r.jsx)(d.code,{children:"p2pMode=group"}),"）"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"shared"})," / ",(0,r.jsx)(d.code,{children:"chat-topic"})," 依赖群内原生话题，私聊不支持，会被拒绝。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"普通群"}),"——顶层 @ 的开会话方式（per-chat 覆盖，优先级高于 dashboard 默认值）："]}),`

































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/reply-mode"})," ",(0,r.jsx)(d.code,{children:"/reply-mode status"})]}),(0,r.jsx)(d.td,{children:"查看当前群回复模式，并标明来源（继承 Bot 默认 / 本群覆盖）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode inherit"})}),(0,r.jsxs)(d.td,{children:["清除本群覆盖，恢复跟随 Bot 默认（别名 ",(0,r.jsx)(d.code,{children:"default"})," / ",(0,r.jsx)(d.code,{children:"reset"})," / ",(0,r.jsx)(d.code,{children:"clear"}),"）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode chat"})}),(0,r.jsx)(d.td,{children:"整群连续会话（顶层 @ 都进同一个会话）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode chat-topic"})}),(0,r.jsx)(d.td,{children:"顶层连续、原生话题各自独立会话"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/reply-mode new-topic"})}),(0,r.jsx)(d.td,{children:"每次 @ 新建话题与独立会话"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/reply-mode topic"})," ",(0,r.jsx)(d.code,{children:"/reply-mode shared"})]}),(0,r.jsxs)(d.td,{children:["话题展示但共享同一会话（",(0,r.jsx)(d.code,{children:"topic"})," 是 ",(0,r.jsx)(d.code,{children:"shared"})," 的兼容别名）"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["群级设置会覆盖 dashboard「Bot 配置 → 普通群模式」的默认值；显式设置即使与当前默认相同也会保留为覆盖（之后改 Bot 默认不影响本群），要重新跟随默认请用 ",(0,r.jsx)(d.code,{children:"/reply-mode inherit"}),"。也可以在 dashboard「群组 → 管理」里按机器人逐个选择。设置新模式需要确认当前是普通群；查看与清除覆盖不受此限制。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/substitute [status|on|off]"})," —— 查看或切换当前群的",(0,r.jsx)(d.strong,{children:"替身模式"}),"开关（修改需 owner）。"]}),`
`,(0,r.jsxs)(d.h2,{id:"--策略mention-mode普通群话题群",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#--策略mention-mode普通群话题群",children:"#"}),"📢 @ 策略（",(0,r.jsx)(d.code,{children:"/mention-mode"}),"，普通群/话题群）"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/mention-mode always|topic|never|ambient"})," 切换本群策略，",(0,r.jsx)(d.code,{children:"/mention-mode status"}),"（或不带参数）查看。普通群和话题群可设；私聊天然不需要 @，",(0,r.jsx)(d.code,{children:"/group"})," 会话群会被拒绝。查询只要对话权，修改需操作权（",(0,r.jsx)(d.code,{children:"allowedUsers"}),"）。"]}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"always"}),"：必须 @ 才回应（默认）；",(0,r.jsx)(d.code,{children:"topic"}),"：本 bot 自有话题内回复免 @；",(0,r.jsx)(d.code,{children:"never"}),"：全群免 @；",(0,r.jsx)(d.code,{children:"ambient"}),"：免 @，但消息明确 @ 了其他人/bot 时让路。"]}),`
`,(0,r.jsxs)(d.li,{children:["免 @ 不等于免权限，且仍有一组免 @ 例外（话题内回复、替身、消息监听器等）——完整语义见 ",(0,r.jsx)(d.a,{href:"/mention-mode.html",children:"@ 策略"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"-群标签页",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-群标签页",children:"#"}),"📑 群标签页"]}),`





























`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/tabs"})," / ",(0,r.jsx)(d.code,{children:"/tab"})," / ",(0,r.jsx)(d.code,{children:"/tabs list"})]}),(0,r.jsxs)(d.td,{children:["查看当前群的全部标签页及其 Tab ID（",(0,r.jsx)(d.code,{children:"/tab"})," 是兼容别名）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/tabs add <网址> [名称]"})}),(0,r.jsx)(d.td,{children:"新增 URL 标签页（修改需 owner 或获授权的操作人）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/tabs rename <tab_id> <新名称>"})}),(0,r.jsx)(d.td,{children:"重命名可编辑的 URL / 文档标签页"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/tabs delete <tab_id>"})}),(0,r.jsx)(d.td,{children:"删除可编辑的 URL / 文档标签页"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/tabs sort <tab_id> ..."})}),(0,r.jsxs)(d.td,{children:["按给定顺序排列标签页；必须包含 ",(0,r.jsx)(d.code,{children:"/tabs"})," 列出的全部 Tab ID"]})]})]})]}),`
`,(0,r.jsx)(d.p,{children:"飞书内置标签页只能查看和参与排序，不能通过开放接口重命名或删除。若群设置为「仅群主和管理员可管理标签页」，机器人也必须具备相应群权限。"}),`
`,(0,r.jsx)(d.p,{children:"AI 或后台脚本应使用 CLI，而不是向群里发送 slash command："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(d.code,{children:[(0,r.jsxs)(d.span,{className:"line",children:[(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" tabs"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://example.com/project/releases/2026"'}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(d.span,{className:"line",children:[(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:"  --name"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "项目发布页"'}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]})]})})}),`
`,(0,r.jsxs)(d.p,{children:["CLI 会从当前 ",(0,r.jsx)(d.code,{children:"BOTMUX_SESSION_ID"})," 自动确定 bot 和群；脱离当前会话时可传 ",(0,r.jsx)(d.code,{children:"--session-id"}),"，要覆盖目标群可传 ",(0,r.jsx)(d.code,{children:"--chat-id"}),"。",(0,r.jsx)(d.code,{children:"add"})," 按 URL 幂等：同一个页面已有 Tab 时复用，并按需更新名称，适用于 MR、项目看板、发布页等自动化场景。后台还可使用 ",(0,r.jsx)(d.code,{children:"botmux tabs list|update|remove|sort"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"codex-app-会话内调整推理强度",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-会话内调整推理强度",children:"#"}),"Codex App 会话内调整推理强度"]}),`
`,(0,r.jsxs)(d.p,{children:["已有 Codex App 会话可发送 ",(0,r.jsx)(d.code,{children:"/effort low|medium|high|xhigh|max|ultra"}),"，档位按当前模型通告的信息校验。命令保存后续轮次的设置，不会追加模型消息或中断任务。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsxs)(d.strong,{children:["更新正在运行的当前轮需要显式启用 Codex 实验特性 ",(0,r.jsx)(d.code,{children:"step_model_switching"}),"。"]})," 在已核对的 Codex 0.160 / 0.162.1 中，该特性为 UnderDevelopment，默认关闭，Botmux 不自动开启。希望启用时，在该会话 app-server 实际使用的 ",(0,r.jsx)(d.code,{children:"CODEX_HOME/config.toml"})," 中合并以下配置，并在 app-server 下次启动后使用（已有 ",(0,r.jsx)(d.code,{children:"[features]"})," 表时只添加或修改对应键）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"toml",children:(0,r.jsxs)(d.code,{children:[(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{style:{color:"var(--shiki-foreground)"},children:"[features]"})}),`
`,(0,r.jsxs)(d.span,{className:"line",children:[(0,r.jsx)(d.span,{style:{color:"var(--shiki-foreground)"},children:"step_model_switching "}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,r.jsxs)(d.p,{children:["未开启时，运行中发送命令仍可保存后续轮次设置，并明确提示当前轮因未开特性而未更新；目标轮次已经结束或不可用时会给出不同提示。只有原生接口返回 ",(0,r.jsx)(d.code,{children:"applied"})," 才确认服务端接受当前轮更新；已经发出的模型请求保持原参数，当前轮也可能没有后续推理步骤。"]}),`
`,(0,r.jsxs)(d.h2,{id:"codex-cli-会话内调整推理强度",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-cli-会话内调整推理强度",children:"#"}),"Codex CLI 会话内调整推理强度"]}),`
`,(0,r.jsxs)(d.p,{children:["在已有的本地 Codex CLI 会话中发送 ",(0,r.jsx)(d.code,{children:"/effort low|medium|high|xhigh|max|ultra"}),"，Botmux 会操作原生 ",(0,r.jsx)(d.code,{children:"/model"})," 菜单，保留当前模型，并以 ",(0,r.jsx)(d.strong,{children:"session-only"})," 方式选择档位。成功后保存当前会话的启动设置，回执明确说明 ",(0,r.jsx)(d.strong,{children:"从下一轮生效，正在执行的这一轮保持原强度"}),"；即使启用了 ",(0,r.jsx)(d.code,{children:"step_model_switching"}),"，菜单路径也不会更新当前轮。"]}),`
`,(0,r.jsxs)(d.p,{children:["此功能支持受 Botmux 管理的本地 PTY / tmux 会话，要求原生菜单提供 ",(0,r.jsx)(d.code,{children:"s session"})," 操作和 ",(0,r.jsx)(d.code,{children:"thread_settings_applied"})," 设置确认记录（已在 Codex 0.162.1 验证）。RPC 输入、远程后端、wrapper、adopt、sandbox/read-isolation 不使用此路径。遇到未发送草稿、其它菜单、输入冲突或无法确认的界面时会拒绝操作；不会清空草稿或重启任务。用户仍可直接使用 ",(0,r.jsx)(d.code,{children:"/model"})," 手动选择。"]}),`
`,(0,r.jsxs)(d.p,{children:["Claude Code 等其它 CLI 的 ",(0,r.jsx)(d.code,{children:"/effort"})," 仍按下面的透传规则处理。"]}),`
`,(0,r.jsxs)(d.h2,{id:"qoder-cli-会话内调整权限模式",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#qoder-cli-会话内调整权限模式",children:"#"}),"Qoder CLI 会话内调整权限模式"]}),`
`,(0,r.jsxs)(d.p,{children:["在已有的 Qoder CLI 会话中，发送 ",(0,r.jsx)(d.code,{children:"/mode"})," 可查看当前权限模式；发送 ",(0,r.jsx)(d.code,{children:"/mode <default|acceptEdits|auto|dontAsk|yolo>"}),"（支持别名 ",(0,r.jsx)(d.code,{children:"accept_edits"}),"、",(0,r.jsx)(d.code,{children:"dont_ask"}),"、",(0,r.jsx)(d.code,{children:"bypass_permissions"}),"）可通过 ACP 零重启热切权限模式。当会话正忙或 ACP 尚未拉起时，切换会自动排队并在本轮结束后 / 下一轮开始前生效。若机器人或会话启用了 ",(0,r.jsx)(d.code,{children:"disableCliBypass"}),"，切换至 ",(0,r.jsx)(d.code,{children:"yolo"})," 会被拦截。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-透传给底层-cli",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-透传给底层-cli",children:"#"}),"🔀 透传给底层 CLI"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/compact"})," ",(0,r.jsx)(d.code,{children:"/model"})," ",(0,r.jsx)(d.code,{children:"/clear"})," ",(0,r.jsx)(d.code,{children:"/plugin"})," ",(0,r.jsx)(d.code,{children:"/usage"})," ",(0,r.jsx)(d.code,{children:"/new"})," ",(0,r.jsx)(d.code,{children:"/context"})," ",(0,r.jsx)(d.code,{children:"/cost"})," ",(0,r.jsx)(d.code,{children:"/mcp"})," ",(0,r.jsx)(d.code,{children:"/diff"})," ",(0,r.jsx)(d.code,{children:"/code-review"})," ",(0,r.jsx)(d.code,{children:"/security-review"})," ",(0,r.jsx)(d.code,{children:"/review"})," ",(0,r.jsx)(d.code,{children:"/btw"})," ",(0,r.jsx)(d.code,{children:"/effort"})," ",(0,r.jsx)(d.code,{children:"/fast"})," —— 字面送达底层 CLI，交给它的内置命令处理（Codex CLI / App 的 ",(0,r.jsx)(d.code,{children:"/effort"})," 和 Codex App 的 ",(0,r.jsx)(d.code,{children:"/btw"})," 例外，见上文）。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"Riff 后端无透传面"}),"：Riff 没有本地 CLI，上述斜杠命令不会以按键方式送达，而是按普通消息封装成",(0,r.jsx)(d.strong,{children:"一次远端任务"}),"，命令文本也不会进入任何斜杠解析器。因此在 Riff 会话里发 ",(0,r.jsx)(d.code,{children:"/compact"}),"、",(0,r.jsx)(d.code,{children:"/model"})," 等（含 ",(0,r.jsx)(d.code,{children:"customPassthroughCommands"})," 自定义项）等价于发一条普通对话文本，不会被拆成多次远端任务。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/fast"})," 仅对 Codex 生效：切换 Codex 原生的 service tier 档位，流式卡片会显示只读的 ",(0,r.jsx)(d.code,{children:"⚡ <档位>"})," 徽标，如实反映 Codex 实际运行的档位。在 RPC 输入模式或 Mojo 后端上，",(0,r.jsx)(d.code,{children:"/fast"})," 仍走透传分支，会被 fail-closed 明确拒绝、给出提示，而不会静默生效。Riff 后端则按上一段处理：",(0,r.jsx)(d.code,{children:"/fast"})," 不进透传，而是作为普通消息封装成一次远端任务，同样不会切换档位。"]}),`
`,(0,r.jsxs)(d.p,{children:["部分 CLI 还有 adapter 默认放行的命令：Claude Code / Codex / Seed / Relay / TRAE CLI（",(0,r.jsx)(d.code,{children:"traex"}),"）默认放行 ",(0,r.jsx)(d.code,{children:"/goal"}),"，因此新话题第一条发 ",(0,r.jsx)(d.code,{children:"/goal ..."})," 也会先启动/选择仓库，再把 ",(0,r.jsx)(d.code,{children:"/goal ..."})," 原样投给 CLI。",(0,r.jsx)(d.code,{children:"/goal"})," 的子命令和行为以所用 CLI 版本为准。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"Antigravity 交互式弹窗保护"}),"：Antigravity CLI（",(0,r.jsx)(d.code,{children:"agy"}),"）的 ",(0,r.jsx)(d.code,{children:"/usage"}),"、",(0,r.jsx)(d.code,{children:"/context"}),"、",(0,r.jsx)(d.code,{children:"/mcp"}),"、",(0,r.jsx)(d.code,{children:"/diff"})," 会打开需要按 ",(0,r.jsx)(d.code,{children:"Esc"})," 退出的全屏交互式 TUI 弹窗、不回传飞书并占住焦点，因此 Antigravity 适配器默认排除这四条命令并在飞书直接拦截提示（可改用 ",(0,r.jsx)(d.code,{children:"/term"})," 或 ",(0,r.jsx)(d.code,{children:"/status"}),"）；",(0,r.jsx)(d.code,{children:"/model"}),"、",(0,r.jsx)(d.code,{children:"/effort"}),"、",(0,r.jsx)(d.code,{children:"/plugin"})," 不带参数时同样会弹出选择器，裸发会被拦截提示，附带参数（如 ",(0,r.jsx)(d.code,{children:"/model <模型名>"}),"、",(0,r.jsx)(d.code,{children:"/effort high"}),"、",(0,r.jsx)(d.code,{children:"/plugin list"}),"）时仍正常透传。"]}),`
`,(0,r.jsxs)(d.p,{children:["想放行更多命令，给该 bot 配 ",(0,r.jsx)(d.a,{href:"/bots-json.html",children:(0,r.jsx)(d.code,{children:"customPassthroughCommands"})}),"（如 ",(0,r.jsx)(d.code,{children:'["/export"]'}),"）即可在上面白名单之外按需扩展；如果想按 bot 禁用某些默认透传命令，可配 ",(0,r.jsx)(d.a,{href:"/bots-json.html",children:(0,r.jsx)(d.code,{children:"disabledPassthroughCommands"})}),"（如 ",(0,r.jsx)(d.code,{children:'["/usage", "/diff"]'}),"），命中后会在飞书拦截并提示，不再发给 CLI。与 ",(0,r.jsx)(d.code,{children:"customPassthroughCommands"})," 同名时，",(0,r.jsxs)(d.strong,{children:[(0,r.jsx)(d.code,{children:"disabledPassthroughCommands"})," 优先（deny-wins）"]}),"；会遮蔽 botmux daemon 命令的项（如 ",(0,r.jsx)(d.code,{children:"/status"}),"、",(0,r.jsx)(d.code,{children:"/help"}),"、",(0,r.jsx)(d.code,{children:"/cd"}),"）在两处都会被自动丢弃——daemon 命令始终保留自身语义，无法被透传覆盖或禁用。也可以在 Dashboard「Bot 配置 → Slash 命令 → 额外透传命令 / 禁用透传命令」或 ",(0,r.jsx)(d.code,{children:"/botconfig set disabledPassthroughCommands ..."})," 里改：上方列出当前 CLI 已默认透传的命令，下方逐个增删额外命令或禁用命令（Enter、逗号或 Tab 生成一项，也可一次粘贴多个）。这里只填命令名，参数在会话里随命令一起发；额外命令只在 CLI 正在运行的会话里透传，不会像 ",(0,r.jsx)(d.code,{children:"/goal"})," 那样在新话题里冷启动会话。"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.strong,{children:"一条消息里级联多条透传命令"}),"（会话内，CLI 已在跑）：每行一条透传命令，最后可以接正文，botmux 会按书写顺序逐条送出，每条之间等 CLI 空闲——"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(d.code,{children:[(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"/model opus"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"/clear"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"接下来看一下 PR #1361 的评审意见"})})]})})}),`
`,(0,r.jsxs)(d.p,{children:["规则：只有连续的前缀行是透传命令时才算级联（中间出现 ",(0,r.jsx)(d.code,{children:"/cd"})," 这类 botmux 命令或不认识的 ",(0,r.jsx)(d.code,{children:"/xxx"})," 则整条按今天的规则当普通文本转发）；正文从第一条不以 ",(0,r.jsx)(d.code,{children:"/"})," 开头的行起，之后再出现的 ",(0,r.jsx)(d.code,{children:"/xxx"})," 都算正文；单行 ",(0,r.jsx)(d.code,{children:"/model opus 然后继续修"})," 仍是整行原样送给 CLI，不会拆。等 CLI 空闲最长 120 秒，超时会把剩余条目直接发出并提示一句。远端沙箱后端（riff / mojo）与接管的外部会话不支持级联，会回一句「请分条发送」；带附件的消息也不切级联。"]}),`
`,(0,r.jsxs)(d.h3,{id:"claude-btw",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#claude-btw",children:"#"}),"Claude Code 的 ",(0,r.jsx)(d.code,{children:"/btw"}),"：旁路回答发回话题"]}),`
`,(0,r.jsxs)(d.p,{children:["在 Claude Code 会话里发 ",(0,r.jsx)(d.code,{children:"/btw <问题>"}),"，命令原样交给 Claude Code，它在终端浮层里给出的旁路回答会被 botmux 读出来，以「💬 /btw 旁路回答」发回话题，浮层也会自动关掉，不影响主任务。默认可用、不用配置。只对 Claude Code 生效，adopt 会话和 Riff / Mojo 等远程后端不支持；回答太长会截断，完整内容在 Web 终端里看。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-查看可用命令",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-查看可用命令",children:"#"}),"🧩 查看可用命令"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/list-slash-command"}),"（别名 ",(0,r.jsx)(d.code,{children:"/slash"}),"）：在卡片里分四段列出当前可用的 slash 命令——"]}),`
`,(0,r.jsxs)(d.ol,{children:[`
`,(0,r.jsx)(d.li,{children:"botmux 固定放行的透传白名单；"}),`
`,(0,r.jsx)(d.li,{children:"当前 CLI adapter 默认放行的命令；"}),`
`,(0,r.jsxs)(d.li,{children:["本 bot 在 bots.json 用 ",(0,r.jsx)(d.code,{children:"customPassthroughCommands"})," 自定义放行的命令；"]}),`
`,(0,r.jsxs)(d.li,{children:["从 ",(0,r.jsx)(d.code,{children:".claude"})," 目录（项目级 + ",(0,r.jsx)(d.code,{children:"~/.claude"})," + 插件缓存）自动发现的自定义命令 / skill / 插件，以「命令 ｜ 说明」分页表格展示，并提示检测到的 MCP server 名。"]}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:["权限同 ",(0,r.jsx)(d.code,{children:"/help"}),"，不占用会话槽位。"]}),`
`,(0,r.jsxs)(d.p,{children:["Dashboard 的「Bot 配置 → 权限与安全 → Slash 命令」还有一个可选的「飞书原生命令面板」（开启步骤见下一节",(0,r.jsx)(d.a,{href:"#native-slash-panel",children:"在飞书输入 / 就弹出 botmux 命令"}),"）：把 botmux 自有命令（含别名，直接从命令注册表推导）作为候选项，标出每一项在飞书后台是已同步、待新增还是待更新；是否注册由用户通过每行的「同步」按钮决定。飞书后台额外存在的命令也会列出，可逐条删除。「全部同步到飞书」是显式批量操作，只新增缺失命令并更新说明，不会隐式删除。CLI 透传命令（",(0,r.jsx)(d.code,{children:"/compact"}),"、",(0,r.jsx)(d.code,{children:"/model"})," 等）因不同 CLI 与输入后端的支持并不一致，暂不进入候选。"]}),`
`,(0,r.jsxs)(d.p,{children:["该面板需要可选权限 ",(0,r.jsx)(d.code,{children:"application:app_slash_command:read"})," / ",(0,r.jsx)(d.code,{children:"application:app_slash_command:write"}),"，它们",(0,r.jsx)(d.strong,{children:"不在"}),"默认权限清单里，也不会被启动自检自动补开；未开通或租户未进飞书灰度（需 7.70+ PC 端及 FG 白名单）时，面板只显示「暂不可用」与开通链接，Bot 的其它功能不受影响。飞书客户端的原生 ",(0,r.jsx)(d.code,{children:"/"})," 面板可能需要约 5 分钟刷新。按工作目录发现的 ",(0,r.jsx)(d.code,{children:".claude"})," 命令、skill、插件和 MCP prompt 不是应用级稳定能力，因此仍只在 ",(0,r.jsx)(d.code,{children:"/slash"})," 卡片里展示，不会注册到飞书后台。"]}),`
`,(0,r.jsxs)(d.h2,{id:"native-slash-panel",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#native-slash-panel",children:"#"}),"⌨️ 在飞书输入 / 就弹出 botmux 命令"]}),`
`,(0,r.jsxs)(d.p,{children:["在飞书对话框里输入 ",(0,r.jsx)(d.code,{children:"/"}),"，就能看到 botmux 命令的提示和补全。这个能力",(0,r.jsx)(d.strong,{children:"默认没开"}),"：命令要先注册到飞书应用上，按 Bot 逐个开。"]}),`
`,(0,r.jsxs)(d.ol,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"给应用开通两个可选权限"}),"：飞书开发者后台 →（这个 Bot 的应用）→ 权限管理，申请 ",(0,r.jsx)(d.code,{children:"application:app_slash_command:read"})," 和 ",(0,r.jsx)(d.code,{children:"application:app_slash_command:write"}),"，然后",(0,r.jsx)(d.strong,{children:"发布一个应用版本"}),"。它们不在 botmux 默认权限清单里，启动自检也不会自动补开。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"在 Dashboard 同步命令"}),"：「Bot 配置」→ 选中这个 Bot →「权限与安全」→「Slash 命令」→「飞书原生命令面板」。列表里是 botmux 自有命令（含别名），每行标着已同步 / 待新增 / 待更新。点「全部同步到飞书」一次注册全部，或逐行点「同步」只挑几条。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"等客户端刷新"}),"：同步后飞书客户端约 5 分钟才会显示，之后在和这个 Bot 的对话里输入 ",(0,r.jsx)(d.code,{children:"/"})," 就能看到。"]}),`
`]}),`
`,(0,r.jsx)(d.p,{children:"注意："}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["这是飞书的灰度能力，需要 ",(0,r.jsx)(d.strong,{children:"7.70 及以上的 PC 端"}),"，并且租户在飞书的 FG 白名单里。没开通权限或不在灰度时，面板只显示「暂不可用」和开通链接，Bot 的其它功能不受影响。"]}),`
`,(0,r.jsxs)(d.li,{children:["只注册 botmux 自己的命令。",(0,r.jsx)(d.code,{children:"/compact"}),"、",(0,r.jsx)(d.code,{children:"/model"})," 这类透传给 CLI 的命令、",(0,r.jsx)(d.code,{children:".claude"})," 里发现的自定义命令和 Skill 不会注册，仍然用 ",(0,r.jsx)(d.code,{children:"/slash"})," 卡片查看。"]}),`
`,(0,r.jsx)(d.li,{children:"「全部同步到飞书」只新增和更新，不会删除。飞书后台多出来的命令标为「仅远端」，要删就逐条点「删除」。"}),`
`,(0,r.jsxs)(d.li,{children:["core-only（",(0,r.jsx)(d.code,{children:"apiOnly"}),"）Bot 没有飞书连接，用不了这个面板。"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"-会话接入",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-会话接入",children:"#"}),"📡 会话接入"]}),`

































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/adopt"})}),(0,r.jsx)(d.td,{children:"扫描本机 tmux、Zellij、Herdr 和 Orca，弹卡片选择已运行会话，也可以挑本 Bot 同类 CLI 的历史会话恢复；Orca 支持为实验性能力"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/adopt <target>"})}),(0,r.jsxs)(d.td,{children:["直接接入指定 tmux / Zellij / Herdr 会话（如 ",(0,r.jsx)(d.code,{children:"/adopt 0:2.0"}),"），或填 CLI 自己的会话 ID 恢复历史会话"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/adopt <项目名> <对话名>"})}),(0,r.jsxs)(d.td,{children:["Codex App 或已有 App Server 可按配置的项目和标题接入对话。项目名含空格时加双引号。多个匹配时从卡片选择。",(0,r.jsx)(d.a,{href:"/adopt.html",children:"配置示例"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/adopt orca:<terminal>"})}),(0,r.jsx)(d.td,{children:"直接接入指定 Orca 会话（实验性）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/connections"})}),(0,r.jsxs)(d.td,{children:["仅机器人所有者可在私聊中查看跨聊天共享连接及定时任务标记。已恢复的连接可回原对话使用 ",(0,r.jsx)(d.code,{children:"/detach"}),"，未恢复的记录仅供查看。",(0,r.jsx)(d.code,{children:"primary"})," 模式暂不支持。"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/detach"})}),(0,r.jsxs)(d.td,{children:["断开本话题与 adopt 会话的桥接（原 CLI 不受影响，",(0,r.jsx)(d.code,{children:"/disconnect"})," 同义）"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["详见 ",(0,r.jsx)(d.a,{href:"/adopt.html",children:"会话接入（Adopt）"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-用户授权",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-用户授权",children:"#"}),"🔐 用户授权"]}),`

































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/login"})}),(0,r.jsx)(d.td,{children:"飞书基础用户授权：消息读取、资源访问和授权续期；不默认申请云文档、通讯录或日历权限"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/login --scope <权限名>... [--force]"})}),(0,r.jsxs)(d.td,{children:["在基础权限上按需追加指定权限，例如 ",(0,r.jsx)(d.code,{children:"/login --scope docx:document:readonly"}),"；加 ",(0,r.jsx)(d.code,{children:"--force"})," 跳过本地目录校验（仅做语法校验）以支持未收录新权限"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/login status"})}),(0,r.jsx)(d.td,{children:"查看授权状态"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/logout"})}),(0,r.jsx)(d.td,{children:"撤销你自己在这台机器上的触发人授权（lark-cli / bytedcli 登录，以及该机器人名下的用户 token）。不会撤销其他成员"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/login tags"})}),(0,r.jsx)(d.td,{children:"会话群标签专项授权（消息分组权限），授权后新建会话群自动进入侧边栏分组（p2pMode=group + feed-group 标签模式用，feed-group 为默认标签模式）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/pair <配对码>"})}),(0,r.jsxs)(d.td,{children:["团队平台网页登录配对：在网页点「登录」拿到配对码，在飞书里发 ",(0,r.jsx)(d.code,{children:"/pair <码>"})," 完成登录"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["基础授权需要应用开通 ",(0,r.jsx)(d.code,{children:"im:message:readonly"}),"、",(0,r.jsx)(d.code,{children:"im:resource"}),"、",(0,r.jsx)(d.code,{children:"offline_access"}),"。其它操作若返回 ",(0,r.jsx)(d.code,{children:"missing_scope"}),"，按错误中的权限名使用 ",(0,r.jsx)(d.code,{children:"/login --scope ..."})," 补授权，并由应用管理员先在开发者后台开通相应的用户权限。资源不可见或无访问权需要处理该资源的授权，重复 ",(0,r.jsx)(d.code,{children:"/login"})," 不能解决。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-角色人设",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-角色人设",children:"#"}),"🎭 角色（人设）"]}),`

































































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role"})}),(0,r.jsx)(d.td,{children:"查看当前生效的 Role"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role raw"})}),(0,r.jsx)(d.td,{children:"查看本群 Role 原文"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role set <Markdown>"})}),(0,r.jsx)(d.td,{children:"更新本群 Role 正文，保留模式"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role set-mode append [Markdown]"})}),(0,r.jsx)(d.td,{children:"追加到默认角色。附上 Markdown 可同时更新正文"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role set-mode replace [Markdown]"})}),(0,r.jsx)(d.td,{children:"覆盖默认角色。附上 Markdown 可同时更新正文"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role delete"})}),(0,r.jsx)(d.td,{children:"删除本群 Role"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role team set <Markdown>"})}),(0,r.jsxs)(d.td,{children:["设置",(0,r.jsx)(d.strong,{children:"默认角色"}),"（跨群默认人设；命令名沿用 ",(0,r.jsx)(d.code,{children:"team"}),"，= dashboard「Bot 配置 → 默认角色」）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role team delete"})}),(0,r.jsx)(d.td,{children:"删除默认角色"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/role cap set <一句话>"})," / ",(0,r.jsx)(d.code,{children:"/role cap clear"})]}),(0,r.jsx)(d.td,{children:"设置/清除花名册里的能力标签"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role profile list"})}),(0,r.jsx)(d.td,{children:"列出本地 role profiles"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role profile show <profile> [--all]"})}),(0,r.jsx)(d.td,{children:"查看当前 bot 的 profile entry，或本 daemon 已知的全部本地 entries"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role profile set <profile> <Markdown>"})}),(0,r.jsx)(d.td,{children:"设置当前 bot 在 profile 里的 entry"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role profile save <profile>"})}),(0,r.jsx)(d.td,{children:"把当前 bot 的生效 Role 保存到 profile"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/role profile apply <profile> [--preview] [--force] [--quiet]"})}),(0,r.jsx)(d.td,{children:"把当前 bot 的 profile entry 写成本群 Role"})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["详见 ",(0,r.jsx)(d.a,{href:"/roles.html",children:"角色与团队"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-会话接力普通群",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-会话接力普通群",children:"#"}),"🔀 会话接力（普通群）"]}),`

















`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/relay"})}),(0,r.jsxs)(d.td,{children:["在目标群弹卡片，把你在其它群的活跃会话",(0,r.jsx)(d.strong,{children:"拉"}),"过来继续"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@botA @botB /relay --create [群名]"})}),(0,r.jsxs)(d.td,{children:["把当前会话（带协作伙伴）",(0,r.jsx)(d.strong,{children:"搬"}),"到一个新建的群；私聊里直接发 ",(0,r.jsx)(d.code,{children:"/relay --create [群名]"}),"，新群只有你和本机器人"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["详见 ",(0,r.jsx)(d.a,{href:"/relay.html",children:"会话接力 Relay"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"️-oncall群聊",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-oncall群聊",children:"#"}),"🛎️ Oncall（群聊）"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/oncall bind <path>"})," · ",(0,r.jsx)(d.code,{children:"/oncall unbind"})," · ",(0,r.jsx)(d.code,{children:"/oncall status"})]}),`
`,(0,r.jsxs)(d.h2,{id:"-使用授权owner--管理员",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-使用授权owner--管理员",children:"#"}),"🔑 使用授权（owner / 管理员）"]}),`





















`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"@机器人 /grant"}),"（或 ",(0,r.jsx)(d.code,{children:"/grant all"}),"）"]}),(0,r.jsxs)(d.td,{children:["授权",(0,r.jsx)(d.strong,{children:"本群所有成员"}),"对话（写入 ",(0,r.jsx)(d.code,{children:"allowedChatGroups"}),"，无额度无期限；话题群按 ",(0,r.jsx)(d.code,{children:"oc_"})," 群生效、覆盖全部话题）；裸 ",(0,r.jsx)(d.code,{children:"/revoke"})," 收回"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@机器人 /grant @某人 [N]"})}),(0,r.jsxs)(d.td,{children:["发卡给指定成员授权",(0,r.jsx)(d.strong,{children:"本群对话"}),"，默认每人 3 条 / 1 小时，卡上可选 1 小时 / 8 小时 / 1 天 / 7 天 / 永久与额度（留空不限）；owner 主动发起的卡还可「全局授权对话」。",(0,r.jsx)(d.code,{children:"@机器人 /revoke @某人"})," 一并撤销本群访客授权、全局访客授权；若对方同时在 ",(0,r.jsx)(d.code,{children:"allowedUsers"})," 名单里也会移除（撤 owner 本人或撤到再无管理员会被拒绝，回执注明作用域）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/vc-auth @成员"})}),(0,r.jsxs)(d.td,{children:["会议监听中临时授权本场指令源；",(0,r.jsx)(d.code,{children:"/vc-auth revoke @成员"})," 撤销；",(0,r.jsx)(d.code,{children:"/vc-auth list"})," 查看"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["分层、额度、授权申请卡与黑名单详见 ",(0,r.jsx)(d.a,{href:"/permissions.html",children:"权限与授权"}),"。注意：",(0,r.jsx)(d.strong,{children:"把 bot 拉进群不等于授权"}),"，限制态 bot 仍只接受名单成员。"]}),`
`,(0,r.jsxs)(d.h2,{id:"️-远程改配置--技能owner-专用",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-远程改配置--技能owner-专用",children:"#"}),"⚙️ 远程改配置 & 技能（owner 专用）"]}),`
`,(0,r.jsx)(d.p,{children:"写盘即热更新，无需重启。"}),`





















`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/botconfig get"})}),(0,r.jsx)(d.td,{children:"查看本机器人当前运营配置"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/botconfig set <字段> <值>"})}),(0,r.jsxs)(d.td,{children:["改 model/cli/lang/开关等；",(0,r.jsx)(d.code,{children:"/botconfig help"})," 看全部字段"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/skills ..."})}),(0,r.jsxs)(d.td,{children:["查看/管理本 bot 的技能策略（",(0,r.jsx)(d.code,{children:"attach"}),"/",(0,r.jsx)(d.code,{children:"detach"})," 需 owner）"]})]})]})]}),`
`,(0,r.jsxs)(d.h2,{id:"-一键新建会话群",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-一键新建会话群",children:"#"}),"🆕 一键新建会话群"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/group <群名>"}),"（别名 ",(0,r.jsx)(d.code,{children:"/g"}),"）：自动新建飞书群、邀请你进群、转让群主，整个群作为一个独立 CLI 会话。",(0,r.jsx)(d.code,{children:"@botA @botB /g <群名>"})," 可把多个机器人一并拉进新群。"]}),`
`,(0,r.jsx)(d.p,{children:"新群默认像群聊模式的会话群一样用渐变 logo 头像；不写群名时会在第一条消息后按内容自动改群名。"}),`
`,(0,r.jsxs)(d.p,{children:["加 ",(0,r.jsx)(d.code,{children:"--start"})," 则正文就是任务：",(0,r.jsx)(d.code,{children:"/g --start 排查价格展示错误"})," 会按任务起群名、把引用和附件转发进新群，并让机器人在新群直接开工；引用一条消息只发 ",(0,r.jsx)(d.code,{children:"/g --start"})," 则以被引用的消息为任务。机器人配置 ",(0,r.jsx)(d.code,{children:"groupCreation.autoStart: true"})," 后默认就带任务开工，单次只想建群用 ",(0,r.jsx)(d.code,{children:"/g --no-start <群名>"}),"。"]}),`
`,(0,r.jsxs)(d.p,{children:["加上 ",(0,r.jsx)(d.code,{children:"--role-profile <profile>"})," 可以在新群里自动 bootstrap 一套按 bot 区分的角色："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(d.code,{children:(0,r.jsxs)(d.span,{className:"line",children:[(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-function)"},children:"@botA"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" @botB"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" --role-profile"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" collab-main"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" War"}),(0,r.jsx)(d.span,{style:{color:"var(--shiki-token-string)"},children:" Room"})]})})})}),`
`,(0,r.jsxs)(d.p,{children:["详见 ",(0,r.jsx)(d.a,{href:"/group.html",children:"一键建会话群"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-普通群升级为项目群",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-普通群升级为项目群",children:"#"}),"📌 普通群升级为项目群"]}),`
`,(0,r.jsx)(d.p,{children:"在普通群消息顶层 @ 计划作为主控的 Bot："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(d.code,{children:(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"@机器人 /project enable"})})})})}),`
`,(0,r.jsx)(d.p,{children:"当前 Bot 会成为主控，群内其余由本机 Botmux 管理的 Bot 自动成为 Worker；配置写入与 Dashboard 相同的事实源，并立即发送、置顶待启动指引卡。启用时无需先确定项目目标，可以先在群顶层讨论。通过命令启用时默认打开“自动纳入新 Bot”：后续新加入且由同一 Botmux 管理的 Bot 会进入 Worker 白名单；这与“入群自动开工”开关相互独立。"}),`
`,(0,r.jsx)(d.p,{children:"主控会在每个项目轮次收到 Botmux 固定的项目状态协议：开始时读取持久状态，目标、阶段、当前推进、待办、阻塞或里程碑变化后及时更新。该协议与自定义 Role 分层注入，不会被 Role 的“仅首轮”策略或 Role 文案覆盖。项目首次正式立项时会在当前消息位置发送并置顶一张新的正式项目卡，再取消旧指引卡置顶；后续进展继续原地更新正式卡。"}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"@机器人 /project status"}),"：查看主控、Worker 和项目是否已启动。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"@机器人 /project roles"})," 在当前群回复角色配置卡，只列当前项目的主控与 Worker，且只有触发卡片的管理员可操作。保存复用 ",(0,r.jsx)(d.code,{children:"/role"})," 的群级角色文件。修改会在该 Bot 按",(0,r.jsx)(d.a,{href:"/roles.html#%E7%BE%A4%E7%BA%A7%E5%BC%80%E5%85%B3",children:"注入方式"}),"下次发送角色时生效。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.code,{children:"@机器人 /project disable"}),"：退出项目群模式；未启动的指引卡会取消置顶，已有项目数据会保留以便重新启用后继续。"]}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:["该命令只支持普通群，且仅 Bot 的 owner/allowedUsers 可以执行。重复执行 ",(0,r.jsx)(d.code,{children:"enable"})," 不会覆盖已在 Dashboard 精选的 Worker 列表或自动纳入策略。Dashboard 可关闭“自动纳入新 Bot”，关闭后严格保留显式 Worker 名单；项目群配置区也会列出同一批 Agent，并可直接跳转到对应群角色编辑器。两种入口没有第二份角色配置。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-群上下文共享",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-群上下文共享",children:"#"}),"🧠 群上下文共享"]}),`
`,(0,r.jsx)(d.p,{children:"在真实飞书群中 @要设置的 Bot："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(d.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(d.code,{children:[(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"@机器人 /context-sharing on"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"@机器人 /context-sharing on-demand"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"@机器人 /context-sharing strict"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"@机器人 /context-sharing status"})}),`
`,(0,r.jsx)(d.span,{className:"line",children:(0,r.jsx)(d.span,{children:"@机器人 /context-sharing off"})})]})})}),`
`,(0,r.jsx)(d.p,{children:"开关按「Bot + 群」生效，只改被 @ 的 Bot，默认关闭。开启后默认仅保存进度，不缓存旁听正文。每个机器人下次被 @ 时只收到当前群顶层或话题的新增条数和最早时间。开关不会改变 @ 规则或额外创建会话、启动模型。"}),`
`,(0,r.jsxs)(d.p,{children:["只有该 Bot 的真人 owner/",(0,r.jsx)(d.code,{children:"allowedUsers"})," 可以查看或修改开关；普通对话授权和其他 Bot 均不具备权限。私聊、API 虚拟会话不支持。配置 ",(0,r.jsx)(d.code,{children:"promptInjection=none"})," 的会话明确不接收自动背景。"]}),`
`,(0,r.jsxs)(d.p,{children:["首次或历史不完整时提示「未核实」。",(0,r.jsx)(d.code,{children:"on"})," 与 ",(0,r.jsx)(d.code,{children:"on-demand"})," 等价：只提示条数和最早时间，缺前情时可用 ",(0,r.jsx)(d.code,{children:"history"})," 和 ",(0,r.jsx)(d.code,{children:"quoted"})," 查本群原文，结果可能保存在客户端会话中。",(0,r.jsx)(d.code,{children:"strict"})," 禁止补查。升级后旧正文群改为按需查阅，已有禁查的进度群仍禁查，管理员发 ",(0,r.jsx)(d.code,{children:"on"})," 可切换。旧缓存不会自动删除。开启期间回复页脚和实时状态卡显示「漏读提示：开」或「漏读提示：开（禁查历史）」，",(0,r.jsx)(d.code,{children:"off"})," 时自动隐藏。详见",(0,r.jsx)(d.a,{href:"/multi-bot.html",children:"多机器人协作"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-飞书文档评论入口",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-飞书文档评论入口",children:"#"}),"📄 飞书文档评论入口"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/watch-comment"}),"：监听飞书文档评论、绑定 AI 会话并把回复发回评论串；支持 ",(0,r.jsx)(d.code,{children:"<文档链接> [--dir <路径>] [--all|--mentions-only]"})," 与 ",(0,r.jsx)(d.code,{children:"list/off"}),"。",(0,r.jsx)(d.code,{children:"/subscribe-lark-doc"})," 保留原有的飞书逐文件 API 订阅流程。详见 ",(0,r.jsx)(d.a,{href:"/doc-comment.html",children:"飞书文档评论入口"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-workflow流程编排实验性",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-workflow流程编排实验性",children:"#"}),"🔧 Workflow（流程编排，实验性）"]}),`





















`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/workflow <目标>"}),"（= ",(0,r.jsx)(d.code,{children:"/workflow new <目标>"}),"）"]}),(0,r.jsxs)(d.td,{children:["发起",(0,r.jsx)(d.strong,{children:"即兴 workflow"}),"：bot 拷问澄清需求 → 自动编排成 DAG → 你确认后并发跑完，风险节点执行期弹审批卡"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"/workflow run <名称> [key=value ...]"})}),(0,r.jsx)(d.td,{children:"运行一个 Saved Workflow"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"/workflow save last [名称]"})," · ",(0,r.jsx)(d.code,{children:"/workflow list|show|cancel"})]}),(0,r.jsxs)(d.td,{children:["保存 / 列出 / 查看 / 取消 workflow（v2 资产仅支持离线 ",(0,r.jsx)(d.code,{children:"migrate-v3"})," / ",(0,r.jsx)(d.code,{children:"archive-runs"}),"）"]})]})]})]}),`
`,(0,r.jsxs)(d.blockquote,{children:[`
`,(0,r.jsxs)(d.p,{children:["旧的 ",(0,r.jsx)(d.code,{children:"/template run|cancel"})," 已退役；现在发 ",(0,r.jsx)(d.code,{children:"/template"})," 只返回退役提示。"]}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:["详见 ",(0,r.jsx)(d.a,{href:"/workflow.html",children:"Workflow"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-多机器人协作",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-多机器人协作",children:"#"}),"👥 多机器人协作"]}),`





















`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"命令"}),(0,r.jsx)(d.th,{children:"说明"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@botA @botB /t <prompt>"})}),(0,r.jsx)(d.td,{children:"各自开新话题"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@botA @botB /introduce"})}),(0,r.jsx)(d.td,{children:"让本群机器人互相登记 open_id，协作时可精确 @ 对方"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"@本机器人 /invite @目标机器人 ..."})}),(0,r.jsxs)(d.td,{children:["把还不在群里的机器人拉进本群，可一次 @ 多个；也可以用 ",(0,r.jsx)(d.code,{children:"--app cli_xxx"})," 按 app_id 直接指定（可写多个）"]})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/invite"})," 的几条规则："]}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:["仅本机器人的管理员（",(0,r.jsx)(d.code,{children:"allowedUsers"}),"）可用，且必须 @ 本机器人；私聊里不能用。"]}),`
`,(0,r.jsxs)(d.li,{children:["名字按本机和团队花名册解析。同名对应多个机器人时不会猜，会提示改用 ",(0,r.jsx)(d.code,{children:"--app"})," 指定；两边都查不到时同样提示 ",(0,r.jsx)(d.code,{children:"--app"}),"。"]}),`
`,(0,r.jsx)(d.li,{children:"已经在群里的机器人会跳过，并在回执里列出。"}),`
`]}),`
`,(0,r.jsxs)(d.p,{children:["查看当前群可协作的 bot：",(0,r.jsx)(d.code,{children:"botmux bots list"}),"。"]}),`
`,(0,r.jsxs)(d.h2,{id:"-定时--帮助",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-定时--帮助",children:"#"}),"⏰ 定时 & ❓帮助"]}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"/schedule ..."}),"（见 ",(0,r.jsx)(d.a,{href:"/schedule.html",children:"定时任务"}),"）· ",(0,r.jsx)(d.code,{children:"/help"}),"（话题内显示完整清单）"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...c.R(),...e.components};return d?(0,r.jsx)(d,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fslash-commands.md"]={toc:[{id:"-会话管理",text:"📌 会话管理",depth:2},{id:"fork-session",text:"在飞书里分叉当前会话",depth:3},{id:"rename-cli",text:"改会话名、给新会话换 CLI（`/rename`、`/cli`）",depth:3},{id:"群负责人agent-工具",text:"群负责人（Agent 工具）",depth:2},{id:"-回复模式reply-mode",text:"💬 回复模式（`/reply-mode`）",depth:2},{id:"--策略mention-mode普通群话题群",text:"📢 @ 策略（`/mention-mode`，普通群/话题群）",depth:2},{id:"-群标签页",text:"📑 群标签页",depth:2},{id:"codex-app-会话内调整推理强度",text:"Codex App 会话内调整推理强度",depth:2},{id:"codex-cli-会话内调整推理强度",text:"Codex CLI 会话内调整推理强度",depth:2},{id:"qoder-cli-会话内调整权限模式",text:"Qoder CLI 会话内调整权限模式",depth:2},{id:"-透传给底层-cli",text:"🔀 透传给底层 CLI",depth:2},{id:"claude-btw",text:"Claude Code 的 `/btw`：旁路回答发回话题",depth:3},{id:"-查看可用命令",text:"🧩 查看可用命令",depth:2},{id:"native-slash-panel",text:"⌨️ 在飞书输入 / 就弹出 botmux 命令",depth:2},{id:"-会话接入",text:"📡 会话接入",depth:2},{id:"-用户授权",text:"🔐 用户授权",depth:2},{id:"-角色人设",text:"🎭 角色（人设）",depth:2},{id:"-会话接力普通群",text:"🔀 会话接力（普通群）",depth:2},{id:"️-oncall群聊",text:"🛎️ Oncall（群聊）",depth:2},{id:"-使用授权owner--管理员",text:"🔑 使用授权（owner / 管理员）",depth:2},{id:"️-远程改配置--技能owner-专用",text:"⚙️ 远程改配置 & 技能（owner 专用）",depth:2},{id:"-一键新建会话群",text:"🆕 一键新建会话群",depth:2},{id:"-普通群升级为项目群",text:"📌 普通群升级为项目群",depth:2},{id:"-群上下文共享",text:"🧠 群上下文共享",depth:2},{id:"-飞书文档评论入口",text:"📄 飞书文档评论入口",depth:2},{id:"-workflow流程编排实验性",text:"🔧 Workflow（流程编排，实验性）",depth:2},{id:"-多机器人协作",text:"👥 多机器人协作",depth:2},{id:"-定时--帮助",text:"⏰ 定时 & ❓帮助",depth:2}],title:"斜杠命令",headingTitle:"斜杠命令",frontmatter:{}},s.d(d,{},{default:l})}}]);