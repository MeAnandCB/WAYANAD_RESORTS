import ExcelJS from "exceljs";
import { db } from "@/lib/db";
import { route, ApiError } from "@/lib/api";
import { requirePermission } from "@/lib/auth";

const money = (n: number | null | undefined) => n ?? 0;

export const GET = route(async (req) => {
  await requirePermission("reports:read");
  const type = new URL(req.url).searchParams.get("type") ?? "bookings";
  const wb = new ExcelJS.Workbook();
  wb.creator = "Wayanad Wild";
  const ws = wb.addWorksheet(type);
  const sheet = (cols: [string, number][], rows: unknown[][]) => {
    ws.columns = cols.map(([header, width]) => ({ header, width }));
    rows.forEach((r) => ws.addRow(r));
    ws.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    ws.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF2F4A3A" } };
    ws.views = [{ state: "frozen", ySplit: 1 }];
  };
  const safe = (v: unknown) => (typeof v === "string" && /^[=+\-@]/.test(v) ? `'${v}` : v); // neutralise spreadsheet formula injection

  if (type === "bookings") {
    const rows = await db.booking.findMany({ orderBy: { createdAt: "desc" }, include: { user: true, event: true, payments: true } });
    sheet([["Reference", 14], ["Guest", 22], ["Email", 28], ["Phone", 16], ["Event", 32], ["Event date", 14], ["Seats", 8], ["Amount (INR)", 14], ["Status", 22], ["Payment", 12], ["Booked on", 18]],
      rows.map((b) => [b.reference, safe(b.user.name), safe(b.user.email), safe(b.user.phone ?? ""), safe(b.event.title), b.event.startDate, b.seats, b.amount, b.status, b.payments[0]?.status ?? "", b.createdAt]));
  } else if (type === "participants") {
    const rows = await db.participant.findMany({ include: { booking: { include: { event: true } } }, orderBy: { booking: { event: { startDate: "asc" } } } });
    sheet([["Event", 32], ["Booking", 14], ["Name", 22], ["Age", 6], ["Gender", 10], ["Phone", 16], ["Email", 26], ["ID type", 12], ["ID number", 18], ["Dietary", 18], ["Medical notes", 30], ["Booking status", 20]],
      rows.map((p) => [safe(p.booking.event.title), p.booking.reference, safe(p.fullName), p.age, p.gender ?? "", safe(p.phone ?? ""), safe(p.email ?? ""), p.idType ?? "", p.idNumber ?? "", safe(p.dietary ?? ""), safe(p.medicalNotes ?? ""), p.booking.status]));
  } else if (type === "payments") {
    const rows = await db.payment.findMany({ orderBy: { createdAt: "desc" }, include: { booking: { include: { user: true, event: true } } } });
    sheet([["Booking", 14], ["Guest", 22], ["Event", 32], ["Razorpay order", 26], ["Razorpay payment", 26], ["Amount", 12], ["Refunded", 12], ["Status", 12], ["Method", 12], ["Date", 18]],
      rows.map((p) => [p.booking.reference, safe(p.booking.user.name), safe(p.booking.event.title), p.razorpayOrderId, p.razorpayPaymentId ?? "", p.amount, money(p.refundedAmount), p.status, p.method ?? "", p.createdAt]));
  } else if (type === "users") {
    const rows = await db.user.findMany({ orderBy: { createdAt: "desc" }, include: { role: true, _count: { select: { bookings: true } } } });
    sheet([["Name", 22], ["Email", 28], ["Phone", 16], ["City", 16], ["Role", 14], ["Active", 8], ["Bookings", 10], ["Marketing opt-in", 16], ["Joined", 18]],
      rows.map((u) => [safe(u.name), safe(u.email), safe(u.phone ?? ""), safe(u.city ?? ""), u.role.label, u.isActive ? "Yes" : "No", u._count.bookings, u.marketingOptIn ? "Yes" : "No", u.createdAt]));
  } else if (type === "events") {
    const rows = await db.event.findMany({ orderBy: { startDate: "desc" }, include: { resort: true, category: true } });
    sheet([["Event", 34], ["Date", 14], ["Resort", 26], ["Category", 16], ["Status", 12], ["Price", 10], ["Capacity", 10], ["Booked", 10], ["Occupancy %", 12], ["Revenue potential", 16]],
      rows.map((e) => [safe(e.title), e.startDate, safe(e.resort.name), e.category.name, e.status, e.pricePerPerson, e.maxParticipants, e.bookedSlots, Math.round((e.bookedSlots / Math.max(1, e.maxParticipants)) * 100), e.bookedSlots * e.pricePerPerson]));
  } else if (type === "subscribers") {
    const rows = await db.subscriber.findMany({ orderBy: { createdAt: "desc" } });
    sheet([["Email", 36], ["Subscribed", 18]], rows.map((s) => [s.email, s.createdAt]));
  } else throw new ApiError(400, "Unknown report type");

  ws.eachRow((row, i) => i > 1 && row.eachCell((c) => { if (c.value instanceof Date) c.numFmt = "dd-mmm-yyyy hh:mm"; }));
  const buf = await wb.xlsx.writeBuffer();
  return new Response(buf as ArrayBuffer, { headers: {
    "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "Content-Disposition": `attachment; filename="wayanad-${type}-${new Date().toISOString().slice(0, 10)}.xlsx"`,
  } });
});
