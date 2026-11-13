export const ProductCollection = {
  STARTER: "STARTER",
  MAIN_DISH: "MAIN_DISH",
  SALAD: "SALAD",
  DESSERT: "DESSERT",
  DRINK: "DRINK",
  OTHER: "OTHER",
} as const;
export type ProductCollection = (typeof ProductCollection)[keyof typeof ProductCollection];

export const ProductSize = {
  SMALL: "SMALL",
  NORMAL: "NORMAL",
  LARGE: "LARGE",
  SET: "SET",
} as const;
export type ProductSize = (typeof ProductSize)[keyof typeof ProductSize];

export const ProductStatus = {
  PAUSE: "PAUSE",
  PROCESS: "PROCESS",
  DELETE: "DELETE",
} as const;
export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus];

/** Menyu saralash maydonlari */
export const ProductOrder = {
  NEW: "createdAt",
  LIKES: "productLikes",
  VIEWS: "productViews",
  PRICE: "productPrice",
} as const;
export type ProductOrder = (typeof ProductOrder)[keyof typeof ProductOrder];
