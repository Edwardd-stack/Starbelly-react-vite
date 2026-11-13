import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { Dispatch } from "@reduxjs/toolkit";
import { LuArrowLeft, LuEye, LuHeart, LuMinus, LuPlus, LuShoppingBag } from "react-icons/lu";
import ProductService from "../../services/ProductService";
import ProductCard from "../../components/productCard";
import { useGlobals } from "../../hooks/useGlobals";
import { setChosenProduct } from "./slice";
import { retrieveChosenProduct } from "./selector";
import { formatCount, formatWon, imageUrl, Messages } from "../../../lib/config";
import { ProductCollection, ProductOrder } from "../../../lib/enums/product.enum";
import type { Product, ProductDetail } from "../../../lib/types/product";
import type { CartItem } from "../../../lib/types/search";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

/** REDUX SLICE **/
const actionDispatch = (dispatch: Dispatch) => ({
  setChosenProduct: (data: ProductDetail | null) => dispatch(setChosenProduct(data)),
});

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct({ onAdd }: ChosenProductProps) {
  const { productId } = useParams<{ productId: string }>();
  const { authMember } = useGlobals();
  const { t } = useTranslation();
  const { setChosenProduct } = actionDispatch(useDispatch());
  const product = useSelector(retrieveChosenProduct);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [related, setRelated] = useState<Product[]>([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!productId) return;
    setChosenProduct(null);
    setActiveImage(0);
    setQuantity(1);
    setNotFound(false);
    window.scrollTo({ top: 0 });

    const service = new ProductService();
    service
      .getProduct(productId)
      .then((data) => {
        setChosenProduct(data);
        return service.getProducts({
          order: ProductOrder.LIKES,
          page: 1,
          limit: 5,
          productCollection: data.productCollection,
        });
      })
      .then((list) => setRelated(list.list.filter((p) => p._id !== productId).slice(0, 4)))
      .catch(() => setNotFound(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, authMember?._id]);

  /** HANDLERS **/
  const handleLike = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (!product) return;
      const result = await new ProductService().likeProduct(product._id);
      setChosenProduct({ ...product, ...result });
    } catch (err) {
      sweetErrorHandling(err);
    }
  };

  const handleAdd = () => {
    if (!product) return;
    onAdd({
      _id: product._id,
      name: product.productName,
      price: product.productPrice,
      image: product.productImages[0],
      quantity,
    });
    sweetTopSmallSuccessAlert(t("home.added", { name: `${quantity} × ${product.productName}` }), 1400);
  };

  if (notFound)
    return (
      <section className="chosen-page">
        <Container className="chosen-missing">
          <h3>{t("chosen.missing")}</h3>
          <Link to="/menu">{t("chosen.back")}</Link>
        </Container>
      </section>
    );

  if (!product) return <section className="chosen-page chosen-loading" />;

  const images = product.productImages.length ? product.productImages : [""];
  const soldOut = product.productLeftCount <= 0;
  const isDrink = product.productCollection === ProductCollection.DRINK;

  return (
    <section className="chosen-page">
      <Container>
        <Link to="/menu" className="chosen-back">
          <LuArrowLeft /> {t("chosen.back")}
        </Link>

        <div className="chosen-grid">
          <div className="chosen-gallery">
            <div className="chosen-main-img">
              <img src={imageUrl(images[activeImage])} alt={product.productName} />
            </div>
            {images.length > 1 && (
              <div className="chosen-thumbs">
                {images.map((img, index) => (
                  <button
                    key={img + index}
                    className={index === activeImage ? "active" : ""}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Image ${index + 1}`}
                  >
                    <img src={imageUrl(img)} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="chosen-info">
            <span className="chosen-collection">{t(`collection.${product.productCollection}`)}</span>
            <h2>{product.productName}</h2>

            <div className="chosen-stats">
              <button
                className={product.meLiked ? "chosen-like liked" : "chosen-like"}
                onClick={handleLike}
                aria-pressed={product.meLiked}
              >
                <LuHeart /> {formatCount(product.productLikes)}
              </button>
              <span>
                <LuEye /> {formatCount(product.productViews)} {t("chosen.views")}
              </span>
            </div>

            <p className="chosen-price">{formatWon(product.productPrice)}</p>
            <p className="chosen-desc">{product.productDesc}</p>

            <ul className="chosen-facts">
              <li>
                <span>{isDrink ? t("chosen.volume") : t("chosen.size")}</span>
                <b>{isDrink ? `${product.productVolume} L` : product.productSize}</b>
              </li>
              <li>
                <span>{t("chosen.available")}</span>
                <b>{soldOut ? t("menu.soldOut") : t("chosen.left", { count: product.productLeftCount })}</b>
              </li>
            </ul>

            <div className="chosen-actions">
              <div className="chosen-qty">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease">
                  <LuMinus />
                </button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(Math.min(50, quantity + 1))} aria-label="Increase">
                  <LuPlus />
                </button>
              </div>
              <button className="chosen-add" onClick={handleAdd} disabled={soldOut}>
                <LuShoppingBag /> {t("chosen.add")} · {formatWon(product.productPrice * quantity)}
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="chosen-related">
            <h3>{t("chosen.related")}</h3>
            <div className="menu-grid">
              {related.map((item) => (
                <ProductCard key={item._id} product={item} onAdd={onAdd} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
