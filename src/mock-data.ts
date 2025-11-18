export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  location: string;
  images: string[];
  isFavorite: boolean;
  type: string;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
}

export const mockProperties: Property[] = [
  {
    id: 1,
    title: "现代海滨别墅",
    description: "美丽的海景别墅，配有私人泳池和露台",
    price: 289,
    rating: 4.92,
    reviewCount: 124,
    location: "三亚, 海南",
    images: [
      "https://images.unsplash.com/photo-1615529162924-f8605388463a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1615529162924-f8605388463a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1615529162924-f8605388463a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    ],
    isFavorite: false,
    type: "整套房源",
    bedrooms: 3,
    beds: 4,
    bathrooms: 2.5,
    amenities: ["游泳池", "免费停车", "无线网络", "厨房"]
  },
  {
    id: 2,
    title: "市中心豪华公寓",
    description: "位于市中心的现代化公寓，交通便利",
    price: 199,
    rating: 4.85,
    reviewCount: 89,
    location: "上海, 上海",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    ],
    isFavorite: true,
    type: "整套公寓",
    bedrooms: 2,
    beds: 2,
    bathrooms: 2,
    amenities: ["健身房", "无线网络", "电梯", "空调"]
  },
  {
    id: 3,
    title: "山景木屋",
    description: "宁静的山间小屋，享受大自然美景",
    price: 156,
    rating: 4.97,
    reviewCount: 203,
    location: "张家界, 湖南",
    images: [
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    ],
    isFavorite: false,
    type: "整栋木屋",
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    amenities: ["壁炉", "免费停车", "无线网络", "厨房"]
  },
  {
    id: 4,
    title: "湖边度假屋",
    description: "湖景度假屋，配有私人码头和小船",
    price: 320,
    rating: 4.88,
    reviewCount: 76,
    location: "千岛湖, 浙江",
    images: [
      "https://images.unsplash.com/photo-1615529162924-f8605388463a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1615529162924-f8605388463a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1615529162924-f8605388463a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    ],
    isFavorite: true,
    type: "整套房源",
    bedrooms: 4,
    beds: 6,
    bathrooms: 3,
    amenities: ["游泳池", "免费停车", "无线网络", "厨房", "洗衣房"]
  },
  {
    id: 5,
    title: "城市景观顶层公寓",
    description: "高层公寓，俯瞰城市全景，设施齐全",
    price: 250,
    rating: 4.79,
    reviewCount: 156,
    location: "深圳, 广东",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    ],
    isFavorite: false,
    type: "整套公寓",
    bedrooms: 2,
    beds: 3,
    bathrooms: 2,
    amenities: ["健身房", "无线网络", "电梯", "空调", "阳台"]
  },
  {
    id: 6,
    title: "田园风光民宿",
    description: "乡村风格民宿，体验田园生活",
    price: 120,
    rating: 4.91,
    reviewCount: 98,
    location: "阳朔, 广西",
    images: [
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    ],
    isFavorite: false,
    type: "整套房源",
    bedrooms: 2,
    beds: 2,
    bathrooms: 1,
    amenities: ["免费停车", "无线网络", "厨房", "花园"]
  }
];

export interface FilterOptions {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  minPrice: number;
  maxPrice: number;
  propertyTypes: string[];
  amenities: string[];
}