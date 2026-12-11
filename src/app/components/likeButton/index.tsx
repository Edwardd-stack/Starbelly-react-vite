import { useTranslation } from "react-i18next";
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { useLikes } from "../../hooks/useLikes";
import { formatCount } from "../../../lib/config";
import type { Product } from "../../../lib/types/product";
import "../../../css/likeButton.css";

interface LikeButtonProps {
  product: Product;
  className?: string;
  showCount?: boolean;
}

export default function LikeButton({ product, className = "", showCount }: LikeButtonProps) {
  const { isLiked, likeCount, toggleLike } = useLikes();
  const { t } = useTranslation();
  const liked = isLiked(product._id);

  return (
    <button
      type="button"
      className={`like-btn ${className} ${liked ? "liked" : ""}`}
      aria-pressed={liked}
      aria-label={t("like.label", { name: product.productName })}
      onClick={(e) => {
        e.stopPropagation(); // karta bosilmasin: detail sahifa ochilib ketmaydi
        toggleLike(product);
      }}
    >
      {liked ? <IoHeart /> : <IoHeartOutline />}
      {showCount && <span>{formatCount(likeCount(product))}</span>}
    </button>
  );
}
