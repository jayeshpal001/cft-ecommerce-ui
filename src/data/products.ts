import p1Image from "../assets/images/products/p1.png";
import p2Image from "../assets/images/products/p2.png";
import p3Image from "../assets/images/products/p3.png";
import p4Image from "../assets/images/products/p4.png";
import p5Image from "../assets/images/products/p5.png";
import p6Image from "../assets/images/products/p6.png";

export interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  isLiked?: boolean;
  rating: number;
  reviewsCount: number;
  description: string;
  sizes: string[];
}

export const products: Product[] = [
  {
    id: 1,
    title: "Regular Fit Slogan",
    price: 1190,
    image: p1Image,
    rating: 4.5,
    reviewsCount: 45,
    description:
      "The name says it all, the right size slightly snugs the body leaving enough room for comfort in the sleeves and waist.",
    sizes: ["S", "M", "L"],
  },
  {
    id: 2,
    title: "Regular Fit Polo",
    price: 1100,
    oldPrice: 2300,
    image: p2Image,
    isLiked: true,
    rating: 4.2,
    reviewsCount: 30,
    description:
      "Classic polo shirt with breathable fabric, perfect for everyday wear.",
    sizes: ["S", "M", "L"],
  },
  {
    id: 3,
    title: "Regular Fit Black",
    price: 1690,
    image: p3Image,
    rating: 4.0,
    reviewsCount: 20,
    description:
      "Minimal black sleeveless t-shirt designed for comfort and style.",
    sizes: ["M", "L"],
  },
  {
    id: 4,
    title: "Regular Fit V-Neck",
    price: 1290,
    image: p4Image,
    isLiked: true,
    rating: 4.3,
    reviewsCount: 38,
    description:
      "V-neck t-shirt with premium stitching and modern fit.",
    sizes: ["S", "M", "L"],
  },
  {
    id: 5,
    title: "Regular Fit Slogan",
    price: 1190,
    image: p5Image,
    isLiked: true,
    rating: 4.6,
    reviewsCount: 52,
    description:
      "Soft cotton t-shirt with trendy slogan print.",
    sizes: ["S", "M"],
  },
  {
    id: 6,
    title: "Regular Fit Black",
    price: 1690,
    image: p6Image,
    rating: 4.1,
    reviewsCount: 27,
    description:
      "Everyday essential black t-shirt with relaxed fit.",
    sizes: ["M", "L"],
  },
];
