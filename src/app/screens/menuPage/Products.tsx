import { useEffect, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Container, Pagination } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { Dispatch } from "@reduxjs/toolkit";
import {
  LuArrowUpNarrowWide,
  LuCakeSlice,
  LuCupSoda,
  LuEye,
  LuFlame,
  LuLayoutGrid,
  LuSalad,
  LuSandwich,
  LuSearch,
  LuSoup,
  LuSparkles,
  LuUtensils,
  LuX,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import ProductCard from "../../components/productCard";
import ProductService from "../../services/ProductService";
import { setProducts } from "./slice";
import { retrieveProducts, retrieveTotal } from "./selector";
import { ProductCollection, ProductOrder } from "../../../lib/enums/product.enum";
import type { ProductInquiry, ProductList } from "../../../lib/types/product";
import type { CartItem } from "../../../lib/types/search";

/** REDUX SLICE **/
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: ProductList) => dispatch(setProducts(data)),
});

// label — tarjima kaliti
const COLLECTIONS: { value?: ProductCollection; label: string; icon: IconType }[] = [
  { label: "collections.ALL", icon: LuLayoutGrid },
  { value: ProductCollection.STARTER, label: "collections.STARTER", icon: LuSoup },
  { value: ProductCollection.MAIN_DISH, label: "collections.MAIN_DISH", icon: LuSandwich },
  { value: ProductCollection.SALAD, label: "collections.SALAD", icon: LuSalad },
  { value: ProductCollection.DESSERT, label: "collections.DESSERT", icon: LuCakeSlice },
  { value: ProductCollection.DRINK, label: "collections.DRINK", icon: LuCupSoda },
  { value: ProductCollection.OTHER, label: "collections.OTHER", icon: LuUtensils },
];

const ORDERS: { value: ProductOrder; label: string; icon: IconType }[] = [
  { value: ProductOrder.NEW, label: "menu.new", icon: LuSparkles },
  { value: ProductOrder.LIKES, label: "menu.popular", icon: LuFlame },
  { value: ProductOrder.VIEWS, label: "menu.views", icon: LuEye },
  { value: ProductOrder.PRICE, label: "menu.price", icon: LuArrowUpNarrowWide },
];

const PAGE_SIZE = 8;

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products({ onAdd }: ProductsProps) {
  const { setProducts } = actionDispatch(useDispatch());
  const { t } = useTranslation();
  const products = useSelector(retrieveProducts);
  const total = useSelector(retrieveTotal);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [inquiry, setInquiry] = useState<ProductInquiry>({
    order: ProductOrder.NEW,
    page: 1,
    limit: PAGE_SIZE,
  });

  useEffect(() => {
    setLoading(true);
    new ProductService()
      .getProducts(inquiry)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inquiry]);

  /** HANDLERS **/
  const changeCollection = (productCollection?: ProductCollection) =>
    setInquiry({ ...inquiry, productCollection, page: 1 });

  const changeOrder = (order: ProductOrder) => setInquiry({ ...inquiry, order, page: 1 });

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    setInquiry({ ...inquiry, search: searchText.trim() || undefined, page: 1 });
  };

  const clearSearch = () => {
    setSearchText("");
    setInquiry({ ...inquiry, search: undefined, page: 1 });
  };

  const pageCount = Math.ceil(total / PAGE_SIZE);

  return (
    <section className="menu-page">
      <Container>
        <div className="menu-toolbar">
          <div className="menu-collections" role="tablist">
            {COLLECTIONS.map(({ value, label, icon: Icon }) => (
              <button
                key={label}
                role="tab"
                aria-selected={inquiry.productCollection === value}
                className={inquiry.productCollection === value ? "chip active" : "chip"}
                onClick={() => changeCollection(value)}
              >
                <Icon /> {t(label)}
              </button>
            ))}
          </div>

          <div className="menu-controls">
            <form className="menu-search" onSubmit={submitSearch}>
              <LuSearch />
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={t("menu.search")}
                aria-label="Search dishes"
              />
              {inquiry.search && (
                <button type="button" onClick={clearSearch} aria-label="Clear search">
                  <LuX />
                </button>
              )}
            </form>

            <div className="menu-sort">
              {ORDERS.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  className={inquiry.order === value ? "active" : ""}
                  onClick={() => changeOrder(value)}
                >
                  <Icon /> {t(label)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="menu-result">
          {loading ? t("menu.loading") : t("menu.count", { count: total })}
          {inquiry.search && !loading && (
            <>
              {" "}
              {t("menu.for")} <b>&ldquo;{inquiry.search}&rdquo;</b>
            </>
          )}
        </p>

        {!loading && products.length === 0 ? (
          <div className="menu-empty">
            <LuUtensils />
            <h3>{t("menu.emptyTitle")}</h3>
            <p>{t("menu.emptyText")}</p>
          </div>
        ) : (
          <div className={loading ? "menu-grid is-loading" : "menu-grid"}>
            {products.map((product) => (
              <ProductCard key={product._id} product={product} onAdd={onAdd} />
            ))}
          </div>
        )}

        {pageCount > 1 && (
          <Pagination
            className="menu-pagination"
            count={pageCount}
            page={inquiry.page}
            onChange={(_, page) => {
              setInquiry({ ...inquiry, page });
              window.scrollTo({ top: 300, behavior: "smooth" });
            }}
            shape="rounded"
          />
        )}
      </Container>
    </section>
  );
}
