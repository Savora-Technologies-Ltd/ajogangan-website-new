import { defineCliConfig } from "sanity/cli";
import blog from "../src/content/blog.json";

export default defineCliConfig({ api: { projectId: blog.projectId || "not-set-yet", dataset: blog.dataset } });
