const professional = `declare fullName="Sidharth Gupta"
declare title="Senior Frontend Engineer"
declare location="Bengaluru, India"
declare email="sidharth@example.com"
declare phone="+91 98765 43210"
declare portfolioLabel="Portfolio"
declare portfolioUrl="https://sidharth.dev"
declare linkedinLabel="LinkedIn"
declare linkedinUrl="https://linkedin.com/in/sidharth"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/sidharth"

start
init page
set padding "22"
set backgroundColor "#ffffff"
end

start
init global
set spaceFromLeft "0"
set size "13"
set color "#334155"
set lineHeight "1.46"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init heroName
set size "30"
set color "#0f172a"
set fontWeight "700"
set spaceFromBottom "2"
end

start
init roleLine
set size "15"
set color "#475569"
set spaceFromBottom "10"
end

start
init section
set size "13"
set color "#0f172a"
set fontWeight "700"
set transform "uppercase"
set letterSpacing "1.5"
set spaceFromTop "16"
set spaceFromBottom "8"
end

start
init meta
set size "12"
set color "#64748b"
end

start
init itemTitle
set size "14"
set color "#0f172a"
set fontWeight "700"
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
design heroName
end

start
muted "$title"
design roleLine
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
write "$linkedinLabel"
design meta
set_url "$linkedinUrl"
set decoration "underline"
end

startFromSameLine
add "pipe"
write "$githubLabel"
design meta
set_url "$githubUrl"
set decoration "underline"
end

start
draw "line"
set weight "2"
set color "#cbd5e1"
set spaceFromTop "12"
set spaceFromBottom "4"
end

start
write "Summary"
design section
end

start
write "Senior frontend engineer with 7+ years shipping performant product surfaces, internal platforms, and scalable design systems for B2B SaaS teams. Strong track record in web performance, accessibility (WCAG AA), frontend architecture, and cross-functional technical leadership."
end

start
write "Core Skills"
design section
end

start
badge "TypeScript"
badge "React"
badge "Next.js"
badge "Design Systems"
badge "Accessibility"
badge "Web Performance"
badge "Storybook"
badge "Playwright"
badge "GraphQL"
badge "Tailwind CSS"
badge "Node.js"
badge "CI/CD"
end

start
write "Experience"
design section
end

start
strong "Senior Frontend Engineer"
design itemTitle
end

startFromSameLine
strong "Northstar Labs"
design itemTitle
layout "between"
end

start
muted "Remote"
design meta
end

startFromSameLine
muted "2022 - Present"
design meta
layout "between"
end

start
add "dot"
write "Led migration of a flagship customer analytics dashboard to Next.js App Router, reducing initial page load time by 42% and LCP by 1.3s."
design bullet
end

start
add "dot"
write "Architected a shared React component library adopted across 5 product teams, eliminating duplicate UI code and accelerating feature delivery by 30%."
design bullet
end

start
add "dot"
write "Partnered with product and design to overhaul onboarding flows, contributing to an 18% lift in day-7 user activation."
design bullet
end

start
add "dot"
write "Established Playwright E2E coverage and bundle-size budgets in CI, lowering frontend production regressions by 52%."
design bullet
set spaceFromBottom "10"
end

start
strong "Frontend Engineer"
design itemTitle
end

startFromSameLine
strong "PixelForge Studio"
design itemTitle
layout "between"
end

start
muted "Bengaluru, India"
design meta
end

startFromSameLine
muted "2019 - 2022"
design meta
layout "between"
end

start
add "dot"
write "Delivered high-performing marketing sites and product workspaces for SaaS clients with 95+ Lighthouse performance and accessibility scores."
design bullet
end

start
add "dot"
write "Introduced reusable section primitives and MDX authoring workflows that cut landing page build time by 35%."
design bullet
end

start
add "dot"
write "Mentored 4 junior engineers across React architecture, automated testing, and UI craftsmanship through weekly pairing reviews."
design bullet
set spaceFromBottom "10"
end

start
strong "UI Developer"
design itemTitle
end

startFromSameLine
strong "BrightGrid Software"
design itemTitle
layout "between"
end

start
muted "Hyderabad, India"
design meta
end

startFromSameLine
muted "2018 - 2019"
design meta
layout "between"
end

start
add "dot"
write "Built responsive dashboard views and reusable charting widgets for enterprise workforce scheduling software."
design bullet
end

start
add "dot"
write "Collaborated with backend teams to define predictable REST pagination and client-side caching strategies."
design bullet
end

start
write "Selected Projects"
design section
end

start
strong "codeResume"
design itemTitle
end

startFromSameLine
badge "Product"
layout "between"
end

start
write "Built a code-first resume builder with reusable DSL syntax, live proportional A4 preview, multi-page pagination, and direct vector PDF export."
set spaceFromBottom "3"
end

start
muted "$portfolioLabel"
design meta
set decoration "underline"
set_url "$portfolioUrl"
set spaceFromBottom "8"
end

start
strong "Design System Starter"
design itemTitle
end

startFromSameLine
badge "Open Source"
layout "between"
end

start
write "Reusable React starter kit for product teams adopting token-based theming, accessible primitives, Storybook docs, and visual regression testing."
set spaceFromBottom "3"
end

start
muted "github.com/example/design-system"
design meta
set decoration "underline"
set_url "$githubUrl"
end

start
write "Education"
design section
end

start
strong "B.Tech in Computer Science"
design itemTitle
end

startFromSameLine
muted "2014 - 2018"
design meta
layout "between"
end

start
muted "Visvesvaraya Technological University · First Class with Distinction (8.7 CGPA)"
design meta
end

start
write "Certifications & Recognition"
design section
end

start
add "dot"
write "AWS Certified Cloud Practitioner (2023) · Google UX Design Professional Certificate (2022)"
design bullet
end

start
add "dot"
write "Speaker at Bengaluru React Meetup (2024) — Practical Performance Budgets for Large Next.js Apps."
design bullet
end`;

export default professional;
