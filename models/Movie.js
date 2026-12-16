
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        imdbID: {
            type: String,
            required: true,
            unique: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            default: "No description available",
        },

        poster: {
            type: String,
            default: "",
        },

        year: {
            type: String,
            required: true,
        },

        genre: {
            type: [String],
            default: [],
        },

        rating: {
            type: Number,
            default: 0,
        },

        type: {
            type: String,
            enum: ["movie", "series"],
            default: "movie",
        },

        category: {
            type: String,
            enum: ["Hollywood", "South", "Web Series"],
            default: "Hollywood",
        },

        language: {
            type: String,
            default: "English",
        },
    },
    {
        timestamps: true,
    }
);

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
