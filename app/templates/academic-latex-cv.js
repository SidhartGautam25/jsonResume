const academicLatexCv = `declare fullName="Navneet Nishchal"
declare phone="+91-7461990368"
declare email="navneetnishchal1420@gmail.com"
declare githubLabel="GitHub"
declare githubUrl="https://github.com/example"
declare leetcodeLabel="LeetCode"
declare leetcodeUrl="https://leetcode.com/example"

start
init page
set padding "18"
set backgroundColor "#ffffff"
end

start
init global
set fontFamily "Georgia, 'Times New Roman', serif"
set size "12.5"
set color "#111111"
set lineHeight "1.38"
end

start
init secHead
set fontFamily "Georgia, 'Times New Roman', serif"
set fontWeight "700"
set size "13.5"
set transform "uppercase"
set letterSpacing "0.8"
set color "#000000"
set spaceFromTop "12"
set spaceFromBottom "2"
end

start
init secRule
set color "#000000"
set weight "1"
set spaceFromTop "0"
set spaceFromBottom "6"
end

start
init bullet
set size "12.5"
set lineHeight "1.36"
set hangingIndent "12"
set spaceFromLeft "12"
set spaceFromBottom "2"
end

start
init meta
set size "11.5"
set color "#222222"
end

start
write "$fullName"
set size "26"
set fontWeight "700"
set color "#000000"
set align "center"
set spaceFromBottom "2"
end

start
write "$phone"
design meta
layout "between"
end

startFromSameLine
write "$githubLabel"
design meta
set_url "$githubUrl"
set decoration "underline"
end

start
write "$email"
design meta
layout "between"
set spaceFromBottom "4"
end

startFromSameLine
write "$leetcodeLabel"
design meta
set_url "$leetcodeUrl"
set decoration "underline"
end

start
write "Overview"
design secHead
end

start
draw "line"
design secRule
end

start
write "Full Stack Software Engineer | Distributed Systems & Competitive Programming | Cloud & DevOps Enthusiast"
set spaceFromBottom "4"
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
strong "Software Development Engineer — Marqstats"
set size "11"
end

startFromSameLine
muted "Apr 2024 - Present"
design meta
layout "between"
end

start
muted "Full Stack Developer"
design meta
end

startFromSameLine
muted "Remote"
design meta
layout "between"
end

start
add "dot"
write "Optimized backend API performance by implementing Redis-based caching strategies and stateless cookie session handling."
design bullet
end

start
add "dot"
write "Architected and maintained a real-time analytics admin dashboard using React, Chart.js, and streamlined reporting pipelines."
design bullet
end

start
add "dot"
write "Improved reporting throughput by 40% and reduced manual data entry errors by 25% across internal operations teams."
design bullet
set spaceFromBottom "6"
end

start
strong "Software Engineering Intern — OrbitWeb Labs"
set size "11"
end

startFromSameLine
muted "May 2023 - Dec 2023"
design meta
layout "between"
end

start
muted "Backend Engineering Intern"
design meta
end

startFromSameLine
muted "Bengaluru, India"
design meta
layout "between"
end

start
add "dot"
write "Designed REST endpoints in Node.js and PostgreSQL with structured validation, pagination, and role-based access control."
design bullet
end

start
add "dot"
write "Automated CI test suites in GitHub Actions, lowering regression defects across weekly staging releases."
design bullet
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
strong "Real-Time Encrypted Chat Application"
set size "11"
end

startFromSameLine
write "$githubLabel"
design meta
set_url "$githubUrl"
set decoration "underline"
layout "between"
end

start
muted "Full Stack MERN Project · JWT, Socket.IO, Crypto"
design meta
set spaceFromBottom "2"
end

start
add "dot"
write "Engineered a feature-rich chat platform using JWT and bcryptjs for secure authentication and session management."
design bullet
end

start
add "dot"
write "Implemented AES-256-CBC message encryption with per-conversation 256-bit keys and secure storage."
design bullet
end

start
add "dot"
write "Built one-to-one and group rooms with typing indicators, online presence, and instant synchronization via Socket.IO."
design bullet
set spaceFromBottom "6"
end

start
strong "Online Sandboxed Code Editor"
set size "11"
end

startFromSameLine
write "$githubLabel"
design meta
set_url "$githubUrl"
set decoration "underline"
layout "between"
end

start
muted "Docker, BullMQ, Redis, Express.js"
design meta
set spaceFromBottom "2"
end

start
add "dot"
write "Containerized execution of user-submitted code with Docker resource limits inside isolated ephemeral environments."
design bullet
end

start
add "dot"
write "Decoupled compilation and run jobs using BullMQ worker queues to handle concurrent submissions reliably."
design bullet
end

start
add "dot"
write "Supported live execution across C++, Python, and JavaScript with timeout and output-size protection."
design bullet
set spaceFromBottom "6"
end

start
strong "File Maker CLI Library"
set size "11"
end

startFromSameLine
write "$githubLabel"
design meta
set_url "$githubUrl"
set decoration "underline"
layout "between"
end

start
muted "Node.js, TypeScript, CLI"
design meta
set spaceFromBottom "2"
end

start
add "dot"
write "Published a Node.js scaffolding tool generating Express APIs, folder structures, and starter templates via simple commands."
design bullet
end

start
add "dot"
write "Added customizable flags for ports, TypeScript config, middleware presets, and directory paths."
design bullet
end

start
write "Technical Skills"
design secHead
end

start
draw "line"
design secRule
end

start
strong "Languages: "
write "C, C++, JavaScript, TypeScript, Python, Java, SQL"
set spaceFromBottom "2"
end

start
strong "Frontend Development: "
write "HTML, CSS, React.js, Next.js, Tailwind CSS, Responsive Design"
set spaceFromBottom "2"
end

start
strong "Backend Development: "
write "Node.js, Express.js, WebSockets, GraphQL, Redis, Nginx, RabbitMQ, RESTful APIs, JWT, OAuth"
set spaceFromBottom "2"
end

start
strong "Cloud & DevOps Tools: "
write "Git, GitHub Actions, Docker, Kubernetes, Terraform, Linux, AWS, Prometheus, Grafana"
set spaceFromBottom "2"
end

start
strong "Databases: "
write "PostgreSQL, MongoDB, DynamoDB, MySQL"
set spaceFromBottom "2"
end

start
strong "Coursework: "
write "Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, System Design"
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
strong "Bachelor of Technology in Computer Science & Engineering"
set size "11"
end

startFromSameLine
muted "2020 - 2024"
design meta
layout "between"
end

start
muted "Indian Institute of Information Technology · CGPA: 8.72 / 10"
design meta
end

start
write "Achievements & Activities"
design secHead
end

start
draw "line"
design secRule
end

start
add "dot"
write "Knight badge on LeetCode (top 4% globally); solved 900+ algorithmic problems across LeetCode and Codeforces."
design bullet
end

start
add "dot"
write "Finalist at Smart India Hackathon (2023) among 1,800+ participating college engineering teams."
design bullet
end

start
add "dot"
write "Technical mentor for the university coding club, conducting weekly sessions on dynamic programming and system design."
design bullet
end`;

export default academicLatexCv;
