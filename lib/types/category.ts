export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
  tagline: string;
  description: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
};

export type CategoryInput = {
  name: string;
  slug?: string;
  image: string;
  tagline: string;
  description: string;
};