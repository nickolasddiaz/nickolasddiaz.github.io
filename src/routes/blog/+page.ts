export interface PostMetadata {
  title: string;
  date: string;
  description: string;
  tags: string[];
}

export async function load() {
  const paths = import.meta.glob('/src/routes/blog/*/+page.svx', {
    eager: true
  });

  const posts = Object.entries(paths)
    .map(([path, file]) => {
      const slug = path.split('/').at(-2)!;
      const metadata = (file as { metadata: PostMetadata }).metadata;

      return {
        slug,
        ...metadata
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return { posts };
}
