const minimal = `declare fullName="Navneet Nishchal"
declare phone="+91-7461990368"
declare email="navneetnishchal1420@gmail.com"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/navneetnishchal"
declare leetcodeLabel="LeetCode"
declare leetcodeUrl="https://leetcode.com/navneetnishchal"
declare chatDemoUrl="https://example.com/chat-app"
declare editorDemoUrl="https://example.com/online-code-editor"
declare fileMakerUrl="https://github.com/navneetnishchal/file-maker-library"

start
init page
set paddingTop "16"
set paddingBottom "16"
set paddingLeft "16"
set paddingRight "16"
set backgroundColor "#ffffff"
end

start
init global
set fontFamily "'Latin Modern Roman', 'CMU Serif', 'Times New Roman', Times, serif"
set size "14"
set color "#000000"
set lineHeight "1.26"
end

start
init headerName
set fontWeight "700"
set size "21.5"
set color "#000000"
set lineHeight "1.18"
set spaceFromLeft "10"
set spaceFromBottom "2"
end

start
init headerLeft
set size "13.5"
set color "#000000"
set lineHeight "1.30"
set spaceFromLeft "10"
end

start
init headerRight
set size "13.5"
set color "#000000"
set lineHeight "1.30"
set spaceFromRight "10"
end

start
init secHead
set fontWeight "700"
set size "16"
set color "#000000"
set lineHeight "1.08"
set spaceFromTop "10"
set spaceFromBottom "0"
end

start
init secRule
set color "#000000"
set weight "0.8"
set spaceFromTop "0"
set spaceFromBottom "3"
end

start
init itemTitle
set size "14"
set fontWeight "700"
set color "#000000"
set lineHeight "1.24"
set spaceFromLeft "10"
end

start
init itemSub
set size "12.5"
set fontStyle "italic"
set color "#000000"
set lineHeight "1.24"
set spaceFromLeft "10"
set spaceFromBottom "1.5"
end

start
init itemDate
set size "12.5"
set fontStyle "italic"
set color "#000000"
set lineHeight "1.24"
set spaceFromRight "12"
end

start
init itemLoc
set size "12.5"
set color "#000000"
set lineHeight "1.26"
set spaceFromRight "12"
end

start
init itemLink
set size "12.5"
set fontStyle "italic"
set color "#000000"
set lineHeight "1.24"
set spaceFromRight "12"
end

start
init bullet
set size "14"
set color "#000000"
set lineHeight "1.23"
set spaceFromLeft "20"
set spaceFromRight "12"
set hangingIndent "6"
set spaceFromBottom "0.5"
end

start
init skillRow
set size "14"
set color "#000000"
set lineHeight "1.24"
set spaceFromLeft "10"
set spaceFromRight "12"
set spaceFromBottom "1"
end

start
write "$fullName"
design headerName
end

start
icon "phone"
write "\u00A0\u00A0$phone"
design headerLeft
layout "between"
end

startFromSameLine
icon "github"
write "\u00A0\u00A0$githubLabel"
design headerRight
set_url "$githubUrl"
end

start
icon "mail"
write "\u00A0\u00A0$email"
design headerLeft
layout "between"
set spaceFromBottom "6"
end

startFromSameLine
icon "code"
write "\u00A0\u00A0$leetcodeLabel"
design headerRight
set_url "$leetcodeUrl"
end

start
write "Overview"
design secHead
set spaceFromTop "5"
end

start
draw "line"
design secRule
end

start
write "Full Stack MERN Developer | Competitive Programmer | Learning DevOps and Cloud"
set size "14"
set lineHeight "1.3"
set spaceFromBottom "2"
end

start
write "Experience"
design secHead
end

start
draw "line"
design secRule
end

start
strong "Kenpath Technologies"
design itemTitle
layout "between"
end

startFromSameLine
write "Jan, 2026 - Apr, 2026"
design itemDate
end

start
write "Full Stack Developer"
design itemSub
layout "between"
end

startFromSameLine
write "Remote"
design itemLoc
end

start
add "dot"
write "Developed an AI-integrated HR tool to review and evaluate applicants, streamlining candidate screening and recruitment."
design bullet
end

start
add "dot"
write "Built a Python-based social media scraping tool and developed its user interface using Next.js to collect and review posts."
design bullet
set spaceFromBottom "6"
end

start
strong "Marqstats"
design itemTitle
layout "between"
end

startFromSameLine
write "Apr, 2024 - Dec, 2025"
design itemDate
end

start
write "Full Stack Developer"
design itemSub
layout "between"
end

startFromSameLine
write "Remote"
design itemLoc
end

start
add "dot"
write "Improved website performance by implementing Redis-based caching strategies and managing cookies."
design bullet
end

start
add "dot"
write "Built and maintained an admin dashboard using Chart.js and Rough.js, improving reporting speed by 40% and reducing manual data-entry errors by 25%."
design bullet
set spaceFromBottom "2"
end

start
write "Projects"
design secHead
end

start
draw "line"
design secRule
end

start
strong "Chat Application"
design itemTitle
layout "between"
end

startFromSameLine
write "Live Demo "
icon "external"
design itemLink
set_url "$chatDemoUrl"
end

start
write "Full Stack MERN Project"
design itemSub
set spaceFromBottom "3"
end

start
add "dot"
write "Implemented JWT-based authentication and bcryptjs password hashing to secure user accounts."
design bullet
end

start
add "dot"
write "Developed group and one-to-one real-time chat using Socket.IO, with AES-256-CBC message encryption."
design bullet
set spaceFromBottom "6"
end

start
strong "Online Code Editor"
design itemTitle
layout "between"
end

startFromSameLine
write "Live Demo "
icon "external"
design itemLink
set_url "$editorDemoUrl"
end

start
write "Full Stack Application"
design itemSub
set spaceFromBottom "3"
end

start
add "dot"
write "Containerized and isolated user-submitted code execution environments using Docker."
design bullet
end

start
add "dot"
write "Integrated BullMQ and an Express.js backend to manage code submissions and execution in three programming languages."
design bullet
set spaceFromBottom "6"
end

start
strong "File Maker Library"
design itemTitle
layout "between"
end

startFromSameLine
write "GitHub "
icon "github"
design itemLink
set_url "$fileMakerUrl"
end

start
write "Advanced Node.js Project"
design itemSub
set spaceFromBottom "3"
end

start
add "dot"
write "Developed a Node.js CLI tool to generate files, folders, and Express.js applications through simple commands."
design bullet
end

start
add "dot"
write "Added configurable file creation and five Express.js server templates with custom locations and ports."
design bullet
set spaceFromBottom "2"
end

start
write "Technical Skills and Interests"
design secHead
end

start
draw "line"
design secRule
end

start
strong "Languages: "
write "C, C++, JavaScript, TypeScript, Python, Java"
design skillRow
end

start
strong "Frontend Development: "
write "HTML, CSS, React.js, Next.js, Responsive Design, Bootstrap, Tailwind CSS"
design skillRow
end

start
strong "Backend Development: "
write "Node.js, Express.js, WebSockets, GraphQL, Redis, Nginx, RabbitMQ, RESTful APIs, JWT, OAuth, AWS, Grafana"
design skillRow
end

start
strong "Libraries/Tools: "
write "Git/GitHub, UI Libraries, Postman, Docker, Kubernetes, GitHub Actions, BullMQ, Terraform, Linux, Prometheus"
design skillRow
end

start
strong "Databases: "
write "MongoDB, PostgreSQL, DynamoDB"
design skillRow
end

start
strong "Competitive Programming: "
write "Strong problem-solving skills with proficiency in algorithms and data structures."
design skillRow
set spaceFromBottom "2"
end

start
write "Education"
design secHead
end

start
draw "line"
design secRule
end

start
strong "Heritage Institute of Technology, Kolkata"
design itemTitle
layout "between"
end

startFromSameLine
write "2021 - 2025"
design itemDate
end

start
write "B.Tech, CSE (Data Science)"
design itemSub
set spaceFromBottom "11"
end

start
strong "Nezamia Public School, Patna"
design itemTitle
layout "between"
end

startFromSameLine
write "2020"
design itemDate
end

start
write "Board of Higher Secondary Education, Delhi"
design itemSub
set spaceFromBottom "11"
end

start
strong "Gyan Bharti Global School, Bela"
design itemTitle
layout "between"
end

startFromSameLine
write "2018"
design itemDate
end

start
write "Board of Secondary Education, Delhi"
design itemSub
set spaceFromBottom "2"
end

start
write "Achievements"
design secHead
end

start
draw "line"
design secRule
end

start
strong "MLH Hackathon"
design itemTitle
set spaceFromBottom "3"
end

start
add "dot"
write "Participated in Status Code 0 organized by Major League Hacking."
design bullet
end`;

export default minimal;
