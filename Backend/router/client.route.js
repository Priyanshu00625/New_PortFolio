import { Router } from "express";
import { addClient, hello } from "../controller/client.controller.js";

const router = Router();

router.route("/hello").get(hello);
router.route("/add_client").post(addClient);
export default router;