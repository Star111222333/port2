import { projectImages } from "./assets";

export const PROJECTS = [
  {
    title: "FB v2",
    image: projectImages.FBV2,
    description: {
      summary:
        "FB v2 is a application where you can login, post some data and upload a photo using firebase as a BaaS. Built with Next.js, TypeScript, Tailwind CSS, Next Auth and Firebase.",
      features: [
        "Acts as a digital representative of Marcus Merrik",
        "Initialized with Marcus's professional information from a summary.txt file and a linkedin.pdf",
        "Interactive and helpful to visitors on a website",
        "Can answer questions about Marcus's career, skills, and background",
        "Records questions it cannot answer",
        "Records contact details if a user wishes to get in touch",
        "Uses a Gemini model with a toolset for recording functions",
      ],
    },
    url: "http://fb-v2-lemon.vercel.app/",
    technologies: {
      main: ["OpenAI", "Agents", "Gradio", "Python"],
      others: ["Gemini"],
    },
  },
  {
    title: "Realtor",
    image: projectImages.Realtor, // Add the relevant image to your assets
    description: {
      summary:
        "Realtor is Real Estate Application using the Bayut API where you can find different renting properties in Dubai. Built with Next.js, TypeScript, Chakra UI and Bayut API.",
      features: [
        "Beautiful, modern UI with Tailwind, shadcn/ui, and Lucide icons",
        "All-in-one club management: events, announcements, roster, alumni, tournaments, and more",
        "Admin dashboard for easy content and user management",
        "Open source, MIT licensed – ready for your club or team",
        "Easy deploy to Vercel (or your own server)",
        "Role-based access with NextAuth.js (admin/member/public)",
        "Trusted by the Melbourne University Ultimate community",
      ],
    },
    url: "https://realtor-ten-iota.vercel.app/",
    technologies: {
      main: [
        "Next.js 15",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "MongoDB",
      ],
      others: ["Lucide React", "Jest", "ESLint", "Prettier", "Husky", "Vercel"],
    },
  },
  {
    title: "Weatheria",
    image: projectImages.Weatheria,
    description: {
      summary:
        "Weatheria a weather application that keep track of the weather around the world. Built using Next.js, TypeScript, Redux Toolkit, TailwindCSS, Chakra UI and the openweather api.",
      features: [
        "JWT authentication system",
        "Dynamic content recommendation engine",
        "Advanced search with actor/film filters",
        "Responsive cross-device UI",
      ],
    },
    url: "https://weatheria-taupe.vercel.app/",
    technologies: {
      main: ["MERN", "Zustand", "AWS"],
      others: [],
    },
  },
  {
    title: "Crypto Incorporated",
    image: projectImages.CryptoInc,
    description: {
      summary:
        "A Crypto Application track of all cryptocurrency markets, news and updates about crypto and many more. Built with ReactJS, Ant Design, Redux Toolkit Query and Chart.js.",
      features: [
        "Real-time code editing with multiplayer support",
        "Secure payment gateway integration",
        "Code snippet sharing system",
        "VS Code-like interface customization",
      ],
    },
    url: "https://crypto-incorporated-web.vercel.app/",
    technologies: {
      main: ["Next.js", "Convex", "Webhooks", "Clerk"],
      others: ["Lemon Squeezy", "SaaS"],
    },
  },
  {
    title: "Rest Countries API",
    image: projectImages.Countries,
    description: {
      summary:
        "REST Countries API with color theme switcher. Built with ReactJS and TailwindCSS",
      features: [
        "Real-time video/audio with screen recording",
        "Live code collaboration with OT algorithms",
        "Preloaded coding challenges library",
        "Candidate performance analytics dashboard",
      ],
    },
    url: "https://countries-api-black-psi.vercel.app/",
    technologies: {
      main: ["Next.js", "Stream", "Convex", "Shadcn/ui"],
      others: ["WebRockets API", "Clerk"],
    },
  },
  {
    title: "Cocktails app",
    image: projectImages.Cocktails, // make sure you add this asset to your `projectImages`
    description: {
      summary:
        "Random cocktails application in React JS fetching data from external source. Built with material design, Axios, Context API.",
      features: [
        "Accurate extraction for both Reading and Writing FIB questions",
        "SPA navigation support with per-question caching",
        "Modern floating UI for instant copy, preview, and export",
        "Dual output: Tampermonkey userscript & Chrome extension",
      ],
    },
    url: "https://cocktails-omega.vercel.app/", // replace with your actual repo URL
    technologies: {
      main: ["JavaScript", "Userscript", "Chrome Extension", "Monorepo"],
      others: ["TypeScript", "ESBuild", "npm"],
    },
  },
  {
    title: "Advice generator App",
    image: projectImages.AdviceGenerator,
    description: {
      summary:
        "Advice Generator App allows the user to see random advice. Built with HTML, CSS, SASS, JavaScript and Advice Slip API.",
      features: [
        "MDX components support",
        "Dynamic Open Graph generation",
        "Syntax highlighting with Prism",
        "Automated content pagination",
      ],
    },
    url: "https://github.com/Star111222333/advice-generator-app",
    technologies: {
      main: ["Next.js", "Shadcn/ui", "Velite", "SEO"],
      others: ["Tailwind CSS", "Vercel"],
    },
  },
  {
    title: "Edie homepage",
    image: projectImages.EdieHomepage,
    description: {
      summary: "Landing page made in React JS and Material UI design",
      features: [
        "Real-time post creation/deletion",
        "Interactive comment threads",
        "Cloudinary image management",
        "Push notification system",
      ],
    },
    url: "https://edie-landing-page.vercel.app/",
    technologies: {
      main: ["MERN", "React Query", "Cloudinary", "JWT"],
      others: ["DaisyUI"],
    },
  },
];
