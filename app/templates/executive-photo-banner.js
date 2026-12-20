const executivePhotoBanner = `declare fullName="ETHAN COLLINS"
declare title="VP of Engineering & Platform Leader"
declare location="New York, NY"
declare email="ethan.collins@email.com"
declare phone="(917) 555-0124"
declare linkedin="linkedin.com/in/ethancollins"
declare profilePhoto="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"

start
init page
set padding "22"
set backgroundColor "#f6f8fb"
end

start
init global
set size "13"
set color "#263445"
set lineHeight "1.44"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init heading
set fontFamily "Georgia, 'Times New Roman', serif"
set fontWeight "700"
set color "#17283b"
end

start
init meta
set size "12"
set color "#66778a"
end

start
init bullet
set hangingIndent "14"
set size "13"
set spaceFromLeft "12"
set spaceFromBottom "4"
set lineHeight "1.42"
end

start
image "$profilePhoto"
set alt "Portrait of Ethan Collins"
set column "photo"
set columnWidth "116"
set columnGap "20"
set width "108"
set height "108"
set borderRadius "18"
set fit "cover"
end

start
write "$fullName"
design heading
set column "identity"
set columnWidth "1fr"
set size "30"
set spaceFromBottom "4"
end

start
write "$title"
set column "identity"
set columnWidth "1fr"
set size "15"
set color "#304255"
set spaceFromBottom "8"
end

start
muted "$email"
design meta
set column "identity"
set columnWidth "1fr"
layout "start"
gap "12"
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
muted "$linkedin"
design meta
end

start
draw line
set color "#cbd5e1"
set weight "1"
set spaceFromTop "16"
set spaceFromBottom "14"
end

start
write "Executive Profile"
design heading
set size "16"
set spaceFromBottom "6"
end

start
write "Engineering executive with 12+ years building high-trust platform organizations, developer tooling, and enterprise SaaS products across growth-stage and public-ready environments. Known for turning ambiguous business goals into predictable execution, resilient architecture, and durable engineering culture."
set spaceFromBottom "14"
end

start
write "Core Competencies"
design heading
set size "16"
set spaceFromBottom "8"
end

start
badge "Org Scaling"
badge "Platform Strategy"
badge "Cloud Architecture"
badge "Annual Budgeting"
badge "Executive Hiring"
badge "SOC 2 / Compliance"
badge "M&A Technical Due Diligence"
badge "Reliability (SRE)"
set spaceFromBottom "14"
end

start
write "Experience"
design heading
set size "16"
set spaceFromBottom "8"
end

start
strong "Director of Engineering"
set size "14"
set color "#17283b"
end

startFromSameLine
muted "2021 - Present"
design meta
layout "between"
end

start
muted "Atlas Systems · New York, NY"
design meta
set spaceFromBottom "6"
end

start
add "dot"
write "Scaled a 42-person organization across 5 frontend, API, and platform squads while maintaining 94% annual engineering retention."
design bullet
end

start
add "dot"
write "Improved quarterly roadmap predictability from 61% to 88% by redesigning planning cadences, RFC ownership, and release readiness reviews."
design bullet
end

start
add "dot"
write "Drove shared infrastructure consolidation that lowered AWS annual run-rate by $1.4M while improving platform availability to 99.97%."
design bullet
set spaceFromBottom "12"
end

start
strong "Engineering Manager"
set size "14"
set color "#17283b"
end

startFromSameLine
muted "2017 - 2021"
design meta
layout "between"
end

start
muted "Mergepath · Brooklyn, NY"
design meta
set spaceFromBottom "6"
end

start
add "dot"
write "Managed 14 full-stack engineers owning multi-workspace analytics, enterprise SSO, and customer reporting APIs."
design bullet
end

start
add "dot"
write "Partnered with security and legal teams to achieve SOC 2 Type II certification ahead of Series C enterprise expansion."
design bullet
end

start
add "dot"
write "Built internal observability and progressive deployment workflows, reducing critical incident MTTR by 49%."
design bullet
set spaceFromBottom "12"
end

start
strong "Senior Software Engineer"
set size "14"
set color "#17283b"
end

startFromSameLine
muted "2014 - 2017"
design meta
layout "between"
end

start
muted "Verge Cloud · Boston, MA"
design meta
set spaceFromBottom "6"
end

start
add "dot"
write "Architected high-throughput event ingestion pipelines processing 120M+ daily analytics events with strict schema guarantees."
design bullet
end

start
add "dot"
write "Mentored senior engineers and established architecture review practices across 3 distributed offices."
design bullet
set spaceFromBottom "14"
end

start
write "Key Initiatives & Advisory"
design heading
set size "16"
set spaceFromBottom "6"
end

start
add "dot"
write "Technical Advisor, Seed-Stage DevTools Collective — Advising founders on hiring rubrics, pricing packaging, and platform architecture."
design bullet
end

start
add "dot"
write "Led post-acquisition integration of a 9-engineer workflow startup into Atlas Systems within 120 days with zero customer churn."
design bullet
set spaceFromBottom "14"
end

start
write "Education"
design heading
set size "16"
set spaceFromBottom "6"
end

start
strong "B.S. in Software Engineering"
set size "13"
set color "#17283b"
end

startFromSameLine
muted "2010 - 2014"
design meta
layout "between"
end

start
muted "Rochester Institute of Technology · Magna Cum Laude"
design meta
set spaceFromBottom "4"
end

start
muted "Executive Certificate in Technology Leadership · MIT Sloan (2022)"
design meta
end`;

export default executivePhotoBanner;
