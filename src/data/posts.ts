import { getCollection } from "astro:content";

/** All posts, newest first; posts from the same day are ordered by file name, Z to A. */
export async function getPosts() {
  const posts = await getCollection("posts");
  return posts.toSorted(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.id.localeCompare(a.id),
  );
}

export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
