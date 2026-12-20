const terracottaCreativeGrid = `declare fullName="CLARA MOREAU"
declare title="Brand & Editorial Designer"
declare email="clara@moreaustudio.co"
declare phone="+44 20 7946 0192"
declare location="London, UK"
declare portfolio="moreaustudio.co"

start
init page
set padding "22"
set backgroundColor "#faf7f2"
end

start
init global
set fontFamily "Arial, Helvetica, sans-serif"
set size "12.5"
set color "#3f3832"
set lineHeight "1.46"
end

start
init serifDisplay
set fontFamily "Georgia, 'Times New Roman', serif"
set fontWeight "700"
set color "#29201a"
end

start
init accentHead
set fontFamily "Georgia, 'Times New Roman', serif"
set fontWeight "700"
set size "14"
set color "#b45309"
set transform "uppercase"
set letterSpacing "1.2"
set spaceFromBottom "6"
end

start
init bullet
set size "12.5"
set lineHeight "1.42"
set hangingIndent "12"
set spaceFromLeft "10"
set spaceFromBottom "4"
end

start
write "$fullName"
design serifDisplay
set size "34"
set letterSpacing "1.5"
set spaceFromBottom "2"
end

start
write "$title"
set size "13"
set color "#b45309"
set transform "uppercase"
set letterSpacing "2"
set spaceFromBottom "8"
end

start
draw "line"
set color "#b45309"
set weight "2"
set spaceFromTop "2"
set spaceFromBottom "14"
end

start
write "Contact"
design accentHead
set column "left"
set columnWidth "36%"
set columnGap "22"
set columnBackgroundColor "#f2ebe0"
set columnPaddingTop "16"
set columnPaddingBottom "18"
set columnPaddingLeft "16"
set columnPaddingRight "16"
end

start
write "$email"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "$phone"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "$location"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "$portfolio"
set column "left"
set columnWidth "36%"
set color "#b45309"
set decoration "underline"
set spaceFromBottom "18"
end

start
write "About"
design accentHead
set column "left"
set columnWidth "36%"
end

start
write "Multidisciplinary brand and editorial designer shaping tactile visual identities, print publications, and warm digital flagship experiences for hospitality, culture, and consumer brands."
set column "left"
set columnWidth "36%"
set spaceFromBottom "18"
end

start
write "Expertise"
design accentHead
set column "left"
set columnWidth "36%"
end

start
write "Visual Identity Systems"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "Art Direction & Campaigns"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "Editorial & Print Design"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "Packaging & Typography"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "Digital Flagship Sites"
set column "left"
set columnWidth "36%"
set spaceFromBottom "18"
end

start
write "Tools"
design accentHead
set column "left"
set columnWidth "36%"
end

start
write "Figma · InDesign · Illustrator · Photoshop · Lightroom · Glyphs · Webflow"
set column "left"
set columnWidth "36%"
set spaceFromBottom "18"
end

start
write "Education"
design accentHead
set column "left"
set columnWidth "36%"
end

start
strong "B.A. Graphic & Media Design"
set column "left"
set columnWidth "36%"
set color "#29201a"
end

start
write "University of the Arts London"
set column "left"
set columnWidth "36%"
set spaceFromBottom "2"
end

start
muted "2014 - 2017 · First Class"
set column "left"
set columnWidth "36%"
set color "#78716c"
set spaceFromBottom "18"
end

start
write "Recognition"
design accentHead
set column "left"
set columnWidth "36%"
end

start
write "D&AD Wood Pencil (2023)"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "Communication Arts Award (2022)"
set column "left"
set columnWidth "36%"
set spaceFromBottom "3"
end

start
write "It's Nice That Feature (2021)"
set column "left"
set columnWidth "36%"
end

start
write ""
set column "left"
set columnWidth "36%"
set height "remaining"
end

start
write "Experience"
design accentHead
set column "right"
set columnWidth "64%"
set columnPaddingTop "16"
set columnPaddingBottom "18"
set columnPaddingLeft "4"
set columnPaddingRight "4"
end

start
strong "Lead Brand Designer — Atelier Nord"
design serifDisplay
set column "right"
set columnWidth "64%"
set size "14"
end

start
muted "2021 - Present · London, UK"
set column "right"
set columnWidth "64%"
set color "#78716c"
set spaceFromBottom "5"
end

start
add "dot"
write "Directed complete visual rebrands for 14 boutique hospitality, coffee, and skincare companies across Europe and Japan."
design bullet
set column "right"
set columnWidth "64%"
end

start
add "dot"
write "Oversaw packaging production, paper specification, and press checks across sustainable FSC-certified print runs."
design bullet
set column "right"
set columnWidth "64%"
end

start
add "dot"
write "Mentored 3 mid-weight designers and built reusable client brand guideline books that doubled handoff efficiency."
design bullet
set column "right"
set columnWidth "64%"
set spaceFromBottom "14"
end

start
strong "Senior Editorial Designer — Kinfolk Press Partner"
design serifDisplay
set column "right"
set columnWidth "64%"
set size "14"
end

start
muted "2018 - 2021 · London, UK"
set column "right"
set columnWidth "64%"
set color "#78716c"
set spaceFromBottom "5"
end

start
add "dot"
write "Designed quarterly print monographs, exhibition catalogs, and companion responsive editorial microsites."
design bullet
set column "right"
set columnWidth "64%"
end

start
add "dot"
write "Collaborated closely with photographers, typographers, and editors to establish cohesive pacing and grid systems."
design bullet
set column "right"
set columnWidth "64%"
end

start
add "dot"
write "Grew digital newsletter readership by 38% through refreshed visual storytelling templates."
design bullet
set column "right"
set columnWidth "64%"
set spaceFromBottom "14"
end

start
strong "Junior Graphic Designer — Studio Finch"
design serifDisplay
set column "right"
set columnWidth "64%"
set size "14"
end

start
muted "2017 - 2018 · Bristol, UK"
set column "right"
set columnWidth "64%"
set color "#78716c"
set spaceFromBottom "5"
end

start
add "dot"
write "Created print posters, vinyl sleeves, social campaigns, and custom lettering for independent arts venues."
design bullet
set column "right"
set columnWidth "64%"
set spaceFromBottom "18"
end

start
write "Selected Case Studies"
design accentHead
set column "right"
set columnWidth "64%"
end

start
strong "Maison Solène Botanicals"
design serifDisplay
set column "right"
set columnWidth "64%"
set size "13"
end

start
write "Refreshed identity, embossed apothecary packaging, and e-commerce art direction resulting in a 52% lift in wholesale stockists."
set column "right"
set columnWidth "64%"
set spaceFromBottom "10"
end

start
strong "Barbican Architecture Retrospective"
design serifDisplay
set column "right"
set columnWidth "64%"
set size "13"
end

start
write "240-page exhibition monograph, wayfinding signage, and outdoor campaign celebrating modernist British civic spaces."
set column "right"
set columnWidth "64%"
end`;

export default terracottaCreativeGrid;
