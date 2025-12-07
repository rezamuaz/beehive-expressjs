interface PostCreateDTO {
  title: string;
  slug?: string;
  content: string;
  thumbnail?: string;
  categoryId?: string;
  authorId: string;
}