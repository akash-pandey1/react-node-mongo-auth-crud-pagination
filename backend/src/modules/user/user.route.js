import express from "express";
import auth from "../../middlewares/auth.middleware.js";
import * as controller from "./user.controller.js";

const router = express.Router();

router.get("/", auth, controller.getUsers);

export default router;
