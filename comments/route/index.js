import express from "express";

import { createComment, getComments, deleteComment } from "../controller/comment.js";

const router = express.Router();

router.post("/:id", createComment);
router.get("/", getComments);
router.delete("/:id/:commentId", deleteComment);

export default router;