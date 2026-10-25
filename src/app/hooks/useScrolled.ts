import { useEffect, useState } from "react";

/**
 * Sahifa `offset` pikseldan ko'proq pastga aylantirilganini qaytaradi.
 */
export default function useScrolled(offset = 50): boolean {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > offset);
    };

    handleScroll(); // sahifa o'rtadan ochilsa ham to'g'ri holat
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [offset]);

  return isScrolled;
}
