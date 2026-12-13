export const profile = {
  name: "Gt. Muhammad Luthfi Kamil",
  nicknames: "Luthfi / Gete",
  birthday: "2005-07-04",
  city: "Banjarbaru",
  school: "SMAN 7 Banjarmasin",
  university: "Universitas Lambung Mangkurat",
  intake: 2024,
  github: "https://github.com/getee11",
  instagram: "https://www.instagram.com/gustiluthfi_/",
};
export function calendar(now = new Date()) {
  const [year, month, day] = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Makassar",
  })
    .format(now)
    .split("-")
    .map(Number);
  const [birth, m, d] = profile.birthday.split("-").map(Number);
  return { year, age: year - birth - Number(month * 100 + day < m * 100 + d) };
}
export const chapters = [
  "top",
  "about",
  "interests",
  "journey",
  "tools",
  "work",
  "lab",
  "life",
  "future",
  "note",
  "contact",
];
export const timeline = [
  [2005],
  [null],
  [2024],
  ["2024–25"],
  [2025, 9, 10],
  [2025, 8, 12],
  [null],
];
export const tools = [
  "PHP|Python|JavaScript|Java|Kotlin|Swift|SQL|C|C++|HTML|CSS|Bash/Shell",
  "Laravel 13|React|Vue.js|Inertia.js|Tailwind CSS|FastAPI|Django|Jetpack Compose|SwiftUI|JavaFX",
  "Streamlit|Tableau Public|SPSS|Data Warehousing|Galaxy Schema|MySQL|SQLite|Oracle SQL|Microsoft Excel|Plotly|SQLAlchemy",
  "Docker|Docker Compose|LocalStack|Nginx|Linux|Ubuntu Server|Kali Linux|Git|GitHub|SSH|aaPanel|Figma|Wireshark|VS Code|Android Studio|Eclipse|Conda|Python venv|Scene Builder",
  "Model Context Protocol (MCP)|Ollama|Local LLM Pipelines|Prompt Engineering|Chain-of-Thought|Reflexion|Cursor|Claude Code|Gemini CLI|Codex|Hermes Agent|Agent Skills|AI-Assisted Development",
  "React Bits|Motion|21st.dev|UI/UX Pro Max|Figma|Creative Coding",
].map((row) => row.split("|"));
export const projects = [
  [
    "QuickBite",
    "getee11/quickbite-dashboard-uas",
    ["Python", "Streamlit", "Pandas", "Plotly", "Docker Compose", "React Bits"],
    "pages",
  ],
  [
    "Maxim UI",
    "getee11/MAXIM_NEW_UI",
    ["Kotlin", "Jetpack Compose", "Material 3"],
    "app/src/main/java/com/example/maxim_project/ui/screens",
  ],
  [
    "Helpdesk IT Campus",
    "getee11/helpdesk-it-campus",
    ["PHP", "Laravel 13", "Tailwind CSS", "React", "Inertia.js"],
    "routes/web.php",
  ],
  [
    "UAS-INSIS",
    "Fadhil1123/UAS-INSIS",
    ["PHP", "Laravel 12", "Vue.js", "Inertia.js", "FullCalendar"],
    "routes/web.php",
  ],
  [
    "Nusantara Carbon",
    "getee11/Dashboard_Nusantara_Carbon",
    ["TypeScript", "React", "Motion", "Tailwind CSS", "Vite"],
    "src/App.tsx",
  ],
].map(([name, slug, stack, path]) => ({
  name,
  stack,
  url: "https://github.com/" + slug,
  source:
    "https://github.com/" +
    slug +
    (path.includes(".") ? "/blob/main/" : "/tree/main/") +
    path,
}));
export const gallery = [
  [3, "travel"],
  [13, "coffee"],
  [11, "travel"],
  [4, "everyday"],
  [6, "travel"],
  [5, "travel"],
  [7, "travel"],
];
export const photo = (n) => "/photos/" + n + ".webp";
