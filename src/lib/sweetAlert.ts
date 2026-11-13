import Swal from "sweetalert2";
import { Messages } from "./config";

const BRAND = { confirmButtonColor: "#231e41", iconColor: "#f5c332" };

/** Axios xatosidan backend xabarini oladi */
export const sweetErrorHandling = async (err: unknown) => {
  const error = (err as { response?: { data?: { message?: string } } })?.response?.data;
  await Swal.fire({
    icon: "error",
    text: error?.message ?? (err as Error)?.message ?? Messages.error1,
    showConfirmButton: false,
    timer: 2500,
  });
};

export const sweetTopSmallSuccessAlert = (msg: string, duration = 2000) => {
  Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: duration,
    timerProgressBar: true,
  }).fire({ icon: "success", title: msg, ...BRAND });
};

export const sweetConfirm = async (msg: string): Promise<boolean> => {
  const result = await Swal.fire({
    text: msg,
    icon: "question",
    showCancelButton: true,
    ...BRAND,
  });
  return result.isConfirmed;
};

export const sweetFailureProvider = (msg: string) => {
  Swal.fire({ icon: "error", title: msg, ...BRAND });
};
