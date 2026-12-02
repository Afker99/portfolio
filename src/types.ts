export interface Project {
  id: string;
  created_at: string;
  name: string;
  shortDesc: string;
  description: string;
  features: string;
  thumbnail: string;
  featuredImage: string;
  stack: string;
  liveSite: string;
  githubRepo: string;
  priority: string;
}

export interface Certificate {
  id: string;
  created_at: string;
  name: string;
  platform: string;
  certificateLink: string;
}

export interface Tech {
  tech: string;
  textColor: string;
  bgColor: string;
}