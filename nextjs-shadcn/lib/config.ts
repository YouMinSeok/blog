// ============================================
//  사이트 설정 파일
// 이 파일에서 블로그의 모든 설정을 수정할 수 있습니다
// ============================================

// --------------------------------------------
//  프로필 정보
// --------------------------------------------
export const PROFILE = {
  name: "홍길동",                          // 이름
  description: "프론트엔드 개발자",         // 짧은 소개
  avatar: "/avatar.png",                   // 프로필 이미지 경로 (public 폴더 기준)

  // 소셜 링크 (필요없는 항목은 빈 문자열로 두세요)
  social: {
    github: "https://github.com/username",
    linkedin: "",
    twitter: "",
    email: "email@example.com",
    blog: "",
  }
};

// --------------------------------------------
//  헤더 설정
// --------------------------------------------
export const HEADER = {
  title: "My Blog",                        // 블로그 제목
  subtitle: "개발 블로그",                  // 부제목 (빈 문자열로 두면 숨김)
  showLogo: true,                          // 로고 표시 여부
  logoPath: "/logo.svg",                   // 로고 이미지 경로
};

// --------------------------------------------
//  카테고리 아이콘 설정
// 사용 가능한 아이콘: folder, file-text, book, globe, briefcase, code, heart, star, zap, coffee
// --------------------------------------------
export const CATEGORY_ICONS: Record<string, string> = {
  "프로젝트": "folder",
  "공부": "book",
  "웹": "globe",
  "경험": "briefcase",
  "posts": "file-text",
  "코딩": "code",
  "일상": "coffee",
  // 여기에 새 카테고리 아이콘을 추가하세요
  // "카테고리명": "아이콘명",
};

// --------------------------------------------
//  테마 설정
// --------------------------------------------
export const THEME = {
  defaultTheme: "light" as "light" | "dark",  // 기본 테마
  showToggle: true,                            // 토글 버튼 표시 여부
};

// --------------------------------------------
//  마크다운 설정
// --------------------------------------------
export const MARKDOWN = {
  syntaxHighlighting: true,                    // 코드 하이라이팅 활성화
  codeTheme: "oneDark" as "oneDark" | "github" | "dracula" | "vs",  // 코드 테마
};
