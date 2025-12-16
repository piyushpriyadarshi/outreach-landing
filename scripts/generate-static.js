import puppeteer from "puppeteer";
import fs from "fs/promises";
import path from "path";

// Load blog posts and case studies
const blogs = JSON.parse(await fs.readFile("src/data/blogs.json", "utf-8"));
const caseStudies = JSON.parse(
  await fs.readFile("src/data/case-studies.json", "utf-8")
);

// Generate routes including dynamic content
const routes = [
  "/",
  "/products",
  // "/reviews",
  // "/demo",
  // "/privacy",
  // "/terms",
  // "/security",
  // "/blog",
  // ...blogs.posts.map((post) => `/blog/${post.slug}`),
  // "/case-studies",
  // ...caseStudies.studies.map((study) => `/case-studies/${study.slug}`),
];

async function generateStaticPages() {
  console.log("Starting static page generation...");

  const browser = await puppeteer.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();

  // Start the Vite preview server
  const previewProcess = await import("child_process").then(({ spawn }) =>
    spawn("npm", ["run", "preview"])
  );

  // Wait for server to start
  await new Promise((resolve) => setTimeout(resolve, 3000));

  try {
    for (const route of routes) {
      console.log(`Generating static page for ${route}`);

      // Navigate to the route
      await page.goto(`http://localhost:4173${route}`, {
        waitUntil: "networkidle0", // Wait for all network requests to finish
      });

      // Wait for a specific selector that indicates the page is fully loaded
      // For example, wait for a unique element on each page
      await page.waitForSelector("[data-page-loaded]", { timeout: 5000 });

      // Get the rendered HTML
      const html = await page.content();

      // Create the directory structure
      const dirPath = path.join("dist", route === "/" ? "" : route);
      await fs.mkdir(dirPath, { recursive: true });

      // Write the HTML file
      const filePath = path.join(dirPath, "index.html");
      await fs.writeFile(filePath, html);

      console.log(`Generated ${filePath}`);
    }
  } catch (error) {
    console.error("Error generating static pages:", error);
  } finally {
    // Clean up
    await browser.close();
    previewProcess.kill();
    process.exit(0);
  }

  console.log("Static page generation complete!");
}

generateStaticPages();
