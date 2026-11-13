import axios from "axios";
import { serverApi } from "../../lib/config";
import type {
  Reservation,
  ReservationInput,
  SlotAvailability,
} from "../../lib/types/reservation";

class ReservationService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getAvailability(date: string, guests: number): Promise<SlotAvailability[]> {
    const result = await axios.get(
      `${this.path}/reservation/availability?date=${date}&guests=${guests}`,
    );
    return result.data;
  }

  // Bir vaqtda boshqa mijoz band qilib qo'ysa — server 409 qaytaradi
  public async createReservation(input: ReservationInput): Promise<Reservation> {
    const result = await axios.post(`${this.path}/reservation/create`, input, {
      withCredentials: true,
    });
    return result.data;
  }

  public async getMyReservations(): Promise<Reservation[]> {
    const result = await axios.get(`${this.path}/reservation/my`, { withCredentials: true });
    return result.data;
  }

  public async cancelReservation(reservationId: string): Promise<Reservation> {
    const result = await axios.post(
      `${this.path}/reservation/cancel`,
      { reservationId },
      { withCredentials: true },
    );
    return result.data;
  }
}

export default ReservationService;
