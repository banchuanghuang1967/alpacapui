// Everything about the magazine that you may want to change is in this file.
export const SITE = {
  "name": "ALPACAPUI",
  "tagline": "Culture, design and everyday life",
  "description": "An online magazine about culture, design, food and the people who make a city worth living in.",
  "url": "https://example.com",
  "about": "We are an independent online magazine. We publish features, interviews and reviews about the way people live and the things they make.",
  "lang": "en-SG",
  "locale": "en_SG",
  "timeZone": "Asia/Singapore",
  "postsPerPage": 9,
  "rssItems": 20
};

export const NAV = [
  {
    "name": "Style Edit",
    "href": "/category/style-edit/"
  },
  {
    "name": "Pink Edit",
    "href": "/category/pink-edit/"
  },
  {
    "name": "Travel and Discover",
    "href": "/category/travel-and-discover/"
  },
  {
    "name": "Dear Diary",
    "href": "/category/dear-diary/"
  },
  {
    "name": "Issues",
    "href": "/issues/"
  },
  {
    "name": "About",
    "href": "/about/"
  },
  {
    "name": "Search",
    "href": "/search/"
  }
];

export const SOCIAL: { name: string; url: string }[] = [];

// The short name on the left goes in each post: category: style-edit
export const CATEGORIES: Record<string, { name: string; description: string }> = {
  "style-edit": {
    "name": "Style Edit",
    "description": "Posts about Style Edit."
  },
  "pink-edit": {
    "name": "Pink Edit",
    "description": "Coping beautifully with alpacapui: a personal style journal and practical glamour for mature women and Pink Warriors."
  },
  "travel-and-discover": {
    "name": "Travel and Discover",
    "description": "Posts about Travel and Discover."
  },
  "dear-diary": {
    "name": "Dear Diary",
    "description": "Posts about Dear Diary."
  },
  "music-and-creativity": {
    "name": "Music and Creativity",
    "description": "Posts about Music and Creativity."
  },
  "governance-and-satire": {
    "name": "Governance and Satire",
    "description": "Posts about Governance and Satire."
  }
};

// The first writer is used when a post does not name one
export const WRITERS: Record<string, { name: string; type: 'Person' | 'Organization'; bio: string }> = {
  "alpacapui": {
    "name": "ALPACAPUI",
    "type": "Organization",
    "bio": "Culture, design and everyday life"
  }
};
