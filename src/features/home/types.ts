export type Product = {
  id: string;
  name: string;
  amount: string;
  price: number;
  image: string;
  categoryId: string;
  description: string;
  nutrition?: string;
  rating: number;
};

export type Category = {
  id: string;
  name: string;
  image: string;
  backgroundColor: string;
  borderColor: string;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
};
