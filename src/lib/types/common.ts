/** Navbar'lar orqali TopBar'ga uzatiladigan auth boshqaruvi */
export interface NavbarProps {
  setSignupOpen: (open: boolean) => void;
  setLoginOpen: (open: boolean) => void;
  handleLogoutRequest: () => void;
}
