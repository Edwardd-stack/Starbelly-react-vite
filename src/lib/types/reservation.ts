import type { ReservationStatus } from "../enums/reservation.enum";

export interface Table {
  _id: string;
  tableNumber: number;
  tableSeats: number;
}

export interface Reservation {
  _id: string;
  tableId: string;
  reservationDate: string;
  timeSlot: string;
  guestCount: number;
  reservationStatus: ReservationStatus;
  reservationActive: boolean;
  reservationMemo?: string;
  createdAt: Date;
  tableData?: Table;
}

export interface ReservationInput {
  tableId: string;
  reservationDate: string;
  timeSlot: string;
  guestCount: number;
  reservationMemo?: string;
}

export interface SlotAvailability {
  timeSlot: string;
  tables: Table[];
}
