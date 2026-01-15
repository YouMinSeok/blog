import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Post, Category } from "./types";
import { CATEGORY_ICONS } from "./config";

const contentDirectory = path.join(process.cwd(), "content");

export type { Post, Category };

// 카테고리 폴더 목록 가져오기
export function getCategories(): Category[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const items = fs.readdirSync(contentDirectory, { withFileTypes: true });
  const categories: Category[] = [];

  for (const item of items) {
    if (item.isDirectory()) {
      const folderPath = path.join(contentDirectory, item.name);
      const files = fs.readdirSync(folderPath).filter(f => f.endsWith(".md"));

      categories.push({
        id: item.name,
        name: item.name,
        icon: CATEGORY_ICONS[item.name] || "folder",
        postCount: files.length,
      });
    }
  }

  return categories;
}

// 특정 카테고리의 포스트 목록 가져오기
export function getPostsByCategory(category: string): Post[] {
  const categoryPath = path.join(contentDirectory, category);

  if (!fs.existsSync(categoryPath)) {
    return [];
  }

  const fileNames = fs.readdirSync(categoryPath);
  const posts = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(categoryPath, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        description: data.description || "",
        category: category,
        date: data.date || "",
        tags: data.tags || [],
        thumbnail: data.thumbnail || "",
        content,
      };
    });

  return posts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

// 특정 포스트 가져오기
export function getPost(category: string, slug: string): Post | null {
  const fullPath = path.join(contentDirectory, category, `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || slug,
    description: data.description || "",
    category: category,
    date: data.date || "",
    tags: data.tags || [],
    thumbnail: data.thumbnail || "",
    content,
  };
}

// 모든 포스트 가져오기
export function getAllPosts(): Post[] {
  const categories = getCategories();
  const allPosts: Post[] = [];

  for (const category of categories) {
    const posts = getPostsByCategory(category.id);
    allPosts.push(...posts);
  }

  return allPosts.sort((a, b) => (a.date > b.date ? -1 : 1));
}
