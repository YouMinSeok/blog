export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  tags: string[];
  thumbnail: string;
  content: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  postCount: number;
}
