import { useEffect, useMemo, useState } from "react";
import { Container } from "@mui/material";
import {
  LuCalendarDays,
  LuCheck,
  LuClock,
  LuMinus,
  LuPlus,
  LuUsers,
  LuX,
} from "react-icons/lu";
import FloorPlan from "./FloorPlan";
import ReservationService from "../../services/ReservationService";
import { useGlobals } from "../../hooks/useGlobals";
import type { Reservation, SlotAvailability, Table } from "../../../lib/types/reservation";
import { sweetConfirm, sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/reservation.css";

/** Koreya vaqti bo'yicha sana: "YYYY-MM-DD" */
const kstDate = (offsetDays: number) =>
  new Date(Date.now() + 9 * 3600 * 1000 + offsetDays * 86400 * 1000).toISOString().slice(0, 10);

const DAYS = Array.from({ length: 14 }, (_, i) => kstDate(i));

const dayLabel = (date: string) => {
  const d = new Date(`${date}T00:00:00`);
  return {
    week: d.toLocaleDateString("en", { weekday: "short" }),
    day: d.getDate(),
    month: d.toLocaleDateString("en", { month: "short" }),
  };
};

interface ReservationPageProps {
  setLoginOpen: (open: boolean) => void;
}

export default function ReservationPage({ setLoginOpen }: ReservationPageProps) {
  const { authMember } = useGlobals();
  const [date, setDate] = useState(DAYS[0]);
  const [guests, setGuests] = useState(2);
  const [slots, setSlots] = useState<SlotAvailability[]>([]);
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const [table, setTable] = useState<Table | null>(null);
  const [memo, setMemo] = useState("");
  const [loading, setLoading] = useState(false);
  const [myReservations, setMyReservations] = useState<Reservation[]>([]);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    setLoading(true);
    new ReservationService()
      .getAvailability(date, guests)
      .then((data) => {
        setSlots(data);
        setTimeSlot((prev) => (data.some((s) => s.timeSlot === prev && s.tables.length) ? prev : null));
        setTable(null);
      })
      .catch((err) => sweetErrorHandling(err))
      .finally(() => setLoading(false));
  }, [date, guests, refresh]);

  useEffect(() => {
    if (!authMember) return setMyReservations([]);
    new ReservationService().getMyReservations().then(setMyReservations).catch(() => null);
  }, [authMember, refresh]);

  // Zal sxemasi uchun: shu mehmon soniga mos barcha stollar (biror vaqtda bo'sh bo'lganlari)
  const allTables = useMemo(() => {
    const map = new Map<string, Table>();
    slots.forEach((s) => s.tables.forEach((t) => map.set(t._id, t)));
    return [...map.values()].sort((a, b) => a.tableNumber - b.tableNumber);
  }, [slots]);

  const freeTableIds = useMemo(
    () => new Set(slots.find((s) => s.timeSlot === timeSlot)?.tables.map((t) => t._id) ?? []),
    [slots, timeSlot],
  );

  /** HANDLERS **/
  const handleBook = async () => {
    if (!authMember) return setLoginOpen(true);
    if (!timeSlot || !table) return;
    try {
      await new ReservationService().createReservation({
        tableId: table._id,
        reservationDate: date,
        timeSlot,
        guestCount: guests,
        reservationMemo: memo || undefined,
      });
      sweetTopSmallSuccessAlert(`Table ${table.tableNumber} booked for ${timeSlot}!`, 2500);
      setMemo("");
      setRefresh((n) => n + 1);
    } catch (err) {
      // 409: boshqa mijoz shu stolni bir lahza oldin band qildi
      await sweetErrorHandling(err);
      setRefresh((n) => n + 1);
    }
  };

  const handleCancel = async (reservation: Reservation) => {
    if (!(await sweetConfirm("Cancel this reservation?"))) return;
    try {
      await new ReservationService().cancelReservation(reservation._id);
      setRefresh((n) => n + 1);
    } catch (err) {
      sweetErrorHandling(err);
    }
  };

  return (
    <section className="reservation-page">
      <Container className="reservation-layout">
        <div className="reservation-main">
          <div className="res-step">
            <h4>
              <LuCalendarDays /> Choose a day
            </h4>
            <div className="res-days">
              {DAYS.map((d) => {
                const label = dayLabel(d);
                return (
                  <button
                    key={d}
                    className={d === date ? "active" : ""}
                    onClick={() => setDate(d)}
                  >
                    <span>{label.week}</span>
                    <b>{label.day}</b>
                    <span>{label.month}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="res-step res-row">
            <h4>
              <LuUsers /> Guests
            </h4>
            <div className="res-guests">
              <button onClick={() => setGuests(Math.max(1, guests - 1))} aria-label="Fewer guests">
                <LuMinus />
              </button>
              <span>{guests}</span>
              <button onClick={() => setGuests(Math.min(12, guests + 1))} aria-label="More guests">
                <LuPlus />
              </button>
            </div>
          </div>

          <div className="res-step">
            <h4>
              <LuClock /> Time
            </h4>
            {slots.length === 0 && !loading ? (
              <p className="res-hint">No more times today — please pick another day.</p>
            ) : (
              <div className={loading ? "res-slots is-loading" : "res-slots"}>
                {slots.map((s) => (
                  <button
                    key={s.timeSlot}
                    className={s.timeSlot === timeSlot ? "active" : ""}
                    disabled={s.tables.length === 0}
                    onClick={() => {
                      setTimeSlot(s.timeSlot);
                      setTable(null);
                    }}
                  >
                    {s.timeSlot}
                    <small>{s.tables.length ? `${s.tables.length} free` : "full"}</small>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="res-step">
            <h4>Pick your table</h4>
            {!timeSlot ? (
              <p className="res-hint">Select a time to see free tables.</p>
            ) : (
              <FloorPlan
                allTables={allTables}
                freeTableIds={freeTableIds}
                selectedId={table?._id ?? null}
                onSelect={setTable}
              />
            )}
          </div>
        </div>

        <aside className="reservation-side">
          <div className="res-summary">
            <h4>Your booking</h4>
            <ul>
              <li>
                <span>Date</span>
                <b>{date}</b>
              </li>
              <li>
                <span>Time</span>
                <b>{timeSlot ?? "—"}</b>
              </li>
              <li>
                <span>Guests</span>
                <b>{guests}</b>
              </li>
              <li>
                <span>Table</span>
                <b>{table ? `№${table.tableNumber} · ${table.tableSeats} seats` : "—"}</b>
              </li>
            </ul>
            <textarea
              placeholder="Special requests (optional)"
              value={memo}
              maxLength={200}
              onChange={(e) => setMemo(e.target.value)}
            />
            <button className="res-book" disabled={!timeSlot || !table} onClick={handleBook}>
              <LuCheck /> {authMember ? "Book table" : "Login to book"}
            </button>
          </div>

          {myReservations.length > 0 && (
            <div className="res-mine">
              <h4>My reservations</h4>
              {myReservations.map((r) => (
                <div className="res-mine-item" key={r._id}>
                  <div>
                    <b>
                      {r.reservationDate} · {r.timeSlot}
                    </b>
                    <span>
                      Table №{r.tableData?.tableNumber} · {r.guestCount} guests
                    </span>
                  </div>
                  <span className={`res-status status-${r.reservationStatus}`}>
                    {r.reservationStatus}
                  </span>
                  {r.reservationActive && r.reservationDate >= kstDate(0) && (
                    <button onClick={() => handleCancel(r)} aria-label="Cancel reservation">
                      <LuX />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </aside>
      </Container>
    </section>
  );
}

