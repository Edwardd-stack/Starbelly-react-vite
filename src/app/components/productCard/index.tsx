import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuEye, LuPlus } from "react-icons/lu";
import LikeButton from "../likeButton";
import { formatCount, formatWon, imageUrl } from "../../../lib/config";
import type { Product } from "../../../lib/types/product";
import type { CartItem } from "../../../lib/types/search";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/productCard.css";

interface ProductCardProps {
  product: Product;
  onAdd: (item: CartItem) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const soldOut = product.productLeftCount <= 0;

  return (
    <article className="menu-card" onClick={() => navigate(`/menu/${product._id}`)}>
      <div className="menu-card-img">
        <img src={imageUrl(product.productImages[0])} alt={product.productName} loading="lazy" />
        <span className="menu-card-tag">{t(`collection.${product.productCollection}`)}</span>
        {soldOut && <span className="menu-card-soldout">{t("menu.soldOut")}</span>}
        <LikeButton product={product} className="like-round" />
      </div>

      <div className="menu-card-body">
        <h3>{product.productName}</h3>
        <p>{product.productDesc}</p>

        <div className="menu-card-stats">
          <LikeButton product={product} className="like-inline" showCount />
          <span>
            <LuEye /> {formatCount(product.productViews)}
          </span>
        </div>

        <div className="menu-card-foot">
          <b>{formatWon(product.productPrice)}</b>
          <button
            className="menu-card-add"
            aria-label="Add to basket"
            disabled={soldOut}
            onClick={(e) => {
              e.stopPropagation();
              onAdd({
                _id: product._id,
                name: product.productName,
                price: product.productPrice,
                image: product.productImages[0],
                quantity: 1,
              });
              sweetTopSmallSuccessAlert(t("home.added", { name: product.productName }), 1200);
            }}
          >
            <LuPlus />
          </button>
        </div>
      </div>
    </article>
  );
}
