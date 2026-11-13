import { useEffect, useState, type FormEvent } from "react";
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

const COLLECTIONS: { value?: ProductCollection; label: string; icon: IconType }[] = [
  { label: "All", icon: LuLayoutGrid },
  { value: ProductCollection.STARTER, label: "Starters", icon: LuSoup },
  { value: ProductCollection.MAIN_DISH, label: "Main dishes", icon: LuSandwich },
  { value: ProductCollection.SALAD, label: "Salads", icon: LuSalad },
  { value: ProductCollection.DESSERT, label: "Desserts", icon: LuCakeSlice },
  { value: ProductCollection.DRINK, label: "Drinks", icon: LuCupSoda },
  { value: ProductCollection.OTHER, label: "Other", icon: LuUtensils },
];

const ORDERS: { value: ProductOrder; label: string; icon: IconType }[] = [
  { value: ProductOrder.NEW, label: "New", icon: LuSparkles },
  { value: ProductOrder.LIKES, label: "Popular", icon: LuFlame },
  { value: ProductOrder.VIEWS, label: "Most viewed", icon: LuEye },
  { value: ProductOrder.PRICE, label: "Price", icon: LuArrowUpNarrowWide },
];

const PAGE_SIZE = 8;

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products({ onAdd }: ProductsProps) {
  const { setProducts } = actionDispatch(useDispatch());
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
                <Icon /> {label}
              </button>
            ))}
          </div>

          <div className="menu-controls">
            <form className="menu-search" onSubmit={submitSearch}>
              <LuSearch />
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search dishes..."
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
                  <Icon /> {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="menu-result">
          {loading ? "Loading..." : `${total} dishes`}
          {inquiry.search && !loading && (
            <>
              {" "}
              for <b>&ldquo;{inquiry.search}&rdquo;</b>
            </>
          )}
        </p>

        {!loading && products.length === 0 ? (
          <div className="menu-empty">
            <LuUtensils />
            <h3>No dishes found</h3>
            <p>Try another category or search word.</p>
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
