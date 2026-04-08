import { Router, type IRouter } from "express";
import healthRouter from "./health";
import inscriptionsRouter from "./inscriptions";
import reservationsRouter from "./reservations";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(inscriptionsRouter);
router.use(reservationsRouter);
router.use(adminRouter);

export default router;
