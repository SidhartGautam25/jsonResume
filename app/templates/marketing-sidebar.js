const marketingSidebar = `declare fullName="ALEXANDRA REED"
declare title="Assistant Project Marketing Account Manager"
declare company="CBRE"
declare location="San Francisco, CA"
declare email="a.reed@email.com"
declare phone="(415) 555-7890"

start
init page
set padding "0"
set bleed "18"
end

start
init global
set size "13"
set color "#2f2f2f"
set lineHeight "1.34"
set fontFamily "Arial, Helvetica, sans-serif"
end

start
init serifSection
set fontFamily "Georgia, 'Times New Roman', serif"
set fontWeight "700"
set size "18"
set transform "uppercase"
set color "#1f1f1f"
end

start
init meta
set size "12"
set color "#6f7782"
end

start
init leftContent
set paddingLeft "28"
set paddingRight "22"
end

start
init leftSerifSection
set fontFamily "Georgia, 'Times New Roman', serif"
set fontWeight "700"
set size "18"
set transform "uppercase"
set color "#1f1f1f"
set paddingLeft "28"
set paddingRight "22"
end

start
init leftMeta
set size "12"
set color "#6f7782"
set paddingLeft "28"
set paddingRight "22"
end

start
init bulletTight
set spaceFromLeft "14"
set hangingIndent "16"
set size "12"
set lineHeight "1.2"
end

start
init leftBullet
set spaceFromLeft "14"
set hangingIndent "16"
set size "12"
set lineHeight "1.2"
set paddingLeft "28"
set paddingRight "22"
end

start
write ""
set column "left"
set columnWidth "31%"
set columnGap "0"
set columnBackgroundColor "#f1f1f1"
set columnPaddingTop "0"
set columnPaddingBottom "28"
set backgroundColor "#3b3939"
set height "84"
set spaceFromBottom "26"
end

start
write "Education"
design leftSerifSection
set column "left"
set columnWidth "31%"
set spaceFromBottom "12"
end

start
write "Bachelor of Arts"
set column "left"
set columnWidth "31%"
design leftContent
set size "15"
end

start
write "Marketing"
set column "left"
set columnWidth "31%"
design leftContent
set size "15"
end

start
write "UC Berkeley"
set column "left"
set columnWidth "31%"
design leftContent
set size "15"
set spaceFromBottom "2"
end

start
muted "2016 - 2020"
design leftMeta
set column "left"
set columnWidth "31%"
set spaceFromBottom "28"
end

start
write "Skills"
design leftSerifSection
set column "left"
set columnWidth "31%"
set spaceFromBottom "12"
end

start
add "dot"
write "Marketo"
design leftBullet
set column "left"
set columnWidth "31%"
end

start
add "dot"
write "Salesforce"
design leftBullet
set column "left"
set columnWidth "31%"
end

start
add "dot"
write "Google Ads"
design leftBullet
set column "left"
set columnWidth "31%"
end

start
add "dot"
write "Bing Ads"
design leftBullet
set column "left"
set columnWidth "31%"
end

start
add "dot"
write "Facebook Pixel"
design leftBullet
set column "left"
set columnWidth "31%"
end

start
add "dot"
write "Verbal and Written Communication"
design leftBullet
set column "left"
set columnWidth "31%"
set spaceFromBottom "28"
end

start
write "Certifications"
design leftSerifSection
set column "left"
set columnWidth "31%"
set spaceFromBottom "12"
end

start
add "dot"
write "PCDM (Professional Certificate in Digital Marketing)"
design leftBullet
set column "left"
set columnWidth "31%"
end

start
write "$fullName"
design serifSection
set column "right"
set columnWidth "69%"
set columnPaddingTop "24"
set columnPaddingBottom "28"
set columnPaddingLeft "28"
set columnPaddingRight "26"
set size "28"
set spaceFromBottom "4"
end

start
write "$title"
set column "right"
set columnWidth "69%"
set size "16"
set color "#333333"
set spaceFromBottom "2"
end

start
strong "$company"
set column "right"
set columnWidth "69%"
set size "14"
set spaceFromBottom "8"
end

start
muted "April 2020 - current"
design meta
set column "right"
set columnWidth "69%"
layout "start"
gap "18"
set spaceFromBottom "10"
end

startFromSameLine
muted "$location"
design meta
end

start
add "dot"
write "Managed 60%+ projects assigned to the internal and external marketing departments"
design bulletTight
set column "right"
set columnWidth "69%"
set spaceFromTop "6"
end

start
add "dot"
write "Collaborated with 4 senior project managers and art directors to ensure the efficient and effective delivery of initiatives and outcomes"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Supported the management of marketing projects across 6+ departments and brands"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Strategized with 3 marketing operations and communications teams to maintain project timelines based on priorities and deadlines"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Collaborated with 2 creative and writing teams to assist in efficient communication and organization of daily tasks"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Implemented and communicated 30+ project updates to stakeholders and directors"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Led tracking and managing analytics for project reporting on 8+ project types"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Monitored standard operating procedures and processes defined by senior project managers"
design bulletTight
set column "right"
set columnWidth "69%"
set spaceFromBottom "24"
end

start
write "Project Marketing Intern"
set column "right"
set columnWidth "69%"
set size "16"
set color "#333333"
set spaceFromBottom "2"
end

start
strong "Workiva"
set column "right"
set columnWidth "69%"
set size "14"
set spaceFromBottom "8"
end

start
muted "January 2019 - April 2020"
design meta
set column "right"
set columnWidth "69%"
layout "start"
gap "18"
set spaceFromBottom "10"
end

startFromSameLine
muted "Berkeley, CA"
design meta
end

start
add "dot"
write "Implemented details, executed projects, and worked with 4 other teams"
design bulletTight
set column "right"
set columnWidth "69%"
set spaceFromTop "6"
end

start
add "dot"
write "Analyzed success metrics and 200+ reports, recommending areas for improvement"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Assisted in managing 20+ marketing projects, programs, and events and ensured completion under tight deadlines"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Tracked and analyzed 100+ marketing projects and presented data to stakeholders and senior marketing directors"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Wrote and edited 50+ marketing materials, including brochures, blogs, and white papers"
design bulletTight
set column "right"
set columnWidth "69%"
end

start
add "dot"
write "Forecasted project revenue recognition against anticipated completion dates"
design bulletTight
set column "right"
set columnWidth "69%"
end`;

export default marketingSidebar;
