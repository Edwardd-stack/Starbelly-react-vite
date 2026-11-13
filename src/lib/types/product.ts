import type {
  ProductCollection,
  ProductOrder,
  ProductSize,
  ProductStatus,
} from "../enums/product.enum";

export interface Product {
  _id: string;
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productSize: ProductSize;
  productVolume: number;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  productLikes: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductDetail extends Product {
  meLiked: boolean;
}

export interface ProductInquiry {
  order: ProductOrder;
  page: number;
  limit: number;
  productCollection?: ProductCollection;
  search?: string;
}

export interface ProductList {
  list: Product[];
  total: number;
}

export interface LikeResult {
  productLikes: number;
  meLiked: boolean;
}
