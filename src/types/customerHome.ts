export interface IService {
  id: string;
  title: string;
  price: number;
  icon: string;

  categoryId?: string;
  imageUrl?: string;
  description?: string;
  isPopular?: boolean;
}