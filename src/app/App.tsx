import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import HomePage from "./screens/homePage";
import MenuPage from "./screens/menuPage";
import OrdersPage from "./screens/ordersPage";
import FavouritesPage from "./screens/favouritesPage";
import UserPage from "./screens/userPage";
import ContactPage from "./screens/contactPage";
import PrivacyPage from "./screens/privacyPage";
import HelpPage from "./screens/helpPage";
import PaymentPage from "./screens/paymentPage";
import ReservationPage from "./screens/reservationPage";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer/Footer";
import AuthenticationModal from "./components/auth";
import { useGlobals } from "./hooks/useGlobals";
import LikeProvider from "./context/LikeProvider";
import useBasket from "./hooks/useBasket";
import MemberService from "./services/MemberService";
import { sweetConfirm, sweetErrorHandling, sweetTopSmallSuccessAlert } from "../lib/sweetAlert";
import "../css/app.css";
import "../css/navbar.css";
import "../css/footer.css";
import "../css/responsive.css";

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setAuthMember } = useGlobals();
  const { t } = useTranslation();
  const [signupOpen, setSignupOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState(""); // login nega so'ralgani (masalan like uchun)
  const basket = useBasket();

  // Sahifa almashganda har doim tepadan (navbar'dan) boshlab ko'rsatish
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  /** HANDLERS **/
  const handleLogoutRequest = async () => {
    try {
      if (!(await sweetConfirm(t("auth.logoutAsk")))) return;
      await new MemberService().logout();
      setAuthMember(null);
      sweetTopSmallSuccessAlert(t("auth.bye"));
      navigate("/");
    } catch (err) {
      sweetErrorHandling(err);
    }
  };

  const openLoginForLike = () => {
    setAuthNotice(t("like.loginFirst"));
    setLoginOpen(true);
  };

  const navbarProps = { setSignupOpen, setLoginOpen, handleLogoutRequest, basket };

  return (
    <LikeProvider authOpen={loginOpen || signupOpen} openLogin={openLoginForLike}>
      {location.pathname === "/" ? <HomeNavbar {...navbarProps} /> : <OtherNavbar {...navbarProps} />}
      <Routes>
        <Route path="/" element={<HomePage onAdd={basket.onAdd} />} />
        <Route path="/menu/*" element={<MenuPage onAdd={basket.onAdd} />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/favourites" element={<FavouritesPage onAdd={basket.onAdd} />} />
        <Route path="/user-page" element={<UserPage />} />
        <Route path="/reservation" element={<ReservationPage setLoginOpen={setLoginOpen} />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/payment/:result" element={<PaymentPage />} />
      </Routes>
      <Footer />

      <AuthenticationModal
        signupOpen={signupOpen}
        loginOpen={loginOpen}
        notice={authNotice}
        handleSignupClose={() => {
          setSignupOpen(false);
          setAuthNotice("");
        }}
        handleLoginClose={() => {
          setLoginOpen(false);
          setAuthNotice("");
        }}
        switchToSignup={() => {
          setLoginOpen(false);
          setSignupOpen(true);
        }}
        switchToLogin={() => {
          setSignupOpen(false);
          setLoginOpen(true);
        }}
      />
    </LikeProvider>
  );
}

export default App;
