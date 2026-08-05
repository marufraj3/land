export interface ColorOption {
  id: string;
  name: string;
  bnName: string;
  hex: string;
  imageUrl: string;
  inStock: boolean;
}

export interface SizeOption {
  id: string;
  name: string;
  chest: string;
  length: string;
  sleeve: string;
  fit: string;
  inStock: boolean;
}

export interface ProductImage {
  id: string;
  url: string;
  caption: string;
  type: 'front' | 'back' | 'fabric' | 'model' | 'packaging' | 'gallery';
}

export interface ReviewItem {
  id: string;
  customerName: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  photoUrl?: string;
  colorPurchased?: string;
  videoUrl?: string;
  isFacebookScreenshot?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  quantity: number;
  price: number;
  originalPrice: number;
  isPopular?: boolean;
  savingsText: string;
}

export interface UpsellOffer {
  enabled: boolean;
  title: string;
  description?: string;
  price: number;
  originalPrice: number;
}

export interface ProductConfig {
  title: string;
  tagline: string;
  category: string;
  originalPrice: number;
  discountPrice: number;
  rating: number;
  totalReviewsCount: number;
  stockCount: number;
  countdownHours: number;
  deliveryChargeInside: number;
  deliveryChargeOutside: number;
  whatsappNumber: string;
  phoneNumber: string;
  brandName: string;
  facebookPixelId?: string;
  showUrgencyBar?: boolean;
  urgencyBarText?: string;
  showLiveSalesPopup?: boolean;
  upsellOffer?: UpsellOffer;
  heroImages: ProductImage[];
  colors: ColorOption[];
  sizes: SizeOption[];
  videoUrl: string;
  videoPoster: string;
  whyBuyFeatures: {
    icon: string;
    title: string;
    description: string;
  }[];
  specialOffers: SpecialOffer[];
  faqs: FaqItem[];
  reviews: ReviewItem[];
  trustBadges: {
    title: string;
    subtitle: string;
    icon: string;
  }[];
}

export type SectionType = 'hero'|'trust'|'gallery'|'video'|'features'|'colors'|'sizes'|'reviews'|'offers'|'faq'|'order'|'finalCta';
export interface PageSection { id: string; type: SectionType; enabled: boolean; order: number; }
export interface LandingPage {
  id: string; name: string; slug: string; status: 'draft'|'published';
  config: ProductConfig; sections: PageSection[]; createdAt?: string; updatedAt?: string;
}

export interface CustomerOrder {
  pageId?: string;
  id: string;
  orderDate: string;
  fullName: string;
  mobileNumber: string;
  address: string;
  cityArea: 'inside_dhaka' | 'outside_dhaka';
  selectedColor: string;
  selectedSize: string;
  selectedOfferId: string;
  quantity: number;
  productPrice: number;
  upsellAdded?: boolean;
  upsellPrice?: number;
  deliveryFee: number;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Cancelled';
}

export interface InstallStatus {
  installed: boolean;
  requirements: {
    nodeVersion: string;
    nodeOk: boolean;
    sqliteOk: boolean;
    writeDirOk: boolean;
    allOk: boolean;
  };
  siteTitle?: string;
}

