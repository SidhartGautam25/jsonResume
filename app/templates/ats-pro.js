const atsPro = `declare fullName="Arjun Mehta"
declare title="Software Engineer"
declare email="arjun@example.com"
declare phone="+91 99888 77665"
declare location="Pune, India"
declare linkedinLabel="LinkedIn"
declare linkedinUrl="https://linkedin.com/in/arjun"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/arjunmehta"

start
init page
set padding "20"
set backgroundColor "#ffffff"
end

start
init global
set spaceFromLeft "0"
set size "13"
set color "#111827"
set lineHeight "1.46"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init name
set size "28"
set color "#000000"
set fontWeight "700"
set spaceFromBottom "2"
end

start
init section
set size "13"
set color "#000000"
set fontWeight "700"
set transform "uppercase"
set spaceFromTop "16"
set spaceFromBottom "6"
set letterSpacing "1.2"
end

start
init meta
set size "12"
set color "#4b5563"
end

start
init bullet
set spaceFromLeft "12"
set hangingIndent "14"
set size "13"
set spaceFromBottom "4"
set lineHeight "1.44"
end

start
write "$fullName"
design name
end

start
muted "$title"
set size "13"
set color "#374151"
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
set weight "1"
set color "#111827"
set spaceFromTop "10"
set spaceFromBottom "2"
end

start
write "Professional Summary"
design section
end

start
write "Results-driven software engineer with 5+ years delivering backend APIs, reliable fintech workflows, and internal operations platforms. Experienced with TypeScript, Python, PostgreSQL, Docker, and cloud deployment pipelines with strong focus on testability and uptime."
end

start
write "Technical Skills"
design section
end

start
strong "Languages: "
write "JavaScript, TypeScript, Python, SQL, Go"
set spaceFromBottom "3"
end

start
strong "Frameworks: "
write "React, Next.js, Node.js, Express, FastAPI"
set spaceFromBottom "3"
end

start
strong "Databases & Messaging: "
write "PostgreSQL, MongoDB, Redis, RabbitMQ"
set spaceFromBottom "3"
end

start
strong "Cloud & Tools: "
write "AWS (EC2, S3, RDS, Lambda), Docker, GitHub Actions, Terraform, Prometheus"
end

start
write "Experience"
design section
end

start
strong "Software Engineer II — Finstack Systems"
set size "13"
end

startFromSameLine
muted "2022 - Present"
design meta
layout "between"
end

start
muted "Pune, India"
design meta
set spaceFromBottom "4"
end

start
add "dot"
write "Built automated reconciliation tooling in Node.js and PostgreSQL that reduced manual finance effort by 35% across 40k+ daily settlements."
design bullet
end

start
add "dot"
write "Integrated payment gateway and CRM APIs with idempotency keys and webhook signature verification, improving audit readiness to 100%."
design bullet
end

start
add "dot"
write "Introduced automated integration tests and structured OpenTelemetry alerts, cutting incident recovery time by 28%."
design bullet
set spaceFromBottom "10"
end

start
strong "Software Engineer — MetricPulse Technologies"
set size "13"
end

startFromSameLine
muted "2020 - 2022"
design meta
layout "between"
end

start
muted "Bengaluru, India"
design meta
set spaceFromBottom "4"
end

start
add "dot"
write "Developed multi-tenant REST APIs and React dashboards enabling ops teams to monitor SLA compliance in real time."
design bullet
end

start
add "dot"
write "Optimized heavy SQL reporting queries with composite indexes and materialized views, reducing report generation time from 18s to 1.4s."
design bullet
end

start
add "dot"
write "Migrated legacy Jenkins pipelines to GitHub Actions, cutting average build-and-deploy duration from 24 minutes to 7 minutes."
design bullet
end

start
write "Selected Projects"
design section
end

start
strong "LedgerGuard API"
set size "13"
end

startFromSameLine
muted "TypeScript, PostgreSQL, Docker"
design meta
layout "between"
end

start
add "dot"
write "Double-entry ledger service supporting atomic transfers, balance snapshots, and exportable CSV audit logs."
design bullet
set spaceFromBottom "6"
end

start
strong "DocuTrack Search"
set size "13"
end

startFromSameLine
muted "Python, FastAPI, Redis"
design meta
layout "between"
end

start
add "dot"
write "Internal full-text search service indexing 150k+ compliance documents with sub-80ms cached query responses."
design bullet
end

start
write "Education"
design section
end

start
strong "B.E. in Information Technology"
set size "13"
end

startFromSameLine
muted "2016 - 2020"
design meta
layout "between"
end

start
muted "Savitribai Phule Pune University · First Class with Distinction (8.6 CGPA)"
design meta
end

start
write "Certifications & Achievements"
design section
end

start
add "dot"
write "AWS Certified Developer – Associate (2023)"
design bullet
end

start
add "dot"
write "Winner — Internal Reliability Hackathon (2022) for automated dead-letter replay tooling."
design bullet
end`;

export default atsPro;
