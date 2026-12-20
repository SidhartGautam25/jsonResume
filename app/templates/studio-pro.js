const studioPro = `declare fullName="Mira Kapoor"
declare title="Lead Product Designer"
declare location="Delhi, India"
declare email="mira@example.com"
declare phone="+91 98200 11223"
declare portfolioLabel="Portfolio"
declare portfolioUrl="https://mira.design"
declare dribbbleLabel="Dribbble"
declare dribbbleUrl="https://dribbble.com/mira"

start
init page
set padding "22"
set backgroundColor "#ffffff"
end

start
init global
set spaceFromLeft "0"
set size "13"
set color "#243143"
set lineHeight "1.46"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init hero
set size "32"
set color "#111827"
set fontWeight "700"
set spaceFromBottom "3"
end

start
init accentSection
set size "13"
set color "#7c3aed"
set fontWeight "700"
set transform "uppercase"
set letterSpacing "1.6"
set spaceFromTop "16"
set spaceFromBottom "8"
end

start
init meta
set size "12"
set color "#6b7280"
end

start
init bullet
set size "13"
set lineHeight "1.44"
set hangingIndent "14"
set spaceFromLeft "12"
set spaceFromBottom "4"
end

start
write "$fullName"
design hero
end

start
muted "$title"
set size "15"
set color "#4b5563"
set spaceFromBottom "10"
end

start
muted "$location"
design meta
layout "start"
gap "10"
end

startFromSameLine
add "pipe"
muted "$email"
design meta
set_url "mailto:$email"
end

startFromSameLine
add "pipe"
muted "$phone"
design meta
end

startFromSameLine
add "pipe"
write "$portfolioLabel"
design meta
set_url "$portfolioUrl"
set decoration "underline"
end

startFromSameLine
add "pipe"
write "$dribbbleLabel"
design meta
set_url "$dribbbleUrl"
set decoration "underline"
end

start
draw "line"
set weight "2"
set color "#ddd6fe"
set spaceFromTop "12"
set spaceFromBottom "4"
end

start
write "Profile"
design accentSection
end

start
write "Lead product designer with 8+ years turning complex enterprise workflows into clear, calm, high-converting digital products across fintech, B2B SaaS, and developer tools. Combines hands-on craft in Figma and interactive prototyping with research rigor and scalable design systems."
end

start
write "Capabilities"
design accentSection
end

start
badge "UX Strategy"
badge "Design Systems"
badge "Interactive Prototyping"
badge "Research Synthesis"
badge "Information Architecture"
badge "Data Visualization"
badge "Accessibility (WCAG)"
badge "Design Operations"
end

start
write "Experience"
design accentSection
end

start
strong "Lead Product Designer"
set fontWeight "700"
set size "14"
set color "#111827"
end

startFromSameLine
strong "LatticeWorks"
set fontWeight "700"
set size "14"
set color "#111827"
layout "between"
end

start
muted "Remote"
design meta
end

startFromSameLine
muted "2021 - Present"
design meta
layout "between"
end

start
add "dot"
write "Led end-to-end redesign of an enterprise workflow builder used by 1,800+ operations teams, boosting task completion by 22% and cutting support tickets by 31%."
design bullet
end

start
add "dot"
write "Built and governed a multi-brand design system in Figma and React tokens, reducing design-to-engineering QA turnaround by 40%."
design bullet
end

start
add "dot"
write "Facilitated quarterly discovery sprints, moderated usability testing with 60+ enterprise buyers, and coached 3 product designers."
design bullet
set spaceFromBottom "10"
end

start
strong "Senior Product Designer"
set fontWeight "700"
set size "14"
set color "#111827"
end

startFromSameLine
strong "Harbor Studio"
set fontWeight "700"
set size "14"
set color "#111827"
layout "between"
end

start
muted "Delhi, India"
design meta
end

startFromSameLine
muted "2018 - 2021"
design meta
layout "between"
end

start
add "dot"
write "Designed responsive storytelling systems and interactive product launch pages for 12+ SaaS, education, and media clients."
design bullet
end

start
add "dot"
write "Reframed client onboarding and analytics dashboards around progressive disclosure, lifting trial-to-paid conversion by 19%."
design bullet
end

start
add "dot"
write "Partnered closely with frontend engineers to document motion specs, edge-case states, and keyboard accessibility patterns."
design bullet
set spaceFromBottom "10"
end

start
strong "Product Designer"
set fontWeight "700"
set size "14"
set color "#111827"
end

startFromSameLine
strong "KitePay Labs"
set fontWeight "700"
set size "14"
set color "#111827"
layout "between"
end

start
muted "Gurugram, India"
design meta
end

startFromSameLine
muted "2016 - 2018"
design meta
layout "between"
end

start
add "dot"
write "Designed merchant checkout flows, payout dashboards, and mobile invoice tracking for a fast-growing SMB payments app."
design bullet
end

start
write "Selected Work"
design accentSection
end

start
strong "Workflow Builder Redesign"
set fontWeight "700"
set size "14"
set color "#111827"
end

startFromSameLine
badge "B2B SaaS"
layout "between"
end

start
write "Simplified a 6-step automation builder into a visual canvas with inline validation, instant preview states, and reusable team templates."
set spaceFromBottom "3"
end

start
muted "View Case Study"
design meta
set decoration "underline"
set_url "$portfolioUrl"
set spaceFromBottom "8"
end

start
strong "Pulse Token System"
set fontWeight "700"
set size "14"
set color "#111827"
end

startFromSameLine
badge "Design System"
layout "between"
end

start
write "Semantic color, typography, and spacing token architecture supporting light/dark themes and accessible contrast ratios across 4 web apps."
set spaceFromBottom "3"
end

start
muted "Explore Shots"
design meta
set decoration "underline"
set_url "$dribbbleUrl"
end

start
write "Education"
design accentSection
end

start
strong "B.Des. in Communication Design"
set fontWeight "700"
set size "14"
set color "#111827"
end

startFromSameLine
muted "2012 - 2016"
design meta
layout "between"
end

start
muted "National Institute of Design (NID) · Ahmedabad · Dean's Merit List"
design meta
end

start
write "Tools & Recognition"
design accentSection
end

start
badge "Figma"
badge "Framer"
badge "FigJam"
badge "Rive"
badge "Adobe CC"
badge "HTML / CSS"
badge "Design Tokens"
set spaceFromBottom "6"
end

start
muted "Speaker at DesignUp Conference (2023) · Featured in Muzli & Sidebar.io Design Picks"
design meta
end`;

export default studioPro;
