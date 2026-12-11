import axios from "axios";
import { serverApi } from "../../lib/config";
import type {
  LikeResult,
  ProductDetail,
  ProductInquiry,
  ProductList,
} from "../../lib/types/product";

class ProductService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getProducts(input: ProductInquiry): Promise<ProductList> {
    const params = new URLSearchParams({
      order: input.order,
      page: String(input.page),
      limit: String(input.limit),
    });
    if (input.productCollection) params.set("productCollection", input.productCollection);
    if (input.search) params.set("search", input.search);

    const result = await axios.get(`${this.path}/product/all?${params.toString()}`);
    return result.data;
  }

  // Kirgan bo'lsa — ko'rish sanaladi va meLiked qaytadi
  public async getProduct(productId: string): Promise<ProductDetail> {
    const result = await axios.get(`${this.path}/product/${productId}`, { withCredentials: true });
    return result.data;
  }

  public async likeProduct(productId: string): Promise<LikeResult> {
    const result = await axios.post(
      `${this.path}/product/${productId}/like`,
      {},
      { withCredentials: true },
    );
    return result.data;
  }

  // Men like bosgan taomlar (yangisi birinchi)
  public async getFavourites(page: number, limit: number): Promise<ProductList> {
    const result = await axios.get(`${this.path}/product/favourites`, {
      params: { page, limit },
      withCredentials: true,
    });
    return result.data;
  }

  // Faqat id'lar — kartalarda yurakchani qizil ko'rsatish uchun
  public async getFavouriteIds(): Promise<string[]> {
    const result = await axios.get(`${this.path}/product/favourites/ids`, {
      withCredentials: true,
    });
    return result.data;
  }
}

export default ProductService;
