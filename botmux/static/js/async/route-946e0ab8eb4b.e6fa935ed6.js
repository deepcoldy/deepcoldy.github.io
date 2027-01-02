"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["6t"],{JU(s,e,n){n.N(e);var r=n.r("A"),i=n.r("R");function d(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"-策略mention-mode",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-策略mention-mode",children:"#"}),"@ 策略（mention-mode）"]}),`
`,(0,r.jsxs)(e.p,{children:["在群聊里（普通群和话题群），bot 默认只回应",(0,r.jsx)(e.strong,{children:"明确 @ 它"}),"的消息。「@ 策略」决定什么时候可以不用 @。"]}),`
`,(0,r.jsxs)(e.p,{children:["它只管「这条消息是不是在叫这个 bot」，",(0,r.jsx)(e.strong,{children:"不管权限"}),"：免 @ 不等于免授权，没有对话权的人照样会被拦（见",(0,r.jsx)(e.a,{href:"/permissions.html",children:"权限与授权"}),"）。"]}),`
`,(0,r.jsxs)(e.h2,{id:"先选一个模式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先选一个模式",children:"#"}),"先选一个模式"]}),`



































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"模式"}),(0,r.jsx)(e.th,{children:"Dashboard 里的名字"}),(0,r.jsx)(e.th,{children:"效果"}),(0,r.jsx)(e.th,{children:"适合"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"always"}),"（默认）"]}),(0,r.jsx)(e.td,{children:"必须 @"}),(0,r.jsx)(e.td,{children:"每次都要 @ 本 bot 才回"}),(0,r.jsx)(e.td,{children:"大群，最安静"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"topic"})}),(0,r.jsx)(e.td,{children:"话题内免 @"}),(0,r.jsxs)(e.td,{children:["顶层消息仍要 @；在",(0,r.jsx)(e.strong,{children:"本 bot 已接管的话题"}),"里回复不用再 @"]}),(0,r.jsx)(e.td,{children:"话题里反复追问"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"never"})}),(0,r.jsx)(e.td,{children:"全群免 @"}),(0,r.jsx)(e.td,{children:"群里有对话权的人发什么都回，包括没 @ 的顶层新消息（会直接新建或续接会话）"}),(0,r.jsx)(e.td,{children:"专人专用群、值班群"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"ambient"})}),(0,r.jsx)(e.td,{children:"免 @，让位"}),(0,r.jsxs)(e.td,{children:["和 ",(0,r.jsx)(e.code,{children:"never"})," 一样免 @；但如果消息 ",(0,r.jsx)(e.strong,{children:"@ 了别的成员（人或 bot）而没 @ 本 bot"}),"，就保持安静，因为那是在叫别人"]}),(0,r.jsx)(e.td,{children:"多 bot / 多人协作群里的「默认应答者」"})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"补充两点："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"@所有人"})," 不算「叫别人」，",(0,r.jsx)(e.code,{children:"ambient"})," 下照样回应。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"topic"})," 模式下，在话题里回复时如果只 @ 了别人，bot 同样会让路。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"怎么设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么设置",children:"#"}),"怎么设置"]}),`
`,(0,r.jsxs)(e.p,{children:["@ 策略有两层，",(0,r.jsx)(e.strong,{children:"群级设置优先"}),"："]}),`




















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"层级"}),(0,r.jsx)(e.th,{children:"作用范围"}),(0,r.jsx)(e.th,{children:"在哪改"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Bot 默认"}),(0,r.jsx)(e.td,{children:"这个 bot 所在的所有群聊（普通群和话题群）"}),(0,r.jsxs)(e.td,{children:["Dashboard「Bot 配置 → 会话 → 群聊回复条件」，或 ",(0,r.jsx)(e.a,{href:"/bots-json.html",children:"bots.json"})," 的 ",(0,r.jsx)(e.code,{children:"regularGroupMentionMode"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"单个群"}),(0,r.jsx)(e.td,{children:"只影响当前这个群"}),(0,r.jsxs)(e.td,{children:["在群里发 ",(0,r.jsx)(e.code,{children:"/mention-mode"}),"（写入 bots.json 的 ",(0,r.jsx)(e.code,{children:"chatMentionModes"}),"）"]})]})]})]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.img,{src:"/img/mention-mode-dashboard.png",alt:"Dashboard 的「群聊回复条件」设置"})}),`
`,(0,r.jsxs)(e.h3,{id:"在群里用命令改",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在群里用命令改",children:"#"}),"在群里用命令改"]}),`
`,(0,r.jsx)(e.p,{children:"在群里发（普通群和话题群均可；多 bot 群要 @ 到具体那个 bot）："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /mention-mode status     # 查看当前群用的是哪种"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /mention-mode always"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /mention-mode topic"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /mention-mode never"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /mention-mode ambient"})})]})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["查看（",(0,r.jsx)(e.code,{children:"status"})," 或不带参数）：有对话权即可。"]}),`
`,(0,r.jsxs)(e.li,{children:["修改：需要",(0,r.jsx)(e.strong,{children:"操作权"}),"（owner / ",(0,r.jsx)(e.code,{children:"allowedUsers"}),"）。"]}),`
`,(0,r.jsx)(e.li,{children:"改完立即生效，只影响这个群，不动 bot 默认值。"}),`
`,(0,r.jsxs)(e.li,{children:["把群设成和 bot 默认相同的值，等于「恢复跟随默认」：以后 bot 默认改了，这个群也跟着变。（开了 ",(0,r.jsx)(e.code,{children:"signedChatDefaults"})," 的 bot 例外：设置会原样保存，见文末「可信建群服务」。）"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"哪些群能设",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪些群能设",children:"#"}),"哪些群能设"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"普通群和话题群"}),"都能设："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"私聊：天然不需要 @。"}),`
`,(0,r.jsxs)(e.li,{children:["话题群：同样读取本群 @ 策略（话题内免 @ 续聊、",(0,r.jsx)(e.code,{children:"ambient"})," 让位等在话题群生效）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"/group"})," 建出来的会话群：由 bot 自动管理，拒绝修改。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"为什么设了-always它不--也回",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么设了-always它不--也回",children:"#"}),"为什么设了 always，它不 @ 也回？"]}),`
`,(0,r.jsx)(e.p,{children:"「必须 @」是默认主规则，但还有一组并列的例外，命中任意一条就会回应。觉得「它怎么不听话」时，基本是下面这些情况："}),`




























































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"#"}),(0,r.jsx)(e.th,{children:"情况"}),(0,r.jsx)(e.th,{children:"说明"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"1"}),(0,r.jsx)(e.td,{children:"续接本 bot 的话题回复"}),(0,r.jsx)(e.td,{children:"这条回复所在的话题已经确定是冲着本 bot 来的（比如话题内回复被折回群会话），直接放行"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"2"}),(0,r.jsx)(e.td,{children:"替身触发"}),(0,r.jsx)(e.td,{children:"bot 开了替身模式，消息 @ 了被代答的对象（见下文「替身模式」）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"3"}),(0,r.jsx)(e.td,{children:"消息监听命中"}),(0,r.jsxs)(e.td,{children:["Dashboard「消息监听」里配的",(0,r.jsx)(e.a,{href:"/bots-json.html#message-listener",children:"监听规则"}),"匹配了。这条",(0,r.jsx)(e.strong,{children:"不看 @ 策略，也不走常规对话权限"}),"，监听器有自己的发送者过滤"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"4"}),(0,r.jsxs)(e.td,{children:["模式是 ",(0,r.jsx)(e.code,{children:"never"})]}),(0,r.jsx)(e.td,{children:"bot 默认或本群被设成了全群免 @"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"5"}),(0,r.jsxs)(e.td,{children:["模式是 ",(0,r.jsx)(e.code,{children:"ambient"}),"，且消息没 @ 别人"]}),(0,r.jsx)(e.td,{})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"6"}),(0,r.jsxs)(e.td,{children:["模式是 ",(0,r.jsx)(e.code,{children:"topic"}),"，且消息在本 bot 接管的话题里"]}),(0,r.jsx)(e.td,{})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"7"}),(0,r.jsx)(e.td,{children:"免 @ 斜杠命令"}),(0,r.jsxs)(e.td,{children:["在 Dashboard「Bot 配置 → 会话 → 免@ 斜杠命令」里列出的命令（比如 ",(0,r.jsx)(e.code,{children:"/solve"}),"），在普通群里裸发也会触发。只放开列出的命令，不是全群免 @"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"8"}),(0,r.jsx)(e.td,{children:"内置免 @ 命令"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"/dash"})," 和 ",(0,r.jsx)(e.code,{children:"/dashboard link"})," 在任何群里都不用 @"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"9"}),(0,r.jsx)(e.td,{children:"群负责人"}),(0,r.jsxs)(e.td,{children:["本 bot 被设成了这个群的负责人（默认接待者），群里",(0,r.jsx)(e.strong,{children:"顶层"}),"未 @ 消息由它接。需要先在「Bot 配置 → 会话」里打开「群负责人（默认接待者）」。详见",(0,r.jsx)(e.a,{href:"/slash-commands.html",children:"斜杠命令"}),"里的「群负责人」一节"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"10"}),(0,r.jsx)(e.td,{children:"1 人 1 bot 群"}),(0,r.jsx)(e.td,{children:"群里只有你和这个 bot，默认不用 @。可以关掉，见下一节"})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"几点细节："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["除了消息监听（第 3 条），其它情况都要求发送者",(0,r.jsx)(e.strong,{children:"有对话权"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["第 7、8、9 条也遵守「点名让路」：消息开头先 @ 了别人，bot 不接。但 ",(0,r.jsx)(e.code,{children:"/solve @某人"})," 这种 @ 写在命令后面的，算命令参数，照常触发。"]}),`
`,(0,r.jsxs)(e.li,{children:["多 bot 群里想避免互相抢话，优先用 ",(0,r.jsx)(e.code,{children:"ambient"}),"：谁被点名谁回答。"]}),`
`]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"小提示：发出去才发现忘了 @？用飞书消息菜单里的「修改」补上 @ 本 bot，同样能触发。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"替身模式-某人时由-bot-代答",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#替身模式-某人时由-bot-代答",children:"#"}),"替身模式：@ 某人时由 bot 代答"]}),`
`,(0,r.jsx)(e.p,{children:"替身模式让 bot 当某些人的「替身」：群里有人 @ 了这些人（没 @ bot），bot 会代他们回答。适合值班人、项目负责人这类经常被 @ 提问的人。"}),`
`,(0,r.jsxs)(e.h3,{id:"怎么开",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么开",children:"#"}),"怎么开"]}),`
`,(0,r.jsx)(e.p,{children:"在 Dashboard「Bot 配置 → 会话 → 替身模式」里打开「启用替身触发」，再添加替身对象。保存后立即生效。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"替身对象可以直接填邮箱，保存时会自动解析成本应用的 Open ID；解析失败的会标红，不会存进去。"}),`
`,(0,r.jsxs)(e.li,{children:["也可以直接填 Open ID、User ID 或 Union ID。Open ID 必须属于",(0,r.jsx)(e.strong,{children:"这个 bot 的应用"}),"，别的应用的 Open ID、不在应用通讯录可见范围内的人都会被拒绝。"]}),`
`,(0,r.jsx)(e.li,{children:"开启时至少要有一个能匹配的对象，否则保存不了。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["发消息的人仍然要",(0,r.jsx)(e.strong,{children:"有对话权"}),"，替身模式不放宽权限。想让群里所有人都能 @ 替身对象提问，和 ",(0,r.jsx)(e.a,{href:"/oncall.html",children:"Oncall 模式"}),"一起用。"]}),`
`,(0,r.jsxs)(e.h3,{id:"哪些消息会触发",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪些消息会触发",children:"#"}),"哪些消息会触发"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"只认发送者亲手 @ 的文字和富文本消息。转发的卡片、合并转发里带出来的 @ 不算。"}),`
`,(0,r.jsxs)(e.li,{children:["@ 了替身对象，但正文以 ",(0,r.jsx)(e.code,{children:"/"})," 开头（斜杠命令）的，不触发；命令里的 @ 视为命令参数，消息照常按普通路径处理。"]}),`
`,(0,r.jsxs)(e.li,{children:["配了「触发关键词」时，还要求正文包含任意一个关键词，否则不代答，且这条消息不再走任何其他兜底（已有会话、免 @、单人群都不接话），相当于当作没看到（详见下文 ",(0,r.jsx)(e.code,{children:"keywords"}),"）。"]}),`
`,(0,r.jsx)(e.li,{children:"普通群：替身回合进这个群的群会话，回复挂在触发消息下面。"}),`
`,(0,r.jsx)(e.li,{children:"话题群：替身回合进该话题自己的会话（没有就新开一个），回复留在原话题里。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"配置项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置项",children:"#"}),"配置项"]}),`
`,(0,r.jsxs)(e.p,{children:["Dashboard 里的每一项都对应 ",(0,r.jsx)(e.a,{href:"/bots-json.html",children:"bots.json"})," 里这个 bot 条目的 ",(0,r.jsx)(e.code,{children:"substituteMode"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "substituteMode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "targets"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"openId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ou_example"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "值班同学"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "keywords"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"独立卡"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "disclosure"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prefix"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "replyMode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "thread"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "chats"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" []"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "excludedChats"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"oc_example"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "topicGroups"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "topicActiveSessionTrigger"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "disableControlCard"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`






































































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"字段"}),(0,r.jsx)(e.th,{children:"Dashboard 里的名字"}),(0,r.jsx)(e.th,{children:"含义"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"enabled"})}),(0,r.jsx)(e.td,{children:"启用替身触发"}),(0,r.jsx)(e.td,{children:"总开关。关掉时替身对象等配置会保留，下次打开不用重填"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"targets"})}),(0,r.jsx)(e.td,{children:"替身对象"}),(0,r.jsxs)(e.td,{children:["被代答的人或机器人。每项写 ",(0,r.jsx)(e.code,{children:"openId"})," / ",(0,r.jsx)(e.code,{children:"userId"})," / ",(0,r.jsx)(e.code,{children:"unionId"})," 之一，机器人也可以只写 ",(0,r.jsx)(e.code,{children:"appId"}),"（见下文）；",(0,r.jsx)(e.code,{children:"name"})," 是给 AI 看的显示名（可选）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"ignoreMentionsBetweenTargets"})}),(0,r.jsx)(e.td,{children:"替身互 @ 静默"}),(0,r.jsx)(e.td,{children:"默认关闭。开启后，真人替身只 @ 其他真人替身时保持静默，包括群里已有会话的情况。 身份按当前应用的飞书 ID 匹配。建议在管理界面用邮箱保存替身，以便同时取得 Open ID；历史消息无法核对身份时沿用原有路由。"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"ignoredSenderOpenIds"})}),(0,r.jsx)(e.td,{children:"免触发发送人"}),(0,r.jsx)(e.td,{children:"名单中的发送人 @ 替身对象时保持静默。填写本应用的 Open ID，管理界面也支持输入邮箱并在保存时解析。列入名单不会成为替身。两条规则都优先放行直接 @ 本机器人的消息。"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"keywords"})}),(0,r.jsx)(e.td,{children:"触发关键词（可选）"}),(0,r.jsxs)(e.td,{children:["字符串数组，留空或省略表示「@ 替身对象即触发」。填写后，同一条消息必须既 @ 替身对象、正文又包含其中任意一个关键词才代答；大小写不敏感的子串匹配，只看本条消息亲手输入的文字和富文本，不含 @ 名称、引用/转发或历史消息，正文解析不出来时按不命中处理。",(0,r.jsx)(e.strong,{children:"关键词未命中时整条消息直接丢弃、bot 不接话，不会再落到已有会话、免 @ 或单人群等任何兜底"}),"（直接 @ 机器人本身、或正文以 ",(0,r.jsx)(e.code,{children:"/"})," 开头的斜杠命令除外）。Dashboard 里用换行、逗号或分号分隔"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"disclosure"})}),(0,r.jsx)(e.td,{children:"披露方式"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"prefix"}),"（默认）：要求 AI 回答时说明自己在替谁回答；",(0,r.jsx)(e.code,{children:"none"}),"：不额外要求说明"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"replyMode"})}),(0,r.jsx)(e.td,{children:"回复方式"}),(0,r.jsxs)(e.td,{children:["只影响普通群。",(0,r.jsx)(e.code,{children:"thread"}),"（默认）：在触发消息下开话题回复；",(0,r.jsx)(e.code,{children:"quote"}),"：引用触发消息回复，不开新话题"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"chats"})}),(0,r.jsx)(e.td,{children:"生效群聊"}),(0,r.jsx)(e.td,{children:"白名单。留空表示所有群都生效；填了就只在这些群触发"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"excludedChats"})}),(0,r.jsx)(e.td,{children:"黑名单群聊"}),(0,r.jsxs)(e.td,{children:["列出的群里永不触发，群内 ",(0,r.jsx)(e.code,{children:"/substitute on"})," 也打不开。同时出现在白名单和黑名单里的群，以黑名单为准"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"topicGroups"})}),(0,r.jsx)(e.td,{children:"话题群支持"}),(0,r.jsxs)(e.td,{children:["默认开。设为 ",(0,r.jsx)(e.code,{children:"false"})," 后只在普通群生效"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"topicActiveSessionTrigger"})}),(0,r.jsx)(e.td,{children:"已有活跃会话的话题里也触发"}),(0,r.jsxs)(e.td,{children:["默认开。设为 ",(0,r.jsx)(e.code,{children:"false"})," 后，话题里已有本 bot 的会话时，@ 替身对象视为转交给别人，bot 保持安静"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"disableControlCard"})}),(0,r.jsx)(e.td,{children:"发送 owner 控制卡片"}),(0,r.jsxs)(e.td,{children:["普通群的替身会话启动后，默认私信 owner / ",(0,r.jsx)(e.code,{children:"allowedUsers"})," 一张控制卡（打开终端、重启、关闭）。设为 ",(0,r.jsx)(e.code,{children:"true"})," 不发。话题群照常有流式卡片，不另发"]})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"几点注意："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["手写 bots.json 时，",(0,r.jsx)(e.code,{children:"targets"})," 里",(0,r.jsx)(e.strong,{children:"只写邮箱匹配不到人"}),"：飞书的 @ 里不带邮箱。邮箱只会被当作备注保留；如果开着替身模式、却没有一个对象带 ",(0,r.jsx)(e.code,{children:"openId"})," / ",(0,r.jsx)(e.code,{children:"userId"})," / ",(0,r.jsx)(e.code,{children:"unionId"})," / ",(0,r.jsx)(e.code,{children:"appId"}),"，整段 ",(0,r.jsx)(e.code,{children:"substituteMode"})," 在加载时会被忽略。需要按邮箱填，请在 Dashboard 里保存，让它解析成 Open ID。"]}),`
`,(0,r.jsxs)(e.li,{children:["手动改完执行 ",(0,r.jsx)(e.code,{children:"botmux restart"})," 生效。"]}),`
`,(0,r.jsx)(e.li,{children:"黑名单群里，@ 替身对象的消息会被直接忽略，不会再走其它免 @ 规则。直接 @ bot 照常回答。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按-app-id-配置机器人替身",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按-app-id-配置机器人替身",children:"#"}),"按 App ID 配置机器人替身"]}),`
`,(0,r.jsxs)(e.p,{children:["想让 bot 替另一个机器人回答，在替身对象里选 ",(0,r.jsx)(e.strong,{children:"App ID"}),"，填 ",(0,r.jsx)(e.code,{children:"cli_..."})," 即可；bots.json 里写成 ",(0,r.jsx)(e.code,{children:'{ "appId": "cli_example" }'}),"。不用再填 Open ID、群 ID，也不按显示名匹配。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"文字和富文本里的 @ 都认。真人发的、有对话权的机器人发的都会触发。"}),`
`,(0,r.jsxs)(e.li,{children:["生效群聊、黑名单、本群 ",(0,r.jsx)(e.code,{children:"/substitute off"}),"、触发关键词、活跃话题这些规则，和按 Open ID 配置的替身一样；被拦下的消息同样不再走其它兜底。机器人发来的消息也按这套规则判断，被拦下时不会触发「其他机器人开新话题自动开工」。"]}),`
`,(0,r.jsx)(e.li,{children:"飞书推来的事件里只有接收方视角的 Open ID，bot 会再用「获取指定消息」接口读这条消息，换出 App ID。读取失败、读到的版本与事件不一致、或身份对不上时，这条消息不按 App ID 替身处理。"}),`
`,(0,r.jsx)(e.li,{children:"查询超时、连接重置、网关临时异常（502、503、504）或飞书提示消息正在发送时，只补查失败的一侧，最多一次。两次读取的结果仍须指向同一版本和同一被提及对象。不会用其他消息的身份记录代替本次核验。"}),`
`,(0,r.jsx)(e.li,{children:"机器人发来的替身消息在会话里排队时，轮到它之前会再查一次发送方权限和替身配置；排队期间被撤权、拉黑、关掉替身或改了配置，这条就不再处理。"}),`
`,(0,r.jsxs)(e.li,{children:["保存时只检查格式（大写会转成小写），不检查应用是否存在、是否已入群，也不会为了查名字额外申请权限。手写 bots.json 时格式不对的 ",(0,r.jsx)(e.code,{children:"appId"})," 会在日志里告警并忽略这一项。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"单个群临时开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单个群临时开关",children:"#"}),"单个群临时开关"]}),`
`,(0,r.jsx)(e.p,{children:"替身模式默认在所有生效的群里开着。想在某个群临时关掉，在群里 @ bot 发："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /substitute status     # 查看本群是否开启"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /substitute off        # 本群关闭"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"@bot /substitute on         # 本群重新打开"})})]})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["查看不限人，开关需要",(0,r.jsx)(e.strong,{children:"操作权"}),"（owner / ",(0,r.jsx)(e.code,{children:"allowedUsers"}),"）。"]}),`
`,(0,r.jsx)(e.li,{children:"普通群和话题群都能用，私聊不支持。"}),`
`,(0,r.jsxs)(e.li,{children:["群在黑名单里，或者话题群但 ",(0,r.jsx)(e.code,{children:"topicGroups"})," 关了，命令会直接告诉你本群用不了，不会假装开启成功。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"关掉1-人-1-bot-群免-",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关掉1-人-1-bot-群免-",children:"#"}),"关掉「1 人 1 bot 群免 @」"]}),`
`,(0,r.jsxs)(e.p,{children:["群里只有 1 个人和 1 个 bot 时默认免 @。想让这类群也按 @ 策略走，在对应 bot 的 ",(0,r.jsx)(e.a,{href:"/bots-json.html",children:"bots.json"})," 条目里配置："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "regularGroupMentionMode"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "always"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "soloGroupMentionBypass"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "chatSoloGroupMentionBypass"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_example"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"字段"}),(0,r.jsx)(e.th,{children:"含义"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"soloGroupMentionBypass"})}),(0,r.jsxs)(e.td,{children:["bot 级开关。不写或 ",(0,r.jsx)(e.code,{children:"true"}),"：保持免 @；",(0,r.jsx)(e.code,{children:"false"}),"：关掉这个例外"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"chatSoloGroupMentionBypass"})}),(0,r.jsxs)(e.td,{children:["按群覆盖。显式 ",(0,r.jsx)(e.code,{children:"true"})," / ",(0,r.jsx)(e.code,{children:"false"})," 优先于 bot 级开关；删掉某个群的条目就恢复继承"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["上面的例子：只有 ",(0,r.jsx)(e.code,{children:"oc_example"})," 这个群保留免 @，其余群都关掉。如果只想关一个群，就保留 bot 默认，在映射里把那个群设成 ",(0,r.jsx)(e.code,{children:"false"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["手动改完执行 ",(0,r.jsx)(e.code,{children:"botmux restart"})," 生效。"]}),`
`,(0,r.jsx)(e.p,{children:"关掉之后："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["是否回应由",(0,r.jsx)(e.strong,{children:"生效的 @ 策略"}),"决定（群级优先）：",(0,r.jsx)(e.code,{children:"always"})," 要 @；",(0,r.jsx)(e.code,{children:"topic"})," 仍可在已接管的话题里免 @ 续聊；",(0,r.jsx)(e.code,{children:"never"})," / ",(0,r.jsx)(e.code,{children:"ambient"})," 照旧。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.code,{children:"always"})," / ",(0,r.jsx)(e.code,{children:"topic"})," 下，没 @ 的顶层文字、图片不会再因为「群里人少」就触发会话。"]}),`
`,(0,r.jsx)(e.li,{children:"开关对普通群和话题群都生效，不影响私聊；权限检查和「点名让路」照常。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这个开关只关掉「人少」带来的隐式例外。消息监听、免 @ 命令、替身、入群 / 新话题自动开工这些显式配置各自独立。想要",(0,r.jsx)(e.strong,{children:"严格只认 @"}),"：把开关设为 ",(0,r.jsx)(e.code,{children:"false"}),"，把群的 @ 策略设为 ",(0,r.jsx)(e.code,{children:"always"}),"，再检查这个群有没有开别的触发方式。"]}),`
`,(0,r.jsx)(e.p,{children:"另外，判断「是不是 1 人 1 bot」用的是群成员人数。消息里 @ 了别的成员时，bot 会重新查一次人数，避免刚拉进新 bot 时旧 bot 抢话。被 @ 的人不在群里（飞书允许 @ 群外的人）、重查后仍是 1 人 1 bot 时，照常免 @。"}),`
`,(0,r.jsxs)(e.h2,{id:"进阶可信建群服务",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进阶可信建群服务",children:"#"}),"进阶：可信建群服务"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你的部署接入了可信建群服务，并在 bots.json 里开了 ",(0,r.jsx)(e.code,{children:"signedChatDefaults"}),"，由该服务创建的群会默认按 ",(0,r.jsx)(e.code,{children:"ambient"})," 处理。这时的优先级是：群级 ",(0,r.jsx)(e.code,{children:"/mention-mode"})," 设置 → 建群服务声明的 ",(0,r.jsx)(e.code,{children:"ambient"})," → bot 默认。它同样只影响「要不要 @」，不放宽任何权限。"]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsxs)(e.p,{children:["相关：回复落到新话题还是当前会话，由 ",(0,r.jsx)(e.code,{children:"/reply-mode"})," 控制，见",(0,r.jsx)(e.a,{href:"/slash-commands.html",children:"斜杠命令"}),"。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fmention-mode.md"]={toc:[{id:"先选一个模式",text:"先选一个模式",depth:2},{id:"怎么设置",text:"怎么设置",depth:2},{id:"在群里用命令改",text:"在群里用命令改",depth:3},{id:"哪些群能设",text:"哪些群能设",depth:3},{id:"为什么设了-always它不--也回",text:"为什么设了 always，它不 @ 也回？",depth:2},{id:"替身模式-某人时由-bot-代答",text:"替身模式：@ 某人时由 bot 代答",depth:2},{id:"怎么开",text:"怎么开",depth:3},{id:"哪些消息会触发",text:"哪些消息会触发",depth:3},{id:"配置项",text:"配置项",depth:3},{id:"按-app-id-配置机器人替身",text:"按 App ID 配置机器人替身",depth:3},{id:"单个群临时开关",text:"单个群临时开关",depth:3},{id:"关掉1-人-1-bot-群免-",text:"关掉「1 人 1 bot 群免 @」",depth:2},{id:"进阶可信建群服务",text:"进阶：可信建群服务",depth:2}],title:"@ 策略（mention-mode）",headingTitle:"@ 策略（mention-mode）",frontmatter:{}},n.d(e,{},{default:l})}}]);