import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import blog from "../src/content/blog.json";
import { post } from "./post";

export default defineConfig({
  title: "AjoGangan blog",
  projectId: blog.projectId || "not-set-yet",
  dataset: blog.dataset,
  plugins: [structureTool({ title: "Posts" })],
  schema: { types: [post] },
});
