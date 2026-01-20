import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    image: String,
    title: String,
});
//The data will be stored with dbname
const Book = mongoose.model("Book",bookSchema);

export default Book;