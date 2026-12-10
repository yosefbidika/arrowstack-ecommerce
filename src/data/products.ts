
export type Product = {
  id: number
  name: string
  category: string
  price: number
  image: string
  description: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 45,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    description: 'Comfortable wireless headphones with excellent sound quality.',
  },
  {
    id: 2,
    name: 'Classic Wristwatch',
    category: 'Accessories',
    price: 65,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    description: 'A stylish watch for everyday use.',
  },
  {
    id: 3,
    name: 'Running Sneakers',
    category: 'Fashion',
    price: 55,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    description: 'Lightweight sneakers designed for everyday comfort.',
  },
  {
    id: 4,
    name: 'Leather Backpack',
    category: 'Accessories',
    price: 70,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    description: 'A practical backpack with a modern design.',
  },
  {
    id: 5,
    name: 'Smartphone',
    category: 'Electronics',
    price: 299,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
    description: 'A modern smartphone for everyday communication.',
  },
  {
    id: 6,
    name: 'Sunglasses',
    category: 'Fashion',
    price: 30,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
    description: 'Modern sunglasses with a classic look.',
  },
]
