"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["dd"],{Yw(e,s,r){r.N(s);var n=r.r("A"),d=r.r("R");function i(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"权限与授权",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限与授权",children:"#"}),"权限与授权"]}),`
`,(0,n.jsx)(s.p,{children:"botmux 的权限只回答两个问题："}),`




















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"权限"}),(0,n.jsx)(s.th,{children:"意思"}),(0,n.jsx)(s.th,{children:"例子"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"对话权"}),"（canTalk）"]}),(0,n.jsx)(s.td,{children:"能不能跟 bot 说话、让它干活"}),(0,n.jsx)(s.td,{children:"@bot 提问、在话题里继续聊"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"操作权"}),"（canOperate）"]}),(0,n.jsx)(s.td,{children:"能不能改动会话本身"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/cd"}),"、",(0,n.jsx)(s.code,{children:"/restart"}),"、",(0,n.jsx)(s.code,{children:"/close"}),"、点卡片上的管理按钮"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["大多数授权方式",(0,n.jsx)(s.strong,{children:"只给对话权"}),"。操作权默认只属于管理员（",(0,n.jsx)(s.code,{children:"allowedUsers"}),"）。"]}),`
`,(0,n.jsxs)(s.p,{children:["有一个例外：",(0,n.jsx)(s.strong,{children:"按话题划分的会话，发起人可以关闭自己发起的会话"}),"，点卡片上的「❌ 关闭会话」就行，即使只有对话权。按话题划分指话题群、普通群里的话题和按话题划分的私聊。只认发起人本人：别人发起的话题、整个群或整个私聊共用一个会话、接进来的外部 CLI（adopt）、没有人类 owner 的会话，仍然只有管理员能关。关闭会话会终止这个话题里正在跑的一轮。",(0,n.jsx)(s.code,{children:"/close"})," 命令本身不受影响，仍按操作权判断。"]}),`
`,(0,n.jsxs)(s.p,{children:["多副本持久模式（",(0,n.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),"）下没有这个例外，卡片的关闭按钮仍然只有管理员能用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"最常用的操作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最常用的操作",children:"#"}),"最常用的操作"]}),`
`,(0,n.jsx)(s.p,{children:"先看这张表，大部分需求在这里就能解决："}),`





































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"我想做什么"}),(0,n.jsx)(s.th,{children:"怎么做"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["让",(0,n.jsx)(s.strong,{children:"整个群"}),"都能问，不限条数"]}),(0,n.jsxs)(s.td,{children:["群里发 ",(0,n.jsx)(s.code,{children:"@bot /grant"}),"（或 ",(0,n.jsx)(s.code,{children:"/grant all"}),"）。收回发裸 ",(0,n.jsx)(s.code,{children:"/revoke"}),"。话题群对群内所有话题生效"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["只给",(0,n.jsx)(s.strong,{children:"某几个人"}),"开通，先试用几条"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"@bot /grant @张三 @李四"}),"，bot 回一张授权卡，默认每人 3 条、1 小时"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"直接指定条数"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"@bot /grant @张三 20"}),"，每人 20 条；有效期还在卡片上选"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"在卡片上细调"}),(0,n.jsxs)(s.td,{children:["有效期五选一：",(0,n.jsx)(s.strong,{children:"1 小时 / 8 小时 / 1 天 / 7 天 / 永久"}),"；消息额度填 1–1000 的整数，",(0,n.jsx)(s.strong,{children:"留空表示不限"}),"。哪个先到就先收回"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"收回某人的授权"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"@bot /revoke @张三"}),"（可一次 @ 多人）。会清掉 ta 的本群授权和全局授权；",(0,n.jsxs)(s.strong,{children:["如果 ta 还在管理员名单 ",(0,n.jsx)(s.code,{children:"allowedUsers"})," 里，也会一起移除"]}),"，回执会写明撤了哪些范围。撤 owner 本人、或撤完 bot 就没有管理员了，会被拒绝"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"值班群即问即答、不用选仓库"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/oncall bind ~/projects/foo"}),"，见 ",(0,n.jsx)(s.a,{href:"/oncall.html",children:"Oncall 模式"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"在网页上批量授权"}),(0,n.jsx)(s.td,{children:"Dashboard「群组管理」→ 该群「管理」→「成员权限」标签页，见下图"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"/grant"}),"、",(0,n.jsx)(s.code,{children:"/revoke"})," 只有 owner / 管理员能用。被授权的人（访客）只能对话。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/permissions-group-member-access.png",alt:"Dashboard 群组管理里的「成员权限」标签页"})}),`
`,(0,n.jsx)(s.p,{children:"「成员权限」页可以："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"授权所选"}),"：多选成员（一次最多 50 人），可选消息额度和有效期。写入前会实时确认对方还在群里。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"整群授权 / 取消整群授权"}),"：等同于群里发裸 ",(0,n.jsx)(s.code,{children:"/grant"})," / ",(0,n.jsx)(s.code,{children:"/revoke"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"封禁 / 解封"}),"：把某人加入或移出黑名单，见 ",(0,n.jsx)(s.a,{href:"#%E9%BB%91%E5%90%8D%E5%8D%95-blockedusers",children:"黑名单"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"授权是按「机器人视角」写的。群里有多个 bot 时，先在顶部「机器人视角」里选好是给哪个 bot 授权。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"授权方式一览",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#授权方式一览",children:"#"}),"授权方式一览"]}),`
`,(0,n.jsx)(s.p,{children:"从「只给几个人」到「谁都能用」，一共这几层："}),`





































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"方式"}),(0,n.jsx)(s.th,{children:"谁能用"}),(0,n.jsx)(s.th,{children:"范围"}),(0,n.jsx)(s.th,{children:"额度 / 有效期"}),(0,n.jsx)(s.th,{children:"操作权"}),(0,n.jsx)(s.th,{children:"怎么开"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"管理员"})," ",(0,n.jsx)(s.code,{children:"allowedUsers"})]}),(0,n.jsx)(s.td,{children:"名单里的人"}),(0,n.jsx)(s.td,{children:"这个 bot 的所有群和私聊"}),(0,n.jsx)(s.td,{children:"长期有效"}),(0,n.jsx)(s.td,{children:"对话 + 操作"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"botmux setup"}),"、编辑 ",(0,n.jsx)(s.code,{children:"bots.json"}),"、",(0,n.jsx)(s.code,{children:"/botconfig set allowedUsers"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"本群访客"})," ",(0,n.jsx)(s.code,{children:"chatGrants"})]}),(0,n.jsx)(s.td,{children:"被点名的人（真人或 bot）"}),(0,n.jsx)(s.td,{children:"只在授权的那个群（话题群对全部话题生效）"}),(0,n.jsx)(s.td,{children:"默认 3 条 / 1 小时，批准时可改"}),(0,n.jsx)(s.td,{children:"仅对话"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"@bot /grant @某人"})," 授权卡、Dashboard 成员权限；给群里的 bot 授权可用 ",(0,n.jsx)(s.a,{href:"#grant-chat-cli",children:(0,n.jsx)(s.code,{children:"botmux grant chat"})})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"全局访客"})," ",(0,n.jsx)(s.code,{children:"globalGrants"})]}),(0,n.jsx)(s.td,{children:"被点名的人"}),(0,n.jsx)(s.td,{children:"任意群"}),(0,n.jsx)(s.td,{children:"同上"}),(0,n.jsx)(s.td,{children:"仅对话"}),(0,n.jsx)(s.td,{children:"owner 发起的授权卡上点「全局授权对话」"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"整群放开"})," ",(0,n.jsx)(s.code,{children:"allowedChatGroups"})]}),(0,n.jsxs)(s.td,{children:["群里",(0,n.jsx)(s.strong,{children:"所有人"}),"（退群自动失效，新人进群立即可用）"]}),(0,n.jsx)(s.td,{children:"一个群"}),(0,n.jsx)(s.td,{children:"不限额、不过期，直到收回"}),(0,n.jsx)(s.td,{children:"仅对话"}),(0,n.jsxs)(s.td,{children:["群里裸 ",(0,n.jsx)(s.code,{children:"/grant"}),"、Dashboard「整群授权」"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"Oncall 群"})}),(0,n.jsx)(s.td,{children:"群里所有人"}),(0,n.jsx)(s.td,{children:"一个群"}),(0,n.jsx)(s.td,{children:"永远放行、永远不限额"}),(0,n.jsx)(s.td,{children:"仅对话；新话题直接进绑定目录，不用选仓库"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/oncall bind <目录>"}),"、Dashboard oncall 开关"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"私聊全开"})," ",(0,n.jsx)(s.code,{children:"p2pOpen"})]}),(0,n.jsx)(s.td,{children:"飞书应用「可用范围」内的所有人"}),(0,n.jsx)(s.td,{children:"只限私聊"}),(0,n.jsx)(s.td,{children:"—"}),(0,n.jsx)(s.td,{children:"仅对话"}),(0,n.jsxs)(s.td,{children:["Dashboard「Bot 配置」、",(0,n.jsx)(s.code,{children:"bots.json"}),"、",(0,n.jsx)(s.code,{children:"/botconfig set p2pOpen on"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"开放模式"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"任何人"})}),(0,n.jsx)(s.td,{children:"全部"}),(0,n.jsx)(s.td,{children:"—"}),(0,n.jsx)(s.td,{children:"对话 + 操作"}),(0,n.jsxs)(s.td,{children:["以上名单",(0,n.jsx)(s.strong,{children:"一个都没配"}),"时的兜底状态，不建议长期这样用"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"补充说明："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["正常 onboarding 创建的 bot 都会把 owner 写进 ",(0,n.jsx)(s.code,{children:"allowedUsers"}),"，所以默认是",(0,n.jsx)(s.strong,{children:"限制态"}),"：只有名单里的人能用。"]}),`
`,(0,n.jsxs)(s.li,{children:["只配了 ",(0,n.jsx)(s.code,{children:"p2pOpen"})," 而没配管理员，也算限制态：群聊不会被放开，也没人能执行管理操作。"]}),`
`,(0,n.jsxs)(s.li,{children:["同团队的 bot 和平台团队成员另有信任规则，见 ",(0,n.jsx)(s.a,{href:"/roles.html",children:"角色与团队"}),"。同一台机器上的 bot 见下文 ",(0,n.jsx)(s.a,{href:"#%E5%90%8C%E6%9C%BA-bot%E7%AE%A1%E7%90%86%E5%91%BD%E4%BB%A4%E4%B8%8E%E7%82%B9%E5%90%8D%E6%8E%88%E6%9D%83-trustsameownerbots",children:"同机 Bot"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["访客授权（本群 / 全局）和它们的额度、有效期存在本地授权库 ",(0,n.jsx)(s.code,{children:"grants.sqlite"})," 里，不在 ",(0,n.jsx)(s.code,{children:"bots.json"}),"。过期的授权每小时自动清理一次。字段细节见 ",(0,n.jsx)(s.a,{href:"/bots-json.html#%E6%9D%83%E9%99%90%E4%B8%8E%E6%8E%88%E6%9D%83",children:"bots.json 配置"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"会议助手另有一个默认关闭的「邀请人管理本场会议」开关（Dashboard「全局设置 → 会议监听 → 会议角色预设 → 按 Bot 的会议开关」）。它只让邀请人管理自己邀请的那场会议，不给 bot 的任何其它权限。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"入群不等于授权",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#入群不等于授权",children:"#"}),"入群不等于授权"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"把 bot 拉进一个群，不会自动给这个群开权限。"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"限制态 bot"}),"（配了 owner / 管理员名单，onboarding 创建的都是）：不在名单里的人 @ bot 会被",(0,n.jsx)(s.strong,{children:"挡住"}),"，bot 自动给 owner 发一张",(0,n.jsx)(s.a,{href:"#%E6%8E%88%E6%9D%83%E7%94%B3%E8%AF%B7%E5%8D%A1",children:"授权申请卡"}),"。owner 点一下批准，对方就能用了。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"只有什么名单都没配的开放模式 bot"})," 才是谁都能用。这是兜底状态，跟「拉进群」无关。"]}),`
`,(0,n.jsxs)(s.li,{children:["「进群自动开工」（",(0,n.jsx)(s.code,{children:"autoStartOnGroupJoin"}),"）也不是授权。它还有一道闸：群里至少要有一名管理员，bot 才会自动建会话。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"想控制「谁能把 bot 拉进群」，要在飞书开放平台侧设置（应用可用范围、群添加权限）。"}),`
`,(0,n.jsxs)(s.h2,{id:"授权申请卡",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#授权申请卡",children:"#"}),"授权申请卡"]}),`
`,(0,n.jsx)(s.p,{children:"限制态 bot 下，没有权限的人在群里明确 @ bot 时，bot 会自动给 owner 发一张申请卡："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["卡上可以点「",(0,n.jsx)(s.strong,{children:"授权本群对话"}),"」或「",(0,n.jsx)(s.strong,{children:"拒绝"}),"」，额度和有效期在卡上直接改。"]}),`
`,(0,n.jsxs)(s.li,{children:["owner 自己发 ",(0,n.jsx)(s.code,{children:"@bot /grant @某人"})," 弹出的卡，还多一个「",(0,n.jsx)(s.strong,{children:"全局授权对话"}),"」按钮（任意群都能用）。"]}),`
`,(0,n.jsxs)(s.li,{children:["批准后，",(0,n.jsx)(s.strong,{children:"触发申请的那条消息"}),"会自动重新送进会话，对方不用再发一遍。"]}),`
`,(0,n.jsx)(s.li,{children:"daemon 重启后，还没处理的申请卡照样能点。"}),`
`,(0,n.jsx)(s.li,{children:"有效期或额度用完，授权自动收回。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"申请人在等待期间又来找 bot 会怎样："}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"情况"}),(0,n.jsx)(s.th,{children:"申请人看到什么"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"卡片就回复在 ta 自己的消息下"}),(0,n.jsx)(s.td,{children:"不再额外回话，卡片本身就说明在等管理员。这期间发的新消息不会处理"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"卡片转去了 owner 私聊（见下）"}),(0,n.jsx)(s.td,{children:"一句「还在等管理员确认」，同一张卡只提示一次。这条消息不处理，批准后请重新发"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"被拒绝后 10 分钟内"}),(0,n.jsx)(s.td,{children:"一句「没有通过」，同一次拒绝只提示一次。过了 10 分钟再找 bot，会重新发卡"})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"几个特殊情况："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关掉自动发卡"}),"：Dashboard「Bot 配置 → 授权与额度 → 未授权 @ 自动弹授权卡」（",(0,n.jsx)(s.code,{children:"autoGrantRequestCards"}),"，默认开）。关掉后照样拦截，只是不发卡、不提示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"私聊被挡默认是静默的"}),"：私聊里没有 owner，把卡回给陌生人既没法点、还会暴露 owner，所以不发。想让对方知道去哪儿找 bot，可以配 ",(0,n.jsx)(s.code,{children:"p2pDeniedReply"}),"（Dashboard「Bot 配置 → 授权与额度 → 私聊被挡时回一句」，或 ",(0,n.jsx)(s.code,{children:"/botconfig set p2pDeniedReply <文案>"}),"）：只回这句话，不放行、不开会话；同一个人 24 小时最多一次（daemon 重启后重新算），发送失败会在对方下一条消息时再试。Linux 将系统休眠时间计入这 24 小时；其他平台使用运行时的单调时钟，休眠期间可能暂停计时。开了下面的「申请卡转投」且没有关闭「未授权 @ 自动弹授权卡」时，按申请流程走，不再回这句；若申请卡被关闭（",(0,n.jsx)(s.code,{children:"autoGrantRequestCards=false"}),"），仍回这句。多副本模式（",(0,n.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),"）下不发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"被拉黑的人"}),"不会触发申请卡。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"申请卡转投-owner-私聊",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#申请卡转投-owner-私聊",children:"#"}),"申请卡转投 owner 私聊"]}),`
`,(0,n.jsxs)(s.p,{children:["开关是 ",(0,n.jsx)(s.code,{children:"grantRequestToOwnerDm"}),"，默认关闭。适合 owner 不想进群、或者经常有人私聊 bot 的场景。"]}),`
`,(0,n.jsxs)(s.p,{children:["打开后，当会话里",(0,n.jsx)(s.strong,{children:"没有任何管理员能点卡"}),"时，申请卡改发到主 owner 的私聊："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["群里查不到管理员（比如关了「进群自动拉 owner」",(0,n.jsx)(s.code,{children:"autoInviteOwnerOnGroupAdd"}),"，owner 不在群里），或者"]}),`
`,(0,n.jsx)(s.li,{children:"私聊被挡。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"具体行为："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"申请人只收到一句中性回执，不会看到 owner 是谁。owner 批准或拒绝后，结果会回告到原会话。"}),`
`,(0,n.jsx)(s.li,{children:"额度用完后，对方再发消息会自动重新申请。"}),`
`,(0,n.jsx)(s.li,{children:"群里有管理员，或者查群成员失败，仍按原来的方式在群里发卡。"}),`
`,(0,n.jsx)(s.li,{children:"防刷屏：每个 owner 每小时最多收 20 张转投卡（发送失败不算）。超出或发送失败时这次不发卡，下一条消息再试。"}),`
`,(0,n.jsxs)(s.li,{children:["群聊每次都要查一下群成员（缓存 60 秒）。应用缺群成员读取权限（",(0,n.jsx)(s.code,{children:"im:chat.members:read"}),"），或群超过 2000 人拿不到完整名单时，按原来的方式在群里发卡。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["开启方式：Dashboard「Bot 配置 → 授权与额度 → 申请卡转投 owner 私聊」、",(0,n.jsx)(s.code,{children:"bots.json"}),"，或 ",(0,n.jsx)(s.code,{children:"/botconfig set grantRequestToOwnerDm on"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"黑名单-blockedusers",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#黑名单-blockedusers",children:"#"}),"黑名单 ",(0,n.jsx)(s.code,{children:"blockedUsers"})]}),`
`,(0,n.jsxs)(s.p,{children:["黑名单按",(0,n.jsx)(s.strong,{children:"发送者"}),"一票否决，在 Dashboard「Bot 配置」里维护，也可以在群组「成员权限」页直接点「封禁」。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["群聊、私聊",(0,n.jsx)(s.strong,{children:"都生效"}),"。被拉黑的人在 oncall 群、整群放开的群、团队群里一样被挡，换个群也没用。"]}),`
`,(0,n.jsxs)(s.li,{children:["被拉黑的人被挡时",(0,n.jsx)(s.strong,{children:"不会"}),"给 owner 发申请卡，免得一直打扰。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"owner / 管理员不能被拉黑"}),"，写入时直接拒绝，防止把自己锁在外面。"]}),`
`,(0,n.jsxs)(s.li,{children:["黑名单只管对话权。",(0,n.jsx)(s.a,{href:"/bots-json.html#message-listener",children:"消息监听"}),"（让 bot 按规则自动盯消息）有自己的匹配范围，不受黑名单影响。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"进阶调整默认值和命令权限",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进阶调整默认值和命令权限",children:"#"}),"进阶：调整默认值和命令权限"]}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"想做什么"}),(0,n.jsx)(s.th,{children:"配置"}),(0,n.jsx)(s.th,{children:"在哪改"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"改授权卡的默认有效期"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"grantDefaultDurationMs"}),"，可选 1 小时 / 8 小时 / 1 天 / 7 天，默认 1 小时"]}),(0,n.jsx)(s.td,{children:"Dashboard「Bot 配置 → 授权与额度 → 默认授权时长」"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"改授权卡的默认条数"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"messageQuota.defaultLimit"}),"，1–1000，默认 3。只影响访客，oncall 群永远不限额；",(0,n.jsx)(s.code,{children:"/grant @某人 N"})," 照样用 N"]}),(0,n.jsx)(s.td,{children:"同上「消息额度覆盖」"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"访客只能聊天，不能用任何斜杠命令"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"restrictGrantCommands: true"}),"。只约束靠本群 / 全局访客授权进来的人；owner、管理员、oncall 群、整群放开的成员不受影响"]}),(0,n.jsxs)(s.td,{children:["同上「限制被授权人只能纯对话」，或 ",(0,n.jsx)(s.code,{children:"/botconfig set restrictGrantCommands on"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"让能对话的人也能用某些 botmux 命令"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"canTalkDaemonCommands"}),"，例如 ",(0,n.jsx)(s.code,{children:"/status /help"}),"。只认 botmux 自己处理的命令，写错或透传命令会被忽略。",(0,n.jsx)(s.code,{children:"/cd"}),"、",(0,n.jsx)(s.code,{children:"/restart"})," 这类会改状态的命令请谨慎放开"]}),(0,n.jsxs)(s.td,{children:["Dashboard「Bot 配置 → Slash 命令 → canTalk 可用的 daemon 命令」，或 ",(0,n.jsx)(s.code,{children:"/botconfig set canTalkDaemonCommands /status,/help"})]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"/grant"}),"、",(0,n.jsx)(s.code,{children:"/revoke"})," 不受 ",(0,n.jsx)(s.code,{children:"canTalkDaemonCommands"})," 影响，始终只有管理员能用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"同机-bot管理命令与点名授权-trustsameownerbots",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#同机-bot管理命令与点名授权-trustsameownerbots",children:"#"}),"同机 Bot：管理命令与点名授权 ",(0,n.jsx)(s.code,{children:"trustSameOwnerBots"})]}),`
`,(0,n.jsxs)(s.p,{children:["「同机 Bot」指同一台机器、同一份 ",(0,n.jsx)(s.code,{children:"bots.json"})," 里的其它 bot。它们本来就能互相对话。如果对方 bot 的 ",(0,n.jsx)(s.strong,{children:"owner 和本 bot 是同一个人"}),"，还多三项能力（默认开启）："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"没认出也能对话"}),"：本 bot 还没学到它的身份时，它的消息也直接放行、不弹授权卡。比如它在话题群里不 @ 直接发顶层消息，而本 bot 开了 ",(0,n.jsx)(s.code,{children:"autoStartOnNewTopic"}),"。因此 ",(0,n.jsx)(s.code,{children:"botmux create-group"})," 建群时，同 owner 的同机 bot 之间不再写两两本群授权（owner 不同的照写）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"执行管理命令"}),"：可以对本 bot 执行 ",(0,n.jsx)(s.code,{children:"/cd"}),"、",(0,n.jsx)(s.code,{children:"/repo"}),"、",(0,n.jsx)(s.code,{children:"/restart"}),"、",(0,n.jsx)(s.code,{children:"/close"})," 等管理命令，和跨部署的团队 bot 同权。",(0,n.jsx)(s.code,{children:"/botconfig"}),"、",(0,n.jsx)(s.code,{children:"/dashboard"}),"、",(0,n.jsx)(s.code,{children:"/term"})," 这类只认管理员名单的命令不受影响。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"点名授权"}),"：它在群里 @ 本 bot 时，同一条消息里被它 @ 的其他人自动获得",(0,n.jsx)(s.strong,{children:"本群对话授权"}),"，和 owner 在授权卡上点「授权本群对话」效果一样（只能对话，额度 / 有效期取授权卡默认值，",(0,n.jsx)(s.code,{children:"restrictGrantCommands"})," 照常生效）。结果卡回在那条消息下，@ 被授权的真人（被 @ 的其它 bot 只显示名字，不发通知）。已经能对话的人、@所有人、发送方自己和黑名单用户会跳过；只在群聊生效。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"怎么判断："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"是不是同机 Bot"}),"：看飞书在消息上标注的 union_id，必须精确对上本机 ",(0,n.jsx)(s.code,{children:"bots.json"})," 里唯一一个其它应用（",(0,n.jsx)(s.code,{children:"apiOnly"})," 除外），不看显示名。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"是不是同一个 owner"}),"：对方 bot 的",(0,n.jsx)(s.strong,{children:"每个"}),"管理员都必须也是本 bot 的管理员。对方多一个本 bot 不认的管理员就不算，否则那个人能借对方 bot 操作本 bot。两边管理员可以写成不同形式（邮箱、手机号、",(0,n.jsx)(s.code,{children:"on_"}),"、",(0,n.jsx)(s.code,{children:"ou_"}),"），会各自换成 union_id 再比；有管理员换不出 union_id（比如应用缺通讯录读取权限）也不算。改了管理员后约 30 秒内重新生效。"]}),`
`,(0,n.jsx)(s.li,{children:"能驱动对方 bot 的人（它的访客、它 oncall 群里的人），也可能借它驱动本 bot。这是 bot 之间互信本身的性质；不接受就关掉开关。"}),`
`,(0,n.jsx)(s.li,{children:"一台机器托管多个人的 bot 时，owner 不同的同机 bot 仍然只能对话。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["关闭方式：Dashboard「Bot 配置 → 授权与额度 → 信任同一 owner 的同机 Bot」、",(0,n.jsx)(s.code,{children:"bots.json"})," 写 ",(0,n.jsx)(s.code,{children:"trustSameOwnerBots: false"}),"，或 ",(0,n.jsx)(s.code,{children:"/botconfig set trustSameOwnerBots off"}),"。关闭后所有同机 bot 都只能对话（用 ",(0,n.jsx)(s.code,{children:"/repo"})," 选仓库不受影响）。如果在已有群里关掉它，之前没被认出的那对 bot 没有历史本群授权可用，需要重新 ",(0,n.jsx)(s.code,{children:"/grant"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"delegate-on-mention",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#delegate-on-mention",children:"#"}),"@ 交接时带上发起人身份（",(0,n.jsx)(s.code,{children:"delegateOnMention"}),"）"]}),`
`,(0,n.jsx)(s.p,{children:"上面的互信解决「同机 Bot 能不能互相操作」；这一项解决「交接过去以后用谁的身份干活」。"}),`
`,(0,n.jsxs)(s.p,{children:["本 Bot 在",(0,n.jsx)(s.strong,{children:"真人直接发起的一轮"}),"里用 ",(0,n.jsx)(s.code,{children:"botmux send --mention"})," 把活交给同一台机器上的另一个 Bot 时，对方调用 ",(0,n.jsx)(s.code,{children:"lark-cli"})," / ",(0,n.jsx)(s.code,{children:"bytedcli"})," 会以",(0,n.jsx)(s.strong,{children:"这位发起人"}),"的身份进行，而不是对方 Bot 自己或本机登录态。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"默认开"}),"，但只有发起方 Bot 自己开了",(0,n.jsx)(s.a,{href:"/bots-json.html#trigger-user-auth",children:"按触发人身份调用 CLI"}),"（",(0,n.jsx)(s.code,{children:"enabled"})," 为 ",(0,n.jsx)(s.code,{children:"true"})," 且 ",(0,n.jsx)(s.code,{children:"tools"})," 不为空）才生效：自己都不按发起人身份调用，就没有经过验证的发起人可以交出去。"]}),`
`,(0,n.jsx)(s.li,{children:"接收方也要开按触发人身份调用 CLI，并且仍会校验这个人能不能和它对话、是不是在群里。"}),`
`,(0,n.jsxs)(s.li,{children:["只在同机 Bot 之间生效，跨机器的 Bot 拿不到。",(0,n.jsx)(s.code,{children:"botmux dispatch"})," 派活不受这个开关影响，见",(0,n.jsx)(s.a,{href:"/multi-topic.html#%E8%BF%9B%E9%98%B6%E6%B4%BE%E6%B4%BB%E6%97%B6%E7%94%A8%E8%B0%81%E7%9A%84%E8%BA%AB%E4%BB%BD",children:"派活时用谁的身份"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["关闭：Dashboard「Bot 配置 → 权限与安全 → 按触发人鉴权」里取消「@ 同机 Bot 交接时带上发起人身份」，或在 ",(0,n.jsx)(s.code,{children:"triggerUserAuth"})," 里加 ",(0,n.jsx)(s.code,{children:'"delegateOnMention": false'}),"。关掉后，@ 交接的那一轮对方没有可用的发起人。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"委托授权-bot-grantdelegatebots",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#委托授权-bot-grantdelegatebots",children:"#"}),"委托授权 bot ",(0,n.jsx)(s.code,{children:"grantDelegateBots"})]}),`
`,(0,n.jsxs)(s.p,{children:["这是同机 Bot 之外的",(0,n.jsx)(s.strong,{children:"第二种委托来源"}),"：owner 手动列出信任的外部 bot。两者互不影响。点名授权的效果和上一节完全一样，区别只在「谁算委托方」。"]}),`
`,(0,n.jsx)(s.p,{children:"典型场景：外部平台用自己的 bot 建群，再发一张 @ 本 bot 的开场卡，卡里同时 @ 提需求的人。限制态下这个人接着 @ 本 bot 会被挡住，要等 owner 手动批准。把平台 bot 加进名单，这一步就省掉了。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["名单里填受信 bot 的 open_id（本 bot 视角下的 ",(0,n.jsx)(s.code,{children:"ou_…"}),"）或 app_id（",(0,n.jsx)(s.code,{children:"cli_…"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:["名单里的 bot 在群里 ",(0,n.jsx)(s.strong,{children:"@ 本 bot"})," 时，同一条消息里被它 @ 的其他人自动获得",(0,n.jsx)(s.strong,{children:"本群对话授权"}),"：只能对话，额度 / 有效期取授权卡默认值，",(0,n.jsx)(s.code,{children:"restrictGrantCommands"})," 照常生效。"]}),`
`,(0,n.jsx)(s.li,{children:"结果卡回在那条消息下，@ 被授权的真人（其它 bot 只显示名字，避免误唤醒）。"}),`
`,(0,n.jsx)(s.li,{children:"会跳过：已经能对话的人、发送方自己、@所有人、黑名单用户；私聊不触发。委托 bot 自己被拉黑时整条跳过。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"信任边界"}),"：这等于把「本群谁能和本 bot 对话」的点名权交给名单里的 bot。它不能给管理权，不能改 ",(0,n.jsx)(s.code,{children:"allowedUsers"})," / ",(0,n.jsx)(s.code,{children:"allowedChatGroups"})," / ",(0,n.jsx)(s.code,{children:"globalGrants"}),"，授权也只限它发消息的那个群。只放你完全信任的平台 bot。"]}),`
`,(0,n.jsx)(s.li,{children:"默认是空名单，行为和不配一样。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["配置方式：Dashboard「Bot 配置 → 授权与额度 → 委托授权的外部 Bot 名单」、",(0,n.jsx)(s.code,{children:"bots.json"})," 的 ",(0,n.jsx)(s.code,{children:"grantDelegateBots"}),"，或 ",(0,n.jsx)(s.code,{children:"/botconfig set grantDelegateBots ou_xxx,cli_yyy"}),"（",(0,n.jsx)(s.code,{children:"/botconfig unset grantDelegateBots"})," 清空）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"grant-chat-cli",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grant-chat-cli",children:"#"}),"用命令给群里的 Bot 授权 ",(0,n.jsx)(s.code,{children:"botmux grant chat"})]}),`
`,(0,n.jsxs)(s.p,{children:["想在脚本里让某个 bot 在",(0,n.jsx)(s.strong,{children:"某一个群"}),"里能和本机 bot 对话，用 ",(0,n.jsx)(s.code,{children:"botmux grant chat"}),"。它只写本群访客授权（",(0,n.jsx)(s.code,{children:"chatGrants"}),"），只给对话权。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 推荐：用对方的 App ID，由接收方 bot 自己换成它视角下的 open_id"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"接收"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"方"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-bot"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 已经知道接收方视角下的 open_id"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"接收"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"方"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-open-id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 收回"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" revoke"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"接收"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"方"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-open-id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 查询是否已授权"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" grant"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" readback"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"接收"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"方"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --subject-open-id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"})]})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"参数"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"--bot"})}),(0,n.jsx)(s.td,{children:"接收方 bot，也就是授权后会接收对方消息的那个本机 bot。填完整 App ID、显示名或唯一的 cliId，有歧义会拒绝。它的 daemon 必须在线"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"--chat-id"})}),(0,n.jsxs)(s.td,{children:["群的 ",(0,n.jsx)(s.code,{children:"oc_…"})," ID，只能传一个"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"--subject-bot"})}),(0,n.jsxs)(s.td,{children:["被授权 bot 的 App ID（",(0,n.jsx)(s.code,{children:"cli_…"}),"），可重复。",(0,n.jsx)(s.strong,{children:"只能用于授权"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"--subject-open-id"})}),(0,n.jsxs)(s.td,{children:["被授权 bot 在接收方视角下的 ",(0,n.jsx)(s.code,{children:"ou_…"}),"，可重复"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"使用要点："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"--subject-bot"})," 和 ",(0,n.jsx)(s.code,{children:"--subject-open-id"})," 只能二选一。一次最多 50 个。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"授权"}),"时会实时查一次群里的 bot 成员，每个对象都必须是当前在群里的 bot，有一个不在就整批拒绝，什么都不写。查询失败也直接拒绝，不用历史记录兜底。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"收回"}),"不查群成员，对方 bot 已经退群也能清掉旧授权。收回和查询只接受 ",(0,n.jsx)(s.code,{children:"--subject-open-id"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"查询"}),"只回答你问的那几个对象，不会列出全部授权。"]}),`
`,(0,n.jsxs)(s.li,{children:["用这条命令授权",(0,n.jsx)(s.strong,{children:"不限条数、不过期"}),"，直到收回。如果对方之前有额度或有效期，再授权一次会改成不限。"]}),`
`,(0,n.jsxs)(s.li,{children:["不会改 ",(0,n.jsx)(s.code,{children:"allowedUsers"}),"、",(0,n.jsx)(s.code,{children:"allowedChatGroups"})," 或团队信任，也不给 ",(0,n.jsx)(s.code,{children:"/repo"}),"、",(0,n.jsx)(s.code,{children:"/cd"}),"、",(0,n.jsx)(s.code,{children:"/restart"})," 这类管理命令权。"]}),`
`,(0,n.jsxs)(s.li,{children:["要在跑 daemon 的那台机器上执行，命令会读取本机的 ",(0,n.jsx)(s.code,{children:".dashboard-secret"})," 去调用接收方 daemon。"]}),`
`,(0,n.jsx)(s.li,{children:"成功时 stdout 输出一行 JSON；失败时 stderr 输出错误，退出码非零。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"群聊自由对话与智能体无人自动往返两维度配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#群聊自由对话与智能体无人自动往返两维度配置",children:"#"}),"群聊自由对话与智能体无人自动往返（两维度配置）"]}),`
`,(0,n.jsxs)(s.p,{children:["需要让某个 Bot 在普通飞书群或话题群里放开与",(0,n.jsx)(s.strong,{children:"真人"}),"或",(0,n.jsx)(s.strong,{children:"其他智能体"}),"的自由对话（免申请卡、免个人条数/时长额度），并可控地治理",(0,n.jsx)(s.strong,{children:"无人参与的智能体自动互聊往返"}),"时，可以按两个维度配置："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["Bot 维度默认（",(0,n.jsx)(s.code,{children:"groupChatPolicy"}),"）"]}),"：Dashboard → ",(0,n.jsx)(s.strong,{children:"Bot 配置 → 安全 → 群聊自由对话与智能体往返（Bot 默认）"}),"。仅对当前单个接收 Bot 生效（不是整套部署），覆盖其参与的普通群和话题群，不影响私聊（",(0,n.jsx)(s.code,{children:"p2p"}),"）和私聊会话群（",(0,n.jsx)(s.code,{children:'p2pMode: "group"'}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["单群维度覆盖（",(0,n.jsx)(s.code,{children:"chatGroupChatPolicies[chatId]"}),"）"]}),"：Dashboard → ",(0,n.jsx)(s.strong,{children:"群组 → 管理 → 机器人设置 → 群内对话权限与智能体往返"}),"。优先级高于 Bot 默认，可按项独立选择「继承 Bot 默认」、覆盖（支持从 Bot 默认「自由对话」反向回退到「按原授权规则」），或一键清除恢复继承。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"三个独立配置项："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["群内真人对话（",(0,n.jsx)(s.code,{children:"humans"}),"）"]}),"：",(0,n.jsx)(s.code,{children:"restricted"}),"（按原授权规则，默认）或 ",(0,n.jsx)(s.code,{children:"open"}),"（自由对话，仅对话权、免申请卡与个人额度/时效）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["群内其他智能体对话（",(0,n.jsx)(s.code,{children:"bots"}),"）"]}),"：",(0,n.jsx)(s.code,{children:"restricted"}),"（按原授权规则，默认）或 ",(0,n.jsx)(s.code,{children:"open"}),"（自由对话，仅对话权、免申请卡与个人额度/时效）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["无人智能体自动往返（",(0,n.jsx)(s.code,{children:"botRounds"}),"）"]}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"unlimited"}),"（默认）：不弹轮次确认卡；",(0,n.jsx)(s.strong,{children:"注意"}),"这只关闭软确认，接收端防失控硬熔断 ",(0,n.jsx)(s.code,{children:"botLoopBreaker"}),"（默认同一发送方 30 分钟 100 条）仍独立生效。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"confirm"}),"（开启默认 ",(0,n.jsx)(s.code,{children:"maxRounds: 10"}),"，范围 ",(0,n.jsx)(s.code,{children:"1–1000"}),"）：按「对方发问 + 本 Bot 产生有效最终答复 = 1 轮」计数，按 ",(0,n.jsx)(s.code,{children:"(接收 Bot × 群 × 话题 × 发送方)"})," 隔离（排除过程进度、重复事件、未答复、重放）。前 ",(0,n.jsx)(s.code,{children:"N"})," 轮完整跑完后，第 ",(0,n.jsx)(s.code,{children:"N+1"})," 轮开始前暂存触发消息并只发一张飞书确认卡，获准真人可点「继续 N 轮」（仅重放一次）、「本话题不再提醒」或「停止自动互聊」。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"pause"}),"（开启默认 ",(0,n.jsx)(s.code,{children:"maxRounds: 10"}),"，范围 ",(0,n.jsx)(s.code,{children:"1–1000"}),"）：满 ",(0,n.jsx)(s.code,{children:"N"})," 轮后暂停后续自动回复并发送一次暂停提示。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"关键安全边界："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"仅开放对话权"}),"：自由对话永远不扩张管理/命令/工具权限（",(0,n.jsx)(s.code,{children:"canOperate"})," 仍只认 ",(0,n.jsx)(s.code,{children:"allowedUsers"}),"），遵守 ",(0,n.jsx)(s.code,{children:"blockedUsers"})," 黑名单一票否决与既有 ",(0,n.jsx)(s.code,{children:"@"})," 寻址规则（不会变成监听群里未 ",(0,n.jsx)(s.code,{children:"@"})," 的普通消息）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保留既有记录与未配置现状"}),"：未配置时行为 100% 不变；配置不会改写已有 ",(0,n.jsx)(s.code,{children:"allowedChatGroups"})," / ",(0,n.jsx)(s.code,{children:"chatGrants"})," / ",(0,n.jsx)(s.code,{children:"globalGrants"}),"。如果本群已命中旧版 ",(0,n.jsx)(s.code,{children:"allowedChatGroups"})," 或 ",(0,n.jsx)(s.code,{children:"oncallChats"}),"，单群设置里把自由对话回退到「按原授权规则」只会回到原有规则（不会撤销旧整群授权或封禁）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"真人重置与不撤销授权"}),"：真人对话永不受往返轮次限制；可信真人在该话题正常发一条消息即可清零自动往返计数并解除暂停。触发往返确认或停止",(0,n.jsx)(s.strong,{children:"绝不撤销"}),"任何对话授权。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"独立部署边界"}),"：接收端策略只约束当前 Bot（同机多 Bot 间联动防止连续重复弹卡）；如果对端智能体部署在外部或独立实例上，对端是否接收或计数由对端自身策略控制。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"常见疑问",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见疑问",children:"#"}),"常见疑问"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["oncall 和裸 ",(0,n.jsx)(s.code,{children:"/grant"})," 有什么区别？"]})," 都只给对话权。oncall 还会把群绑定到一个工作目录，新话题跳过选仓库；",(0,n.jsx)(s.code,{children:"/grant"})," 只放开对话，不绑目录。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"怎么只给某人 3 条？"})," ",(0,n.jsx)(s.code,{children:"@bot /grant @某人"})," 弹出的卡默认就是 3 条 / 1 小时；也可以在命令后带数字，或在卡上改。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"每个新成员都要 owner 批吗？"})," 不用。整群放开（裸 ",(0,n.jsx)(s.code,{children:"/grant"}),"）或 oncall 后，群里任何人都能直接用。想保留门槛才用逐人授权和申请卡。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"被授权的人发了消息没反应？"})," 先看 ta 的额度或有效期是不是用完了；再看是不是开了 ",(0,n.jsx)(s.code,{children:"restrictGrantCommands"}),"，而 ta 发的是斜杠命令。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["更多问答见 ",(0,n.jsx)(s.a,{href:"/faq.html",children:"FAQ / 排错"}),"；什么时候必须 @ 机器人见 ",(0,n.jsx)(s.a,{href:"/mention-mode.html",children:"@ 策略"}),"。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...d.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fpermissions.md"]={toc:[{id:"最常用的操作",text:"最常用的操作",depth:2},{id:"授权方式一览",text:"授权方式一览",depth:2},{id:"入群不等于授权",text:"入群不等于授权",depth:2},{id:"授权申请卡",text:"授权申请卡",depth:2},{id:"申请卡转投-owner-私聊",text:"申请卡转投 owner 私聊",depth:3},{id:"黑名单-blockedusers",text:"黑名单 `blockedUsers`",depth:2},{id:"进阶调整默认值和命令权限",text:"进阶：调整默认值和命令权限",depth:2},{id:"同机-bot管理命令与点名授权-trustsameownerbots",text:"同机 Bot：管理命令与点名授权 `trustSameOwnerBots`",depth:2},{id:"delegate-on-mention",text:"@ 交接时带上发起人身份（`delegateOnMention`）",depth:3},{id:"委托授权-bot-grantdelegatebots",text:"委托授权 bot `grantDelegateBots`",depth:2},{id:"grant-chat-cli",text:"用命令给群里的 Bot 授权 `botmux grant chat`",depth:2},{id:"群聊自由对话与智能体无人自动往返两维度配置",text:"群聊自由对话与智能体无人自动往返（两维度配置）",depth:2},{id:"常见疑问",text:"常见疑问",depth:2}],title:"权限与授权",headingTitle:"权限与授权",frontmatter:{}},r.d(s,{},{default:l})}}]);