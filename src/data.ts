export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  date: string;
}

export interface Post {
  title: string;
  description: string;
  tags: string[];
  image: string;
  date: string;
}

export const projects: Project[] = [
  {
    title: 'Project Alpha',
    description: 'This is the first project. It involves web design and development.',
    tags: ['design', 'web'],
    image: 'https://via.placeholder.com/600x400',
    date: '2023-01-15',
  },
  {
    title: 'Project Beta',
    description: 'This is the second project. It involves mobile app design and development.',
    tags: ['mobile', 'app'],
    image: 'https://via.placeholder.com/600x400',
    date: '2023-03-20',
  },
];

export const posts: Post[] = [
  {
    title: 'Design Trends 2023',
    description: 'This post discusses the latest design trends for 2023.',
    tags: ['design', 'trends'],
    image: 'https://via.placeholder.com/400x250',
    date: '2023-05-15',
  },
  {
    title: 'UX Best Practices',
    description: 'This post discusses the best practices for UX design.',
    tags: ['ux', 'design'],
    image: 'https://via.placeholder.com/400x250',
    date: '2023-06-20',
  },
];