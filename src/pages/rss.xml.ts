import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "../data/posts";

export async function GET(context: APIContext) {
  return rss({
    title: "Yasser Ibourk",
    description: "Articles on health data standards and medical imaging",
    site: context.site!,
    items: (await getPosts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/posts/${id}/`,
    })),
  });
}
