import { createContext, useContext } from "react";
import type { Product } from "../../lib/types/product";

interface LikesInterface {
  isLiked: (productId: string) => boolean;
  likeCount: (product: Product) => number;
  toggleLike: (product: Product) => void;
  likesReady: boolean; // serverdan sevimlilar ro'yxati kelganmi
  likesVersion: number; // server like'ni saqlaganda oshadi: Favourites qayta yuklanadi
}

export const LikeContext = createContext<LikesInterface | undefined>(undefined);

export const useLikes = () => {
  const context = useContext(LikeContext);
  if (context === undefined) throw new Error("useLikes must be used within LikeProvider");
  return context;
};
