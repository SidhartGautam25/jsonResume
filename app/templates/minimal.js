const minimal = `declare fullName="JANE DOE"
declare title="Minimalist Product Engineer"
declare email="jane.doe@example.com"
declare phone="+1 (415) 555-0182"
declare location="San Francisco, CA"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/janedoe"
declare linkedinLabel="LinkedIn"
declare linkedinUrl="https://linkedin.com/in/janedoe"

start
init page
set padding "22"
set backgroundColor "#ffffff"
end

start
init global
set spaceFromLeft "0"
set size "13"
set color "#374151"
set lineHeight "1.48"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init big
set size "30"
set color "#111827"
set spaceFromTop "6"
set spaceFromBottom "2"
set fontWeight "700"
set letterSpacing "1.2"
end

start
init section
set size "12.5"
set color "#111827"
set spaceFromTop "18"
set spaceFromBottom "8"
set transform "uppercase"
set letterSpacing "1.8"
set fontWeight "700"
end

start
init meta
set size "12"
set color "#6b7280"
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
design big
end

start
muted "$title"
set size "13"
set color "#4b5563"
set spaceFromBottom "8"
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
set weight "1"
set color "#e5e7eb"
set spaceFromTop "12"
set spaceFromBottom "4"
end

start
write "Summary"
design section
end

start
write "Product-focused software engineer with 7+ years building crisp, reliable web and desktop interfaces. Experienced leading architecture decisions across TypeScript, React, and systems performance with strong attention to simplicity and speed."
end

start
write "Experience"
design section
end

start
strong "Senior Software Engineer"
set color "#111827"
set size "13"
end

startFromSameLine
muted "2021 - Present"
design meta
layout "between"
end

start
muted "Apple Inc. — Cupertino, CA"
design meta
set spaceFromBottom "5"
end

start
add "dot"
write "Designed and shipped core macOS and web productivity components used by 12M+ active users with 99.98% crash-free reliability."
design bullet
end

start
add "dot"
write "Reduced cold-start bundle size by 38% and interaction latency by 27% through incremental code splitting and profiling."
design bullet
end

start
add "dot"
write "Partnered with design and accessibility teams to standardize keyboard navigation, VoiceOver support, and RTL layouts."
design bullet
set spaceFromBottom "12"
end

start
strong "Software Engineer"
set color "#111827"
set size "13"
end

startFromSameLine
muted "2018 - 2021"
design meta
layout "between"
end

start
muted "Linear Systems — San Francisco, CA"
design meta
set spaceFromBottom "5"
end

start
add "dot"
write "Built real-time collaborative issue lists supporting optimistic updates, offline queues, and sub-50ms filtering on 50k+ records."
design bullet
end

start
add "dot"
write "Created an internal component primitive library adopted across 4 product squads, cutting duplicate UI code by 45%."
design bullet
end

start
add "dot"
write "Mentored 3 junior engineers on testing strategy, performance budgets, and concise technical RFC writing."
design bullet
end

start
write "Selected Projects"
design section
end

start
strong "Flownote"
set color "#111827"
set size "13"
end

startFromSameLine
muted "TypeScript, IndexedDB, React"
design meta
layout "between"
end

start
write "Local-first markdown scratchpad with instant fuzzy search, keyboard-only navigation, and zero-latency sync across tabs."
set spaceFromBottom "10"
end

start
strong "Perfcheck CLI"
set color "#111827"
set size "13"
end

startFromSameLine
muted "Node.js, Playwright"
design meta
layout "between"
end

start
write "Lightweight CI runner that tracks Web Vitals and memory regressions on every pull request with concise diff summaries."
end

start
write "Skills"
design section
end

start
strong "Languages: "
write "TypeScript, JavaScript, Swift, Python, SQL, HTML, CSS"
set spaceFromBottom "4"
end

start
strong "Frontend & Systems: "
write "React, Next.js, Node.js, Accessibility (WCAG), Web Performance, Design Systems"
set spaceFromBottom "4"
end

start
strong "Tooling: "
write "Git, Docker, PostgreSQL, Redis, Playwright, GitHub Actions, Figma"
end

start
write "Education"
design section
end

start
strong "B.S. in Computer Science"
set color "#111827"
set size "13"
end

startFromSameLine
muted "2014 - 2018"
design meta
layout "between"
end

start
muted "Stanford University · GPA: 3.88 / 4.0 · Dean's List"
design meta
set spaceFromBottom "10"
end

start
write "Honors & Writing"
design section
end

start
add "dot"
write "Speaker at React Conf Lightning Talks (2023) — Designing Zero-Jank Keyboard Interfaces."
design bullet
end

start
add "dot"
write "Published quarterly engineering essays on minimal UI architecture and browser rendering performance."
design bullet
end`;

export default minimal;
