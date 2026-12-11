import { useEffect, useRef, useState, type ReactNode } from "react";
import axios from "axios";
import { LikeContext } from "../hooks/useLikes";
import { useGlobals } from "../hooks/useGlobals";
import ProductService from "../services/ProductService";
import type { Product } from "../../lib/types/product";
import { sweetErrorHandling } from "../../lib/sweetAlert";

interface LikeProviderProps {
  authOpen: boolean; // login yoki signup oynasi ochiqmi
  openLogin: () => void;
  children: ReactNode;
}

/**
 * Like holati bitta joyda: bir taom bir nechta kartada ko'rinsa ham hammasi birga o'zgaradi.
 * Mehmon yurakchani bossa, taom eslab qolinadi va login'dan keyin like o'zi qo'yiladi.
 */
export default function LikeProvider({ authOpen, openLogin, children }: LikeProviderProps) {
  const { authMember, setAuthMember } = useGlobals();
  const memberId = authMember?._id;

  // Ekrandagi holat. memberId — boshqa a'zo kirganda eski yurakchalar ko'rinmasligi uchun
  const [liked, setLiked] = useState<{ memberId?: string; ids: string[] }>({ ids: [] });
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [likesVersion, setLikesVersion] = useState(0);

  // Serverdagi holat: like POST'i toggle, shuning uchun yuborishdan oldin shu bilan solishtiramiz
  const serverLikes = useRef<{ memberId: string; ids: Promise<Set<string>> } | null>(null);
  const pending = useRef<Product | null>(null);
  const busy = useRef(new Set<string>());

  const likesReady = Boolean(memberId) && liked.memberId === memberId;
  const isLiked = (productId: string) => likesReady && liked.ids.includes(productId);
  const likeCount = (product: Product) => counts[product._id] ?? product.productLikes;

  const loadServerLikes = (owner: string): Promise<Set<string>> => {
    if (serverLikes.current?.memberId === owner) return serverLikes.current.ids;

    const ids = new ProductService().getFavouriteIds().then((list) => new Set(list));
    serverLikes.current = { memberId: owner, ids };
    ids
      .then((set) => setLiked({ memberId: owner, ids: [...set] }))
      .catch(() => {
        // keyingi urinishda qayta so'raladi
        if (serverLikes.current?.ids === ids) serverLikes.current = null;
      });
    return ids;
  };

  const paint = (owner: string, productId: string, value: boolean, count: number) => {
    setLiked((prev) => {
      if (prev.memberId !== owner) return prev;
      const rest = prev.ids.filter((id) => id !== productId);
      return { memberId: owner, ids: value ? [...rest, productId] : rest };
    });
    setCounts((prev) => ({ ...prev, [productId]: count }));
  };

  const askLogin = (product: Product) => {
    pending.current = product;
    openLogin();
  };

  const saveLike = async (owner: string, product: Product, wanted: boolean) => {
    const id = product._id;
    if (busy.current.has(id)) return; // ketma-ket bosilganda bitta so'rov
    busy.current.add(id);

    const before = likeCount(product);
    const expected = Math.max(0, before + (wanted ? 1 : -1));
    paint(owner, id, wanted, expected); // javobni kutmasdan bo'yaymiz

    try {
      const ids = await loadServerLikes(owner);
      if (ids.has(id) === wanted) return paint(owner, id, wanted, before);

      paint(owner, id, wanted, expected);
      const result = await new ProductService().likeProduct(id);
      if (result.meLiked) ids.add(id);
      else ids.delete(id);
      paint(owner, id, result.meLiked, result.productLikes);
      setLikesVersion((version) => version + 1);
    } catch (err) {
      paint(owner, id, !wanted, before); // xato: avvalgi holatga qaytaramiz
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        // cookie muddati tugagan
        localStorage.removeItem("memberData");
        setAuthMember(null);
        askLogin(product);
      } else sweetErrorHandling(err);
    } finally {
      busy.current.delete(id);
    }
  };

  useEffect(() => {
    if (!memberId) {
      serverLikes.current = null;
      return;
    }
    loadServerLikes(memberId).catch(() => null);

    const product = pending.current;
    pending.current = null;
    if (product) saveLike(memberId, product, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memberId]);

  // Oyna login qilinmasdan yopildi — eslab qolingan like bekor
  useEffect(() => {
    if (!authOpen && !memberId) pending.current = null;
  }, [authOpen, memberId]);

  const toggleLike = (product: Product) => {
    if (!memberId) askLogin(product);
    else saveLike(memberId, product, !isLiked(product._id));
  };

  return (
    <LikeContext.Provider value={{ isLiked, likeCount, toggleLike, likesReady, likesVersion }}>
      {children}
    </LikeContext.Provider>
  );
}
