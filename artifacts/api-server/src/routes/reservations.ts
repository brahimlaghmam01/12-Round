import { Router, type IRouter } from "express";
import { db, reservationsTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";
import {
  CreateReservationBody,
  CheckAvailabilityQueryParams,
  ListReservationsQueryParams,
  DeleteReservationParams,
  DeleteReservationQueryParams,
} from "@workspace/api-zod";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "gym2024admin";

const router: IRouter = Router();

router.get("/reservations/availability", async (req, res): Promise<void> => {
  const parsed = CheckAvailabilityQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { date, time, sessionType } = parsed.data;

  const existing = await db
    .select()
    .from(reservationsTable)
    .where(
      and(
        eq(reservationsTable.date, date),
        eq(reservationsTable.time, time),
        ...(sessionType ? [eq(reservationsTable.sessionType, sessionType)] : [])
      )
    );

  if (existing.length > 0) {
    res.json({ available: false, message: "This time slot is already booked" });
    return;
  }

  res.json({ available: true, message: "This time slot is available" });
});

router.post("/reservations", async (req, res): Promise<void> => {
  const parsed = CreateReservationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const existing = await db
    .select()
    .from(reservationsTable)
    .where(
      and(
        eq(reservationsTable.date, parsed.data.date),
        eq(reservationsTable.time, parsed.data.time),
        eq(reservationsTable.sessionType, parsed.data.sessionType)
      )
    );

  if (existing.length > 0) {
    res.status(400).json({ error: "This time slot is already booked. Please choose a different time." });
    return;
  }

  const [reservation] = await db
    .insert(reservationsTable)
    .values({
      name: parsed.data.name,
      phone: parsed.data.phone,
      sessionType: parsed.data.sessionType,
      date: parsed.data.date,
      time: parsed.data.time,
    })
    .returning();

  res.status(201).json({
    id: reservation.id,
    name: reservation.name,
    phone: reservation.phone,
    sessionType: reservation.sessionType,
    date: reservation.date,
    time: reservation.time,
    createdAt: reservation.createdAt.toISOString(),
  });
});

router.get("/admin/reservations", async (req, res): Promise<void> => {
  const queryParsed = ListReservationsQueryParams.safeParse(req.query);
  if (!queryParsed.success) {
    res.status(400).json({ error: queryParsed.error.message });
    return;
  }

  if (queryParsed.data.adminPassword !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const reservations = await db
    .select()
    .from(reservationsTable)
    .orderBy(desc(reservationsTable.createdAt));

  res.json(
    reservations.map((r) => ({
      id: r.id,
      name: r.name,
      phone: r.phone,
      sessionType: r.sessionType,
      date: r.date,
      time: r.time,
      createdAt: r.createdAt.toISOString(),
    }))
  );
});

router.delete("/admin/reservations/:id", async (req, res): Promise<void> => {
  const rawId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const paramsParsed = DeleteReservationParams.safeParse({ id: parseInt(rawId, 10) });
  if (!paramsParsed.success) {
    res.status(400).json({ error: paramsParsed.error.message });
    return;
  }

  const queryParsed = DeleteReservationQueryParams.safeParse(req.query);
  if (!queryParsed.success) {
    res.status(400).json({ error: queryParsed.error.message });
    return;
  }

  if (queryParsed.data.adminPassword !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const [deleted] = await db
    .delete(reservationsTable)
    .where(eq(reservationsTable.id, paramsParsed.data.id))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Reservation not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
