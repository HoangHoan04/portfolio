export interface Profile {
  username: string;
  fullName: string;
  avatar: string;
  jobTitle: string;
  bio: string;
  github: string;
  email: string;
  linkedin: string;
  instagram: string;
}

export interface Highlight {
  id: string;
  label: string;
  icon: string;
}

export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updated_at: string;
  topics: string[];
  is_fork: boolean;
};
