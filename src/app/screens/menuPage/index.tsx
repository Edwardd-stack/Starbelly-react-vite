import { Route, Routes } from "react-router-dom";
import Products from "./Products";
import type { CartItem } from "../../../lib/types/search";
import "../../../css/menu.css";

interface MenuPageProps {
  onAdd: (item: CartItem) => void;
}

export default function MenuPage({ onAdd }: MenuPageProps) {
  return (
    <div className="menu-page-wrap">
      <Routes>
        <Route index element={<Products onAdd={onAdd} />} />
      </Routes>
    </div>
  );
}
