import matter from 'gray-matter';

// On récupère tous les fichiers .md dans src/content
const modules = import.meta.glob('/src/content/**/*.md', { eager: true, query: '?raw', import: 'default' });

export const getMarkdownFiles = (folderName: string) => {
  return Object.entries(modules)
    .filter(([path]) => path.includes(`/src/content/${folderName}/`))
    .map(([path, content]) => {
      const { data, content: body } = matter(content as string);
      return {
        frontMatter: data,
        content: body,
        slug: path.split('/').pop()?.replace('.md', '')
      };
    });
};