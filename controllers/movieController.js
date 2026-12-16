import Movie from "../models/Movie.js";

// Get all movies with search, filters and pagination
export const getMovies = async (req, res) => {
    try {
        const {
            search = "",
            category,
            type,
            page = 1,
            limit = 8
        } = req.query;

        const filter = {};

        if (search.trim()) {
            filter.title = {
                $regex: search.trim(),
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        if (type) {
            filter.type = type;
        }

        const currentPage = Math.max(1, Number(page) || 1);
        const pageLimit = Math.min(50, Math.max(1, Number(limit) || 8));

        const totalMovies = await Movie.countDocuments(filter);

        const movies = await Movie.find(filter)
            .sort({ createdAt: -1 })
            .skip((currentPage - 1) * pageLimit)
            .limit(pageLimit);

        res.status(200).json({
            success: true,
            totalMovies,
            currentPage,
            totalPages: Math.ceil(totalMovies / pageLimit),
            movies
        });

    } catch (error) {
        console.error("Get Movies Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch movies"
        });
    }
};

// Get single movie details
export const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found"
            });
        }

        res.status(200).json({
            success: true,
            movie
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Invalid movie ID or server error"
        });
    }
};