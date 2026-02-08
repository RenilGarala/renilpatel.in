export type Project = {
  title: string;
  src: string;
  href: string;
  description: string;
};

export const projects: Project[] = [
  {
    title: "IntelliLab",
    src: "/images/intellilab.png",
    href: "https://www.intellilab.in/",
    description: "Competitive coding platform for mastering interview problems.",
  },
  {
    title: "DevSkills",
    src: "/images/devskills.png",
    href: "https://dev-skills-cyan.vercel.app",
    description: "Platform to build courses and let students learn.",
  },
  {
    title: "Business Chatbot",
    src: "/images/chatbot.png",
    href: "https://arroact-chat-bot.vercel.app",
    description:
      "Smart chatbot delivering fast, reliable customer assistance.",
  },
  {
    title: "Mark Down Previewer",
    src: "/images/markdown.png",
    href: "https://mark-down-previewer-red.vercel.app",
    description: "Live markdown editor with real-time preview",
  },
  {
    title: "Book Library",
    src: "/images/booklibrary.png",
    href: "book-library-jade.vercel.app",
    description: "Book Library app using FreeAPI with added features",
  },
  {
    title: "Kanban",
    src: "/images/kanban.png",
    href: "https://renilgarala.github.io/KanBan/",
    description: "A Kanban task management app with drag-and-drop workflow",
  },
  {
    title: "Typing Master",
    src: "/images/typingmaster.png",
    href: "renilgarala.github.io/Typing-Master/",
    description: "A typing game to improve your typing speed and accuracy",
  },
];
