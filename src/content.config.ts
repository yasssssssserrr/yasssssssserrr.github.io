import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(["Health data", "Medical imaging"]),
    tags: z.array(z.string()).min(1),
    /** Repository name from src/data/projects.ts: adds demo and code buttons */
    project: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { posts };
