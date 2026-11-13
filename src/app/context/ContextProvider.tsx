import { useEffect, useState, type ReactNode } from "react";
import { GlobalContext } from "../hooks/useGlobals";
import MemberService from "../services/MemberService";
import type { Member } from "../../lib/types/member";

const readStoredMember = (): Member | null => {
  try {
    const json = localStorage.getItem("memberData");
    return json ? (JSON.parse(json) as Member) : null;
  } catch {
    return null;
  }
};

export default function ContextProvider({ children }: { children: ReactNode }) {
  const [authMember, setAuthMember] = useState<Member | null>(readStoredMember);
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  // Token httpOnly — JS o'qiy olmaydi. Shuning uchun serverdan so'raymiz:
  // cookie amal qilsa yangi ma'lumot, aks holda localStorage tozalanadi.
  useEffect(() => {
    if (!readStoredMember()) return;
    new MemberService()
      .getMemberDetail()
      .then((member) => {
        setAuthMember(member);
        localStorage.setItem("memberData", JSON.stringify(member));
      })
      .catch(() => {
        setAuthMember(null);
        localStorage.removeItem("memberData");
      });
  }, []);

  return (
    <GlobalContext.Provider value={{ authMember, setAuthMember, orderBuilder, setOrderBuilder }}>
      {children}
    </GlobalContext.Provider>
  );
}
