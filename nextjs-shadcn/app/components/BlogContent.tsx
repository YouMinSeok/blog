"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Folder,
  FileText,
  Book,
  Globe,
  Briefcase,
  ChevronRight,
  ChevronDown,
  X,
  Code,
  Heart,
  Star,
  Zap,
  Coffee,
  Github,
} from "lucide-react";
import type { Post, Category } from "@/lib/types";
import { PROFILE, CATEGORY_ICONS } from "@/lib/config";
import CodeBlock, { InlineCode } from "./CodeBlock";

interface BlogContentProps {
  initialCategories: Category[];
}

// 아이콘 매핑 - config.ts에서 설정한 아이콘명과 매칭
const iconComponents: Record<string, React.ReactNode> = {
  folder: <Folder className="w-4 h-4" />,
  "file-text": <FileText className="w-4 h-4" />,
  book: <Book className="w-4 h-4" />,
  globe: <Globe className="w-4 h-4" />,
  briefcase: <Briefcase className="w-4 h-4" />,
  code: <Code className="w-4 h-4" />,
  heart: <Heart className="w-4 h-4" />,
  star: <Star className="w-4 h-4" />,
  zap: <Zap className="w-4 h-4" />,
  coffee: <Coffee className="w-4 h-4" />,
};

// 카테고리 아이콘 가져오기
function getCategoryIcon(categoryName: string): React.ReactNode {
  const iconName = CATEGORY_ICONS[categoryName] || "folder";
  return iconComponents[iconName] || <Folder className="w-4 h-4" />;
}

export default function BlogContent({ initialCategories }: BlogContentProps) {
  const [categories] = useState<Category[]>(initialCategories);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [categoryPosts, setCategoryPosts] = useState<Record<string, Post[]>>({});
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [loadingPost, setLoadingPost] = useState(false);

  // 카테고리 확장/축소 토글
  const toggleCategory = async (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);

    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);

      // 해당 카테고리의 포스트가 아직 로드되지 않았다면 로드
      if (!categoryPosts[categoryId]) {
        try {
          const res = await fetch(`/api/posts/${encodeURIComponent(categoryId)}`);
          const posts = await res.json();
          setCategoryPosts(prev => ({ ...prev, [categoryId]: posts }));
        } catch (error) {
          console.error("Failed to load posts:", error);
        }
      }
    }

    setExpandedCategories(newExpanded);
  };

  // 포스트 선택
  const selectPost = async (category: string, slug: string) => {
    setLoadingPost(true);
    try {
      const res = await fetch(`/api/posts/${encodeURIComponent(category)}/${encodeURIComponent(slug)}`);
      const post = await res.json();
      setSelectedPost(post);
    } catch (error) {
      console.error("Failed to load post:", error);
    } finally {
      setLoadingPost(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-56px)]">
      {/* 왼쪽 사이드바 - 카테고리 & 파일 트리 */}
      <aside className="w-72 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-y-auto flex flex-col">
        <div className="p-4 flex-1">
          <h2 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-4">
            카테고리
          </h2>

          <div className="space-y-1">
            {categories.map((category) => (
              <div key={category.id}>
                {/* 카테고리 헤더 */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  <span className="text-zinc-400">
                    {expandedCategories.has(category.id) ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </span>
                  <span className="text-zinc-500">
                    {getCategoryIcon(category.name)}
                  </span>
                  <span className="font-medium text-sm flex-1">{category.name}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                    {category.postCount || 0}
                  </span>
                </button>

                {/* 카테고리 내 파일 목록 */}
                {expandedCategories.has(category.id) && (
                  <div className="ml-6 mt-1 space-y-0.5">
                    {categoryPosts[category.id]?.length === 0 && (
                      <p className="text-xs text-zinc-400 px-3 py-2">
                        파일이 없습니다
                      </p>
                    )}
                    {categoryPosts[category.id]?.map((post) => (
                      <button
                        key={post.slug}
                        onClick={() => selectPost(category.id, post.slug)}
                        className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-left transition-all text-sm ${
                          selectedPost?.slug === post.slug && selectedPost?.category === category.id
                            ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                            : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{post.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {categories.length === 0 && (
            <div className="text-center py-8 text-zinc-400">
              <Folder className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">카테고리가 없습니다</p>
              <p className="text-xs mt-1">content 폴더에 카테고리 폴더를 추가하세요</p>
            </div>
          )}
        </div>

        {/* 프로필 섹션 - config.ts에서 설정 */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center overflow-hidden">
              {PROFILE.avatar ? (
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
              ) : null}
              <span className={`text-zinc-500 dark:text-zinc-400 text-sm font-medium ${PROFILE.avatar ? 'hidden' : ''}`}>
                {PROFILE.name.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm truncate">
                {PROFILE.name}
              </p>
              <p className="text-xs text-zinc-500 truncate">{PROFILE.description}</p>
            </div>
            {PROFILE.social.github && (
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-400" />
              </a>
            )}
          </div>
        </div>
      </aside>

      {/* 중앙 컨텐츠 - 마크다운 렌더링 */}
      <main className="flex-1 overflow-y-auto bg-zinc-50 dark:bg-zinc-950">
        {loadingPost ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-zinc-400">로딩 중...</div>
          </div>
        ) : selectedPost ? (
          <div className="max-w-4xl mx-auto p-8">
            {/* 포스트 헤더 */}
            <div className="mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                      {selectedPost.category}
                    </span>
                    {selectedPost.date && (
                      <span className="text-xs text-zinc-400">{selectedPost.date}</span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                    {selectedPost.title}
                  </h1>
                  {selectedPost.description && (
                    <p className="text-zinc-500 dark:text-zinc-400 mt-2">
                      {selectedPost.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>

              {selectedPost.tags && selectedPost.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* 마크다운 컨텐츠 - 코드 하이라이팅 적용 */}
            <article className="prose prose-zinc dark:prose-invert max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }) {
                    const isInline = !className;
                    if (isInline) {
                      return <InlineCode>{children}</InlineCode>;
                    }
                    return (
                      <CodeBlock className={className}>
                        {children}
                      </CodeBlock>
                    );
                  },
                  pre({ children }) {
                    return <>{children}</>;
                  },
                }}
              >
                {selectedPost.content}
              </ReactMarkdown>
            </article>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-zinc-400">
            <FileText className="w-16 h-16 mb-4 opacity-30" />
            <p className="text-lg">글을 선택하세요</p>
            <p className="text-sm mt-1">왼쪽 카테고리에서 파일을 클릭하면 여기에 내용이 표시됩니다</p>
          </div>
        )}
      </main>
    </div>
  );
}
