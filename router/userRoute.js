import express from "express";
import { deleteUser, editUser, getUser, postUser } from "../controller/user.js";

const router = express.Router();

router.get("/user", getUser);
router.post("/user", postUser);
router.delete("/user/:id", deleteUser);
router.put("/user/:id", editUser);
export default router;


