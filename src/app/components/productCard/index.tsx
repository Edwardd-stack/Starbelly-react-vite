import { useNavigate } from "react-router-dom";
import { LuEye, LuHeart, LuPlus } from "react-icons/lu";
import { formatCount, formatWon, imageUrl } from "../../../lib/config";
import type { Product } from "../../../lib/types/product";
import type { CartItem } from "../../../lib/types/search";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/productCard.css";

interface ProductCardProps {
  product: Product;
  onAdd: (item: CartItem) => void;
}

const COLLECTION_LABEL: Record<string, string> = {
  STARTER: "Starter",
  MAIN_DISH: "Main dish",
  SALAD: "Salad",
  DESSERT: "Dessert",
  DRINK: "Drink",
  OTHER: "Other",
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const navigate = useNavigate();
  const soldOut = product.productLeftCount <= 0;

  return (
    <article className="menu-card" onClick={() => navigate(`/menu/${product._id}`)}>
      <div className="menu-card-img">
        <img src={imageUrl(product.productImages[0])} alt={product.productName} loading="lazy" />
        <span className="menu-card-tag">{COLLECTION_LABEL[product.productCollection]}</span>
        {soldOut && <span className="menu-card-soldout">Sold out</span>}
      </div>

      <div className="menu-card-body">
        <h3>{product.productName}</h3>
        <p>{product.productDesc}</p>

        <div className="menu-card-stats">
          <span>
            <LuHeart /> {formatCount(product.productLikes)}
          </span>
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
              sweetTopSmallSuccessAlert(`${product.productName} added`, 1200);
            }}
          >
            <LuPlus />
          </button>
        </div>
      </div>
    </article>
  );
}
