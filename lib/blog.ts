export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  readTime: string;
  paragraphs: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "building-useful-websites-for-myanmar",
    title: "Building useful websites for Myanmar businesses",
    category: "Web",
    date: "2026-12-17",
    excerpt: "A practical starting point for businesses that want a clear, fast and trustworthy online presence.",
    readTime: "3 min read",
    paragraphs: [
      "A business website should answer three questions quickly: what do you offer, who do you serve, and how can a customer reach you?",
      "Start with the essentials: a clear service description, real contact details, mobile-friendly layout, fast loading pages and useful information in the language your customers understand.",
      "Add more features only when they solve a real customer problem. A simple, reliable website is more useful than a complicated site that is difficult to maintain."
    ]
  },
  {
    slug: "why-mobile-first-matters",
    title: "Why mobile-first design matters",
    category: "Product",
    date: "2026-12-17",
    excerpt: "Designing for the screen most customers already use.",
    readTime: "2 min read",
    paragraphs: [
      "For many customers, a phone is the primary way they discover businesses, compare services and make contact.",
      "Mobile-first design means starting with readable type, simple navigation, clear actions and forms that are easy to complete with a thumb.",
      "Test on a real phone and a slower connection. The experience should remain understandable even when the screen is small."
    ]
  },
  {
    slug: "from-repair-bench-to-first-deploy",
    title: "From repair bench to first deploy",
    category: "Learning",
    date: "2026-12-17",
    excerpt: "Turning hands-on troubleshooting habits into a practical software-building workflow.",
    readTime: "3 min read",
    paragraphs: [
      "Repair work teaches a useful habit: inspect the problem before replacing parts. Software projects benefit from the same discipline.",
      "Read the existing code, identify the smallest change that solves the problem, and test the result before moving to the next task.",
      "A dependable release is built through repeatable steps: inspect, plan, implement, validate and report."
    ]
  }
];
