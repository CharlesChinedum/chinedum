import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../data";
import { getPublishedPosts } from "../lib/posts";

export async function GET({ site }: APIContext) {
  if (!site) throw new Error("`site` must be set in astro.config.mjs");
  const posts = await getPublishedPosts();

  return rss({
    title: `${SITE.name}'s blog`,
    description: SITE.description,
    site,
    items: posts.map(({ data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/${data.slug}/`,
    })),
  });
}
