import { Suspense } from "react";
import BookingsManager from "@/components/admin/BookingsManager";
import { requirePageAdmin } from "@/lib/admin-guard";
export const metadata = { title: "Bookings" };
export default async function Page() { await requirePageAdmin("bookings:write"); return <Suspense><BookingsManager /></Suspense>; }
