import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Let .md / .mdx files act as pages and be imported as modules.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({
  options: {
    // Plugins are passed as string names (not imported functions) so they
    // remain serializable for Turbopack — see node_modules/next/dist/docs
    // /01-app/02-guides/mdx.md ("remark and rehype Plugins").
    remarkPlugins: [
      "remark-frontmatter", // recognise + strip YAML frontmatter from output
      "remark-gfm", // tables, strikethrough, autolinks, task lists
    ],
  },
});

export default withMDX(nextConfig);
