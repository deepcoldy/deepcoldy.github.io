"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["u"],{e(e,s,n){n.N(s);var r=n.r("A"),t=n.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"global-settings-configjson",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#global-settings-configjson",children:"#"}),"Global Settings (config.json)"]}),`
`,(0,r.jsxs)(s.p,{children:["Some switches apply to the ",(0,r.jsx)(s.strong,{children:"whole machine"}),', not to one bot: when to auto-update, whether to clean up idle sessions on a schedule, who gets pinged when the host is overloaded. They live on the Dashboard\'s "Global Settings" page. Saving writes them to ',(0,r.jsx)(s.code,{children:"~/.botmux/config.json"}),", shared by every bot on this machine."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["To change a single bot (working directory, admins, CLI, and so on), see ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"}),". For environment variables used inside sessions, see ",(0,r.jsx)(s.a,{href:"/en/env.html",children:"Environment Variables"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"where-to-change-them",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-to-change-them",children:"#"}),"Where to change them"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:'Open the Dashboard and click "Global Settings" in the left nav.'}),`
`,(0,r.jsxs)(s.li,{children:["The page has its own table of contents with three modules: ",(0,r.jsx)(s.strong,{children:"General"}),", ",(0,r.jsx)(s.strong,{children:"Meeting Agent"}),", and ",(0,r.jsx)(s.strong,{children:"System & Maintenance"}),". Click an entry to jump to it."]}),`
`,(0,r.jsx)(s.li,{children:'Toggles save as soon as you flip them; text inputs (group prefix, proxy, callback URL, and so on) need their "Save" button. Most settings need no restart.'}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["You can also edit ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"}),' directly. Every item below lists its JSON field name for hand edits or backups. If "Allow tokenless read-only dashboard access" is on, visitors without a token can view but not change anything.']}),`
`,(0,r.jsxs)(s.h2,{id:"quick-reference",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quick-reference",children:"#"}),"Quick reference"]}),`























































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"I want to…"}),(0,r.jsx)(s.th,{children:"Dashboard location"}),(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Default"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Install new versions daily"}),(0,r.jsx)(s.td,{children:"System & Maintenance → Auto Maintenance → Auto update"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"maintenance.autoUpdate"})}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Restart after a new version is installed"}),(0,r.jsx)(s.td,{children:"System & Maintenance → Auto Maintenance → Auto restart"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"maintenance.autoRestart"})}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"DM the primary bot admin about new versions"}),(0,r.jsx)(s.td,{children:"System & Maintenance → Auto Maintenance → New version DM reminders"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"maintenance.notifyOnNewVersion"})}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Close long-unused sessions on a schedule"}),(0,r.jsx)(s.td,{children:"General → Scheduled tasks → Auto-clean idle sessions on a schedule"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionCleanup"})}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Get a DM when the host is overloaded"}),(0,r.jsx)(s.td,{children:"General → Host overload alert"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"hostOverloadAlert"})}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Run scheduled tasks in a specific timezone"}),(0,r.jsx)(s.td,{children:"General → Scheduled tasks → Timezone"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"scheduleTimeZone"})}),(0,r.jsx)(s.td,{children:"Follow host"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Prefix group names created by ",(0,r.jsx)(s.code,{children:"/g"})]}),(0,r.jsx)(s.td,{children:"General → Group Creation"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"groupNamePrefix"})}),(0,r.jsx)(s.td,{children:"None"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Prefix automatic session titles in Codex Desktop"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"#codex-app-title-prefix",children:"Config file only"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codexAppTitlePrefix"})}),(0,r.jsx)(s.td,{children:"None"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Turn idle auto-compact on for every session by default, with fewer notices"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"#idle-auto-compact",children:"Config file only"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"idleAutoCompact"})}),(0,r.jsx)(s.td,{children:"Off, every notice posted"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Let allowlisted collaborating Bots read or edit a specified document under the Owner's task authorization"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"#owner-read-delegation",children:"Config file only"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ownerReadDelegation"})}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Hide worktrees in the repo picker"}),(0,r.jsx)(s.td,{children:"General → Repo Picker"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"repoPickerMode"})}),(0,r.jsx)(s.td,{children:"Repos + worktrees"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Put new worktrees on a larger disk"}),(0,r.jsx)(s.td,{children:"General → Worktrees"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"worktreeRoot"})}),(0,r.jsx)(s.td,{children:"Next to the main repo"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Put session build/tool scratch on a larger disk"}),(0,r.jsx)(s.td,{children:"General → Session temporary directories"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionTmpRoot"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"~/.cache/botmux/session-tmp"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Reclaim active-session scratch after a proven idle period"}),(0,r.jsx)(s.td,{children:"General → Session temporary directories"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionTmpIdleMaxDays"})}),(0,r.jsx)(s.td,{children:"0 (off)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Let Claude carry on by itself after a transient model-service failure"}),(0,r.jsx)(s.td,{children:"General → Auto-continue after provider failures"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"providerRecovery"})}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Download new versions through a proxy"}),(0,r.jsx)(s.td,{children:"System & Maintenance → Auto Maintenance → GitHub download proxy"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"httpProxy"})}),(0,r.jsx)(s.td,{children:"Not set"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Skip pasting the callback URL after ",(0,r.jsx)(s.code,{children:"/login"})]}),(0,r.jsx)(s.td,{children:"General → Access → OAuth callback base URL"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"oauthRedirectBase"})}),(0,r.jsx)(s.td,{children:"Not set"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Use custom Feishu / Lark OpenAPI gateways"}),(0,r.jsx)(s.td,{children:"General → OpenAPI base URLs"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"larkOpenApiBaseUrls"})}),(0,r.jsx)(s.td,{children:"Official public endpoints"})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"custom-openapi-base-urls",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#custom-openapi-base-urls",children:"#"}),"Custom OpenAPI base URLs"]}),`
`,(0,r.jsxs)(s.p,{children:["Private deployments, enterprise gateways, and custom reverse proxies can set OpenAPI origins independently for Feishu and Lark. Brands are ",(0,r.jsx)(s.strong,{children:"strictly isolated"}),": configuring one never reroutes Bots on the other."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Dashboard: edit Feishu and Lark separately under "General → OpenAPI base URLs". Blank means no user-wide override.'}),`
`,(0,r.jsx)(s.li,{children:"CLI:"}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" lark-openapi"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feishu"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://open-api.example.com"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" lark-openapi"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" show"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" lark-openapi"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" clear"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feishu"})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Config file (preserve other existing fields):"}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "larkOpenApiBaseUrls"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "feishu"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://open-api.example.com"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "lark"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://open-api.example.com"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Highest-to-lowest precedence: per-Bot ",(0,r.jsx)(s.code,{children:"openApiBaseUrl"})," in ",(0,r.jsx)(s.code,{children:"bots.json"})," → brand-specific ",(0,r.jsx)(s.code,{children:"BOTMUX_FEISHU_OPEN_API_BASE_URL"})," / ",(0,r.jsx)(s.code,{children:"BOTMUX_LARK_OPEN_API_BASE_URL"})," → user ",(0,r.jsx)(s.code,{children:"larkOpenApiBaseUrls[brand]"})," in ",(0,r.jsx)(s.code,{children:"config.json"})," → bound-platform default → official ",(0,r.jsx)(s.code,{children:"https://open.feishu.cn"})," / ",(0,r.jsx)(s.code,{children:"https://open.larksuite.com"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["Only an origin is accepted. HTTPS is required except for ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),", ",(0,r.jsx)(s.code,{children:"localhost"}),", and ",(0,r.jsx)(s.code,{children:"[::1]"}),", where HTTP is allowed. One trailing ",(0,r.jsx)(s.code,{children:"/"})," is stripped; userinfo, paths, query strings, fragments, whitespace, and control characters are rejected. Dashboard and CLI writes fail closed. Invalid hand-edited files or environment values produce one warning and fall back without preventing daemon startup."]}),`
`,(0,r.jsxs)(s.p,{children:["Saving immediately replaces the SDK Client/uploadClient and rebuilds the WSClient on online daemons. ",(0,r.jsx)(s.strong,{children:"No restart is needed and running sessions, workers, and tmux are not interrupted."})," CLI writes and platform updates broadcast best-effort; a daemon's 30-second reconciliation covers manual edits or missed notifications. ",(0,r.jsx)(s.code,{children:"NO_PROXY"})," / ",(0,r.jsx)(s.code,{children:"HTTPS_PROXY"})," selection is recomputed for the new origin."]}),`
`,(0,r.jsxs)(s.p,{children:["Platform defaults live separately in ",(0,r.jsx)(s.code,{children:"~/.botmux/data/platform-client-defaults.json"})," and never overwrite user ",(0,r.jsx)(s.code,{children:"config.json"}),". An empty platform value, an ",(0,r.jsx)(s.code,{children:"unbound"})," control frame, or ",(0,r.jsx)(s.code,{children:"botmux unbind"})," clears this cache and hot-switches back to user configuration or official defaults. The web Open Platform console, ",(0,r.jsx)(s.code,{children:"accounts.*"}),", and ",(0,r.jsx)(s.code,{children:"applink.*"})," always retain their official hosts."]}),`
`,(0,r.jsxs)(s.h2,{id:"auto-update-and-auto-restart",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#auto-update-and-auto-restart",children:"#"}),"Auto update and auto restart"]}),`
`,(0,r.jsx)(s.p,{children:'Want botmux to upgrade itself every day → turn on "System & Maintenance → Auto Maintenance → Auto update" and pick a time.'}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Auto update"})," (off by default): once a day at the chosen time (default 04:00, Beijing time) it checks for a new version and, if there is one, updates using the way you installed botmux (npm / pnpm / Bun global install). It ",(0,r.jsx)(s.strong,{children:"installs only, no restart"}),"; the new version takes effect on the next restart."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Auto restart"})," (off by default, requires auto update): restarts only when this run ",(0,r.jsx)(s.strong,{children:"actually installed a newer version"}),". No new version, no restart. It has no schedule of its own."]}),`
`,(0,r.jsx)(s.li,{children:"If any session is busy at that time, the whole run is skipped and moves to the next day, so working sessions are never interrupted."}),`
`,(0,r.jsx)(s.li,{children:"Auto update is unavailable when running from source (local dev install); the page says so."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["After an intentional restart (manual restart, restart after auto update, rollback), the first bot DMs its first administrator a restart report by default. To turn that off, put ",(0,r.jsx)(s.code,{children:'"maintenance": { "notifyOnRestart": false }'})," in ",(0,r.jsx)(s.code,{children:"config.json"})," (there is no toggle on the page for it)."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "maintenance"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "autoUpdate"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "time"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "04:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "autoRestart"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"version-notifications",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#version-notifications",children:"#"}),"New version DM reminders"]}),`
`,(0,r.jsxs)(s.p,{children:["“New version DM reminders” are off by default. Enable them in Dashboard auto-maintenance settings or through the ",(0,r.jsx)(s.code,{children:"/dashboard settings"})," card in Lark. The corresponding configuration is ",(0,r.jsx)(s.code,{children:'"maintenance": { "notifyOnNewVersion": true }'}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["When enabled, botmux checks hourly for a new version and sends a DM only through the primary bot to its resolved primary admin; it doesn't notify every other bot. This is independent of auto update, auto restart, and restart reports: it only checks and reminds, never installs an update. When disabled, it neither checks nor sends reminders. See the repository's ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/version-notifications.md",rel:"noopener noreferrer",target:"_blank",children:"version notification notes"})," (Chinese) for delivery, deduplication, and retry details."]}),`
`,(0,r.jsxs)(s.h3,{id:"auto-upgrading-codex-inside-sessions",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#auto-upgrading-codex-inside-sessions",children:"#"}),"Auto-upgrading Codex inside sessions"]}),`
`,(0,r.jsx)(s.p,{children:"Location: General → Experimental → Automatically upgrade session Codex versions. Experimental, off by default."}),`
`,(0,r.jsxs)(s.p,{children:["When on and a newer Codex is installed on the machine, running Codex sessions switch to the new process ",(0,r.jsx)(s.strong,{children:"when it is safe and idle"}),", then resume the same thread without starting an extra turn. Sessions with background work, or whose state can't be confirmed safe, wait. The toggle takes effect immediately."]}),`
`,(0,r.jsxs)(s.h2,{id:"codex-app-title-prefix",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-title-prefix",children:"#"}),"Codex App session title prefix"]}),`
`,(0,r.jsxs)(s.p,{children:["Botmux names new ",(0,r.jsx)(s.code,{children:"codex-app"})," sessions after the first actual task. To identify them in Codex Desktop, add this top-level field to ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"}),", keeping your other settings:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "codexAppTitlePrefix"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux: "'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["For example, “Debug image uploads” becomes ",(0,r.jsx)(s.code,{children:"botmux: Debug image uploads"}),". Spaces and separators are kept as configured. The prefix is limited to 24 Unicode code points and the full title to 48. Omit the field or leave it empty for no prefix. It applies to automatic titles for new sessions from all ",(0,r.jsx)(s.code,{children:"codex-app"})," bots on this machine. It doesn't change existing titles or sessions, other CLIs, or Feishu group names."]}),`
`,(0,r.jsxs)(s.h2,{id:"idle-auto-compact",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#idle-auto-compact",children:"#"}),"Idle auto-compact defaults"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:(0,r.jsx)(s.code,{children:"/idlecompact"})})," is turned on session by session. To have sessions on this machine start with it on, or to post fewer compact notices, add this top-level field to ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"}),", keeping your other settings:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "idleAutoCompact"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "minutes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "notify"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "compacted"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Option"}),(0,r.jsx)(s.th,{children:"Meaning"}),(0,r.jsx)(s.th,{children:"Default"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsx)(s.td,{children:"Whether sessions with no setting of their own start with it on"}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"minutes"})}),(0,r.jsx)(s.td,{children:"Idle minutes before those sessions are compacted, 1–59"}),(0,r.jsx)(s.td,{children:"55"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"notify"})}),(0,r.jsxs)(s.td,{children:["Which notices are posted in the topic: ",(0,r.jsx)(s.code,{children:"all"})," every one; ",(0,r.jsx)(s.code,{children:"compacted"}),' no "skipped, context too small" notice, while completed compacts and failures (write refused, interrupted) are still posted; ',(0,r.jsx)(s.code,{children:"none"})," nothing, log only"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"all"})})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Precedence: a session's own setting (",(0,r.jsx)(s.code,{children:"/idlecompact on|off|minutes"})," or the card button, an explicit off included) > the bot's ",(0,r.jsx)(s.code,{children:"idleAutoCompact"})," in bots.json (overrides this field by field) > this."]}),`
`,(0,r.jsx)(s.li,{children:"The default is applied when a session's worker becomes ready, and checked again by the once-a-minute idle sweep, so a change takes effect within a minute without a restart. A session on by default is handled exactly like one turned on by hand."}),`
`,(0,r.jsxs)(s.li,{children:["Note: ",(0,r.jsx)(s.code,{children:"idleSuspendMinutes"})," (idle timeout) and ",(0,r.jsx)(s.code,{children:"maxLiveWorkers"})," (live session cap) do not wait for the compact. To compact before suspending, set ",(0,r.jsx)(s.code,{children:"minutes"})," a few minutes below ",(0,r.jsx)(s.code,{children:"idleSuspendMinutes"}),". Conversely, a session with idle auto-compact on (by hand or by default) that has run a turn is skipped by the operator idle sweep (",(0,r.jsx)(s.code,{children:"botmux maintenance suspend-idle"}),"), CPU idle-spin reclaim and memory-pressure reclaim until it is suspended or its worker restarts; with the global default on, that covers every supported session."]}),`
`,(0,r.jsxs)(s.li,{children:["Applies only to sessions that support ",(0,r.jsx)(s.code,{children:"/idlecompact"}),": Claude Code; Codex on the tmux/hc backend without RPC input; and the Qoder CLI (any local backend; remote-runner, adopted, headless, and VC-receiver sessions excluded)."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"scheduled-cleanup-of-idle-sessions",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scheduled-cleanup-of-idle-sessions",children:"#"}),"Scheduled cleanup of idle sessions"]}),`
`,(0,r.jsx)(s.p,{children:'Lots of open sessions eat memory. Want sessions nobody has used for a while to close on their own → turn on "General → Scheduled tasks → Auto-clean idle sessions on a schedule".'}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/settings-schedule-idle-cleanup.png",alt:"Scheduled tasks block: timezone, Codex archive, idle cleanup"})}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Option"}),(0,r.jsx)(s.th,{children:"Meaning"}),(0,r.jsx)(s.th,{children:"Default"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Auto-clean idle sessions on a schedule (",(0,r.jsx)(s.code,{children:"enabled"}),")"]}),(0,r.jsx)(s.td,{children:"Master switch"}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Idle threshold (",(0,r.jsx)(s.code,{children:"olderThanHours"}),")"]}),(0,r.jsx)(s.td,{children:"How old the last message must be: 24 hours / 72 hours / 7 days / 14 days / 30 days"}),(0,r.jsx)(s.td,{children:"7 days (168)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Check interval (",(0,r.jsx)(s.code,{children:"intervalMinutes"}),")"]}),(0,r.jsx)(s.td,{children:"Minutes between checks, minimum 5"}),(0,r.jsx)(s.td,{children:"60"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Archive Codex threads on close / cleanup (",(0,r.jsx)(s.code,{children:"archiveCodex"}),")"]}),(0,r.jsx)(s.td,{children:"Archive the matching Codex thread when a session closes (manual close or idle cleanup), restore it on reopen"}),(0,r.jsx)(s.td,{children:"Off"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Override this switch for one Bot under Dashboard “Bot Config → Sessions → Codex native archive” (follow global, on or off; shown for Codex bots only), or with ",(0,r.jsx)(s.code,{children:"/config set archiveCodex on"})," or ",(0,r.jsx)(s.code,{children:"/config set archiveCodex off"}),"; ",(0,r.jsx)(s.code,{children:"/config unset archiveCodex"})," restores inheritance. The corresponding Bot entry in ",(0,r.jsx)(s.code,{children:"bots.json"})," also accepts ",(0,r.jsx)(s.code,{children:'"archiveCodex": true'})," or ",(0,r.jsx)(s.code,{children:"false"}),". Command changes apply to subsequent closes and cleanup immediately; an in-progress close keeps its initial value. Previously archived sessions can still be restored."]}),`
`,(0,r.jsxs)(s.p,{children:["It uses ",(0,r.jsx)(s.strong,{children:"the same rules"}),' as the manual "Clean idle" button on the Session Control page, just unattended. Only truly idle sessions are closed: sessions that are running, locked, waiting on a repo pick, or carrying an alert for you are left alone.']}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionCleanup"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "olderThanHours"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 72"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "intervalMinutes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"host-overload-alert",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#host-overload-alert",children:"#"}),"Host overload alert"]}),`
`,(0,r.jsx)(s.p,{children:'When the host is overloaded, new sessions tend to time out during cold start. Want to know right away → turn on "General → Host overload alert".'}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:'Turn on "Enable overload alert".'}),`
`,(0,r.jsxs)(s.li,{children:["Pick a ",(0,r.jsx)(s.strong,{children:"notification Bot"})," (one per machine is enough). The page shows the recipient: that Bot's ",(0,r.jsx)(s.strong,{children:"first administrator"}),"."]}),`
`,(0,r.jsx)(s.li,{children:"Adjust the two thresholds if needed."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["That Bot then checks host load and memory every 30 seconds. It DMs the admin once when the host ",(0,r.jsx)(s.strong,{children:"enters overload"})," and once when it ",(0,r.jsx)(s.strong,{children:"recovers"}),'. Bouncing in and out won\'t spam you (two "entered" alerts are at least 15 minutes apart).']}),`




















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Threshold"}),(0,r.jsx)(s.th,{children:"Counts as overloaded when"}),(0,r.jsx)(s.th,{children:"Default"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Load enter threshold (",(0,r.jsx)(s.code,{children:"enterLoadRatio"}),")"]}),(0,r.jsx)(s.td,{children:"15-minute load average > CPU cores × this value"}),(0,r.jsx)(s.td,{children:"1.5"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Memory enter threshold (",(0,r.jsx)(s.code,{children:"enterMemUsedFrac"}),", entered as a percentage)"]}),(0,r.jsx)(s.td,{children:"Used memory reaches this share"}),(0,r.jsx)(s.td,{children:"92%"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"The recovery lines are built in (load = cores × 1.0, memory 85%). If you set an enter line at or below its recovery line, the recovery line is pushed down to 95% of the enter line to avoid flapping."}),`
`,(0,r.jsx)(s.p,{children:"Notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The notification Bot must be able to send Feishu messages (not an API-only bot) and must have an administrator."}),`
`,(0,r.jsxs)(s.li,{children:["Environment variables can tune it too: ",(0,r.jsx)(s.code,{children:"BOTMUX_OVERLOAD_ENTER_LOAD_RATIO"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_OVERLOAD_EXIT_LOAD_RATIO"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_OVERLOAD_ENTER_MEM_FRAC"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_OVERLOAD_EXIT_MEM_FRAC"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_OVERLOAD_MIN_REALERT_MS"}),". They take priority over the page."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"BOTMUX_OVERLOAD_ALERT=0"})," turns the feature off completely, whatever the page says."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"memory-protection-check-before-starting-a-session",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#memory-protection-check-before-starting-a-session",children:"#"}),"Memory protection (check before starting a session)"]}),`
`,(0,r.jsx)(s.p,{children:"This is on by default and usually needs no attention. Before starting or resuming a session process, botmux checks memory. If:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["available memory is below the ",(0,r.jsx)(s.strong,{children:"reserve"})," (default 25% of total memory, capped at 4 GiB), or"]}),`
`,(0,r.jsxs)(s.li,{children:["memory pressure (Linux PSI ",(0,r.jsx)(s.code,{children:"full avg10"}),") reaches the ",(0,r.jsx)(s.strong,{children:"limit"})," (default 20%),"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"it doesn't start the process and replies in the session asking you to free memory and resend. When the shortfall is small, it first suspends a few idle sessions to free memory and tries once more."}),`
`,(0,r.jsx)(s.p,{children:"There are no toggles for this on the page. Use the CLI to view and change it:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" worker-budget"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                          # current memory, thresholds, and where they come from"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" worker-budget"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --min-available-mib"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2048"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    # reserve 2 GiB"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" worker-budget"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --max-memory-full-avg10"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # pressure limit 30%"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" worker-budget"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --memory-admission-enabled"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # turn the check off"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" worker-budget"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --session-memory-max-mib"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4096"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"      # cap each session at 4 GiB (needs cgroup v2)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" worker-budget"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" unset"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                           # drop overrides, back to defaults"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["These map to the ",(0,r.jsx)(s.code,{children:"worker"})," field in ",(0,r.jsx)(s.code,{children:"config.json"})," (",(0,r.jsx)(s.code,{children:"memoryAdmissionEnabled"}),", ",(0,r.jsx)(s.code,{children:"minAvailableMemoryBytes"}),", ",(0,r.jsx)(s.code,{children:"maxMemoryFullAvg10"}),", ",(0,r.jsx)(s.code,{children:"sessionMemoryMaxBytes"}),"). They don't change how many sessions each bot keeps resident (that's ",(0,r.jsx)(s.code,{children:"maxLiveWorkers"})," in bots.json)."]}),`
`,(0,r.jsxs)(s.h2,{id:"scheduled-task-timezone",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scheduled-task-timezone",children:"#"}),"Scheduled task timezone"]}),`
`,(0,r.jsx)(s.p,{children:"Location: General → Scheduled tasks → Timezone. Default: follow host."}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/en/schedule.html",children:"Scheduled tasks"}),' fire, parse phrases like "tomorrow 9:00", and display times on cards and the Dashboard in this timezone. If the server is abroad but you\'re in Beijing, pick ',(0,r.jsx)(s.code,{children:"Asia/Shanghai"}),"."]}),`
`,(0,r.jsx)(s.p,{children:"Priority (earlier wins):"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Environment variable ",(0,r.jsx)(s.code,{children:"BOTMUX_SCHEDULE_TIMEZONE"})]}),`
`,(0,r.jsxs)(s.li,{children:["Timezone chosen on the page (",(0,r.jsx)(s.code,{children:"scheduleTimeZone"}),")"]}),`
`,(0,r.jsx)(s.li,{children:"Host system timezone"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"An invalid timezone name is skipped and the next level is used. The auto-update time is not affected; it always uses Beijing time."}),`
`,(0,r.jsxs)(s.h2,{id:"group-creation-and-repo-picker",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#group-creation-and-repo-picker",children:"#"}),"Group creation and repo picker"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"/g"})," group name prefix"]})," (General → Group Creation, ",(0,r.jsx)(s.code,{children:"groupNamePrefix"}),"): groups created with ",(0,r.jsx)(s.code,{children:"/group"})," or ",(0,r.jsx)(s.code,{children:"/g"})," get this text in front of their name, e.g. ",(0,r.jsx)(s.code,{children:"AI-chat·"}),". Other ways of creating groups don't. Clear it and save to turn it off; takes effect within about 2 seconds. See ",(0,r.jsx)(s.a,{href:"/en/group.html",children:"Create a session group"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Repo picker card mode"})," (General → Repo Picker, ",(0,r.jsx)(s.code,{children:"repoPickerMode"}),"): ",(0,r.jsx)(s.code,{children:"all"})," (default, repos plus their worktrees) or ",(0,r.jsx)(s.code,{children:"repos"})," (main repos only). With ",(0,r.jsx)(s.code,{children:"repos"}),", ",(0,r.jsx)(s.code,{children:"/repo <worktree path>"})," still takes you into a worktree."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Worktree directory"})," (General → Worktrees, ",(0,r.jsx)(s.code,{children:"worktreeRoot"}),"): botmux creates new worktrees under this directory, e.g. ",(0,r.jsx)(s.code,{children:"/data00/worktrees"}),". Useful when the system disk is small and a larger data disk is mounted. Worktrees are laid out under it by the main repo's own path: a worktree of ",(0,r.jsx)(s.code,{children:"/root/iserver/botmux"})," becomes ",(0,r.jsx)(s.code,{children:"/data00/worktrees/root/iserver/botmux-wt-…"}),", so repos with the same name in different places don't collide. Use an absolute path (may start with ",(0,r.jsx)(s.code,{children:"~/"}),") to an existing, writable directory. Only affects worktrees created from then on; existing ones stay where they are and keep working, also if you change the directory again later. If the directory later goes missing or stops being writable (e.g. the data disk isn't mounted, or was remounted read-only), new worktrees are created next to the main repo instead and a warning is logged. Clear it and save to go back to creating them next to the main repo; takes effect within about 2 seconds."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["A pending ",(0,r.jsx)(s.code,{children:"/tw"})," or ",(0,r.jsx)(s.code,{children:"/repo wt"})," request and a deleted-worktree recovery retain the recorded path. If it is under the current ",(0,r.jsx)(s.code,{children:"worktreeRoot"})," and that directory is missing or unwritable, restore the volume and retry. Botmux checks whether the directory exists and is writable. A writable, empty mount point left on the system disk after unmounting passes that check. Set ",(0,r.jsx)(s.code,{children:"worktreeRoot"})," to a subdirectory on the data volume, such as ",(0,r.jsx)(s.code,{children:"/data00/worktrees"}),", that disappears when the volume is unmounted."]}),`
`,(0,r.jsxs)(s.h2,{id:"session-tmp",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-tmp",children:"#"}),"Session temporary directories"]}),`
`,(0,r.jsxs)(s.p,{children:["Location: General → Session temporary directories. Each session has its own backing directory for ",(0,r.jsx)(s.code,{children:"TMPDIR"}),", temporary clones, build outputs, tool caches, Unix sockets and FIFOs, while tools continue to see the short ",(0,r.jsx)(s.code,{children:"/tmp/bm<uid>/<alias8>/..."})," spelling."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"sessionTmpRoot"})}),": unset by default, retaining ",(0,r.jsx)(s.code,{children:"~/.cache/botmux/session-tmp"}),". To move scratch to a data disk, use ",(0,r.jsx)(s.code,{children:"/data00/session-tmp"})," or ",(0,r.jsx)(s.code,{children:"~/session-tmp"}),". The directory must be outside BOTMUX_HOME, private to the current user (0700), existing, writable and searchable. It must be empty on first use or carry botmux's dedicated ownership marker. Ordinary non-empty directories, filesystem roots, other users' directories and shared-writable directories are rejected."]}),`
`,(0,r.jsxs)(s.li,{children:["If a configured directory later disappears or becomes unwritable, new spawn/resume ",(0,r.jsx)(s.strong,{children:"fails explicitly"}),". Botmux does not recreate a mountpoint or silently fall back to the system disk, and running processes are not migrated. A session with existing default scratch stays pinned there; after a normal close or explicit idle collection, its next resume uses the new root. A → B → C switches retain every historical root for close-time and periodic cleanup."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"sessionTmpIdleMaxDays"})}),": default ",(0,r.jsx)(s.code,{children:"0"}),", which fully protects active-session scratch. A positive integer enables collection only when the whole tree exceeds the age threshold, the ordinary grace has elapsed, process/environment/cwd/open-file probing succeeds with zero references, and the final claim-lock/rename checks pass. Mounted trees, unavailable enumeration and unreadable metadata are always retained."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"⚠️ Idle collection is deliberately lossy capacity management. It does not close the session or delete Botmux session rows / CLI-native conversation history, but clones, build outputs, downloads and browser/tool state inside scratch are permanently removed. Resume recreates only an empty directory, not those contents. Enable it only when such temporary contents are disposable."}),`
`,(0,r.jsx)(s.p,{children:"Dashboard and CLI share validation. Saving changes config only and never restarts daemons:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session-tmp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session-tmp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" root"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /data00/session-tmp"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session-tmp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" idle-max-days"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Restore the default root / disable idle collection"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session-tmp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" root"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --unset"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session-tmp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" idle-max-days"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --unset"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"Equivalent config:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionTmpRoot"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/data00/session-tmp"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionTmpIdleMaxDays"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"provider-recovery",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#provider-recovery",children:"#"}),"Auto-continue after provider failures"]}),`
`,(0,r.jsxs)(s.p,{children:["Whether Botmux has a Claude Code turn resume from where it stopped after a transient model-service failure (5xx, a connection dropped mid-response, no upstream account available on the gateway…). The ",(0,r.jsx)(s.code,{children:"config.json"})," field is ",(0,r.jsx)(s.code,{children:"providerRecovery"}),"; a bot's own setting under Bot settings → Sessions → Auto-continue after provider failures (",(0,r.jsx)(s.code,{children:"providerRecovery"})," in bots.json) takes precedence field by field. Claude Code only; Codex capacity recovery uses ",(0,r.jsx)(s.code,{children:"codexCapacityRecovery"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Off by default."}),' Then nothing is continued automatically: the failure card appears in the original topic (marked "not continued", with a Retry button), and when the provider\'s error named a recovery time the card shows "Provider expects recovery at HH:MM".']}),`




















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Option"}),(0,r.jsx)(s.th,{children:"Meaning"}),(0,r.jsx)(s.th,{children:"Default"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Auto-continue (",(0,r.jsx)(s.code,{children:"enabled"}),")"]}),(0,r.jsx)(s.td,{children:"Master switch"}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Keep trying for (",(0,r.jsx)(s.code,{children:"maxWaitMinutes"}),")"]}),(0,r.jsx)(s.td,{children:"Counted from the last successful request; past it, automatic continuation stops and the failure card explains why. 1–240 minutes"}),(0,r.jsx)(s.td,{children:"Follows the prompt cache: 55 with a 1-hour cache, otherwise 15"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"When on:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:['If the provider\'s error names its earliest availability (e.g. "available at 2026-11-13T11:10:16Z") or a ',(0,r.jsx)(s.code,{children:"Retry-After"}),", the turn continues then, plus a few seconds of jitter; otherwise after 2 s, 8 s, 30 s, 1 min, 2 min, 5 min, then every 5 minutes. A continuation that makes progress and fails again restarts the short intervals."]}),`
`,(0,r.jsx)(s.li,{children:"If the provider's time lies beyond the limit, it stops right away and the failure card names that time."}),`
`,(0,r.jsx)(s.li,{children:'A wait longer than a minute is announced once in the topic ("upstream unavailable, auto-continuing at HH:MM") and shown on the status card; a new message, or a turn completed in the Web Terminal, cancels it.'}),`
`,(0,r.jsx)(s.li,{children:"It never types into a CLI someone is using; it waits until the CLI is free, and if it is still in use at the limit it stops with the failure card."}),`
`,(0,r.jsx)(s.li,{children:'Why the default follows the prompt cache: with a 1-hour cache ("Claude prompt cache" set to 1 hour, and the gateway really serving 1-hour caching), resuming within 55 minutes reads the cache and is cheapest; a 5-minute cache expires within minutes, so the limit only decides when to hand back to a human, and the default is shorter.'}),`
`,(0,r.jsx)(s.li,{children:'Switching it off drops a pending continuation: the expected time disappears from the status card right away, and at the scheduled time it settles with an "auto-continue is off" card.'}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"network-and-access",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#network-and-access",children:"#"}),"Network and access"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Setting"}),(0,r.jsx)(s.th,{children:"Location"}),(0,r.jsx)(s.th,{children:"Purpose"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["GitHub download proxy (",(0,r.jsx)(s.code,{children:"httpProxy"}),")"]}),(0,r.jsx)(s.td,{children:"System & Maintenance → Auto Maintenance"}),(0,r.jsxs)(s.td,{children:["HTTP proxy for GitHub downloads when the standalone binary updates itself, e.g. ",(0,r.jsx)(s.code,{children:"http://127.0.0.1:7890"}),". If empty, ",(0,r.jsx)(s.code,{children:"HTTPS_PROXY"})," / ",(0,r.jsx)(s.code,{children:"HTTP_PROXY"})," are used, otherwise it connects directly. npm / pnpm / Bun installs use their own proxy settings"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["OAuth callback base URL (",(0,r.jsx)(s.code,{children:"oauthRedirectBase"}),")"]}),(0,r.jsx)(s.td,{children:"General → Access"}),(0,r.jsxs)(s.td,{children:["After a Feishu authorization (e.g. ",(0,r.jsx)(s.code,{children:"/login"}),"), Feishu redirects here and the Dashboard finishes it, so you don't paste the callback URL by hand. Useful when botmux doesn't run on your own computer. Enter scheme + host + port only, e.g. ",(0,r.jsx)(s.code,{children:"http://10.1.2.3:7891"}),'. After changing it, open any bot\'s "Session-group tag" row and click "Fix Open Platform callback", otherwise Feishu returns error 20029']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Remote terminal access (",(0,r.jsx)(s.code,{children:"remoteAccess"}),")"]}),(0,r.jsx)(s.td,{children:"General → Access"}),(0,r.jsxs)(s.td,{children:["On by default once bound to the ",(0,r.jsx)(s.a,{href:"/en/platform.html",children:"central platform"})," (missing or ",(0,r.jsx)(s.code,{children:"true"})," means on; only explicit ",(0,r.jsx)(s.code,{children:"false"})," turns it off). When on, the Dashboard, session terminals, card terminal entries, and webhook URLs use platform links; off uses local or self-hosted reverse-proxy links. Has no effect when unbound"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["For the web terminal itself, see ",(0,r.jsx)(s.a,{href:"/en/web-terminal.html",children:"Web Terminal"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"owner-read-delegation",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#owner-read-delegation",children:"#"}),"Owner authorization for collaborating Bots to read or edit documents"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["Off by default and configurable only in ",(0,r.jsx)(s.code,{children:"config.json"}),"."]})," When enabled, a Super-Agent turn started by the Router Owner and executed by an allowlisted Worker Bot may reuse an existing Bot's Owner user authorization on this machine. By default it only allows read-only ",(0,r.jsx)(s.code,{children:"lark-cli --as user"})," queries; only when the Owner explicitly assigns an edit to an existing Feishu document in the current task does the Router include that document's edit scope in the signed delegation, allowing targeted ",(0,r.jsx)(s.code,{children:"docs +update"})," edits on that document. Other writes, cross-document operations and non-read commands are refused. The Worker never receives the user token: the local daemon proxies the request and returns only the response. This path never requests new scopes; if the Owner's existing authorization is unavailable it returns an error."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ownerReadDelegation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "managedProfileAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_existing Bot with Owner authorization"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "allowedWorkerAppIds"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_allowlisted collaborating Bot"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Meaning"}),(0,r.jsx)(s.th,{children:"Default"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsxs)(s.td,{children:["Master switch; must be explicitly ",(0,r.jsx)(s.code,{children:"true"})]}),(0,r.jsx)(s.td,{children:"Off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"managedProfileAppId"})}),(0,r.jsxs)(s.td,{children:["Existing Bot App ID (",(0,r.jsx)(s.code,{children:"cli_..."}),") whose Owner user authorization is reused; must be configured on this machine and its Owner must match the requester"]}),(0,r.jsx)(s.td,{children:"Not set; inactive"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"allowedWorkerAppIds"})}),(0,r.jsxs)(s.td,{children:["Worker Bot App IDs (",(0,r.jsx)(s.code,{children:"cli_..."}),") allowed to use the delegation; other Bots never receive or use it"]}),(0,r.jsx)(s.td,{children:"Empty; inactive"})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Authorization scope"}),": only turns started by the Router Owner are accepted, with the requester being the Router's Owner and the same person as the Worker's local Owner (checked by union_id). A signed delegation is bound to the exact ticket, turn, Worker app, chat and thread, valid for at most 24 hours; the Worker rechecks the policy, session, requester and delegation before each use. The Router turns the document edit scope explicitly stated in the Owner's current task into a signed grant, without asking the Owner to confirm again or pass extra parameters. Every Super-Agent Worker turn, including a same-app local Worker, needs a delegation signed for its authenticated requester; a session or ticket Owner cannot substitute for that requester. A direct human Owner turn outside that Worker flow may use the same policy. Other speakers, non-Owners, bot-only callers, incomplete configuration or a Worker not on the allowlist are refused."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Read-only boundary"}),": through this Owner delegation, only read-only ",(0,r.jsx)(s.code,{children:"lark-cli --as user"})," commands are allowed (classified by the command's Risk line; raw ",(0,r.jsx)(s.code,{children:"api"})," counts as read-only only for GET/HEAD), plus the explicitly listed read-only search/fetch POST endpoints. Writes, high-risk writes and other commands are refused, and the Owner token is never placed in the Worker environment or artifacts; existing non-delegated identity paths are unaffected. Native-lark Workers whose ",(0,r.jsx)(s.code,{children:"triggerUserAuth.capabilities"})," explicitly omit ",(0,r.jsx)(s.code,{children:"lark-user"})," do not support Owner delegation: when the policy targets such a Worker, it returns ",(0,r.jsx)(s.code,{children:"owner_read_native_unsupported"})," instead of silently switching to the machine login. Successful delegations, proxy execution outcomes and refusals that reach Owner-read evaluation write audit log lines without the token; ordinary non-delegated identity fallback keeps its existing logs."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Document edit boundary"}),": only when the Owner explicitly assigns an edit to an existing document in the current turn does the delegation carry that document ID and the ",(0,r.jsx)(s.code,{children:"docs +update"})," operation, still bound to the exact ticket, turn, Worker app, chat and thread. The target passed by the Router must be a document token or a ",(0,r.jsx)(s.code,{children:"/docx/"})," link; a ",(0,r.jsx)(s.code,{children:"/wiki/"})," link must first be resolved to the underlying docx token (the wiki node token is not a document token), e.g. ",(0,r.jsx)(s.code,{children:"lark-cli wiki +node-get --node-token <url> -q '.data.node.obj_token'"}),". The Worker may run only the allowed targeted edit commands on that document (",(0,r.jsx)(s.code,{children:"str_replace"}),", ",(0,r.jsx)(s.code,{children:"block_insert_after"}),", ",(0,r.jsx)(s.code,{children:"block_copy_insert_after"}),", ",(0,r.jsx)(s.code,{children:"block_replace"}),", ",(0,r.jsx)(s.code,{children:"block_move_after"}),", ",(0,r.jsx)(s.code,{children:"block_delete"}),", ",(0,r.jsx)(s.code,{children:"append"}),"); whole-document ",(0,r.jsx)(s.code,{children:"overwrite"}),", deleting the document, permission changes, other documents and other writes are refused. Read-only tasks carry no edit grant and stay read-only. Native-lark Workers whose ",(0,r.jsx)(s.code,{children:"triggerUserAuth.capabilities"})," explicitly omit ",(0,r.jsx)(s.code,{children:"lark-user"})," do not support Owner document edit delegation either: when the policy targets such a Worker, the daemon returns ",(0,r.jsx)(s.code,{children:"owner_document_edit_native_unsupported"})," before comparing the granted document, and the runner refuses the command explicitly (exit 77) and ",(0,r.jsx)(s.strong,{children:"does not silently retry through the machine lark-cli login"}),". Without this boundary, an edit granted only for document A could run as the machine identity, which is not equated to the Owner and could write document B, bypassing both the single-document limit and the Owner identity boundary. Grant-aware native proxy support may be added later."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Failure behavior"}),": missing configuration, signature or binding mismatch, an expired delegation, a non-Owner requester, a closed session, a document scope mismatch or unavailable Owner authorization makes the delegation inactive and proxy requests return an explicit error; unauthorized write requests are refused. Turning the switch off or removing a Worker from the allowlist immediately stops using the Owner identity for later requests. Cancelling an edit before it can reach upstream prevents dispatch. Once upstream dispatch has begun, a timeout, disconnect or response-processing failure returns ",(0,r.jsx)(s.code,{children:"owner_document_edit_upstream_ambiguous"})," with ",(0,r.jsx)(s.code,{children:"retry=verify_revision_first"}),"; the daemon never replays it automatically, and the caller must not retry blindly—read the document and reconcile its revision and actual content first. This path never widens permissions or requests new scopes; report the blocker when authorization is unavailable."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"how-built-in-skills-reach-the-cli",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-built-in-skills-reach-the-cli",children:"#"}),"How built-in skills reach the CLI"]}),`
`,(0,r.jsxs)(s.p,{children:["botmux's built-in skills (sending messages, creating schedules, and so on) need to be handed to the CLI. For CLIs that only have a global skills directory, such as Codex and OpenCode, there are three modes (",(0,r.jsx)(s.code,{children:"skills.builtinInjection"}),"):"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Value"}),(0,r.jsx)(s.th,{children:"What it does"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"prompt"})," (default)"]}),(0,r.jsx)(s.td,{children:"Leaves the CLI's global directory alone; puts a short catalog in the session prompt and fetches full instructions on demand. Doesn't affect CLIs you run by hand"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"global"})}),(0,r.jsxs)(s.td,{children:["Installs into the CLI's global skills directory for the most native experience, but your own manual ",(0,r.jsx)(s.code,{children:"codex"})," runs will see them too"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"off"})}),(0,r.jsxs)(s.td,{children:["Adds neither; only a pointer to ",(0,r.jsx)(s.code,{children:"botmux --help"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["This is the machine-wide default. Change it with ",(0,r.jsx)(s.code,{children:"botmux skills injection [global|prompt|off|unset]"}),"; no argument shows the current value. If a bot sets ",(0,r.jsx)(s.code,{children:"skillInjection"})," in bots.json, the bot's own value wins. See ",(0,r.jsx)(s.a,{href:"/en/skill-cli.html",children:"Skill"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"xpi",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#xpi",children:"#"}),"Separate sessions for each person in a group (XPI, experimental)"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Off by default."})," While it's off, everyone in a group shares one session: a message someone sends while the bot is busy is queued as usual and handled after the current task."]}),`
`,(0,r.jsxs)(s.p,{children:["When on, ",(0,r.jsx)(s.strong,{children:"each human in the same group gets their own CLI context and git worktree"}),", so people can work in parallel without interrupting each other:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Messages are still public in the group; each person\'s just go to their own "lane".'}),`
`,(0,r.jsx)(s.li,{children:"Quoting a task someone else is running goes through a suggestion / confirmation flow instead of jumping into their task; other messages continue in the sender's own lane."}),`
`,(0,r.jsxs)(s.li,{children:["Send ",(0,r.jsx)(s.code,{children:"/lane status"})," in a topic to see your lane's branch, worktree, uncommitted changes and unpushed commits; ",(0,r.jsx)(s.code,{children:"/lane close"})," closes your lane safely (it refuses while a task is running or files are uncommitted, pushes unpublished commits before reclaiming, and never merges or deletes branches on its own)."]}),`
`,(0,r.jsxs)(s.li,{children:["When an agent messages another bot, it has to say whether that's a separate task or input for the current one with ",(0,r.jsx)(s.code,{children:"botmux send --as independent|suggestion"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["To turn it on: Dashboard ",(0,r.jsx)(s.strong,{children:"Global Settings → General → Experimental → Cross-principal interruption isolation (XPI)"}),", which is ",(0,r.jsx)(s.code,{children:"dashboard.crossPrincipalInterruption: true"})," in ",(0,r.jsx)(s.code,{children:"config.json"}),". It applies to every bot on this machine and ",(0,r.jsx)(s.strong,{children:"takes effect from the next message, no restart needed"}),". To force it on or off for a single daemon process, set ",(0,r.jsx)(s.code,{children:"BOTMUX_XPI_ENABLED=true"})," / ",(0,r.jsx)(s.code,{children:"false"})," in its environment; that wins over the Dashboard switch."]}),`
`,(0,r.jsx)(s.p,{children:"Keep it off when people need to share one context and set of files; turn it on when their tasks are fully independent."}),`
`,(0,r.jsxs)(s.h2,{id:"faq",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Do I need to restart after editing config.json?"}),`
Most toggles on the page take effect as soon as you save. After hand-editing the file, check the values on the page; when in doubt, run `,(0,r.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Auto update is on, so why didn't it update?"}),`
Possible reasons: a session was busy at that time (moved to the next day); botmux wasn't running at that time and came back more than an hour later (skipped for that day); you're already on the latest version; this is a local dev install or an unsupported install layout (shown next to the "Auto Maintenance" title).`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"I never get overload alerts?"}),`
Check that a notification Bot is selected, that Bot is online, and it has an administrator. Also check whether `,(0,r.jsx)(s.code,{children:"BOTMUX_OVERLOAD_ALERT=0"})," is set."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Should backups include config.json?"}),`
Yes. When moving machines, take `,(0,r.jsx)(s.code,{children:"bots.json"}),", ",(0,r.jsx)(s.code,{children:".env"}),", ",(0,r.jsx)(s.code,{children:"config.json"}),", and ",(0,r.jsx)(s.code,{children:"data/"})," together. See ",(0,r.jsx)(s.a,{href:"/en/env.html",children:"Environment Variables"}),"."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fglobal-settings.md"]={toc:[{id:"where-to-change-them",text:"Where to change them",depth:2},{id:"quick-reference",text:"Quick reference",depth:2},{id:"custom-openapi-base-urls",text:"Custom OpenAPI base URLs",depth:2},{id:"auto-update-and-auto-restart",text:"Auto update and auto restart",depth:2},{id:"version-notifications",text:"New version DM reminders",depth:3},{id:"auto-upgrading-codex-inside-sessions",text:"Auto-upgrading Codex inside sessions",depth:3},{id:"codex-app-title-prefix",text:"Codex App session title prefix",depth:2},{id:"idle-auto-compact",text:"Idle auto-compact defaults",depth:2},{id:"scheduled-cleanup-of-idle-sessions",text:"Scheduled cleanup of idle sessions",depth:2},{id:"host-overload-alert",text:"Host overload alert",depth:2},{id:"memory-protection-check-before-starting-a-session",text:"Memory protection (check before starting a session)",depth:2},{id:"scheduled-task-timezone",text:"Scheduled task timezone",depth:2},{id:"group-creation-and-repo-picker",text:"Group creation and repo picker",depth:2},{id:"session-tmp",text:"Session temporary directories",depth:2},{id:"provider-recovery",text:"Auto-continue after provider failures",depth:2},{id:"network-and-access",text:"Network and access",depth:2},{id:"owner-read-delegation",text:"Owner authorization for collaborating Bots to read or edit documents",depth:2},{id:"how-built-in-skills-reach-the-cli",text:"How built-in skills reach the CLI",depth:2},{id:"xpi",text:"Separate sessions for each person in a group (XPI, experimental)",depth:2},{id:"faq",text:"FAQ",depth:2}],title:"Global Settings (config.json)",headingTitle:"Global Settings (config.json)",frontmatter:{}},n.d(s,{},{default:o})}}]);