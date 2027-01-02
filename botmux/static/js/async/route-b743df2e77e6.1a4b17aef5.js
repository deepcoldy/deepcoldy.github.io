"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["wf"],{m(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"feedback-storage--migration",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#feedback-storage--migration",children:"#"}),"Feedback Storage & Migration"]}),`
`,(0,r.jsxs)(s.h2,{id:"supabase",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supabase",children:"#"}),"Supabase"]}),`
`,(0,r.jsxs)(s.p,{children:["The optional Supabase backend uses ",(0,r.jsx)(s.code,{children:"@supabase/supabase-js"}),` and installation-bound
transactional RPCs. SQLite and PostgreSQL feedback sources can migrate directly
to an independently bootstrapped Supabase schema. Sessions and schedules remain
outside this migration.`]}),`
`,(0,r.jsxs)(s.p,{children:["Configure a candidate with ",(0,r.jsx)(s.code,{children:'backend: "supabase"'}),` and
`,(0,r.jsx)(s.code,{children:"supabase: { url, keyRef, schema, requestTimeoutMs }"}),`. Use an HTTPS project URL,
a private server secret reference such as `,(0,r.jsx)(s.code,{children:"env:SUPABASE_KEY"}),`, and a dedicated
schema. Configuring a candidate does not change active storage.`]}),`
`,(0,r.jsxs)(s.p,{children:["Generate SQL with ",(0,r.jsx)(s.code,{children:"botmux feedback storage supabase-schema"}),`; an administrator
must review and install it in the target project and expose that dedicated schema
through its Data API. The command only prints SQL and does not execute it.
Then test the saved connection with `,(0,r.jsx)(s.code,{children:"botmux feedback storage test"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:[`After separate maintenance authorization, run from an independent host process:
`,(0,r.jsx)(s.code,{children:"botmux feedback storage migrate --to supabase --yes --request-id ORIGINAL_REQUEST_ID"}),`.
Use `,(0,r.jsx)(s.code,{children:"status"})," and the original ",(0,r.jsx)(s.code,{children:"resume MIGRATION_ID"}),` after interruption. Unknown
mutations are reconciled from their original markers, never blindly replayed.
The source, snapshots, IDs, revision order and event-stream positions are retained.
After target writes begin, switching directly back to the stale source is unsafe.`]}),`
`,(0,r.jsx)(s.p,{children:'botmux keeps "feedback data" in a database: user ratings of final answers, the outcome of each turn, the delivery queue for feedback webhooks, and so on. This is what the Dashboard "Feedback analytics" page shows.'}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"SQLite by default"}),": a local file, ",(0,r.jsx)(s.code,{children:"botmux-feedback.sqlite"}),", in the botmux data directory (",(0,r.jsx)(s.code,{children:"~/.botmux/data/"})," by default). Nothing to install, and most people never need anything else."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"PostgreSQL if you want it"}),": switch when you need central storage, backups, or to plug the data into your own analytics."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["You switch storage with the ",(0,r.jsx)(s.code,{children:"botmux feedback storage"}),' command or with the "Feedback storage" panel on the Dashboard "Feedback analytics" page. Both can do the same things.']}),`
`,(0,r.jsxs)(s.h2,{id:"which-should-i-pick",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-should-i-pick",children:"#"}),"Which should I pick?"]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"My situation"}),(0,r.jsx)(s.th,{children:"What to do"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Fresh install, no special needs"}),(0,r.jsxs)(s.td,{children:["Press Enter when the first ",(0,r.jsx)(s.code,{children:"botmux start"})," asks about storage to keep SQLite"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Fresh install, want PostgreSQL right away"}),(0,r.jsxs)(s.td,{children:["Type ",(0,r.jsx)(s.code,{children:"postgresql"})," at the first start, then give the config file path (see ",(0,r.jsx)(s.a,{href:"#step-1-prepare-a-config-file",children:"Step 1"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["On SQLite, ",(0,r.jsx)(s.strong,{children:"no feedback data yet"})]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"#no-existing-data-enable-directly",children:"Empty database: enable directly"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["On SQLite, ",(0,r.jsx)(s.strong,{children:"with history to keep"})]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.a,{href:"#step-3-migrate",children:"Migrate"})," (needs a short downtime)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"On PostgreSQL, want SQLite back or a different database"}),(0,r.jsxs)(s.td,{children:["Not supported yet, see the ",(0,r.jsx)(s.a,{href:"#faq",children:"FAQ"})]})]})]})]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:"If the first start does not run in an interactive terminal (for example from a script), botmux uses SQLite without asking."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"three-things-to-know-before-migrating",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#three-things-to-know-before-migrating",children:"#"}),"Three things to know before migrating"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Service pauses during migration"}),': once the "maintenance window" starts, new topics, new turns, and ',(0,r.jsx)(s.code,{children:"botmux send"})," are refused, and restarted daemons wait, until the migration completes or is cancelled. Pick a quiet time."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No automatic fallback"}),': after switching to PostgreSQL, botmux will not switch back to SQLite on its own if the database fails. The old SQLite file is kept but marked "retired" and no longer written.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Passwords never go on the command line or in the config file"}),': only "secret references" are allowed, see ',(0,r.jsx)(s.a,{href:"#how-to-supply-the-password",children:"How to supply the password"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"switch-from-the-command-line",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch-from-the-command-line",children:"#"}),"Switch from the command line"]}),`
`,(0,r.jsxs)(s.h3,{id:"step-1-prepare-a-config-file",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-1-prepare-a-config-file",children:"#"}),"Step 1: Prepare a config file"]}),`
`,(0,r.jsxs)(s.p,{children:["Create a JSON file, for example ",(0,r.jsx)(s.code,{children:"pg.json"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backend"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "postgresql"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "postgres"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "host"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "db.example.com"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "port"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5432"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "database"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "user"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "schema"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux_feedback"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "passwordRef"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "env:BOTMUX_FEEDBACK_PG_PASSWORD"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tls"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "verify-full"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "connectTimeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5000"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"host"})," / ",(0,r.jsx)(s.code,{children:"port"})," / ",(0,r.jsx)(s.code,{children:"database"})," / ",(0,r.jsx)(s.code,{children:"user"})]}),(0,r.jsx)(s.td,{children:"Connection details, all required"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"schema"})}),(0,r.jsxs)(s.td,{children:["A schema just for botmux. Pick a name that ",(0,r.jsx)(s.strong,{children:"does not exist yet"})," in the database; botmux creates it. Lowercase letters, digits, and underscores, not starting with a digit"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"passwordRef"})}),(0,r.jsx)(s.td,{children:"A reference to the password, not the password itself (see below)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tls.mode"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"verify-full"}),": verify the server certificate (recommended); ",(0,r.jsx)(s.code,{children:"disable"}),": no encryption"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tls.caRef"})}),(0,r.jsxs)(s.td,{children:["Optional reference to a custom CA certificate, same format as ",(0,r.jsx)(s.code,{children:"passwordRef"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"connectTimeoutMs"})}),(0,r.jsx)(s.td,{children:"Connection timeout, 100–60000 ms"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Extra fields (such as a ",(0,r.jsx)(s.code,{children:"password"})," key) are not allowed and the file will be rejected."]}),`
`,(0,r.jsxs)(s.h3,{id:"step-2-save-it-as-the-candidate-and-test-it",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-2-save-it-as-the-candidate-and-test-it",children:"#"}),"Step 2: Save it as the candidate and test it"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --config-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./pg.json"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" test"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"configure"}),' only saves it as the "candidate" config. ',(0,r.jsx)(s.strong,{children:"It does not switch and does not touch any data."})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"test"})," connects to the database and checks that the account has the ",(0,r.jsx)(s.code,{children:"CREATE"})," privilege on it (botmux needs it to create its own schema and tables)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"status"})," shows the active storage (",(0,r.jsx)(s.code,{children:"active"}),"), the candidate (",(0,r.jsx)(s.code,{children:"candidate"}),"), and past migration jobs. Running ",(0,r.jsx)(s.code,{children:"botmux feedback storage"})," with no subcommand also shows ",(0,r.jsx)(s.code,{children:"status"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["All commands print JSON. On error they print ",(0,r.jsx)(s.code,{children:'{"error":"feedback_..."}'})," and exit with code 1."]}),`
`,(0,r.jsxs)(s.h3,{id:"step-3-migrate",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-3-migrate",children:"#"}),"Step 3: Migrate"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" migrate"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" postgresql"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"--yes"})," confirms that you accept the maintenance window; without it the command is refused. The command runs until it finishes and prints something like:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"migrationId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"5dd49f52-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"phase"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"complete"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"blockers"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"[]}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"phase: complete"})," means success (exit code 0), and feedback data now goes to PostgreSQL. Along the way it passes through these phases:"]}),`





































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Phase"}),(0,r.jsx)(s.th,{children:"What happens"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"preflight"})}),(0,r.jsx)(s.td,{children:"Connect to the target and prepare the tables"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"draining"})}),(0,r.jsx)(s.td,{children:"Enter the maintenance window and wait for running turns to finish (about 45 seconds max)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"snapshot"})}),(0,r.jsx)(s.td,{children:"Take a read-only snapshot of SQLite"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"importing"})}),(0,r.jsx)(s.td,{children:"Import the snapshot into PostgreSQL (the target must be empty)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"verifying"})}),(0,r.jsx)(s.td,{children:"Compare row counts and contents table by table"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"retiring"})," / ",(0,r.jsx)(s.code,{children:"activating"})]}),(0,r.jsx)(s.td,{children:"Retire SQLite and switch to PostgreSQL"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"complete"})}),(0,r.jsx)(s.td,{children:"Done, the maintenance window ends"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["If ",(0,r.jsx)(s.code,{children:"phase"})," is ",(0,r.jsx)(s.code,{children:"blocked"}),", the migration is stuck. See the next section."]}),`
`,(0,r.jsxs)(s.h3,{id:"stuck-resume-or-cancel",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#stuck-resume-or-cancel",children:"#"}),"Stuck: resume or cancel"]}),`
`,(0,r.jsxs)(s.p,{children:["When ",(0,r.jsx)(s.code,{children:"blocked"}),", ",(0,r.jsx)(s.code,{children:"blockers"})," tells you why. ",(0,r.jsx)(s.strong,{children:"The maintenance window does not end on its own after a block"}),", so new turns stay blocked until you pick one:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# After fixing the problem, continue the same job (safe to repeat)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" resume"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"migrationI"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Give up and restore the original SQLite"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cancel"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"migrationI"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --reason"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Target lacks permissions, retry later"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --evidence"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ticket:1234"'})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cancel"})," needs ",(0,r.jsx)(s.code,{children:"--yes"}),", ",(0,r.jsx)(s.code,{children:"--reason"})," (why you cancel), and ",(0,r.jsx)(s.code,{children:"--evidence"})," (what you checked, such as a ticket number). They are kept in an audit record."]}),`
`,(0,r.jsxs)(s.li,{children:["Cancelling only restores SQLite. ",(0,r.jsx)(s.strong,{children:"Data already written to PostgreSQL is not deleted."})]}),`
`,(0,r.jsxs)(s.li,{children:["Once SQLite has been marked retired (after the ",(0,r.jsx)(s.code,{children:"retiring"})," phase finishes), you cannot cancel. Use ",(0,r.jsx)(s.code,{children:"resume"})," to finish."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Common ",(0,r.jsx)(s.code,{children:"blockers"}),":"]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Reason"}),(0,r.jsx)(s.th,{children:"What to do"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"feedback_maintenance_not_ready"})}),(0,r.jsxs)(s.td,{children:["Not ready within 45 seconds: turns are still running, a ",(0,r.jsx)(s.code,{children:"botmux send"})," is in progress or has an unknown outcome, or a daemon did not respond. Wait for turns to finish; acknowledge unknown sends via ",(0,r.jsx)(s.a,{href:"#delivery-recovery-items",children:"Delivery recovery items"}),", then ",(0,r.jsx)(s.code,{children:"resume"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"feedback_outbox_unsettled"})}),(0,r.jsxs)(s.td,{children:["There are webhook deliveries with unknown outcomes. See ",(0,r.jsx)(s.a,{href:"#delivery-recovery-items",children:"Delivery recovery items"}),", then ",(0,r.jsx)(s.code,{children:"resume"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"feedback_storage_target_not_empty"})," / ",(0,r.jsx)(s.code,{children:"feedback_migration_target_not_empty"})]}),(0,r.jsx)(s.td,{children:"The target schema already exists and was not created by botmux, or it already holds feedback data. Use a schema name that does not exist yet"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"feedback_storage_secret_missing"})}),(0,r.jsx)(s.td,{children:"The password reference cannot be read (env var not set or file missing)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"feedback_migration_database_or_io_error"})}),(0,r.jsxs)(s.td,{children:["A database or disk error, most often the database is unreachable or permissions are missing. Run ",(0,r.jsx)(s.code,{children:"test"})," to narrow it down, fix it, then ",(0,r.jsx)(s.code,{children:"resume"})]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"no-existing-data-enable-directly",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#no-existing-data-enable-directly",children:"#"}),"No existing data: enable directly"]}),`
`,(0,r.jsx)(s.p,{children:"If SQLite has no feedback data yet, you can skip the migration:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" configure"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --config-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./pg.json"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" enable-empty"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["If SQLite holds even one row, ",(0,r.jsx)(s.code,{children:"enable-empty"})," refuses (",(0,r.jsx)(s.code,{children:"feedback_storage_migration_required"}),"). Use ",(0,r.jsx)(s.code,{children:"migrate"})," instead."]}),`
`,(0,r.jsxs)(s.h2,{id:"how-to-supply-the-password",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-supply-the-password",children:"#"}),"How to supply the password"]}),`
`,(0,r.jsxs)(s.p,{children:["To keep passwords out of shell history and config files, the command line ",(0,r.jsx)(s.strong,{children:"rejects"})," ",(0,r.jsx)(s.code,{children:"--password"})," and ",(0,r.jsx)(s.code,{children:"--token"}),", and the config file only accepts references:"]}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Form"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"env:NAME"})}),(0,r.jsxs)(s.td,{children:["Read from an environment variable, such as ",(0,r.jsx)(s.code,{children:"env:BOTMUX_FEEDBACK_PG_PASSWORD"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"file:<id>"})}),(0,r.jsx)(s.td,{children:"Read a protected secret file in the botmux data directory. Created automatically when you enter a password in the Dashboard; you rarely write it by hand"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"env:"}),", the variable must exist ",(0,r.jsx)(s.strong,{children:"both"})," in the terminal where you run ",(0,r.jsx)(s.code,{children:"botmux feedback storage"})," and in the environment of the botmux service itself, or the service cannot read the password after the switch. The simpler route is to type the password into the Dashboard panel: it is saved as a file readable only by the local user, the config keeps just a reference, and the page never shows it again."]}),`
`,(0,r.jsxs)(s.h2,{id:"switch-from-the-dashboard",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch-from-the-dashboard",children:"#"}),"Switch from the Dashboard"]}),`
`,(0,r.jsx)(s.p,{children:'Open the Dashboard "Feedback analytics" page and expand "Feedback storage". Only host admins can see this panel.'}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:'The screenshot is from an earlier version. The current panel also has an "Authentication" dropdown next to "Backend".'}),`
`]}),`
`,(0,r.jsx)(s.img,{src:"/img/feedback-storage-panel.png",alt:"Feedback storage panel: backend set to PostgreSQL, with host, port, database, user, schema, password and TLS fields, followed by save candidate, test saved connection, the maintenance confirmation checkbox and migration buttons"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:'Set "Backend" to PostgreSQL and "Authentication" to "Username / password", then fill in the connection details. Leaving the password blank keeps the previously saved one.'}),`
`,(0,r.jsx)(s.li,{children:'Click "Save candidate settings", then "Test saved connection". The panel shows "Active: sqlite; Candidate: postgresql".'}),`
`,(0,r.jsxs)(s.li,{children:[`Tick "Confirm maintenance", then:
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'with history: click "Migrate and enable PostgreSQL";'}),`
`,(0,r.jsx)(s.li,{children:'with no data: click "Empty database: enable directly".'}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["The migration runs in the background. The panel refreshes every few seconds and shows ",(0,r.jsx)(s.code,{children:"<migration ID>: <phase> <reasons>"})," at the bottom. Settings are locked while it runs."]}),`
`,(0,r.jsxs)(s.li,{children:["When it is ",(0,r.jsx)(s.code,{children:"blocked"}),', a "Resume original migration" button appears (the confirmation box must be ticked). It does the same as ',(0,r.jsx)(s.code,{children:"resume"}),"."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'To cancel, expand "Manual recovery and resolution" below, fill in "Reason" and "External verification evidence", keep the confirmation box above ticked, and click "Cancel migration and restore source". The button only appears while a migration is unfinished.'}),`
`,(0,r.jsx)(s.img,{src:"/img/feedback-storage-recovery.png",alt:"Manual recovery and resolution section: reason and external verification evidence inputs, with buttons to cancel the migration and to list unknown deliveries and send leases"}),`
`,(0,r.jsxs)(s.h2,{id:"delivery-recovery-items",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#delivery-recovery-items",children:"#"}),"Delivery recovery items"]}),`
`,(0,r.jsx)(s.p,{children:'Before migrating, botmux must be sure nothing was "sent with an unknown result", or the data might not line up. There are two kinds:'}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Kind"}),(0,r.jsx)(s.th,{children:"What it is"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"webhook"})}),(0,r.jsxs)(s.td,{children:["A delivery of a feedback webhook (",(0,r.jsx)(s.code,{children:"feedbackWebhooks"})," in the bot config) that went out without a clear result"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"send"})}),(0,r.jsxs)(s.td,{children:["A ",(0,r.jsx)(s.code,{children:"botmux send"})," run whose process exited midway, so it is unknown whether the message went out"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"List them:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" recovery"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"First check on the other side whether it actually arrived (for example the webhook receiver's logs, or whether the message is in the Feishu chat), then record your conclusion:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" feedback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" storage"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" recovery"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" acknowledge"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --kind"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" webhook"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --fingerprint"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"fingerprin"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --yes"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --reason"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Receiver logs show the event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --evidence"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ticket:1234"'})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Copy ",(0,r.jsx)(s.code,{children:"--id"})," and ",(0,r.jsx)(s.code,{children:"--fingerprint"})," from the ",(0,r.jsx)(s.code,{children:"recovery list"})," output. If the item changed in the meantime you get ",(0,r.jsx)(s.code,{children:"feedback_recovery_stale"}),"; just list again."]}),`
`,(0,r.jsxs)(s.li,{children:["Items still in progress (",(0,r.jsx)(s.code,{children:"live: true"}),") cannot be acknowledged. Wait for them to end."]}),`
`,(0,r.jsxs)(s.li,{children:["Acknowledging only records your decision. It ",(0,r.jsx)(s.strong,{children:"does not resend"})," and does not end the maintenance window. Run ",(0,r.jsx)(s.code,{children:"resume"})," afterwards."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'On the Dashboard, the "List unknown deliveries and send leases" button in "Manual recovery and resolution" does the same thing, with an "Acknowledge verified outcome" button under each item (it also needs the confirmation box ticked and a reason and evidence filled in).'}),`
`,(0,r.jsxs)(s.h2,{id:"scripted-installs",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scripted-installs",children:"#"}),"Scripted installs"]}),`
`,(0,r.jsxs)(s.p,{children:["For automated deployments, set the environment variable ",(0,r.jsx)(s.code,{children:"BOTMUX_FEEDBACK_CONFIG_FILE"})," to the config file from Step 1. ",(0,r.jsx)(s.code,{children:"botmux start"})," then saves that config and enables it directly as an empty database (same as ",(0,r.jsx)(s.code,{children:"enable-empty"}),"), without asking. If the config matches the active one, nothing happens."]}),`
`,(0,r.jsxs)(s.p,{children:["This is only for fresh installs: if SQLite already has data, it fails with ",(0,r.jsx)(s.code,{children:"feedback_storage_migration_required"}),". ",(0,r.jsx)(s.a,{href:"#step-3-migrate",children:"Migrate"})," instead."]}),`
`,(0,r.jsxs)(s.h2,{id:"faq",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Can I go from PostgreSQL back to SQLite, or to another PostgreSQL?"}),`
Not yet. Migration only supports SQLite → PostgreSQL.`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"How long is the downtime?"}),`
It depends on the data size: running turns must finish, then the data is imported and verified table by table. With modest data it is usually quick. Do it off-peak.`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Is the old SQLite file still there afterwards?"}),`
Yes. `,(0,r.jsx)(s.code,{children:"botmux-feedback.sqlite"})," stays in the data directory, retired and no longer written."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["Getting ",(0,r.jsx)(s.code,{children:"feedback_storage_generation_conflict"}),"?"]}),`
The config was changed elsewhere while you were working (for example in an open Dashboard). Run `,(0,r.jsx)(s.code,{children:"status"})," again and retry. You also get it if you run ",(0,r.jsx)(s.code,{children:"enable-empty"})," without saving a candidate with ",(0,r.jsx)(s.code,{children:"configure"})," first."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Related pages"}),": ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"Bot config (bots.json)"})," covers the final-answer feedback card; ",(0,r.jsx)(s.a,{href:"/en/dashboard.html",children:"Dashboard"}),' introduces the "Feedback analytics" page; other commands are in ',(0,r.jsx)(s.a,{href:"/en/cli-commands.html",children:"CLI commands"}),"."]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Ffeedback-storage.md"]={toc:[{id:"supabase",text:"Supabase",depth:2},{id:"which-should-i-pick",text:"Which should I pick?",depth:2},{id:"three-things-to-know-before-migrating",text:"Three things to know before migrating",depth:2},{id:"switch-from-the-command-line",text:"Switch from the command line",depth:2},{id:"step-1-prepare-a-config-file",text:"Step 1: Prepare a config file",depth:3},{id:"step-2-save-it-as-the-candidate-and-test-it",text:"Step 2: Save it as the candidate and test it",depth:3},{id:"step-3-migrate",text:"Step 3: Migrate",depth:3},{id:"stuck-resume-or-cancel",text:"Stuck: resume or cancel",depth:3},{id:"no-existing-data-enable-directly",text:"No existing data: enable directly",depth:3},{id:"how-to-supply-the-password",text:"How to supply the password",depth:2},{id:"switch-from-the-dashboard",text:"Switch from the Dashboard",depth:2},{id:"delivery-recovery-items",text:"Delivery recovery items",depth:2},{id:"scripted-installs",text:"Scripted installs",depth:2},{id:"faq",text:"FAQ",depth:2}],title:"Feedback Storage & Migration",headingTitle:"Feedback Storage & Migration",frontmatter:{}},n.d(s,{},{default:a})}}]);