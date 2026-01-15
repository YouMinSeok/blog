"use client";

import { Sun, Moon, Github, Mail, Linkedin, Twitter } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { HEADER, PROFILE, THEME } from "@/lib/config";

export default function Header() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm">
      <div className="flex items-center justify-between h-14 px-4 md:px-6">
        {/* 로고 & 제목 */}
        <div className="flex items-center gap-3">
          {HEADER.showLogo && (
            <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center">
              <span className="text-white dark:text-zinc-900 font-bold text-sm">B</span>
            </div>
          )}
          <div>
            <h1 className="font-bold text-zinc-900 dark:text-zinc-100">
              {HEADER.title}
            </h1>
            {HEADER.subtitle && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:block">
                {HEADER.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* 오른쪽 액션 */}
        <div className="flex items-center gap-2">
          {/* 소셜 링크들 */}
          {PROFILE.social.github && (
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
            </a>
          )}
          {PROFILE.social.email && (
            <a
              href={`mailto:${PROFILE.social.email}`}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
            </a>
          )}
          {PROFILE.social.linkedin && (
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
            </a>
          )}
          {PROFILE.social.twitter && (
            <a
              href={PROFILE.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
            </a>
          )}

          {/* 구분선 */}
          <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-700 mx-1" />

          {/* 다크모드 토글 */}
          {THEME.showToggle && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label={theme === "light" ? "다크 모드로 전환" : "라이트 모드로 전환"}
            >
              {mounted ? (
                theme === "light" ? (
                  <Moon className="w-5 h-5 text-zinc-600" />
                ) : (
                  <Sun className="w-5 h-5 text-zinc-400" />
                )
              ) : (
                <div className="w-5 h-5" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
