import * as React from "react";

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  cover: string;
  tags: string[];
};

const DATA: { featured: BlogPost; posts: BlogPost[] } = {
  featured: {
    id: "design-tokens-paper",
    title: "Design Tokens + React Native Paper: A Practical Starter",
    excerpt:
      "How to align MD3 with your own spacing, radii, and typography tokens for fast, consistent UI.",
    content:
      "Full article body for featured post. Replace with real content later.",
    author: "Aiman O.",
    date: "2025-11-01",
    cover:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600&auto=format&fit=crop",
    tags: ["react-native", "design-system", "paper"],
  },
  posts: [
    {
      id: "paper-modals",
      title: "Building Clean Modals and Sheets with Paper",
      excerpt:
        "Animating bottom sheets, handling safe areas, and keeping shadows crisp without layout hacks.",
      content: "Body content for post.",
      author: "Aiman O.",
      date: "2025-11-02",
      cover:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
      tags: ["ui", "motion", "paper"],
    },
    {
      id: "typography-tokens",
      title: "Typography Tokens That Scale",
      excerpt:
        "Map your font sizes and weights to MD3 roles without losing brand personality.",
      content: "Body content for post.",
      author: "Aiman O.",
      date: "2025-11-03",
      cover:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
      tags: ["typography", "tokens"],
    },
    {
      id: "sidebar-layout-expo-router",
      title: "Sidebar Layouts with Expo Router",
      excerpt:
        "Replace tabs with a responsive sidebar, active states, and keyboard-friendly navigation.",
      content: "Body content for post.",
      author: "Aiman O.",
      date: "2025-11-04",
      cover:
        "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1600&auto=format&fit=crop",
      tags: ["expo-router", "web", "navigation"],
    },
  ],
};

export function useBlog() {
  const value = React.useMemo(() => {
    const featured = DATA.featured;
    const posts = DATA.posts;
    const all = [featured, ...posts];
    const getById = (id: string) => all.find((p) => p.id === id) ?? null;
    const listByTag = (tag: string) =>
      all.filter((p) => p.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase()));
    const search = (q: string) => {
      const s = q.toLowerCase();
      return all.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.excerpt.toLowerCase().includes(s) ||
          p.tags.join(" ").toLowerCase().includes(s) ||
          p.author.toLowerCase().includes(s)
      );
    };
    return { featured, posts, all, getById, listByTag, search };
  }, []);

  return value;
}
