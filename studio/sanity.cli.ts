import { defineCliConfig } from "sanity/cli";
import blog from "../src/content/blog.json";

export default defineCliConfig({ api: { projectId: blog.projectId || "not-set-yet", dataset: blog.dataset }, deployment: { appId: "c9btic9i48s665vhem7pf9km" }, studioHost: "ajogangan" });
