import { Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage";
import UserPage from "./screens/userPage";
import HelpPage from "./screens/helpPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer/Footer";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";

function App() {
  const location = useLocation();
  console.log("location:", location);

  return (
    <>
      {location.pathname === "/" ? <HomeNavbar /> : <OtherNavbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/*" element={<ProductsPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/user-page" element={<UserPage />} />
        <Route path="/help" element={<HelpPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
