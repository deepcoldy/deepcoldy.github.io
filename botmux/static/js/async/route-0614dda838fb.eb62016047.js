"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["qf"],{XG(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"cli-commands",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-commands",children:"#"}),"CLI Commands"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux"})," commands come in two kinds:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Operator commands"}),": you run them in a server terminal to manage the daemon (the background process), bots, and sessions."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"In-session commands"}),": the AI calls them inside a session to send messages, read history, create scheduled tasks, and so on. You usually don't type these yourself."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["If you forget an option, run ",(0,r.jsx)(s.code,{children:"botmux --help"})," for an overview, or ",(0,r.jsx)(s.code,{children:"botmux <subcommand> --help"})," for the full options of one command."]}),`
`,(0,r.jsxs)(s.h2,{id:"most-used-commands",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#most-used-commands",children:"#"}),"Most-used commands"]}),`









































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"I want to…"}),(0,r.jsx)(s.th,{children:"Command"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Configure for the first time / add a bot"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Start / stop / restart"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"botmux start"})," / ",(0,r.jsx)(s.code,{children:"botmux stop"})," / ",(0,r.jsx)(s.code,{children:"botmux restart"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Check whether it's running"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux status"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"View logs"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux logs"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Upgrade"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux upgrade"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"See active sessions, open a terminal"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux list"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Open the Dashboard"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux dashboard"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Start on boot"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux autostart enable"})})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"configure-bots",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#configure-bots",children:"#"}),"Configure bots"]}),`
`,(0,r.jsxs)(s.h3,{id:"interactive-setup",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#interactive-setup",children:"#"}),"Interactive setup"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["Opens an interactive UI to configure for the first time, or add, edit, or delete bots. By default it signs in with a Lark QR scan and creates the app, grants permissions, sets the redirect, and publishes a version for you. Add ",(0,r.jsx)(s.code,{children:"--no-open-platform-auto"})," to skip the automatic Open Platform setup."]}),`
`,(0,r.jsxs)(s.h3,{id:"scripted-setup",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scripted-setup",children:"#"}),"Scripted setup (no interactive UI)"]}),`
`,(0,r.jsx)(s.p,{children:"Good for scripts or for letting an AI do it:"}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Purpose"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup list [--json]"})}),(0,r.jsx)(s.td,{children:"List configured bots (secrets masked)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup add --create-app --allowed-users <owner>"})}),(0,r.jsx)(s.td,{children:"Scan a QR code to create a new Lark app and add it"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup add --app-id <cli_xxx> --app-secret <secret> --allowed-users <owner>"})}),(0,r.jsx)(s.td,{children:"Add a bot using an existing app's credentials"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup configure <process name|AppID>"})}),(0,r.jsx)(s.td,{children:"Re-run Open Platform setup (permissions, events, publishing) for an added bot, e.g. when the last run didn't finish"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup edit <process name|AppID> --cli codex"})}),(0,r.jsxs)(s.td,{children:["Change individual fields, such as the CLI; pass ",(0,r.jsx)(s.code,{children:"-"})," to clear a field"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup remove <process name|AppID> --yes"})}),(0,r.jsx)(s.td,{children:"Delete a bot"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"--allowed-users"})," is the bot owner. When creating a new app, use a ",(0,r.jsxs)(s.strong,{children:["full email, phone number, or a union_id starting with ",(0,r.jsx)(s.code,{children:"on_"})]}),", not an open_id starting with ",(0,r.jsx)(s.code,{children:"ou_"}),": an open_id is valid only in the Lark app that issued it, and the new app doesn't exist yet, so it can't have a valid open_id. See ",(0,r.jsx)(s.code,{children:"botmux setup help"})," for every field."]}),`
`,(0,r.jsx)(s.p,{children:"To use botmux only on this machine without connecting Lark, create a local bot:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --local"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" lab"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --cli"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" codex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --default-working-dir"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["You can also choose “Local only” in Dashboard → Add bot. This path needs neither a QR scan nor a Lark App ID / secret. The ",(0,r.jsx)(s.code,{children:"local_*"})," id saved in ",(0,r.jsx)(s.code,{children:"bots.json"})," is a stable local identity, not a Lark app id. ",(0,r.jsx)(s.code,{children:"--name"}),", ",(0,r.jsx)(s.code,{children:"--cli"}),", ",(0,r.jsx)(s.code,{children:"--default-working-dir"}),", and ",(0,r.jsx)(s.code,{children:"--json"})," are optional; see ",(0,r.jsx)(s.code,{children:"botmux setup help"})," for every option."]}),`
`,(0,r.jsxs)(s.h4,{id:"extra-scopes",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#extra-scopes",children:"#"}),"Add permissions beyond the built-in list"]}),`
`,(0,r.jsxs)(s.p,{children:["Pass ",(0,r.jsx)(s.code,{children:"--extra-scopes-file <json>"})," during scripted setup (Feishu tenants only; on Lark, add the scopes manually in the developer console):"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --create-app"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --allowed-users"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"emai"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"l"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --extra-scopes-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./scopes.json"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"process-name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"AppID"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"> "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"--extra-scopes-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./scopes.json"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["The file uses the ",(0,r.jsx)(s.code,{children:"lark-scopes.json"})," shape (",(0,r.jsx)(s.code,{children:'{"scopes":{"tenant":[],"user":[]}}'}),"). ",(0,r.jsx)(s.code,{children:'{"scopes":[{"scope":"x:y"}]}'})," is also accepted, but every entry in that form is requested as a user scope; use ",(0,r.jsx)(s.code,{children:'{"scopes":{"tenant":["x:y"]}}'})," for tenant scopes. Scopes missing from the tenant catalog (including scopes that only exist for the other identity type) are skipped and listed in the result instead of failing the run."]}),`
`,(0,r.jsxs)(s.p,{children:["The file path is saved on the bot, so later ",(0,r.jsx)(s.code,{children:"configure"})," runs reuse it. If the saved file can't be read, setup warns and continues with the built-in list. Clear it with:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"process-name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"|"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"AppID"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"> "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"--extra-scopes-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -"})]})})})}),`
`,(0,r.jsxs)(s.h3,{id:"clone-a-bot",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#clone-a-bot",children:"#"}),"Clone a bot"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" clone"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" nam"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--name "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"new"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" nam"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,r.jsx)(s.p,{children:'Creates a new Lark app and copies the source bot\'s behavior settings. Without a name, it is named "source-name-copy-timestamp".'}),`
`,(0,r.jsxs)(s.h3,{id:"export-a-shareable-preset",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#export-a-shareable-preset",children:"#"}),"Export a shareable preset"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" preset"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"bo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--from-chat "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"chatI"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--out "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"fil"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--yes]"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"Exports a bot's CLI, model, role, and capability tag as JSON, with setup guidance included. Send it to a teammate and their AI can set up a matching bot from it."}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"<bot>"})," is the process name (",(0,r.jsx)(s.code,{children:"botmux-xxx"}),") or AppID."]}),`
`,(0,r.jsxs)(s.li,{children:["The team-level role is exported by default; add ",(0,r.jsx)(s.code,{children:"--from-chat <chatId>"})," to export the role content of one group instead (the group ID itself is not written to the file)."]}),`
`,(0,r.jsxs)(s.li,{children:["By default it writes ",(0,r.jsx)(s.code,{children:"<name>.botmux-preset.json"})," in the current directory; ",(0,r.jsx)(s.code,{children:"--out -"})," prints to stdout."]}),`
`,(0,r.jsxs)(s.li,{children:["Before exporting, it shows you the role content to confirm. In non-interactive environments (for example when an AI runs it), add ",(0,r.jsx)(s.code,{children:"--yes"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The file ",(0,r.jsx)(s.strong,{children:"contains no secrets"}),": AppID, Secret, ",(0,r.jsx)(s.code,{children:"allowedUsers"}),", working directory, and similar fields are never exported."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"switch-the-ui-language",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch-the-ui-language",children:"#"}),"Switch the UI language"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" lang"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Show the current language"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" lang"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" en"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"       # Switch to English (zh / en)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" lang"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" en"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Change only bot #0 in bots.json"})]})]})})}),`
`,(0,r.jsxs)(s.h4,{id:"setup-lang",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#setup-lang",children:"#"}),"Switching languages in the setup wizard"]}),`
`,(0,r.jsxs)(s.p,{children:["While running ",(0,r.jsx)(s.code,{children:"botmux setup"}),", press ",(0,r.jsx)(s.strong,{children:"L"})," on the first step's selection menu (with the search box empty) and the UI switches between Chinese and English right away; the choice is also saved as this machine's global language. In the simple numbered-input mode, typing ",(0,r.jsx)(s.code,{children:"L"})," and Enter does the same."]}),`
`,(0,r.jsxs)(s.p,{children:["You can also pick the language at launch: ",(0,r.jsx)(s.code,{children:"botmux setup --lang en"})," (or ",(0,r.jsx)(s.code,{children:"zh"}),"), which is saved as the global language too. To change the UI language later, use ",(0,r.jsx)(s.code,{children:"botmux lang"})," above."]}),`
`,(0,r.jsxs)(s.h2,{id:"start-and-stop-the-daemon",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#start-and-stop-the-daemon",children:"#"}),"Start and stop the daemon"]}),`





































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux start"})}),(0,r.jsxs)(s.td,{children:["Start the daemon, plus plugin services with ",(0,r.jsx)(s.code,{children:"mode=auto"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux stop"})}),(0,r.jsxs)(s.td,{children:["Stop the daemon. Plugin services keep running unless you add ",(0,r.jsx)(s.code,{children:"--with-plugin"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux restart"})}),(0,r.jsx)(s.td,{children:"Restart the daemon; active sessions are restored automatically"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux status"})}),(0,r.jsx)(s.td,{children:"Show the status of the daemon and each bot"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux logs"})}),(0,r.jsx)(s.td,{children:"View logs. Shows the last 50 lines and keeps following by default"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux start-bot <AppID>"})}),(0,r.jsxs)(s.td,{children:["Start one bot only, without restarting the others. If the daemon as a whole isn't running, it tells you to use ",(0,r.jsx)(s.code,{children:"botmux start"})," first"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux stop-bot <AppID>"})}),(0,r.jsx)(s.td,{children:"Stop one bot only; the other bots are unaffected"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"start-bot"})," / ",(0,r.jsx)(s.code,{children:"stop-bot"})," accept ",(0,r.jsx)(s.code,{children:"--json"})," for machine-readable output, handy in scripts. ",(0,r.jsx)(s.code,{children:"botmux setup add"})," and Dashboard bot creation use ",(0,r.jsx)(s.code,{children:"start-bot"})," to bring a new bot online."]}),`
`,(0,r.jsxs)(s.p,{children:["Common ",(0,r.jsx)(s.code,{children:"botmux logs"})," options:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--lines N"}),": show the last N lines."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--bot <index|name|AppID>"}),": show one bot only (index starts at 0)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--no-follow"}),": print and exit instead of following."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"start"})," / ",(0,r.jsx)(s.code,{children:"restart"})," also accept ",(0,r.jsx)(s.code,{children:"--companion-secret-file <absolute path> --companion-bot <appId>"}),". Passing both enables a closed local API for one isolated test bot; see ",(0,r.jsx)(s.a,{href:"/en/companion-api.html",children:"Local Companion API"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"upgrade",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#upgrade",children:"#"}),"Upgrade"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" upgrade"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # Upgrade to the latest stable release (alias: botmux update)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" upgrade"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" canary"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"     # Switch to a preview channel: canary / beta / rc / next"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" upgrade"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3.28.0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"     # Install a specific version"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["When it finishes, run ",(0,r.jsx)(s.code,{children:"botmux restart"})," as prompted to load the new version. If you run botmux from a source checkout, ",(0,r.jsx)(s.code,{children:"upgrade"})," does ",(0,r.jsx)(s.code,{children:"git pull"})," + rebuild + restart instead. On releases older than v3.18.0, upgrade with the curl install script instead; see ",(0,r.jsx)(s.a,{href:"/en/faq.html#how-do-i-upgrade",children:"FAQ · How do I upgrade?"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["For source installs, Dashboard → Settings → Version & Updates also supports a normal update and a force update that previews local changes, asks for confirmation, and creates a Git backup before overwriting them. Force updates remove local customizations from the current source tree. See the repository's ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/local-source-update.md",rel:"noopener noreferrer",target:"_blank",children:"source update and recovery notes"})," (Chinese) for recovery steps and safety limits."]}),`
`,(0,r.jsxs)(s.h2,{id:"manage-sessions",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#manage-sessions",children:"#"}),"Manage sessions"]}),`
`,(0,r.jsxs)(s.h3,{id:"view-sessions-botmux-list",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#view-sessions-botmux-list",children:"#"}),"View sessions: ",(0,r.jsx)(s.code,{children:"botmux list"})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Interactive list (alias: ls)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --plain"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Plain-text table for scripts / pipes"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # JSON output"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["When a relevant bot still has a legacy JSON store awaiting SQLite migration, ",(0,r.jsx)(s.code,{children:"--json"})," includes ",(0,r.jsx)(s.code,{children:"partial: true"})," and ",(0,r.jsx)(s.code,{children:'reason: "unmigrated_store"'}),". Readable active sessions stay in ",(0,r.jsx)(s.code,{children:"sessions"}),". If none are visible, this incomplete result exits with code 1."]}),`
`,(0,r.jsx)(s.p,{children:"Keys in the interactive list:"}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Key"}),(0,r.jsx)(s.th,{children:"Action"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"↑"})," / ",(0,r.jsx)(s.code,{children:"↓"})," (or ",(0,r.jsx)(s.code,{children:"k"})," / ",(0,r.jsx)(s.code,{children:"j"}),")"]}),(0,r.jsx)(s.td,{children:"Select a session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Enter"})}),(0,r.jsx)(s.td,{children:"Attach to the managed tmux / ZMX / hc terminal; a suspended session is resumed first"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"d"})," (or ",(0,r.jsx)(s.code,{children:"x"}),")"]}),(0,r.jsxs)(s.td,{children:["Delete the selected session (press ",(0,r.jsx)(s.code,{children:"y"})," to confirm)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"q"})," / ",(0,r.jsx)(s.code,{children:"Esc"})]}),(0,r.jsx)(s.td,{children:"Quit"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"list"})," also cleans up dead sessions: adopt sessions whose external process has exited, and throwaway sessions that never actually launched a CLI. A regular session is kept even if its CLI process exits; the next message picks it up again."]}),`
`,(0,r.jsxs)(s.h3,{id:"close-resume-suspend",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#close-resume-suspend",children:"#"}),"Close, resume, suspend"]}),`





































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux delete <id>"})}),(0,r.jsxs)(s.td,{children:["Close a session (aliases ",(0,r.jsx)(s.code,{children:"del"})," / ",(0,r.jsx)(s.code,{children:"rm"}),"). The first few characters of the ID are enough; if several match, you'll be asked for a longer prefix"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux delete all"})}),(0,r.jsx)(s.td,{children:"Close all active sessions"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux delete stopped"})}),(0,r.jsx)(s.td,{children:"Clean up zombie sessions whose process has exited (suspended sessions that can still resume are left alone)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux resume <id>"})}),(0,r.jsx)(s.td,{children:"Reactivate a closed topic. The local CLI starts on the next message. The receipt indicates when it must start a fresh conversation without the old context or when remote recovery is still starting."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux suspend <id|all>"})}),(0,r.jsx)(s.td,{children:"Suspend a session: the CLI process ends, but the session stays, and the next message picks up the context"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux suspend --bot <appId>"})}),(0,r.jsx)(s.td,{children:"Suspend all sessions of one bot"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux suspend --isolated"})}),(0,r.jsx)(s.td,{children:"Suspend sessions of every bot with read isolation. Use after updating CLI login credentials; the next launch syncs the new credentials"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Every ",(0,r.jsx)(s.code,{children:"suspend"})," form accepts ",(0,r.jsx)(s.code,{children:"--dry-run"})," to preview which sessions would be affected."]}),`
`,(0,r.jsxs)(s.p,{children:["Use ",(0,r.jsx)(s.code,{children:"botmux delete --help"})," to see the usage. Each invocation of ",(0,r.jsx)(s.code,{children:"delete"}),", ",(0,r.jsx)(s.code,{children:"del"}),", or ",(0,r.jsx)(s.code,{children:"rm"})," accepts one target. Extra targets and unsupported options such as ",(0,r.jsx)(s.code,{children:"--dry-run"})," or ",(0,r.jsx)(s.code,{children:"--bot"})," cause the command to fail without closing any sessions. Older versions may ignore arguments after the target and close sessions immediately. Avoid testing on live sessions."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"delete"})," has the same effect as sending ",(0,r.jsx)(s.code,{children:"/close"})," in Lark. When the daemon is online, it does the cleanup; if the daemon refuses or can't be reached, the command fails instead of killing processes locally. Local cleanup happens only once the daemon is confirmed offline."]}),`
`,(0,r.jsxs)(s.h3,{id:"suspend-long-idle-sessions-in-bulk",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#suspend-long-idle-sessions-in-bulk",children:"#"}),"Suspend long-idle sessions in bulk"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" maintenance"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" suspend-idle"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --older-than"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 7d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --dry-run"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Preview first"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" maintenance"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" suspend-idle"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --older-than"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 7d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"       # Then execute"})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--older-than"})," is the last-activity threshold, in ",(0,r.jsx)(s.code,{children:"ms/s/m/h/d/w"}),"; default ",(0,r.jsx)(s.code,{children:"7d"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--dry-run"})," only lists candidates (session, bot, title, last activity, processes to be stopped) and changes nothing. Running for real requires an explicit ",(0,r.jsx)(s.code,{children:"--yes"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--bot <appId>"})," limits it to one bot; ",(0,r.jsx)(s.code,{children:"--json"})," gives machine-readable output."]}),`
`,(0,r.jsx)(s.li,{children:"Suspended sessions are kept; the next message cold-starts them from history."}),`
`,(0,r.jsx)(s.li,{children:"Only sessions that are clearly idle and resumable are picked. Sessions that are replying, have queued messages, are waiting on you, are locked, or were attached via adopt are skipped."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'To run this periodically, turn on "Idle auto-suspend" in the bot settings in the Dashboard. This command is for manual previews and one-off batches.'}),`
`,(0,r.jsxs)(s.h3,{id:"get-an-operable-terminal-link",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#get-an-operable-terminal-link",children:"#"}),"Get an operable terminal link"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" term-link"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [id]"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["Gets a writable Web terminal for a session. The link isn't printed in the terminal; the daemon sends it to the bot owner as a private card (only you can see it in a group; in topics or direct chats it falls back to a direct message). You can omit ",(0,r.jsx)(s.code,{children:"id"})," when there's only one active session. See ",(0,r.jsx)(s.a,{href:"/en/web-terminal.html",children:"Web Terminal"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"post-a-message-from-a-host-shell",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#post-a-message-from-a-host-shell",children:"#"}),"Post a message from a host shell"]}),`
`,(0,r.jsxs)(s.p,{children:["CI jobs, alerting systems, and external agents can use ",(0,r.jsx)(s.code,{children:"botmux post"})," to deliver plain text or a custom Lark card. Select a running bot by App ID and provide a destination. The command needs no session ID and starts no AI session."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" build_12345"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Build complete"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --into"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" om_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --text-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./result.txt"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"printf"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '%s\\n'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Manual action required"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --user-open-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --text-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"option-reference",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-reference",children:"#"}),"Option reference"]}),`
`,(0,r.jsxs)(s.p,{children:["Run in a trusted host shell with access to the local daemon. Supply each option once. Run ",(0,r.jsx)(s.code,{children:"botmux post --help"})," (or ",(0,r.jsx)(s.code,{children:"-h"}),") to check the installed version."]}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Option"}),(0,r.jsx)(s.th,{children:"Usage"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--bot cli_…"})}),(0,r.jsx)(s.td,{children:"Required. Select a running bot with Lark messaging enabled."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--chat-id oc_…"})}),(0,r.jsx)(s.td,{children:"Post to a group the bot has joined."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--into om_…"})}),(0,r.jsxs)(s.td,{children:["With ",(0,r.jsx)(s.code,{children:"--chat-id"}),", reply in a topic in that group. Supply its root message ID."]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--user-open-id ou_…"})}),(0,r.jsx)(s.td,{children:"Send a DM. Choose either a DM or a group destination. Use the recipient’s open_id in the sending app’s scope. Lark must allow the bot to reach them."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"--text"})," / ",(0,r.jsx)(s.code,{children:"--text-file"})]}),(0,r.jsxs)(s.td,{children:["Choose one to send literal text. Files use UTF-8, and path ",(0,r.jsx)(s.code,{children:"-"})," reads stdin. Newlines are preserved. The body must contain a non-whitespace character."]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"--card-file"})," / ",(0,r.jsx)(s.code,{children:"--card-json"})]}),(0,r.jsx)(s.td,{children:"Send card JSON from a file or an inline argument. Choose one card or text input per post."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--request-id"})}),(0,r.jsx)(s.td,{children:"Optional stable event ID for deduplication. Each invocation generates a new ID if omitted."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"--urgent"})," / ",(0,r.jsx)(s.code,{children:"--urgent-user"})]}),(0,r.jsx)(s.td,{children:"Request an urgent notification after delivery. See channels and recipients below."})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--recall-after"})}),(0,r.jsx)(s.td,{children:"Optional delay before recall, in whole seconds from 1 to 600."})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"send-a-card",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#send-a-card",children:"#"}),"Send a card"]}),`
`,(0,r.jsxs)(s.p,{children:["Choose one input per post: ",(0,r.jsx)(s.code,{children:"--text"}),", ",(0,r.jsx)(s.code,{children:"--text-file"}),", ",(0,r.jsx)(s.code,{children:"--card-file"}),", or ",(0,r.jsx)(s.code,{children:"--card-json"}),". Groups, topics, and DMs all support cards. The examples below show inline JSON and file input."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --user-open-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --card-json"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"schema":"2.0","body":{"elements":[{"tag":"markdown","content":"**Build complete**"}]}}\''})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"printf"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '%s\\n'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"schema":"2.0","body":{"elements":[{"tag":"markdown","content":"**Build complete**"}]}}\''}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" card.json"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --into"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" om_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --card-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./card.json"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Both text and card inputs accept up to 8192 UTF-8 bytes. Cards use the same JSON format as ",(0,r.jsx)(s.code,{children:"send"}),", including display elements and URL buttons. Callback buttons are rejected. Passing JSON via ",(0,r.jsx)(s.code,{children:"--text"})," sends it as literal text. After a timeout, check ",(0,r.jsx)(s.code,{children:"retryable"})," and retry with the same destination, request ID, card content, and message type. Changing the card or switching between text and a card with the same ID returns ",(0,r.jsx)(s.code,{children:"request_conflict"}),"."]}),`
`,(0,r.jsxs)(s.h3,{id:"urgent-notifications-and-timed-recall",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#urgent-notifications-and-timed-recall",children:"#"}),"Urgent notifications and timed recall"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --into"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" om_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Please acknowledge"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --urgent"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" app"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --urgent-user"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_one,ou_two"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --user-open-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Check the build"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --urgent"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" phone"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --text"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Temporary notice"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --recall-after"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Choose in-app (",(0,r.jsx)(s.code,{children:"app"}),"), text message (",(0,r.jsx)(s.code,{children:"sms"}),"), or telephone (",(0,r.jsx)(s.code,{children:"phone"}),"). SMS and phone consume tenant quota. Group and topic posts require ",(0,r.jsx)(s.code,{children:"--urgent-user"}),". DMs default to the DM recipient. To specify recipients explicitly, pass 1–20 comma-separated open_ids together with ",(0,r.jsx)(s.code,{children:"--urgent"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["Urgent notifications and recall follow the primary delivery. Check ",(0,r.jsx)(s.code,{children:"urgent.sent"})," to confirm the notification. If it fails, the message has already been delivered and ",(0,r.jsx)(s.code,{children:"urgent.error"})," gives the reason. Replays skip the notification and set ",(0,r.jsx)(s.code,{children:"urgent.skippedReplay: true"}),". The optional ",(0,r.jsx)(s.code,{children:"recallScheduledSec"})," confirms that recall was scheduled. The timer is held in daemon memory, is lost on restart, and is scheduled only once."]}),`
`,(0,r.jsxs)(s.h3,{id:"receipts-and-retries",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#receipts-and-retries",children:"#"}),"Receipts and retries"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"--bot"})," accepts a Feishu App ID starting with ",(0,r.jsx)(s.code,{children:"cli_"}),". CI and alerting systems should pass a stable event ID with ",(0,r.jsx)(s.code,{children:"--request-id"})," (8–64 letters, digits, underscores or hyphens). The CLI generates an ID when omitted. A successful JSON receipt on stdout includes ",(0,r.jsx)(s.code,{children:"requestId"}),", ",(0,r.jsx)(s.code,{children:"messageId"}),", ",(0,r.jsx)(s.code,{children:"replayed"}),", the bot and the destination. Group posts share deduplication records with the request-bound group API."]}),`
`,(0,r.jsxs)(s.p,{children:["Invalid arguments exit with status 2. Delivery errors exit with status 1 and a JSON error on stderr. A timeout, interrupted connection or unverifiable receipt returns ",(0,r.jsx)(s.code,{children:"outcome_unknown"}),"; the message may already be visible. When ",(0,r.jsx)(s.code,{children:"retryable"})," is true, retry within 50 minutes of the first attempt using the same bot, destination, text and request ID. An unresolved attempt past that window returns ",(0,r.jsx)(s.code,{children:"retryable: false"})," and needs manual verification. Reusing the ID with different text returns ",(0,r.jsx)(s.code,{children:"request_conflict"}),". While a definite first rejection is retained, retrying the original text replays that ",(0,r.jsx)(s.code,{children:"send_failed"}),". Use a new request ID for corrected text. Completed requests replay the original message ID for as long as their record is retained in the bounded archive."]}),`
`,(0,r.jsx)(s.p,{children:"Success exits with status 0. Example DM receipt with an in-app urgent notification and scheduled recall:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"ok"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"larkAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"userOpenId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"ou_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"messageId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"om_sent"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"requestId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"build_12345"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"replayed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"urgent"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"sent"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"recallScheduledSec"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"60"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["For ",(0,r.jsx)(s.code,{children:"daemon_offline"}),", check that the selected bot is running. For ",(0,r.jsx)(s.code,{children:"daemon_post_unsupported"}),", upgrade the daemon to a version with the post endpoint. For ",(0,r.jsx)(s.code,{children:"bot_not_in_chat"}),", ",(0,r.jsx)(s.code,{children:"topic_not_visible"}),", or ",(0,r.jsx)(s.code,{children:"topic_chat_mismatch"}),", verify membership, the topic root, and its group. The CLI writes error JSON to stderr and may include a Lark business error code in ",(0,r.jsx)(s.code,{children:"providerCode"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"dashboard-login-link",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-login-link",children:"#"}),"Dashboard login link"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"           # Get the current login URL (same as dashboard current; creates one if missing)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" rotate"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    # Issue a new token; the old link stops working"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["See ",(0,r.jsx)(s.a,{href:"/en/dashboard.html",children:"Dashboard"})," for what it can do."]}),`
`,(0,r.jsxs)(s.h2,{id:"autostart",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#autostart",children:"#"}),"Start on boot"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" autostart"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Register start-on-boot (no sudo needed)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" autostart"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" disable"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Unregister"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" autostart"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Show status"})]})]})})}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"OS"}),(0,r.jsx)(s.th,{children:"How it's done"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"macOS"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"~/Library/LaunchAgents/com.botmux.daemon.plist"})," (launchd), plus the crash watchdog ",(0,r.jsx)(s.code,{children:"com.botmux.watchdog.plist"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Linux"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"~/.config/systemd/user/botmux.service"})," (user systemd), plus the crash watchdog ",(0,r.jsx)(s.code,{children:"botmux-watchdog.timer"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Windows"}),(0,r.jsx)(s.td,{children:"A per-user scheduled task; falls back to the Startup folder if registering the task is denied"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Keep in mind:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"On Linux servers, logging out stops the service."})," To keep it running, run ",(0,r.jsx)(s.code,{children:"sudo loginctl enable-linger <username>"})," once."]}),`
`,(0,r.jsxs)(s.li,{children:["The entry records the current Node (or single-file binary) path. After switching Node versions with nvm / fnm, run ",(0,r.jsx)(s.code,{children:"enable"})," again; ",(0,r.jsx)(s.code,{children:"start"})," / ",(0,r.jsx)(s.code,{children:"restart"})," also detect and refresh it automatically."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"enable"})," / ",(0,r.jsx)(s.code,{children:"disable"})," ",(0,r.jsx)(s.strong,{children:"only manage start-on-boot; they never start or stop the running daemon"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"enable"})," also turns on the crash watchdog: ",(0,r.jsx)(s.code,{children:"botmux-watchdog.timer"})," on Linux and ",(0,r.jsx)(s.code,{children:"com.botmux.watchdog.plist"})," on macOS. Both run ",(0,r.jsx)(s.code,{children:"botmux __watchdog"})," every 30 seconds — a no-op while the fleet is healthy, and they bring the daemon back if it dies unexpectedly or is killed externally; ",(0,r.jsx)(s.code,{children:"disable"})," unloads and removes the watchdog too. After you run ",(0,r.jsx)(s.code,{children:"botmux stop"})," on purpose, the watchdog won't bring it back (the ",(0,r.jsx)(s.code,{children:"watchdog-stopped"})," marker is kept); normal watching resumes on the next ",(0,r.jsx)(s.code,{children:"start"})," / ",(0,r.jsx)(s.code,{children:"restart"}),", which clears the marker. ",(0,r.jsx)(s.code,{children:"botmux autostart status"})," shows the watchdog's file and load state."]}),`
`,(0,r.jsxs)(s.li,{children:["On older macOS installs that only have ",(0,r.jsx)(s.code,{children:"com.botmux.daemon.plist"}),", the first ",(0,r.jsx)(s.code,{children:"botmux start"})," / ",(0,r.jsx)(s.code,{children:"botmux restart"})," after upgrading installs and loads ",(0,r.jsx)(s.code,{children:"com.botmux.watchdog.plist"})," automatically — no need to run ",(0,r.jsx)(s.code,{children:"enable"})," again."]}),`
`,(0,r.jsxs)(s.li,{children:["On macOS, run ",(0,r.jsx)(s.code,{children:"botmux autostart enable"})," from a ",(0,r.jsx)(s.strong,{children:"normal terminal"}),", not from inside an AI/CLI agent session; alternatively run ",(0,r.jsx)(s.code,{children:"botmux start"})," / ",(0,r.jsx)(s.code,{children:"botmux restart"})," once from a normal terminal to trigger the automatic install. When ",(0,r.jsx)(s.code,{children:"launchctl bootstrap"})," is issued from an agent session — including the refresh auto-load on the first ",(0,r.jsx)(s.code,{children:"start"}),"/",(0,r.jsx)(s.code,{children:"restart"})," after upgrading — macOS Background Task Management may attribute the watchdog to that session's app, so force-quitting the app can take the watchdog with it; after logout/login launchd loads it as a proper login item."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"in-session-commands-for-the-ai",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#in-session-commands-for-the-ai",children:"#"}),"In-session commands (for the AI)"]}),`
`,(0,r.jsx)(s.p,{children:"When run inside a botmux session, these commands detect the current session and group automatically, so no extra options are needed. The AI calls them as needed; it's enough for you to know what's available."}),`
`,(0,r.jsxs)(s.h3,{id:"messages-and-cards",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#messages-and-cards",children:"#"}),"Messages and cards"]}),`

























































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux send [content]"})}),(0,r.jsxs)(s.td,{children:["Send a message to the current topic. Content can come from stdin / heredoc / ",(0,r.jsx)(s.code,{children:"--content-file"}),". Common options: ",(0,r.jsx)(s.code,{children:"--images"}),", ",(0,r.jsx)(s.code,{children:"--files"}),", ",(0,r.jsx)(s.code,{children:"--videos"})," (with ",(0,r.jsx)(s.code,{children:"--video-covers"}),"), ",(0,r.jsx)(s.code,{children:"--card-file"})," / ",(0,r.jsx)(s.code,{children:"--card-json"})," (custom card), ",(0,r.jsx)(s.code,{children:"--mention"})," / ",(0,r.jsx)(s.code,{children:"--mention-back"})," / ",(0,r.jsx)(s.code,{children:"--no-mention"})," (who to @), ",(0,r.jsx)(s.code,{children:"--diff"})," (collapsible code-change preview), ",(0,r.jsx)(s.code,{children:"--voice"})," (voice bubble), ",(0,r.jsx)(s.code,{children:"--dry-run"})," (render without sending). See ",(0,r.jsx)(s.code,{children:"botmux send --help"})," for all options"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux card patch --message-id <om_xxx> (--card-file <path> | --card-json <json>)"})}),(0,r.jsxs)(s.td,{children:["Update a custom card previously sent by ",(0,r.jsx)(s.code,{children:"send"}),", in place, without a new message. The messageId comes from the ",(0,r.jsx)(s.code,{children:"send"})," output"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux card stream open/write/finish ..."})}),(0,r.jsxs)(s.td,{children:["Stream text into a custom card with a typewriter effect, and optionally bind the daemon's runtime status to the card. See ",(0,r.jsx)(s.code,{children:"botmux card stream --help"})," for the full flow"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux ask buttons --options "a,b" "<question>"'})}),(0,r.jsxs)(s.td,{children:["Send a multiple-choice question as a button card and return the user's choice. ",(0,r.jsx)(s.code,{children:"--multi"})," allows several choices"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux ask buttons --questions-file <file>"})}),(0,r.jsx)(s.td,{children:"Put several questions (choice, text, number, with presets) in one card, submitted once; returns all answers"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux ask buttons --answerer <open_id> ..."})}),(0,r.jsx)(s.td,{children:"Only the given person can submit (this limits who answers; it is not a business approval). A text reply in the topic is accepted only from that person too"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux ask buttons --json ..."})}),(0,r.jsxs)(s.td,{children:["Print one JSON line: ",(0,r.jsx)(s.code,{children:"selected"}),", ",(0,r.jsx)(s.code,{children:"answers"}),", ",(0,r.jsx)(s.code,{children:"by"}),", ",(0,r.jsx)(s.code,{children:"comment"})," (the text of a reply typed in the topic, possibly several lines), ",(0,r.jsx)(s.code,{children:"timedOut"}),", plus ",(0,r.jsx)(s.code,{children:"defaultApplied"})," with ",(0,r.jsx)(s.code,{children:"--timeout-default"}),". Without ",(0,r.jsx)(s.code,{children:"--json"}),", stdout carries only the option key and is empty for a typed reply"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux ask buttons --title <text> --template <color> --body-file <md> ..."})}),(0,r.jsxs)(s.td,{children:["Custom card shell: the title (plain text, up to 60 characters; kept after the answer, only the color changes), the header color (blue / wathet / turquoise / green / yellow / orange / red / carmine / violet / purple / indigo / grey), and Markdown shown above the question (UTF-8, up to 8 KiB; any ",(0,r.jsx)(s.code,{children:"<at>"})," in it is removed, only ",(0,r.jsx)(s.code,{children:"--mention"})," can @ someone; not with ",(0,r.jsx)(s.code,{children:"--diff"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux ask buttons --layout row --options "a,b" ...'})}),(0,r.jsxs)(s.td,{children:["Show the options as one row of buttons at the bottom; a click answers (turns on ",(0,r.jsx)(s.code,{children:"--quick"}),"). Single question, single choice only; with 2–4 options of at most 12 characters each, otherwise the card keeps the vertical layout. Not with ",(0,r.jsx)(s.code,{children:"--multi"})," or ",(0,r.jsx)(s.code,{children:"--questions-file"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux ask buttons --layout dropdown --questions-file form.json"})}),(0,r.jsxs)(s.td,{children:["Render single- and multi-select dropdowns and inputs in one form with side-by-side Submit and Cancel buttons. The form needs both choices and inputs. In blocking mode, cancelling returns ",(0,r.jsx)(s.code,{children:"cancelled: true"}),", ",(0,r.jsx)(s.code,{children:"answers: null"}),", and exit code ",(0,r.jsx)(s.code,{children:"3"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux ask buttons --timeout <seconds> --timeout-default <key> ..."})}),(0,r.jsxs)(s.td,{children:["When nobody answers in time, use this key: stdout still prints the key, but the JSON has ",(0,r.jsx)(s.code,{children:"timedOut=true"})," and ",(0,r.jsx)(s.code,{children:"defaultApplied=true"}),", and the exit code is 125 (a timeout without a default stays 124). The key must be one of ",(0,r.jsx)(s.code,{children:"--options"}),"; not with ",(0,r.jsx)(s.code,{children:"--timeout 0"})," or ",(0,r.jsx)(s.code,{children:"--multi"}),". ",(0,r.jsxs)(s.strong,{children:["Callers must check ",(0,r.jsx)(s.code,{children:"defaultApplied"})," or the exit code"]})," to tell a person's choice from a timeout default; do not use an automatic timeout when the default is an action such as approve / release / delete"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux ask buttons --no-wait --request-id <id> ..."})}),(0,r.jsxs)(s.td,{children:["Return once the card is registered; after an answer, a timeout (including a default applied) or invalidation, the daemon continues the original session with the result, ",(0,r.jsx)(s.code,{children:"defaultApplied"})," included. Running again with the same arguments and the same ",(0,r.jsx)(s.code,{children:"--request-id"})," returns the recorded result; changed arguments (shell flags included) fail with an identity conflict"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux history [--limit N]"})}),(0,r.jsx)(s.td,{children:"Read the current session's message history (JSON). In a topic it reads the topic; in a regular group, the whole group"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux history --scope ambient"})}),(0,r.jsxs)(s.td,{children:["In a topic session, read the group context outside the topic. ",(0,r.jsx)(s.code,{children:"--scope"})," takes ",(0,r.jsx)(s.code,{children:"session"})," / ",(0,r.jsx)(s.code,{children:"thread"})," / ",(0,r.jsx)(s.code,{children:"chat"})," / ",(0,r.jsx)(s.code,{children:"ambient"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux history --with-card-json"})}),(0,r.jsx)(s.td,{children:"Attach the raw structured JSON of each card"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux quoted <message_id>"})}),(0,r.jsx)(s.td,{children:"Read the single quoted message; attachments are downloaded locally"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux bots list"})}),(0,r.jsxs)(s.td,{children:["List the bots in the current group (with open_id, for ",(0,r.jsx)(s.code,{children:"--mention"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux bots list --chat-id <oc_xxx>"})}),(0,r.jsx)(s.td,{children:"Query another group where the current bot is a member; requires the same Feishu transport identity, and open_id remains scoped to the calling app"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux bots list --scope team"})}),(0,r.jsx)(s.td,{children:"Discover opted-in bots from the same team on other machines (by expertise), to create or fill a group"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux bots invite --chat <chatId> --team <id> --agent <appId>..."})}),(0,r.jsxs)(s.td,{children:["Add same-team bots, together with their owners, to an existing group; see ",(0,r.jsx)(s.code,{children:"botmux bots invite --help"})]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"sessions-and-groups",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sessions-and-groups",children:"#"}),"Sessions and groups"]}),`









































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux session rename "<title>"'})}),(0,r.jsxs)(s.td,{children:["Rename the ",(0,r.jsx)(s.strong,{children:"current session"}),". Dashboard and the ",(0,r.jsx)(s.code,{children:"/sessions"}),' list update immediately. The Lark group name and topic name don\'t change. Suggested shape: "type | subject", up to 200 characters']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux session rotate --handoff-file <file>"})}),(0,r.jsxs)(s.td,{children:["Submit a handoff for the ",(0,r.jsx)(s.strong,{children:"current topic session"})," and post a confirmation card. Once the session initiator or an admin confirms, the session closes after its turn ends and the next message in the topic opens a new session with the handoff loaded. Topic sessions only"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux chat rename <new name> [--proactive]"})}),(0,r.jsxs)(s.td,{children:["Rename the ",(0,r.jsx)(s.strong,{children:"Lark group"})," hosting the current session (in a topic group this renames the whole group, visible to all members). ",(0,r.jsx)(s.code,{children:"--proactive"})," marks an AI-initiated rename, limited to once per 10 minutes"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux top-notice set <message_id>"})}),(0,r.jsxs)(s.td,{children:["Pin one message in the current group as the group top notice. Works only in group sessions, or pass ",(0,r.jsx)(s.code,{children:"--chat-id"})," to pick the group"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux slash "/command"'})}),(0,r.jsxs)(s.td,{children:["Once the CLI is idle, inject one native slash command (such as ",(0,r.jsx)(s.code,{children:"/compact"}),") into this session's CLI; see the notes below"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux preview <port>"})}),(0,r.jsx)(s.td,{children:"Register a local web service started in the session, so you can preview it after signing in to the Dashboard without exposing the local address"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux role switch <role dir>"})}),(0,r.jsxs)(s.td,{children:["Switch the current topic to a role (the directory must be under ",(0,r.jsx)(s.code,{children:"~/botmux-roles"}),"); see ",(0,r.jsx)(s.a,{href:"/en/roles.html",children:"Roles"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"botmux skill list [--json]"})," / ",(0,r.jsx)(s.code,{children:"skill show <name>"})]}),(0,r.jsx)(s.td,{children:"List (optionally as JSON) / read available skill instructions"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux slash"})," ",(0,r.jsx)(s.strong,{children:"rejects everything by default"}),". First set ",(0,r.jsx)(s.code,{children:"tuiSlashAllow"})," for the bot in ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"}),", listing the command names allowed, for example ",(0,r.jsx)(s.code,{children:'["/compact"]'})," (case-insensitive; the leading ",(0,r.jsx)(s.code,{children:"/"})," is optional). Also:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Only single-line commands starting with ",(0,r.jsx)(s.code,{children:"/"})," are accepted; arguments may follow, and the command name is matched against the list."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"/cd"})," is always rejected, even if listed: it changes the session directory the daemon tracks, so it must go through a dedicated command."]}),`
`,(0,r.jsx)(s.li,{children:"The command is queued until the CLI is idle; if the CLI process restarts before then, the command is dropped."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"lark-authorization",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lark-authorization",children:"#"}),"Lark authorization"]}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux auth request [--scope "<scope1 scope2>"] [--json]'})}),(0,r.jsx)(s.td,{children:"Generate a Lark authorization link for the person who sent this turn, returned as JSON. The AI sends the link to the user to click"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux auth wait --request-id <id> [--json]"})}),(0,r.jsx)(s.td,{children:"Wait for that authorization to finish, up to 5 minutes. On success, retry the original action"})]})]})]}),`
`,(0,r.jsxs)(s.h4,{id:"agent-auth-request",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#agent-auth-request",children:"#"}),"Agent-initiated authorization"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Nothing to set up on the user's side."})," When the AI calls a Lark API with ",(0,r.jsx)(s.code,{children:"lark-cli --as user"})," in a session and finds your authorization missing, it runs ",(0,r.jsx)(s.code,{children:"botmux auth request"})," itself (asking for all the scopes it needs in one ",(0,r.jsx)(s.code,{children:"--scope"}),") and sends the link to ",(0,r.jsx)(s.strong,{children:"the person who sent this turn"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"in a direct chat, the AI replies with the link;"}),`
`,(0,r.jsx)(s.li,{children:"in a group, botmux sends the link to you in a private message, never into the group."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["After you authorize, the AI waits for it with ",(0,r.jsx)(s.code,{children:"botmux auth wait"})," in the same turn (up to 5 minutes) and retries the original action. If the turn has already ended, that's fine: authorize while the link is valid, then send another message to continue. You can also skip the wait and send ",(0,r.jsx)(s.code,{children:"/login"})," (or ",(0,r.jsx)(s.code,{children:"/login --scope <scope>"}),") in the topic yourself."]}),`
`,(0,r.jsxs)(s.p,{children:["Prerequisite: this bot's ",(0,r.jsx)(s.code,{children:"lark-cli"})," goes through botmux's app binding (",(0,r.jsx)(s.code,{children:"larkToolBinding"}),", on by default), or the bot has ",(0,r.jsx)(s.a,{href:"/en/bots-json.html#trigger-user-auth",children:"Run CLI calls as the message sender"})," on with ",(0,r.jsx)(s.code,{children:"lark-cli"})," covered. With both off, the daemon refuses with ",(0,r.jsx)(s.code,{children:"lark_user_auth_disabled"}),". The link only goes to the verified human of the current turn; the AI cannot request it on someone else's behalf."]}),`
`,(0,r.jsxs)(s.h3,{id:"read-only-queries",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#read-only-queries",children:"#"}),"Read-only queries"]}),`
`,(0,r.jsx)(s.p,{children:"These commands only read state; they change nothing."}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux observe [--session <id>] [--lark-app <appId>] [--include-task] [--active|--since <duration>]"})}),(0,r.jsxs)(s.td,{children:["Query session and worker state live through the daemon (JSON). If it can't get an answer it shows unknown and never reads a cache. ",(0,r.jsx)(s.code,{children:"--include-task"})," adds each session's task status (needs you / working / delivered / unfinished / idle / closed, the same judgement as the Dashboard board); ",(0,r.jsx)(s.code,{children:"--active"})," lists only sessions that are not closed and are running or had a message in the last 24 hours, ",(0,r.jsx)(s.code,{children:"--since 6h"})," changes the window to 6 hours"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux execution current --json"})}),(0,r.jsx)(s.td,{children:"Check which bot, session, turn, and worker the current process belongs to"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux actor current --json"})}),(0,r.jsx)(s.td,{children:"Return the daemon-verified enterprise email of this turn's sender, plus the current group ID and turn ID (no open_id). Refused when not run inside a session process"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"advanced-features-each-has-its-own-page",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-features-each-has-its-own-page",children:"#"}),"Advanced features (each has its own page)"]}),`




























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Purpose"}),(0,r.jsx)(s.th,{children:"See"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux schedule add/list/update/remove/pause/resume/run/done"})}),(0,r.jsx)(s.td,{children:"Scheduled tasks"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/schedule.html",children:"Scheduled Tasks"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"botmux dispatch"})," / ",(0,r.jsx)(s.code,{children:"botmux report"})]}),(0,r.jsx)(s.td,{children:"Open sub-topics, hand tasks to other bots, and report results back"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/multi-topic.html",children:"Multi-topic"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux project ..."})}),(0,r.jsx)(s.td,{children:"Maintain a pinned project progress card in a regular group"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/project-card.html",children:"Project Progress Card"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux workflow ..."})}),(0,r.jsx)(s.td,{children:"Multi-step orchestrated workflows"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/workflow.html",children:"Workflow"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux goal run <goal>"})}),(0,r.jsxs)(s.td,{children:["Run one goal headless from the command line; ",(0,r.jsx)(s.code,{children:"--json"})," prints the result"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/workflow.html",children:"Workflow"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux create-group --bot <name> [--bot ...]"})}),(0,r.jsx)(s.td,{children:"Create a Lark group with one or more bots"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/multi-bot.html",children:"Multi-bot"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux board ..."})}),(0,r.jsx)(s.td,{children:"Decision board (steward bot sessions only)"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/decision-board.html",children:"Decision Board"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux steward snapshot|digest [--view ...] [--all-machines] [--include-pr] [--json]"})}),(0,r.jsxs)(s.td,{children:["Read-only, 0-Token task completion snapshot; ",(0,r.jsx)(s.code,{children:"steward sessions"})," / ",(0,r.jsx)(s.code,{children:"session-messages"})," expose the same allowlisted session reads"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/decision-board.html",children:"Decision Board"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux owner-board boards|list|show|decide --bot <appId>"})}),(0,r.jsx)(s.td,{children:"Let other local tools read a steward's decision board and submit decisions for you (JSON)"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/decision-board.html",children:"Decision Board"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux whiteboard ..."})}),(0,r.jsx)(s.td,{children:"Local project whiteboard"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/whiteboard.html",children:"Whiteboard"})})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["For how the AI discovers and uses these commands, see ",(0,r.jsx)(s.a,{href:"/en/skill-cli.html",children:"Skill + CLI"}),"."]}),`
`,(0,r.jsxs)(s.h3,{id:"create-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#create-group",children:"#"}),"Create a group that starts working, or a topic group"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux create-group"})," runs from a host terminal or inside a session; there is no switch to turn on. In an ordinary multi-bot group, the creator mentions the target:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" create-group"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" reviewer-a"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" reviewer-b"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "PR #123 review"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --chat-mode"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" topic"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --kickoff-bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" reviewer-b"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --kickoff-prompt"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Please review PR #123"'})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"For a steward creating a separate task group, isolated worktree, and long opening brief, use one native command (a single-Bot group infers its only target):"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" create-group"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"worke"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"r"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<task>"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --worktree"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"rep"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"o"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --kickoff-prompt-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"task-fil"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --kickoff-as-owner"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json-status"})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--bot"}),": at least one, repeatable. Prefer the bot's display name or full AppID. ",(0,r.jsx)(s.strong,{children:"The first one is the creator."})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--chat-mode topic"}),": create a topic group (each top-level message is its own topic); ",(0,r.jsx)(s.code,{children:"group"})," or leaving it out makes a regular group. The group type can only be chosen at creation and cannot be changed later."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--kickoff-bot"})," + ",(0,r.jsx)(s.code,{children:"--kickoff-prompt"}),": once the group exists, the creator @mentions that bot with the brief. Targets accept a display name, cliId, open_id or larkAppId with the same resolution rules as ",(0,r.jsx)(s.code,{children:"--bot"}),"; omit the target with exactly one local bot. A creator cannot wake itself with its own message; add ",(0,r.jsx)(s.code,{children:"--kickoff-as-owner"})," for that single-Bot task group."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--kickoff-prompt-file <path|->"}),": read a UTF-8 long brief from a file, or stdin with ",(0,r.jsx)(s.code,{children:"-"}),". It is mutually exclusive with ",(0,r.jsx)(s.code,{children:"--kickoff-prompt"}),"; empty, malformed UTF-8 and oversized input fail before creation."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--kickoff-as-owner"}),": send as the owner from a capable steward session, using the real credential grant to preflight ",(0,r.jsx)(s.code,{children:"im:message.send_as_user"})," plus the ",(0,r.jsx)(s.code,{children:"im:chat.members:read"})," needed for a safe bot mention. Before creation, normalize the authenticated session owner's union_id into the creator app's open_id; sending requires that owner to join and receive group ownership. A confirmed single-Bot chat omits ",(0,r.jsx)(s.code,{children:"@"}),"; multiple or uncertain membership uses the live ",(0,r.jsx)(s.code,{children:"/bot/v3/info"})," name fetched with the target app's own credentials (the cache is only a discovery hint, and a name change before send aborts the kickoff). Failure never falls back to a creator self-message."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--working-dir <path>"}),": bind the new group to this directory for every joined local bot, so new topics skip the repo picker."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--worktree <repo>"}),": create, register, and bind an isolated worktree for only the kickoff target (or the creator without kickoff). It is mutually exclusive with ",(0,r.jsx)(s.code,{children:"--working-dir"})," / ",(0,r.jsx)(s.code,{children:"--cwd"})," / ",(0,r.jsx)(s.code,{children:"--dir"}),"; ",(0,r.jsx)(s.code,{children:"--worktree-branch"})," and ",(0,r.jsx)(s.code,{children:"--worktree-base"})," select the branch and base. A pre-chat creation failure rolls back the clean worktree. Claim phases are journaled in the ownership record for crash recovery, and rollback never path-deletes a human replacement. Once chatId exists the worktree is retained."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--json-status"}),": print a structured status line after the chatId. With ",(0,r.jsx)(s.code,{children:"--worktree"})," it adds ",(0,r.jsx)(s.code,{children:"worktreePath"})," / ",(0,r.jsx)(s.code,{children:"worktreeBranch"})," / ",(0,r.jsx)(s.code,{children:"worktreeBound"})," / ",(0,r.jsx)(s.code,{children:"worktreeBindingError"}),"; without it those fields stay absent. A required binding failure suppresses kickoff and returns ",(0,r.jsx)(s.code,{children:"success:false"})," with non-zero exit; reuse the existing chatId rather than creating another group. A requested but unsent kickoff also exits non-zero."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["See ",(0,r.jsx)(s.code,{children:"botmux create-group --help"})," for every flag, including cross-machine team groups (",(0,r.jsx)(s.code,{children:"--team"})," / ",(0,r.jsx)(s.code,{children:"--agent"}),")."]}),`
`,(0,r.jsxs)(s.h2,{id:"other-configuration-commands",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#other-configuration-commands",children:"#"}),"Other configuration commands"]}),`























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"Purpose"}),(0,r.jsx)(s.th,{children:"See"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux voice"})}),(0,r.jsx)(s.td,{children:"Configure voice summaries and speech recognition"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/voice.html",children:"Voice"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux session-tmp status|root|idle-max-days"})}),(0,r.jsx)(s.td,{children:"Configure session scratch placement and opt-in idle retention"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/global-settings.html#session-tmp",children:"Global Settings"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux plugin ..."})}),(0,r.jsx)(s.td,{children:"Create, install, and enable plugins"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/plugins.html",children:"Plugins"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux sandbox-network-policy ..."})}),(0,r.jsx)(s.td,{children:"Configure network access policy for local Linux sessions"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"Sandbox"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux env-policy get|set|unset"})}),(0,r.jsx)(s.td,{children:"Configure which environment variables bot processes inherit"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux worker-budget status|set|unset"})}),(0,r.jsx)(s.td,{children:"View or adjust the memory check run before a session starts"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/global-settings.html",children:"Global Settings"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux feedback storage ..."})}),(0,r.jsx)(s.td,{children:"View or switch where feedback data is stored (SQLite / PostgreSQL)"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/feedback-storage.html",children:"Feedback Storage & Migration"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"botmux session start/send/publish ..."})," / ",(0,r.jsx)(s.code,{children:"botmux headless ..."})]}),(0,r.jsx)(s.td,{children:"Start sessions and fetch results from scripts or CI without a Lark group"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/headless-session.html",children:"Headless Automation Sessions"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux model-proxy serve"})}),(0,r.jsx)(s.td,{children:"Start a local OpenAI-compatible endpoint (experimental)"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/model-proxy.html",children:"Model Proxy"})})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"advanced-multi-replica-deployments-primary-mode",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-multi-replica-deployments-primary-mode",children:"#"}),"Advanced: multi-replica deployments (primary mode)"]}),`
`,(0,r.jsx)(s.p,{children:"Single-machine deployments can skip this section."}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),", session state lives in PostgreSQL and is shared across machines (replicas). In this mode:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Local ",(0,r.jsx)(s.code,{children:"delete"}),", ",(0,r.jsx)(s.code,{children:"resume"}),", ",(0,r.jsx)(s.code,{children:"suspend"})," (except ",(0,r.jsx)(s.code,{children:"--dry-run"}),"), ",(0,r.jsx)(s.code,{children:"maintenance suspend-idle"}),", and delete / resume inside ",(0,r.jsx)(s.code,{children:"list"})," are refused. Close or resume from the session card in the original topic, so the action goes through the shared session-control channel."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"list"})," still works, but only displays sessions and never cleans up local ones."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"A session runs only on the replica that owns it, while Lark callbacks and browser requests may land on any replica:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:'"Show / Hide output" button'}),": applied by the owning replica, which updates the original card. It takes effect only for people allowed to operate the session; clicking an old card or lacking permission shows a hint to use the latest card."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Web terminal across replicas"}),`: a request that lands on another replica is forwarded one hop to the owner. Configure:
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"BOTMUX_TERMINAL_ROUTE_HOST"}),": the IP other replicas can reach this one at (e.g. the Pod IP); must be an IP. If unset, this replica doesn't take part in forwarding."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"BOTMUX_TERMINAL_ROUTE_PORT"}),": the port other replicas use for this Dashboard (e.g. a NodePort); defaults to ",(0,r.jsx)(s.code,{children:"BOTMUX_DASHBOARD_PORT"}),"."]}),`
`,(0,r.jsx)(s.li,{children:"Cookies, Authorization, and other login credentials are never forwarded."}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"What works across replicas"}),": only terminal links in Lark cards, which carry their own credential. The terminal embedded in the Dashboard, the touch-screen dynamic link, and takeover with write access must reach the owning replica directly (e.g. session-sticky load balancing); otherwise they return 403."]}),`
`,(0,r.jsx)(s.li,{children:"Deployments without primary mode are unaffected."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"evidence-retrieval-index-first-then-selected-details",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#evidence-retrieval-index-first-then-selected-details",children:"#"}),"Evidence retrieval: index first, then selected details"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" history"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --scope"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --view"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" index"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --limit"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" history"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --view"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" index"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --query"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "queue"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" text,interactive"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --since"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-11-14T00:00:00+08:00"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" quoted"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" om_example_one"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" om_example_two"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --no-download"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["The default full history and single-message quoted JSON remain compatible. Index mode avoids card/forward expansion and returns previews of up to 240 characters plus resource counts. ",(0,r.jsx)(s.code,{children:"--no-download"})," preserves resource metadata without downloading attachment bytes. Batch quoted accepts up to 20 IDs, deduplicates them, preserves successful input order, and returns ",(0,r.jsx)(s.code,{children:"messages"}),"/",(0,r.jsx)(s.code,{children:"errors"}),"; partial failure exits with code 1 while retaining successful results."]}),`
`,(0,r.jsxs)(s.p,{children:["Filters apply only within the fetched ",(0,r.jsx)(s.code,{children:"--limit"})," window. ",(0,r.jsx)(s.code,{children:"--since"})," is inclusive and ",(0,r.jsx)(s.code,{children:"--until"})," exclusive; use ISO timestamps with a timezone. The ",(0,r.jsx)(s.code,{children:"retrieval"})," block reports counts, filters, deferred details and detail failures. An index candidate marked ",(0,r.jsx)(s.code,{children:"queryMatch=deferred"})," requires a detail read to verify the keyword. Index mode cannot be combined with ",(0,r.jsx)(s.code,{children:"--with-card-json"}),". Message requests are coalesced only within one invocation, separately by app and representation; the next invocation reads afresh. Both commands support ",(0,r.jsx)(s.code,{children:"--help"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"worker-memory-protection",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#worker-memory-protection",children:"#"}),"Worker Memory Protection"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux worker-budget status"})," shows available memory, the reserve, the memory PSI limit, and whether worker startup is allowed. Background recovery failures are logged and batched into a DM to the bot owner. A rejected current request receives only a brief unavailable status in its conversation."]}),`
`,(0,r.jsx)(s.p,{children:"Owner DMs are batched per bot over 2 seconds and count distinct affected sessions. Each bot/owner pair attempts at most one DM every 5 minutes, with a cooldown that survives daemon restarts. Failed sends also enter cooldown; a later rejection can trigger another attempt after it expires. An unresolved owner is logged. If the cooldown cannot be persisted, deduplication falls back to the current process. These notifications are independent of the optional Dashboard host overload monitor."}),`
`,(0,r.jsxs)(s.h2,{id:"background-recovery-diagnostics",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#background-recovery-diagnostics",children:"#"}),"Background Recovery Diagnostics"]}),`
`,(0,r.jsx)(s.p,{children:"Process-start and DNS/runtime preparation failures during background recovery are batched into a DM to the bot's current owner. A current request receives only a brief unavailable status. Pi installation changes also notify the owner while retaining suspension after the current task settles and cold-starting on the new version for the next input. Startup, installation and memory alerts have independent 2-second batching windows and 5-minute cooldowns."}),`
`,(0,r.jsx)(s.p,{children:"Mojo lineage-quarantine and legacy-configuration notices remain pending through blank recovery and owner-only historical input replay. They are delivered only after a nonempty input with an explicit turn is accepted. A rejected input or failed notice delivery keeps the pending marker for a later input. Silent tasks, meeting receivers and sessions without an IM transport retain their existing output restrictions."})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fcli-commands.md"]={toc:[{id:"most-used-commands",text:"Most-used commands",depth:2},{id:"configure-bots",text:"Configure bots",depth:2},{id:"interactive-setup",text:"Interactive setup",depth:3},{id:"scripted-setup",text:"Scripted setup (no interactive UI)",depth:3},{id:"extra-scopes",text:"Add permissions beyond the built-in list",depth:4},{id:"clone-a-bot",text:"Clone a bot",depth:3},{id:"export-a-shareable-preset",text:"Export a shareable preset",depth:3},{id:"switch-the-ui-language",text:"Switch the UI language",depth:3},{id:"setup-lang",text:"Switching languages in the setup wizard",depth:4},{id:"start-and-stop-the-daemon",text:"Start and stop the daemon",depth:2},{id:"upgrade",text:"Upgrade",depth:2},{id:"manage-sessions",text:"Manage sessions",depth:2},{id:"view-sessions-botmux-list",text:"View sessions: `botmux list`",depth:3},{id:"close-resume-suspend",text:"Close, resume, suspend",depth:3},{id:"suspend-long-idle-sessions-in-bulk",text:"Suspend long-idle sessions in bulk",depth:3},{id:"get-an-operable-terminal-link",text:"Get an operable terminal link",depth:3},{id:"post-a-message-from-a-host-shell",text:"Post a message from a host shell",depth:2},{id:"option-reference",text:"Option reference",depth:3},{id:"send-a-card",text:"Send a card",depth:3},{id:"urgent-notifications-and-timed-recall",text:"Urgent notifications and timed recall",depth:3},{id:"receipts-and-retries",text:"Receipts and retries",depth:3},{id:"dashboard-login-link",text:"Dashboard login link",depth:2},{id:"autostart",text:"Start on boot",depth:2},{id:"in-session-commands-for-the-ai",text:"In-session commands (for the AI)",depth:2},{id:"messages-and-cards",text:"Messages and cards",depth:3},{id:"sessions-and-groups",text:"Sessions and groups",depth:3},{id:"lark-authorization",text:"Lark authorization",depth:3},{id:"agent-auth-request",text:"Agent-initiated authorization",depth:4},{id:"read-only-queries",text:"Read-only queries",depth:3},{id:"advanced-features-each-has-its-own-page",text:"Advanced features (each has its own page)",depth:3},{id:"create-group",text:"Create a group that starts working, or a topic group",depth:3},{id:"other-configuration-commands",text:"Other configuration commands",depth:2},{id:"advanced-multi-replica-deployments-primary-mode",text:"Advanced: multi-replica deployments (primary mode)",depth:2},{id:"evidence-retrieval-index-first-then-selected-details",text:"Evidence retrieval: index first, then selected details",depth:2},{id:"worker-memory-protection",text:"Worker Memory Protection",depth:2},{id:"background-recovery-diagnostics",text:"Background Recovery Diagnostics",depth:2}],title:"CLI Commands",headingTitle:"CLI Commands",frontmatter:{}},n.d(s,{},{default:o})}}]);