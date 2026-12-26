import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { sitemapPaths, sitemapXml } from "../lib/sitemap";

const KINDS = [["puzzles", "logic-grid", "puzzle"], ["packets", "math", "packet"], ["mazes", "maze", "maze"], ["sudokus", "sudoku", "sudoku"], ["wordsearches", "word-search", "word-search"], ["kenkens", "number-cages", "number-cages"]] as const;
export const GET: APIRoute = async ({ site }) => {
  const pages: string[] = [];
  for (const [collection, shelf, one] of KINDS) for (const p of await getCollection(collection)) pages.push(`/${shelf}/grade/${p.data.difficulty}`, `/${one}/${p.data.id}`);
  return new Response(sitemapXml(site!.href, sitemapPaths(pages.sort())), { headers: { "content-type": "application/xml" } });
};
