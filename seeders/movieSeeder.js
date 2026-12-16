
import "dotenv/config";
import connectDB from "../config/db.js";
import Movie from "../models/Movie.js";
import movieData from "./movieData.js";

const seedMovies = async () => {
    try {
        await connectDB();

        console.log("Movie seeding started...");

        for (const movie of movieData) {
            await Movie.updateOne(
                { imdbID: movie.imdbID },
                { $set: movie },
                { upsert: true, runValidators: true }
            );

            console.log(`Saved: ${movie.title}`);
        }

        console.log("Movie seeding completed!");

        process.exit(0);
    } catch (error) {
        console.error("Seeder failed:", error.message);
        process.exit(1);
    }
};

seedMovies();
