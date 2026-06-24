import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import stripeRouter from "./stripe";
import lessonsRouter from "./lessons";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/stripe", stripeRouter);
router.use("/lessons", lessonsRouter);

export default router;
