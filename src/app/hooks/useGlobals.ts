import { createContext, useContext } from "react";
import type { Member } from "../../lib/types/member";

interface GlobalInterface {
  authMember: Member | null;
  setAuthMember: (member: Member | null) => void;
  orderBuilder: Date; // buyurtmalar o'zgarganda sahifalarni qayta yuklash uchun
  setOrderBuilder: (date: Date) => void;
}

export const GlobalContext = createContext<GlobalInterface | undefined>(undefined);

export const useGlobals = () => {
  const context = useContext(GlobalContext);
  if (context === undefined) throw new Error("useGlobals must be used within ContextProvider");
  return context;
};
