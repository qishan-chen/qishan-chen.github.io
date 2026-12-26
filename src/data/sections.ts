// A section and its navigation link become visible together.
export const optionalSections = [
  {
    id: "publications",
    title: "Publications",
    visible: false,
    description: "No publications yet. I’m currently working on research projects.",
  },
  {
    id: "talks",
    title: "Talks",
    visible: false,
    description: "I’ll share selected lecture notes, slides, and recordings from seminars and course presentations here.",
  },
].filter((section) => section.visible);
