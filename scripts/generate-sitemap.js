import fs from "fs/promises";
import path from "path";

// Load blog posts and case studies
async function loadData() {
  try {
    const blogs = JSON.parse(await fs.readFile("src/data/blogs.json", "utf-8"));
    const caseStudies = JSON.parse(
      await fs.readFile("src/data/case-studies.json", "utf-8")
    );
    return { blogs, caseStudies };
  } catch (error) {
    console.error("Error loading data:", error);
    return { blogs: { posts: [] }, caseStudies: { studies: [] } };
  }
}

async function generateSitemap() {
  console.log("Generating sitemap...");

  const { blogs, caseStudies } = await loadData();

  // Base routes with their priorities and change frequencies
  const routes = [
    { url: "/", priority: "1.0", changefreq: "weekly" },
    { url: "/products", priority: "0.9", changefreq: "weekly" },
    { url: "/reviews", priority: "0.8", changefreq: "daily" },
    { url: "/demo", priority: "0.7", changefreq: "monthly" },
    { url: "/blog", priority: "0.8", changefreq: "daily" },
    { url: "/case-studies", priority: "0.8", changefreq: "weekly" },
    { url: "/privacy", priority: "0.5", changefreq: "monthly" },
    { url: "/terms", priority: "0.5", changefreq: "monthly" },
    { url: "/security", priority: "0.5", changefreq: "monthly" },
  ];

  // Add blog posts
  blogs.posts.forEach((post) => {
    routes.push({
      url: `/blog/${post.slug}`,
      priority: "0.7",
      changefreq: "monthly",
    });
  });

  // Add case studies
  caseStudies.studies.forEach((study) => {
    routes.push({
      url: `/case-studies/${study.slug}`,
      priority: "0.7",
      changefreq: "monthly",
    });
  });

  const baseUrl = "https://easyhyre.com";
  const today = new Date().toISOString().split("T")[0];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map(
      (route) => `
  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join("")}
</urlset>`;

  await fs.writeFile("dist/sitemap.xml", sitemap);
  console.log("Sitemap generated successfully!");
}

generateSitemap().catch(console.error);
