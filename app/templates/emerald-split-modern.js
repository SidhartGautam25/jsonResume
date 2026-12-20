const emeraldSplitModern = `declare fullName="OLIVIA HART"
declare title="Senior Product Manager"
declare email="olivia.hart@email.com"
declare phone="+1 (206) 555-0194"
declare location="Seattle, WA"
declare linkedin="linkedin.com/in/oliviahart"

start
init page
set padding "0"
set bleed "18"
set backgroundColor "#ffffff"
end

start
init global
set fontFamily "Arial, Helvetica, sans-serif"
set size "13"
set color "#1e293b"
set lineHeight "1.42"
end

start
init sideHead
set fontWeight "700"
set size "13"
set transform "uppercase"
set letterSpacing "1.4"
set color "#065f46"
set spaceFromBottom "8"
end

start
init mainHead
set fontWeight "700"
set size "15"
set transform "uppercase"
set letterSpacing "1.2"
set color "#065f46"
set spaceFromBottom "6"
end

start
init bullet
set size "12.5"
set lineHeight "1.4"
set hangingIndent "12"
set spaceFromLeft "10"
set spaceFromBottom "4"
end

start
init meta
set size "11.5"
set color "#64748b"
end

start
write "$fullName"
set column "hleft"
set columnWidth "62%"
set columnGap "0"
set columnBackgroundColor "#064e3b"
set columnPaddingTop "26"
set columnPaddingBottom "22"
set columnPaddingLeft "28"
set columnPaddingRight "20"
set size "30"
set fontWeight "700"
set color "#ffffff"
set letterSpacing "1.5"
set spaceFromBottom "4"
end

start
write "$title"
set column "hleft"
set columnWidth "62%"
set size "14"
set color "#a7f3d0"
set letterSpacing "0.8"
end

start
write "$email"
set column "hright"
set columnWidth "38%"
set columnBackgroundColor "#064e3b"
set columnPaddingTop "28"
set columnPaddingBottom "22"
set columnPaddingLeft "14"
set columnPaddingRight "28"
set size "11"
set color "#ecfdf5"
set align "right"
set spaceFromBottom "4"
end

start
write "$phone"
set column "hright"
set columnWidth "38%"
set size "11"
set color "#ecfdf5"
set align "right"
set spaceFromBottom "4"
end

start
write "$location"
set column "hright"
set columnWidth "38%"
set size "11"
set color "#ecfdf5"
set align "right"
set spaceFromBottom "4"
end

start
write "$linkedin"
set column "hright"
set columnWidth "38%"
set size "11"
set color "#6ee7b7"
set align "right"
end

start
write "Summary"
design sideHead
set column "sidebar"
set columnWidth "34%"
set columnGap "0"
set columnBackgroundColor "#f0fdf4"
set columnPaddingTop "22"
set columnPaddingBottom "24"
set columnPaddingLeft "24"
set columnPaddingRight "20"
end

start
write "Product leader with 8+ years scaling B2B SaaS workflows, growth experimentation, and enterprise monetization from Series A to $60M+ ARR."
set column "sidebar"
set columnWidth "34%"
set size "11"
set color "#334155"
set spaceFromBottom "18"
end

start
write "Core Skills"
design sideHead
set column "sidebar"
set columnWidth "34%"
end

start
write "Product Strategy & Roadmaps"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "4"
end

start
write "PRDs & Discovery Sprints"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "4"
end

start
write "PLG & Pricing Experiments"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "4"
end

start
write "SQL, Amplitude & Looker"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "4"
end

start
write "Enterprise Customer Advisory"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "4"
end

start
write "Cross-functional Execution"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "18"
end

start
write "Education"
design sideHead
set column "sidebar"
set columnWidth "34%"
end

start
strong "MBA, Product & Strategy"
set column "sidebar"
set columnWidth "34%"
set size "11"
end

start
muted "UW Foster School · 2018"
set column "sidebar"
set columnWidth "34%"
set size "11"
set color "#64748b"
set spaceFromBottom "10"
end

start
strong "B.A. in Economics"
set column "sidebar"
set columnWidth "34%"
set size "11"
end

start
muted "UC Davis · 2014"
set column "sidebar"
set columnWidth "34%"
set size "11"
set color "#64748b"
set spaceFromBottom "18"
end

start
write "Certifications"
design sideHead
set column "sidebar"
set columnWidth "34%"
end

start
write "Reforge Product Strategy (2022)"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "4"
end

start
write "Pragmatic Institute Certified"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "18"
end

start
write "Languages"
design sideHead
set column "sidebar"
set columnWidth "34%"
end

start
write "English (Native)"
set column "sidebar"
set columnWidth "34%"
set size "11"
set spaceFromBottom "3"
end

start
write "Spanish (Conversational)"
set column "sidebar"
set columnWidth "34%"
set size "11"
end

start
write ""
set column "sidebar"
set columnWidth "34%"
set height "remaining"
end

start
write "Experience"
design mainHead
set column "main"
set columnWidth "66%"
set columnBackgroundColor "#ffffff"
set columnPaddingTop "22"
set columnPaddingBottom "24"
set columnPaddingLeft "24"
set columnPaddingRight "26"
end

start
draw "line"
set column "main"
set columnWidth "66%"
set color "#a7f3d0"
set weight "2"
set spaceFromTop "0"
set spaceFromBottom "10"
end

start
strong "Senior Product Manager — Canopy Cloud"
set column "main"
set columnWidth "66%"
set size "13"
set color "#0f172a"
end

start
muted "2021 - Present · Seattle, WA"
design meta
set column "main"
set columnWidth "66%"
set spaceFromBottom "5"
end

start
add "dot"
write "Owned the self-serve onboarding and billing platform driving $18M in incremental annual recurring revenue across SMB and mid-market tiers."
design bullet
set column "main"
set columnWidth "66%"
end

start
add "dot"
write "Launched usage-based pricing packaging after interviewing 45+ buyers, lifting net revenue retention from 108% to 124%."
design bullet
set column "main"
set columnWidth "66%"
end

start
add "dot"
write "Led two squads (14 engineers, 2 designers) to deliver real-time anomaly alerts adopted by 72% of enterprise workspaces."
design bullet
set column "main"
set columnWidth "66%"
set spaceFromBottom "12"
end

start
strong "Product Manager — HarborPay"
set column "main"
set columnWidth "66%"
set size "13"
set color "#0f172a"
end

start
muted "2018 - 2021 · San Francisco, CA"
design meta
set column "main"
set columnWidth "66%"
set spaceFromBottom "5"
end

start
add "dot"
write "Shipped multi-currency payout workflows across 14 countries, expanding merchant GMV by $95M within the first year."
design bullet
set column "main"
set columnWidth "66%"
end

start
add "dot"
write "Cut merchant KYC activation time from 4 days to 6 hours through automated document verification and guided error states."
design bullet
set column "main"
set columnWidth "66%"
end

start
add "dot"
write "Established weekly product metrics reviews connecting funnel experiments directly to quarterly revenue targets."
design bullet
set column "main"
set columnWidth "66%"
set spaceFromBottom "12"
end

start
strong "Associate Product Manager — Brightline Data"
set column "main"
set columnWidth "66%"
set size "13"
set color "#0f172a"
end

start
muted "2016 - 2018 · San Francisco, CA"
design meta
set column "main"
set columnWidth "66%"
set spaceFromBottom "5"
end

start
add "dot"
write "Managed customer discovery backlog for BI reporting templates used by 1,200+ analysts every week."
design bullet
set column "main"
set columnWidth "66%"
end

start
add "dot"
write "Collaborated with engineering to deprecate legacy export endpoints and migrate 100% of active customers smoothly."
design bullet
set column "main"
set columnWidth "66%"
set spaceFromBottom "16"
end

start
write "Key Initiatives"
design mainHead
set column "main"
set columnWidth "66%"
end

start
draw "line"
set column "main"
set columnWidth "66%"
set color "#a7f3d0"
set weight "2"
set spaceFromTop "0"
set spaceFromBottom "10"
end

start
strong "Enterprise AI Copilot Beta"
set column "main"
set columnWidth "66%"
set size "12"
set color "#0f172a"
end

start
write "Scoped, priced, and launched a natural-language query assistant with 35 design-partner enterprises, achieving 64% weekly active usage in 90 days."
set column "main"
set columnWidth "66%"
set size "11"
set spaceFromBottom "10"
end

start
strong "Quarterly Product Ops Playbook"
set column "main"
set columnWidth "66%"
set size "12"
set color "#0f172a"
end

start
write "Authored standardized PRD, launch-readiness, and experiment review templates adopted by 9 product managers across the company."
set column "main"
set columnWidth "66%"
set size "11"
end`;

export default emeraldSplitModern;
