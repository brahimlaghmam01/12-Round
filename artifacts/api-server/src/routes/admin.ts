import { Router, type IRouter } from "express";
import { db, inscriptionsTable, reservationsTable } from "@workspace/db";
import { eq, count, gte } from "drizzle-orm";
import { GetAdminStatsQueryParams } from "@workspace/api-zod";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "gym2024admin";

const router: IRouter = Router();

router.get("/admin/stats", async (req, res): Promise<void> => {
  const queryParsed = GetAdminStatsQueryParams.safeParse(req.query);
  if (!queryParsed.success) {
    res.status(400).json({ error: queryParsed.error.message });
    return;
  }

  if (queryParsed.data.adminPassword !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const [totalInscriptionsResult] = await db.select({ count: count() }).from(inscriptionsTable);
  const [totalReservationsResult] = await db.select({ count: count() }).from(reservationsTable);

  const [personalSessionsResult] = await db
    .select({ count: count() })
    .from(reservationsTable)
    .where(eq(reservationsTable.sessionType, "personal"));

  const [groupSessionsResult] = await db
    .select({ count: count() })
    .from(reservationsTable)
    .where(eq(reservationsTable.sessionType, "group"));

  const [recentInscriptionsResult] = await db
    .select({ count: count() })
    .from(inscriptionsTable)
    .where(gte(inscriptionsTable.createdAt, sevenDaysAgo));

  const [recentReservationsResult] = await db
    .select({ count: count() })
    .from(reservationsTable)
    .where(gte(reservationsTable.createdAt, sevenDaysAgo));

  res.json({
    totalInscriptions: Number(totalInscriptionsResult?.count ?? 0),
    totalReservations: Number(totalReservationsResult?.count ?? 0),
    personalSessions: Number(personalSessionsResult?.count ?? 0),
    groupSessions: Number(groupSessionsResult?.count ?? 0),
    recentInscriptions: Number(recentInscriptionsResult?.count ?? 0),
    recentReservations: Number(recentReservationsResult?.count ?? 0),
  });
});

export default router;
