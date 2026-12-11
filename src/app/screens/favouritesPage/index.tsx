import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Container, Pagination } from "@mui/material";
import { Link, Navigate } from "react-router-dom";
import { IoHeartOutline } from "react-icons/io5";
import ProductCard from "../../components/productCard";
import ProductService from "../../services/ProductService";
import { useGlobals } from "../../hooks/useGlobals";
import { useLikes } from "../../hooks/useLikes";
import type { ProductList } from "../../../lib/types/product";
import type { CartItem } from "../../../lib/types/search";
import "../../../css/menu.css";
import "../../../css/favourites.css";

const PAGE_SIZE = 8;

interface FavouritesPageProps {
  onAdd: (item: CartItem) => void;
}

export default function FavouritesPage({ onAdd }: FavouritesPageProps) {
  const { authMember } = useGlobals();
  const { isLiked, likesReady, likesVersion } = useLikes();
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ProductList | null>(null);
  const [failed, setFailed] = useState(false);

  // likesVersion: like olib tashlangach keyingi sahifadagi taom bo'shagan joyga suriladi
  useEffect(() => {
    if (!authMember?._id) return;
    let active = true;
    new ProductService()
      .getFavourites(page, PAGE_SIZE)
      .then((result) => {
        if (!active) return;
        setData(result);
        setFailed(false);
        // oxirgi sahifadagi yagona taom olib tashlangan bo'lsa — oldingi sahifaga
        setPage(Math.min(page, Math.max(1, Math.ceil(result.total / PAGE_SIZE))));
      })
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [page, likesVersion, authMember?._id]);

  if (!authMember) return <Navigate to="/" replace />;

  // Yurakcha o'chirilishi bilan taom server javobini kutmasdan yo'qoladi
  const list = data?.list ?? [];
  const visible = list.filter((product) => !likesReady || isLiked(product._id));
  const total = (data?.total ?? 0) - (list.length - visible.length);
  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <section className="menu-page favourites-page">
      <Container>
        {!data ? (
          <p className="menu-result">{failed ? t("favourites.error") : t("menu.loading")}</p>
        ) : total <= 0 ? (
          <div className="menu-empty favourites-empty">
            <IoHeartOutline />
            <h3>{t("favourites.emptyTitle")}</h3>
            <p>{t("favourites.emptyText")}</p>
            <Link to="/menu">{t("basket.browse")}</Link>
          </div>
        ) : (
          <>
            <p className="menu-result">{t("favourites.count", { count: total })}</p>
            <div className="menu-grid">
              {visible.map((product) => (
                <ProductCard key={product._id} product={product} onAdd={onAdd} />
              ))}
            </div>
          </>
        )}

        {pageCount > 1 && (
          <Pagination
            className="menu-pagination"
            count={pageCount}
            page={Math.min(page, pageCount)}
            onChange={(_, value) => {
              setPage(value);
              window.scrollTo({ top: 300, behavior: "smooth" });
            }}
            shape="rounded"
          />
        )}
      </Container>
    </section>
  );
}
