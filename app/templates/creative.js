const creative = `declare fullName="ALEX CHEN"
declare tagline="Creative Technologist • Product Storyteller • Interaction Designer"
declare email="alex.chen@studio.dev"
declare location="Brooklyn, NY"
declare portfolioLabel="alexchen.design"
declare portfolioUrl="https://alexchen.design"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/alexchen"

start
init page
set padding "22"
set backgroundColor "#fdfcfe"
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
init fancy
set size "38"
set color "#db2777"
set spaceFromTop "6"
set spaceFromBottom "4"
set fontWeight "700"
set letterSpacing "1"
end

start
init box
set color "#7c3aed"
set size "13"
set spaceFromTop "16"
set spaceFromBottom "8"
set transform "uppercase"
set letterSpacing "1.6"
set fontWeight "700"
end

start
init meta
set size "12"
set color "#6366f1"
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
design fancy
end

start
muted "$tagline"
set color "#4f46e5"
set size "13"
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
muted "$location"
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
write "$githubLabel"
design meta
set_url "$githubUrl"
set decoration "underline"
end

start
draw "line"
set weight "4"
set color "#ec4899"
set spaceFromTop "10"
set spaceFromBottom "4"
end

start
write "Creative Profile"
design box
end

start
write "Multidisciplinary designer-engineer crafting expressive digital products, interactive brand narratives, and motion-driven web experiences. Comfortable taking ideas from rough moodboard and Figma prototype all the way to shippable React, WebGL, and CSS systems."
end

start
write "Selected Strengths"
design box
end

start
badge "Visual Systems"
badge "Creative Direction"
badge "Prototype Craft"
badge "Frontend Motion"
badge "Interactive Storytelling"
badge "WebGL & Shaders"
badge "Design Tokens"
badge "Brand Engineering"
end

start
write "Experience"
design box
end

start
strong "Senior Creative Technologist"
set color "#111827"
set size "13"
end

startFromSameLine
muted "2022 - Present"
design meta
layout "between"
end

start
muted "Prism Interactive Studio — Brooklyn, NY"
set size "11"
set color "#6b7280"
set spaceFromBottom "5"
end

start
add "dot"
write "Led flagship product launches and interactive campaign builds for fintech, music, and editorial brands reaching 4M+ launch-week visitors."
design bullet
end

start
add "dot"
write "Engineered a reusable motion grammar using Framer Motion and CSS spring curves, raising interactive demo engagement by 46%."
design bullet
end

start
add "dot"
write "Directed collaboration between brand designers, 3D artists, and frontend engineers to ship pixel-accurate responsive storytelling."
design bullet
set spaceFromBottom "12"
end

start
strong "Design Engineer"
set color "#111827"
set size "13"
end

startFromSameLine
muted "2019 - 2022"
design meta
layout "between"
end

start
muted "Mosaic Media Labs — New York, NY"
set size "11"
set color "#6b7280"
set spaceFromBottom "5"
end

start
add "dot"
write "Built an editorial layout system powering 18+ interactive long-form features with custom scroll choreography and live data graphics."
design bullet
end

start
add "dot"
write "Created shared Figma-to-React design token pipelines that cut handoff QA cycles by more than 40%."
design bullet
end

start
add "dot"
write "Prototyped experimental voice and canvas interfaces for annual innovation showcases and executive pitches."
design bullet
end

start
write "Featured Projects"
design box
end

start
strong "Sonic Atlas"
set color "#111827"
set size "13"
end

startFromSameLine
write "Case Study"
design meta
set_url "$portfolioUrl"
set decoration "underline"
layout "between"
end

start
write "Interactive audio-visual map exploring independent music scenes across 30 cities using Web Audio API and Canvas particle systems. Featured on Awwwards Honorable Mention."
set spaceFromBottom "10"
end

start
strong "ChromaKit UI"
set color "#111827"
set size "13"
end

startFromSameLine
write "GitHub"
design meta
set_url "$githubUrl"
set decoration "underline"
layout "between"
end

start
write "Open-source collection of accessible micro-interactions, gradient borders, and reduced-motion-aware React transitions with 2.4k+ stars."
end

start
write "Tools & Stack"
design box
end

start
strong "Design: "
write "Figma, After Effects, Blender, Rive, Spline, Adobe Creative Suite"
set spaceFromBottom "4"
end

start
strong "Engineering: "
write "React, Next.js, TypeScript, Tailwind CSS, Framer Motion, Three.js, SVG/Canvas"
end

start
write "Education & Recognition"
design box
end

start
strong "B.F.A. in Interaction Design"
set color "#111827"
set size "13"
end

startFromSameLine
muted "2015 - 2019"
design meta
layout "between"
end

start
muted "School of Visual Arts — New York, NY · Honors Thesis Award"
set size "11"
set color "#6b7280"
set spaceFromBottom "6"
end

start
add "dot"
write "FWA of the Day (2023) & Webby Honoree (2022) for interactive brand storytelling."
design bullet
end

start
add "dot"
write "Guest critic and workshop instructor for creative coding at SVA Design Summer Lab."
design bullet
end`;

export default creative;
