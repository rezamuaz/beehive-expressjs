export interface ProjectCreateDTO {
  title: string;
  slug: string;
  description: string;
  client?: string;
  image?: string;
  url?: string;
  completedAt?: Date;
}