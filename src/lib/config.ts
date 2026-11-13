export const serverApi: string = import.meta.env.VITE_API_URL;

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fill in all inputs!",
  error4: "Basket is empty!",
  error5: "Only images with jpeg, jpg, png, webp format allowed!",
};

/** Buyurtma qoidalari (backend bilan bir xil) */
export const ORDER_RULES = {
  FREE_DELIVERY_FROM: 30000,
  DELIVERY_FEE: 3000,
};

/** 14000 -> "₩14,000" */
export const formatWon = (value: number): string =>
  "₩" + Number(value ?? 0).toLocaleString("ko-KR");

/** 10400 -> "10K" */
export const formatCount = (value: number): string =>
  new Intl.NumberFormat("en", { notation: "compact" }).format(value ?? 0);

/** Backend'dagi rasm yo'li -> to'liq URL ("uploads/products/x.webp") */
export const imageUrl = (path?: string): string => {
  if (!path) return "/icons/default-dish.svg";
  if (path.startsWith("http") || path.startsWith("/")) return path;
  return `${serverApi}/${path}`;
};
