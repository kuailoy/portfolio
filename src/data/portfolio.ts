// Projects only; moves to content/projects/*.mdx in step 3. Site info lives in data/site.ts.
export const projects = [
  {
    id: 1,
    title: '🌤️ City Weather Dashboard',
    description: `(In Progress) A frontend demo that integrates city search and weather data from public APIs.`,
    techs: ['React', 'TypeScript', 'tailwindcss', 'REST API', 'Vite', 'shadcn/ui'],
    links: {
      github: 'https://github.com/kuailoy/city-weather',
      // demo: 'https://example.com/project-one',
    },
    imgSrc: '/project-weather.jpg',
    bgColor: 'bg-orange-100',
  },
  {
    id: 2,
    title: '🛍️ Flutter E-commerce App',
    description: `A mobile shopping app with product browsing, cart management, and checkout flow.`,
    techs: ['Flutter', 'Dart', 'Provider'],
    links: {
      github: 'https://github.com/TetRex/Temmu',
      // demo: 'https://example.com/flutter-app',
    },
    imgSrc: '/project-ecommerce.jpg',
    bgColor: 'bg-purple-100',
  },
  {
    id: 3,
    title: '📸 Image Gallery',
    description: `Made with exif-photo-blog. A responsive image gallery with list / grid view, and lazy loading capabilities.`,
    techs: ['Next.js', 'Vercel Postgres + Vercel Blob'],
    links: {
      github: 'https://github.com/kuailoy/image-gallary',
      demo: 'https://photos.handing.me/',
    },
    imgSrc: '/project-imagegallery.jpg',
    bgColor: 'bg-red-100',
  },
  {
    id: 4,
    title: '💼 Developer Portfolio',
    description: `A personal portfolio website showcasing projects and skills with modern design.`,
    techs: ['Next.js', 'TypeScript', 'tailwindcss', 'React'],
    links: {
      github: 'https://github.com/kuailoy/portfolio',
      demo: 'https://www.handing.me',
    },
    imgSrc: '/project-portfolio.jpg',
    bgColor: 'bg-blue-100',
  },
]
