const compactTwoPageSenior = `declare fullName="DEVIKA RAO"
declare title="Principal Software Engineer · Distributed Systems & Developer Platforms"
declare email="devika.rao@example.com"
declare phone="+1 (408) 555-0173"
declare location="San Jose, CA"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/devikarao"
declare linkedinLabel="LinkedIn"
declare linkedinUrl="https://linkedin.com/in/devikarao"

start
init page
set padding "22"
set backgroundColor "#ffffff"
end

start
init global
set fontFamily "Arial, Helvetica, sans-serif"
set size "13.5"
set color "#1f2937"
set lineHeight "1.48"
end

start
init section
set size "13.5"
set fontWeight "700"
set transform "uppercase"
set letterSpacing "1.6"
set color "#1d4ed8"
set spaceFromTop "18"
set spaceFromBottom "4"
end

start
init rule
set color "#bfdbfe"
set weight "2"
set spaceFromTop "0"
set spaceFromBottom "8"
end

start
init roleHead
set size "14.5"
set fontWeight "700"
set color "#0f172a"
end

start
init meta
set size "12"
set color "#64748b"
end

start
init bullet
set size "13"
set lineHeight "1.45"
set hangingIndent "14"
set spaceFromLeft "12"
set spaceFromBottom "4"
end

start
write "$fullName"
set size "30"
set fontWeight "700"
set color "#0f172a"
set letterSpacing "0.8"
set spaceFromBottom "2"
end

start
muted "$title"
set size "13"
set color "#1d4ed8"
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
design meta
set_url "$githubUrl"
set decoration "underline"
end

startFromSameLine
add "pipe"
write "$linkedinLabel"
design meta
set_url "$linkedinUrl"
set decoration "underline"
end

start
draw "line"
set color "#1d4ed8"
set weight "2"
set spaceFromTop "10"
set spaceFromBottom "4"
end

start
write "Executive Summary"
design section
end

start
draw "line"
design rule
end

start
write "Principal engineer with 12+ years designing globally distributed storage engines, multi-tenant event buses, and internal developer platforms powering 1,000+ engineers. Track record of taking critical infrastructure from whiteboard RFC through multi-year production operation with strong reliability, cost efficiency, and clear technical mentorship."
end

start
write "Core Technical Expertise"
design section
end

start
draw "line"
design rule
end

start
strong "Systems & Backend: "
write "Go, Rust, Java, TypeScript, gRPC, Kafka, Pulsar, Raft, PostgreSQL, FoundationDB, Redis"
set spaceFromBottom "4"
end

start
strong "Cloud & Infrastructure: "
write "AWS, GCP, Kubernetes, Envoy, Terraform, eBPF, Prometheus, OpenTelemetry, Multi-Region DR"
set spaceFromBottom "4"
end

start
strong "Engineering Leadership: "
write "Architecture Reviews, RFC Governance, Capacity Planning, Incident Command, Staff+ Mentorship"
end

start
write "Professional Experience"
design section
end

start
draw "line"
design rule
end

start
strong "Principal Software Engineer — Horizon Cloud Platform"
design roleHead
end

startFromSameLine
muted "2022 - Present"
design meta
layout "between"
end

start
muted "San Jose, CA · Core Platform Organization"
design meta
set spaceFromBottom "5"
end

start
add "dot"
write "Architected a multi-region event replication fabric handling 2.4M messages/sec with sub-120ms cross-region durability guarantees."
design bullet
end

start
add "dot"
write "Defined organization-wide API versioning, idempotency, and graceful-degradation standards adopted by 38 backend teams."
design bullet
end

start
add "dot"
write "Led company-wide infrastructure efficiency initiative that reduced annual compute and egress spend by $3.8M without impacting SLOs."
design bullet
end

start
add "dot"
write "Coached 7 Senior and Staff engineers through principal-scope architecture designs and promotion packets."
design bullet
set spaceFromBottom "12"
end

start
strong "Staff Software Engineer — Pulse Payments"
design roleHead
end

startFromSameLine
muted "2019 - 2022"
design meta
layout "between"
end

start
muted "San Francisco, CA · Ledger & Settlement"
design meta
set spaceFromBottom "5"
end

start
add "dot"
write "Designed a strongly consistent double-entry ledger engine processing $18B+ in annual merchant settlement volume at 99.995% availability."
design bullet
end

start
add "dot"
write "Eliminated end-of-day batch reconciliation lag by transitioning settlement posting to deterministic streaming state machines."
design bullet
end

start
add "dot"
write "Served as primary incident commander for Tier-0 financial systems, driving postmortem action-item completion to 96%."
design bullet
end

start
add "dot"
write "Partnered with external auditors to deliver cryptographic proof-of-integrity reports for annual PCI-DSS and SOC 2 reviews."
design bullet
set spaceFromBottom "12"
end

start
strong "Senior Software Engineer — Nimbus Analytics"
design roleHead
end

startFromSameLine
muted "2016 - 2019"
design meta
layout "between"
end

start
muted "Mountain View, CA · Ingestion & Query"
design meta
set spaceFromBottom "5"
end

start
add "dot"
write "Built a high-cardinality metrics ingestion gateway in Go sustaining 600k points/sec per cluster node with bounded memory usage."
design bullet
end

start
add "dot"
write "Reduced p99 query latency by 61% by introducing columnar rollups, adaptive caching, and cost-based query routing."
design bullet
end

start
add "dot"
write "Authored internal load-testing harness replaying anonymized production traffic prior to every major database upgrade."
design bullet
set spaceFromBottom "12"
end

start
strong "Software Engineer — Cedar Systems"
design roleHead
end

startFromSameLine
muted "2013 - 2016"
design meta
layout "between"
end

start
muted "Seattle, WA · Distributed Caching"
design meta
set spaceFromBottom "5"
end

start
add "dot"
write "Implemented consistent hashing, hot-key splitting, and graceful node drain logic for an in-memory cluster serving 80k RPS."
design bullet
end

start
add "dot"
write "Developed automated canary verification scripts that caught memory leaks and tail-latency regressions pre-release."
design bullet
end

start
write "Architecture & Open Source Projects"
design section
end

start
draw "line"
design rule
end

start
strong "QuorumKV — Embedded Raft Key-Value Engine"
design roleHead
end

startFromSameLine
muted "Rust · 3.2k GitHub Stars"
design meta
layout "between"
end

start
add "dot"
write "Educational and production-tested Raft consensus engine with log compaction, leader leases, and deterministic Jepsen-style fault injection tests."
design bullet
set spaceFromBottom "8"
end

start
strong "TraceDiff — Latency Regression Analyzer"
design roleHead
end

startFromSameLine
muted "Go · OpenTelemetry"
design meta
layout "between"
end

start
add "dot"
write "Compares OpenTelemetry span trees across release builds to pinpoint exact downstream RPC regressions inside CI pipelines."
design bullet
set spaceFromBottom "8"
end

start
strong "SchemaGate — Protobuf Governance Bot"
design roleHead
end

startFromSameLine
muted "TypeScript · GitHub App"
design meta
layout "between"
end

start
add "dot"
write "Blocks breaking gRPC schema changes automatically and publishes concise migration notes directly on pull requests."
design bullet
end

start
write "Speaking, Writing & Patents"
design section
end

start
draw "line"
design rule
end

start
add "dot"
write "QCon San Francisco (2024) — Designing Multi-Region Replication Without Losing Your Sleep."
design bullet
end

start
add "dot"
write "KubeCon + CloudNativeCon (2023) — Cutting 40% Off Cloud Egress With Topology-Aware Routing."
design bullet
end

start
add "dot"
write "US Patent #11,482,910 — Adaptive Backpressure Scheduling in Multi-Tenant Message Brokers (2022)."
design bullet
end

start
add "dot"
write "Author of the engineering blog Distributed Notes (18k+ subscribers covering consensus, storage, and reliability)."
design bullet
end

start
write "Education"
design section
end

start
draw "line"
design rule
end

start
strong "M.S. in Computer Science — University of Washington"
design roleHead
end

startFromSameLine
muted "2011 - 2013"
design meta
layout "between"
end

start
muted "Thesis: Low-Overhead Failure Detection in Geo-Distributed Clusters · GPA: 3.92 / 4.0"
design meta
set spaceFromBottom "8"
end

start
strong "B.Tech. in Computer Science — National Institute of Technology Trichy"
design roleHead
end

startFromSameLine
muted "2007 - 2011"
design meta
layout "between"
end

start
muted "First Class with Distinction · Gold Medalist in Computer Systems"
design meta
end

start
write "Certifications & Honors"
design section
end

start
draw "line"
design rule
end

start
add "dot"
write "AWS Certified Solutions Architect – Professional (2023)"
design bullet
end

start
add "dot"
write "Certified Kubernetes Administrator (CKA, 2022)"
design bullet
end

start
add "dot"
write "Distinguished Technical Contributor Award — Horizon Cloud Platform (2023, 2024)"
design bullet
end`;

export default compactTwoPageSenior;
