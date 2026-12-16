import express from "express";

import {
    getMovies,
    getMovieById
} from "../controllers/movieController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getMovies);
router.get("/:id", authMiddleware, getMovieById);

export default router;