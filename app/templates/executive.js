const executive = `declare fullName="Priya Sharma"
declare title="VP of Engineering & Platform Strategy"
declare location="Mumbai, India"
declare email="priya@example.com"
declare phone="+91 98111 22334"
declare linkedinLabel="LinkedIn"
declare linkedinUrl="https://linkedin.com/in/priya"

start
init page
set padding "22"
set backgroundColor "#ffffff"
end

start
init global
set spaceFromLeft "0"
set size "13"
set color "#1f2937"
set lineHeight "1.46"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init hero
set size "30"
set color "#111827"
set fontWeight "700"
set spaceFromBottom "2"
end

start
init muted
set size "12"
set color "#6b7280"
end

start
init section
set size "13"
set color "#111827"
set fontWeight "700"
set transform "uppercase"
set letterSpacing "1.5"
set spaceFromTop "16"
set spaceFromBottom "8"
end

start
init roleTitle
set size "14"
set color "#111827"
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
design hero
end

start
muted "$title"
set color "#374151"
set size "15"
set spaceFromBottom "10"
end

start
muted "$location"
design muted
layout "start"
gap "10"
end

startFromSameLine
add "pipe"
muted "$email"
design muted
set_url "mailto:$email"
end

startFromSameLine
add "pipe"
muted "$phone"
design muted
end

startFromSameLine
add "pipe"
write "$linkedinLabel"
design muted
set_url "$linkedinUrl"
set decoration "underline"
end

start
draw "line"
set weight "2"
set color "#111827"
set spaceFromTop "12"
set spaceFromBottom "4"
end

start
write "Leadership Profile"
design section
end

start
write "Engineering executive with 11+ years scaling product and platform organizations, strengthening delivery predictability, and aligning technical investments with revenue strategy across high-growth commerce and fintech companies."
end

start
write "Leadership Focus"
design section
end

start
badge "Team Scaling"
badge "Roadmap Planning"
badge "Executive Hiring"
badge "Delivery Operations"
badge "Cross-functional Leadership"
badge "Platform Strategy"
badge "FinOps & Budgeting"
badge "SOC 2 Governance"
end

start
write "Professional Experience"
design section
end

start
strong "VP of Engineering"
design roleTitle
end

startFromSameLine
strong "Orbit Commerce"
design roleTitle
layout "between"
end

start
muted "Mumbai, India"
design muted
end

startFromSameLine
muted "2021 - Present"
design muted
layout "between"
end

start
add "dot"
write "Scaled the platform and frontend engineering organization from 12 to 48 engineers across 6 autonomous product pods while maintaining 93% annual retention."
design bullet
end

start
add "dot"
write "Introduced release health dashboards, SLO governance, and quarterly OKR rituals, improving on-time roadmap delivery by 27%."
design bullet
end

start
add "dot"
write "Partnered with product, design, and data leadership to unify checkout and account architecture, increasing conversion by 9.4% across mobile web."
design bullet
end

start
add "dot"
write "Managed a $4.2M annual engineering and cloud budget, cutting infrastructure waste by 22% ahead of Series D readiness."
design bullet
set spaceFromBottom "10"
end

start
strong "Senior Engineering Manager"
design roleTitle
end

startFromSameLine
strong "Mercury Retail"
design roleTitle
layout "between"
end

start
muted "Bengaluru, India"
design muted
end

startFromSameLine
muted "2017 - 2021"
design muted
layout "between"
end

start
add "dot"
write "Owned mission-critical storefront, payments, and customer identity systems supporting 6M+ monthly shoppers and 10x festive traffic peaks."
design bullet
end

start
add "dot"
write "Mentored 6 senior individual contributors into engineering manager and staff engineer roles, raising org-wide calibration fairness."
design bullet
end

start
add "dot"
write "Reduced average lead time from commit to production from 5 days to under 4 hours by sponsoring CI/CD and feature-flag investments."
design bullet
set spaceFromBottom "10"
end

start
strong "Senior Software Engineer"
design roleTitle
end

startFromSameLine
strong "FinBridge Technologies"
design roleTitle
layout "between"
end

start
muted "Pune, India"
design muted
end

startFromSameLine
muted "2014 - 2017"
design muted
layout "between"
end

start
add "dot"
write "Led architecture of a merchant onboarding portal serving 18,000+ SMB businesses across India and Southeast Asia."
design bullet
end

start
add "dot"
write "Established automated API contract testing and on-call runbooks that cut high-severity customer incidents by 40%."
design bullet
end

start
write "Board Reporting & Governance"
design section
end

start
add "dot"
write "Delivered quarterly executive and board readouts covering engineering velocity, hiring pipeline, security posture, cloud margins, and platform risk."
design bullet
end

start
add "dot"
write "Chaired architecture review and security readiness forums supporting ISO 27001 and PCI-DSS enterprise audits."
design bullet
end

start
write "Education"
design section
end

start
strong "MBA, Technology Management"
design roleTitle
end

startFromSameLine
muted "2019 - 2021"
design muted
layout "between"
end

start
muted "SP Jain Institute of Management & Research · Executive Program"
design muted
set spaceFromBottom "6"
end

start
strong "B.E. in Computer Engineering"
design roleTitle
end

startFromSameLine
muted "2010 - 2014"
design muted
layout "between"
end

start
muted "University of Mumbai · First Class with Distinction"
design muted
end

start
write "Advisory & Speaking"
design section
end

start
add "dot"
write "Advisor to 3 early-stage SaaS founders on engineering org design, hiring scorecards, and build-vs-buy strategy."
design bullet
end

start
add "dot"
write "Keynote panelist at India SaaS Summit (2024) — Balancing Platform Reliability with High-Speed Product Shipping."
design bullet
end`;

export default executive;
