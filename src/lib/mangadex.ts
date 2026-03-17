export const MANGADEX_API_URL = 'https://api.mangadex.org';

export interface Manga {
  id: string;
  title: string;
  description: string;
  coverArt: string;
}

export interface Chapter {
  id: string;
  volume: string;
  chapter: string;
  title: string;
  publishAt: string;
}

export const getMangaList = async (query: string): Promise<Manga[]> => {
  const response = await fetch(`${MANGADEX_API_URL}/manga?title=${query}&limit=10&includes[]=cover_art`);
  const data = await response.json();

  return data.data.map((manga: any) => ({
    id: manga.id,
    title: Object.values(manga.attributes.title)[0],
    description: Object.values(manga.attributes.description)[0] || '',
    coverArt: manga.relationships.find((rel: any) => rel.type === 'cover_art')?.attributes?.fileName
      ? `https://uploads.mangadex.org/covers/${manga.id}/${manga.relationships.find((rel: any) => rel.type === 'cover_art').attributes.fileName}`
      : '',
  }));
};

export const getChapterList = async (mangaId: string): Promise<Chapter[]> => {
  const response = await fetch(`${MANGADEX_API_URL}/manga/${mangaId}/feed?translatedLanguage[]=es&order[chapter]=desc&limit=100`);
  const data = await response.json();

  return data.data.map((chapter: any) => ({
    id: chapter.id,
    volume: chapter.attributes.volume,
    chapter: chapter.attributes.chapter,
    title: chapter.attributes.title,
    publishAt: chapter.attributes.publishAt,
  }));
};

export const getChapterImages = async (chapterId: string): Promise<string[]> => {
  const response = await fetch(`${MANGADEX_API_URL}/at-home/server/${chapterId}`);
  const data = await response.json();

  const baseUrl = data.baseUrl;
  const hash = data.chapter.hash;

  return data.chapter.data.map((filename: string) => `${baseUrl}/data/${hash}/${filename}`);
};
