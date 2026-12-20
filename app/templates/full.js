const full = `declare fullName="SIDHARTH G"
declare role="Lead Software Engineer | Web Architect"
declare email="sidharth@example.com"
declare phone="+91 98765 43210"
declare location="Bengaluru, India"
declare portfolioLabel="Portfolio"
declare portfolioUrl="https://yoursite.com"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/sidharth"
declare demoLabel="Live Demo"
declare demoUrl="https://example.com"

start
init page
set padding "20"
set backgroundColor "#ffffff"
end

start
init global
set spaceFromLeft "0"
set size "13"
set color "#334155"
set lineHeight "1.45"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init header
set size "30"
set color "#0f172a"
set spaceFromTop "4"
set spaceFromBottom "3"
set fontWeight "700"
end

start
init section
set size "13"
set color "#0f172a"
set spaceFromTop "16"
set spaceFromBottom "7"
set transform "uppercase"
set letterSpacing "1.4"
set fontWeight "700"
end

start
init meta
set size "12"
set color "#64748b"
end

start
init linkStyle
set color "#2563eb"
set size "12"
set decoration "underline"
end

start
init bullet
set spaceFromLeft "12"
set hangingIndent "14"
set size "13"
set spaceFromBottom "4"
set lineHeight "1.42"
end

start
write "$fullName"
design header
end

startFromSameLine
write "$portfolioLabel"
design linkStyle
set_url "$portfolioUrl"
layout "between"
end

start
muted "$role"
set color "#475569"
set size "13"
set spaceFromBottom "6"
end

start
muted "$email"
design meta
layout "start"
gap "10"
end

startFromSameLine
add "pipe"
muted "$phone"
design meta
end

startFromSameLine
add "pipe"
muted "$location"
design meta
end

startFromSameLine
add "pipe"
write "$githubLabel"
design linkStyle
set_url "$githubUrl"
end

start
draw "line"
set weight "2"
set color "#cbd5e1"
set spaceFromTop "10"
set spaceFromBottom "4"
end

start
write "Summary"
design section
end

start
write "Lead software engineer with 8+ years architecting scalable SaaS platforms, micro-frontend systems, and cloud-native APIs. Passionate about developer experience, measurable product impact, and mentoring cross-functional engineering teams."
end

start
write "Skills"
design section
end

start
badge "JavaScript"
badge "TypeScript"
badge "React"
badge "Next.js"
badge "Node.js"
badge "GraphQL"
badge "PostgreSQL"
badge "Redis"
badge "Docker"
badge "Kubernetes"
badge "AWS"
badge "CI/CD"
end

start
write "Work Experience"
design section
end

start
strong "Lead Software Engineer"
set size "13"
set color "#0f172a"
end

startFromSameLine
muted "2022 - Present"
design meta
layout "between"
end

start
muted "Tech Innovations Inc. · Bengaluru"
design meta
set spaceFromBottom "4"
end

start
add "dot"
write "Spearheaded migration of a legacy monolith to containerized microservices using Node.js, Docker, and AWS EKS, cutting p95 latency by 42%."
design bullet
end

start
add "dot"
write "Mentored 6 engineers across 2 squads, introduced automated PR checks, and reduced production rollback rates by 60%."
design bullet
end

start
add "dot"
write "Led architecture for a multi-tenant analytics dashboard serving 85k+ monthly active business users."
design bullet
set spaceFromBottom "10"
end

start
strong "Senior Frontend Engineer"
set size "13"
set color "#0f172a"
end

startFromSameLine
muted "2020 - 2022"
design meta
layout "between"
end

start
muted "StartupX · Bengaluru"
design meta
set spaceFromBottom "4"
end

start
add "dot"
write "Designed and implemented a high-conversion web onboarding funnel in Next.js that lifted user activation by 40%."
design bullet
end

start
add "dot"
write "Built a shared React component library and design token workflow adopted across 5 customer-facing applications."
design bullet
end

start
add "dot"
write "Introduced Playwright end-to-end tests and Lighthouse CI gates to protect core checkout flows."
design bullet
set spaceFromBottom "10"
end

start
strong "Software Engineer"
set size "13"
set color "#0f172a"
end

startFromSameLine
muted "2018 - 2020"
design meta
layout "between"
end

start
muted "CloudCraft Labs · Pune"
design meta
set spaceFromBottom "4"
end

start
add "dot"
write "Developed REST and GraphQL APIs backing invoicing, webhook delivery, and role-based access control."
design bullet
end

start
add "dot"
write "Automated database backup verification and alerting pipelines, cutting incident mean time to detect in half."
design bullet
end

start
write "Projects"
design section
end

start
strong "CodeResume Builder"
set size "13"
set color "#0f172a"
end

startFromSameLine
write "$demoLabel"
design linkStyle
set_url "$demoUrl"
layout "between"
end

start
write "A custom scripting DSL and live A4 resume builder built with Next.js, TypeScript, multi-page pagination, and direct vector PDF export."
set spaceFromBottom "8"
end

start
strong "EdgeQueue Task Runner"
set size "13"
set color "#0f172a"
end

startFromSameLine
write "$githubLabel"
design linkStyle
set_url "$githubUrl"
layout "between"
end

start
write "Distributed job scheduler powered by Redis Streams and Node.js workers with exponential retries, dead-letter queues, and live metrics."
end

start
write "Education"
design section
end

start
strong "B.Tech in Computer Science & Engineering"
set size "13"
set color "#0f172a"
end

startFromSameLine
muted "2014 - 2018"
design meta
layout "between"
end

start
muted "National Institute of Technology Karnataka · CGPA: 8.9 / 10"
design meta
end

start
write "Certifications"
design section
end

start
add "dot"
write "AWS Certified Solutions Architect – Associate (2023)"
design bullet
end

start
add "dot"
write "Certified Kubernetes Application Developer (CKAD, 2022)"
design bullet
end`;

export default full;
