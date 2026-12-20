const slateTimelinePro = `declare fullName="MARCUS VANCE"
declare title="Staff DevOps & Cloud Infrastructure Engineer"
declare email="marcus.vance@cloudops.io"
declare phone="+1 (512) 555-0147"
declare location="Austin, TX"
declare github="github.com/marcusvance"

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
set color "#334155"
set lineHeight "1.44"
end

start
init section
set size "13"
set fontWeight "700"
set transform "uppercase"
set letterSpacing "1.6"
set color "#0f172a"
set spaceFromTop "16"
set spaceFromBottom "4"
end

start
init amberRule
set color "#d97706"
set weight "2"
set spaceFromTop "0"
set spaceFromBottom "8"
end

start
init bullet
set size "12.5"
set lineHeight "1.42"
set hangingIndent "12"
set spaceFromLeft "10"
set spaceFromBottom "3"
end

start
init meta
set size "11.5"
set color "#64748b"
end

start
write "$fullName"
set backgroundColor "#0f172a"
set color "#f8fafc"
set size "32"
set fontWeight "700"
set letterSpacing "2"
set paddingTop "28"
set paddingLeft "30"
set paddingRight "30"
set paddingBottom "4"
end

start
write "$title"
set backgroundColor "#0f172a"
set color "#fbbf24"
set size "14"
set fontWeight "700"
set letterSpacing "0.8"
set paddingLeft "30"
set paddingRight "30"
set paddingBottom "12"
end

start
write "$email  ·  $phone  ·  $location  ·  $github"
set backgroundColor "#0f172a"
set color "#cbd5e1"
set size "11"
set paddingLeft "30"
set paddingRight "30"
set paddingBottom "22"
end

start
write "Profile"
design section
set column "body"
set columnWidth "1fr"
set columnGap "0"
set columnPaddingTop "8"
set columnPaddingBottom "24"
set columnPaddingLeft "30"
set columnPaddingRight "30"
end

start
draw "line"
design amberRule
set column "body"
set columnWidth "1fr"
end

start
write "Staff infrastructure engineer with 10+ years designing multi-region Kubernetes platforms, zero-downtime deployment pipelines, and FinOps automation for high-throughput SaaS and fintech systems. Focused on developer velocity, reliability SLOs, and security-by-default."
set column "body"
set columnWidth "1fr"
end

start
write "Technical Stack"
design section
set column "body"
set columnWidth "1fr"
end

start
draw "line"
design amberRule
set column "body"
set columnWidth "1fr"
end

start
strong "Cloud & Orchestration: "
write "AWS, GCP, Kubernetes (EKS/GKE), Helm, ArgoCD, Terraform, Pulumi"
set column "body"
set columnWidth "1fr"
set spaceFromBottom "3"
end

start
strong "Observability & SRE: "
write "Prometheus, Grafana, OpenTelemetry, Datadog, PagerDuty, Chaos Engineering"
set column "body"
set columnWidth "1fr"
set spaceFromBottom "3"
end

start
strong "Languages & CI/CD: "
write "Go, Python, Bash, TypeScript, GitHub Actions, GitLab CI, Vault, OPA"
set column "body"
set columnWidth "1fr"
end

start
write "Work Experience"
design section
set column "body"
set columnWidth "1fr"
end

start
draw "line"
design amberRule
set column "body"
set columnWidth "1fr"
end

start
strong "Staff Infrastructure Engineer — Helix Financial"
set column "body"
set columnWidth "1fr"
set size "13"
set color "#0f172a"
end

startFromSameLine
muted "2021 - Present"
design meta
layout "between"
end

start
muted "Austin, TX · Hybrid"
design meta
set column "body"
set columnWidth "1fr"
set spaceFromBottom "4"
end

start
add "dot"
write "Architected active-active multi-region AWS EKS platform processing 45k req/sec at 99.99% measured uptime."
design bullet
set column "body"
set columnWidth "1fr"
end

start
add "dot"
write "Rolled out GitOps deployments with ArgoCD and progressive canary gates, tripling weekly deploy frequency while cutting failed changes by 68%."
design bullet
set column "body"
set columnWidth "1fr"
end

start
add "dot"
write "Automated spot-instance bin-packing and right-sizing recommendations, saving $620K annually in cloud spend."
design bullet
set column "body"
set columnWidth "1fr"
set spaceFromBottom "10"
end

start
strong "Senior DevOps Engineer — Streamline Video"
set column "body"
set columnWidth "1fr"
set size "13"
set color "#0f172a"
end

startFromSameLine
muted "2018 - 2021"
design meta
layout "between"
end

start
muted "Denver, CO"
design meta
set column "body"
set columnWidth "1fr"
set spaceFromBottom "4"
end

start
add "dot"
write "Unified 180+ microservices onto Terraform modules and reusable GitHub Actions workflows, trimming new-service onboarding from 2 weeks to 1 day."
design bullet
set column "body"
set columnWidth "1fr"
end

start
add "dot"
write "Implemented OpenTelemetry distributed tracing and automated SLO burn-rate alerts across ingest and transcoding clusters."
design bullet
set column "body"
set columnWidth "1fr"
end

start
add "dot"
write "Hardened cluster posture with Vault dynamic secrets, signed container images, and automated OPA admission policies."
design bullet
set column "body"
set columnWidth "1fr"
set spaceFromBottom "10"
end

start
strong "Systems Engineer — RedMesa Hosting"
set column "body"
set columnWidth "1fr"
set size "13"
set color "#0f172a"
end

startFromSameLine
muted "2015 - 2018"
design meta
layout "between"
end

start
muted "Austin, TX"
design meta
set column "body"
set columnWidth "1fr"
set spaceFromBottom "4"
end

start
add "dot"
write "Operated Linux bare-metal and KVM virtualization fleets supporting 600+ business hosting customers."
design bullet
set column "body"
set columnWidth "1fr"
end

start
add "dot"
write "Automated disaster recovery drills and encrypted snapshot verification across geographically separated datacenters."
design bullet
set column "body"
set columnWidth "1fr"
end

start
write "Key Projects & Open Source"
design section
set column "body"
set columnWidth "1fr"
end

start
draw "line"
design amberRule
set column "body"
set columnWidth "1fr"
end

start
strong "kubecost-guard"
set column "body"
set columnWidth "1fr"
set size "12"
set color "#0f172a"
end

startFromSameLine
muted "Go · Open Source (1.1k stars)"
design meta
layout "between"
end

start
write "CLI and admission controller flagging over-provisioned Kubernetes workloads directly inside pull requests before deploy."
set column "body"
set columnWidth "1fr"
set size "11"
set spaceFromBottom "8"
end

start
strong "Zero-Trust Preview Environments"
set column "body"
set columnWidth "1fr"
set size "12"
set color "#0f172a"
end

startFromSameLine
muted "Terraform · Ephemeral EKS"
design meta
layout "between"
end

start
write "Ephemeral per-PR full-stack environments with automatic TTL teardown, saving 40% of non-production compute costs."
set column "body"
set columnWidth "1fr"
set size "11"
end

start
write "Education & Certifications"
design section
set column "body"
set columnWidth "1fr"
end

start
draw "line"
design amberRule
set column "body"
set columnWidth "1fr"
end

start
strong "B.S. in Computer Engineering — University of Texas at Austin"
set column "body"
set columnWidth "1fr"
set size "12"
set color "#0f172a"
end

startFromSameLine
muted "2011 - 2015"
design meta
layout "between"
end

start
muted "CKA · CKS · AWS Certified Solutions Architect – Professional · HashiCorp Terraform Associate"
design meta
set column "body"
set columnWidth "1fr"
end`;

export default slateTimelinePro;
