import type { Table } from "../../../lib/types/reservation";
import { useTranslation } from "react-i18next";

/** Zal sxemasi: stol raqami -> joylashuv (%) */
const LAYOUT: Record<number, { x: number; y: number }> = {
  1: { x: 14, y: 22 },
  2: { x: 14, y: 72 },
  3: { x: 38, y: 22 },
  4: { x: 38, y: 72 },
  5: { x: 60, y: 47 },
  6: { x: 82, y: 22 },
  7: { x: 82, y: 72 },
  8: { x: 60, y: 86 },
};

interface FloorPlanProps {
  allTables: Table[]; // shu kun uchun mehmonlar soniga mos stollar
  freeTableIds: Set<string>; // tanlangan vaqtda bo'sh stollar
  selectedId: string | null;
  onSelect: (table: Table) => void;
}

export default function FloorPlan({ allTables, freeTableIds, selectedId, onSelect }: FloorPlanProps) {
  const { t } = useTranslation();
  return (
    <div className="floor-plan" role="group" aria-label="Floor plan">
      <span className="floor-label floor-window">{t("res.window")}</span>
      <span className="floor-label floor-kitchen">{t("res.kitchen")}</span>
      <span className="floor-entrance">Entrance</span>

      {allTables.map((table) => {
        const pos = LAYOUT[table.tableNumber] ?? { x: 50, y: 50 };
        const free = freeTableIds.has(table._id);
        const size = 44 + table.tableSeats * 5;
        const className = [
          "floor-table",
          free ? "free" : "busy",
          selectedId === table._id ? "selected" : "",
        ].join(" ");

        return (
          <button
            key={table._id}
            className={className}
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: size, height: size }}
            disabled={!free}
            onClick={() => onSelect(table)}
            aria-label={`Table ${table.tableNumber}, ${table.tableSeats} seats${free ? "" : ", booked"}`}
            aria-pressed={selectedId === table._id}
          >
            <b>{table.tableNumber}</b>
            <span>
              {table.tableSeats} {t("res.seats")}
            </span>
          </button>
        );
      })}
    </div>
  );
}
