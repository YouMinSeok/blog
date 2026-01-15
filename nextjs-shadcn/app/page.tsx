import { getCategories } from "@/lib/posts";
import BlogContent from "./components/BlogContent";

export default function Home() {
  const categories = getCategories();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <BlogContent initialCategories={categories} />
    </div>
  );
}
