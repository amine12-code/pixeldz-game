export type Game = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  cover: string;
  version: string;
  size: string;
  android: string;
  downloads: number;
  apkUrl: string;
  accent: string;
  featured?: boolean;
};
