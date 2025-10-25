
import { Product, Role, Review } from './types';

export const ROLES: Role[] = ['Farmer', 'SHG', 'FPO', 'Processor', 'Startup', 'Consumer', 'Admin'];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Organic Finger Millet (Ragi)',
    sellerId: 'farmer-01',
    sellerName: 'Ram Singh',
    sellerType: 'Farmer',
    variety: 'Indaf-15',
    quantityKg: 500,
    pricePerKg: 80,
    certifications: ['Organic', 'FSSAI'],
    imageUrl: 'https://picsum.photos/seed/millet1/600/400',
    description: 'High-quality, sun-dried organic finger millet grown using traditional farming methods in the hills of Uttarakhand. Rich in calcium and iron.',
    rating: 4.8,
    reviewsCount: 120
  },
  {
    id: '2',
    name: 'Pearl Millet Flour (Bajra Atta)',
    sellerId: 'fpo-01',
    sellerName: 'Sahyadri Farmers Producer Co.',
    sellerType: 'FPO',
    variety: 'ICTP 8203',
    quantityKg: 2000,
    pricePerKg: 65,
    certifications: ['FSSAI'],
    imageUrl: 'https://picsum.photos/seed/millet2/600/400',
    description: 'Freshly ground pearl millet flour, perfect for making rotis and bhakris. Sourced directly from our network of farmers in Maharashtra.',
    rating: 4.6,
    reviewsCount: 85
  },
  {
    id: '3',
    name: 'Foxtail Millet Rice',
    sellerId: 'shg-01',
    sellerName: 'Annapurna Self Help Group',
    sellerType: 'SHG',
    variety: 'SiA 3085',
    quantityKg: 300,
    pricePerKg: 120,
    certifications: ['Jaivik Bharat'],
    imageUrl: 'https://picsum.photos/seed/millet3/600/400',
    description: 'Unpolished foxtail millet rice, a healthy alternative to white rice. Grown and processed by women entrepreneurs in Andhra Pradesh.',
    rating: 4.9,
    reviewsCount: 150
  },
  {
    id: '4',
    name: 'Ready-to-Eat Millet Upma Mix',
    sellerId: 'startup-01',
    sellerName: 'Millet Magic Foods',
    sellerType: 'Startup',
    variety: 'Mixed Millets',
    quantityKg: 1000,
    pricePerKg: 250,
    certifications: ['FSSAI', 'ISO 9001'],
    imageUrl: 'https://picsum.photos/seed/millet4/600/400',
    description: 'A convenient and nutritious breakfast option. Just add hot water and enjoy a delicious bowl of millet upma. Made with a blend of 5 positive millets.',
    rating: 4.7,
    reviewsCount: 210
  },
  {
    id: '5',
    name: 'Sorghum (Jowar) Grains',
    sellerId: 'farmer-02',
    sellerName: 'Sita Devi',
    sellerType: 'Farmer',
    variety: 'Maldandi',
    quantityKg: 800,
    pricePerKg: 55,
    certifications: [],
    imageUrl: 'https://picsum.photos/seed/millet5/600/400',
    description: 'Premium quality sorghum grains, ideal for making bhakri, porridges, and salads. Sourced from the drylands of Karnataka.',
    rating: 4.5,
    reviewsCount: 70
  },
  {
    id: '6',
    name: 'Kodo Millet Cookies',
    sellerId: 'processor-01',
    sellerName: 'Healthy Bites Inc.',
    sellerType: 'Processor',
    variety: 'JK 137',
    quantityKg: 1500,
    pricePerKg: 400,
    certifications: ['FSSAI', 'GMP'],
    imageUrl: 'https://picsum.photos/seed/millet6/600/400',
    description: 'Crunchy and healthy cookies made from Kodo millet flour and jaggery. A perfect guilt-free snack for all ages.',
    rating: 4.8,
    reviewsCount: 180
  },
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'r1', productId: '1', userName: 'Anjali P.', rating: 5, comment: 'Excellent quality Ragi. Very clean and fresh. Made delicious dosas with it.', date: '2023-10-15' },
  { id: 'r2', productId: '1', userName: 'Vikram S.', rating: 4, comment: 'Good product, but the packaging could be better. Overall satisfied.', date: '2023-10-12' },
  { id: 'r3', productId: '3', userName: 'Priya M.', rating: 5, comment: 'I love this foxtail millet rice! It cooks perfectly and tastes great. Supporting SHGs makes it even better.', date: '2023-10-20' },
  { id: 'r4', productId: '4', userName: 'Rohan K.', rating: 5, comment: 'This upma mix is a lifesaver on busy mornings. Healthy and tasty!', date: '2023-10-18' },
];

export const MOCK_SCHEMES = [
  {
    title: "Millet Mission (National Food Security Mission)",
    description: "Promotes the production and consumption of millets through subsidies on seeds, farm machinery, and processing units.",
    link: "#"
  },
  {
    title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    description: "Provides insurance coverage and financial support to farmers in the event of failure of any of the notified crops as a result of natural calamities, pests & diseases.",
    link: "#"
  },
  {
    title: "Rashtriya Krishi Vikas Yojana (RKVY)",
    description: "Incentivizes states to increase public investment in Agriculture & allied sectors, including millet cultivation and value addition.",
    link: "#"
  },
  {
    title: "Formation and Promotion of 10,000 FPOs",
    description: "A scheme to provide a holistic and broad-based supportive ecosystem to form and promote 10,000 new FPOs to ensure economies of scale for farmers.",
    link: "#"
  }
];
