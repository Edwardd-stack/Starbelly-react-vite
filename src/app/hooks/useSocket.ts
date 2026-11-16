import { useEffect } from "react";
import { io } from "socket.io-client";
import { serverApi } from "../../lib/config";

// Dev'da Vite proxy (bir xil origin), production'da backend manzili
const socketUrl = serverApi.startsWith("http") ? serverApi : undefined;

/**
 * Server event'iga obuna bo'ladi. Ulanish cookie (accessToken) bilan —
 * server a'zoni o'z xonasiga qo'shadi va faqat unga tegishli xabarlarni yuboradi.
 */
const useSocket = <T,>(event: string, handler: (payload: T) => void, enabled = true) => {
  useEffect(() => {
    if (!enabled) return;
    const socket = socketUrl
      ? io(socketUrl, { withCredentials: true })
      : // Vercel rewrite "/socket.io/" (oxiri "/") ni ushlamaydi — shuning uchun slash'siz yo'l
        io({ withCredentials: true, addTrailingSlash: false });
    socket.on(event, handler);
    return () => {
      socket.off(event, handler);
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event, enabled]);
};

export default useSocket;
