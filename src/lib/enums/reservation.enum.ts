export const ReservationStatus = {
  PAUSE: "PAUSE",
  CONFIRM: "CONFIRM",
  CANCEL: "CANCEL",
  FINISH: "FINISH",
} as const;
export type ReservationStatus = (typeof ReservationStatus)[keyof typeof ReservationStatus];
