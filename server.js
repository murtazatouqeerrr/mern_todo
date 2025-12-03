const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const todo = require("./routes/todo")
require("dotenv").config();

const app = express();
app.use(cors())
app.use(express.json())



console.log("mongo url ", process.env.MONGO_URL);

mongoose.connect(process.env.MONGO_URL).then(() => console.log("mongo connected")).catch((error) => {
    console.log("connection failed");
});

app.use('/api/todos',todo)



app.listen(8000, () => {

    console.log("Server started");

})
