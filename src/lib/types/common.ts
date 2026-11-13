import type { BasketHandlers } from "../../app/hooks/useBasket";

/** Navbar'lar orqali TopBar'ga uzatiladigan auth va savatcha boshqaruvi */
export interface NavbarProps {
  setSignupOpen: (open: boolean) => void;
  setLoginOpen: (open: boolean) => void;
  handleLogoutRequest: () => void;
  basket: BasketHandlers;
}
