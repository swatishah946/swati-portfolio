import {
  siC, siCelery, siCodechef, siCodeforces, siDjango, siDocker, siExpress, siGit, siGithub, siGooglegemini,
  siJavascript, siJsonwebtokens, siLangchain, siLeetcode, siLinux, siMeta, siMongodb, siNextdotjs, siNginx,
  siNodedotjs, siPostgresql, siPostman, siPython, siReact, siRedis, siRender, siSocketdotio, siTailwindcss,
  siTypescript, siVercel, siWhatsapp, siCloudinary, siFastapi, siExpo, siZod, siGithubactions,
  siPytorch, siScikitlearn, siPandas, siNumpy, siOnnx,
} from "simple-icons";
import {
  Braces, Cloud, Database, FileText, ListOrdered, MessageSquareCode, Mic, Network, RefreshCw,
  ScanSearch, TextSearch, UserRound, Users, Webhook, Workflow, DoorOpen, Waypoints, TriangleAlert, ShieldCheck,
  UserCheck, Radio, AudioLines, CheckCheck, MessageCircle, Smartphone, Clock, Share2, Focus, BrainCircuit,
  MapPinned, ChartColumn, FileJson, TreeDeciduous, type LucideIcon,
} from "lucide-react";

type Brand = { path: string };

// Brand logos come from Simple Icons; ideas that have no logo use Lucide.
// Both render monochrome in currentColor at the same size, inside the same badge.
const BRANDS: Record<string, Brand> = {
  "C/C++": siC, Python: siPython, JavaScript: siJavascript, TypeScript: siTypescript,
  "Node.js": siNodedotjs, "Express.js": siExpress, Express: siExpress, "Next.js": siNextdotjs,
  "React.js": siReact, React: siReact, Django: siDjango, "Django REST": siDjango,
  "Socket.IO": siSocketdotio, JWT: siJsonwebtokens, "Tailwind CSS": siTailwindcss,
  MongoDB: siMongodb, PostgreSQL: siPostgresql, Redis: siRedis, Docker: siDocker, Nginx: siNginx, nginx: siNginx,
  Linux: siLinux, Git: siGit, GitHub: siGithub, Postman: siPostman, Vercel: siVercel, Render: siRender,
  "LangChain.js": siLangchain, "Gemini API": siGooglegemini, Gemini: siGooglegemini, "Llama-3": siMeta,
  Celery: siCelery, WhatsApp: siWhatsapp, Cloudinary: siCloudinary,
  FastAPI: siFastapi, Expo: siExpo, Zod: siZod, "React Native": siReact, "GitHub Actions": siGithubactions,
  PyTorch: siPytorch, "scikit-learn": siScikitlearn, Pandas: siPandas, NumPy: siNumpy, ONNX: siOnnx,
  "Django REST Framework": siDjango, "Redis Streams": siRedis,
  LeetCode: siLeetcode, Codeforces: siCodeforces, CodeChef: siCodechef,
};

const CONCEPTS: Record<string, LucideIcon> = {
  SQL: Database, "REST APIs": Network, "Vector Search": ScanSearch,
  "Prompt engineering": MessageSquareCode, RAG: TextSearch, BullMQ: ListOrdered, Azure: Cloud, "CI/CD": Workflow,
  Webhook: Webhook, "PDF bill": FileText, "PDF upload": FileText, Embeddings: Braces,
  "Voice survey": Mic, Profile: UserRound, Matching: Users, "Room allocation": DoorOpen, "Re-match": RefreshCw,
  "OR-Tools": Waypoints, "OR-Tools CP-SAT": Waypoints, Disruption: TriangleAlert, "Rule validator": ShieldCheck,
  "Manager approval": UserCheck, WebSockets: Radio, "Groq Whisper": AudioLines, "Owner confirms": CheckCheck,
  Twilio: MessageCircle, "Structured output": FileJson, LightGBM: TreeDeciduous,
  "Graph neural networks": BrainCircuit, "Model evaluation": ChartColumn,
  "Phone sensors": Smartphone, "Time alignment": Clock, "Sensor graph": Share2, "Graph attention": Focus,
  "Live map": MapPinned,
};

export function hasTechIcon(name: string) {
  return name in BRANDS || name in CONCEPTS;
}

export function TechIcon({ name, size = 15 }: { name: string; size?: number }) {
  const brand = BRANDS[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" className="shrink-0">
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = CONCEPTS[name];
  if (Icon) return <Icon width={size} height={size} strokeWidth={2} aria-hidden="true" className="shrink-0" />;
  return null;
}
